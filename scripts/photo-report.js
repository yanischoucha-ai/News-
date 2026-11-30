// Outil « Rapport photo PDF » : HTML rendu au build (FR / EN).
// Tout le traitement se fait dans le navigateur (assets/js/photo-report.js) : aucune photo n'est envoyée.
const T = {
  fr: {
    h1: 'Rapport photo PDF gratuit : chantier, état des lieux, avant / après',
    intro: 'Glissez vos photos, ajoutez une légende, téléchargez un rapport PDF propre et daté. <strong>Vos photos ne quittent jamais votre appareil</strong> : tout se fait dans votre navigateur, sans compte et sans envoi sur un serveur.',
    kind: 'Type de rapport', kinds: [['chantier', 'Rapport de chantier (avant / pendant / après)'], ['location', 'État des lieux photo d’un logement loué'], ['autre', 'Autre rapport photo']],
    s1: '1. Vos informations', s2: '2. Vos photos', s3: '3. Options du PDF',
    f: { title: 'Titre du rapport', company: 'Votre nom ou entreprise', contact: 'Téléphone, e-mail, SIRET (facultatif)', client: 'Client ou voyageur', address: 'Adresse du chantier ou du logement', date: 'Date d’intervention ou du séjour', ref: 'Référence (n° de devis, de réservation…)', notes: 'Observations générales', logo: 'Logo (facultatif)' },
    ph: { title: 'Rapport de chantier', company: 'Dupont Plomberie', contact: '06 00 00 00 00 · contact@exemple.fr', client: 'M. et Mme Martin', address: '12 rue des Lilas, 69003 Lyon', ref: 'Devis n° 2026-118', notes: 'Remplacement du ballon d’eau chaude. Ancien ballon évacué.' },
    remember: 'Retenir mes coordonnées et mon logo sur cet appareil (rien n’est envoyé)',
    drop: 'Glissez vos photos ici ou', pick: 'choisissez-les', dropHint: 'JPG, PNG, WebP et photos d’iPhone (HEIC). Jusqu’à 150 photos.',
    sort: 'Trier par date de prise de vue', clear: 'Tout retirer', empty: 'Aucune photo pour l’instant.',
    per: 'Photos par page', perOpts: [['1', '1 grande photo'], ['2', '2 photos'], ['4', '4 photos']],
    size: 'Format', sizes: [['a4', 'A4'], ['letter', 'Lettre US']],
    quality: 'Poids du PDF', qualities: [['std', 'Standard (bonne qualité)'], ['light', 'Léger (pour l’envoi par e-mail)'], ['hd', 'Haute définition']],
    oDate: 'Afficher la date et l’heure de prise de vue sous chaque photo', oGps: 'Afficher les coordonnées GPS si la photo en contient', oHash: 'Ajouter une annexe d’empreintes (SHA-256) des photos d’origine', oSign: 'Ajouter un cadre de signature', oCredit: 'Mention discrète « Créé avec Marge Brief » en bas de page',
    sign: 'Signature (facultatif, dessinez au doigt ou à la souris)', signClear: 'Effacer la signature', signName: 'Nom du signataire',
    go: 'Créer le PDF', share: 'Partager', again: 'Télécharger à nouveau',
    privacy: 'Les photos sont traitées par votre navigateur. Fermer la page efface tout.',
  },
  en: {
    h1: 'Free photo report PDF maker: job site, rental inspection, before and after',
    intro: 'Drop your photos, add captions, download a clean, dated PDF report. <strong>Your photos never leave your device</strong>: everything runs in your browser, with no account and no upload to a server.',
    kind: 'Report type', kinds: [['chantier', 'Job site report (before / during / after)'], ['location', 'Rental property photo inspection'], ['autre', 'Other photo report']],
    s1: '1. Your details', s2: '2. Your photos', s3: '3. PDF options',
    f: { title: 'Report title', company: 'Your name or company', contact: 'Phone, email, license number (optional)', client: 'Customer or guest', address: 'Job site or property address', date: 'Date of work or stay', ref: 'Reference (estimate or booking number)', notes: 'General notes', logo: 'Logo (optional)' },
    ph: { title: 'Job site photo report', company: 'Smith Plumbing LLC', contact: '(555) 010-0000 · office@example.com', client: 'John and Mary Miller', address: '1200 Oak Street, Austin, TX', ref: 'Estimate #2026-118', notes: 'Water heater replaced. Old unit hauled away.' },
    remember: 'Remember my details and logo on this device (nothing is sent)',
    drop: 'Drop your photos here or', pick: 'choose them', dropHint: 'JPG, PNG, WebP and iPhone photos (HEIC). Up to 150 photos.',
    sort: 'Sort by date taken', clear: 'Remove all', empty: 'No photos yet.',
    per: 'Photos per page', perOpts: [['1', '1 large photo'], ['2', '2 photos'], ['4', '4 photos']],
    size: 'Page size', sizes: [['letter', 'US Letter'], ['a4', 'A4']],
    quality: 'PDF size', qualities: [['std', 'Standard (good quality)'], ['light', 'Light (for email)'], ['hd', 'High definition']],
    oDate: 'Show the date and time each photo was taken', oGps: 'Show GPS coordinates when the photo has them', oHash: 'Add an appendix with SHA-256 fingerprints of the original photos', oSign: 'Add a signature box', oCredit: 'Small “Made with Marge Brief” line in the footer',
    sign: 'Signature (optional, draw with your finger or mouse)', signClear: 'Clear signature', signName: 'Signer’s name',
    go: 'Create the PDF', share: 'Share', again: 'Download again',
    privacy: 'Photos are processed by your browser. Closing the page erases everything.',
  },
};

