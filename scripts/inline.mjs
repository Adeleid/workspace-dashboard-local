// Inlines the built JS and CSS into one index.html so it opens by double-click (file://).
import fs from 'node:fs';
const d = 'dist';
let html = fs.readFileSync(`${d}/index.html`, 'utf8');
const js = fs.readFileSync(`${d}/app.js`, 'utf8').replace(/<\/script/g, '<\\/script');
const css = fs.existsSync(`${d}/app.css`) ? fs.readFileSync(`${d}/app.css`, 'utf8') : '';
html = html.replace(/<script[^>]*src="[^"]*app\.js"[^>]*><\/script>/, '').replace(/<link[^>]*app\.css[^>]*>/, '');
html = html.replace('</head>', `<style>${css}</style></head>`).replace('</body>', `<script>${js}</script></body>`);
fs.writeFileSync('workspace-dashboard.html', html);
console.log('wrote workspace-dashboard.html', (html.length / 1e6).toFixed(2), 'MB');
