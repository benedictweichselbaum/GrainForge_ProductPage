# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Product page for GrainForge, a macOS app for digitalizing film negatives and slides. It is a static Jekyll site served at https://grainforge.de. The documentation and privacy policy live on a separate site (docs.grainforge.de) and are not in this repo.

## Commands

```bash
bundle install
bundle exec jekyll serve    # http://localhost:4000, rebuilds on change
bundle exec jekyll build    # outputs to _site/ (gitignored)
```

There are no tests or linters. `_config.yml` is not reloaded by `serve`; restart it after changing that file.

## Deployment

GitHub Pages builds directly from the root of `main`, with no Actions workflow, so **pushing to `main` publishes the site**. Two consequences:

- Only what the `github-pages` gem supports works in production (Jekyll 3.10, whitelisted plugins).
- Markdown files in the root become public pages even without front matter. Files that should stay off the site go in `exclude` in `_config.yml` (as this file does). That list replaces Jekyll's defaults, so keep the existing entries.

`CNAME` holds the custom domain; don't remove it.

## Architecture

The site is custom-built, without a theme. Leftovers from the earlier theme-based version are still around and have no effect:

- `_includes/head/custom.html` is not included anywhere. Fonts and other head tags are in `_layouts/default.html`.
- `assets/css/style.scss` is a stub and no page links to it. All styles are in `assets/css/grainforge.css`, which is plain CSS that Jekyll copies unprocessed (no Liquid or Sass).
- `jekyll-seo-tag` is enabled, but no layout uses `{% seo %}`. Title, description, Open Graph and canonical tags are written by hand in `_layouts/default.html` from the page's `title` and `description` front matter.

`_layouts/default.html` contains the head, nav and footer. `index.html` uses it directly and holds all landing page content. Simple text pages such as `imprint.markdown` use `layout: page`, which wraps the content in the `.page-content` styles. The nav is `position: fixed`, so any new top-level layout needs top padding based on `--nav-h`.

### Landing page features

The numbered feature blocks in `index.html` alternate: even ones add `feature--alt` (background) and `feature--flip` (screenshots on the left). When adding, removing or reordering blocks, update these classes and the `step-chip` number. `feature__shots` is a two-column grid; use `feature__shots--single` for one screenshot.

Prices and the App Store link are hardcoded in `index.html`; the link appears twice (hero and CTA).

### Styling

The look is an aged, analogue darkroom: paper tones, a film grain overlay on `body::after`, italic Playfair Display headings and Lora body text. Colours, fonts and the nav height are custom properties in `:root`. The CTA and footer use the separate `--dark-*` set. Class names follow BEM. There is a single breakpoint, at 768px, at the end of the file.

### Images

Pages use only the WebP files in `assets/appStore/final/compressed/`. The PNGs in `assets/appStore/final/` are their full-size originals, and the `SCR-*.png` files and `old/` are not used by the site. Jekyll still publishes everything under `assets/`.

Use `relative_url` for internal links and asset paths.
