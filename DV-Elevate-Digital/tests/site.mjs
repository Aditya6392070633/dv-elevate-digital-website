import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { createRequire } from "node:module";
import { chromium, firefox, webkit } from "playwright";
import { paths } from "../src/data/paths.js";
import { categories, services } from "../src/data/services.js";
import { portfolio, matchesProjectCategory } from "../src/data/portfolio.js";
import { blog } from "../src/data/blog.js";
import { concepts } from "../src/data/studio.js";
const require = createRequire(import.meta.url);
const assets = resolve("dist"),
  origin = "https://dv-project.test";
const suffix = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
const known = new Set([...paths, "/404"]),
  widths = [320, 390, 768, 1024, 1440, 1920];
const allErrors = [],
  files = new Map();
assert.equal(known.size, paths.length + 1);
async function asset(path) {
  if (files.has(path)) return files.get(path);
  let file = join(assets, path);
  const entry = await stat(file).catch(() => null);
  if (!entry) return null;
  if (entry.isDirectory()) file = join(file, "index.html");
  const data = {
    body: await readFile(file),
    contentType: suffix[extname(file)] || "application/octet-stream",
  };
  files.set(path, data);
  return data;
}
async function intercept(context) {
  await context.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== origin) {
      await route.abort();
      return;
    }
    const file = await asset(decodeURIComponent(u.pathname));
    await route.fulfill(file || { status: 404, ...(await asset("/404.html")) });
  });
}
async function record(label, fn) {
  try {
    await fn();
  } catch (error) {
    allErrors.push(label + " — " + error.message.slice(0, 700));
  }
}
async function run(kind) {
  const engine = { chromium, firefox, webkit }[kind];
  const browser = await engine.launch(
    kind === "chromium" && process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {},
  );
  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    await intercept(context);
    const page = await context.newPage();
    page.setDefaultTimeout(4500);
    page.on("pageerror", (e) => allErrors.push(kind + " JS: " + e.message));
    page.on("console", (m) => {
      if (m.type() === "error")
        allErrors.push(kind + " console: " + m.text().slice(0, 280));
    });
    const deep = kind === "chromium";
    const routes = deep
      ? [...paths, "/404"]
      : [
          "/",
          "/about",
          "/services",
          "/services/education-publishing",
          "/services/education-publishing/custom-school-erp",
          "/services/graphic-design/graphic-design",
          "/portfolio",
          "/process",
          "/blog",
          "/blog/saas-website-design",
          "/contact",
          "/privacy-policy",
          "/terms",
          "/404",
        ];
    const links = new Set(),
      imgs = new Set(),
      prose = new Set();
    for (const path of routes) {
      await page.goto(origin + path, { waitUntil: "load" });
      const facts = await page.evaluate(async () => {
        const pictures = [...document.images];
        await Promise.all(
          pictures.map(async (i) => {
            i.loading = "eager";
            await i.decode().catch(() => {});
          }),
        );
        return {
          h1: document.querySelectorAll("main h1").length,
          title: document.title,
          canon: document.querySelector('link[rel="canonical"]').href,
          links: [...document.links].map((a) => a.getAttribute("href")),
          bad: pictures
            .filter((i) => !i.naturalWidth || !i.hasAttribute("alt"))
            .map((i) => i.src),
          cropped: pictures
            .filter((i) => {
              const c = getComputedStyle(i);
              return (
                c.objectFit === "cover" &&
                Math.abs(
                  i.width / i.height - i.naturalWidth / i.naturalHeight,
                ) > 0.025
              );
            })
            .map((i) => i.src),
          imgs: pictures.flatMap((i) =>
            [
              i.getAttribute("src"),
              ...i.srcset.split(",").map((s) => s.trim().split(" ")[0]),
            ].filter(Boolean),
          ),
          body: document.querySelector(".prose-content")?.textContent,
        };
      });
      if (
        facts.h1 !== 1 ||
        !facts.title ||
        new URL(facts.canon).pathname !== path
      )
        allErrors.push(kind + " invalid page metadata " + path);
      if (facts.bad.length || facts.cropped.length)
        allErrors.push(
          kind +
            " image issue " +
            path +
            " " +
            [...facts.bad, ...facts.cropped].join(","),
        );
      if (facts.body) {
        if (prose.has(facts.body))
          allErrors.push("Duplicate article body " + path);
        prose.add(facts.body);
      }
      facts.links.forEach((l) => links.add(l));
      facts.imgs.forEach((i) => imgs.add(i));
      for (const w of deep ? widths : [390, 768, 1440]) {
        await page.setViewportSize({ width: w, height: w < 600 ? 800 : 900 });
        await page.evaluate(
          () =>
            new Promise((done) =>
              requestAnimationFrame(() => requestAnimationFrame(done)),
            ),
        );
        const overflow = await page.evaluate(() =>
          document.documentElement.scrollWidth > innerWidth + 1
            ? [...document.querySelectorAll("body *")]
                .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
                .slice(0, 6)
                .map((e) => [
                  e.tagName,
                  e.className?.toString().slice(0, 65),
                  Math.round(e.getBoundingClientRect().right),
                  innerWidth,
                  document.documentElement.scrollWidth,
                ])
            : null,
        );
        if (overflow)
          allErrors.push(
            kind +
              " overflow " +
              w +
              " " +
              path +
              " " +
              JSON.stringify(overflow),
          );
      }
    }
    for (const link of links) {
      if (!link) {
        allErrors.push("Empty link");
        continue;
      }
      if (link.startsWith("/")) {
        const u = new URL(link, origin);
        if (!known.has(u.pathname) && !(await asset(u.pathname)))
          allErrors.push("Missing internal link " + link);
      }
    }
    for (const img of imgs)
      if (!(await asset(img)))
        allErrors.push("Missing responsive asset " + img);
    for (const w of [390, 1440]) {
      await page.setViewportSize({ width: w, height: 850 });
      await record(kind + " navigation " + w, async () => {
        await page.goto(origin);
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        if (w < 1024) await page.getByRole("button", { name: "Menu" }).click();
        await nav.getByRole("button", { name: /Services/ }).click();
        await nav.getByRole("link", { name: "Education & Publishing" }).click();
        assert.equal(
          new URL(page.url()).pathname,
          "/services/education-publishing",
        );
        if (w < 1024) {
          await page.getByRole("button", { name: "Menu" }).click();
          await page.keyboard.press("Escape");
          assert.equal(await nav.isVisible(), false);
        }
        await page
          .getByRole("link", { name: /Custom School ERP Software/ })
          .first()
          .click();
        await page
          .getByRole("link", {
            name: "Get a Quote for Custom School ERP Software",
          })
          .click();
        assert.equal(
          await page.locator('[name="service"]').inputValue(),
          "Custom School ERP Software",
        );
      });
      await record(kind + " contact " + w, async () => {
        await page.goto(origin + "/contact");
        const btn = page.getByRole("button", { name: "Prepare my enquiry" });
        await btn.click();
        assert.equal(await page.locator(".brief-ready").count(), 0);
        await page.getByLabel("Full name").fill("QA Visitor");
        await page.getByLabel("Email address").fill("qa@example.com");
        await page
          .getByLabel("Service required")
          .selectOption("Custom School ERP Software");
        await page.getByLabel("Time zone").fill("London");
        await page
          .getByLabel("Project details")
          .fill("Fee reports & admissions + staff records.");
        await btn.click();
        const mail = new URL(
          await page
            .getByRole("link", { name: "Open email draft" })
            .getAttribute("href"),
        );
        assert.equal(mail.pathname, "Deepak954807@gmail.com");
        assert.ok(
          mail.searchParams
            .get("body")
            .includes("Fee reports & admissions + staff records."),
        );
        const wa = new URL(
          await page
            .getByRole("link", { name: "Open WhatsApp", exact: true })
            .getAttribute("href"),
        );
        assert.equal(
          wa.searchParams.get("text"),
          mail.searchParams.get("body"),
        );
        await page.getByLabel("Full name").fill("Changed");
        assert.equal(await page.locator(".brief-ready").count(), 0);
        await page
          .getByText("Can we work together from the US or UK?", { exact: true })
          .click();
        assert.ok(await page.locator("details[open]").count());
      });
      await record(kind + " portfolio " + w, async () => {
        await page.goto(origin + "/portfolio");
        assert.equal(
          await page.locator(".project-card").count(),
          portfolio.length,
        );
        for (const type of new Set(
          portfolio.flatMap((p) => [
            p.category,
            ...(p.related || []).map((r) => r.category),
          ]),
        )) {
          await page.getByRole("button", { name: type, exact: true }).click();
          assert.equal(
            await page.locator(".project-card").count(),
            portfolio.filter((p) => matchesProjectCategory(p, type)).length,
          );
        }
        await page.getByRole("button", { name: "All", exact: true }).click();
        const card = page.locator(".project-card").first();
        await card.click();
        assert.ok(await page.locator("dialog[open]").count());
        assert.equal(
          await page.locator("dialog img").getAttribute("src"),
          portfolio[0].image,
        );
        await page.keyboard.press("Escape");
        assert.equal(await page.locator("dialog").count(), 0);
        await page
          .getByRole("button", { name: "Event Landing Page", exact: true })
          .click();
        await page.locator(".project-card").click();
        assert.equal(
          await page.locator("dialog .related-deliverable h3").textContent(),
          "Oman CFO Summit",
        );
        await page.keyboard.press("Escape");
        for (const type of new Set(concepts.map((c) => c.category))) {
          await page.getByRole("button", { name: type, exact: true }).click();
          assert.equal(
            await page.locator(".concept-card").count(),
            concepts.filter((c) => c.category === type).length,
          );
        }
        await page.getByRole("button", { name: "All concepts" }).click();
        assert.equal(await page.locator(".concept-card").count(), 6);
      });
      await record(kind + " blog " + w, async () => {
        await page.goto(origin + "/blog");
        for (const cat of new Set(blog.map((b) => b.category))) {
          await page.getByRole("button", { name: cat, exact: true }).click();
          assert.equal(
            await page.locator('main a[href^="/blog/"]').count(),
            blog.filter((p) => p.category === cat).length,
          );
        }
        await page.getByRole("button", { name: "All", exact: true }).click();
        assert.equal(await page.locator('main a[href^="/blog/"]').count(), 25);
      });
    }
    await record(kind + " founder and team", async () => {
      await page.goto(origin + "/about");
      for (const slug of [
        "deepak-singh-founder",
        "managing-director",
        "head-of-technical",
        "senior-developer",
      ])
        assert.equal(
          await page.locator(`img[src="/images/team/${slug}.webp"]`).count(),
          1,
        );
    });
    if (deep) {
      for (const path of [
        "/",
        "/portfolio",
        "/about",
        "/services",
        "/services/education-publishing/custom-school-erp",
        "/blog",
        "/blog/saas-website-design",
        "/contact",
        "/process",
        "/terms",
        "/404",
      ]) {
        await page.goto(origin + path);
        await page.addScriptTag({
          path: require.resolve("axe-core/axe.min.js"),
        });
        const violations = await page.evaluate(async () =>
          (
            await window.axe.run(document, {
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21aa"],
              },
            })
          ).violations.map(
            (v) =>
              v.id +
              ": " +
              v.nodes
                .slice(0, 4)
                .map((n) => n.target.join(" ") + " " + n.html.slice(0, 110))
                .join("; "),
          ),
        );
        violations.forEach((v) =>
          allErrors.push("Accessibility " + path + " " + v),
        );
      }
    }
    const basic = await browser.newContext({ javaScriptEnabled: false });
    await intercept(basic);
    const staticPage = await basic.newPage();
    await staticPage.goto(origin + "/about");
    assert.equal(await staticPage.locator("h1").count(), 1);
    await basic.close();
    console.log(
      `${kind}: ${routes.length} routes × ${deep ? widths.length : 3} widths; ${links.size} distinct link targets; ${imgs.size} image paths; two interaction viewports.`,
    );
  } finally {
    await browser.close();
  }
}
for (const kind of (
  process.env.TEST_ENGINES || "chromium,firefox,webkit"
).split(","))
  await run(kind);
assert.equal(categories.length, 11);
assert.equal(services.length, 72);
if (allErrors.length) {
  console.error([...new Set(allErrors)].join("\n"));
  process.exitCode = 1;
} else console.log("All checks passed.");
