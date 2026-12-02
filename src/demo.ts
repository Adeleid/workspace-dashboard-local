// Synthetic demo data. Nothing here comes from a real archive.
export type Row = Record<string, string>;
export interface Tables { Projects: Row[]; Assets: Row[]; Versions: Row[]; Decisions: Row[]; Tasks: Row[]; Prompts: Row[]; Conversations: Row[]; SyncLogs: Row[]; FailedUploads: Row[] }

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export function art(i: number): string {
  seed = 1000 + i * 97;
  const h = Math.floor(rnd() * 360), h2 = (h + 40 + Math.floor(rnd() * 80)) % 360;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},70%,72%)"/><stop offset="1" stop-color="hsl(${h2},65%,52%)"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/>`;
  for (let k = 0; k < 5; k++) {
    const x = rnd() * 400, y = rnd() * 300, r = 20 + rnd() * 80, o = 0.15 + rnd() * 0.3;
    s += k % 2 ? `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="#fff" opacity="${o.toFixed(2)}"/>` : `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(r * 1.6).toFixed(0)}" height="${r.toFixed(0)}" rx="14" fill="#1d1b3a" opacity="${(o * 0.6).toFixed(2)}"/>`;
  }
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(s + '</svg>');
}

const PROJECTS: [string, string, string][] = [
  ['P01', 'Brand Identity (هوية العلامة)', 'Logo, colors and typography. Final logo pending review.'],
  ['P02', 'Website Redesign (تصميم الموقع)', 'Landing page and product pages. Mockups in progress.'],
  ['P03', 'Social Campaign (حملة السوشيال)', 'Posts, reels and covers for the spring launch.'],
  ['P04', 'Print Materials (المطبوعات)', 'Flyers, business cards and signage.'],
  ['P05', 'Product Video (فيديو المنتج)', 'Teaser and full explainer video.'],
];
const NAMES: Record<string, string[]> = {
  P01: ['logo-primary', 'logo-mono', 'logo-icon', 'palette', 'type-specimen', 'brand-guide', 'pattern', 'stationery'],
  P02: ['home-hero', 'pricing', 'about', 'contact', 'mobile-nav', 'footer', 'product-grid', 'checkout', 'wireframes', 'sitemap'],
  P03: ['post-launch', 'post-tips', 'story-1', 'story-2', 'reel-teaser', 'reel-bts', 'cover-yt', 'cover-ig', 'carousel-s1', 'carousel-s2', 'carousel-s3', 'caption-bank'],
  P04: ['flyer-a5', 'flyer-a4', 'card-front', 'card-back', 'sign-entrance', 'sign-desk', 'poster-a3'],
  P05: ['teaser', 'explainer-cut', 'explainer-final', 'voiceover', 'music-bed', 'storyboard', 'thumbnail'],
};
const EXTS: Record<string, string[]> = { image: ['png', 'jpg'], video: ['mp4'], audio: ['wav'], doc: ['pdf', 'pptx'] };
function ext(n: string): string {
  if (/reel|teaser|explainer-cut|explainer-final/.test(n)) return 'mp4';
  if (/voiceover|music/.test(n)) return 'wav';
  if (/guide|sitemap|caption|wireframes|storyboard|specimen/.test(n)) return n.includes('storyboard') ? 'pdf' : 'pdf';
  return rnd() > 0.5 ? 'png' : 'jpg';
}
export function buildDemo(): Tables {
  seed = 42;
  const Assets: Row[] = [], Versions: Row[] = [];
  let a = 0;
  const day = (n: number) => new Date(Date.UTC(2026, 10, 1 + n)).toISOString().slice(0, 10);
  for (const [pid] of PROJECTS) {
    NAMES[pid].forEach((nm, j) => {
      const sub = ['Drafts', 'Exports', 'Sources'][j % 3];
      const vers = j % 4 === 0 ? 3 : 2;
      for (let v = 1; v <= vers; v++) {
        a++; const id = 'A' + String(a).padStart(3, '0'); const last = v === vers;
        const state = last ? (j === 0 ? 'Latest' : j % 5 === 0 ? 'Final' : j % 3 === 0 ? 'Latest' : 'Draft') : 'Draft';
        const e = ext(nm); const file = `${nm}-v${v}.${e}`;
        const big = e === 'mp4' ? 40e6 : e === 'wav' ? 12e6 : e === 'pdf' ? 2e6 : 6e5;
        Assets.push({ asset_id: id, project_id: pid, file_name: file, state, source_mtime: day((a * 3) % 28) + ' 10:00', size_bytes: String(Math.round(big * (0.5 + rnd()))), drive_file_id: id, subfolder: sub, drive_folder: `${pid}/${sub}`, notes: '', verified: 'OK', duplicate_of: '' });
        Versions.push({ version_id: 'V' + String(a).padStart(3, '0'), asset_id: id, project_id: pid, version_no: 'v' + v, is_latest: last ? 'yes' : 'no', is_approved: 'no', state, created: day((a * 3) % 28), notes: v === 1 ? 'First draft' : last ? 'Latest iteration' : 'Revised after feedback' });
      }
    });
  }
  Assets.push({ asset_id: 'A900', project_id: 'GLOBAL', file_name: 'IBMPlexSansArabic-Regular.ttf', state: 'Draft', source_mtime: '2026-11-02 09:00', size_bytes: '210000', drive_file_id: 'A900', subfolder: 'Fonts', drive_folder: 'GLOBAL/Fonts', notes: '', verified: 'OK', duplicate_of: '' });
  return {
    Projects: [...PROJECTS.map(([project_id, project_name, status_note]) => ({ project_id, project_name, status_note, owner_notes: 'Demo project', drive_folder: project_id, project_folder_link: '', project_memory_doc: '' })), { project_id: 'GLOBAL', project_name: 'Shared resources', status_note: 'Fonts and shared files', owner_notes: '', drive_folder: 'GLOBAL', project_folder_link: '', project_memory_doc: '' }],
    Assets, Versions,
    Decisions: [
      { decision_id: 'D001', project_id: 'ALL', date: '2026-11-03', decision: 'Folders follow the pattern project/subfolder/file-vN.ext', source: 'Kickoff notes' },
      { decision_id: 'D002', project_id: 'ALL', date: '2026-11-03', decision: 'Approved and Final are set only on the owner\'s explicit confirmation. Latest is a separate flag.', source: 'Kickoff notes' },
      { decision_id: 'D003', project_id: 'P01', date: '2026-11-09', decision: 'Primary logo uses the violet palette on a light background', source: 'Review call' },
      { decision_id: 'D004', project_id: 'P02', date: '2026-11-14', decision: 'Mobile first: design the 390px layout before desktop', source: 'Design sync' },
    ],
    Tasks: [
      { task_id: 'T001', project_id: 'P01', title: 'Collect feedback on the primary logo', status: 'Open', notes: 'Due next week' },
      { task_id: 'T002', project_id: 'P02', title: 'Finish pricing page mockup', status: 'Open', notes: '' },
      { task_id: 'T003', project_id: 'P03', title: 'Schedule launch posts', status: 'Open', notes: 'After approval' },
      { task_id: 'T004', project_id: 'P04', title: 'Send flyer to print', status: 'Done', notes: '' },
    ],
    Prompts: [
      { prompt_id: 'PR001', project_id: 'P03', date: '2026-11-12', asset_id: 'A040', prompt_text: 'Soft gradient background, rounded cards, calm violet palette, space for an Arabic headline.' },
      { prompt_id: 'PR002', project_id: 'P01', date: '2026-11-08', asset_id: 'A001', prompt_text: 'Minimal geometric logo mark, one shape, works at 16px.' },
      { prompt_id: 'PR003', project_id: 'P02', date: '2026-11-15', asset_id: 'A020', prompt_text: 'Clean landing hero with product on the right, headline on the left, RTL friendly.' },
    ],
    Conversations: [
      { conv_id: 'C001', source: 'Notes', message_count: '42', date_from: '2026-11-01', date_to: '2026-11-07', drive_file: 'conversations/kickoff.md', notes: 'Project kickoff and decisions' },
      { conv_id: 'C002', source: 'Notes', message_count: '118', date_from: '2026-11-08', date_to: '2026-11-20', drive_file: 'conversations/design-reviews.md', notes: 'Design review feedback' },
    ],
    SyncLogs: [
      { log_id: 'L001', timestamp: '2026-11-20 18:02', action: 'Archive update', items: '24 files', result: 'OK' },
      { log_id: 'L002', timestamp: '2026-11-22 09:15', action: 'Archive update', items: '11 files', result: 'OK' },
      { log_id: 'L003', timestamp: '2026-11-25 21:40', action: 'Archive update', items: '6 files', result: 'OK' },
    ],
    FailedUploads: [],
  };
}
