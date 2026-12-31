# eshanmehra.xyz

Source for [eshanmehra.xyz](https://eshanmehra.xyz), hosted on GitHub Pages.

Static HTML, CSS, and vanilla JavaScript with no build step.

## Files

```
index.html               All page content and metadata
assets/css/styles.css    Pure-black editorial layout, gallery cards, scroll transitions, light mode
assets/js/main.js        Original particles.js config, scroll reveals, image parallax, theme toggle
images/                  Profile portrait and card artwork
_config.yml              Excludes README.md and macOS metadata from GitHub Pages
```

## Previewing locally

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8000
```

## Deploying

Push to `main`. GitHub Pages serves `index.html`, `assets/`, and `images/` directly at <https://eshanmehra.xyz>.
