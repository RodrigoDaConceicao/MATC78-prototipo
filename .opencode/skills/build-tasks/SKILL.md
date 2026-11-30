---
name: build-tasks
description: >-
  Create or update all tasks for the next build based on the difference between
  the current features and the features of the last completed build, so the
  next build implements all features. Use when the user asks to create, update,
  or refresh the tasks for the next build (e.g. "create the tasks for the next
  build", "update the tasks based on the new features").
---

# Build Tasks

Create or update all tasks for the next build based on the difference between the current features and the features of the last completed build, so the next build implements all features.

## Input

None (or optionally a build version).

## Steps

1. **Ensure the `dev` branch**: spec changes must be made on the `dev` branch — never directly on `main`. If the current branch is `main`, switch to `dev` first.
2. **Read `specs/CHANGELOG.md`** to find the last completed build (the last section with a summary). If no completed build exists, treat all current features as missing (and note this to the user).
3. **Collect the features attached to the tasks in the last completed build** (from the task files' **Attached features** sections in `specs/03-tasks/<build>/`).
4. **List all current features** in `specs/01-features/`.
5. **Compute the difference**: current features not in the last completed build's feature set.
6. **Determine the next build**: the current build (the last section in `specs/CHANGELOG.md` without a summary). If the current build is closed (has a summary), ask the user to specify a new build version.
7. **For each missing feature**, check if the next build already has a task attached to it. If not, create a new task in the next build's folder (`specs/03-tasks/<build>/<number>-<slug>.md`), following the format in `specs/03-tasks/README.md`:
   - **Build** — the build version.
   - **Description** — what the task is.
   - **Attached features** — one or more features, linked to their files in `specs/01-features/`.
   - **Attached views** — zero or more views, linked to their files in `specs/02-views/` (the views the feature uses, from the feature spec's **Related views** section).
   - **Dependencies** — zero or more tasks (linked to their files in the same build folder) that must be implemented before this task; write `- None` if there are none.
   - **Acceptance criteria** — a checklist including a checkbox for unit tests (e.g. `- [ ] Unit tests written and passing`).
   - **Status** — `[ ]` pending.
   - Task numbering: next sequential number in the build folder.
   - Task slug: kebab-case, e.g. `implement-<feature-slug>`.
8. **Update the build's README.md** — add a row to the table (number, title, status).
9. **Update Related tasks sections** in the attached features and views — add the new task link.
10. **Track the changes in `specs/CHANGELOG.md`** — add bullets to the current build section.

## Rules

- Do NOT implement code.
- Do NOT modify existing tasks in closed builds (tasks are immutable). Tasks in the current build may be modified.
- Do NOT check acceptance criteria boxes.
- Do NOT invent design decisions — ask the user when the description is ambiguous.
- Any spec change requested by the user must be made on the `dev` branch — never directly on `main`.
