# Tasks

Every task is described in this folder — one file per task, named `<number>-<slug>.md`, with the next sequential number assigned in creation order.

Tasks are work items attached to features and views: a task is attached to **at least one feature** and to **any number of views**.

## Builds

Tasks are organized by **build**. Each build is a folder in this folder named with the build version (e.g. `0.1.0/`). Each build folder contains:

- A `README.md` with the list of tasks in the build (number, title, status).
- One file per task, named `<number>-<slug>.md`.

Tasks in **closed builds** (builds with a summary in `specs/CHANGELOG.md`) are **immutable**: once a task is created, it cannot be modified. If a task needs to change, a new task is created instead. Tasks in the **current build** (the build without a summary, i.e. still in the specification phase) may be modified.

Each task is tied to a specific build. The build is recorded in the task file (see **Task document format** below).

## Task document format

Every file in a build folder must contain the following sections:

- **Build** — the build version the task belongs to (e.g. `0.1.0`).
- **Description** — what the task is.
- **Attached features** — one or more features, linked to their files in `specs/01-features/`.
- **Attached views** — zero or more views, linked to their files in `specs/02-views/`.
- **Dependencies** — zero or more tasks (linked to their files in the same build folder) that must be implemented before this task. If the task has no dependencies, write `- None`.
- **Acceptance criteria** — a checklist of criteria the task must satisfy, including a checkbox for unit tests (e.g. `- [ ] Unit tests written and passing`).
- **Status** — a checkbox: `[ ]` pending, `[x]` done.

Tasks are not indexed in `specs/00-project.md`. The specs of a task's attached features and views list it in their **Related tasks** section.

## Branching

Each task must be implemented in a feature branch:

- `feat/<slug-da-task>` — for feature work (e.g. `feat/implement-app-window`).
- `bug/<slug-da-task>` — for bug resolution (e.g. `bug/fix-app-window`).

## Unit tests

Unit tests are embedded in the task file as an acceptance criterion. A task that implements a feature or component must include a checkbox for unit tests in its **Acceptance criteria** section (e.g. `- [ ] Unit tests written and passing`). Unit tests are not implemented in dedicated tasks.

## Merge flow

When a task is done:

1. The task is merged into `dev`.
2. Integration tests are run.
3. When all integration tests pass, the build is merged with `main` and the build is ready.

## Specs vs tasks

All specs except tasks (`specs/00-project.md`, `specs/01-features/`, `specs/02-views/`, `specs/04-schema/`, `specs/05-components/`) can be modified during development. Tasks in closed builds are immutable; tasks in the current build may be modified. Tasks must be tied to a specific build.
