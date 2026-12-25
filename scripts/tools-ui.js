// Présentation des outils gratuits : icônes, publics, points forts, cartes, page « Outils », bandeau d'accueil.
const ICON = {
  social: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-3.8M8.2 13l7.6 3.8"/>',
  contenu: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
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
  sejour: '<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 0 0-4V4H4z" transform="translate(0 2)"/><path d="M10 9h4M10 13h4"/>',
  nuits: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/><path d="M14.5 13.2a2.6 2.6 0 1 0 1.8 3.6 2.1 2.1 0 0 1-1.8-3.6z"/>',
  tva: '<circle cx="12" cy="12" r="8.5"/><path d="M9 15l6-6"/><circle cx="9.3" cy="9.3" r="1.1"/><circle cx="14.7" cy="14.7" r="1.1"/>',
  marge: '<path d="M4 19l5-6 4 3 7-9"/><path d="M15 7h5v5"/>',
  concierge: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14" r="2.5"/><path d="M12 16.5V20"/>',
};
const FT = require('./file-tools');
FT.IDS.forEach((id) => { ICON[id] = FT.D[id].icon; });
ICON.fichiers = '<path d="M12 4v10M8 10l4 4 4-4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>';
const icon = (id, cls = 'tl-ico') => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[id] || ICON.saas}</svg></span>`;

const WHO = { fichiers: { fr: 'Fichiers', en: 'Files' }, artisans: { fr: 'Artisans', en: 'Contractors' }, hotes: { fr: 'Hôtes', en: 'Hosts' }, saas: { fr: 'SaaS', en: 'SaaS' } };
const META = {
  social: { who: ['saas'], fr: ['Coût réel de vos posts par mois', 'Clients payants et coût par client', 'Seuil de visites par post pour être rentable'], en: ['What your posts really cost a month', 'Paying customers and cost per customer', 'Visits per post needed to pay back'] },
  contenu: { who: ['saas'], fr: ['MRR apporté par vos articles', 'Mois où le contenu se rembourse', 'Churn et délai de référencement inclus'], en: ['MRR your articles bring', 'Month content pays back', 'Churn and ranking delay included'] },
  livret: { who: ['hotes'], fr: ['Livret PDF en français ou en anglais', 'QR code Wi-Fi et affichette à imprimer', 'Texte prêt pour le manuel Airbnb'], en: ['Welcome book PDF in English or French', 'Wi-Fi QR code and printable sign', 'Text ready for the Airbnb house manual'] },
  photo: { who: ['artisans', 'hotes'], fr: ['Avant / après, état des lieux, constat de dégâts', 'Annotation, horodatage, signature au doigt', 'Hors ligne, photos jamais envoyées'], en: ['Before / after, rental inspection, damage report', 'Markup, timestamp, finger signature', 'Works offline, photos never uploaded'] },
  hotes: { who: ['hotes'], fr: ['Net mensuel et cash-flow après le prêt', 'Micro-BIC ou réel : lequel coûte le moins', 'Seuil d’occupation et scénarios « et si »'], en: ['Monthly net and cash flow after the mortgage', 'Estimated tax with depreciation', 'Break-even occupancy and what-if scenarios'] },
  artisans: { who: ['artisans'], fr: ['Chantiers et marge perdus par an', 'Ce que coûte vraiment un appel sans réponse', 'Rentabilité d’un service de réponse'], en: ['Jobs and margin lost per year', 'What one unanswered call really costs', 'Break-even of an answering service'] },
  tarif: { who: ['artisans'], fr: ['Chiffre d’affaires nécessaire', 'Heures vraiment facturables', 'Cotisations de micro-entreprise incluses'], en: ['Revenue you actually need', 'Truly billable hours', 'Self-employment tax included'] },
  strhours: { who: ['hotes'], en: ['IRS 7-day average stay check', '500- and 100-hour tests as you log', 'PDF and spreadsheet for your CPA'] },
  co: { who: ['artisans'], fr: ['Lignes HT, TVA et nouveau montant du marché', 'Le client signe sur votre téléphone', 'Photos et nouveau délai dans le PDF'], en: ['Line items, markup, new contract total', 'Customer signs on your phone', 'Photos and new completion date in the PDF'] },
  lien: { who: ['artisans'], fr: ['Pénalités de retard et indemnité de 40 €', 'Relances et mise en demeure en PDF', 'Toutes vos factures impayées et la prochaine étape'], en: ['Lien deadlines in 18 states', 'Reminder and final notice letters in PDF', 'Every unpaid job and its next deadline'] },
  fees: { who: ['hotes'], fr: ['Airbnb 15,5 %, Abritel et Booking intégrés', 'Prix et frais de ménage par plateforme', 'Ce que rapporte la réservation directe'], en: ['Airbnb 15.5% and Vrbo 12% built in', 'Price and cleaning fee per channel', 'What a direct booking saves'] },
  sejour: { who: ['hotes'], fr: ['Barème 2026-2027 et taxes additionnelles', 'Meublé non classé : pourcentage et plafond', 'Paris préréglé, mineurs exonérés'] },
  nuits: { who: ['hotes'], fr: ['Limite de 120 ou 90 jours', 'Airbnb, Booking, Abritel et direct additionnés', 'Alerte avant la limite, export pour la mairie'], en: ['14 tax-free rental days countdown', 'Airbnb, Vrbo, direct and business use added up', 'Personal-use check and CSV export'] },
  tva: { who: ['artisans'], fr: ['Taux 5,5 %, 10 % ou 20 % en 3 questions', 'Calcul HT, TVA et TTC', 'Mention à faire certifier sur le devis'] },
  concierge: { who: ['hotes'], fr: ['Commission et net restant par an', 'Occupation que la conciergerie doit atteindre', 'Prix de l’heure que vous libérez'], en: ['Fee and what you keep per year', 'Occupancy the manager must reach', 'Price of each hour you free up'] },
  marge: { who: ['artisans'], fr: ['Taux de marge, taux de marque, coefficient', 'Prix pour garder la marge visée', 'Tableau des coefficients'], en: ['Markup, margin and multiplier', 'Price for a target margin', 'Markup-to-margin table'] },
  saas: { who: ['saas'], fr: ['CAC et délai de récupération', 'LTV et ratio LTV / CAC', 'Avec vos propres chiffres'], en: ['CAC and payback period', 'LTV and LTV / CAC ratio', 'With your own numbers'] },
};
const KIND = { nuits: { fr: 'Compteur', en: 'Day counter' }, tva: { fr: 'Assistant TVA', en: 'VAT helper' }, livret: { fr: 'Générateur de PDF', en: 'PDF maker' }, photo: { fr: 'Générateur de PDF', en: 'PDF maker' }, co: { fr: 'Générateur de PDF', en: 'PDF maker' }, strhours: { fr: 'Carnet d’heures', en: 'Hours log' }, lien: { fr: 'Suivi des impayés', en: 'Deadlines + letters' }, _: { fr: 'Calculateur', en: 'Calculator' } };
FT.IDS.forEach((id) => { const d = FT.D[id]; META[id] = { who: ['fichiers'], fr: d.fr.pts, en: d.en.pts }; KIND[id] = { fr: d.fr.kind, en: d.en.kind }; });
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
    ['Pourquoi les outils ne sont-ils pas les mêmes en France et aux États-Unis ?', 'Parce que les règles diffèrent : la taxe de séjour, la limite des 120 nuits ou la TVA des travaux n’existent qu’en France, les délais de privilège (mechanics lien) ou la règle des 14 jours de l’IRS qu’aux États-Unis. Chaque édition suit la loi, la monnaie et les sources officielles de son pays.'],
    ['Ces outils sont-ils vraiment gratuits ?', 'Oui, sans inscription, sans limite et sans version payante cachée. Ils sont édités par la même société que ce média, qui développe aussi des logiciels pour hôtes et artisans : c’est indiqué sur chaque page concernée.'],
    ['Mes chiffres ou mes photos sont-ils envoyés quelque part ?', 'Non. Les calculs et la création des PDF se font dans votre navigateur. Rien de ce que vous saisissez n’est envoyé sur nos serveurs.'],
    ['D’où viennent les taux utilisés ?', 'Des sources officielles citées sur chaque outil (Service-Public, URSSAF, IRS, SSA…), avec leur date de vérification. Les autres valeurs affichées sont des exemples à remplacer par les vôtres.'],
    ['Puis-je partager un résultat ?', 'Oui : chaque calculateur propose un lien qui reprend vos chiffres, et un bouton pour imprimer ou enregistrer en PDF. Le rapport photo se télécharge ou se partage directement depuis le téléphone.'],
  ],
  en: [
    ['Why are the tools different in the US and France?', 'Because the rules are different: mechanics lien deadlines and the IRS 14-day rule exist only in the US, while the French tourist tax, the 120-night limit and French renovation VAT exist only in France. Each edition follows its own country’s law, currency and official sources.'],
    ['Are these tools really free?', 'Yes, with no signup, no limits and no hidden paid tier. They are published by the company behind this site, which also builds software for hosts and contractors; each relevant page says so.'],
    ['Are my numbers or photos sent anywhere?', 'No. Calculations and PDF creation run in your browser. Nothing you enter is sent to our servers.'],
    ['Where do the rates come from?', 'From official sources cited on each tool (IRS, SSA, Service-Public…), with the date they were checked. Other values shown are examples to replace with yours.'],
    ['Can I share a result?', 'Yes: each calculator gives you a link that keeps your numbers, plus a button to print or save as PDF. The photo report downloads or shares straight from your phone.'],
  ],
};

const AUD = {
  fichiers: { fr: ['Vidéo, image et PDF', 'Compresser, convertir, assembler : le fichier reste sur votre appareil.'], en: ['Video, image and PDF', 'Compress, convert, combine: the file stays on your device.'] },
  hotes: { fr: ['Hôtes et conciergeries', 'Taxe de séjour, limite des 120 nuits, prix Airbnb et Booking, commission de conciergerie, livret d’accueil, rentabilité.'], en: ['Hosts and co-hosts', 'Welcome book, Airbnb and Vrbo fees, property manager fees, the 14-day rule, material participation, profit.'] },
  artisans: { fr: ['Artisans et entreprises de services', 'Factures impayées, avenants, taux de TVA, marge, tarif horaire, rapport photo.'], en: ['Contractors and service businesses', 'Lien deadlines, change orders, markup vs margin, hourly rate, photo reports.'] },
  saas: { fr: ['Éditeurs de SaaS', 'Coût d’acquisition, rentabilité des réseaux sociaux et du contenu, avec vos chiffres.'], en: ['SaaS founders', 'Acquisition cost, social media and content ROI, with your own numbers.'] },
};
// Nom court et phrase d'accroche des cartes (le titre complet reste sur la page de l'outil et dans les données structurées).
const SHORT = {
  photo: { fr: ['Rapport photo PDF', 'Vos photos de chantier ou d’état des lieux en PDF daté, annoté et signé.'], en: ['Photo report PDF', 'Turn job site or inspection photos into a dated, marked-up, signed PDF.'] },
  co: { fr: ['Avenant de travaux', 'Travaux en plus ou en moins, nouveau total TTC, signature du client sur votre téléphone.'], en: ['Change order form', 'Extra work, new contract total, customer signs on your phone.'] },
  lien: { fr: ['Facture impayée', 'Pénalités de retard, indemnité de 40 €, relances et mise en demeure en PDF.'], en: ['Get paid: lien deadlines', 'Mechanics lien deadlines in 18 states, plus payment letters in PDF.'] },
  fees: { fr: ['Prix Airbnb, Abritel, Booking', 'Le prix par nuit à afficher sur chaque plateforme pour garder le même versement.'], en: ['Airbnb & Vrbo fee calculator', 'The nightly price to list on each platform to keep the same payout.'] },
  livret: { fr: ['Livret d’accueil Airbnb', 'Livret PDF avec QR code Wi-Fi et affichette, en français ou en anglais.'], en: ['Airbnb welcome book', 'PDF welcome book with a Wi-Fi QR code and a printable sign.'] },
  hotes: { fr: ['Rentabilité location courte durée', 'Du prix à la nuit au net par mois, au cash-flow et au rendement.'], en: ['Short-term rental profit', 'From nightly rate to monthly income, cash flow and net yield.'] },
  strhours: { en: ['STR hours log', 'Track hours for the IRS 7-day rule and the 500/100-hour tests, PDF for your CPA.'] },
  artisans: { fr: ['Coût d’un appel manqué', 'Ce que vos appels sans réponse vous coûtent en chantiers et en marge par an.'], en: ['Missed call cost', 'What unanswered calls cost you in jobs and margin every year.'] },
  tarif: { fr: ['Tarif horaire artisan', 'Le tarif minimum de l’heure pour garder le revenu que vous visez.'], en: ['Contractor hourly rate', 'The minimum hourly rate to keep the pay you want.'] },
  social: { fr: ['ROI des réseaux sociaux (SaaS)', 'Ce que coûtent vos posts, les clients qu’ils amènent et le coût par client.'], en: ['SaaS social media ROI', 'What your posts cost, the customers they bring and the cost per customer.'] },
  contenu: { fr: ['ROI du contenu SEO (SaaS)', 'Le MRR apporté par vos articles et le mois où ils sont rentabilisés.'], en: ['SaaS content ROI', 'The MRR your articles bring and the month they pay back.'] },
  sejour: { fr: ['Taxe de séjour 2026-2027', 'Combien facturer à vos voyageurs : non classé, étoiles, taxes additionnelles, Paris préréglé.'] },
  nuits: { fr: ['Compteur 120 / 90 nuits', 'Toutes vos plateformes additionnées pour ne pas dépasser la limite de votre résidence principale.'], en: ['Augusta rule 14-day tracker', 'Count rental days across every channel to keep the rent tax-free.'] },
  tva: { fr: ['Taux de TVA des travaux', '5,5 %, 10 % ou 20 % en trois questions, le TTC et la mention du devis.'] },
  concierge: { fr: ['Commission de conciergerie', 'Ce qu’une conciergerie Airbnb vous coûte et l’occupation qu’elle doit atteindre.'], en: ['Property manager fee', 'What a manager costs you and the occupancy it must reach.'] },
  marge: { fr: ['Taux de marge et de marque', 'Coefficient, taux de marge, taux de marque et prix pour garder votre marge.'], en: ['Markup vs margin', 'Markup, margin and the price to charge to keep your target margin.'] },
  saas: { fr: ['CAC et délai de récupération', 'Coût d’acquisition, délai de récupération et ratio LTV/CAC d’un SaaS.'], en: ['CAC payback', 'Acquisition cost, payback period and LTV/CAC for a SaaS.'] },
};
Object.assign(SHORT, FT.pick('short'));
const il = (t, lang) => `/assets/img/tools/il-${t.id}-${lang}.svg`;
const ilv = (t, lang, grp, m) => `/assets/img/tools/il-${t.id}-${lang}${t.id === 'photo' && grp === 'hotes' ? '-hotes' : ''}${m}.svg`;
const FLAG = {
  fr: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#1f4aa8"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#d6312b"/></svg>',
  en: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><path d="M0 1.5h30M0 7.2h30M0 12.9h30M0 18.6h30" stroke="#c8312b" stroke-width="2.9"/><rect width="13" height="10.5" fill="#26407a"/></svg>',
};
function country(EX, lang) {
  const fr = lang === 'fr';
  const opt = (l) => { const on = l === lang; const n = EX.toolsFor(l).length;
    return `<a href="${l === 'fr' ? '/fr/outils' : '/en/tools'}"${on ? ' aria-current="page"' : ` hreflang="${l}"`} lang="${l}">${FLAG[l]}<span><b>${l === 'fr' ? 'France' : 'United States'}</b><small>${l === 'fr' ? `En français · €, TVA, URSSAF · ${n} outils` : `In English · $, IRS, state law · ${n} tools`}</small></span>${on ? `<i>${fr ? 'Vous y êtes' : 'You are here'}</i>` : ''}</a>`; };
  return `<div class="tx-country" role="navigation" aria-label="${fr ? 'Pays' : 'Country'}"><p>${fr ? 'Votre pays : les outils suivent ses règles et sa monnaie' : 'Your country: each tool follows its rules and currency'}</p><div>${opt('fr')}${opt('en')}</div></div>`;
}
function appCard(EX, t, lang, esc, eager, dup, grp) {
  const fr = lang === 'fr'; const [name, line] = (SHORT[t.id] || {})[lang] || [t[lang].title, t[lang].desc];
  return `<li class="tx-card${dup ? ' tx-dup' : ''}"><a href="${EX.toolPath(t, lang)}" title="${esc(t[lang].title)}"><span class="tx-shot">${t.fresh ? `<span class="tx-new">${fr ? 'Nouveau' : 'New'}</span>` : ''}<picture><source media="(max-width:43.99rem)" srcset="${ilv(t, lang, grp, '-m')}" width="436" height="396"><img src="${ilv(t, lang, grp, '')}" width="720" height="450" alt="${fr ? 'Illustration avec un exemple de résultat : ' : 'Illustration with an example result: '}${esc(t[lang].title)}"${eager ? '' : ' loading="lazy"'} decoding="async"></picture></span><span class="tx-body"><span class="tx-meta">${icon(t.id, 'tx-ico')}${kind(t, lang)}</span><strong class="tx-name">${esc(name)}</strong><span class="tx-desc">${esc(line)}</span><span class="tx-go">${go(t, lang).replace(' →', '')}</span></span></a></li>`;
}
function indexBody(EX, lang, esc) {
  const fr = lang === 'fr'; const all = EX.toolsFor(lang);
  // Ordre par utilité pour chaque pays : d'abord les besoins fréquents et urgents (obligations, argent dû), ensuite les calculs ponctuels.
  const ORDER = {
    fr: { fichiers: FT.IDS, hotes: ['sejour', 'nuits', 'fees', 'concierge', 'livret', 'hotes', 'photo'], artisans: ['lien', 'co', 'tva', 'marge', 'tarif', 'photo', 'artisans'], saas: ['social', 'contenu', 'saas'] },
    en: { fichiers: FT.IDS, hotes: ['livret', 'fees', 'concierge', 'nuits', 'strhours', 'hotes', 'photo'], artisans: ['lien', 'co', 'marge', 'tarif', 'photo', 'artisans'], saas: ['social', 'contenu', 'saas'] },
  };
  const rank = (a, id) => { const i = ORDER[lang][a].indexOf(id); return i < 0 ? 99 : i; };
  const by = (a) => all.filter((t) => (META[t.id] ? META[t.id].who : []).includes(a)).sort((x, y) => rank(a, x.id) - rank(a, y.id));
  const groups = ['fichiers', 'hotes', 'artisans', 'saas'].map((a) => [a, by(a)]).filter((g) => g[1].length);
  const seen = new Set(); let first = true;
  return `<main class="tl-page tx-page" data-f="all">
