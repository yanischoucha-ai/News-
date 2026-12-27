#!/usr/bin/env node
/**
 * new-article.js — génère une page article complète (SEO, JSON-LD Article + FAQPage, sources, citation)
 * à partir d'un fichier JSON de contenu, puis enregistre l'article dans le SCHEDULE.
 *
 * Usage : node scripts/new-article.js chemin/vers/article.json
 *
 * JSON attendu :
 * {
 *   "lang": "fr" | "en",
 *   "date": "2026-11-19",            // jour de publication (jamais futur) ; l'entrée du SCHEDULE est créée si besoin
 *   "slug": "mon-slug-sans-extension",
 *   "title": "Titre final",
 *   "desc": "Meta description 140-160 caractères (aussi résumé des cartes)",
 *   "subtitle": "Sous-titre sous le H1",
 *   "summary": "Résumé 2-3 phrases (encadré « En résumé »)",
 *   "bodyHtml": "<h2 id=...>...</h2><p>...</p>…",   // contenu uniquement : h2/h3/p/ul/ol/blockquote/table/div.article-callout
 *   "sources": [ { "title": "...", "publisher": "...", "url": "https://...", "date": "2026-10" }, ... ],   // 3 minimum
 *   "faq": [ { "q": "...", "a": "..." }, ... ],      // FACULTATIF, 0 à 6 questions réellement posées par les lecteurs (pas de FAQ si elle n'apporte rien)
 *   "faqTitle": "Titre de la section FAQ",             // facultatif (défaut : « Questions fréquentes »)
 *   "summaryLabel": "Étiquette de l'encadré",          // facultatif (défaut : « En résumé : » / « In short: »)
 *   "toc": true,                                       // facultatif : sommaire cliquable (défaut : aucun, à réserver aux articles longs)
 *   "tags": ["...", "..."],
 *   "cat": "hotes|artisans|saas",  // pilier du sujet (défaut : pilier du jour)
 *   "tagLabel": "Fiscalité",         // étiquette courte du sujet
 *   "actions": ["...", "...", "..."],          // OBLIGATOIRE (sauf replace) : 3 à 6 conseils concrets, extraits mot pour mot du corps
 *   "replace": true, "modified": "2026-11-18"   // facultatif : réécrit un article déjà publié (même slug, date d'origine conservée)
 * }
 * Le script REFUSE l'article (exit 1) s'il contient des tournures génériques, moins de 3 sources, ou une longueur hors plage.
 */
const fs = require('fs');
const path = require('path');
const C = require('./site-config');

const ROOT = path.join(__dirname, '..');
const { BRAND, DOMAIN, CATS, pillarForDate } = C;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

