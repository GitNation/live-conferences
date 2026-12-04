# How we work

How the team decides and ships changes to the conference sites. Read it before planning or building
a change, because work that fits the code but not the practice gets redone.

## Where work comes from

- Requests come mostly through the Slack channel https://gitnation.slack.com/archives/CUEF50QM8. A
  request names a conference or a family, rarely a file.

## Scope of a change

- A change for one conference usually stays inside its own folder: its styles or its `parts/` files.
- Shared files (`src/partials/`, shared styles and js) reach every conference that includes them, so a
  change there can break another conference. They change rarely and only on purpose; list which
  conferences include a shared file before touching it, and say so in the plan.

## What a person decides

- Any change to a shared file.
- Any change in the CMS: content, schema, migrations.
- New sections and new blocks, and what fields they have.
- Anything a visitor sees: layout, wording, design.
- Which conferences a change applies to.

## What an agent decides

- How a task is implemented, within the conference's own files: which `parts/` file or style file the
  code goes in, names, structure, small refactors. List these choices in the plan so a person can
  reverse any of them.
- Facts the code, `docs/` or the CMS data can answer; an agent finds those instead of asking.

## Rules

- New work goes to Payload. A Hygraph conference changes only to keep it running until it moves.
- On a move to Payload, markup with no Payload block yet stays in place, marked `{# no payload data #}`.
- A button the design needs and the site lacks becomes a `.btn--x` variant, never a restyle of `.btn`
  inside one section.
- Schema changes happen only in `live-conferences-cms`, never here.
- Nothing is committed or pushed without the person's go-ahead. A small fix, once approved, goes
  straight to `master`; anything larger gets its own branch.
- A commit message is one line with a type prefix (`fix: …`), no body.
