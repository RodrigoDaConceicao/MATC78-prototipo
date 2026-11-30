# AGENTS.md

## Project

Auto Brain (Baixa Fidelidade) — Protótipo de baixa fidelidade da interface da plataforma Auto Brain — plataforma de formação inicial para funcionários (cultura, diversidade e inclusão, ética, capacitação técnica e desenvolvimento profissional). Apenas a interface é implementada; todo o resto é mockado.

**All design decisions, the domain model, and feature definitions live exclusively in the `specs/` folder.** This file is only orientation.

- `specs/00-project.md` — project overview, domain model, tech stack, persistence, feature index, view index, schema index
- `specs/01-features/` — one file per feature (source of truth for that feature; document format in `specs/01-features/README.md`)
- `specs/02-views/` — one file per view (source of truth for that view; document format in `specs/02-views/README.md`)
- `specs/03-tasks/` — tasks organized by build (one folder per build version, one file per task, attached to at least one feature and any number of views; document format in `specs/03-tasks/README.md`)
- `specs/04-schema/` — one file per database object: fields, relations, CRUDs (document format in `specs/04-schema/README.md`)
- `specs/05-components/` — one file per reusable UI component (document format in `specs/05-components/README.md`)
- `specs/CHANGELOG.md` — tracks changes made to the specs, one section per build (see **Spec changes tracking** below)

Before implementing or changing a feature:
1. Read its definition in `specs/01-features/` (create one if missing — next sequential number, `<number>-<slug>.md`, and link it from the feature index in `specs/00-project.md`).
2. Implement to that spec.
3. Follow the Feature Acceptance Criteria below and keep the checklist in the feature file updated.

Before implementing or changing a view:
1. Read its definition in `specs/02-views/` (create `<slug>.md` if missing, following the format in `specs/02-views/README.md`, and link it from the view index in `specs/00-project.md`).
2. Implement to that spec.

Before working on a task:
1. Read its definition in `specs/03-tasks/<build>/` (create one if missing — next sequential number, `<number>-<slug>.md`, following the format in `specs/03-tasks/README.md`). A task is attached to at least one feature and any number of views, and declares its **Dependencies** (tasks that must be implemented before it).
2. List the task in the **Related tasks** section of the specs of its attached features and views.

## Builds

The **app version must reflect the current build**: the version field in the project's manifest (e.g. `package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, or any other place the app version is declared) must match the build version of the current build (the folder name in `specs/03-tasks/`, e.g. `0.1.0`). When a new build starts, the app version is updated to the new build version.

Tasks are organized by **build**. Each build is a folder in `specs/03-tasks/` named with the build version (e.g. `0.1.0/`). Each build folder contains:

- A `README.md` with the list of tasks in the build (number, title, status).
- One file per task, named `<number>-<slug>.md`.

Tasks in **closed builds** (builds with a summary in `specs/CHANGELOG.md`) are **immutable**: once a task is created, it cannot be modified. If a task needs to change, a new task is created instead. Tasks in the **current build** (the build without a summary, i.e. still in the specification phase) may be modified. Each task is tied to a specific build; the build is recorded in the task file.

All specs except tasks in closed builds (`specs/00-project.md`, `specs/01-features/`, `specs/02-views/`, `specs/04-schema/`, `specs/05-components/`, and tasks in closed builds) can be modified during development. Tasks in the current build may be modified.

## Spec changes tracking

Whenever the user asks for changes to the project specs, those changes must be tracked in `specs/CHANGELOG.md`.

**Any spec change requested by the user must be made on the `dev` branch** — never directly on `main`.

- `specs/CHANGELOG.md` has one section per build, named after the build version (e.g. `## Build 0.1.0`).
- Each build section lists, as bullet points, each change made to the specs during that build.
- At the end of each build section, there is a small summary of the build.
- A build is closed when it has a summary. A build without a summary is the current build.
- The current build is always the last section in the file.
- If the build is already closed (has a summary) and the user asks for spec modifications, do NOT track the change in that build. Instead, ask the user to specify a new build to implement the changes.

## Branching

