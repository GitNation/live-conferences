# UI reference

What every layout task in this repo needs to know, whatever the conference. Each conference is its
own project with its own brand: its tokens, components and motifs live in `docs/ui/<key>/design.md`, one folder
per conference folder key. A conference with no folder yet gets one on its first layout task.

## Stack

- Static site: Gulp 4 builds Nunjucks templates and Sass into `build/<key>/`. No React, no Tailwind.
- Templates: `src/conferences/<key>/templates/`. Shared partials are reached through the `partials`
  symlink (`src/partials/`); conference-only ones live in `templates/parts/`.
- Styles: Sass in **indented syntax** (`.sass`), one entry per conference: `src/conferences/<key>/sass/app.sass`.
- Content comes from the CMS as HTML; rich text fields arrive with `| safe`, so markup inside a title
  (`<em>`, `<span>`) is written by the editor, not the template.

## Style methodology

- BEM: `block__element--modifier`, nested with `&__element` / `&--modifier` under the block.
- One file per block in `sass/components/_<block>.sass`, imported by `components/_all.sass`.
- Design values come from CSS custom properties in `sass/helpers/_variables.sass`; raw values only
  for one-offs.
- Decorations are `::before` / `::after` (overlays, backgrounds, labels); see `.section-label`.
- Section rhythm: `.section` sets `--section-y`; `.container` sets `--container` (side padding).

## Breakpoints

Max-width mixins from `src/partials/sass/_mixins.sass`, written as `+md` inside a rule:

| Mixin | max-width |
|---|---|
| `+desktop` | 1900 |
| `+xxl` | 1680 |
| `+laptop` | 1440 |
| `+tablet` | 1200 |
| `+md` | 1024 |
| `+sm` | 767 |
| `+xs` | 599 |
| `+xxs` | 480 |
| `+xxxs` | 374 |

`+rmin($w)`, `+rh($h)` give min-width and max-height queries.

## Fonts

Declared with `+font(Family, File, weight)` in the conference's `helpers/_typography.sass`; files in
`src/conferences/<key>/fonts/`.

## Where code goes

- A change for one conference: its `sass/components/` and `templates/parts/`.
- `src/partials/` and `src/partials/sass/` are shared by every conference that includes them; change
  them only on purpose (see `docs/how-we-work.md`).
- Images for a conference: `src/conferences/<key>/img/`, referenced from Sass as `url(../img/<file>)`.

Built at: 954bf6a8
Sources:
src/partials/sass/_mixins.sass
gulp/config.js
