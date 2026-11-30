# Components

Every reusable UI component is described in this folder — one file per component, named `<slug>.md`.

A component is a reusable piece of UI (in the app's UI source) that views and other components can embed. Components are documented by their **props** (the arguments they can be opened with) and their **output** (what they return or emit when they finish).

## Component document format

Every file in this folder must contain the following sections:

- **Description** — what the component is and what it does.
- **Props** — the arguments the component takes (name, type, required or not, description).
- **Output** — what the component returns or emits, and when.
- **Edge cases** — the edge cases and how they are handled.
- **Related views** — the views in `specs/02-views/` that use this component, linked to their files.
- **Related features** — the features in `specs/01-features/` that use this component, linked to their files.
- **Related tasks** — the tasks in `specs/03-tasks/` attached to this component, linked to their files.

Components are indexed in the **Components** table in `specs/00-project.md`; add a link there when a component is specified.
