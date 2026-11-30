// Outil « Rapport photo PDF » : HTML rendu au build (FR / EN).
// Tout le traitement se fait dans le navigateur (assets/js/photo-report.js) : aucune photo n'est envoyée.
// L'outil s'installe comme une application et fonctionne hors connexion (manifest + /pr-sw.js).
const T = {
  fr: {
    h1: 'Rapport photo PDF gratuit : chantier, état des lieux, photos avant / après',
    intro: 'Prenez ou glissez vos photos, ajoutez une légende, entourez un défaut, signez : vous obtenez un rapport PDF propre et daté. <strong>Vos photos ne quittent jamais votre appareil</strong> : tout se fait dans votre navigateur, sans compte, sans envoi sur un serveur, et même sans réseau une fois la page ouverte.',
    badges: ['Gratuit, sans limite', 'Sans inscription', 'Fonctionne hors ligne', 'Photos d’iPhone (HEIC)'],
    install: 'Installer l’outil sur cet appareil', iosHint: 'Sur iPhone : touchez Partager puis « Sur l’écran d’accueil » pour l’avoir comme une appli.',
    kind: 'Type de rapport', kinds: [['chantier', 'Rapport de chantier (avant / pendant / après)'], ['location', 'État des lieux photo d’un logement loué'], ['simple', 'Photos en PDF, sans en-tête'], ['autre', 'Autre rapport photo']],
    s1: '2. Le rapport', s2: '1. Vos photos', s3: '3. Le PDF', more: 'Vos coordonnées, client, adresse, logo (facultatif)', opts: 'Plus d’options : horodatage, GPS, empreintes, signature',
    f: { title: 'Titre du rapport', company: 'Votre nom ou entreprise', contact: 'Téléphone, e-mail, SIRET (facultatif)', client: 'Client ou voyageur', address: 'Adresse du chantier ou du logement', date: 'Date d’intervention ou du séjour', ref: 'Référence (n° de devis, de réservation…)', notes: 'Observations générales', logo: 'Logo (facultatif)' },
    ph: { title: 'Rapport de chantier', company: 'Dupont Plomberie', contact: '06 00 00 00 00 · contact@exemple.fr', client: 'M. et Mme Martin', address: '12 rue des Lilas, 69003 Lyon', ref: 'Devis n° 2026-118', notes: 'Remplacement du ballon d’eau chaude. Ancien ballon évacué.' },
    remember: 'Retenir mes coordonnées et mon logo sur cet appareil (rien n’est envoyé)',
    drop: 'Glissez vos photos ici ou', pick: 'choisissez-les', dropHint: 'JPG, PNG, WebP et photos d’iPhone (HEIC). Jusqu’à 150 photos.', camera: '📷 Prendre une photo',
    sort: 'Trier par date de prise de vue', clear: 'Tout retirer', empty: 'Aucune photo pour l’instant.',
    per: 'Photos par page', perOpts: [['1', '1 grande photo'], ['2', '2 photos'], ['4', '4 photos'], ['6', '6 photos']],
    size: 'Format', sizes: [['a4', 'A4'], ['letter', 'Lettre US']],
    quality: 'Poids du PDF', qualities: [['std', 'Standard (bonne qualité)'], ['light', 'Léger (pour l’envoi par e-mail)'], ['hd', 'Haute définition']],
    oDate: 'Afficher la date et l’heure de prise de vue sous chaque photo', oStamp: 'Incruster la date et l’heure dans la photo (horodatage visible)', oGps: 'Afficher les coordonnées GPS si la photo en contient', oHash: 'Ajouter une annexe d’empreintes (SHA-256) des photos d’origine', oSign: 'Ajouter un cadre de signature', oCredit: 'Mention discrète « Créé avec Marge Brief » en bas de page',
    sign: 'Signature (facultatif, dessinez au doigt ou à la souris)', signClear: 'Effacer la signature', signName: 'Nom du signataire',
    go: 'Créer le PDF', share: 'Partager', again: 'Télécharger à nouveau', fresh: 'Nouveau rapport (tout effacer)',
    draft: 'Brouillon enregistré sur cet appareil uniquement : vous pouvez fermer la page et reprendre plus tard (par exemple ajouter les photos « après » quelques jours plus tard).',
    privacy: 'Les photos sont traitées par votre navigateur et ne sont jamais envoyées. « Nouveau rapport » efface aussi le brouillon.',
    ann: { title: 'Annoter la photo', hint: 'Entourez ou fléchez au doigt ou à la souris.', undo: 'Annuler le dernier trait', clear: 'Tout effacer', ok: 'Valider', cancel: 'Fermer', color: 'Couleur' },
  },
  en: {
    h1: 'Free photo report PDF maker: job site, rental inspection, before and after photos',
    intro: 'Take or drop your photos, add captions, circle a defect, sign: you get a clean, dated PDF report. <strong>Your photos never leave your device</strong>: everything runs in your browser, with no account, no upload to a server, and even no signal once the page is open.',
    badges: ['Free, no limits', 'No signup', 'Works offline', 'iPhone photos (HEIC)'],
    install: 'Install the tool on this device', iosHint: 'On iPhone: tap Share, then “Add to Home Screen” to use it like an app.',
    kind: 'Report type', kinds: [['chantier', 'Job site report (before / during / after)'], ['location', 'Rental property photo inspection'], ['simple', 'Photos to PDF, no header'], ['autre', 'Other photo report']],
    s1: '2. The report', s2: '1. Your photos', s3: '3. The PDF', more: 'Your details, customer, address, logo (optional)', opts: 'More options: timestamp, GPS, fingerprints, signature',
    f: { title: 'Report title', company: 'Your name or company', contact: 'Phone, email, license number (optional)', client: 'Customer or guest', address: 'Job site or property address', date: 'Date of work or stay', ref: 'Reference (estimate or booking number)', notes: 'General notes', logo: 'Logo (optional)' },
    ph: { title: 'Job site photo report', company: 'Smith Plumbing LLC', contact: '(555) 010-0000 · office@example.com', client: 'John and Mary Miller', address: '1200 Oak Street, Austin, TX', ref: 'Estimate #2026-118', notes: 'Water heater replaced. Old unit hauled away.' },
    remember: 'Remember my details and logo on this device (nothing is sent)',
    drop: 'Drop your photos here or', pick: 'choose them', dropHint: 'JPG, PNG, WebP and iPhone photos (HEIC). Up to 150 photos.', camera: '📷 Take a photo',
    sort: 'Sort by date taken', clear: 'Remove all', empty: 'No photos yet.',
    per: 'Photos per page', perOpts: [['1', '1 large photo'], ['2', '2 photos'], ['4', '4 photos'], ['6', '6 photos']],
    size: 'Page size', sizes: [['letter', 'US Letter'], ['a4', 'A4']],
    quality: 'PDF size', qualities: [['std', 'Standard (good quality)'], ['light', 'Light (for email)'], ['hd', 'High definition']],
    oDate: 'Show the date and time each photo was taken', oStamp: 'Stamp the date and time onto the photo (visible timestamp)', oGps: 'Show GPS coordinates when the photo has them', oHash: 'Add an appendix with SHA-256 fingerprints of the original photos', oSign: 'Add a signature box', oCredit: 'Small “Made with Marge Brief” line in the footer',
    sign: 'Signature (optional, draw with your finger or mouse)', signClear: 'Clear signature', signName: 'Signer’s name',
    go: 'Create the PDF', share: 'Share', again: 'Download again', fresh: 'New report (erase everything)',
    draft: 'Draft saved on this device only: you can close the page and come back later (for example to add the “after” photos a few days later).',
    privacy: 'Photos are processed by your browser and never uploaded. “New report” also erases the draft.',
    ann: { title: 'Mark up the photo', hint: 'Circle or draw arrows with your finger or mouse.', undo: 'Undo last stroke', clear: 'Clear all', ok: 'Done', cancel: 'Close', color: 'Color' },
  },
};

