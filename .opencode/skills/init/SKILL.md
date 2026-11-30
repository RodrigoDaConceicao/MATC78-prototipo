---
name: init
description: >-
  Initialize the project with a brief description from the user: fills the
  project-specific information (name, description, tech stack, domain model,
  conventions) into AGENTS.md, README.md, and specs/00-project.md. Use when the
  user asks to initialize or set up the project (e.g. "init the project",
  "initialize the project", "set up the project").
---

# Init

Initialize the project by filling the project-specific information into the instructions and specs.

## Steps

1. **Ask the user for a brief description of the project** (what it is, what it does). Do not proceed without it.
2. **Ask the user for the remaining project-specific information**, one question at a time, and do not invent or assume any of it:
   - Project name (used for the folder, the project manifest, and the docs).
   - Tech stack: desktop shell, language, bundler, database, AI provider (if any).
   - Domain model: the entities the app persists and how they relate.
   - Technical conventions: how the app is built/run (e.g. build tool, IPC pattern, UI stack).
   - Testing setup: test libraries and how integration tests run.
3. **Fill in the placeholders** in the project files:
   - `AGENTS.md` — `{{PROJECT_NAME}}`, `{{PROJECT_DESCRIPTION}}`, the command placeholders (`{{DEV_COMMAND}}`, `{{START_COMMAND}}`, `{{BUILD_COMMAND}}`, `{{TYPECHECK_COMMAND}}`, `{{TEST_COMMAND}}`, `{{TEST_E2E_COMMAND}}`, `{{DB_MIGRATE_COMMAND}}`, `{{DB_GENERATE_COMMAND}}`), and the structure section.
   - `README.md` — `{{PROJECT_NAME}}`, `{{PROJECT_DESCRIPTION}}`, `{{REQUIREMENTS}}`, and the command placeholders (`{{INSTALL_COMMAND}}`, `{{DEV_COMMAND}}`, `{{BUILD_COMMAND}}`, `{{START_COMMAND}}`, `{{TEST_COMMAND}}`, `{{TEST_E2E_COMMAND}}`, `{{DB_MIGRATE_COMMAND}}`, `{{DB_GENERATE_COMMAND}}`) to match the actual stack.
   - `specs/00-project.md` — `{{PROJECT_NAME}}`, `{{PROJECT_DESCRIPTION}}`, the tech stack table, the domain model, the app structure, the persistence section, the technical conventions, and the testing section.
4. **Update the project manifest** (e.g. `package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`): set the name and version (`0.1.0`) to match the project.
5. **Confirm** the filled-in files with the user and report what was changed.

## Rules

- Do not invent or assume anything that was not specified. If the user does not provide a piece of information, ask — do not fill it in yourself.
- Only fill in the placeholders and the sections that are explicitly provided. Leave everything else untouched.
- Do not create features, views, schemas, or components — only fill in the project-level information.
