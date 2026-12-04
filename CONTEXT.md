# Glossary

The shared language of the conference sites. Terms only: how the build reads them is in `docs/`,
how the team works is in `docs/how-we-work.md`.

## Conferences

**Brand** - a conference series and its domain, such as JSNation or React Summit. A Payload
`brands` document; its `url` is the root every page address is built from.

**Conference** - one edition of a brand: one event, with its own dates, pages and EMS event. Also
called an **edition**. A Payload `conferences` document, built from one folder.

**Key** - the conference's identity everywhere: the folder name under `src/conferences/`, `CONF_CODE`
in the build, and `key` in Payload. Lowercase letters, digits and dashes, unique.

**Sub-conference** - a conference that is served under its parent's domain, in a sub-folder named by
its `subPath` (`nyc/`, `aijs/`, `london/`). It has its own key and its own folder.

**Family** - a parent and its sub-conferences, such as `aics`, `aics-nyc`, `aics-berlin` and
`aics-asia`. They share styles and templates and build together. `confFamily` names it.

**Compound build** - one build of a whole family, deployed as one site (`build:aics`).

**Retired conference** - a folder no longer shipped: `dummy`, `jsnl`, `jsny`, `remix`, `rsre`,
`doconf`, `gqconf`. What it does says nothing about the live sites.

**Archive year** - a past edition kept as pre-built HTML in a year folder (`src/conferences/<key>/2025/`)
and copied to the site as-is. Never edited.

## Content

**Payload** - the CMS every conference is moving to. Lives in the separate `live-conferences-cms` repo.

**Hygraph** - the legacy CMS. A conference not yet moved to Payload still reads its content there.

**EMS** - GitNation's event management system: speakers, schedule, workshops, prices. The sites never
call it directly; on Payload conferences its data arrives through the CMS.

**Page** - one CMS document of a conference, addressed by conference key plus page key. It is a list of
sections.

**Page key** - the CMS name of a page (`main`, `workshops`, `schedule`). It is usually the file name,
except for a few mapped pairs such as `main` → `index.html`.

**Section** - one block on a page: a hero, a speakers grid, a FAQ. Its kind is its `blockType`, and
each kind has its own template partial.

**Component** - a section built once in the `components` global and shown on every conference that
switches it on, such as a shared banner.

**Hidden** - a row or page an editor switched off. The build drops it; the preview still shows it.

**Published / draft** - the live site builds only what was published; the preview shows drafts.

**Live preview** - the CMS admin rendering a page with this repo's templates, as the editor types,
before anything is published.

## Pages and visitors

**In-person / remote** - the two ways to attend. Some pages exist twice, once per format, such as the
two schedules.

**Fake links** - a page variant for visitors not signed in: ticket links and interactive parts are
replaced by a sign-in prompt.

**Checkout** - the ticket purchase page, run by Tito.
