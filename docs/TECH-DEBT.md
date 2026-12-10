# Tech debt / follow-up work

Plans for unifying the conference codebase. The items are independent — take them in any
order — but 1 and 2 belong together, since both touch `sass/helpers/`.

Status as of 2026-08-01. The reference conference for every item is `jsn`.

---

## 1. Drop the font mixins, move to CSS variables

**Done (in `jsn` only):**

- All 59 `+light` / `+regular` / `+medium` / `+bold` / `+black` calls replaced with plain
  `font-family: var(--font-default|--font-current)` + `font-weight`
- Added to [_variables.sass](../src/conferences/jsn/sass/helpers/_variables.sass):
  - `--font-default: Manrope, sans-serif` — body text (weights 300/400/500)
  - `--font-current: Sora, sans-serif` — accent (weights 700/800)
- Fonts taken off the Google Fonts CDN and stored locally in
  [jsn/fonts/](../src/conferences/jsn/fonts/) as `.woff2` (6 files, latin subset, ~24 KB each);
  the `<link>` to `fonts.googleapis.com` is gone from `_layout.html`
- The shared `=font` mixin in [_mixins.sass](../src/partials/sass/_mixins.sass) no longer
  pulls `.woff` — only `.woff2` (checked: every one of the 29 conferences has `.woff2`, all build)

**Left to do:**

- [ ] Three mixins (`=regular`, `=bold`, `=black`) are still defined in
      [jsn/sass/helpers/_typography.sass](../src/conferences/jsn/sass/helpers/_typography.sass) —
      they are called from **shared** partials, which every conference imports:
      - `src/partials/sass/_line-up.sass:12` → `+black`
      - `src/partials/sass/_popup-subscription.sass:119` → `+regular`
      - `src/partials/sass/_popup-subscription.sass:145` → `+bold`

      They can only go once **all** conferences are on variables — otherwise the 20+ that
      define these mixins themselves break.

- [ ] Repeat the migration for the rest. Conferences defining the mixins locally:
      `aics`, `aics-asia`, `aics-berlin`, `aics-nyc`, `c3`, `doconf`, `dummy`, `gqconf`, `jsnl`,
      `jsny`, `jsnus`, `mlconf`, `nodeconf`, `qaconf`, `radv`, `radv-canada`, `rdb`, `remix`,
      `rs`, `rsasia` (plus check `rsre`, `rsus`, `tljs`, `tljs-london`, `tsc`, `vjsl`,
      `wes`, `wgds`)

- [ ] Final step: replace the 3 calls in `src/partials/sass/` with `var(--font-*)` and delete
      the mixin definitions everywhere

- [ ] Separately: `jsn` still carries 5 `@font-face` rules for **GothamPro** — the font is
      used by no rule at all (checked by grep), but the user asked to keep it. Decide later:
      delete the `@font-face` rules + 10 files from `fonts/` + the `--font-gotham` variable,
      or keep them.

**How to check:** `npx sass --load-path=src --no-source-map src/conferences/$key/sass/app.sass /dev/null`

---

## 2. One folder and file structure across `sass/`

Three different schemes today. They need to become one.

| Scheme | Folders | Conferences |
|--------|---------|-------------|
| A (most, 21) | `components/ generated/ helpers/ lib/` | `c3`, `doconf`, `gqconf`, `jsn`, `jsnl`, `jsnus`, `jsny`, `mlconf`, `nodeconf`, `qaconf`, `rdb`, `remix`, `rs`, `rsasia`, `rsre`, `tsc`, `vjsl`, `wgds`, `dummy`, `radv`, `radv-canada` |
| B (7) | `partials/` instead of `components/` | `aics`, `aics-asia`, `aics-berlin`, `aics-nyc`, `rsus`, `tljs`, `tljs-london`, `wes` |
| C (4) | an extra `tpl/` folder | `dummy`, `radv`, `radv-canada` |

File names inside `helpers/` diverge too:

- `_typography.sass` — `jsn`, `jsnus`
- `_fonts.sass` — 20 conferences
- `_functions.sass` (holds the font mixins) — `dummy`, `radv`, `radv-canada`
- none at all — `jsnl`, `mlconf`, `remix`, `rsre`

**Proposed reference (as in `jsn`):**

