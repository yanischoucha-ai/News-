// Présentation des outils gratuits : icônes, publics, points forts, cartes, page « Outils », bandeau d'accueil.
const ICON = {
  livret: '<path d="M4 5a2 2 0 0 1 2-2h5v17H6a2 2 0 0 0-2 2z"/><path d="M20 5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2z"/><path d="M7 8h1M16 8h1"/>',
  photo: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  hotes: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  artisans: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/><path d="M16 3l5 5M21 3l-5 5"/>',
  tarif: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  strhours: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
  co: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M8 17c1.5-2 2.5-2 3 0s1.5 1 2.5-1"/>',
  lien: '<path d="M7 3h10v18l-5-3-5 3z"/><path d="M12 7v6"/><circle cx="12" cy="15.6" r=".6"/>',
  fees: '<path d="M20 12l-8 8-8-8V4h8z"/><circle cx="8" cy="8" r="1.4"/><path d="M11 14l4-4"/>',
  saas: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
};
const icon = (id, cls = 'tl-ico') => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[id] || ICON.saas}</svg></span>`;

const WHO = { artisans: { fr: 'Artisans', en: 'Contractors' }, hotes: { fr: 'Hôtes', en: 'Hosts' }, saas: { fr: 'SaaS', en: 'SaaS' } };
const META = {
  livret: { who: ['hotes'], fr: ['Livret PDF en français ou en anglais', 'QR code Wi-Fi et affichette à imprimer', 'Texte prêt pour le manuel Airbnb'], en: ['Welcome book PDF in English or French', 'Wi-Fi QR code and printable sign', 'Text ready for the Airbnb house manual'] },
  photo: { who: ['artisans', 'hotes'], fr: ['Avant / après, état des lieux, constat de dégâts', 'Annotation, horodatage, signature au doigt', 'Hors ligne, photos jamais envoyées'], en: ['Before / after, rental inspection, damage report', 'Markup, timestamp, finger signature', 'Works offline, photos never uploaded'] },
  hotes: { who: ['hotes'], fr: ['Net mensuel et cash-flow après le prêt', 'Micro-BIC ou réel : lequel coûte le moins', 'Seuil d’occupation et scénarios « et si »'], en: ['Monthly net and cash flow after the mortgage', 'Estimated tax with depreciation', 'Break-even occupancy and what-if scenarios'] },
  artisans: { who: ['artisans'], fr: ['Chantiers et marge perdus par an', 'Ce que coûte vraiment un appel sans réponse', 'Rentabilité d’un service de réponse'], en: ['Jobs and margin lost per year', 'What one unanswered call really costs', 'Break-even of an answering service'] },
  tarif: { who: ['artisans'], fr: ['Chiffre d’affaires nécessaire', 'Heures vraiment facturables', 'Cotisations de micro-entreprise incluses'], en: ['Revenue you actually need', 'Truly billable hours', 'Self-employment tax included'] },
  strhours: { who: ['hotes'], en: ['IRS 7-day average stay check', '500- and 100-hour tests as you log', 'PDF and spreadsheet for your CPA'] },
  co: { who: ['artisans'], fr: ['Lignes HT, TVA et nouveau montant du marché', 'Le client signe sur votre téléphone', 'Photos et nouveau délai dans le PDF'], en: ['Line items, markup, new contract total', 'Customer signs on your phone', 'Photos and new completion date in the PDF'] },
  lien: { who: ['artisans'], fr: ['Pénalités de retard et indemnité de 40 €', 'Relances et mise en demeure en PDF', 'Toutes vos factures impayées et la prochaine étape'], en: ['Lien deadlines for CA, TX, FL and NY', 'Reminder and final notice letters in PDF', 'Every unpaid job and its next deadline'] },
  fees: { who: ['hotes'], fr: ['Airbnb 15,5 %, Abritel et Booking intégrés', 'Prix et frais de ménage par plateforme', 'Ce que rapporte la réservation directe'], en: ['Airbnb 15.5% and Vrbo 12% built in', 'Price and cleaning fee per channel', 'What a direct booking saves'] },
  saas: { who: ['saas'], fr: ['CAC et délai de récupération', 'LTV et ratio LTV / CAC', 'Avec vos propres chiffres'], en: ['CAC and payback period', 'LTV and LTV / CAC ratio', 'With your own numbers'] },
};
const KIND = { livret: { fr: 'Générateur de PDF', en: 'PDF maker' }, photo: { fr: 'Générateur de PDF', en: 'PDF maker' }, co: { fr: 'Générateur de PDF', en: 'PDF maker' }, strhours: { fr: 'Carnet d’heures', en: 'Hours log' }, lien: { fr: 'Suivi des impayés', en: 'Deadlines + letters' }, _: { fr: 'Calculateur', en: 'Calculator' } };
const kind = (t, lang) => (KIND[t.id] || KIND._)[lang];
const go = (t, lang) => t[lang].go || (lang === 'fr' ? 'Ouvrir le calculateur →' : 'Open the calculator →');
const whoTags = (t, lang) => (META[t.id] ? META[t.id].who : []).map((w) => `<span class="tl-who">${WHO[w][lang]}</span>`).join('');
const pts = (t, lang) => (META[t.id] ? `<ul class="tl-pts">${META[t.id][lang].map((p) => `<li>${p}</li>`).join('')}</ul>` : '');
const tag = (t, lang) => `<span class="tl-tag">${icon(t.id, 'tl-ico')}<span><b>${kind(t, lang)}</b><i>${whoTags(t, lang)}</i></span></span>`;

// Carte d'outil (page Outils, rubriques) : icône, type, public, titre, description, bouton.
function row(EX, t, lang, esc) {
  const who = META[t.id] ? META[t.id].who.join(' ') : '';
  return `<li class="tl-card" data-who="${who}"><a href="${EX.toolPath(t, lang)}">${t.fresh ? `<span class="tl-kicker">${lang === 'fr' ? 'Nouveau' : 'New'}</span>` : ''}${tag(t, lang)}<strong class="tl-name">${esc(t[lang].title)}</strong><span class="tl-desc">${esc(t[lang].desc)}</span><span class="tl-go">${go(t, lang).replace(' →', '')}</span></a></li>`;
}
const card = (EX, t, lang, esc) => row(EX, t, lang, esc);
const doc = (lang, eager) => `<figure class="tl-sample"><img src="/assets/img/tools/rapport-photo-exemple-${lang}.jpg" srcset="/assets/img/tools/rapport-photo-exemple-${lang}-sm.jpg 400w, /assets/img/tools/rapport-photo-exemple-${lang}.jpg 640w" sizes="(max-width: 760px) 70vw, 320px" width="640" height="${lang === 'fr' ? 905 : 828}" alt="${lang === 'fr' ? 'Page d’un rapport photo PDF créé avec l’outil : deux photos datées et légendées, un défaut entouré en rouge' : 'Page of a photo report PDF made with the tool: two dated, captioned photos with a defect circled in red'}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"><figcaption>${lang === 'fr' ? 'Photos : Unsplash' : 'Photos: Unsplash'}</figcaption></figure>`;
function feature(EX, t, lang, esc, eager) {
  const fr = lang === 'fr';
  return `<div class="tl-une" data-who="${META[t.id].who.join(' ')}"><div class="tl-une-txt"><span class="tl-kicker">${fr ? 'Nouveau' : 'New'}</span>${tag(t, lang)}<a class="tl-name" href="${EX.toolPath(t, lang)}">${esc(t[lang].title)}</a><span class="tl-desc">${esc(t[lang].desc)}</span>${pts(t, lang)}<a class="tl-btn" href="${EX.toolPath(t, lang)}">${go(t, lang).replace(' →', '')}</a></div><a class="tl-une-img" href="${EX.toolPath(t, lang)}" tabindex="-1" aria-hidden="true">${doc(lang, eager)}</a></div>`;
}

const BADGES = { fr: ['Gratuit', 'Sans inscription', 'Rien n’est envoyé', 'Téléphone et ordinateur'], en: ['Free', 'No signup', 'Nothing is uploaded', 'Phone and computer'] };
const IDX_FAQ = {
  fr: [
    ['Ces outils sont-ils vraiment gratuits ?', 'Oui, sans inscription, sans limite et sans version payante cachée. Ils sont édités par la même société que ce média, qui développe aussi des logiciels pour hôtes et artisans : c’est indiqué sur chaque page concernée.'],
    ['Mes chiffres ou mes photos sont-ils envoyés quelque part ?', 'Non. Les calculs et la création des PDF se font dans votre navigateur. Rien de ce que vous saisissez n’est envoyé sur nos serveurs.'],
    ['D’où viennent les taux utilisés ?', 'Des sources officielles citées sur chaque outil (Service-Public, URSSAF, IRS, SSA…), avec leur date de vérification. Les autres valeurs affichées sont des exemples à remplacer par les vôtres.'],
    ['Puis-je partager un résultat ?', 'Oui : chaque calculateur propose un lien qui reprend vos chiffres, et un bouton pour imprimer ou enregistrer en PDF. Le rapport photo se télécharge ou se partage directement depuis le téléphone.'],
  ],
  en: [
    ['Are these tools really free?', 'Yes, with no signup, no limits and no hidden paid tier. They are published by the company behind this site, which also builds software for hosts and contractors; each relevant page says so.'],
    ['Are my numbers or photos sent anywhere?', 'No. Calculations and PDF creation run in your browser. Nothing you enter is sent to our servers.'],
    ['Where do the rates come from?', 'From official sources cited on each tool (IRS, SSA, Service-Public…), with the date they were checked. Other values shown are examples to replace with yours.'],
    ['Can I share a result?', 'Yes: each calculator gives you a link that keeps your numbers, plus a button to print or save as PDF. The photo report downloads or shares straight from your phone.'],
  ],
};

function indexBody(EX, lang, esc) {
  const fr = lang === 'fr';
  const [first, ...rest] = EX.toolsFor(lang);
  const docs = rest.filter((t) => t.custom), calcs = rest.filter((t) => !t.custom);
  const chips = [['all', fr ? 'Tous' : 'All'], ['artisans', WHO.artisans[lang]], ['hotes', WHO.hotes[lang]], ['saas', 'SaaS']];
  return `<main class="tl-page">
