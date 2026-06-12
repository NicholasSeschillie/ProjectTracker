# Project Tracker

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-42-47848F?logo=electron&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

Project Tracker is a lightweight personal project tracker for organizing AI, coding, Roblox, career, and business projects. Phase 4 packages the React + Vite app as a local Electron desktop app while preserving the local-first workflow.

![Project Tracker dashboard](screenshots/project-tracker-dashboard.png)

## Why I Built This

I run a lot of parallel projects — AI tools, game prototypes, business experiments, and career goals — and kept losing track of what was active, stalled, or finished. The trackers I tried were either too heavy (accounts, cloud sync, subscriptions) or too rigid for the way I actually plan my week.

Project Tracker is my answer: a fast, local-first dashboard that lives on my machine, owns its own data, and has no backend or external runtime dependencies. It also has a deliberate ChatGPT round-trip workflow — export a snapshot, get prioritization help, then import structured updates back in — so I can use an LLM as a planning partner without handing my data to a server.

It started as a single HTML file and grew through four phases into a React + Vite app packaged as an Electron desktop tool. Building it this way let me practice incremental architecture migration — moving from vanilla JS to a component-based React UI to a desktop shell — without ever doing a full rewrite.

## Overview

Project Tracker keeps active ideas, portfolio projects, business experiments, and career tasks in one clean dashboard. It is built for quick weekly planning: search, filter, sort, export, and hand off a snapshot to ChatGPT for prioritization.

## Tech Stack

### Web App

- React
- Vite
- CSS
- Browser localStorage

### Desktop App

- Electron main process
- Secure `BrowserWindow` configuration
- Preload script with `contextIsolation`
- Local built Vite assets
- localStorage for project data

No backend, login, cloud sync, database, AI API integration, Electron installer, or Tauri layer is included in Phase 4.

## How to Run

Install dependencies:

```bash
npm install
```

### Web Version

Start the Vite dev server:

```bash
npm run dev
```

Then visit:

```text
http://127.0.0.1:5176
```

### Desktop Version

Build the React app and open it in Electron:

```bash
npm run desktop
```

If you already have a fresh `dist` build, you can run only the Electron shell:

```bash
npm run electron
```

### Production Build

Create the web build used by Electron:

```bash
npm run build
```

## Features

- Summary cards for total projects, in progress, on hold, finished, and done
- Search across names, descriptions, categories, and next steps
- Filters for status, category, and priority
- Sort controls for priority, status, project name, and last updated date
- Add and edit project records
- Archive or delete projects
- Archived project recovery view with one-click Restore
- Editable "This week" focus note in the sidebar, persisted to localStorage
- Export Markdown Snapshot for readable reviews
- Export JSON Backup and Import JSON Update for structured round trips
- Export CSV
- ChatGPT handoff summary copied to the clipboard
- Reset demo data

## ChatGPT Round Trip Workflow

Project Tracker stays local-first. There is no API integration yet, so the round trip is handled through files and clipboard text.

1. Use `Copy ChatGPT Summary` or `Export Markdown Snapshot` when you want a readable project review.
2. Paste the summary or Markdown into ChatGPT and ask for prioritization, status changes, or next actions.
3. Use `Export JSON Backup` before importing changes so you have a recovery copy.
4. If you want ChatGPT to edit project data, provide the JSON backup and ask it to return the same project schema.
5. Use `Import JSON Update` to replace the current project list with the edited JSON.

JSON imports must use this schema for every project:

```js
{
  id,
  name,
  category,
  status,
  priority,
  description,
  nextStep,
  createdAt,
  updatedAt,
  archived
}
```

Broken JSON, missing fields, invalid statuses, invalid priorities, invalid dates, or non-boolean `archived` values are rejected before they can replace the current board.

## ChatGPT Patch Import Workflow

Use patch import when you want ChatGPT to update a few fields without replacing the full project list.

1. Click `Apply ChatGPT Patch`.
2. Paste ChatGPT's returned patch into `Paste ChatGPT Patch`.
3. Click `Validate`.
4. Review the validation summary for matched projects, fields changing, and warnings/errors.
5. Open `View details` only when you need to inspect field-level changes or warnings.
6. Click `Apply Patch` to update matching projects.
7. Use `Undo Last Patch` if the last applied patch should be rolled back.

Inside the modal, `Copy Current Patch Template` copies a blank JSON scaffold you can send to ChatGPT.

Patch JSON must use this format:

```json
{
  "type": "project_tracker_patch",
  "updates": [
    {
      "matchBy": "name",
      "name": "AgentForge",
      "changes": {
        "status": "Done",
        "nextStep": "Posted on LinkedIn; reuse as portfolio proof in job applications."
      }
    }
  ]
}
```

Projects can match by `id` when an `id` is provided, or by `name` when `matchBy` is `"name"`. Patch import only allows these fields to change:

- `name`
- `category`
- `status`
- `priority`
- `description`
- `nextStep`
- `archived`

Invalid status, invalid priority, non-boolean `archived`, and malformed patch JSON are blocked before applying. Unknown fields are ignored with a validation warning, and missing projects are shown as `not found`. Applying a patch updates only changed fields, refreshes `updatedAt`, saves to localStorage, closes the modal, and shows a success message.

## Data Schema

Each project uses the Phase 2 schema:

```js
{
  id,
  name,
  category,
  status,
  priority,
  description,
  nextStep,
  createdAt,
  updatedAt,
  archived
}
```

## Phase Notes

### Phase 1

The first MVP was a dependency-free HTML/CSS/vanilla JavaScript dashboard with seeded projects, localStorage persistence, filters, project cards, and Markdown export.

### Phase 2

Phase 2 stabilized the data workflow with JSON export, JSON import, CSV export, sorting, schema normalization, and a Reset Demo Data action.

### Phase 3

Phase 3 migrated the app to React + Vite and rebuilt the UI as React components:

- `SummaryCards`
- `FilterBar`
- `ProjectList`
- `ProjectCard`
- `ProjectForm`
- `ExportPanel`

### Phase 4

Phase 4 adds Electron as a desktop shell around the existing React + Vite frontend.

- `electron/main.cjs` creates the desktop window
- `electron/preload.cjs` provides a minimal preload bridge
- `vite.config.js` uses relative asset paths so the built app loads correctly from Electron
- `assets/app-icon.svg` is a simple placeholder app icon

The app still uses localStorage and keeps the same dashboard design and feature set.

### Phase 4 – Post-launch additions

- **Archived project recovery view** — an Archived nav item in the sidebar shows all archived projects with a Restore button to return them to the active board. Edit is hidden in this view; Delete remains available.
- **Editable "This week" note** — the sidebar focus note is now a textarea that saves to `localStorage` under `project-tracker.weekNote` on every keystroke. Falls back to the original seed text for installs that do not have the key yet.

## Cross-Project Sync (Tier 1)

`patch-sync-template.md` in the project root contains ready-to-paste `CLAUDE.md` snippets for every tracked project. Drop the relevant snippet into another project's `CLAUDE.md` and Claude will output a Project Tracker patch JSON at the end of any meaningful session. Copy the patch and apply it via **Apply ChatGPT Patch** in Project Tracker.

## Future Improvements

- Project detail notes
- CSV import
- Optional JSON backup restore history
- Drag-and-drop status workflow
- Simple installer packaging
- Future cloud sync only after the local desktop app is stable