```
sass/
  app.sass            — entry point, @import only
  _common.sass        — base styles (body, utilities)
  _main.sass
  components/         — one file per section/component
    _all.sass         — re-export
  helpers/
    _all.sass
    _variables.sass   — CSS variables + sass variables
    _typography.sass  — @font-face and nothing else
    _reset.sass
  generated/          — sprites, generated output
  lib/                — third-party styles (swiper, slick)
```

- [ ] `partials/` → `components/` (scheme B → A), fix the `@import`s in `app.sass`
- [ ] `_fonts.sass` / `_functions.sass` → `_typography.sass` everywhere
- [ ] Work out what `tpl/` in scheme C is, then drop it or make it official
- [ ] Document the final scheme in `CLAUDE.md`

---

## 2.5. Clearing out dead sass files

12 unused components deleted in `jsn` (52 → 40). Build verified: no broken imports,
`app.css` compiles.

**How "dead" was decided.** Every file's classes were searched for in `class="..."` in three
places: the conference's live templates, the shared partials, and the
`@focus-reactive/react-app-layer` bundle. Then against the archived builds in
`src/conferences/jsn/20*/`, which show what actually rendered in each year.

Two traps that make a naive grep wrong:

1. **React sections.** `_video-widget.sass` appears in no archived HTML at all, but React
   mounts that section through `{{eventsLayer.mountPoint('video-widget-mount')}}` — it cannot
   be in the static output. Such files must not be deleted; check
   `node_modules/@focus-reactive/react-app-layer/dist/` too.
2. **Pages with no CMS data.** The template is in the repo, but the page is silently skipped
   during the build because Hygraph has nothing under its `pageKey`. Of the 13 `jsn` templates,
   only `index`, `checkout` and `faq` build today. A class in such a template is live — the
   page simply is not published yet.

**Still grey area** — files tied to pages that have not built since 2024–2025
(`extended`, `teams`, `attendee`). Formally live: fill the CMS and they are needed again.

- [ ] Settle with the team what happens to the `extended` (last rendered 2024) and `teams`
      (2024) pages. If they are not planned any more, delete both templates and styles:
      `_text-content.sass`, `_dates-map.sass`, `_for-boss.sass`, `_teams.sass`
- [ ] `_sponsors-offers.sass` — used on `attendee.html`, last rendered 2023, but the class is
      also in the react layer. Check separately
- [ ] Run the same pass over the other 28 conferences — the picture there is surely the same

---

## 3. Move every conference onto the section loop

