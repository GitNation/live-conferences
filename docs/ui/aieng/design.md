# aieng — AI Engineering Amsterdam

Dark, terminal-styled brand: near-black backgrounds, one orange accent, monospace labels like
`$ cat /the-event`.

## Tokens (`sass/helpers/_variables.sass`)

| Token | Value | Use |
|---|---|---|
| `--accentColor` | `#FF4A1C` | accent text, borders, buttons |
| `--accentColorHover` | `#FF6A42` | hover of the accent |
| `--textColor` | `#F4F2EC` | main text |
| `--textColorSoft` | `#D8D6CF` | body copy |
| `--textColorMuted` | `#A8A6A0` | notes, labels |
| `--bgColor` | `#121110` | page |
| `--bgColorRaised` | `#181714` | raised sections |
| `--bgColorDeep` | `#0C0C0B` | deepest panels, button text |
| `--font-current` | Archivo | headings (600/700) |
| `--font-default` | Inter | body |
| `--font-mono` | JetBrains Mono | labels, code-like text |

## Components

- `.section__title` (`_main.sass`): Archivo 600, `clamp(32px, 4.2vw, 56px)`, line-height 1.02,
  letter-spacing -0.03em. An `<em>` inside is the accent colour.
- `.section-label` (`_main.sass`): `@extend` it and set `--label: 'cat /x'` to get the mono
  `$ cat /x` line above a block.
- `.btn` (`components/_buttons.sass`): accent fill; `--border`/`--outline` and `--dark` variants.
- Sections are partly shared Payload partials (`partials/payload/sections/*`) and partly local parts:
  `_hero`, `_event`, `_adoption-curve`, `_bring-your-team` (`templates/parts/`).

## Motifs

- Hero over a background video with a dark gradient overlay (`components/_hero.sass`).
- Background line art as SVG in `img/` (`hero-lines.svg`, `event-bg.svg`), placed with pseudo-elements.
- An image set inside a single letter of a title, wrapped by the editor in `<span>` (`_event.sass`).

Built at: 954bf6a8
Sources:
src/conferences/aieng/sass/app.sass
src/conferences/aieng/sass/_main.sass
src/conferences/aieng/sass/helpers/_variables.sass
src/conferences/aieng/sass/helpers/_typography.sass
src/conferences/aieng/sass/components/_buttons.sass
src/conferences/aieng/templates/index.html
