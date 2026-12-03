# DV Elevate Digital

This package contains the editable React project and the complete production website in `dist/`. The production site includes a separate HTML document for each public URL, optimised local images and a custom 404 page.

## Launch the supplied build

1. Extract the ZIP and open the DV-Elevate-Digital directory.
2. For static hosting, upload **the contents of `dist/`** to the web root. Keep the directory structure, including `assets/`, `images/` and the folders containing individual pages.
3. Configure the host to serve directory index files and use `404.html` for missing pages. The package uses root-relative URLs and is designed for the root of the existing domain.
4. For a local preview, run `python -m http.server 8000 --directory dist` in the project folder and open `http://localhost:8000/`. The built site needs HTTP or HTTPS.

## Edit and rebuild

Use Node.js 24 and npm. From the project directory, run:

```sh
npm ci
npm run dev
```

Run `npm run build` to regenerate the production site and sitemap. Run `npm run preview` to preview the new build. For a Vercel source deployment, select this project directory, use the build command `npm run build` and set the output directory to `dist`.

## Content

- Company contact information and optional profile links are in `src/data/site.js`. Add only the business’s actual profile URLs.
- The catalogue in `src/data/services.js` contains 72 services across 11 disciplines. Website development and graphic design include the education-specific deliverables from the supplied portfolio.
- The portfolio in `src/data/portfolio.js` groups 12 client deliverables into 10 showcases. Two secondary pages share their parent client’s screenshot. The full-resolution screenshots are available in the project viewer.
- Six clearly labelled studio concepts and the delivery process are in `src/data/studio.js`. Article listings and topic-specific notes are in `src/data/blog.js` and `src/data/articleNotes.js`.
- The Founder, Managing Director and technical team appear on the About page. The two engineering portraits are identified by role. Team pictures are stored in `public/images/team/`.
- Images are served locally. Services and journal images have smaller WebP variants. `src/data/imageSizes.json` holds intrinsic dimensions so layouts can reserve space before images load.
- Search metadata uses the existing canonical domain, `https://www.dvelevateddigital.online`. If the production domain changes, update `index.html`, `src/hooks/useSEO.js`, `scripts/build.mjs` and `public/robots.txt`.

## Enquiries

The form validates the visitor’s brief and prepares an email draft or WhatsApp message with their details. The visitor sends it in the chosen application. A selectable text copy and the agency’s direct contact details are available as fallbacks. No mailbox password or form API key is required. The office map loads only when selected.

## Repeat the checks

```sh
npm ci
npm run build
npx playwright install chromium firefox webkit
npm run lint
npm test
```

On Linux, the browser engines may need their OS libraries (`npx playwright install-deps`). The tests read the actual production files through an isolated browser request handler. No test sends mail or WhatsApp messages. The suite checks route rendering, link and image targets, overflow, filters, project dialogs, team photos, service-to-enquiry navigation and the generated messages. It also checks representative pages for accessibility issues using axe-core.
