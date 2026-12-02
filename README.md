<div align="center">

# لوحة مساحة العمل (Workspace Dashboard)

**تصفّح فولدر مشاريعك زي تطبيق مرتب: معرض، إصدارات، ملاحظات وبحث. محلي، خاص، وعربي أولًا.**

العربية · [English](#english) · [دليل الاستخدام](docs/GUIDE.ar.md) · [Usage guide](docs/GUIDE.en.md) · [المساهمة](CONTRIBUTING.md)

![License: MIT](https://img.shields.io/badge/license-MIT-6c3cf0)
![Local first](https://img.shields.io/badge/local--first-no%20server%20%7C%20no%20upload-2a2176)
![RTL](https://img.shields.io/badge/Arabic-RTL%20ready-a78bfa)
![Single file](https://img.shields.io/badge/runs%20from-one%20HTML%20file-555)

<img src="docs/images/social-preview.png" alt="Workspace Dashboard" width="860">

</div>

<div dir="rtl">

> **مصنوعة لمساحات عمل Instinct.** هذه اللوحة مصممة لعرض أرشيف المشاريع الذي يبنيه Instinct (المساعد الذكي) لمستخدمه: ملف `workspace-index.json` ومجلد المشروع (المشاريع، الإصدارات، الملاحظات، البرومبتات، المحادثات). وهي موجهة لمن يعمل مع Instinct على أكثر من مشروع في نفس الوقت. الهدف أرشيف محلي منظم ودائم يفصل ملفات كل مشروع وإصداراته وملاحظاته ومحادثاته، فلا تتداخل المواضيع ولا تضيع البيانات مع الوقت وتراكم العمل. تعمل محلياً من مجلد على جهازك وبدون خادم. مشروع مستقل ومفتوح المصدر، وليس منتجاً رسمياً من Instinct.

## بيعمل إيه

اللوحة بتحوّل أي فولدر فيه ملفات مشاريع (تصميمات، صور، فيديو، PDF، مستندات) إلى لوحة منظمة. تختار الفولدر من المتصفح، والتطبيق يقسّم الملفات على مشاريع، ويعرض معاينة الصور والفيديو، ويتابع الإصدارات (`v1`، `v2`، `v3`)، ويوضح حالة كل ملف (مسودة، الأحدث، نهائي، معتمد)، ويبحث في كل حاجة.

مفيش رفع لأي حاجة. مفيش سيرفر ولا حساب. هو ملف HTML واحد بيشتغل على جهازك.

## الصفحات واحدة واحدة

### لوحة المشاريع

نقطة البداية. وصول سريع، كارت لكل مشروع (عدد الملفات والحجم)، آخر الملفات بحالتها، وعدّاد بيقسّم الأرشيف صور وفيديو ومستندات وغيرها.

<img src="docs/images/dashboard-ar.png" alt="لوحة المشاريع" width="860">

### معرض الأصول

موزاييك بمعاينات حقيقية. فلتر بالنوع والحالة (مسودة، الأحدث، نهائي، معتمد) والمشروع والفولدر الفرعي والتاريخ. اضغط على أي ملف يفتح.

<img src="docs/images/gallery-ar.png" alt="معرض الأصول" width="860">

### العارض

صورة بالحجم الكامل، فيديو وصوت، مع تفاصيل الملف: المشروع والإصدار والحالة والحجم والتاريخ.

<img src="docs/images/viewer-ar.png" alt="العارض" width="860">

### سجل الإصدارات

كل إصدارات الملف (v1 وv2 وv3) في قائمة واحدة، والأحدث عليه علامة، وفي مقارنة بين إصدارين.

<img src="docs/images/versions-ar.png" alt="سجل الإصدارات" width="860">

### ذاكرة المشروع

ملاحظات وقرارات ومهام لكل مشروع، بتتقري من ملف workspace-index.json الاختياري.

<img src="docs/images/memory-ar.png" alt="ذاكرة المشروع" width="860">

### مكتبة البرومبتات

البرومبتات اللي بتكررها، مرتبة حسب المشروع وقابلة للبحث.

<img src="docs/images/prompts-ar.png" alt="مكتبة البرومبتات" width="860">

### أرشيف المحادثات

المحادثات السابقة وملخصاتها جنب الشغل بتاعها.

<img src="docs/images/conversations-ar.png" alt="أرشيف المحادثات" width="860">

### البحث الشامل

خانة بحث واحدة في المشاريع والملفات والقرارات والمهام والبرومبتات.

<img src="docs/images/search-ar.png" alt="البحث الشامل" width="860">

**عرض توضيحي**

<img src="docs/images/demo.gif" alt="عرض توضيحي" width="860">

**الوضع الداكن**

<img src="docs/images/dashboard-dark.png" width="860">

**الموبايل**

<p align="center"><img src="docs/images/mobile-en.png" width="260"> &nbsp; <img src="docs/images/mobile-dark-ar.png" width="260"></p>

تفاصيل أكتر في [دليل الاستخدام](docs/GUIDE.ar.md).

## فايدته

| المشكلة | اللي بتاخده |
| --- | --- |
| الملفات بتتكدس ومحدش عارف إيه الإصدار الحالي | سجل إصدارات، علامة "الأحدث"، ومقارنة إصدارين جنب بعض |
| سؤال "ده معتمد؟" بيتجاوب من الذاكرة | حالة ظاهرة على كل ملف. مفيش حاجة بتظهر معتمدة إلا لو اسم الملف أو الفهرس قال كده |
| عرض الفولدرات ضعيف في تصفح الصور والفيديو | معرض فسيفسائي بمعاينات حقيقية وعارض بالحجم الكامل |
| القرارات والمهام والبرومبتات بتضيع في المحادثات | صفحة ذاكرة المشروع للقرارات والمهام، وصفحات للبرومبتات والمحادثات |
| أغلب اللوحات إنجليزي فقط ومن اليسار لليمين | عربي (RTL) وإنجليزي، داكن وفاتح، وتصميم للموبايل |
| مش عايز ملفات العملاء على سيرفر حد تاني | كل حاجة بتفضل على جهازك |

**مناسبة لـ:** المصممين ومونتيرين الفيديو والوكالات والفريلانسرز اللي بيحتفظوا بالتسليمات في فولدرات، والفرق الصغيرة اللي عايزة واجهة مراجعة من غير أداة سحابية، وأي حد عايز متصفح أرشيف خاص.

## المميزات

- لوحة المشاريع: وصول سريع، بطاقات المشاريع، آخر الملفات، ومؤشر أنواع الملفات
- معرض الأصول بفلاتر النوع والحالة والمشروع والفولدر الفرعي والتاريخ
- معاينات الصور بتتصغّر في المتصفح، فآلاف الصور تفضل خفيفة
- عارض للصور والفيديو والصوت. باقي الملفات بتعرض تفاصيلها ورابط تحميل
- سجل الإصدارات مع مقارنة
- ذاكرة المشروع: ملاحظات وقرارات ومهام (من ملف `workspace-index.json` الاختياري)
- صفحات مكتبة البرومبتات وأرشيف المحادثات
- بحث شامل في المشاريع والملفات والقرارات والمهام والبرومبتات
- عربي (RTL) وإنجليزي، وضع داكن وفاتح، وتصميم متجاوب
- بيانات تجريبية جاهزة تتفرج عليها قبل ما تختار فولدر
- اسحب فولدر وأفلته على الصفحة، أو استخدم زر اختيار الفولدر

## تشغيل سريع (أقل من دقيقة)

1. نزّل `workspace-dashboard.html` من آخر إصدار.
2. اضغط عليه دبل كليك. بيفتح ببيانات تجريبية.
3. اضغط **اختيار فولدر** (أو اسحب فولدر على الصفحة) واختار فولدر شغلك.

مفيش تثبيت ولا إنترنت ولا حساب.

## إزاي بيقرأ الفولدر

- الفولدرات الفرعية في المستوى الأول = مشاريع. المستوى الثاني = فلتر الفولدر جوه المشروع.
- حالة الملف من اسمه: `approved` أو `final` أو `latest`، وغير كده مسودة.
- الإصدار من `-v2` أو `_v3` في الاسم.
- ملف `workspace-index.json` الاختياري جوه الفولدر بيضيف ملاحظات المشروع والقرارات والمهام والبرومبتات والمحادثات. شوف [`examples/workspace-index.json`](examples/workspace-index.json).

## الخصوصية

التطبيق مبيعملش أي طلبات شبكة. الملفات بتتقرأ بواسطة اختيار الملفات في المتصفح وبتتعرض عبر روابط `blob:` محلية. البيانات التجريبية مصطنعة. تقدر تتأكد من ده من تبويب Network في المتصفح.

## المتصفحات

مصمم لـ Chrome وEdge وFirefox وSafari الحديثة. اتجرّب على Chrome. اختيار الفولدر والفولدرات الكبيرة (حوالي ٣٠٠٠ ملف) اتجرّبوا هناك. سحب وإفلات فولدر كامل والمتصفحات التانية محتاجة تجارب أكتر، وأي ملاحظات مرحب بيها.

## البناء من الكود

```bash
npm install
npm run build      # بيطلع workspace-dashboard.html ملف واحد
npm run dev        # سيرفر التطوير
npm run typecheck
```

محتاج Node 18 أو أحدث. التقنيات: React 18 وTypeScript وVite. الخط IBM Plex Sans Arabic (مضمّن).

## هيكل المشروع

```
src/App.tsx        الواجهة: الشريط الجانبي، الصفحات، العارض، البحث
src/data.ts        طبقة البيانات: التجريبي، استيراد الفولدر، المعاينات، السحب والإفلات
src/demo.ts        بيانات تجريبية مصطنعة
src/i18n.ts        النصوص بالعربي والإنجليزي
src/style.css      كل التنسيقات
scripts/inline.mjs بيدمج البناء في ملف HTML واحد
examples/          مثال لـ workspace-index.json
docs/              أدلة الاستخدام والصور
```

## خارطة الطريق

دي خطط مش وعود.

- [ ] تذكّر آخر فولدر بين الجلسات
- [ ] صور مصغرة للفيديو
- [ ] معاينة أول صفحة من PDF
- [ ] تصدير العرض الحالي إلى CSV أو JSON
- [ ] تحديد الحالة (معتمد، نهائي) من الواجهة وحفظها في `workspace-index.json`
- [ ] مصدر اختياري من Google Drive وSheets بمعرّف OAuth الخاص بالمستخدم
- [ ] لغات إضافية
- [ ] اختبارات آلية وCI

## المساهمة

المشروع مفتوح للتطوير. اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) للإعداد وأسلوب الكود ومهام للبداية. المشكلات (Issues) وطلبات الدمج (Pull Requests) مرحب بيها.

## الحقوق

من تطوير Adel Eid. مرخّص بموجب [رخصة MIT](LICENSE).

## الخطوط وترخيص ثمانية

التطبيق يستخدم خط **IBM Plex Sans Arabic** (ترخيص OFL ومضمّن). لو عندك خط **ثمانية Sans** مثبّت على جهازك، التطبيق يستخدمه تلقائيًا للعربي واللاتيني. ملفات الخط **غير مضمّنة** في المستودع ولا في ملف HTML، لأن [ترخيص ثمانية](https://font.thmanyah.com/licenses-en) لا يسمح بإعادة توزيع ملفات الخط أو تضمينها بشكل يمكن استخراجه. حمّله مجانًا من [font.thmanyah.com](https://font.thmanyah.com/) وثبّته. الصور والـ GIF وصورة المعاينة في `docs/images` مرسومة بخط ثمانية كصور فقط.

</div>

---

<div align="center">

# Workspace Dashboard

**Browse a folder of project files like a polished app: gallery, versions, notes and search. Local, private, Arabic-first.**

[العربية](#لوحة-مساحة-العمل-workspace-dashboard) · English · [Usage guide](docs/GUIDE.en.md) · [Contributing](CONTRIBUTING.md)

</div>

<a id="english"></a>

> **Made for Instinct workspaces.** This dashboard is built to display the project archive that Instinct, the AI assistant, builds for a user: the `workspace-index.json` file and the project folder (projects, versions, notes, prompts, conversations). It is meant for people who work with Instinct on several projects at the same time. The goal is a durable, organized, local archive that keeps each project's files, versions, notes and conversations separate, so topics do not mix and nothing gets lost over time as work piles up. It runs locally from a folder on your computer, with no server. It is an independent open-source project, not an official Instinct product.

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
