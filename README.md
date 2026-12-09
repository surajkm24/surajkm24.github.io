# surajkm24.github.io

My personal portfolio, live at https://surajkm24.github.io.

It's plain HTML, CSS and a bit of JavaScript, bundled with [Vite](https://vitejs.dev). I skipped React on purpose. The content sits right in the HTML, so Google and AI crawlers can read it without running any JavaScript.

## Running it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

## Build and deploy

```bash
npm run build      # builds into dist/
npm run preview    # serves the build locally
npm run indexnow   # after a deploy, lets Bing and others know the site changed
```

Deploys are automatic. Whenever I push to `master`, the workflow in `.github/workflows/deploy.yml` builds the site and publishes it on GitHub Pages. I can also run it by hand from the Actions tab.

Setup (once): Settings > Pages > Source should be **GitHub Actions**, and **Enforce HTTPS** should be on. The `github-pages` environment also has to allow deploys from `master`.

## How it's organised

```
index.html            all the content, meta tags and structured data
src/main.js           entry point
src/css/              base (colours, reset), layout, sections, responsive
src/js/               theme toggle, scroll reveal, card glow, nav highlight
public/               images, icons.svg, favicons, robots.txt, sitemap.xml, llms.txt
scripts/indexnow.mjs  the IndexNow ping
.github/workflows/    the Pages deploy
```

## Changing things

- **Text and links:** `index.html`
- **Colours:** the variables at the top of `src/css/base.css` (the light theme overrides them)
- **Icons:** `public/icons.svg`, used like `<use href="/icons.svg#i-react">`
- **Project screenshots:** `public/images/`, about 1600px wide
- **Resume:** it's a Google Drive link in `index.html`. I replace the file in Drive with "Manage versions" so the link doesn't change.

## Security

GitHub Pages can't send security headers, so `vite.config.js` adds a Content Security Policy `<meta>` tag when I build. It only lets the page load scripts, styles and images from the site itself, plus one hashed inline script for the theme. If I ever add an external script, font or embed, I need to add its origin to that policy or the browser will block it.

I keep two-factor authentication on my GitHub account and run `npm audit` now and then.

## SEO

- `sitemap.xml` and `robots.txt` live in `public/`. I bump `lastmod` in the sitemap when the page changes.
- `llms.txt` and `llms-full.txt` are plain-text versions of the site for AI tools.
- The long hex `.txt` file in `public/` is the IndexNow key.
