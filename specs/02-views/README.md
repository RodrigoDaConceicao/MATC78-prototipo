# Views

Every view the app has is described in this folder — one file per view, named `<slug>.md`.

A view is a screen or region of UI the app can present. Views are navigable: each view documents its **entry points** (the ways the user can navigate to it) and the views it can **display** in turn.

## View document format

Every file in this folder must contain the following sections:

- **Purpose** — what the view is for.
- **Entry points** — the ways the user can navigate to the view (e.g. menu item, button in another view, app startup).
- **Display modes** — how the view can be displayed. A view may accept multiple display modes for different purposes. The modes are:
  - `full-page` — occupies the app's main window area.
  - `modal` — overlays the caller view.
  - `subview` — displayed as a subview of the caller.
  - `component` — embedded as a region inside another view.
- **Arguments** — the arguments the view can be opened with (name, type, required or not, description).
- **Displays** — the other views this view can open or display (linked to their files in this folder).

A view spec may include additional sections describing the view's layout and specific user interactions, placed between **Display modes** and **Arguments** (e.g. **Layout** — the view's regions and their visual arrangement, sizes, and aspect ratios; **Deletion** — how the user deletes an item from the view).

A view spec may include a **Related tasks** section listing the tasks in `specs/03-tasks/` attached to this view.
