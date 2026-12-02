// Local data layer. Everything stays in the browser: demo data, or files from a folder the user picks.
import { buildDemo, art, Tables, Row } from './demo';
export type { Row };
export interface Data extends Tables { loadedAt: number }
export const DEMO = false;
export const loadConfig = async () => {};
export class AuthError extends Error {}

const files = new Map<string, File>();       // asset id -> local file
let current: Data = { ...buildDemo(), loadedAt: Date.now() };
let isDemo = true;
export const isDemoData = () => isDemo;
export async function loadData(_t?: string): Promise<Data> { return { ...current, loadedAt: Date.now() }; }
export function useDemo(): Data { files.clear(); isDemo = true; current = { ...buildDemo(), loadedAt: Date.now() }; cache.clear(); return current; }
export async function userInfo(_t?: string) { return { email: '', role: '' }; }

const kind = (n: string) => kindOf(n);
const stateOf = (n: string) => /approved/i.test(n) ? 'Approved' : /final/i.test(n) ? 'Final' : /latest/i.test(n) ? 'Latest' : 'Draft';
const verOf = (n: string) => { const m = n.match(/[-_ ]v(\d+)\b/i); return m ? 'v' + m[1] : 'v1'; };
const arr = (x: any): Row[] => Array.isArray(x) ? x.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v == null ? '' : String(v)]))) : [];

/** Build the dashboard from a picked folder. First-level subfolders are projects, second-level are subfolders.
 *  An optional workspace-index.json (same tables as the demo) adds decisions, tasks, prompts and notes. */
