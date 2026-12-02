# Usage guide

[العربية](GUIDE.ar.md) · English · [Back to README](../README.md)

## 1. Run it

1. Download `workspace-dashboard.html` from the releases page.
2. Double-click the file. Your browser opens it. No install, no internet.
3. It starts with demo data so you can look around.

To build it yourself instead, see "Build from source" in the README.

## 2. Load your own files

Use **Open folder** in the top bar and choose your work folder, or drag the folder onto the page.

How the folder is read:

| In your folder | In the dashboard |
| --- | --- |
| First-level subfolder (`Brand/`) | A project |
| Second-level subfolder (`Brand/Exports/`) | A folder filter inside that project |
| File name with `approved`, `final` or `latest` | State Approved, Final or Latest. Anything else is Draft |
| `-v2`, `_v3` in the name | Version number |
| Files directly in the chosen folder | Grouped into a project called "General" |

Click **Demo data** at any time to go back to the demo.

Large folders work. Thumbnails are made in your browser a few at a time, so a folder with about 3,000 files opened and scrolled fine in testing.

### Optional: `workspace-index.json`

Put this file in the root of the folder to add notes the file names cannot carry. All sections are optional. See [`examples/workspace-index.json`](../examples/workspace-index.json).

- `Projects`: `project_name` (must match the folder name), `status_note`, `owner_notes`
- `Decisions`: `decision_id`, `project_id` (`P01`, `P02`... in alphabetical folder order, or `ALL`), `date`, `decision`, `source`
- `Tasks`: `task_id`, `project_id`, `title`, `status`, `notes`
- `Prompts`: `prompt_id`, `project_id`, `date`, `asset_id`, `prompt_text`
- `Conversations`: `conv_id`, `source`, `message_count`, `date_from`, `date_to`, `drive_file`, `notes`

## 3. The pages

### Projects Dashboard
Quick access to your biggest project and latest images, project folder cards, recent files with their state, and a gauge with file counts and sizes by type. Click a project card to open it in the gallery. The three-dot menu opens the gallery or the project memory.

<img src="images/dashboard-en.png" width="720">

### Asset Gallery
A mosaic of your files. Use the type chips (Images, Video, Audio, Documents), the Filters button (state, dates, show all), and the project tree on the side. Click a tile to open the viewer.

<img src="images/gallery-en.png" width="720">

The viewer shows the full image, plays video and audio, and lists name, project, type, version, state, size, date and folder. Use the arrow buttons or the left and right arrow keys to move between files. Press Esc to close. **Download original** saves the file.

<img src="images/viewer-en.png" width="720">

### Project Memory
Pick a project to see its notes, decisions and tasks. This page is filled from `workspace-index.json`.

<img src="images/memory-en.png" width="720">

### Version History
Every file version, with Latest and Approved badges. Tick two versions and press **Compare** to see them side by side.

<img src="images/versions-en.png" width="720">

### Prompt Library
Prompts and instructions you recorded, searchable. Filled from `workspace-index.json`.

<img src="images/prompts-en.png" width="720">

### Conversation Archive
Cards for archived conversations or notes. Filled from `workspace-index.json`.

<img src="images/conversations-en.png" width="720">

### Search
Type in the top search box. Results show matching projects, files, decisions, tasks, conversations and prompts.

<img src="images/search-en.png" width="720">

## 4. Language, theme and phone

The top bar has the language switch (Arabic and English), the dark and light switch, and Refresh. The layout is right-to-left in Arabic. On narrow screens the side rail becomes top tabs.

<img src="images/dashboard-dark.png" width="520"> <img src="images/mobile-en.png" width="200">

## 5. Tips

- Name files like `logo-primary-v2.png` and `logo-primary-v3-final.png` to get clean versions and states.
- Nothing is marked Approved unless you say so in the file name or the index.
- Your files are never uploaded. Closing the tab clears the loaded folder. Choose it again next time.

## 6. Troubleshooting

- **Nothing happens when I choose a folder:** very large folders take a few seconds to read. Wait for the "Reading files" message to finish.
- **A video does not show a preview:** press the load button in the viewer. Large videos load on demand.
- **A format shows "No preview":** the file type is not previewable in a browser. Use Download original.
- **Dropped folder is empty:** use **Open folder** instead and tell us your browser version in an issue.