const BANNED = [
  /il est important de noter/i, /il convient de souligner/i, /dans le monde d['’]aujourd['’]hui/i, /à l['’]ère du numérique/i,
  /en conclusion/i, /pour conclure/i, /game[- ]changer/i, /révolutionn/i, /incontournable/i, /plongeons/i, /dans cet article, nous/i,
  /it['’]s important to note/i, /in today['’]s (fast-paced|digital)/i, /in conclusion/i, /to sum up/i, /game[- ]changer/i,
  /revolutioni[sz]/i, /let['’]s dive/i, /delve/i, /in this article, we/i, /unlock the (power|potential)/i,
  // formules de gabarit et tics d'écriture IA (demande du propriétaire, 5 déc. 2026 : « ça fait trop IA slop »)
  /ne tranche pas/i, /where this analysis stops/i, /tient en une (ligne|phrase)/i, /formule à refaire/i, /formula to rerun/i,
  /liste à copier/i, /la recommandation (est|dépend)/i, /the recommendation is/i, /decision for this month/i, /trois (entreprises|profils) fictifs?/i,
  /n['’]est pas [^.!?;]{1,60}, c['’]est/i, /\bit['’]s not [^.!?;]{1,60}, it['’]s/i, /\ble piège\b/i, /\bthe catch\b/i,
  /c['’]est simple :/i, /\bR[ée]sultat :/, /\bConcrètement,/, /here['’]s the thing/i, /\bthe bottom line\b/i, /—/,
];
const GENERIC_H2 = /^(introduction|conclusion|avantages|inconv[ée]nients|overview|benefits|final thoughts|summary|pour finir|en résumé)$/i;

function fail(msgs) {
  console.error('❌ Article refusé :\n - ' + msgs.join('\n - '));
  console.error('\n→ Ne pas annuler la publication : réécrire seulement ces passages (même fond, mêmes chiffres, mêmes sources), puis relancer ce script jusqu\'à ce qu\'il accepte l\'article.');
  process.exit(1);
}

function validate(a) {
  const errs = [];
  ['lang', 'date', 'slug', 'title', 'desc', 'subtitle', 'summary', 'bodyHtml'].forEach((k) => { if (!a[k]) errs.push(`champ manquant : ${k}`); });
  if (errs.length) fail(errs);
  if (!['fr', 'en'].includes(a.lang)) errs.push('lang doit valoir fr ou en');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)) errs.push('slug invalide (minuscules, chiffres, tirets)');
  if (a.desc.length < 110 || a.desc.length > 175) errs.push(`desc : ${a.desc.length} caractères (visé : 120-165)`);
  const words = plain(a.bodyHtml).split(' ').length;
  if (words < 500 || words > 2300) errs.push(`corps : ${words} mots (selon le genre : brève 500-800, article 900-2000 ; toléré 500-2300)`);
  if (!Array.isArray(a.sources) || a.sources.length < 3) errs.push('au moins 3 sources requises');
  else a.sources.forEach((s, i) => { if (!/^https?:\/\//.test(s.url || '') || !s.title || !s.publisher) errs.push(`source #${i + 1} incomplète (title, publisher, url https)`); });
  if (a.faq !== undefined && (!Array.isArray(a.faq) || a.faq.length > 6)) errs.push('la FAQ est facultative : 0 à 6 questions');
  if (Array.isArray(a.faq)) a.faq.forEach((f, i) => { if (!f || !f.q || !f.a) errs.push(`FAQ #${i + 1} incomplète (q, a)`); });
  if (!a.replace) {
    const flat = (t) => plain(t).replace(/[’‘]/g, "'").toLowerCase();
    const corps = flat(a.bodyHtml); const acts = Array.isArray(a.actions) ? a.actions : [];
    if (acts.length < 3) errs.push('actions : au moins 3 conseils concrets que le lecteur peut appliquer (extraits exacts du corps), voir docs/EDITORIAL.md « Conseils concrets »');
    acts.forEach((x) => { if (!corps.includes(flat(String(x)))) errs.push(`action absente du corps : « ${String(x).slice(0, 80)} »`); });
    const tl = (a.bodyHtml.match(/href="\/(fr\/outils|en\/tools)\//g) || []).length;
    if (tl > 2) errs.push(`${tl} liens vers les outils : 2 au plus, l'article ne doit pas ressembler à une publicité`);
  }
  const h2s = [...a.bodyHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => plain(m[1]));
  if (h2s.length < 3) errs.push("au moins 3 intertitres H2 narratifs");
  h2s.forEach((h) => { if (GENERIC_H2.test(h)) errs.push(`H2 générique interdit : « ${h} »`); });
  const all = [a.title, a.subtitle, a.summary, plain(a.bodyHtml)].join(' ');
  BANNED.forEach((re) => { const m = all.match(re); if (m) errs.push(`tournure générique interdite : « ${m[0]} »`); });
  if (/<h1/i.test(a.bodyHtml)) errs.push('pas de <h1> dans bodyHtml (le titre est généré)');
  h2s.forEach((h) => { if (/^(ce que .{0,40}change|what changed|what this means|key points|à retenir)/i.test(h)) errs.push(`H2 de gabarit interdit : « ${h} »`); });
  // l'introduction ne recopie pas l'encadré « En résumé »
  const words2 = (s) => new Set(s.toLowerCase().match(/[a-zà-ÿ0-9]{4,}/g) || []);
  const sw = words2(a.summary); const intro = words2(plain((a.bodyHtml.match(/<p[^>]*>[\s\S]*?<\/p>/) || [''])[0]));
  if (sw.size && intro.size && [...intro].filter((w) => sw.has(w)).length / intro.size > 0.6) errs.push('le premier paragraphe recopie le résumé : entrer par un autre côté (fait daté, cas, conséquence)');
  // titres variés : pas un 3e titre « Mot-clé : promesse » d'affilée dans la même langue
  if (a.title.includes(':') && !a.replace) {
    const dir = path.join(ROOT, a.lang);
    const last = fs.readdirSync(dir).filter((x) => x.endsWith('.html')).map((x) => fs.readFileSync(path.join(dir, x), 'utf8'))
      .filter((h) => h.includes('"@type":"Article"') && !h.includes('noindex'))
      .map((h) => ({ d: (h.match(/"datePublished":"([^"]+)"/) || [])[1] || '', t: (h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '' }))
      .sort((x, y) => y.d.localeCompare(x.d)).slice(0, 2);
    if (last.length === 2 && last.every((x) => x.t.includes(':'))) errs.push('titre : les 2 derniers titres de cette langue ont déjà un deux-points ; écrire une question, une phrase simple ou un chiffre en tête (mots de la requête au début)');
  }
  if (errs.length) fail(errs);
  return words;
}

function render(a, words, catId) {
  const fr = a.lang === 'fr';
  const cat = CATS.find((c) => c.id === catId)[a.lang].name;
  const url = `${DOMAIN}/${a.lang}/${a.slug}`;
  const [y, m, d] = a.date.split('-').map(Number);
  const FR_M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const EN_M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const human = fr ? `${d} ${FR_M[m - 1]} ${y}` : `${EN_M[m - 1]} ${d}, ${y}`;
  const mins = Math.max(1, Math.round(words / 220));
  const L = fr
    ? { read: 'min de lecture', share: '🔗 Copier le lien', sum: 'En résumé :', toc: 'Sommaire', sources: 'Sources', faq: 'Questions fréquentes', back: '← Tous les articles', cite: 'Citer cet article', citeTpl: `Source : « ${a.title} », ${BRAND}, ${human}, ${url}`, nav: 'Articles', other: 'English', otherHref: '/en', home: '/fr' }
    : { read: 'min read', share: '🔗 Copy link', sum: 'In short:', toc: 'Contents', sources: 'Sources', faq: 'Frequently asked questions', back: '← All articles', cite: 'Cite this article', citeTpl: `Source: “${a.title}”, ${BRAND}, ${human}, ${url}`, nav: 'Articles', other: 'Français', otherHref: '/fr', home: '/en' };
  const faqList = Array.isArray(a.faq) ? a.faq : [];
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqList.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const artLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.modified || a.date,
    author: { '@type': 'Organization', name: BRAND }, publisher: { '@type': 'Organization', name: BRAND }, inLanguage: a.lang,
    mainEntityOfPage: url, citation: a.sources.map((s) => s.url), copyrightHolder: { '@type': 'Organization', name: BRAND }, copyrightYear: y,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-summary', 'h1', '.article-body h2'] },
  };
  const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="${a.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(a.title)} — ${BRAND}</title>
  <meta name="description" content="${esc(a.desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:site_name" content="${BRAND}">
  <meta property="og:title" content="${esc(a.title)}">
  <meta property="og:description" content="${esc(a.desc)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta name="copyright" content="© ${y} ${BRAND}">
  <link rel="alternate" hreflang="${a.lang}" href="${url}">
  <link rel="stylesheet" href="/assets/css/blog.css">
  <link rel="stylesheet" href="/assets/css/site.css">
  <script type="application/ld+json">${json(artLd)}</script>
${faqList.length ? `  <script type="application/ld+json">${json(faqLd)}</script>\n` : ''}
</head>
<body>

  <nav class="blog-nav">
    <a href="${L.home}" class="blog-logo">${BRAND} <span>/ ${a.lang.toUpperCase()}</span></a>
    <div class="nav-links">
      <a href="${L.home}">${L.nav}</a>
      <a href="${L.otherHref}">${L.other}</a>
    </div>
  </nav>

  <main class="article-container">
    <article>
      <header class="article-header">
        <div class="article-meta">
          <span class="article-tag">${esc(cat)}</span>
          <span class="article-date">${human}</span>
          <span id="read-time">${mins} ${L.read}</span>
        </div>
        <h1>${esc(a.title)}</h1>
        <p class="article-subtitle">${esc(a.subtitle)}</p>
        <div class="article-actions"><button id="share-btn">${L.share}</button></div>
      </header>

      <div class="article-summary"><strong>${esc(a.summaryLabel || L.sum)}</strong> ${esc(a.summary)}</div>

${a.toc ? `      <div id="toc" class="toc-block"><strong>${L.toc}</strong></div>\n\n` : ''}      <div class="article-body">
${a.bodyHtml}

        <h2 id="sources">${L.sources}</h2>
        <ol class="article-sources">
${a.sources.map((s) => `          <li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a> — ${esc(s.publisher)}${s.date ? `, ${esc(s.date)}` : ''}</li>`).join('\n')}
        </ol>

${faqList.length ? `        <h2 id="faq">${esc(a.faqTitle || L.faq)}</h2>\n${faqList.map((f) => `        <h3>${esc(f.q)}</h3>\n        <p>${esc(f.a)}</p>`).join('\n')}\n` : ''}      </div>

      <footer class="article-footer">
        <div class="article-tags">${(a.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <p class="article-cite" style="font:.8rem/1.6 system-ui,sans-serif;color:#666;margin-bottom:1.25rem"><strong>${L.cite}${a.lang === 'en' ? ':' : ' :'}</strong> ${esc(L.citeTpl)}</p>
        <div class="article-nav-links"><a href="${L.home}" class="back-link">${L.back}</a></div>
      </footer>
    </article>
  </main>

  <script src="/assets/js/article.js"></script>
</body>
</html>
`;
}

function main() {
  const file = process.argv[2];
  if (!file) { console.error('Usage : node scripts/new-article.js article.json'); process.exit(1); }
  const a = JSON.parse(fs.readFileSync(file, 'utf8'));
  const words = validate(a);

  const clockPath = path.join(ROOT, 'assets/js/editorial-clock.js');
  const src = fs.readFileSync(clockPath, 'utf8');
  const lines = src.split('\n');
  // "replace": true → réécriture d'un article déjà publié (même slug, date de publication conservée, "modified" = date de la réécriture)
  const slugStr = `slug: "/${a.lang}/${a.slug}.html"`;
  let idx = a.replace
    ? lines.findIndex((l) => l.includes(slugStr))
    : lines.findIndex((l) => l.includes(`date: "${a.date}"`) && l.includes(`lang: "${a.lang}"`) && /slug: null/.test(l));
  // Publication pilotée par l'actualité : pas besoin d'entrée prévue à l'avance, elle est créée à la publication.
  if (idx < 0) {
    if (a.replace) fail([`aucun article publié avec le slug ${a.slug}`]);
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date) || a.date > today) fail([`date invalide ou future : ${a.date} (aujourd'hui : ${today})`]);
    if (src.includes(slugStr) || fs.existsSync(path.join(ROOT, a.lang, `${a.slug}.html`))) fail([`le slug ${a.lang}/${a.slug} existe déjà (utiliser "replace": true pour une mise à jour)`]);
    const same = lines.some((l) => l.includes(`date: "${a.date}"`) && l.includes(`lang: "${a.lang}"`) && !/extra: true/.test(l)); // un article hors série ne bloque pas celui du jour
    if (same && !a.extra) fail([`un article ${a.lang} est déjà publié le ${a.date} (ajouter "extra": true seulement pour une actualité majeure)`]);
    const end = lines.findIndex((l, i) => i > lines.findIndex((x) => x.includes('const SCHEDULE = [')) && /^\s*\];/.test(l));
    if (end < 0) fail(['tableau SCHEDULE introuvable']);
    lines.splice(end, 0, '');
    idx = end;
  }
  if (a.replace) { a.date = (lines[idx].match(/date: "([^"]+)"/) || [])[1] || a.date; }
  const old = lines[idx];
  const tag = (old.match(/tag: "([^"]*)"/) || [])[1] || '';
  const defCat = pillarForDate(a.date);
  const LEGACY = { airbnb: 'hotes', immobilier: 'hotes', durable: 'hotes', ia: 'saas', tech: 'saas', business: 'artisans', social: 'saas' };
  const cat0 = a.cat || (old.match(/cat: "([^"]*)"/) || [])[1] || defCat;
  const cat = LEGACY[cat0] || cat0;
  if (!CATS.some((c) => c.id === cat)) fail([`cat inconnue : ${cat}`]);

  const outPath = path.join(ROOT, a.lang, `${a.slug}.html`);
  fs.writeFileSync(outPath, render(a, words, cat));

  const mins = Math.max(1, Math.round(words / 220));
  lines[idx] = `    { date: ${JSON.stringify(a.date)}, title: ${JSON.stringify(a.title)}, lang: ${JSON.stringify(a.lang)}, slug: ${JSON.stringify(`/${a.lang}/${a.slug}.html`)}, tag: ${JSON.stringify(a.tagLabel || tag || CATS.find((c) => c.id === cat)[a.lang].name)}, cat: ${JSON.stringify(cat)}, min: ${mins}, desc: ${JSON.stringify(a.desc)}${a.extra ? ', extra: true' : ''} },`;
  fs.writeFileSync(clockPath, lines.join('\n'));
  console.log(`✅ ${a.lang}/${a.slug}.html (${words} mots, ${mins} min) — SCHEDULE mis à jour`);
}

main();
