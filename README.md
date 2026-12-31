# eshanmehra.xyz

Source for [eshanmehra.xyz](https://eshanmehra.xyz), hosted on GitHub Pages.

Static HTML, CSS, and a 30-line theme script with no build step.

## Files

```
index.html               All page content and metadata
assets/css/styles.css    Pure-black editorial layout, gallery cards, scroll transitions, light mode
assets/js/main.js        Original particles.js config, scroll reveals, image parallax, theme toggle
images/                  Profile portrait and card artwork
_config.yml              Excludes archive/ and README.md from GitHub Pages
archive/v1/              Archive of the previous modern-resume-theme Jekyll site
```

## Previewing locally

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8000
```

## Restoring the previous version (v1)

The original Jekyll version (commit `97737d3`) is kept in `archive/v1/` and in git history:

```bash
git checkout 97737d3 -- .
```
