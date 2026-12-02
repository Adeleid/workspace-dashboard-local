import { useEffect, useMemo, useRef, useState } from 'react';
import { t, Lang } from './i18n';
import { loadConfig, DEMO, Data, Row, AuthError, loadData, userInfo, imageUrl, mediaBlob, downloadOriginal, loadTrashed, trashFile, fileLink, cleanLink, kindOf, isCore, isTest, isDup, yes, importFolder, useDemo, isDemoData, filesFromDrop } from './data';

type Page = 'dashboard' | 'gallery' | 'memory' | 'versions' | 'prompts' | 'conversations' | 'search';
const PAGES: Page[] = ['dashboard', 'gallery', 'memory', 'versions', 'prompts', 'conversations'];
const PATHS: Record<string, string> = {
  dashboard: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  gallery: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 16l5-5 4 4 3-3 6 6M9 8.5h.01',
  memory: 'M5 4a2 2 0 0 1 2-2h11v18H7a2 2 0 0 0-2 2zM5 22V4M9 7h6M9 11h6',
  versions: 'M12 8v4l3 2M3 12a9 9 0 1 0 3-6.7M3 4v4h4',
  prompts: 'M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16zM14 6l3 3',
  conversations: 'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12zM8 11h8M8 14h5',
  files: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
  projects: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  approved: 'M20 6L9 17l-5-5',
  drafts: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  failed: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  archive: 'M21 8v13H3V8M1 3h22v5H1zM10 12h4',
};
const Ico = ({ n }: { n: string }) => <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={PATHS[n]} /></svg>;

function useStored<T extends string>(k: string, d: T): [T, (v: T) => void] {
  const [v, s] = useState<T>(() => (new URLSearchParams(location.search).get(k) as T) || (localStorage.getItem(k) as T) || d);
  return [v, (x) => { localStorage.setItem(k, x); s(x); }];
}
function Lazy({ asset, token, cls }: { asset: Row; token: string; cls?: string }) {
  const [src, setSrc] = useState(''); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; let dead = false;
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); imageUrl(asset.asset_id, asset.drive_file_id, token).then((u) => !dead && setSrc(u)).catch(() => {}); } }, { rootMargin: '300px' });
    io.observe(el); return () => { dead = true; io.disconnect(); };
  }, [asset.asset_id, token]);
  return <div ref={ref} className={'thumb ' + (cls || '')}>{src ? <img src={src} alt={asset.file_name} /> : <span className="sk" />}</div>;
}
const Badge = ({ k, l, tone }: { k: string; l: Lang; tone?: string }) => <span className={'badge ' + (tone || '')}>{t(k, l)}</span>;
const fmtSize = (n: string) => { const b = Number(n); if (!b) return ''; return b > 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.round(b / 1e3) + ' KB'; };

