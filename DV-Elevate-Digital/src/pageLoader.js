import { lazy } from "react";
const modules = import.meta.glob("./pages/*.jsx");
const ready = new Map();
const lazyPages = new Map();
function moduleFor(name) {
  return modules[`./pages/${name}.jsx`];
}
export async function preloadPage(name) {
  if (!ready.has(name)) ready.set(name, (await moduleFor(name)()).default);
}
export function pageForPath(path) {
  const [base, section, detail, ...extra] = path.split("/").filter(Boolean);
  if (extra.length) return "NotFound";
  if (base === "services")
    return detail
      ? "ServiceDetail"
      : section
        ? "ServiceCategory"
        : "ServicesOverview";
  if (base === "blog" && !detail) return section ? "BlogDetail" : "Blog";
  if (section) return "NotFound";
  return (
    {
      about: "About",
      portfolio: "Portfolio",
      contact: "Contact",
      process: "StudioInfo",
      "privacy-policy": "StudioInfo",
      terms: "StudioInfo",
    }[base] || (base ? "NotFound" : "Home")
  );
}
export function componentFor(name) {
  const Component = ready.get(name);
  if (Component) return Component;
  if (!lazyPages.has(name)) lazyPages.set(name, lazy(moduleFor(name)));
  return lazyPages.get(name);
}
