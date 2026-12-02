# Contributing / المساهمة

Thanks for helping. This project is small on purpose: one static page, no backend. / المشروع صغير عن قصد: صفحة واحدة بدون باك إند.

## Setup

```bash
git clone <your fork>
cd workspace-dashboard-local
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # produces workspace-dashboard.html
```

Node 18 or newer.

## Ground rules

- Keep it local-first: no network requests, no analytics, no accounts in the default build.
- Never commit private data. Demo data lives in `src/demo.ts` and must stay synthetic.
- Arabic and English must both work. Add every new string to `src/i18n.ts` in both languages. Check the layout in RTL and LTR, light and dark, and at 390px wide.
- Nothing may be shown as Approved or Final unless the file name or the user's index says so.
- Run `npm run typecheck` before opening a pull request. Add screenshots for UI changes.

## Where things are

See "Project structure" in the README. Most changes touch `src/App.tsx`, `src/data.ts` and `src/i18n.ts`.

## Starter tasks (good first issues)

- Remember the last opened folder (File System Access API, with fallback)
- Video poster thumbnails using a hidden `<video>` and canvas
- PDF first-page preview
- Export the filtered gallery list to CSV
- Keyboard shortcuts in the gallery (`/` to search, `g` then `v` for versions)
- Add a language (copy the pair structure in `src/i18n.ts`)
- Test drag and drop of whole folders in Firefox and Safari and report results
- Add tests for state and version parsing from file names

## Pull requests

Small, focused changes. Describe what changed and how you tested it.
