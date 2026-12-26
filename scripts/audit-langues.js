#!/usr/bin/env node
// Séparation France / États-Unis. Lancé par audit-seo.js : une erreur bloque la publication.
const fs = require('node:fs'); const path = require('node:path');
const ROOT = path.join(__dirname, '..'); const D = 'https://www.margebrief.com';
const FR = new Set('le la les des une est pour dans avec sur vous votre qui que pas'.split(' '));
const EN = new Set('the and for with your you that this from are not how what when'.split(' '));

function check(pages) {
  const errors = []; const err = (m) => errors.push('Langue : ' + m);
  const alts = (s) => new Map([...s.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2].replace(D, '') || '/']));
  for (const [u, s] of pages) {
    const L = u.startsWith('/en') ? 'en' : 'fr'; const O = L === 'fr' ? 'en' : 'fr';
    const lang = (s.match(/<html[^>]*\blang="([^"]+)"/) || [])[1] || '';
    if (!lang.startsWith(L)) err(`${u} déclarée « ${lang} »`);
    for (const m of s.matchAll(/"inLanguage":"([^"]+)"/g)) if (!m[1].startsWith(L)) err(`${u} données structurées en « ${m[1]} »`);
    const article = s.includes('"@type":"Article"');
    for (const [k, to] of alts(s)) {
      if (k === 'x-default' || k.startsWith(L)) continue;
      if (article) { err(`${u} : un article ne doit pas être relié à une version ${O}`); continue; }
      if (!pages.has(to)) err(`${u} : version ${O} introuvable (${to})`);
      else if (u !== '/' && ![...alts(pages.get(to)).values()].includes(u)) err(`${u} : ${to} ne renvoie pas vers elle`);
    }
    const body = ((s.match(/<main[\s\S]*<\/main>/) || [s])[0]).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<ul class="s-sources">[\s\S]*?<\/ul>|<ol class="article-sources">[\s\S]*?<\/ol>/g, ' ');
    if (article && new RegExp(`<a [^>]*href="/${O}[/"]`).test(body)) err(`${u} : lien vers l'édition ${O} dans l'article`);
    const w = body.replace(/<[^>]+>/g, ' ').toLowerCase().match(/[a-zà-ÿ]+/g) || [];
    const f = w.filter((x) => FR.has(x)).length; const e = w.filter((x) => EN.has(x)).length;
    const other = L === 'fr' ? e : f;
    if (f + e > 40 && other / (f + e) > 0.15) err(`${u} : ${Math.round(100 * other / (f + e))} % de mots de l'autre langue`);
  }
  return errors;
}
function load() {
  const pages = new Map();
  const walk = (d) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).forEach((x) => {
    const r = d + '/' + x.name;
    if (x.isDirectory()) walk(r); else if (x.name.endsWith('.html')) pages.set('/' + r.replace(/(\/index)?\.html$/, ''), fs.readFileSync(path.join(ROOT, r), 'utf8'));
  });
  walk('fr'); walk('en'); pages.set('/', fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'));
  return pages;
}
function redirects() {
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')); const out = [];
  // Seule « / » choisit l'édition selon le navigateur ; /fr et /en restent ouvertes à tous (Google, bouton FR/EN).
  const home = (v.redirects || []).filter((r) => r.source === '/');
  if (home.length !== 2 || home[0].destination !== '/fr' || !home[0].has || home[1].destination !== '/en' || home.some((r) => r.permanent)) out.push('Langue : redirection de « / » modifiée (français vers /fr, tout le reste vers /en, temporaire)');
  for (const r of (v.redirects || []).filter((x) => x.source !== '/')) {
    if (/accept-language/i.test(JSON.stringify(r.has || []))) out.push(`Langue : redirection selon le navigateur (${r.source})`);
    if ((r.source.startsWith('/fr') && r.destination.startsWith('/en')) || (r.source.startsWith('/en') && r.destination.startsWith('/fr'))) out.push(`Langue : redirection d'un pays vers l'autre (${r.source})`);
  }
  return out;
}
module.exports = { check, load, auditLangues: () => [...check(load()), ...redirects()] };
if (require.main === module) {
  const e = module.exports.auditLangues();
  console.log(e.length ? e.join('\n') : `Séparation FR/US : ${load().size} pages, 0 erreur`); if (e.length) process.exitCode = 1;
}