const sel = (id, opts, val) => `<select id="pr-${id}">${opts.map(([v, l]) => `<option value="${v}"${v === val ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
const inp = (id, label, ph, type = 'text') => `<div class="s-field"><label for="pr-${id}">${label}</label><input id="pr-${id}" type="${type}" placeholder="${ph || ''}" autocomplete="off"></div>`;
const chk = (id, label, on) => `<label class="pr-check"><input type="checkbox" id="pr-${id}"${on ? ' checked' : ''}> ${label}</label>`;

function body(lang) {
  const t = T[lang]; const fr = lang === 'fr';
  return `<main class="s-page s-tool pr-tool" data-tool="photo" data-lang="${lang}">
${require('./tools-ui').toolHead('photo', lang, t.h1, t.intro, t.badges)}
<p class="pr-install"><button type="button" id="pr-install" class="pr-secondary" hidden>⬇ ${t.install}</button><small id="pr-ioshint" hidden>${t.iosHint}</small></p>
<noscript><p class="pr-warn">${fr ? 'Cet outil a besoin de JavaScript.' : 'This tool needs JavaScript.'}</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>${t.s2}</h2>
<label class="pr-drop" id="pr-drop" for="pr-files"><span>${t.drop} <u>${t.pick}</u></span><small>${t.dropHint}</small><input id="pr-files" type="file" accept="image/*,.heic,.heif" multiple></label>
<p class="pr-cam"><label class="pr-secondary" for="pr-camera">${t.camera}</label><input id="pr-camera" type="file" accept="image/*" capture="environment"></p>
<div class="pr-bar"><span id="pr-count">${t.empty}</span><button type="button" id="pr-sort" disabled>${t.sort}</button><button type="button" id="pr-clear" disabled>${t.clear}</button></div>
<ol class="pr-list" id="pr-list"></ol>
</section>
<section class="pr-step">
<h2>${t.s1}</h2>
<div class="pr-grid">
<div class="s-field"><label for="pr-kind">${t.kind}</label>${sel('kind', t.kinds, 'chantier')}</div>
${inp('title', t.f.title, t.ph.title)}
</div>
<details class="tk-fold pr-hdr"><summary>${t.more}</summary><div class="pr-grid">
${inp('company', t.f.company, t.ph.company)}
${inp('contact', t.f.contact, t.ph.contact)}
${inp('client', t.f.client, t.ph.client)}
${inp('address', t.f.address, t.ph.address)}
${inp('date', t.f.date, '', 'date')}
${inp('ref', t.f.ref, t.ph.ref)}
<div class="s-field pr-wide"><label for="pr-notes">${t.f.notes}</label><textarea id="pr-notes" rows="3" placeholder="${t.ph.notes}"></textarea></div>
<div class="s-field"><label for="pr-logo">${t.f.logo}</label><input id="pr-logo" type="file" accept="image/png,image/jpeg,image/webp"><img id="pr-logo-prev" alt="" hidden><button type="button" id="pr-logo-rm" class="pr-link" hidden>${fr ? 'Retirer le logo' : 'Remove logo'}</button></div>
</div>
${chk('remember', t.remember, false)}
</details>
</section>
<section class="pr-step">
<h2>${t.s3}</h2>
<div class="pr-grid">
<div class="s-field"><label for="pr-per">${t.per}</label>${sel('per', t.perOpts, '2')}</div>
<div class="s-field"><label for="pr-size">${t.size}</label>${sel('size', t.sizes, fr ? 'a4' : 'letter')}</div>
<div class="s-field"><label for="pr-quality">${t.quality}</label>${sel('quality', t.qualities, 'std')}</div>
</div>
<details class="tk-fold"><summary>${t.opts}</summary>
${chk('odate', t.oDate, true)}
${chk('ostamp', t.oStamp, false)}
${chk('ogps', t.oGps, false)}
${chk('ohash', t.oHash, true)}
${chk('osign', t.oSign, false)}
<div id="pr-signbox" class="pr-signbox" hidden>
<label for="pr-signpad">${t.sign}</label>
<canvas id="pr-signpad" width="600" height="200"></canvas>
<div class="pr-bar">${inp('signname', t.signName, '')}<button type="button" id="pr-signclear">${t.signClear}</button></div>
</div>
${chk('ocredit', t.oCredit, true)}
</details>
</section>
<div class="pr-go"><button type="button" id="pr-go" class="pr-primary" disabled>${t.go}</button><span id="pr-status" role="status" aria-live="polite"></span></div>
<div id="pr-done" class="pr-done" hidden><a id="pr-dl" class="pr-primary" download>${t.again}</a><button type="button" id="pr-share" hidden>${t.share}</button></div>
<p class="s-form-note" id="pr-draftnote">${t.draft}</p>
<p class="s-form-note">${t.privacy} <button type="button" id="pr-fresh" class="pr-link">${t.fresh}</button></p>
</div>
<dialog id="pr-ann" class="pr-ann" aria-labelledby="pr-ann-t">
<div class="pr-ann-head"><strong id="pr-ann-t">${t.ann.title}</strong> <small>${t.ann.hint}</small></div>
<canvas id="pr-ann-c"></canvas>
<div class="pr-bar"><label>${t.ann.color} <select id="pr-ann-color"><option value="#e0201b" style="color:#e0201b">●</option><option value="#ffd400" style="color:#ffd400">●</option><option value="#ffffff" style="color:#ffffff">●</option><option value="#1565ff" style="color:#1565ff">●</option></select></label><button type="button" id="pr-ann-undo">${t.ann.undo}</button><button type="button" id="pr-ann-clear">${t.ann.clear}</button><button type="button" id="pr-ann-cancel">${t.ann.cancel}</button><button type="button" id="pr-ann-ok" class="pr-primary">${t.ann.ok}</button></div>
</dialog>
${fr ? FR_HELP : EN_HELP}
<script src="/assets/js/photo-report.js" defer></script>
</main>`;
}

const FR_HELP = `<h2 id="usages">Un outil, quatre usages</h2>
<h3>Rapport de chantier avec photos (artisans, BTP, dépannage)</h3>
<p>Montrez au client l’état avant travaux, les étapes qui seront cachées puis le résultat, dans un compte rendu de chantier ou un rapport d’intervention avec photos. À photographier :</p>
<ul>
<li><strong>Avant :</strong> vue d’ensemble de la pièce, l’existant abîmé en gros plan, compteurs et relevés, ce qui était déjà cassé (pour éviter qu’on vous l’attribue).</li>
<li><strong>Pendant :</strong> ce qui disparaîtra derrière un doublage, une chape ou un carrelage : réseaux d’eau et d’électricité, isolation, étanchéité, fixations, avec un mètre visible pour les cotes.</li>
<li><strong>Après :</strong> les mêmes angles qu’avant, les plaques signalétiques et numéros de série des équipements posés, la propreté du chantier rendu.</li>
</ul>
<h3>État des lieux photo d’un logement (Airbnb, location saisonnière, conciergerie)</h3>
<p>À chaque départ de voyageur, un état des lieux avec photos daté documente l’état du logement. Pièce par pièce : vue d’ensemble depuis la porte, sols et murs, literie et matelas, canapé, électroménager ouvert (four, frigo), salle de bain et joints, vaisselle et équipements comptés, extérieurs. Photographiez tout dégât en gros plan avec un objet pour l’échelle, et entourez-le avec l’outil d’annotation.</p>
<h3>Constat photo de dégâts ou de sinistre</h3>
<p>Dégât des eaux, casse, malfaçon : le PDF regroupe les photos datées, la description et, en annexe, l’empreinte de chaque photo d’origine. Il complète une déclaration à l’assurance ; il ne remplace pas un constat de commissaire de justice.</p>
<h3>Simplement mettre des photos dans un PDF</h3>
<p>Choisissez « Photos en PDF, sans en-tête » : l’outil convertit vos JPG, PNG, WebP ou photos d’iPhone (HEIC) en un seul PDF, de 1 à 6 photos par page, sans rien envoyer sur internet.</p>
<h2 id="fonctions">Ce que fait l’outil</h2>
<ul>
<li><strong>Date et heure de prise de vue</strong> lues dans chaque photo (données EXIF), tri chronologique, et horodatage incrusté dans l’image si vous le souhaitez. Une photo sans date enregistrée est signalée par un astérisque.</li>
<li><strong>Annotation :</strong> entourez une fissure ou fléchez une fuite directement sur la photo, en rouge, jaune, blanc ou bleu.</li>
<li><strong>Photos d’iPhone (HEIC)</strong> converties, photos redressées et compressées pour un PDF léger (option « léger » pour l’e-mail).</li>
<li><strong>Signature au doigt</strong> du client ou du voyageur, avec son nom.</li>
<li><strong>Annexe d’empreintes SHA-256</strong> : en conservant vos photos originales, vous pourrez vérifier plus tard que ce sont bien les mêmes fichiers. La moindre modification d’un fichier change son empreinte.</li>
<li><strong>Brouillon automatique</strong> sur votre appareil : commencez le rapport le premier jour du chantier, ajoutez les photos « après » à la fin.</li>
<li><strong>Hors ligne et installable :</strong> une fois la page ouverte, l’outil fonctionne sans réseau (cave, chantier isolé). Ajoutez-le à l’écran d’accueil pour l’ouvrir comme une appli.</li>
</ul>
<h2 id="limites">Limites</h2>
<p>Ce rapport documente un état ; il ne remplace pas un procès-verbal de réception de travaux, un état des lieux contractuel ni un constat de commissaire de justice. La date affichée est celle enregistrée par l’appareil photo : elle est exacte si l’horloge du téléphone l’était. Le brouillon reste uniquement dans ce navigateur, sur cet appareil : il disparaît si vous videz les données du navigateur.</p>
<h2>Pour aller plus loin</h2>
<p><strong>Hôtes :</strong> si vous enchaînez les départs, <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=rapport-photo-pdf">Résidence Manager</a>, une plateforme éditée par la même société que ce média, crée une tâche de ménage à chaque départ avec une checklist sur le téléphone de la personne de ménage, et vous voyez en temps réel quand c’est terminé. La formule Solo est gratuite pour un logement.</p>
<p><strong>Artisans :</strong> vos photos avant / après sont aussi votre meilleure vitrine sur votre site et vos réseaux. <a href="https://alturacom-production.odoo.com/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=rapport-photo-pdf">AlturaCom</a>, l’agence qui édite ce média, réalise des sites web, des vidéos et du contenu pour les petites entreprises (devis gratuit).</p>`;

const EN_HELP = `<h2 id="uses">One tool, four uses</h2>
<h3>Job site photo report (contractors, remodelers, service techs)</h3>
<p>Show the customer the condition before work, the steps that end up hidden and the result, in a construction photo report or a service report with photos. What to shoot:</p>
<ul>
<li><strong>Before:</strong> a wide shot of the room, close-ups of existing damage, meter readings, anything already broken (so it is not blamed on you).</li>
<li><strong>During:</strong> what will disappear behind drywall, a slab or tile: plumbing, wiring, insulation, waterproofing, fasteners, with a tape measure in frame for dimensions.</li>
<li><strong>After:</strong> the same angles as before, the nameplates and serial numbers of installed equipment, the clean job site.</li>
</ul>
<h3>Rental photo inspection (Airbnb, vacation rentals, property managers)</h3>
<p>After each guest checks out, a dated move-out photo checklist documents the condition of the property. Room by room: a wide shot from the door, floors and walls, bedding and mattresses, sofa, open appliances (oven, fridge), bathroom and grout, counted dishes and equipment, outdoor areas. Shoot any damage close up with an object for scale, and circle it with the markup tool.</p>
<h3>Damage photo report for an insurance claim</h3>
<p>Water damage, breakage, defective work: the PDF gathers the dated photos, your description and, in an appendix, the fingerprint of each original photo. It supports a claim; it does not replace an adjuster’s inspection.</p>
<h3>Just put photos into one PDF</h3>
<p>Choose “Photos to PDF, no header”: the tool combines your JPG, PNG, WebP or iPhone (HEIC) photos into a single PDF, 1 to 6 photos per page, without uploading anything.</p>
<h2 id="features">What the tool does</h2>
<ul>
<li><strong>Date and time taken</strong> read from each photo (EXIF data), chronological sorting, and an optional timestamp stamped onto the image. A photo with no stored date is marked with an asterisk.</li>
<li><strong>Markup:</strong> circle a crack or draw an arrow to a leak right on the photo, in red, yellow, white or blue.</li>
<li><strong>iPhone photos (HEIC)</strong> converted, rotated photos straightened and compressed for a light PDF (a “light” option for email).</li>
<li><strong>Finger signature</strong> from the customer or guest, with their name.</li>
<li><strong>SHA-256 fingerprint appendix:</strong> if you keep your originals, you can later check they are the very same files. Any change to a file changes its fingerprint.</li>
<li><strong>Automatic draft</strong> on your device: start the report on day one of the job and add the “after” photos at the end.</li>
<li><strong>Offline and installable:</strong> once the page is open, the tool works without signal (basements, remote sites). Add it to your home screen to open it like an app.</li>
</ul>
<h2 id="limits">Limits</h2>
<p>This report documents a condition; it does not replace a signed completion certificate, a lease inspection form required by your state, or an adjuster’s report. The date shown is the one recorded by the camera, so it is only as accurate as the phone’s clock. The draft stays only in this browser on this device: clearing browser data deletes it.</p>
<h2>Going further</h2>
<p><strong>Hosts:</strong> if you handle back-to-back checkouts, <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=photo-report-pdf">Résidence Manager</a>, a platform from the company that publishes this site, creates a cleaning task at each checkout with a checklist on the cleaner’s phone, and shows you in real time when it is done. The Solo plan is free for one property.</p>`;

module.exports = { body };
