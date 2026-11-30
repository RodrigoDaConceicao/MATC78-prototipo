---
name: build
description: >-
  Orchestrate the implementation of all tasks in the current build: each task
  in a feat/ or bug/ branch, unit tests implemented and passing, merge to dev,
  then integration tests. With integration validated, do NOT merge to main
  unless the user passes the deploy argument. Use when the user asks to build
  the current build (e.g. "build the current build", "run the build", "deploy
  the build").
---

# Build

Orchestrate the implementation of all tasks in the current build, then validate integration, then (only with the `deploy` argument) merge to `main`.

## Input

Optional argument: `deploy`.

- `/build` — generate code + tests, end on `dev`.
- `/build deploy` — merge with `main` and create a branch named after the build as a checkpoint.

## Steps

1. **Ensure the `dev` branch**: spec changes must be made on the `dev` branch — never directly on `main`. If the current branch is `main`, switch to `dev` first.
2. **Determine the build**: the current build (the last section in `specs/CHANGELOG.md` without a summary). If the current build is closed (has a summary), ask the user to specify a build version.
3. **Read the build's README.md** and task files in `specs/03-tasks/<build>/`.
4. **For each task** (in dependency order — the file/number order is NOT important; only the dependencies between tasks matter: a task must be implemented after any task listed in its **Dependencies** section):
   a. **Create a branch** `feat/<slug>` or `bug/<slug>` (slug from the task file name, e.g. `implement-app-window` → `feat/implement-app-window`). Use `bug/` for bug-resolution tasks (if the task is a bug fix — the task file should indicate; otherwise `feat/`).
   b. **Implement the task** per its spec (code + unit tests).
   c. **Run `{{TEST_COMMAND}}` and `{{TYPECHECK_COMMAND}}`** — both must pass.
   d. **Update the task's Status checkbox** to `[x]` and the build README table.
   e. **Merge the branch into `dev`**.
5. **When all tasks are in `dev`**: generate integration tests (`tests/e2e/`) for the features implemented in the build, and run them (`{{TEST_E2E_COMMAND}}`).
6. **If integration passes**:
   - No `deploy` argument: stop on `dev`.
   - `deploy` argument: merge `dev` into `main`, then create a checkpoint branch named after the build (e.g. `0.1.0`) from `main`.
7. **If integration fails**: report the failure, do not merge to `main`.

## Rules

- Do NOT merge to `main` without the `deploy` argument.
- `main` is protected: it only receives merges from `dev` and must never be modified directly.
- Any spec change requested by the user must be made on the `dev` branch — never directly on `main`.
- Do NOT modify tasks in closed builds (tasks are immutable) — only update the Status checkbox and the build README table. Tasks in the current build may be modified.
- Do NOT invent design decisions — ask the user when the description is ambiguous.
