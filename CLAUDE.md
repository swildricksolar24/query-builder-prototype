# CLAUDE.md

This file guides Claude Code (claude.ai/code) when working in this repository.

## Project overview

Query Builder is a clickable design prototype of the Hub 360 **Query Builder flow (v2 redesign)**, built on **Volt**, the hub360 design system. The tokens, components and Storybook setup are copied from the sibling project `../hub360`. The Figma file "DB" supplies the layout, content and behaviour of the screens. **Where the DB file differs from Volt's components or tokens, Volt wins.**

- Design system: Volt. The full reference is in [src/design-system.md](src/design-system.md); read its Tokens and Usage rules before any UI work. [design-system/components.md](design-system/components.md) lists every component.
  - Volt's Figma source is "__Design System - Base" (file key `ieTXU4rFsUAmlEsF93zF5T`).
- Screens: Figma [DB](https://www.figma.com/design/mGnZs7jlgChj7VYOQs93Ph/DB?node-id=11-768) (file key `mGnZs7jlgChj7VYOQs93Ph`), section `11:768` "Hub 360 · Query Builder flow — v2 redesign": eight 1440×900 frames, listed in the table below.
  - The DB file's own v2 components (`10:768`) and the v1 flow (`4:2`, `3:2`) are not built. Volt components stand in for them.
- The design is web only and light only (`<html data-theme="light">`). The phone view (below 900px) is the prototype's own: the nav rails become a drawer and pages stack.
- Git remote: `origin` → https://github.com/swildricksolar24/query-builder-prototype, branch `main`.
- Live site: every push to `main` runs `.github/workflows/pages.yml` (type check, then build) and publishes to GitHub Pages — prototype at https://swildricksolar24.github.io/query-builder-prototype/ (built with `APP_BASE=/query-builder-prototype/`; a copy of `index.html` is `404.html`, so deep links load) and Storybook at https://swildricksolar24.github.io/query-builder-prototype/storybook/. A type error stops the deploy. Pages needs the repo to be public on GitHub's free plan. (In Git Bash, build with `MSYS_NO_PATHCONV=1` or the base path gets rewritten as a Windows folder.)

| Code | Screen | Figma | Route |
| --- | --- | --- | --- |
| 01 | Add the Orders menu | `11:769` | `/navigation` |
| 02 | Connect a database | `11:1191` | `/data-sources/new` |
| 03 | Pick a table to model | `12:1043` | `/data-sources/solartopps` |
| 04 | Set data rules & validate | `12:1539` | `/data-models/order-list` |
| 05 | Build the query | `15:1361` | `/query-builder` |
| 06 | Publish the report (05 + panel `16:1995`) | `16:1518` | `/query-builder/publish` |
| 07 | Live Orders table | `19:1681` | `/orders` |
| 08 | Order detail drawer (07 + drawer `19:2410`) | `19:2146` | `/orders/:orderId` |

`/` opens 01. Menu items with no frame (Dashboard, Views, Forms, Reports) open a "not part of this prototype" page.

## Commands

```bash
npm run dev                # prototype app on http://localhost:5175
npm run build              # type check + production build of the app to dist/
npm run storybook          # Storybook on http://localhost:6009
npm run build-storybook    # static build to storybook-static/
npm run typecheck          # tsc --noEmit
```

Ports 5175 and 6009 let this run alongside hub360 (5173 / 6007) and house-cue (5174 / 6008). `.claude/launch.json` defines `app` and `storybook` for the preview pane.

## Structure

- **`design-system/tokens/tokens.css`, `tokens.json`:** Volt tokens, generated in hub360 from Figma. **Never edit them here.** To change a token, change it in hub360 (Figma first), then copy the files over again.
- **`src/components/`:** two kinds of component live here.
  - **Volt components (70)**, copied unchanged from `../hub360/src/components`, with their names, props, CSS Modules and stories. **Don't edit them here.** A fix belongs in hub360, then gets copied over.
  - **Query Builder components:** built for this project in Volt's style. See the table under "Components Volt doesn't have" below.
- **`src/storybook/`:** `figma(nodeId, name, file?)` (`file` is `'base'` for Volt or `'db'` for this project) and `StateGrid`, both from hub360. `src/docs/` holds the token docs. `.storybook/` is hub360's setup: addon-docs, addon-designs, pseudo-states and addon-mcp, a theme toolbar, and the brand title "Query Builder · Volt".
- **`src/app/`:** the prototype.
  - `App.tsx`: routes, with each screen lazy-loaded. `flow.ts`: the eight screens in order.
  - `shell/AppShell.tsx`: the shell, built from Volt.
    - Header: logo, search, notifications, help, avatar.
    - NavTier1: the DB sidebar's three sections (Workspace, Build, Data & Analytics).
    - NavTier2: the open section's pages (`shell/navigation.ts`).
    - A breadcrumb bar: Breadcrumb plus a "Production" Status.
    - Props: `active`, `breadcrumb`, `crumbPaths`, `overlay`.
  - `shell/Page.tsx`: `<Page>` (page padding and gaps) and `<PageHeader title status subtitle actions>`.
  - `shell/SidePanel.tsx`: the 560px right panel over Volt's Overlay, used by 06 and 08.
  - `screens/<code>-<slug>.tsx` + `.module.css`: one per frame. 06 renders 05 (`BuildTheQueryScreen`) with its panel as `overlay`. 08 renders 07 with the drawer.
  - `prototype/store.tsx`:
    - `useFlowState(key, initial)`: state shared by screens, kept in sessionStorage. Keys are prefixed with the screen code, e.g. `05.query`.
    - `useFillIns(owner, items)`: sample fill-ins for the helper bar.
  - `prototype/toast.tsx`: `showToast(title, { type, body })`, shown with Volt's Toast.
  - `prototype/PrototypeBar.tsx`: a floating helper, not in Figma, at the bottom right. It offers previous / next, and a Volt ContextMenu to jump to any screen, apply fill-ins or reset the prototype data.
  - `query/engine.ts`: the query model behind 05: models on the canvas, joins, fields, filters, sort and row limit. It also runs queries in memory (joins, filters and sorts the sample rows) and writes the SQL.
  - `data/`:
    - `queryModels.ts`: data sources, models, relationships and seeded sample rows (1,445 orders, 400 sites, 60 vendors; the Figma rows are included verbatim).
    - `sourceTables.ts`: 03's 52 tables.
    - `orders.ts`: 07 and 08's orders and drawer details.

## Components Volt doesn't have

These are built in Volt's style: a CSS Module on Volt tokens, composing Volt components where possible. Each has a story titled `Query Builder/<Name>`, linked to its DB node with `figma(node, name, 'db')`.

| Component | Figma DB | What it is |
| --- | --- | --- |
| Pipeline | `10:1430` | The five-step Query Builder progress bar (Connect source → Live in app). |
| ModelCard | `15:1603` | A model on the 05 canvas: a draggable header with selected/total count, then Volt Checkbox rows per field, with the join key marked. |
| FilterEditor | `15:1825` | 05's inline filter form: Field, Condition and Value as Volt Dropdowns or a TextInput, then Cancel and Add / Update. |
| MenuTreeRow | `11:920` | One draggable row of 01's App menu tree: a drag handle (or lock), an icon, a label over its path, a New / Hidden Tag, and a ••• IconButton that opens a ContextMenu. Volt's ListBox options can't hold a handle or a command menu. |
| StepList | `12:1697` | 04's vertical list of six model steps with subtitles (done / current / to do). Volt's Timeline is horizontal and its JumpLinks a single row. On a phone it becomes one row that scrolls sideways. |
| StatusTimeline | `19:2441` | 08's vertical status timeline: one coloured dot per event (teal, green, amber, red, gray) on a gray rail, with a bold title over its "when · who" line. Volt's Timeline runs left to right only. |

Volt gaps the screens work around, to raise in hub360 rather than patch here:
- Status has only an orange or gray dot, and Tag only teal, so coloured statuses (Approved, Pending, Ready, Healthy, Live…) use Badge pills. Gray statuses use the black Badge.
- Volt has no key icon. Timeline is horizontal only (08 uses StatusTimeline instead). TextInput and Dropdown have no hint prop.

## Screen 05 behaviour (the query builder)

- **Data models:**
  - Search, and expand or collapse sources (Volt Buttons, `selected` when the model is in the query).
  - Click a model, or drag it onto the canvas, to add it. Click a model that's already in the query to remove it.
  - Only Solartopps (Test) models have sample data. A query takes up to 3 models.
  - A new model must share a key with one already on the canvas: order_list.site_id ↔ site_master.id, and vendor_list.site_id ↔ site_master.id / order_list.site_id.
- **Canvas:**
  - Drag cards by their header, and tick fields.
  - The join line follows the key rows. Click the join Chip to cycle Inner / Left / Right / Full join.
  - The × on a card header removes it.
  - The Visual / SQL ButtonGroup switches to the generated SQL.
- **Query settings:**
  - Field Tags show the first 8, then "+N".
  - Filters are Chips: click one to edit it, × removes it, and "+ Add filter" adds one.
  - Sort and Row limit are Volt Dropdowns.
  - Every edit marks the report Unsaved.
- **Running:**
  - Run preview runs against the sample data (first 100 rows), shown in a Volt DataTable.
  - Run in background runs the full query and reports back.
  - Tabs: Results / SQL / Run history.
- **Header actions:** "Open…" (a ContextMenu) loads a saved query, "+ New query" starts a blank one, and "Save report" saves and opens 06.
- **Layout:** below 1600px, Query settings moves under Data models so the canvas has room. Volt's controls are larger than the DB file's.
- **Starting state:** 05 opens in the Figma state. The helper's fill-ins load the sample queries.

## Conventions

- **Volt first.** Use a Volt component with its own props before building anything. Popup lists are always ListBox `menu` or ContextMenu, never a native `<select>`. Tables are DataTable. Notices are Toast or Message.
- **No raw values when a token exists** (Volt rule 1).
  - Use `--space-*`, `--radius-*`, `--stroke-width-*`, the text classes (`.text-heading-3-bold`, `.text-medium-regular`…) and semantic colour tokens only.
  - Strokes are inset box-shadows.
  - A layout width with no token is allowed with a `/* …; no token */` comment, as Volt does.
- Copy Figma DB text verbatim.
- **CSS Modules everywhere** (`<Name>.module.css`, camelCase classes). States go in `data-*` attributes; selected is `aria-pressed` or `aria-current`.
- Every component gets a Playground story plus one per state, linked to its Figma node.
- Forms start blank. Sample values come from the helper's fill-ins (`useFillIns`), not pre-filled inputs.
- Every web change gets the matching change in the phone view (`@media (max-width: 899px)`).
- Run `npm run typecheck` before committing. Commits are batched (about once a day) and use hub360's prefixes (`feat:`, `fix:`, `docs:`…). Don't push after each change.
