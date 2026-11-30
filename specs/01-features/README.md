# Features

Every feature of the app is described in this folder — one file per feature, named `<number>-<slug>.md`, with the next sequential number assigned in creation order.

## Feature document format

Every file in this folder must contain the following sections:

- **Behavior** — what the feature does.
- **Inputs / outputs** — the data the feature takes and produces.
- **Edge cases** — the edge cases and how they are handled.
- **Acceptance Criteria** — the checklist defined in `AGENTS.md` (spec updated, implementation, unit tests, integration tests, tests pass, no regressions), checked only when each criterion is actually met.

A feature spec may include any of the following "related" sections, each linking to the relevant spec files:

- **Related views** — the views in `specs/02-views/` that implement this feature, linked to their files.
- **Related schemas** — the database objects in `specs/04-schema/` this feature uses, linked to their files.
- **Related components** — the components in `specs/05-components/` this feature uses, linked to their files.
- **Related tasks** — the tasks in `specs/03-tasks/` attached to this feature.
