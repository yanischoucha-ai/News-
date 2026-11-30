// Calcule au build le résultat d'exemple des calculateurs simples, avec le même code que le navigateur
// (assets/js/tools.js exécuté dans un faux DOM minimal). Le HTML contient ainsi de vrais chiffres,
// lisibles par les moteurs de recherche et les IA, au lieu de « – ».
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'tools.js'), 'utf8');

function prerender(id, lang, fields) {
  const vals = Object.fromEntries(fields.map((f) => [f[0], String(f[2])]));
  const out = {}; const res = { out: [], verdict: '', table: null };
  const el = (k) => (out[k] = out[k] || { textContent: '', hidden: true, addEventListener() {} });
  const table = { textContent: '', rows: [], cap: '', createCaption() { const c = {}; Object.defineProperty(c, 'textContent', { set: (v) => { table.cap = v; } }); return c; }, insertRow() { const r = []; table.rows.push(r); return { appendChild: (c) => r.push(c) }; } };
  const root = {
    getAttribute: (a) => (a === 'data-tool' ? id : a === 'data-lang' ? lang : null),
    querySelector(s) {
      const m = /^\[name=(\w+)\]$/.exec(s); if (m) return vals[m[1]] != null ? { value: vals[m[1]] } : null;
      if (s === '#osens') return table;
      if (s.startsWith('#')) return el(s.slice(1));
      return null;
    },
    querySelectorAll: () => [], addEventListener() {},
  };
  const sandbox = {
    document: { querySelector: () => root, createElement: (tag) => ({ tag, textContent: '' }) },
    location: { search: '', origin: '', pathname: '' }, history: { replaceState() {} }, navigator: {},
    URLSearchParams, Intl, Math, isFinite, parseFloat,
  };
  vm.runInNewContext(SRC, sandbox, { timeout: 1000 });
  for (let i = 0; i < 4; i++) if (out['o' + i]) res.out.push(out['o' + i].textContent);
  res.verdict = out.overdict ? out.overdict.textContent : '';
  if (table.rows.length) res.table = { cap: table.cap, rows: table.rows.map((r) => r.map((c) => ({ th: c.tag === 'th', t: c.textContent }))) };
  return res;
}

// Injecte le résultat calculé dans le HTML de l'outil (dd, verdict, tableau).
function inject(html, id, lang, fields) {
  let r;
  try { r = prerender(id, lang, fields); } catch (e) { return html; }
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  r.out.forEach((v, i) => { html = html.replace(`<dd id="o${i}">–</dd>`, `<dd id="o${i}">${esc(v)}</dd>`); });
  if (r.verdict) html = html.replace('<p id="overdict" class="s-tool-verdict"></p>', `<p id="overdict" class="s-tool-verdict">${esc(r.verdict)}</p>`);
  if (r.table) html = html.replace('<table class="calc-table" id="osens"></table>', `<table class="calc-table" id="osens"><caption>${esc(r.table.cap)}</caption>${r.table.rows.map((row) => `<tr>${row.map((c) => (c.th ? `<th>${esc(c.t)}</th>` : `<td>${esc(c.t)}</td>`)).join('')}</tr>`).join('')}</table>`);
  return html;
}

module.exports = { prerender, inject };
