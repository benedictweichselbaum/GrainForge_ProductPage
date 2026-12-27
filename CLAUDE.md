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

`_layouts/default.html` contains the head, nav and footer. `index.html` uses it directly and holds all landing page content. Simple text pages such as `imprint.markdown` and `404.html` use `layout: page`, which wraps the content in the `.page-content` styles. The nav is not fixed, so layouts need no offset for it.

### Landing page

Each block in `index.html` is a `.section` with a background modifier (`--raised`, `--orange`, `--light`, `--amber`). The nav has no section links on purpose, only the documentation and the App Store.

`assets/js/grainforge.js` (plain JS, no build step) drives the interactive parts. They are wired through data attributes:

- Hero slider (`data-develop`): `--pct` is how much of the negative is visible. `negative.webp` and `developed.webp` must be the same crop of the same frame. On load it animates from 100 % to the `value` of the range input, unless the visitor prefers reduced motion.
- Negative to positive (`data-process`): `data-step` (1 to 5) picks the step shown and the CSS does the transitions. It plays once when scrolled into view, unless the visitor prefers reduced motion. The images in `assets/images/process/` are one frame: `scan.webp` is the whole scan, the other three are the same crop of it. The position of that crop is in `.process__frame` and `.process__zoom`, so change both when the frame changes. The stages follow the app's V3 algorithm, applied to its linear RAW decode; `print.webp` is an export.
- Tabs (`data-tabs`, used by the app window and presentation sections): `data-tab` buttons show the `data-panel` figure with the same name within the same block.

From 1024px wide, every section between the hero and the download section fills exactly one screen (`min-height: 100svh`, at most 1080px) and its content has to fit in it. `--section-y` and `--heading` follow the window height, and pictures get the height that is left. Check changes at 1512×860 and 1440×760.

In the contact sheet (`.sheet`) every frame grows with its aspect ratio so that rows line up. Portrait frames need `frame--portrait`. `--row` sets how many frames share a row; check the row breaks when the frames change.

The app is free to download with 36 photo exports; the full version is a one-time in-app purchase. Its price and the export limit are hardcoded in `index.html` (hero and CTA), the price in euros, US dollars and pounds, as is the required macOS version (CTA). The App Store link is in `index.html` (hero and CTA) and in the nav in `_layouts/default.html`.

Product claims follow the documentation (docs.grainforge.de). The copy uses British spelling ("colour"), except for names of controls in the app ("Color Negative").

### Styling

The look follows the App Store pictures: warm black, amber from the app icon, white-bordered prints, and the orange of a negative's film base. Headings are Barlow Condensed, text is Barlow. Colours, fonts and spacing are custom properties in `:root`. Class names follow BEM. Most layouts wrap on their own; the breakpoints are at the end of the file.

### Images

Pages use the files in `assets/images/`, cropped from full-resolution captures of the app (`window-*`, `presentation*`, `darkroom-controls`) or from photos exported by it; `roll/` holds the contact sheet frames, all from the same roll and named by frame number. Nothing under `assets/appStore/` is used by the site any more. Jekyll still publishes everything under `assets/`.

Use `relative_url` for internal links and asset paths.