**Reference:** [jsn/templates/index.html:23](../src/conferences/jsn/templates/index.html#L23)

```njk
{% for section in pages[pageKey].sections %}
  {% if section.key == 'Hero' %}
    {% set heroData = section %}
    {% include "parts/_hero.html" %}
  {% endif %}
  ...
{% endfor %}
```

The CMS decides which sections exist and in what order, not hardcoded template order.

**Where we are:** only `jsn` (3 pages) and `rsasia` (1 page) use the loop. The rest are on the
old `{% if pages[pageKey].pageSections.X %}` pattern, where the order is hardcoded.

- [ ] Finish `jsn`: legacy conditions remain in `index.html` below the loop
      (`forBoss`, `performances`, `twitts`, `popVideos`, `companyTicket`, `discountForm`) —
      move them into the loop once Section entries exist in Hygraph
- [ ] Roll the loop out to the remaining `rsasia` pages
- [ ] Then one conference at a time, starting with the closest events
- [ ] Related: navItem section anchors — 12 of 22 section ids do not match their keys, a
      key→id table is needed (see project memory)

---

## 3.5. Per-conference JS: `main.js` with imports

**How it works.** `src/conferences/$key/js/main.js`, when present, is a second webpack entry next to
`app.js` ([webpack.config.js](../webpack.config.js)), so it can `import` shared components.
[jsConf](../gulp/tasks/jsConf.js) and [copy](../gulp/tasks/copy.js) skip it, or the raw source would
overwrite the bundle. ESLint (`fix: true`) excludes `src/conferences/`. Other files in `js/` are still
copied as is — `vjsl/js/three-scene.js` is a prebuilt bundle and must not be named `main.js`.

`src/components/` is split by bundle:

- `app/` — imported by `src/app.js`, ships to every conference
- `main/` — imported by a conference's `js/main.js`, only where needed
- `utils/` — helpers the components import

**Left to do:**

- [ ] One hero-video component. Three copies behave differently: `jsn` (`main.js`, honours
      `prefers-reduced-motion`, `data-video-src`), `rdb` (`main.js`, removed under 767px and on
      `resize`), `rsasia` (`main.js`, inserted on `load`)
- [ ] `c3`'s video weighs **18 MB**, `jsnus` 17 MB, `nodeconf` 11 MB. Check whether those sizes
      are needed, and whether they load on mobile at all
- [ ] With the hero video on there is **no** `background-image` in
      [jsn _hero.html](../src/conferences/jsn/templates/parts/_hero.html) — the background is empty
      until the video starts. Decide whether to set a poster
- [ ] `c3` — its typewriter is woven into GSAP animations and types once, no loop; it does not port
      to `main/typewriter.js` mechanically

## 3.6. Inline scripts in `src/partials/js/`

`src/partials/js/` holds **HTML partials with an inline `<script>`**, included through nunjucks
(not to be confused with the js components in `src/components/`). There are three:
`_filter-hero-buttons.html`, `_prefill-tito-widget.html`, `_sort-ticketsV2.html`.

The catch: they are included almost everywhere (`_filter-hero-buttons` in 25 conferences), so
any edit there touches the whole project and needs before/after behaviour checks.

**Done:** `_filter-hero-buttons.html` refactored. Two bugs fixed on the way:

1. In the final phase (the week after the conference) it hid the classes `js-hero-btn-1/-2/-3`
   with a dash, while [_hero-buttonsV2.html](../src/partials/_hero-buttonsV2.html) generates
   `js-hero-btn1/2/3` — without. The buttons never hid.
2. The fallback `new Date(ems) || new Date(conferenceStart)` never worked:
   `new Date('garbage')` returns `Invalid Date`, which is a truthy object. Replaced with an
   `isNaN` check.

Behaviour compared against the old version at 12 points on the timeline (−40d … +14d) — matches
everywhere except the fixed bug.

**Left to do:**

- [ ] `_prefill-tito-widget.html` and `_sort-ticketsV2.html` (9.8 KB) have not been looked at —
      they likely have the same problems
- [ ] Consider moving this logic into `src/components/` as ordinary js modules: today the code
      is inlined into every page and goes through neither ESLint nor minification

---

## 3.7. Remove the inline `confFinished` constant from every conference

**After this PR is merged.**

The conference end date used to reach JS through a global: an inline `<script>` in
`_layout.html` declared `const confFinished`, and the `popup-promo.js` and `noticePanel.js`
components read it as a global (ESLint complained `confFinished is not defined`).

**Done:** both components now take the date from `eventsBus`, like everything else:

```js
const { eventInfo } = eventsBus.content;
const confFinished = eventInfo.conferenceFinish || eventInfo.emsEvent.endDate;
```

The precedence is kept from the original and it matters: `jsn` gets `conferenceFinish` as
`null` and only has the date in `emsEvent.endDate`, while `c3`'s two values differ by a day.

The inline script is removed from `_layout.html` **in `jsn` only**.

**Left to do:**

- [ ] Delete `<script>const confFinished = ...</script>` from `templates/layouts/_layout.html`
      in the other 23 conferences:
      `aics`, `aics-asia`, `aics-berlin`, `aics-nyc`, `c3`, `doconf`, `gqconf`, `jsnus`,
      `mlconf`, `nodeconf`, `qaconf`, `radv`, `radv-canada`, `rdb`, `rs`, `rsasia`, `rsus`,
      `tljs`, `tljs-london`, `tsc`, `vjsl`, `wes`, `wgds`

      It is simply unused there now — the components ignore it and nothing conflicts (a `const`
      inside an ES module is local). So this is cleanup, not an urgent fix.
- [ ] Archived builds (`src/conferences/*/2024/`, `2025/` and so on) need **no** changes — that
      is finished HTML from past years

---

## 3.8. Drop `remoteSwitchLink` from every schedule page

**After the whole site is on Payload.**

The remote / in-person toggle used to be told where to point from the outside. Each schedule
page declared the other page in its front matter (`remoteSwitchLink: schedule-offline`), and
[src/partials/_remote-switch.html:9](../src/partials/_remote-switch.html#L9) fell back to
`pagesPieceOfTexts.remoteSwitch__remoteLink` from Hygraph when it was missing — three sources
for what is always the same pair of URLs.

**Done:** the Payload copy
[src/partials/payload/blocks/_remote-switch.html](../src/partials/payload/blocks/_remote-switch.html)
builds both links itself from `subPath` + `/schedule` / `/schedule-offline`, and `jsn`'s two
schedule pages no longer carry the variable. Whether the toggle renders at all is now the
`remoteSwitch` checkbox on the Schedule block, not the presence of a link.

**Left to do:**

- [ ] Delete `remoteSwitchLink` from the front matter of `schedule.html` and
      `schedule-offline.html` — 44 files across 22 conferences:
      `aics`, `aics-asia`, `aics-berlin`, `aics-nyc`, `c3`, `doconf`, `jsnus`, `jsnus-aijs`,
      `nodeconf`, `qaconf`, `radv`, `radv-canada`, `rdb`, `rs`, `rsasia`, `rsus`, `tljs`,
      `tljs-london`, `tsc`, `vjsl`, `wes`, `wgds`

      Only after the conference is on Payload — the shared partial still reads the variable,
      so removing it early sends both links to `/`.
- [ ] Drop `remoteSwitch__remoteLink` from `pagesPieceOfTexts` in Hygraph once the shared
      partial is gone
- [ ] `remix` also has it, but is retired and never deployed — no action

---

## 4. Add an LLM

No detail yet — the scope needs pinning down, and what is actually meant (an LLM assistant on
the site? content generation? something in the build pipeline?).

- [ ] Write the requirements

---

## 5. Drop the unnecessary GSAP and jQuery includes

### GSAP

Only `c3` still includes it (3.12.2 cdnjs, `ScrollTrigger`, `TextPlugin`); `c3` is inactive.

### jQuery

- [ ] `dummy/templates/layouts/_layout.html:54` — jQuery **1.9.1** (2013), check and remove
- [ ] `rdb/templates/layouts/_layout.html:117` — same thing

> Note: `rs` and `rsasia` turn up in a grep for `jquery`, but that is the internals of the
> inline VWO script (`use_existing_jquery`), not a library include. Leave them alone.

---

## 6. Checkout: one widget per page, and dead data paths

Found 2026-08-19 while working on the jsn checkout. Neither item is Payload work — both
reproduce on the current Hygraph path in any conference with two tabs.

### 6.1. The sorting script assumes a single widget on the page

Three functions in [_sort-ticketsV2.html](../src/partials/js/_sort-ticketsV2.html) reach
for the first matching element on the page instead of their own widget's:

- [ ] `addTitoDiscountButton` (line 217) — `document.querySelector('.tito-discount')`,
      so the promo code button only ever appears in the first tab. Needs
      `querySelectorAll` plus a check for a button that is already there.
- [ ] `addMultipassBlockIntroTickets` (line 99) — moves the banner into
      `document.querySelector('.tito-widget-form > div')`, always the first form. Its
      guard is dead too: `.tito-release .multipass-ticket` never matches, because the
      `multipass-ticket` class goes on the `.tito-release` itself rather than a
      descendant, so the move repeats on every section iteration.
- [ ] `handleTitoAnchors` (line 237) — binds a listener to `document` inside
      `on:widget:loaded`, once per widget, so the listeners pile up.

### 6.2. The partial reads the side panel from a shape the page no longer has

[_checkoutV2.html](../src/partials/sections/_checkoutV2.html) takes `addons`,
`multipassBanner`, `waitlistForm` and `whatToExpect` from
`pages[pageKey].pageSections.*`, but a page on Hygraph's newer shape has no
`pageSections` node at all — the data sits in `sections[].components.*`. Only
`priceIncrease` renders, because it is the one read through `checkoutData.components`.

jsn 2027 shows it plainly: `addons` are filled in the CMS
(`sections[0].components.addons`) and the panel on the page is empty.

Worse, the widgets themselves are read the same way — `pageSections.checkout.default.link`
and `.remote.link`. jsn has those in neither shape, so `build/jsn/checkout.html` currently
carries `<tito-widget event="">` and the ticket page does not work. The links live in the
Payload `checkout` block; the page moves onto it in
[stage 4](payload-migration-plan.md#stage-4--the-other-jsn-pages).

- [ ] Point the four blocks at `checkoutData.components.*`
- [ ] Check the other conferences: which ones already have a checkout page on the new shape

---

## 7. Admin preview tables for EMS-backed sections

Seven section blocks hold only the copy above a list — the rows come from EMS at build
time and are never authored in the CMS: `speakers`, `pastSpeakers`, `mcs`, `committee`,
`workshops`, `sponsors`, `discussions`. In the admin those sections therefore look
empty: an editor opens `Speakers`, sees a lone `title` field, and cannot tell whether
the section will render fourteen people or nothing.

The idea: one shared read-only table under the authored copy — one style, two text
columns, no editing — purely so the editor can see the section has content. Built once
and rolled back; not migration work, so it lives here.

What the prototype settled, worth not rediscovering:

- **One registry is the whole extension point.** An entry is
  `{ label, columns, load(conference) }`; the server flattens rows to strings before
  they leave, so the endpoint and the table component never learn an EMS shape. Adding
  a table stays one entry plus one line in the block, and every table keeps one style.
- **`load` must take the whole conference, not an EMS id.** Not every such list is EMS:
  `zoomBars` is derived from the Hygraph schedule tracks (the `formattedMainTracks`
  reduce in `graphql-content-layer/src/fetch-pages.js`), even though
  [ZoomBars.ts](../payload/src/blocks/ZoomBars.ts) says EMS. Hand the loader the whole
  conference and a non-EMS source needs no new plumbing.
- **A `ui` field is the right vessel.** No column, no API output, invisible to the
  bridge — verified: nothing appeared in `/api/pages` and the block table gained no
  column. It carries the component and the source key through `clientProps`, the way
  `rowLabel` and `UserBadge` already do.
- **It needs a server hop**, as a Payload custom endpoint (`endpoints` in the config,
  so no Next route collides with the `api/[...slug]` catch-all). That resolves
  `emsEventId` from the conference server side, keeps the preview from depending on EMS
  sending CORS headers, and lets it check `req.user` — `pages` is publicly readable, so
  the preview has to guard itself.
- **Four sources are one shape.** `speakers`, `speakers/past`, `users?role=MC` and
  `users?role=PC` all wrap the person under `speaker`: `speaker.name`,
  `speaker.company` (avatars sit at `avatar.url` and `speaker.avatar.url`, left out —
  the columns are text only). `workshops` is `title` plus `speaker.name` or
  `trainers[].name`. `partners` is `name` plus `type`. `discussion-rooms` should be
  `title` plus `speakers[].name`, taken from the layer rather than a live payload —
  every reachable event answered `[]`.
- **The admin form re-renders on every keystroke**, so the fetch has to be cached per
  (source, conference) or a page with seven tables hammers EMS. Consequence to design
  for: saving the page does not refresh the list, so the table needs its own Refresh
  control, and the EMS fetch needs `cache: 'no-store'` for it to mean anything.
- **`Use EMS data` is advisory for sponsors.** `fetch-sponsors` calls `getPartners`
  regardless of the switch, so a table that hid rows when it is off would lie. Show the
  rows and say the switch is off.
- **Live data to test against.** jsn 2027 (event 192) has committee 5, partners 11,
  past speakers 7, and zero speakers, workshops, MCs and discussion rooms — empty is
  the truth there, not a bug. Event 190 (TechLead Conf London 2026) has 14 speakers and
  one workshop; point `emsEventId` at it to see a populated table.

- [ ] Decide whether the tables are worth the surface at all — they are reference
      material for editors, not something the site reads
- [ ] If yes, rebuild after [stage 7](payload-migration-plan.md#stage-7--ems-moves-into-the-bridge),
      when the bridge owns the EMS client and the preview can share it

---

## 8. One background block for every section

No section renders a CMS background yet. The hero keeps the hardcoded poster it has
always had, and only the video url comes from the CMS:

```
<section class="hero" style="background-image: url(img/hero_video.jpg);" id="hero">
...
<div class="hero__video js-hero-video" data-video-src="{{ heroBg.url }}"></div>
```

The data side is already there and shared: `background` (upload), `overlay`,
`overlayOpacity` and `paddingY` all come from `sectionStyleFields()` in
[fields/background.ts](../payload/src/fields/background.ts), so every section that opts
into the Style tab receives the same shape — nothing reads it.

Wanted: one reusable partial (or mixin) that takes the `background` upload and renders
the section's background itself — picking video or image off `mimeType`, and owning the
overlay and padding that ship with it. A section then declares its background instead of
building it, and the hardcoded posters go away.

Until it exists, sections keep their current hand-written background — deliberately, so
the branching is written once in the shared block rather than three times on the way
there.

- [ ] Write the shared background block and decide where it lives (`partials/payload/`)
- [ ] Move the hero onto it, then the sections that opt into the Style tab
- [ ] Fold `overlay` / `overlayOpacity` / `paddingY` into the same block
