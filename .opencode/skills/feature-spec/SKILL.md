---
name: feature-spec
description: >-
  Create or update a feature spec in specs/01-features/ from a description,
  and create or update the view, schema, and component specs it needs.
  Use when the user asks to add, update, or refine a feature (e.g. "add a
  feature for chapter management", "update the novel management spec").
  When the description reports a bug, create bug tasks instead of adding to
  a feature — bugs do not go into features.
---

# Feature Spec

Create or update a feature spec in `specs/01-features/` from a description, and create or update the view, schema, and component specs it needs.

## Input

A description of the feature, provided by the user.

## Steps

1. **Ensure the `dev` branch**: spec changes must be made on the `dev` branch — never directly on `main`. If the current branch is `main`, switch to `dev` first.
2. **Read the description.** If it is ambiguous — missing behavior, inputs/outputs, edge cases, or which views/schemas/components it needs — ask the user before writing anything. Do not invent design decisions.
3. **Detect bugs.** If the description reports a bug (e.g. "the form loses focus", "the view does not show the placeholder"), do NOT create or update a feature spec — bugs do not go into features. Instead, create bug tasks (see **Bug tasks** below) and stop. If the description mixes bugs and features, handle the bugs as bug tasks and the features as feature specs.
4. **Check for an existing feature spec** that matches the description (search `specs/01-features/`). If one exists, update it. If not, create a new one with the next sequential number (`<number>-<slug>.md`).
5. **Write/update the feature spec** following the format in `specs/01-features/README.md`:
   - **Behavior** — what the feature does.
   - **Inputs / outputs** — the data the feature takes and produces.
   - **Edge cases** — the edge cases and how they are handled.
   - **Acceptance Criteria** — the checklist from `AGENTS.md` (spec updated, implementation, unit tests, integration tests, tests pass, no regressions), unchecked until done.
   - Optional **Related views**, **Related schemas**, **Related components**, **Related tasks** sections, each linking to the relevant spec files.
6. **Update the feature index** in `specs/00-project.md` (add a row if the feature is new).
7. **Determine what views, schemas, and components the feature needs** and create or update them:
   - **Views** — if the feature needs a new view, create `specs/02-views/<slug>.md` following the format in `specs/02-views/README.md`; update the view index in `specs/00-project.md`; update the feature's **Related views** section; update the view's **Related features** section.
   - **Schemas** — if the feature needs a new database object, create `specs/04-schema/<slug>.md` following the format in `specs/04-schema/README.md`; update the schema index in `specs/00-project.md`; update the feature's **Related schemas** section; update the schema's **Related features** section.
   - **Components** — if the feature needs a new reusable component, create `specs/05-components/<slug>.md` following the format in `specs/05-components/README.md`; update the component index in `specs/00-project.md`; update the feature's **Related components** section; update the component's **Related features** and **Related views** sections.
   - If a view/schema/component already exists and the feature uses it, just add the link to the feature's Related sections and add the feature to the existing spec's **Related features** section.
8. **Update Related sections** in the existing specs (views/schemas/components) to link the feature.
9. **Track the changes in `specs/CHANGELOG.md`** — add bullets to the current build section (the last section without a summary). If the current build is closed (has a summary), ask the user to specify a new build.

## Bug tasks

When the description reports a bug, create one bug task per bug in the current build's task folder (`specs/03-tasks/<build>/`), named `<number>-<slug>.md` with the next sequential number. A bug task follows the same format as any task (Build, Description, Attached features, Attached views, Dependencies, Acceptance criteria, Status), but:

- **Attached features** — the feature whose behavior is broken (at least one).
- **Attached views** — the view(s) where the bug manifests (zero or more).
- **Acceptance criteria** — a checkbox for the bug fix (e.g. `- [ ] Bug fixed`) and a checkbox for unit tests (e.g. `- [ ] Unit tests written and passing`).
- **Status** — `[ ] Pending`.

Bug tasks are not indexed in `specs/00-project.md`. The specs of the task's attached features and views list it in their **Related tasks** section. Bug tasks are implemented in a `bug/<slug-da-task>` branch and merged into `dev` when done.

After creating the bug tasks:

- Add the bug tasks to the **Related tasks** section of the attached features and views.
- Add a row for each bug task to the build's `README.md` (number, title, status).
- Track the changes in `specs/CHANGELOG.md` — add bullets to the current build section (the last section without a summary). If the current build is closed (has a summary), ask the user to specify a new build.

## Rules

- **Do NOT implement code.** This skill only creates or updates specs and tasks. After the specs and tasks are created and committed, STOP and wait for the user to ask for the implementation. Do not write, edit, or run any code (no `src/` changes, no `npm run build`, no commits of implementation).
- Do NOT modify tasks (tasks are immutable).
- Do NOT check acceptance criteria boxes.
- Do NOT invent design decisions — ask the user when the description is ambiguous.
- Any spec change requested by the user must be made on the `dev` branch — never directly on `main`.

## Stop condition

After completing the steps above (specs, views, components, tasks, indexes, CHANGELOG, commit), the skill is DONE. Do not proceed to implementation. End your response with a summary of what was created/updated and ask the user if they want the implementation to start.