export default function App() {
  const [lang, setLang] = useStored<Lang>('lang', 'ar');
  const [theme, setTheme] = useStored<'dark' | 'light'>('theme', 'light');
  const [token, setTokenRaw] = useState('local');
  const setToken = (_t: string) => {};
  const silent = () => {};
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [data, setData] = useState<Data | null>(null);
  const [err, setErr] = useState('');
  const [page, setPage] = useState<Page>((location.hash.slice(2) as Page) || 'dashboard');
  const [q, setQ] = useState('');
  const [project, setProjectRaw] = useState(''); const [folder, setFolder] = useState('');
  const setProject = (v: string) => { setFolder(''); setProjectRaw(v); };
  const tokClient = useRef<any>(null); const [drag, setDrag] = useState(false); const [busyImp, setBusyImp] = useState('');
  const doImport = async (fl: FileList | File[]) => { setBusyImp(String(fl.length)); setData(null); await new Promise((r) => setTimeout(r, 30)); const dd = await importFolder(fl); setData(dd); setProject(''); setBusyImp(''); };
  useEffect(() => { const ov = (e: DragEvent) => { e.preventDefault(); setDrag(true); }; const lv = (e: DragEvent) => { if (!e.relatedTarget) setDrag(false); }; const dp = async (e: DragEvent) => { e.preventDefault(); setDrag(false); if (e.dataTransfer?.items?.length) { const fl = await filesFromDrop(e.dataTransfer.items); if (fl.length) doImport(fl); } }; addEventListener('dragover', ov); addEventListener('dragleave', lv); addEventListener('drop', dp); return () => { removeEventListener('dragover', ov); removeEventListener('dragleave', lv); removeEventListener('drop', dp); }; }, []); const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.documentElement.dataset.theme = theme; }, [lang, theme]);
  useEffect(() => { const f = () => setPage((location.hash.slice(2).split('?')[0] as Page) || 'dashboard'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const go = (p: Page) => { location.hash = '/' + p; setPage(p); };
  useEffect(() => { if (!DEMO) return; const a = new URLSearchParams(location.search).get('anim'); if (a) { const tm = setTimeout(() => go(a as Page), 600); return () => clearTimeout(tm); } }, []);

  useEffect(() => { if (!DEMO || !new URLSearchParams(location.search).get('probe')) return; const tm = setTimeout(() => { const W = window.innerWidth; const bad: string[] = []; document.querySelectorAll('body *').forEach((el) => { const r = (el as HTMLElement).getBoundingClientRect(); if (r.width > 0 && (r.right > W + 1 || r.left < -1) && !(el as HTMLElement).closest('.tabs,.mos,.qa')) bad.push(el.tagName + '.' + (el.className?.toString?.() || '') + ':' + Math.round(r.left) + '-' + Math.round(r.right)); }); (window.parent !== window ? window.parent.document : document).title = 'PROBE sw=' + document.documentElement.scrollWidth + ' W=' + W + ' bad=' + bad.slice(-6).join('|'); }, 3000); return () => clearTimeout(tm); }, []);
  const [ys, setYs] = useState<number[] | null>(null);
  useEffect(() => {
    if (!token) return;
    const m = () => { const rail = document.querySelector('.rail') as HTMLElement | null; const bs = document.querySelectorAll<HTMLElement>('.side > nav > .nav'); if (!rail || !bs.length || rail.offsetWidth === 0) return; const rr = rail.getBoundingClientRect(); const v = Array.from(bs).map((b) => { const r = b.getBoundingClientRect(); return Math.round(r.top + r.height / 2 - rr.top); }); setYs((o) => (o && o.length === v.length && o.every((x, k) => Math.abs(x - v[k]) < 2) ? o : v)); };
    m(); const t1 = setTimeout(m, 300), t2 = setTimeout(m, 1200); addEventListener('resize', m);
    const ro = new ResizeObserver(m); const sd = document.querySelector('.side'); if (sd) ro.observe(sd);
    (document as any).fonts?.ready?.then(m);
    return () => { removeEventListener('resize', m); ro.disconnect(); clearTimeout(t1); clearTimeout(t2); };
  }, [token, lang, !!data]);
  const load = async (tk: string) => {
    try { setData(null); const dd = await loadData(tk); setData(dd); loadTrashed(tk).then(() => setData((x) => (x ? { ...x } : x))); const ui = await userInfo(tk); const em = ui.email; setEmail(em); setRole(ui.role); }
    catch (e) { if (e instanceof AuthError) { setErr(e.message === 'denied' ? 'denied' : 'expired'); setToken(''); silent(); } else setErr('errLoad'); }
  };
  useEffect(() => { if (token) load(token); }, [token]);


  const side = data ? realProjects(data).filter((p) => p.project_id !== 'P00') : [];
  return (
    <div className="shell">
      {drag && <div className="dropov">{t('dropHint', lang)}</div>}
      <Rail page={page} go={go} l={lang} ys={ys} />
      <aside className="side">
        <div className="brand"><span className="logo sm"><Ico n="dashboard" /></span><b>{t('app', lang)}</b></div>
        {role && <span className={'badge ro ' + role}>{t(role === 'editor' ? 'editor' : 'readOnly', lang)}</span>}
        <nav>{PAGES.map((p) => <button key={p} className={'nav' + (page === p ? ' on' : '')} onClick={() => go(p)}><Ico n={p} /><span>{t(p, lang)}</span></button>)}</nav>
        {data && <SideTree d={data} l={lang} projects={side} project={project} folder={folder} go={go} pick={(pid, f) => { setProjectRaw(pid); setFolder(f === '__m' ? '' : f); go(f === '__m' ? 'memory' : 'gallery'); }} clear={() => { setProject(''); go('gallery'); }} />}
        <div className="side-foot mut"><div className="em">{t('localNote', lang)}</div></div>
      </aside>
      <div className="main">
        <header className="top">
          <input className="search" value={q} placeholder={t('search', lang)} onChange={(e) => { setQ(e.target.value); if (e.target.value && page !== 'search') go('search'); }} />
          <button className="btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t('lang', lang)}</button>
          <button className="btn" aria-label={t('theme', lang)} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀' : '☾'}</button>
          <button className="btn" onClick={() => token && load(token)}>⟳ <span className="hide-sm">{t('refresh', lang)}</span></button>
          <input ref={fileRef} type="file" hidden {...({ webkitdirectory: '', directory: '' } as any)} multiple onChange={async (e) => { const fl = e.target.files; if (fl && fl.length) await doImport(Array.from(fl)); e.target.value = ''; }} />
          <button className="btn primary" onClick={() => fileRef.current?.click()}>{t('pickFolder', lang)}</button>
          <button className="btn hide-sm" onClick={() => { setData(null); setData({ ...useDemo() }); setProject(''); }}>{t('demoData', lang)}</button>
        </header>
        <nav className="tabs">{PAGES.map((p) => <button key={p} className={'tab' + (page === p ? ' on' : '')} onClick={() => go(p)}>{t(p, lang)}</button>)}</nav>
        <div className={'body' + (page === 'dashboard' ? ' withpanel' : '')}>
          <main className="content">
            {!data ? <p className="mut">{err ? t(err, lang) : busyImp ? t('importing', lang) + ' ' + busyImp : t('loading', lang)}</p> : <>
              {page === 'dashboard' && <Dashboard d={data} l={lang} token={token} go={(p, pr) => { if (pr) setProject(pr); go(p); }} />}
              {page === 'gallery' && <Gallery d={data} l={lang} token={token} role={role} onTrashed={() => setData((x) => (x ? { ...x } : x))} project={project} setProject={setProject} folder={folder} setFolder={setFolder} />}
              {page === 'memory' && <Memory d={data} l={lang} project={project} setProject={setProject} />}
              {page === 'versions' && <Versions d={data} l={lang} token={token} project={project} setProject={setProject} />}
              {page === 'prompts' && <Prompts d={data} l={lang} />}
              {page === 'conversations' && <Convs d={data} l={lang} />}
              {page === 'search' && <Search d={data} l={lang} q={q} token={token} />}
            </>}
          </main>
          {page === 'dashboard' && data && <aside className="panel desk"><TypesPanel d={data} l={lang} email={email} /></aside>}
        </div>
      </div>
    </div>);
}

const RAIL_ICONS: Record<string, string> = {
  dashboard: 'M4 13h8v7H4zM4 4h8v6H4zM14 4h6v7h-6zM14 14h6v6h-6z', gallery: PATHS.gallery, memory: PATHS.memory, versions: PATHS.versions, prompts: PATHS.prompts, conversations: PATHS.conversations,
};
function Rail({ page, go, l, ys }: { page: Page; go: (p: Page) => void; l: Lang; ys: number[] | null }) {
  const Yk = (k: number) => (ys && ys[k] != null ? ys[k] - 29 : 130 + k * 70);
  const W = 84, H = ys ? Math.max(620, Yk(PAGES.length - 1) + 58 + 70) : 620, h0 = 58, f = 26, d0 = 62;
  const i = Math.max(0, PAGES.indexOf(page)); const target = Yk(i);
  const pathEl = useRef<SVGPathElement>(null); const icons = useRef<(HTMLButtonElement | null)[]>([]);
  const st = useRef({ y: target, v: 0, raf: 0, last: 0 });
  const draw = (y: number, v: number) => {
    const stretch = Math.min(34, Math.abs(v) * 0.045);
    const R = 30, h = h0 + stretch, ty = Math.max(R + f + 1, y - stretch / 2), d = d0 - stretch * 0.25, r = h / 2, ff = f;
    const path = `M${R} 0 H${W - R} A${R} ${R} 0 0 1 ${W} ${R} V${H - R} A${R} ${R} 0 0 1 ${W - R} ${H} H${R} A${R} ${R} 0 0 1 0 ${H - R} V${ty + h + ff} A${ff} ${ff} 0 0 1 ${ff} ${ty + h} H${d - r} A${r} ${r} 0 0 0 ${d - r} ${ty} H${ff} A${ff} ${ff} 0 0 1 0 ${ty - ff} V${R} A${R} ${R} 0 0 1 ${R} 0 Z`;
    pathEl.current?.setAttribute('d', path);
    icons.current.forEach((el, k) => { if (el) el.style.color = Math.abs(y - Yk(k)) < h / 2 + 4 ? '#2a2176' : '#fff'; });
  };
  useEffect(() => {
    const s = st.current; cancelAnimationFrame(s.raf);
    const rt = DEMO ? new URLSearchParams(location.search).get('railtest') : null; if (rt) { const [ry, rv] = rt.split(',').map(Number); draw(ry, rv); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { s.y = target; s.v = 0; draw(s.y, 0); return; }
    s.last = performance.now();
    const k = 150, c = 11; // underdamped spring: soft overshoot, jelly settle
    const tick = (now: number) => {
      let dt = Math.min(0.032, (now - s.last) / 1000); s.last = now;
      const sub = 4; dt /= sub;
      for (let n = 0; n < sub; n++) { const a = -k * (s.y - target) - c * s.v; s.v += a * dt; s.y += s.v * dt; }
      draw(s.y, s.v);
      if (Math.abs(s.y - target) > 0.1 || Math.abs(s.v) > 2) s.raf = requestAnimationFrame(tick); else { s.y = target; s.v = 0; draw(target, 0); }
    };
    s.raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(s.raf);
  }, [target]);
  return <div className="rwrap"><div className="rail" style={{ width: W, height: H }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden><path ref={pathEl} d="" /></svg>
    {PAGES.map((p, k) => <button key={p} ref={(el) => { icons.current[k] = el; if (k === PAGES.length - 1 && el) draw(st.current.y, st.current.v); }} title={t(p, l)} aria-label={t(p, l)} className="it" style={{ top: Yk(k) }} onClick={() => go(p)}>
      <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={RAIL_ICONS[p]} /></svg></button>)}
  </div></div>;
}

const TYPE_COL: Record<string, string> = { image: '#7c3aed', video: '#f59e0b', doc: '#3b82f6', other: '#ef4444' };
function typeOf(n: string) { const k = kindOf(n); return k === 'image' || k === 'video' || k === 'doc' ? k : 'other'; }
function TypesPanel({ d, l, email }: { d: Data; l: Lang; email: string }) {
  const core = d.Assets.filter(isCore); const tot = core.length || 1;
  const keys = ['image', 'video', 'doc', 'other'];
  const g = keys.map((k) => { const x = core.filter((a) => typeOf(a.file_name) === k); return { k, n: x.length, b: x.reduce((s, a) => s + (Number(a.size_bytes) || 0), 0) }; });
  const cx = 130, cy = 130, R = 100; let ang = Math.PI; const gap = 0.07;
  const arcs = g.filter((x) => x.n).map((x) => { const span = Math.PI * x.n / tot; const a0 = ang + gap / 2, a1 = Math.max(a0 + 0.05, ang + span - gap / 2); ang += span;
    const P = (a: number) => `${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`;
    return <path key={x.k} d={`M${P(a0)} A${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${P(a1)}`} stroke={TYPE_COL[x.k]} strokeWidth="26" fill="none" strokeLinecap="round" />; });
  const sz = (b: number) => b > 1e9 ? (b / 1e9).toFixed(1) + ' GB' : (b / 1e6).toFixed(1) + ' MB';
  const verified = core.filter((a) => a.verified === 'OK').length;
  return <>
    <div className="who"><b>{l === 'ar' ? 'أهلاً بك' : 'Welcome'}</b><span className="av" /></div>
    <svg viewBox="0 0 260 150" className="gauge">{arcs}<text x="130" y="108" textAnchor="middle" className="gn">{core.length}</text><text x="130" y="132" textAnchor="middle" className="gs">{l === 'ar' ? 'ملف في الأرشيف' : 'files in the archive'}</text></svg>
    {g.map((x) => <div className="lg" key={x.k}><span className="lic" style={{ background: TYPE_COL[x.k] + '22', color: TYPE_COL[x.k] }}>●</span><div><b>{t(x.k === 'other' ? 'otherT' : x.k, l)}</b><small>{x.n} {t('file', l)}</small></div><b className="ls">{sz(x.b)}</b></div>)}
    <div className="okbox"><b>{t('archive', l)}</b>{verified}/{core.length} {t('verified', l)}</div>
    <p className="mut sm">{t('excluded', l)}</p>
  </>;
}

function PageHead({ k, l, extra }: { k: string; l: Lang; extra?: any }) {
  return <div className="phead"><div><h2>{t(k, l)}</h2><p className="mut">{t(k + 'Sub', l)}</p></div>{extra}</div>;
}
const realProjects = (d: Data) => d.Projects.filter((p) => /^P\d+$/.test(p.project_id) && p.project_id !== 'P99');
const sname = (n: string) => n.split(/[(:،]/)[0].trim() || n;
const pname = (d: Data, id: string) => d.Projects.find((p) => p.project_id === id)?.project_name || id;
function ProjectSelect({ d, l, v, set, all = true }: { d: Data; l: Lang; v: string; set: (v: string) => void; all?: boolean }) {
  return <select value={v} onChange={(e) => set(e.target.value)}>{all && <option value="">{t('allProjects', l)}</option>}{[...realProjects(d), ...d.Projects.filter((p) => p.project_id === 'GLOBAL')].map((p) => <option key={p.project_id} value={p.project_id}>{p.project_id} · {p.project_name}</option>)}</select>;
}

function Dashboard({ d, l, go, token }: { d: Data; l: Lang; go: (p: Page, pr?: string) => void; token: string }) {
  const [menu, setMenu] = useState(''); const [allF, setAllF] = useState(false);
  useEffect(() => { const f = () => setMenu(''); addEventListener('click', f); return () => removeEventListener('click', f); }, []);
  const core = d.Assets.filter(isCore);
  const lastLog = d.SyncLogs[d.SyncLogs.length - 1];
  const projs = realProjects(d).filter((p) => p.project_id !== 'P00');
  const counts = (id: string) => core.filter((a) => a.project_id === id);
  const bytes = (id: string) => counts(id).reduce((s, a) => s + (Number(a.size_bytes) || 0), 0);
  const sz = (b: number) => b > 1e9 ? (b / 1e9).toFixed(1) + ' GB' : (b / 1e6).toFixed(1) + ' MB';
  const byCount = [...projs].sort((a, b) => counts(b.project_id).length - counts(a.project_id).length);
  const top = byCount[0];
  const recent = [...core].sort((a, b) => b.source_mtime.localeCompare(a.source_mtime)).slice(0, 8);
  const quick = recent.filter((a) => kindOf(a.file_name) === 'image').slice(0, 2);
  return <>
    <PageHead k="dashboard" l={l} />
    <h3>{t('quick', l)}</h3>
    <div className="qa">
      {top && <button className="qc hi" onClick={() => go('gallery', top.project_id)}><span className="qi"><Ico n="projects" /></span><b dir="auto">{top.project_name}</b><span>{counts(top.project_id).length} {t('file', l)}</span></button>}
      {quick.map((a) => <button className="qc" key={a.asset_id} onClick={() => go('gallery', a.project_id)}><Lazy asset={a} token={token} cls="qimg" /><b className="ell" dir="ltr">{a.file_name}</b><span>{a.project_id} · {fmtSize(a.size_bytes)}</span></button>)}
    </div>
    <div className="sh"><h3>{t('projects', l)}</h3><button className="arrow" aria-label={t('more', l)} onClick={() => setAllF(!allF)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: (l === 'ar' ? 'scaleX(-1) ' : '') + (allF ? 'rotate(90deg)' : '') }}><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div>
    <div className="fg">
      {(allF ? byCount : byCount.slice(0, 4)).map((p) => <div className="fold" role="button" tabIndex={0} key={p.project_id} title={p.project_name + (p.status_note ? ' · ' + p.status_note : '')} onClick={() => { setMenu(''); go('gallery', p.project_id); }} onKeyDown={(e) => { if (e.key === 'Enter') go('gallery', p.project_id); }}>
        <button className="dots" aria-label={t('more', l)} onClick={(e) => { e.stopPropagation(); setMenu(menu === p.project_id ? '' : p.project_id); }}><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="12" cy="5" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="12" cy="19" r="1.8" /></svg></button>
        {menu === p.project_id && <div className="pmenu" onClick={(e) => e.stopPropagation()}><button onClick={() => { setMenu(''); go('gallery', p.project_id); }}>{t('gallery', l)}</button><button onClick={() => { setMenu(''); go('memory', p.project_id); }}>{t('memory', l)}</button></div>}
        <svg className="bigf" viewBox="0 0 64 52" aria-hidden><defs><linearGradient id="fg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="1" stopColor="#7c3aed" /></linearGradient></defs><path d="M4 10a6 6 0 0 1 6-6h15l7 7h22a6 6 0 0 1 6 6v8H4z" fill="#5b21d6" /><path d="M4 22a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z" fill="url(#fg1)" /></svg>
        <b className="fn" dir="auto">{sname(p.project_name)}</b>
        <div className="fm"><span>{counts(p.project_id).length} {t('file', l)}</span><span> · </span><span>{sz(bytes(p.project_id))}</span></div>
      </div>)}
    </div>
    <div className="sh"><h3>{t('recentFiles', l)}</h3></div>
    <div className="rl rt2"><div className="rr rh"><span className="c0">{t('name', l)}</span><span>{t('date', l)}</span><span>{t('status', l)}</span><span>{t('project', l)}</span></div>
    {recent.map((x) => <button className="rr" key={x.asset_id} onClick={() => go('gallery', x.project_id)}>
      <span className="c0">{kindOf(x.file_name) === 'image' ? <Lazy asset={x} token={token} cls="rt" /> : <div className="thumb rt kind" />}<b className="ell" dir="ltr">{x.file_name}</b></span>
      <span className="hd">{(x.source_mtime || '').slice(0, 10)}</span><span><Badge k={x.state === 'Approved' ? 'approvedB' : x.state === 'Final' ? 'finalB' : x.state === 'Latest' ? 'latest' : 'draft'} l={l} tone={x.state === 'Approved' ? 'ok' : ''} /></span><span className="pc"><span className="pid">{x.project_id}</span></span></button>)}</div>
    <div className="panel mob"><TypesPanel d={d} l={l} email="" /></div>
    <div className="grid two">
      <div className="card"><h3>{t('lastSync', l)}</h3>{lastLog && <><b>{lastLog.timestamp}</b><p>{lastLog.action} · {lastLog.items}</p><p className="mut sm">{lastLog.result}</p></>}</div>
      <div className="card"><h3>{t('failed', l)}</h3>{d.FailedUploads.length === 0 ? <p className="ok-t">✓ {t('noFailed', l)}</p> : d.FailedUploads.map((f, i) => <p key={i}>{f.file_name} <span className="mut">{f.reason}</span></p>)}</div>
    </div>
    <div className="card"><h3>{t('recentLog', l)}</h3>{[...d.SyncLogs].reverse().slice(0, 6).map((s) => <div className="log" key={s.log_id}><b>{s.timestamp}</b> <span>{s.action}</span> <span className="mut">{s.result}</span></div>)}</div>
    <div className="card"><h3>{t('tasks', l)} ({d.Tasks.filter((x) => /open/i.test(x.status)).length} {t('open', l)})</h3>{d.Tasks.map((x) => <div className="log" key={x.task_id}><span className="pid">{x.project_id}</span> {x.title} <Badge k="open" l={l} /></div>)}</div>
  </>;
}

function Gallery({ d, l, token, role, onTrashed, project, setProject, folder, setFolder }: { d: Data; l: Lang; token: string; role: string; onTrashed: () => void; project: string; setProject: (v: string) => void; folder: string; setFolder: (v: string) => void }) {
  const [kind, setKind] = useState('image'); const [showF, setShowF] = useState(false); const [state, setState] = useState(''); const [from, setFrom] = useState(''); const [to, setTo] = useState(''); const [all, setAll] = useState(false); const [s, setS] = useState('');
  const [open, setOpen] = useState<number>(DEMO ? Number(new URLSearchParams(location.search).get('open') ?? -1) : -1);
  const list = useMemo(() => d.Assets.filter((a) => (all || isCore(a)) && (!project || a.project_id === project) && (!folder || a.subfolder === folder) && (!kind || kindOf(a.file_name) === kind) && (!state || a.state === state)
    && (!from || a.source_mtime.slice(0, 10) >= from) && (!to || a.source_mtime.slice(0, 10) <= to)
    && (!s || (a.file_name + ' ' + a.notes + ' ' + a.subfolder).toLowerCase().includes(s.toLowerCase()))), [d, project, folder, kind, state, from, to, all, s]);
  useEffect(() => { if (folder) setKind(''); }, [folder]);
  const shown = list.slice(0, 120);
  return <>
    <PageHead k="gallery" l={l} extra={<button className="btn" onClick={() => setShowF(!showF)}>⚙ {t('filters', l)}</button>} />
    {showF && <div className="filters">
      <ProjectSelect d={d} l={l} v={project} set={setProject} />
      <select value={kind} onChange={(e) => setKind(e.target.value)}><option value="">{t('allTypes', l)}</option>{['image', 'video', 'audio', 'doc', 'font', 'archive', 'code', 'other'].map((k) => <option key={k} value={k}>{t(k === 'archive' ? 'archiveT' : k, l)}</option>)}</select>
      <select value={state} onChange={(e) => setState(e.target.value)}><option value="">{t('allStates', l)}</option>{['Draft', 'Latest', 'Approved', 'Final'].map((k) => <option key={k}>{k}</option>)}</select>
      <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label={t('from', l)} /><input type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label={t('to', l)} />
      <input className="grow" placeholder={t('search', l)} value={s} onChange={(e) => setS(e.target.value)} />
      <label className="chk"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> {t('showDup', l)}</label>
    </div>}
    <div className="chips">{[['', 'allTypes'], ['image', 'image'], ['video', 'video'], ['audio', 'audio'], ['doc', 'doc']].map(([k, n]) => <button key={k} className={'chip' + (kind === k ? ' on' : '')} onClick={() => setKind(k)}>{t(n, l)}</button>)}</div>
    {!showF && project && <p className="mut sm">{project} · {sname(pname(d, project))}{folder ? ' / ' + folder : ''} <button className="link" onClick={() => setProject('')}>✕</button></p>}
    <p className="mut sm">{t('showing', l)} {shown.length} {t('of', l)} {list.length}</p>
    <div className="mos">{shown.map((a, i) => (
      <button key={a.asset_id} className={'mt m' + ((i * 7 + (i >> 2) * 3) % 9)} aria-label={a.file_name} onClick={() => setOpen(i)}>
        {kindOf(a.file_name) === 'image' ? <Lazy asset={a} token={token} /> : <div className="thumb kind"><span>{kindOf(a.file_name).toUpperCase()}</span></div>}
        <span className={'stag st-' + (a.state || 'Draft').toLowerCase()}>{t(a.state === 'Approved' ? 'approvedB' : a.state === 'Final' ? 'finalB' : a.state === 'Latest' ? 'latest' : 'draft', l)}</span>
        <span className="mhov"><b className="ell">{a.file_name}</b><small>{a.project_id} · {fmtSize(a.size_bytes)}</small></span>
      </button>))}</div>
    {open >= 0 && <Viewer d={d} l={l} list={shown} i={open} set={setOpen} token={token} role={role} onTrashed={onTrashed} />}
  </>;
}

function Viewer({ d, l, list, i, set, token, role, onTrashed }: { d: Data; l: Lang; list: Row[]; i: number; set: (n: number) => void; token: string; role: string; onTrashed: () => void }) {
  const [conf, setConf] = useState(DEMO && !!new URLSearchParams(location.search).get('confirm')); const [busy, setBusy] = useState(false); const [terr, setTerr] = useState('');
  const ar = l === 'ar';
  const doTrash = async () => { setBusy(true); setTerr(''); const ok = await trashFile(token, a.drive_file_id); setBusy(false); if (ok) { setConf(false); set(-1); onTrashed(); } else setTerr(ar ? 'تعذر النقل للسلة. سجّل دخول تاني بصلاحية Drive الجديدة وجرّب تاني.' : 'Could not move to Trash. Sign in again to grant the new Drive permission, then retry.'); };
  const a = list[i]; const k = kindOf(a.file_name); const [src, setSrc] = useState('');
  useEffect(() => { setSrc(''); if (k === 'image') mediaBlob(a.drive_file_id, token, a.asset_id).then(setSrc).catch(() => {}); if (k === 'audio') mediaBlob(a.drive_file_id, token, a.asset_id, true).then(setSrc).catch(() => {}); }, [a.asset_id]);
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') set(-1); if (e.key === 'ArrowRight') set(Math.min(list.length - 1, i + 1)); if (e.key === 'ArrowLeft') set(Math.max(0, i - 1)); }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, [i]);
  return <div className="modal" onClick={() => set(-1)}><div className="mbox" onClick={(e) => e.stopPropagation()}>
    <div className="row between"><b className="ell">{a.file_name}</b><button className="btn" onClick={() => set(-1)}>✕</button></div>
    <div className="stage">
      {k === 'image' && (src ? <img src={src} alt={a.file_name} /> : <span className="mut">{t('loading', l)}</span>)}
      {(k === 'video' || k === 'audio') && (src ? (k === 'video' ? <video src={src} controls /> : <audio src={src} controls autoPlay={false} />) : <button className="btn" onClick={() => mediaBlob(a.drive_file_id, token, a.asset_id, true).then(setSrc)}>{t('loadVideo', l)} ({fmtSize(a.size_bytes)})</button>)}
      {!['image', 'video', 'audio'].includes(k) && <p className="mut">{t('noPreview', l)}</p>}
    </div>
    <dl className="det">{(() => { const v = d.Versions.find((x) => x.asset_id === a.asset_id); return [
      [t('name', l), a.file_name], [t('project', l), a.project_id + ' · ' + pname(d, a.project_id)], [t('type', l), t(k === 'archive' ? 'archiveT' : k, l)],
      [t('version', l), v ? v.version_no : '—'], [t('status', l), (a.state === 'Final' ? t('finalB', l) : yes(v?.is_approved || '') ? t('approvedB', l) : a.state === 'Latest' || yes(v?.is_latest || '') ? t('latest', l) : t('draft', l))],
      [t('size', l), fmtSize(a.size_bytes)], [t('date', l), a.source_mtime], [t('folder', l), a.drive_folder]].map(([x, y]) => <div key={x}><dt>{x}</dt><dd dir="auto">{y}</dd></div>); })()}</dl>
    <div className="vbtns"><span className="nav"><button className="btn" disabled={i === 0} onClick={() => set(i - 1)}>‹</button><button className="btn" disabled={i === list.length - 1} onClick={() => set(i + 1)}>›</button></span>
      <span className="act"><button className="btn primary" onClick={() => downloadOriginal(a.drive_file_id, a.file_name, token)}>{t('download', l)}</button><a className="btn" target="_blank" rel="noreferrer" href={fileLink(a.drive_file_id) || undefined}>{t('openDrive', l)}</a>{role === 'editor' && <button className="btn danger" onClick={() => { setTerr(''); setConf(true); }}>{ar ? 'نقل إلى السلة' : 'Move to Trash'}</button>}</span></div>
    {conf && <div className="confirm" onClick={() => !busy && setConf(false)}><div className="cbox" role="alertdialog" onClick={(e) => e.stopPropagation()}>
      <h4>{ar ? 'تأكيد النقل إلى سلة المهملات' : 'Confirm move to Trash'}</h4>
      <p dir="auto"><b>{a.file_name}</b></p>
      <p>{ar ? 'هيتنقل الملف ده من القائمة. مش بيتمسح نهائي، وتقدر ترجعه من السلة خلال ٣٠ يوم. صف الملف في الشيت (Master Index) هيفضل زي ما هو.' : 'This moves the file from the dashboard view. It is not permanently deleted and can be restored from the Trash within 30 days. Its row in the Master Index sheet stays unchanged.'}</p>
      {terr && <p className="err">{terr}</p>}
      <div className="row gap wrap"><button className="btn" disabled={busy} onClick={() => setConf(false)}>{ar ? 'إلغاء' : 'Cancel'}</button><button className="btn danger solid" disabled={busy} onClick={doTrash}>{busy ? (ar ? 'جاري النقل...' : 'Moving...') : ar ? 'نعم، انقل للسلة' : 'Yes, move to Trash'}</button></div>
    </div></div>}
  </div></div>;
}

function Memory({ d, l, project, setProject }: { d: Data; l: Lang; project: string; setProject: (v: string) => void }) {
  const id = project || 'P01'; const p = d.Projects.find((x) => x.project_id === id)!;
  const dec = d.Decisions.filter((x) => x.project_id === id || x.project_id === 'ALL'); const tasks = d.Tasks.filter((x) => x.project_id === id);
  return <><PageHead k="memory" l={l} extra={<ProjectSelect d={d} l={l} v={id} set={setProject} all={false} />} />
    {p && <div className="card"><div className="row between wrap"><h3>{p.project_id} · {p.project_name}</h3><span className="row gap">{p.project_memory_doc && <a className="btn primary" target="_blank" rel="noreferrer" href={cleanLink(p.project_memory_doc)}>{t('openMemory', l)}</a>}{p.project_folder_link && <a className="btn" target="_blank" rel="noreferrer" href={cleanLink(p.project_folder_link)}>{t('openFolder', l)}</a>}</span></div>
      <p>{p.status_note}</p>{p.owner_notes && <p className="mut">{t('notes', l)}: {p.owner_notes}</p>}<p className="mut sm">{p.drive_folder}</p></div>}
    <div className="grid two"><div className="card"><h3>{t('decisions', l)}</h3>{dec.length ? dec.map((x) => <div className="log" key={x.decision_id}><b>{x.decision_id}</b> <span className="mut">{x.date}</span><p>{x.decision}</p><p className="mut sm">{x.source}</p></div>) : <p className="mut">{t('none', l)}</p>}</div>
      <div className="card"><h3>{t('tasks', l)}</h3>{tasks.length ? tasks.map((x) => <div className="log" key={x.task_id}><b>{x.task_id}</b> <Badge k="open" l={l} /><p>{x.title}</p>{x.notes && <p className="mut sm">{x.notes}</p>}</div>) : <p className="mut">{t('none', l)}</p>}</div></div></>;
}

function Versions({ d, l, token, project, setProject }: { d: Data; l: Lang; token: string; project: string; setProject: (v: string) => void }) {
  const [sel, setSel] = useState<string[]>([]); const [cmp, setCmp] = useState(false);
  const list = d.Versions.filter((v) => (!project || v.project_id === project) && v.project_id !== 'P99' || (project === 'P99'));
  const asset = (id: string) => d.Assets.find((a) => a.asset_id === id)!;
  const toggle = (id: string) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : s.length >= 2 ? [s[1], id] : [...s, id]);
  const approved = list.filter((v) => yes(v.is_approved)).length;
  return <><PageHead k="versions" l={l} extra={<ProjectSelect d={d} l={l} v={project} set={setProject} />} />
    <div className="card row between wrap"><span><b>{list.filter((v) => yes(v.is_latest)).length}</b> {t('latest', l)} · <b>{approved}</b> {t('approvedB', l)}{approved === 0 && <span className="mut"> ({t('notApproved', l)})</span>}</span>
      <span className="row gap"><span className="mut sm">{sel.length < 2 ? t('pickTwo', l) : ''}</span><button className="btn primary" disabled={sel.length !== 2} onClick={() => setCmp(true)}>{t('compare', l)}</button>{sel.length > 0 && <button className="btn" onClick={() => setSel([])}>{t('clear', l)}</button>}</span></div>
    <div className="list">{list.map((v) => { const a = asset(v.asset_id); return (
      <label key={v.version_id} className={'card vrow' + (sel.includes(v.version_id) ? ' sel' : '')}>
        <input type="checkbox" checked={sel.includes(v.version_id)} onChange={() => toggle(v.version_id)} />
        {a && kindOf(a.file_name) === 'image' ? <Lazy asset={a} token={token} cls="mini" /> : <div className="thumb mini kind" />}
        <div className="grow"><b>{v.version_no}</b> <span className="mut">{v.version_id}</span> · {a?.file_name}<div className="row gap wrap">
          {yes(v.is_latest) && <Badge k="latest" l={l} tone="ok" />}{yes(v.is_approved) ? <Badge k="approvedB" l={l} tone="ok" /> : <Badge k="draft" l={l} />}{(v.project_id === 'P99' || /\bTEST\b/i.test(v.state)) && <Badge k="test" l={l} />}<span className="mut sm">{v.project_id} · {v.created}</span></div>
          {v.notes && <p className="mut sm">{v.notes}</p>}</div></label>); })}</div>
    {cmp && <div className="modal" onClick={() => setCmp(false)}><div className="mbox wide" onClick={(e) => e.stopPropagation()}>
      <div className="row between"><b>{t('compare', l)}</b><button className="btn" onClick={() => setCmp(false)}>✕</button></div>
      <div className="cmp">{sel.map((id) => { const v = d.Versions.find((x) => x.version_id === id)!; const a = asset(v.asset_id); return <div key={id}><div className="stage">{a && kindOf(a.file_name) === 'image' ? <Lazy asset={a} token={token} cls="big" /> : <span className="mut">{t('noPreview', l)}</span>}</div>
        <b>{v.version_no}</b> {yes(v.is_latest) && <Badge k="latest" l={l} tone="ok" />} {yes(v.is_approved) ? <Badge k="approvedB" l={l} tone="ok" /> : <Badge k="draft" l={l} />}<p className="mut sm">{a?.file_name} · {fmtSize(a?.size_bytes)} · {v.created}</p></div>; })}</div></div></div>}
  </>;
}

function Prompts({ d, l }: { d: Data; l: Lang }) {
  const [s, setS] = useState(''); const r = d.Prompts.filter((p) => (p.prompt_text + p.prompt_id).toLowerCase().includes(s.toLowerCase()));
  return <><PageHead k="prompts" l={l} extra={<input value={s} onChange={(e) => setS(e.target.value)} placeholder={t('search', l)} />} />
    {r.length === 0 ? <div className="card empty"><p>{t('emptyPrompts', l)}</p></div> : <div className="grid cards">{r.map((p) => <div className="card" key={p.prompt_id}><span className="pid">{p.project_id}</span><p dir="auto">{p.prompt_text}</p><p className="mut sm">{p.date} · {p.asset_id}</p></div>)}</div>}</>;
}
function Convs({ d, l }: { d: Data; l: Lang }) {
  return <><PageHead k="conversations" l={l} /><div className="grid cards">{d.Conversations.map((c) => (
    <div className="card" key={c.conv_id}><div className="row between"><b>{c.conv_id}</b><span className="mut">{c.source}</span></div>
      <p>{c.message_count ? `${c.message_count} ${t('messages', l)}` : '—'}</p><p className="mut sm">{c.date_from} → {c.date_to}</p><p className="sm">{c.drive_file}</p><p className="mut sm">{c.notes}</p></div>))}</div></>;
}
function Search({ d, l, q, token }: { d: Data; l: Lang; q: string; token: string }) {
  const n = q.trim().toLowerCase(); const has = (...x: string[]) => x.join(' ').toLowerCase().includes(n);
  const P = n ? d.Projects.filter((p) => has(p.project_name, p.project_id, p.status_note)) : [];
  const A = n ? d.Assets.filter((a) => isCore(a) && has(a.file_name, a.notes, a.drive_folder, a.asset_id)).slice(0, 40) : [];
  const D = n ? [...d.Decisions.filter((x) => has(x.decision, x.decision_id)), ...d.Tasks.filter((x) => has(x.title, x.task_id))] : [];
  const C = n ? [...d.Conversations.filter((c) => has(c.source, c.notes, c.drive_file)), ...d.Prompts.filter((p) => has(p.prompt_text))] : [];
  const total = P.length + A.length + D.length + C.length;
  return <><div className="phead"><h2>“{q}”</h2><p className="mut">{total} {t('results', l)}</p></div>
    {total === 0 && <p className="mut">{t('noResults', l)}</p>}
    {P.length > 0 && <><h3>{t('projects', l)}</h3>{P.map((p) => <div className="card log" key={p.project_id}><span className="pid">{p.project_id}</span> {p.project_name}</div>)}</>}
    {A.length > 0 && <><h3>{t('files', l)}</h3><div className="grid gal">{A.map((a) => <div className="card tile" key={a.asset_id}>{kindOf(a.file_name) === 'image' ? <Lazy asset={a} token={token} /> : <div className="thumb kind"><span>{kindOf(a.file_name).toUpperCase()}</span></div>}<div className="tmeta"><b className="ell">{a.file_name}</b><span className="mut sm">{a.project_id}</span></div></div>)}</div></>}
    {D.length > 0 && <><h3>{t('decisions', l)} / {t('tasks', l)}</h3>{D.map((x: any, i) => <div className="card log" key={i}><b>{x.decision_id || x.task_id}</b> {x.decision || x.title}</div>)}</>}
    {C.length > 0 && <><h3>{t('conversations', l)} / {t('prompts', l)}</h3>{C.map((x: any, i) => <div className="card log" key={i}><b>{x.conv_id || x.prompt_id}</b> {x.notes || x.prompt_text}</div>)}</>}</>;
}

const FolderIco = ({ s = 18 }: { s?: number }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>;
const Chev = () => <svg className="chev" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden><path d="M8 5l9 7-9 7z" /></svg>;
function SideTree({ d, l, projects, project, folder, go, pick, clear }: { d: Data; l: Lang; projects: Row[]; project: string; folder: string; go: (p: Page) => void; pick: (pid: string, f: string) => void; clear: () => void }) {
  const [root, setRoot] = useState(true); const [openP, setOpenP] = useState<Record<string, boolean>>(DEMO ? Object.fromEntries((new URLSearchParams(location.search).get('tree') || '').split(',').map((x) => [x, true])) : {});
  useEffect(() => { if (project) setOpenP((o) => ({ ...o, [project]: true })); }, [project]);
  const core = useMemo(() => d.Assets.filter(isCore), [d]);
  const subs = (pid: string) => { const m = new Map<string, number>(); core.filter((a) => a.project_id === pid).forEach((a) => { const k = a.subfolder || ''; if (k) m.set(k, (m.get(k) || 0) + 1); }); return [...m.entries()].sort((x, y) => y[1] - x[1]); };
  return <div className="tree">
    <button className={'trow root' + (root ? ' open' : '')} onClick={() => setRoot(!root)}><Chev /><FolderIco /><span>{t('projects', l)}</span><small>{projects.length}</small></button>
    <div className={'tcol' + (root ? ' open' : '')}><div>
      {projects.map((p) => { const o = !!openP[p.project_id]; const ss = subs(p.project_id); return <div key={p.project_id}>
        <button className={'trow l1' + (o ? ' open' : '') + (project === p.project_id && !folder ? ' sel' : '')} title={p.project_name} onClick={() => setOpenP({ ...openP, [p.project_id]: !o })}><Chev /><FolderIco /><span dir="auto">{sname(p.project_name)}</span></button>
        <div className={'tcol' + (o ? ' open' : '')}><div>
          <button className={'trow l2' + (project === p.project_id && !folder ? ' sel' : '')} onClick={() => pick(p.project_id, '')}><FolderIco s={16} /><span>{l === 'ar' ? 'الكل' : 'All'}</span></button>
          {ss.map(([n, c]) => <button key={n} className={'trow l2' + (project === p.project_id && folder === n ? ' sel' : '')} onClick={() => pick(p.project_id, n)}><FolderIco s={16} /><span dir="auto">{n}</span><small>{c}</small></button>)}
          <button className="trow l2" onClick={() => pick(p.project_id, '__m')}><FolderIco s={16} /><span>{t('memory', l)}</span></button>
        </div></div>
      </div>; })}
    </div></div>
    <div className="tsep" />
    <button className="trow plain" onClick={clear}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><span>{l === 'ar' ? 'الأحدث' : 'Recent'}</span></button>
  </div>;
}

