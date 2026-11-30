# Schema

Every object stored in the database is described in this folder — one file per object, named `<slug>.md` (e.g. `novel.md`, `chapter.md`).

Database objects are the domain entities the app persists — the entities defined in `specs/00-project.md` — plus any additional object a feature requires.

Objects are indexed in the **Schema** table in `specs/00-project.md`; add a link there when an object is specified. A document is written before the database schema and migrations for that object are created.

## Schema document format

Every file in this folder must contain the following sections:

- **Description** — what the object represents and where it is used.
- **Fields** — the fields the object stores (name, type, required or optional, description).
- **Relations** — the relations to other database objects, linked to their files in this folder.
- **CRUD operations** — the create, read, update, and delete operations available on the object. Each operation describes its inputs, outputs, and edge cases.
- **Related features** — the features in `specs/01-features/` that use this object, linked to their files.
- **Related tasks** — the tasks in `specs/03-tasks/` attached to this object, linked to their files.