- `main` is protected: it only receives merges from `dev` and must never be modified directly.
- All work — including any spec change requested by the user — happens on `dev` (or on a feature branch merged into `dev`).
- **Every task implementation must be done in its own branch**, then merged into `dev`. No task is implemented directly on `dev`.
  - Branch naming:
    - `feat/<slug-da-task>` — for feature work (e.g. `feat/implement-app-window`).
    - `bug/<slug-da-task>` — for bug resolution (e.g. `bug/fix-app-window`).
  - The branch is created from `dev`, the task is implemented and tested there, and the branch is merged back into `dev` when the task is done.

## Unit tests

Unit tests are embedded in the task file as an acceptance criterion. A task that implements a feature or component must include a checkbox for unit tests in its **Acceptance criteria** section (e.g. `- [ ] Unit tests written and passing`). Unit tests are not implemented in dedicated tasks.

## Merge flow

When a task is done:

1. The task is merged into `dev`.
2. Integration tests are run.
3. When all integration tests pass, the build is merged with `main` and the build is ready.

`main` is only ever updated by merging `dev` into it — never by direct commits.

Before implementing or changing a database object (or its CRUD operations):
1. Read its document in `specs/04-schema/` (create one if missing — named `<slug>.md`, following the format in `specs/04-schema/README.md` — and link it from the schema index in `specs/00-project.md`).
2. Implement to that spec, and mirror it in the database schema and migrations.

Before implementing or changing a reusable UI component:
1. Read its document in `specs/05-components/` (create one if missing — named `<slug>.md`, following the format in `specs/05-components/README.md` — and link it from the component index in `specs/00-project.md`).
2. Implement to that spec.

## Rules

- **Do not invent or assume anything that was not specified.** Never make up design decisions, behaviors, requirements, or content on your own.
- Implement only what is explicitly defined in the specs or explicitly requested by the user.
- If the spec is silent on something, or ambiguous, **ask the user** before choosing — do not fill the gap yourself.
- Do not add features, edge-case handling, or "nice to have" extras that were not requested.

## Commands

- `npm run dev` — development mode (see `README.md`)
- `npm run preview` — production build then launch the app
- `npm run build` — build the app
- `npx tsc --noEmit` — type-check without emitting
- `n/a (protótipo mockado, sem testes formais)` — run unit tests
- `n/a (protótipo mockado, sem testes formais)` — run integration tests
- `n/a (sem banco de dados — tudo mockado)` — create/apply a migration
- `n/a (sem banco de dados — tudo mockado)` — regenerate the database client

## Structure

```
Auto Brain (Baixa Fidelidade)/
  app/                      # Application source
  database/                 # Database schema and migrations (mirrors specs/04-schema/)
  tests/e2e/                # Integration tests
  out/                      # Build output (generated — never edit by hand)
  specs/                    # All project design decisions and feature definitions
    00-project.md           # Overview, domain model, feature index, view index, schema index
    01-features/            # One file per feature (README.md defines the format)
    02-views/               # One file per view (README.md defines the format)
    03-tasks/               # Tasks organized by build (one folder per build version; README.md defines the format)
    04-schema/              # One file per database object (README.md defines the format)
    05-components/          # One file per reusable UI component (README.md defines the format)
    CHANGELOG.md            # Tracks changes made to the specs, one section per build
```

## Feature Acceptance Criteria

A feature is only considered done when ALL of the following are met:

1. **Spec updated** — the feature has a definition file in `specs/01-features/` (behavior, inputs/outputs, edge cases), linked from the feature index in `specs/00-project.md`.
2. **Implementation** — the feature is implemented in the app, following its spec.
3. **Unit tests** — the feature's logic has unit tests covering the happy path and edge cases. Tests must be runnable headlessly (no app window required for pure logic).
4. **Integration tests** — the feature has integration tests that exercise the full path as the app uses it (e.g. UI → bridge → main-process handler), not just isolated functions.
5. **Tests pass** — `n/a (protótipo mockado, sem testes formais)` (and `npx tsc --noEmit`) pass with the new tests included.
6. **No regressions** — existing tests still pass.

Each feature definition file in `specs/01-features/` MUST end with an `## Acceptance Criteria` checklist containing one checkbox per criterion above (unchecked until done):

```markdown
## Acceptance Criteria

- [ ] Spec updated
- [ ] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
```

Check a box only when that criterion is actually met; a feature is done when all boxes are checked.