<header class="tx-hero">
${country(EX, lang)}
<h1>${fr ? 'Outils gratuits pour vos fichiers et votre activité' : 'Free tools for your files and your business'}</h1>
<p class="tx-lead">${fr ? 'Un fichier à alléger, un calcul avec vos chiffres ou un document PDF prêt à envoyer : ouvrez l’outil, c’est immédiat.' : 'Shrink a file, run a calculation with your numbers or make a PDF ready to send: open the tool and go.'}</p>
<ul class="tl-promise">${BADGES[lang].map((b) => `<li>${b}</li>`).join('')}</ul>
</header>
${FT.hub(EX, lang)}
<div class="tx-pick"><p>${fr ? 'Vous êtes :' : 'You are:'}</p>${groups.map(([a, l]) => `<button type="button" data-f="${a}" class="tx-g-${a}">${icon(a === 'artisans' ? 'tarif' : a, 'tx-ico')}<span><b>${AUD[a][lang][0]}</b><small>${l.length} ${fr ? 'outils' : 'tools'}</small></span></button>`).join('')}<button type="button" data-f="all" class="tx-pick-all">${fr ? `Voir les ${all.length} outils` : `See all ${all.length} tools`}</button></div>
<nav class="tx-tabs" aria-label="${fr ? 'Choisir votre métier' : 'Choose your trade'}"><span>${fr ? 'Afficher' : 'Show'}</span>
<button type="button" data-f="all" aria-pressed="true">${fr ? 'Tous' : 'All'} <b>${all.length}</b></button>
${groups.map(([a, l]) => `<button type="button" data-f="${a}" aria-pressed="false">${icon(a === 'artisans' ? 'tarif' : a, 'tx-ico')}${WHO[a][lang]} <b>${l.length}</b></button>`).join('')}
</nav>
${groups.map(([a, l]) => `<section class="tx-group tx-g-${a}" data-g="${a}" id="${fr ? 'pour-' : 'for-'}${a}">
<h2>${AUD[a][lang][0]}</h2><p class="tx-sub">${AUD[a][lang][1]}</p>
<ul class="tx-grid">${l.map((t) => { const dup = seen.has(t.id); seen.add(t.id); const c = appCard(EX, t, lang, esc, first, dup, a); first = false; return c; }).join('')}</ul></section>`).join('\n')}
<p class="tx-more"><button type="button" data-f="all">${fr ? `Voir tous les outils (${all.length})` : `See all tools (${all.length})`}</button></p>
${words(EX, lang, esc)}
<section class="tl-faq tx-faq"><h2>${fr ? 'Questions fréquentes' : 'Frequently asked questions'}</h2>${IDX_FAQ[lang].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
<script>(function(){var K='mb-tools-aud',m=document.querySelector('.tx-page'),t=document.querySelectorAll('.tx-tabs button'),g=document.querySelectorAll('.tx-group');function set(f,save){m.setAttribute('data-f',f);t.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-f')===f?'true':'false');});g.forEach(function(e){e.hidden=f==='pick'||(f!=='all'&&e.getAttribute('data-g')!==f);});if(save)try{localStorage.setItem(K,f);}catch(e){}}
m.addEventListener('click',function(e){var x=e.target.closest('button[data-f]');if(!x)return;var f=x.getAttribute('data-f');set(f,true);if(!x.closest('.tx-tabs'))m.querySelector('.tx-tabs').scrollIntoView({block:'start'});});
var q=new URLSearchParams(location.search).get('${fr ? 'pour' : 'for'}'),s=null;try{s=localStorage.getItem(K);}catch(e){}var f=q||s;if(['all','fichiers','hotes','artisans','saas'].indexOf(f)!==-1)set(f,false);else set('all',false);})();</script>
</main>`;
}
// A short human-first route to the most common jobs. Keep other synonyms in internal search,
// not as hundreds of duplicate anchors on the public landing page.
function words(EX, lang, esc) {
  const fr = lang === 'fr';
  const picks = fr ? [
    ['vidcomp', 'Alléger une vidéo pour l’envoyer'],
    ['pdfmerge', 'Réunir plusieurs documents en un PDF'],
    ['sejour', 'Calculer la taxe de séjour'],
    ['nuits', 'Compter mes nuits Airbnb (90 ou 120 jours)'],
    ['fees', 'Trouver le bon prix après les frais Airbnb'],
    ['lien', 'Relancer une facture impayée'],
    ['photo', 'Créer un rapport photo en PDF'],
    ['tarif', 'Calculer mon tarif horaire'],
    ['marge', 'Fixer un prix qui garde ma marge'],
    ['contenu', 'Mesurer la rentabilité de mes articles SEO'],
  ] : [
    ['vidcomp', 'Shrink a video to send it'],
    ['pdfmerge', 'Combine documents into one PDF'],
    ['concierge', 'Calculate Airbnb property management fees'],
    ['livret', 'Create a free Airbnb welcome book'],
    ['hotes', 'Estimate net vacation rental profit'],
    ['lien', 'Check my mechanics lien deadline'],
    ['photo', 'Turn jobsite photos into a PDF'],
    ['tarif', 'Calculate my hourly contractor rate'],
    ['marge', 'Find the right markup and margin'],
    ['contenu', 'Calculate content marketing payback'],
  ];
  const available=EX.toolsFor(lang), rows=picks.map(([id,label])=>{
    const t=available.find(x=>x.id===id);
    return t ? '<li><a href="'+EX.toolPath(t,lang)+'">'+esc(label)+'</a></li>' : '';
  }).filter(Boolean);
  return '<section class="tx-words" id="'+(fr ? 'acces-rapide' : 'quick-access')+'"><h2>'+(fr ? 'Accès rapide selon votre besoin' : 'Quick access by task')+'</h2><p class="tx-sub">'+(fr ? 'Choisissez ce que vous voulez faire, pas un nom de logiciel.' : 'Pick the job you need done, not a software category.')+'</p><ul>'+rows.join('')+'</ul></section>';
}
function indexLd(EX, lang, DOMAIN, title) {
  return [
    { '@context': 'https://schema.org', '@type': 'ItemList', name: title, itemListElement: EX.toolsFor(lang).map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: DOMAIN + EX.toolPath(t, lang), name: t[lang].title })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: IDX_FAQ[lang].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
}
function homeSection(EX, lang, esc) {
  const fr = lang === 'fr'; const allT = EX.toolsFor(lang); const first = allT[0]; const rest = [...['vidcomp', 'imgcomp', 'pdfcomp', 'pdfmerge'].map((id) => allT.find((t) => t.id === id)), ...allT.slice(1).filter((t) => t.cat !== 'fichiers')]; const home = fr ? '/fr/outils' : '/en/tools';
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
  const img = require('fs').existsSync(require('path').join(__dirname, '..', 'assets/img/tools', `il-${id}-${lang}.svg`));
  return `<header class="tk-head${img ? ' has-pv' : ''}"><p class="tk-kick">${icon(id, 'tl-ico')}<span>${fr ? 'Outil gratuit' : 'Free tool'} · ${k}</span></p>
<h1>${h1}</h1>
<div class="tk-head-row"><div class="tk-head-txt"><p class="s-intro">${intro}</p>
<ul class="tl-promise">${(badges || BADGES[lang]).map((b) => `<li>${b}</li>`).join('')}</ul></div>${img ? `<figure class="tk-head-pv"><img src="/assets/img/tools/il-${id}-${lang}.svg" width="720" height="450" alt="${fr ? 'Exemple de résultat de l’outil' : 'Example of what the tool produces'}" fetchpriority="high" decoding="async"><figcaption>${fr ? 'Exemple avec des chiffres fictifs' : 'Example with sample numbers'}</figcaption></figure>` : ''}</div></header>`;
}

module.exports = { numField, toolHead, icon, card, feature, indexBody, indexLd, homeSection, META, WHO, SHORT };
