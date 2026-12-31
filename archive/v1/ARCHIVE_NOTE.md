# Archive of v1 (modern-resume-theme)

This directory contains the complete original Jekyll source of `eshanmehra.xyz` as of commit `97737d3` ("fixing hyperlink"), prior to the redesign.

The shared `images/` directory at the repository root was kept intact and unmodified.

## Restoring v1

Option 1 (via git, recommended: restores the exact commit including all files):

```bash
git checkout 97737d3 -- .
```

Option 2 (from this directory):

Copy the files in `archive/v1/` back to the repository root and remove `index.html`, `assets/css/styles.css`, and `assets/js/main.js`.

Note: `archive/` is excluded in `_config.yml` so GitHub Pages does not deploy these files publicly.
