# eshanmehra.xyz

Source for [eshanmehra.xyz](https://eshanmehra.xyz), hosted on GitHub Pages.

Zero-dependency static site (semantic HTML, bespoke CSS, and vanilla JS), so there is no Ruby or Jekyll build pipeline to break on deploy.

## Structure

```
index.html               All page content, metadata, and structured data
assets/css/styles.css    Dark-field editorial design system + warm light theme + print styles
assets/js/main.js        Optical cellular canvas, scroll-spy, theme toggle, drawer, email copy
images/                  Profile photo and card artwork
_config.yml              Excludes archive/ and repo docs from GitHub Pages publishing
archive/v1/              Complete archive of the original modern-resume-theme Jekyll version
```

## Editing content

All copy, links, cards, citations, and awards live in clearly labeled sections inside `index.html`. No build step or server restart is required.

House style note: avoid em dashes in site copy; use commas, colons, or split the sentence.

## Previewing locally

Open `index.html` directly in a browser, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploying

Push to `main`. GitHub Pages publishes `index.html`, `assets/`, and `images/` to <https://eshanmehra.xyz> automatically (using `CNAME`), while excluding `archive/` and `README.md` via `_config.yml`.

## Restoring the previous version (v1)

The complete previous version (commit `97737d3`) is preserved in two places:

1. Locally in `archive/v1/` (see `archive/v1/ARCHIVE_NOTE.md`)
2. In git history at commit `97737d3`:

```bash
git checkout 97737d3 -- .
```