<header class="tl-hero"><span class="tl-eyebrow">${fr ? 'La boîte à outils de la rédaction' : 'The newsroom toolbox'}</span>
<h1>${fr ? 'Outils gratuits pour hôtes, artisans et éditeurs de SaaS' : 'Free tools for hosts, contractors and SaaS founders'}</h1>
<p class="tl-lead">${fr ? 'Pour décider avec vos propres chiffres et produire des documents propres, en quelques minutes.' : 'To decide with your own numbers and produce clean documents, in minutes.'}</p>
<ul class="tl-promise">${BADGES[lang].map((b) => `<li>${b}</li>`).join('')}</ul></header>
<div class="tl-filter" role="group" aria-label="${fr ? 'Filtrer par public' : 'Filter by audience'}"><span>${fr ? 'Pour' : 'For'}</span>${chips.map(([k, l], i) => `<button type="button" data-f="${k}"${i ? ' aria-pressed="false"' : ' aria-pressed="true"'}>${l}</button>`).join('')}</div>
${feature(EX, first, lang, esc, true)}
${docs.length ? `<h2 class="tl-h2">${fr ? 'Documents et suivis' : 'Documents and records'}</h2>
<ul class="tl-cards">${docs.map((t) => row(EX, t, lang, esc)).join('')}</ul>` : ''}
<h2 class="tl-h2">${fr ? 'Calculateurs : décidez avec vos chiffres' : 'Calculators: decide with your numbers'}</h2>
<ul class="tl-cards">${calcs.map((t) => row(EX, t, lang, esc)).join('')}</ul>
<section class="tl-faq"><h2>${fr ? 'Questions fréquentes' : 'Frequently asked questions'}</h2>${IDX_FAQ[lang].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
<script>(function(){var b=document.querySelectorAll('.tl-filter button'),c=document.querySelectorAll('.tl-page [data-who]');b.forEach(function(x){x.addEventListener('click',function(){var f=x.getAttribute('data-f');b.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false');});c.forEach(function(e){e.hidden=f!=='all'&&(' '+e.getAttribute('data-who')+' ').indexOf(' '+f+' ')<0;});});});})();</script>
</main>`;
}
function indexLd(EX, lang, DOMAIN, title) {
  return [
    { '@context': 'https://schema.org', '@type': 'ItemList', name: title, itemListElement: EX.toolsFor(lang).map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: DOMAIN + EX.toolPath(t, lang), name: t[lang].title })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: IDX_FAQ[lang].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
}
function homeSection(EX, lang, esc) {
  const fr = lang === 'fr'; const [first, ...rest] = EX.toolsFor(lang); const home = fr ? '/fr/outils' : '/en/tools';
  return `<section class="tl-home" id="outils"><div class="j-wrap">
<h2 class="j-side-h"><span>${fr ? 'Outils gratuits, sans inscription' : 'Free tools, no signup'}</span><a href="${home}">${fr ? 'Tous les outils →' : 'All tools →'}</a></h2>
${feature(EX, first, lang, esc)}
<ul class="tl-cards tl-mini">${rest.map((t) => `<li class="tl-card"><a href="${EX.toolPath(t, lang)}">${tag(t, lang)}<strong class="tl-name">${esc(t[lang].title)}</strong><span class="tl-go">${go(t, lang).replace(' →', '')}</span></a></li>`).join('')}</ul>
</div></section>`;
}

// Champ numérique avec l'unité affichée dans la case (€, %, ans…), lue dans la parenthèse finale du libellé.
const UNITS = /^(€|\$|%|€\/mois|€\/an|\$\/month|\$\/year|nuits|nights|années|ans|years|mois|months|heures|hours|h|jours|days)$/;
function unitOf(label) {
  const m = /\(([^()]*)\)\s*$/.exec(label); if (!m) return '';
  const u = m[1].trim(); if (UNITS.test(u)) return u;
  const first = u.split(/[ ,]/)[0]; return /^(€|\$|%)$/.test(first) ? first : '';
}
function numField(pre, name, label, val, step = 'any', hint = '') {
  const u = unitOf(label);
  const inp = `<input id="${pre}-${name}" name="${name}" type="number" inputmode="decimal" step="${step}" min="0" value="${val}">`;
  return `<div class="s-field"><label for="${pre}-${name}">${label}</label>${u ? `<span class="tk-in">${inp}<span class="tk-u" aria-hidden="true">${u}</span></span>` : inp}${hint ? `<small>${hint}</small>` : ''}</div>`;
}
// En-tête commun des pages d'outil : type d'outil, titre, promesse.
function toolHead(id, lang, h1, intro, badges) {
  const fr = lang === 'fr'; const k = (KIND[id] || KIND._)[lang];
  return `<p class="tk-kick">${icon(id, 'tl-ico')}<span>${fr ? 'Outil gratuit' : 'Free tool'} · ${k}</span></p>
<h1>${h1}</h1>
<p class="s-intro">${intro}</p>
<ul class="tl-promise">${(badges || BADGES[lang]).map((b) => `<li>${b}</li>`).join('')}</ul>`;
}

module.exports = { numField, toolHead, icon, card, feature, indexBody, indexLd, homeSection, META, WHO };