const sel = (id, opts, val) => `<select id="pr-${id}">${opts.map(([v, l]) => `<option value="${v}"${v === val ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
const inp = (id, label, ph, type = 'text') => `<div class="s-field"><label for="pr-${id}">${label}</label><input id="pr-${id}" type="${type}" placeholder="${ph || ''}" autocomplete="off"></div>`;
const chk = (id, label, on) => `<label class="pr-check"><input type="checkbox" id="pr-${id}"${on ? ' checked' : ''}> ${label}</label>`;

function body(lang) {
  const t = T[lang];
  return `<main class="s-page s-tool pr-tool" data-tool="photo" data-lang="${lang}">
<h1>${t.h1}</h1>
<p class="s-intro">${t.intro}</p>
<noscript><p class="pr-warn">${lang === 'fr' ? 'Cet outil a besoin de JavaScript.' : 'This tool needs JavaScript.'}</p></noscript>
<section class="pr-step">
<h2>${t.s1}</h2>
<div class="pr-grid">
<div class="s-field"><label for="pr-kind">${t.kind}</label>${sel('kind', t.kinds, 'chantier')}</div>
${inp('title', t.f.title, t.ph.title)}
${inp('company', t.f.company, t.ph.company)}
${inp('contact', t.f.contact, t.ph.contact)}
${inp('client', t.f.client, t.ph.client)}
${inp('address', t.f.address, t.ph.address)}
${inp('date', t.f.date, '', 'date')}
${inp('ref', t.f.ref, t.ph.ref)}
<div class="s-field pr-wide"><label for="pr-notes">${t.f.notes}</label><textarea id="pr-notes" rows="3" placeholder="${t.ph.notes}"></textarea></div>
<div class="s-field"><label for="pr-logo">${t.f.logo}</label><input id="pr-logo" type="file" accept="image/png,image/jpeg,image/webp"><img id="pr-logo-prev" alt="" hidden><button type="button" id="pr-logo-rm" class="pr-link" hidden>${lang === 'fr' ? 'Retirer le logo' : 'Remove logo'}</button></div>
</div>
${chk('remember', t.remember, false)}
</section>
<section class="pr-step">
<h2>${t.s2}</h2>
<label class="pr-drop" id="pr-drop" for="pr-files"><span>${t.drop} <u>${t.pick}</u></span><small>${t.dropHint}</small><input id="pr-files" type="file" accept="image/*,.heic,.heif" multiple></label>
<div class="pr-bar"><span id="pr-count">${t.empty}</span><button type="button" id="pr-sort" disabled>${t.sort}</button><button type="button" id="pr-clear" disabled>${t.clear}</button></div>
<ol class="pr-list" id="pr-list"></ol>
</section>
<section class="pr-step">
<h2>${t.s3}</h2>
<div class="pr-grid">
<div class="s-field"><label for="pr-per">${t.per}</label>${sel('per', t.perOpts, '2')}</div>
<div class="s-field"><label for="pr-size">${t.size}</label>${sel('size', t.sizes, lang === 'fr' ? 'a4' : 'letter')}</div>
<div class="s-field"><label for="pr-quality">${t.quality}</label>${sel('quality', t.qualities, 'std')}</div>
</div>
${chk('odate', t.oDate, true)}
${chk('ogps', t.oGps, false)}
${chk('ohash', t.oHash, true)}
${chk('osign', t.oSign, false)}
<div id="pr-signbox" class="pr-signbox" hidden>
<label for="pr-signpad">${t.sign}</label>
<canvas id="pr-signpad" width="600" height="200"></canvas>
<div class="pr-bar">${inp('signname', t.signName, '')}<button type="button" id="pr-signclear">${t.signClear}</button></div>
</div>
${chk('ocredit', t.oCredit, true)}
<div class="pr-go"><button type="button" id="pr-go" class="pr-primary" disabled>${t.go}</button><span id="pr-status" role="status" aria-live="polite"></span></div>
<div id="pr-done" class="pr-done" hidden><a id="pr-dl" class="pr-primary" download>${t.again}</a><button type="button" id="pr-share" hidden>${t.share}</button></div>
<p class="s-form-note">${t.privacy}</p>
</section>
${lang === 'fr' ? FR_HELP : EN_HELP}
<script src="/assets/vendor/exifr-lite-7.1.3.umd.js" defer></script>
<script src="/assets/vendor/pdf-lib-1.17.1.min.js" defer></script>
<script src="/assets/js/photo-report.js" defer></script>
</main>`;
}

const FR_HELP = `<h2>À quoi sert un rapport photo</h2>
<ul>
<li><strong>Artisans :</strong> montrer au client l’état avant travaux, les étapes cachées (réseaux, isolation, étanchéité) puis le résultat ; garder une trace en cas de désaccord ou de déclaration à l’assurance.</li>
<li><strong>Hôtes et conciergeries :</strong> photographier le logement au départ de chaque voyageur pour documenter son état, les objets cassés ou manquants.</li>
<li><strong>Tout le monde :</strong> un seul PDF, daté et légendé, s’envoie par e-mail et s’archive mieux qu’une suite de photos dans une messagerie.</li>
</ul>
<h2>Ce que fait l’outil</h2>
<ul>
<li>Lit la date et l’heure de prise de vue enregistrées dans chaque photo (données EXIF) et peut trier les photos dans l’ordre chronologique. Si la photo n’en contient pas, l’outil l’indique et affiche la date du fichier.</li>
<li>Convertit les photos d’iPhone (HEIC), redresse les photos prises de travers et les compresse pour que le PDF reste léger.</li>
<li>Ajoute en annexe l’empreinte SHA-256 de chaque photo d’origine : en conservant vos photos originales, vous pourrez vérifier plus tard que ce sont bien les mêmes fichiers. La même photo modifiée, même d’un pixel, donne une autre empreinte.</li>
<li>Propose un cadre de signature à remplir au doigt sur le téléphone.</li>
</ul>
<h2>Limites</h2>
<p>Ce rapport documente un état ; il ne remplace pas un procès-verbal de réception de travaux, un état des lieux contractuel ni un constat de commissaire de justice. La date affichée est celle enregistrée par l’appareil photo : elle est exacte si l’horloge du téléphone l’était. Rien n’est conservé une fois la page fermée, sauf vos coordonnées si vous cochez la case prévue.</p>
<h2>Pour aller plus loin</h2>
<p><strong>Hôtes :</strong> si vous enchaînez les départs, <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=rapport-photo-pdf">Résidence Manager</a>, une plateforme éditée par la même société que ce média, crée une tâche de ménage à chaque départ avec une checklist sur le téléphone de la personne de ménage, et vous voyez en temps réel quand c’est terminé. La formule Solo est gratuite pour un logement.</p>
<p><strong>Artisans :</strong> vos photos avant / après sont aussi votre meilleure vitrine sur votre site et vos réseaux. <a href="https://alturacom-production.odoo.com/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=rapport-photo-pdf">AlturaCom</a>, l’agence qui édite ce média, réalise des sites web, des vidéos et du contenu pour les petites entreprises (devis gratuit).</p>`;

const EN_HELP = `<h2>What a photo report is for</h2>
<ul>
<li><strong>Contractors:</strong> show the customer the condition before work, the steps that end up hidden (plumbing, wiring, insulation, waterproofing) and the result; keep a record in case of a dispute or an insurance claim.</li>
<li><strong>Hosts and property managers:</strong> photograph the property after each guest checks out to document its condition and anything broken or missing.</li>
<li><strong>Everyone:</strong> one dated, captioned PDF is easier to email and file than a string of photos in a text thread.</li>
</ul>
<h2>What the tool does</h2>
<ul>
<li>Reads the date and time each photo was taken from its EXIF data and can sort photos in chronological order. When a photo has no such data, the tool says so and shows the file date instead.</li>
<li>Converts iPhone photos (HEIC), straightens rotated photos and compresses them so the PDF stays light.</li>
<li>Adds an appendix with the SHA-256 fingerprint of each original photo: if you keep your originals, you can later check they are the very same files. Changing even one pixel gives a different fingerprint.</li>
<li>Offers a signature box you can fill in with your finger on a phone.</li>
</ul>
<h2>Limits</h2>
<p>This report documents a condition; it does not replace a signed completion certificate, a lease inspection form required by your state, or a notarized record. The date shown is the one recorded by the camera, so it is only as accurate as the phone’s clock. Nothing is kept once you close the page, except your contact details if you tick the box.</p>
<h2>Going further</h2>
<p><strong>Hosts:</strong> if you handle back-to-back checkouts, <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=photo-report-pdf">Résidence Manager</a>, a platform from the company that publishes this site, creates a cleaning task at each checkout with a checklist on the cleaner’s phone, and shows you in real time when it is done. The Solo plan is free for one property.</p>`;

module.exports = { body };
