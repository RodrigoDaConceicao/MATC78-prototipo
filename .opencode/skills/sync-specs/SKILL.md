---
name: sync-specs
description: >-
  Synchronize feature specs with view, schema, and component specs: verify
  that every view, schema, and component is referenced by at least one feature
  (and that Related sections are consistent in both directions). If a view,
  schema, or component exists without a feature, ask the user whether to
  create a feature to contain it. Use when the user asks to sync, check, or
  audit the specs (e.g. "sync the specs", "check that views/schemas/components
  have features").
---

# Sync Specs

Synchronize the feature specs in `specs/01-features/` with the view, schema, and component specs in `specs/02-views/`, `specs/04-schema/`, and `specs/05-components/`.

Views, schemas, and components are complementary specs to features: they are reusable across features and should not exist without a feature.

## Input

None (or optionally a specific spec to check).

## Steps

1. **Ensure the `dev` branch**: spec changes must be made on the `dev` branch — never directly on `main`. If the current branch is `main`, switch to `dev` first.
2. **Read all specs**: every file in `specs/01-features/`, `specs/02-views/`, `specs/04-schema/`, and `specs/05-components/` (excluding READMEs).
3. **Check every view, schema, and component has at least one feature**:
   - **Schemas** — check the **Related features** section of each schema spec. If empty or missing, the schema exists without a feature.
   - **Components** — check the **Related features** section of each component spec. If empty or missing, the component exists without a feature.
   - **Views** — check that at least one feature's **Related views** section links to the view. If no feature links to it, the view exists without a feature.
   - If any view, schema, or component exists without a feature, **ask the user** whether they want to create a feature to contain it (e.g. via the `feature-spec` skill). Do NOT create the feature silently.
4. **Check bidirectional consistency**:
   - Every feature's **Related views**, **Related schemas**, and **Related components** sections link to specs that exist and that link back to the feature.
   - Every view/schema/component's Related sections link to features that exist and that link back.
   - Fix inconsistencies by adding/removing the missing links (on `dev`).
5. **Check the indexes** in `specs/00-project.md` — every feature, view, schema, and component spec is listed in the corresponding index. Add missing rows.
6. **Track the changes in `specs/CHANGELOG.md`** — add bullets to the current build section (the last section without a summary). If the current build is closed (has a summary), ask the user to specify a new build.

## Rules

- Do NOT implement code.
- Do NOT modify tasks (tasks are immutable in closed builds; tasks in the current build may be modified).
- Do NOT invent design decisions — ask the user when the description is ambiguous.
- Do NOT create a feature to contain an orphan view/schema/component without asking the user first.
- Any spec change requested by the user must be made on the `dev` branch — never directly on `main`.
