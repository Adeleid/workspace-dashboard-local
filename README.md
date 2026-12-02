<div align="center">

# Workspace Dashboard

**Browse a folder of project files like a polished app: gallery, versions, notes and search. Local, private, Arabic-first.**

[العربية](README.ar.md) · English · [Usage guide](docs/GUIDE.en.md) · [Contributing](CONTRIBUTING.md)

![License: MIT](https://img.shields.io/badge/license-MIT-6c3cf0)
![Local first](https://img.shields.io/badge/local--first-no%20server%20%7C%20no%20upload-2a2176)
![RTL](https://img.shields.io/badge/Arabic-RTL%20ready-a78bfa)
![Single file](https://img.shields.io/badge/runs%20from-one%20HTML%20file-555)

<img src="docs/images/demo.gif" alt="Workspace Dashboard demo" width="860">

</div>

## What it does

Workspace Dashboard turns any folder of project files (designs, photos, videos, PDFs, documents) into a clean dashboard. You pick the folder in your browser. The app groups files into projects, shows image and video previews, tracks versions (`v1`, `v2`, `v3`), shows which files are Draft, Latest, Final or Approved, and lets you search everything.

Nothing is uploaded. There is no server and no account. It is one HTML file that runs on your computer.

## The pages, one by one

### Projects Dashboard

Your starting point. Quick access to recent projects, a card per project (file count and size), the latest files with their state, and a gauge that splits the archive by images, video, documents and other.

<img src="docs/images/dashboard-en.png" alt="Projects Dashboard" width="860">

### Asset Gallery

A mosaic of real thumbnails. Filter by type, state (Draft, Latest, Final, Approved), project, subfolder and date. Click any tile to open it.

<img src="docs/images/gallery-en.png" alt="Asset Gallery" width="860">

### Viewer

Full-size image, video and audio with the file's details: project, version, state, size and date.

<img src="docs/images/viewer-en.png" alt="Viewer" width="860">

### Version History

Every file's versions (v1, v2, v3) in one list, with the newest flagged as Latest and a compare view for two versions.

<img src="docs/images/versions-en.png" alt="Version History" width="860">

### Project Memory

Notes, decisions and tasks for each project, read from the optional workspace-index.json.

<img src="docs/images/memory-en.png" alt="Project Memory" width="860">

### Prompt Library

The prompts you reuse, organised by project, with search.

<img src="docs/images/prompts-en.png" alt="Prompt Library" width="860">

### Conversation Archive

Past chats and their summaries next to the work they belong to.

<img src="docs/images/conversations-en.png" alt="Conversation Archive" width="860">

### Global Search

One search box across projects, files, decisions, tasks and prompts.

<img src="docs/images/search-en.png" alt="Global Search" width="860">

**Dark mode**

<img src="docs/images/dashboard-dark.png" width="860">

**Mobile**

<p align="center"><img src="docs/images/mobile-en.png" width="260"> &nbsp; <img src="docs/images/mobile-dark-ar.png" width="260"></p>

More: [usage guide](docs/GUIDE.en.md).

## Why it is useful

| Problem | What you get |
| --- | --- |
| Files pile up in folders and nobody knows which version is current | Version history, a Latest flag, and side-by-side compare of two versions |
| "Is this approved?" gets answered from memory | A visible state on every file. Nothing shows as Approved unless the file name or your index says so |
| Folder views are bad at browsing images and video | A mosaic gallery with real thumbnails and a full-size viewer |
| Decisions, tasks and prompts live in chats and get lost | A project memory page for decisions and tasks, plus prompt and conversation pages |
| Most dashboards are English-only and LTR | Arabic (RTL) and English, dark and light, and a mobile layout |
| You do not want client files on someone else's server | Everything stays on your machine |

**Who it is for:** designers, video editors, agencies and freelancers who keep deliverables in folders, small teams that want a review view without a cloud tool, and anyone who wants a private archive browser.

## Features

- Projects dashboard with quick access, folder cards, recent files and a file-type gauge
- Asset gallery with filters by type, state, project, subfolder and date
- Image thumbnails resized in the browser, so thousands of photos stay light
- Viewer for images, video and audio. Other files show their details and a download link
- Version history with compare
- Project memory: notes, decisions and tasks (from an optional `workspace-index.json`)
- Prompt library and conversation archive pages
- Global search across projects, files, decisions, tasks and prompts
- Arabic (RTL) and English, dark and light themes, responsive layout
- Demo data built in, so you can look around before choosing a folder
- Drag and drop a folder onto the page, or use the folder picker

## Quick start (under a minute)

1. Download `workspace-dashboard.html` from the latest release.
2. Double-click it. It opens with demo data.
3. Click **Open folder** (or drag a folder onto the page) and choose your work folder.

No install, no internet, no account.

## How your folder is read

- First-level subfolders are projects. Second-level subfolders become the folder filter inside a project.
- A file's state comes from its name: `approved`, `final` or `latest`, otherwise Draft.
- The version comes from `-v2` or `_v3` in the name.
- An optional `workspace-index.json` in the folder adds project notes, decisions, tasks, prompts and conversations. See [`examples/workspace-index.json`](examples/workspace-index.json).

## Privacy

The app makes no network requests. Files are read with the browser's file picker and shown through local `blob:` URLs. The demo data is synthetic. You can confirm this in your browser's network tab.

## Browser support

Built for current Chrome, Edge, Firefox and Safari. It has been tested in Chrome. Folder import with the picker and large folders (about 3,000 files) were tested there. Drag and drop of whole folders and the other browsers need more testing, and reports are welcome.

## Build from source

```bash
npm install
npm run build      # writes workspace-dashboard.html (single file)
npm run dev        # development server
npm run typecheck
```

Requires Node 18 or newer. Stack: React 18, TypeScript, Vite. The font is IBM Plex Sans Arabic (bundled).

## Project structure

```
src/App.tsx        UI: rail, pages, viewer, search
src/data.ts        data layer: demo data, folder import, thumbnails, drag and drop
src/demo.ts        synthetic demo data
src/i18n.ts        Arabic and English strings
src/style.css      all styles
scripts/inline.mjs inlines the build into one HTML file
examples/          sample workspace-index.json
docs/              usage guides and images
```

## Roadmap

These are plans, not promises.

- [ ] Remember the last folder between sessions (File System Access API where supported)
- [ ] Video poster thumbnails
- [ ] PDF first-page previews
- [ ] Export the current view to CSV or JSON
- [ ] Set state (Approved, Final) from the UI and save it to `workspace-index.json`
- [ ] Optional Google Drive and Sheets source using the user's own OAuth client ID
- [ ] More languages
- [ ] Automated tests and CI

## Contributing

The project is open for development. Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, code style and starter tasks. Issues and pull requests are welcome.

## Credits

Created by Adel Eid. Licensed under the [MIT License](LICENSE).


## Fonts and the Thmanyah license

The app uses **IBM Plex Sans Arabic** (SIL OFL, bundled). If you have **Thmanyah Sans** installed on your computer, the app uses it automatically for Arabic and Latin text. The font files are **not** included in this repository or in the built HTML: the [Thmanyah license](https://font.thmanyah.com/licenses-en) does not allow redistributing the font files or embedding them so users can extract them. Download it free from [font.thmanyah.com](https://font.thmanyah.com/) and install it. The screenshots, GIF and social preview in `docs/images` were rendered with Thmanyah Sans as images only.