export async function importFolder(list: FileList | File[]): Promise<Data> {
  const all = Array.from(list as ArrayLike<File>).filter((f) => !/^\./.test(f.name));
  let idx: any = null;
  const ix = all.find((f) => f.name === 'workspace-index.json');
  if (ix) { try { idx = JSON.parse(await ix.text()); } catch {} }
  files.clear(); cache.clear();
  const projNames: string[] = []; const Assets: Row[] = []; const Versions: Row[] = [];
  const rel = (f: File) => ((f as any).webkitRelativePath || f.name).split('/').slice(1);
  const body = all.filter((f) => f !== ix).sort((a, b) => ((a as any).webkitRelativePath || a.name).localeCompare((b as any).webkitRelativePath || b.name));
  body.forEach((f, i) => {
    const p = rel(f); const proj = p.length > 1 ? p[0] : 'General';
    if (!projNames.includes(proj)) projNames.push(proj);
    const pid = 'P' + String(projNames.indexOf(proj) + 1).padStart(2, '0');
    const sub = p.length > 2 ? p[1] : '';
    const id = 'L' + String(i + 1).padStart(4, '0'); files.set(id, f);
    const st = stateOf(f.name);
    Assets.push({ asset_id: id, project_id: pid, file_name: f.name, state: st, source_mtime: new Date(f.lastModified).toISOString().slice(0, 16).replace('T', ' '), size_bytes: String(f.size), drive_file_id: id, subfolder: sub, drive_folder: p.slice(0, -1).join('/'), notes: '', verified: 'OK', duplicate_of: '' });
    Versions.push({ version_id: 'V' + id.slice(1), asset_id: id, project_id: pid, version_no: verOf(f.name), is_latest: st === 'Latest' ? 'yes' : 'no', is_approved: st === 'Approved' ? 'yes' : 'no', state: st, created: new Date(f.lastModified).toISOString().slice(0, 10), notes: '' });
  });
  let Projects: Row[] = projNames.map((n, i) => ({ project_id: 'P' + String(i + 1).padStart(2, '0'), project_name: n, status_note: '', owner_notes: '', drive_folder: n, project_folder_link: '', project_memory_doc: '' }));
  const out: Data = { Projects, Assets, Versions, Decisions: arr(idx?.Decisions), Tasks: arr(idx?.Tasks), Prompts: arr(idx?.Prompts), Conversations: arr(idx?.Conversations), SyncLogs: [{ log_id: 'L1', timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '), action: 'Folder import', items: Assets.length + ' files', result: 'OK' }], FailedUploads: [], loadedAt: Date.now() };
  // project metadata from the index, matched by name
  arr(idx?.Projects).forEach((r) => { const p = Projects.find((x) => x.project_name === r.project_name || x.project_name === r.project_id); if (p) Object.assign(p, { ...r, project_id: p.project_id }); });
  isDemo = false; current = out; return out;
}

const cache = new Map<string, Promise<string>>();
const blobs = new Map<string, string>();
const demoIndex = (id: string) => Number(id.replace(/\D/g, '')) || 1;
let busy = 0; const waitq: (() => void)[] = [];
const gate = async <T,>(fn: () => Promise<T>): Promise<T> => { if (busy >= 4) await new Promise<void>((r) => waitq.push(r)); busy++; try { return await fn(); } finally { busy--; waitq.shift()?.(); } };
/** Thumbnail for the grid: a small resized copy for local images (keeps memory low with thousands of photos). */
export function imageUrl(assetId: string, driveId: string, _t?: string): Promise<string> {
  if (!cache.has(assetId)) {
    const f = files.get(driveId);
    if (!f) cache.set(assetId, Promise.resolve(art(demoIndex(assetId))));
    else cache.set(assetId, gate(async () => {
      try {
        if (f.size < 60000 || /svg/i.test(f.type)) return fileUrl(driveId, assetId);
        const bm = await createImageBitmap(f, { resizeWidth: 480, resizeQuality: 'medium' });
        const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d')!.drawImage(bm, 0, 0); bm.close?.();
        const b: Blob | null = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.8));
        return b ? URL.createObjectURL(b) : fileUrl(driveId, assetId);
      } catch { return fileUrl(driveId, assetId); }
    }));
  }
  return cache.get(assetId)!;
}
function fileUrl(driveId: string, assetId: string): string {
  const f = files.get(driveId);
  if (f) { if (!blobs.has(driveId)) blobs.set(driveId, URL.createObjectURL(f)); return blobs.get(driveId)!; }
  return art(demoIndex(assetId));
}
export async function mediaBlob(driveId: string, _t: string, assetId: string, _preview?: boolean): Promise<string> { return fileUrl(driveId, assetId); }
export async function downloadOriginal(driveId: string, name: string, _t?: string) {
  const f = files.get(driveId);
  const a = document.createElement('a');
  if (f) { a.href = fileUrl(driveId, ''); a.download = name; a.click(); return; }
  alert('Demo data: no real file to download. Pick your own folder to use real files.');
}
export const fileLink = (id: string) => (files.has(id) ? fileUrl(id, id) : '');
export const driveFileLink = fileLink;
export const cleanLink = (u: string) => (u || '').replace(/[?&]authuser=[^&]*/g, '');

export function kindOf(name: string): string {
  const e = (name.split('.').pop() || '').toLowerCase();
  if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'avif'].includes(e)) return 'image';
  if (['mp4', 'mov', 'webm', 'm4v'].includes(e)) return 'video';
  if (['wav', 'mp3', 'm4a', 'ogg'].includes(e)) return 'audio';
  if (['pdf', 'pptx', 'md', 'txt', 'html', 'docx', 'xlsx', 'csv'].includes(e)) return 'doc';
  if (['otf', 'ttf', 'woff', 'woff2'].includes(e)) return 'font';
  if (['zip', 'rar', '7z'].includes(e)) return 'archive';
  if (['py', 'js', 'ts', 'json'].includes(e)) return 'code';
  return 'other';
}
export const isTest = (r: Row) => r.project_id === 'P99' || /\bTEST\b/i.test(r.state || '');
export const isDup = (r: Row) => !!r.duplicate_of;
export const trashedIds = new Set<string>();
export const isCore = (r: Row) => !isTest(r) && !isDup(r) && !trashedIds.has(r.drive_file_id);
export async function loadTrashed(_t?: string) {}
export async function trashFile(_t: string, id: string): Promise<boolean> { trashedIds.add(id); return true; }
export const yes = (s: string) => /^yes/i.test(s || '');

/** Read a dropped directory tree (Chrome, Firefox, Safari) into File objects that carry a relative path. */
export async function filesFromDrop(items: DataTransferItemList): Promise<File[]> {
  const out: File[] = [];
  const readAll = (r: any): Promise<any[]> => new Promise((res, rej) => { const acc: any[] = []; const step = () => r.readEntries((es: any[]) => { if (!es.length) res(acc); else { acc.push(...es); step(); } }, rej); step(); });
  const walk = async (e: any, path: string): Promise<void> => {
    if (e.isFile) { const f: File = await new Promise((res, rej) => e.file(res, rej)); Object.defineProperty(f, 'webkitRelativePath', { value: path + e.name }); out.push(f); }
    else if (e.isDirectory) for (const c of await readAll(e.createReader())) await walk(c, path + e.name + '/');
  };
  const ents: any[] = []; for (let i = 0; i < items.length; i++) { const e = (items[i] as any).webkitGetAsEntry?.(); if (e) ents.push(e); }
  for (const e of ents) await walk(e, '');
  return out;
}
