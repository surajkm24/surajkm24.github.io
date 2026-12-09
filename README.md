# surajkm24.github.io

Personal portfolio of Suraj Kumar Mishra, live at https://surajkm24.github.io.

Plain HTML, CSS and a little JavaScript, built with [Vite](https://vitejs.dev). There is no UI framework on purpose: the content lives in the HTML, so search engines and AI crawlers can read it directly.

## Run it

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Build and deploy

```bash
npm run build      # outputs to dist/
npm run preview    # serve the build locally
npm run indexnow   # after a deploy: tell Bing and others the site changed
```

Deploys are automatic. Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it with GitHub Pages. You can also run it by hand from the repo's Actions tab ("Run workflow").

One-time setup: in the repo go to Settings, then Pages, and set **Source** to **GitHub Actions**. Also turn on **Enforce HTTPS**.

The workflow keeps its build artifact for one day only, so it never builds up storage.

## Project layout

```
index.html          all page content, meta tags and structured data
src/main.js         entry point
src/css/            base (tokens, reset), layout, sections, responsive
src/js/             theme toggle, scroll reveal, card spotlight, nav highlight
public/             favicons, images, icons.svg, robots.txt, sitemap.xml, llms.txt
scripts/indexnow.mjs
.github/workflows/  the Pages deploy workflow
```

## Updating things

- **Text and links:** edit `index.html`.
- **Colors:** the variables at the top of `src/css/base.css`. The light theme overrides them under `[data-theme="light"]`.
- **Icons:** `public/icons.svg`, used as `<use href="/icons.svg#i-react">`.
- **Resume:** it is a Google Drive link in `index.html`. Replace the file in Drive with "Manage versions" so the link stays the same.
- **Project screenshots:** `public/images/`, around 1600px wide.

## Security

GitHub Pages can't send security headers, so `vite.config.js` adds a Content Security Policy `<meta>` tag at build time. It only allows scripts, styles and images from the site itself, plus one hashed inline script for the theme. If you add an external script, font or embed, add its origin to the policy there or the browser will block it.

Also: keep two-factor authentication on the GitHub account and "Enforce HTTPS" on in the repo's Pages settings. Run `npm audit` now and then.

## SEO files

- `sitemap.xml` and `robots.txt` are in `public/`. Bump `lastmod` in the sitemap when the page changes.
- `llms.txt` and `llms-full.txt` are plain-text versions of the site for AI tools.
- The IndexNow key file is the long hex `.txt` in `public/`.
