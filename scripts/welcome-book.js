// Outil FR + EN : livret d'accueil numérique (welcome book) pour location courte durée, en PDF,
// avec QR code Wi-Fi (connexion en un scan) et QR code vers un lien. Affichette Wi-Fi à imprimer.
// Tout se passe dans le navigateur (assets/js/welcome-book.js) : rien n'est envoyé, brouillon gardé sur l'appareil.
function body(lang) {
  const fr = lang === 'fr';
  const t = (a, b) => (fr ? a : b);
  const inp = (id, label, ph = '', type = 'text', extra = '') => `<div class="s-field"><label for="wb-${id}">${label}</label><input id="wb-${id}" type="${type}" placeholder="${ph}" autocomplete="off"${extra}></div>`;
  const area = (id, label, ph = '', rows = 4, wide = true) => `<div class="s-field${wide ? ' pr-wide' : ''}"><label for="wb-${id}">${label}</label><textarea id="wb-${id}" rows="${rows}" placeholder="${ph}"></textarea></div>`;
  return `<main class="s-page s-tool pr-tool wb-tool" data-tool="livret" data-lang="${lang}">
${require('./tools-ui').toolHead('livret', lang, t('Livret d’accueil Airbnb gratuit : PDF et QR code Wi-Fi', 'Free Airbnb welcome book maker: PDF and Wi-Fi QR code'), t('Remplissez les rubriques (des exemples sont proposés), choisissez la langue de vos voyageurs, et téléchargez un livret d’accueil en PDF prêt à imprimer ou à envoyer, avec un QR code qui connecte au Wi-Fi en un scan et une affichette Wi-Fi à poser dans le logement. Le texte se copie aussi dans le manuel de la maison d’Airbnb. <strong>Sans compte, rien n’est envoyé</strong> : tout reste dans votre navigateur.', 'Fill in the sections (examples are provided), pick your guests’ language, and download a welcome book PDF ready to print or send, with a QR code that joins the Wi-Fi in one scan and a Wi-Fi sign to put up in the home. The text also copies into Airbnb’s house manual. <strong>No account, nothing uploaded</strong>: it all stays in your browser.'), t(['Gratuit, sans inscription', 'QR code Wi-Fi', 'Français ou anglais', 'Gardé sur votre appareil'], ['Free, no signup', 'Wi-Fi QR code', 'English or French', 'Saved on your device']))}
<noscript><p class="pr-warn">${t('Cet outil a besoin de JavaScript.', 'This tool needs JavaScript.')}</p></noscript>
<div class="pr-app">
<section class="pr-step wb-library">
<h2>${t('Mes logements', 'My properties')}</h2>
<p>${t('Gardez plusieurs livrets sur cet appareil et retrouvez-les pour mettre à jour le Wi-Fi, les horaires ou les consignes.', 'Keep several welcome books on this device and return to update Wi-Fi, check-in times or instructions.')}</p>
<div class="s-field"><label for="wb-library">${t('Livret en cours', 'Current welcome book')}</label><select id="wb-library"></select></div>
<div class="pr-bar"><button type="button" id="wb-new">${t('Nouveau brouillon', 'New draft')}</button><button type="button" id="wb-saveas">${t('Enregistrer comme logement', 'Save as property')}</button><button type="button" id="wb-rename">${t('Renommer', 'Rename')}</button><button type="button" id="wb-remove">${t('Supprimer ce logement', 'Delete this property')}</button></div>
<p class="s-form-note">${t('Sauvegarde automatique dans ce navigateur. Pour changer d’appareil ou éviter de perdre vos livrets, exportez une sauvegarde et importez-la sur l’autre appareil. Le fichier contient les mots de passe Wi-Fi : conservez-le en lieu sûr.', 'Automatically saved in this browser. To switch devices or keep a backup, export your books and import them on the other device. The file includes Wi-Fi passwords: store it safely.')}</p>
<div class="pr-bar"><button type="button" id="wb-export">${t('Exporter mes livrets', 'Export my books')}</button><label class="pr-secondary wb-import">${t('Importer une sauvegarde', 'Import a backup')}<input id="wb-import" type="file" accept="application/json,.json" aria-label="${t('Importer une sauvegarde JSON de livrets', 'Import a JSON backup of welcome books')}"></label></div>
<p id="wb-library-status" role="status" aria-live="polite"></p>
</section>
<section class="pr-step">
<h2>1. ${t('Le logement', 'The home')}</h2>
<div class="pr-grid">
<div class="s-field"><label for="wb-blang">${t('Langue du livret', 'Welcome book language')}</label><select id="wb-blang"><option value="fr"${fr ? ' selected' : ''}>Français</option><option value="en"${fr ? '' : ' selected'}>English</option></select></div>
<div class="s-field"><label for="wb-country">${t('Numéros d’urgence', 'Emergency numbers')}</label><select id="wb-country"><option value="FR"${fr ? ' selected' : ''}>France</option><option value="US"${fr ? '' : ' selected'}>${t('États-Unis', 'United States')}</option><option value="XX">${t('Aucun (je les saisis)', 'None (I’ll type them)')}</option></select></div>
${inp('name', t('Nom du logement', 'Name of the home'), t('Studio Vieux-Port', 'Lakeview Cottage'))}
${inp('address', t('Adresse', 'Address'), t('12 rue de la République, 13002 Marseille', '48 Shore Rd, Lake George, NY 12845'))}
${inp('host', t('Votre prénom', 'Your first name'), t('Claire', 'Sarah'))}
${inp('phone', t('Téléphone à joindre', 'Phone number to reach you'), t('06 12 34 56 78', '(555) 010-0000'))}
${area('welcome', t('Message de bienvenue', 'Welcome message'), '', 3)}
</div>
</section>

<section class="pr-step">
<h2>2. ${t('Arrivée et départ', 'Check-in and checkout')}</h2>
<div class="pr-grid">
${inp('in', t('Arrivée à partir de', 'Check-in from'), '16:00', 'time')}
${inp('out', t('Départ avant', 'Checkout by'), '11:00', 'time')}
${area('access', t('Comment entrer (sans le code)', 'How to get in (without the code)'), '', 3)}
${area('parking', t('Stationnement et transports', 'Parking and getting around'), '', 2)}
${area('checkout', t('Consignes de départ', 'Checkout instructions'), '', 5)}
</div>
<p class="wb-tip">${t('Conseil : n’imprimez pas le code d’accès dans le livret. Changez-le entre deux séjours et envoyez-le dans la messagerie Airbnb avant l’arrivée.', 'Tip: don’t print the door code in the book. Change it between stays and send it in the Airbnb message thread before arrival.')}</p>
</section>

<section class="pr-step">
<h2>3. Wi-Fi</h2>
<div class="pr-grid">
${inp('ssid', t('Nom du réseau', 'Network name'), 'Livebox-4F2A')}
${inp('pass', t('Mot de passe', 'Password'), '')}
<div class="s-field"><label for="wb-sec">${t('Sécurité', 'Security')}</label><select id="wb-sec"><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">${t('Aucun mot de passe', 'No password')}</option></select></div>
</div>
<label class="pr-check"><input type="checkbox" id="wb-hidden"> ${t('Réseau masqué', 'Hidden network')}</label>
<div class="wb-qr" id="wb-qr" aria-live="polite"></div>
</section>

<section class="pr-step">
<h2>4. ${t('Règles et équipements', 'House rules and appliances')}</h2>
<div class="pr-grid">
${area('rules', t('Règles de la maison', 'House rules'), '', 5)}
${area('equip', t('Mode d’emploi des équipements', 'How things work'), '', 5)}
${area('trash', t('Poubelles et tri', 'Trash and recycling'), '', 2)}
</div>
</section>

<section class="pr-step">
<h2>5. ${t('Bonnes adresses', 'Local tips')}</h2>
<p>${t('Boulangerie, restaurant, marché, plage, supermarché : jusqu’à 12 adresses.', 'Coffee, restaurants, grocery store, hikes, beaches: up to 12 places.')}</p>
<ol class="wb-tips" id="wb-tips"></ol>
<div class="pr-bar"><button type="button" id="wb-addtip">+ ${t('Ajouter une adresse', 'Add a place')}</button></div>
</section>

<section class="pr-step">
<h2>6. ${t('Urgences et lien utile', 'Emergencies and a useful link')}</h2>
<div class="pr-grid">
${inp('hospital', t('Hôpital ou urgences le plus proche', 'Nearest hospital or urgent care'), t('Hôpital de la Timone, 264 rue Saint-Pierre', 'Glens Falls Hospital, 100 Park St'))}
${inp('pharma', t('Pharmacie la plus proche', 'Nearest pharmacy'), t('Pharmacie du Port, 5 quai du Port', 'CVS, 1 Main St'))}
${area('urg', t('Autres numéros (syndic, gardien, plombier…)', 'Other numbers (building manager, plumber…)'), '', 2)}
${inp('link', t('Lien à ouvrir par QR code (facultatif)', 'Link to open with a QR code (optional)'), 'https://')}
${inp('linklabel', t('Ce que montre ce lien', 'What this link shows'), t('Laissez-nous un avis', 'Your guidebook on Google Maps'))}
</div>
<label class="pr-check"><input type="checkbox" id="wb-credit" checked> ${t('Ajouter la petite mention « Créé avec Marge Brief » en bas de page', 'Add the small “Made with Marge Brief” line at the bottom')}</label>
</section>

<section class="pr-step">
<h2>7. ${t('Télécharger', 'Download')}</h2>
<div class="pr-grid"><div class="s-field"><label for="wb-size">${t('Format', 'Paper size')}</label><select id="wb-size"><option value="a4"${fr ? ' selected' : ''}>A4</option><option value="letter"${fr ? '' : ' selected'}>Letter (US)</option></select></div></div>
<div class="pr-go"><button type="button" id="wb-pdf" class="pr-primary">${t('Créer le livret PDF', 'Create the welcome book PDF')}</button><button type="button" id="wb-card">${t('Affichette Wi-Fi à imprimer', 'Printable Wi-Fi sign')}</button><button type="button" id="wb-copy">${t('Copier le texte (manuel Airbnb)', 'Copy the text (Airbnb house manual)')}</button><span id="wb-status" role="status" aria-live="polite"></span></div>
<p class="pr-done"><a id="wb-dl" class="pr-secondary" hidden>${t('Télécharger à nouveau', 'Download again')}</a><button type="button" id="wb-share" hidden>${t('Partager', 'Share')}</button></p>
<div class="pr-bar"><button type="button" id="wb-example">${t('Remplir avec l’exemple', 'Fill in the example')}</button><button type="button" id="wb-wipe">${t('Tout effacer sur cet appareil', 'Erase everything on this device')}</button></div>
</section>
</div>
${fr ? HELP_FR : HELP_EN}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/vendor/qrcode-generator-1.4.4.js" defer></script>
<script src="/assets/js/welcome-book.js" defer></script>
</main>`;
}

const HELP_FR = `<h2 id="contenu-livret">Que mettre dans un livret d’accueil ?</h2>
<p>Ce que le voyageur cherche dans l’ordre où il le cherche : comment entrer et à quelle heure, le Wi-Fi, comment marchent le chauffage, les plaques et la machine à laver, les règles, les poubelles, quoi faire avant de partir, puis les bonnes adresses et les numéros d’urgence. L’outil suit cet ordre. Un livret de 3 à 5 pages se lit ; au-delà, les questions reviennent par message.</p>
<h2 id="airbnb">Livret PDF, manuel de la maison Airbnb ou guide local ?</h2>
<p>Airbnb propose déjà un <strong>manuel de la maison</strong>, dans le guide d’arrivée, visible seulement des voyageurs dont la réservation est confirmée (<a href="https://www.airbnb.fr/help/article/1255" rel="noopener">aide Airbnb</a>), et un <strong>guide local</strong> d’adresses, lui public et imprimable (<a href="https://www.airbnb.com/help/article/249" rel="noopener">aide Airbnb</a>). Le bouton « Copier le texte » remplit le premier en un collage. Le PDF sert pour le logement lui-même (imprimé dans un classeur), pour les voyageurs venus par Booking ou en direct, et quand le téléphone du voyageur n’a plus de batterie.</p>
<h2 id="wifi-qr">Comment marche le QR code Wi-Fi ?</h2>
<p>Le QR code contient le nom du réseau, le type de sécurité et le mot de passe dans le format standard « WIFI: » que lit l’appareil photo des iPhone et des téléphones Android récents : le voyageur vise le code et touche « Rejoindre le réseau ». Il est fabriqué dans votre navigateur ; le mot de passe n’est envoyé nulle part. Si vous changez le mot de passe, refaites l’affichette.</p>
<h2 id="regles-airbnb">Ce que les règles Airbnb du 20 novembre 2026 changent pour l’accueil</h2>
<p>Pour les réservations faites depuis le 20 novembre 2026, un hôte ne peut pas imposer une application ou une inscription pour entrer sans fournir un autre moyen d’accès sur demande, et un portail Wi-Fi qui exige une adresse e-mail est interdit hors hôtels (<a href="https://www.airbnb.fr/help/article/4169" rel="noopener">politique Airbnb</a>). Un QR code Wi-Fi ne demande rien au voyageur. Le détail est dans notre article <a href="/fr/check-in-autonome-airbnb-boite-a-cles-regle-20-novembre-2026">check-in autonome : ce que change le 20 novembre</a>.</p>
<h2 id="limites">Limites</h2>
<p>Le PDF utilise des polices standard : les caractères hors alphabet latin (emoji, chinois, arabe) n’y apparaissent pas. Les numéros d’urgence proposés valent pour la France métropolitaine (112, 15, 17, 18, 114 par SMS) ; vérifiez ceux de votre commune pour la pharmacie de garde. Votre brouillon est gardé dans ce navigateur, sur cet appareil.</p>`;

const HELP_EN = `<h2 id="what-to-include">What should an Airbnb welcome book include?</h2>
<p>What guests look for, in the order they look for it: how to get in and when, the Wi-Fi, how the thermostat, stove and washer work, house rules, trash days, what to do before leaving, then local tips and emergency numbers. The tool follows that order. Three to five pages get read; past that, the questions come back by message.</p>
<h2 id="airbnb">PDF welcome book, Airbnb house manual or guidebook?</h2>
<p>Airbnb already has a <strong>house manual</strong>, part of the arrival guide and shown only to guests with a confirmed booking (<a href="https://www.airbnb.com/help/article/1255" rel="noopener">Airbnb Help</a>), and a <strong>guidebook</strong> of local places, which is public and printable (<a href="https://www.airbnb.com/help/article/249" rel="noopener">Airbnb Help</a>). The “Copy the text” button fills the first in one paste. The PDF is for the home itself (printed in a binder), for guests who booked on Vrbo, Booking.com or direct, and for when a guest’s phone is dead.</p>
<h2 id="wifi-qr">How does the Wi-Fi QR code work?</h2>
<p>The code holds the network name, security type and password in the standard “WIFI:” format read by the camera on iPhones and recent Android phones: the guest points the camera and taps “Join network”. It is generated in your browser; the password is not sent anywhere. If you change the password, print a new sign.</p>
<h2 id="airbnb-rules">What Airbnb’s November 20, 2026 rules change at the door</h2>
<p>For bookings made since November 20, 2026, a host cannot require an app or a sign-up to get in without offering another way in on request, and a Wi-Fi portal that asks for an email address is not allowed outside hotels (<a href="https://www.airbnb.com/help/article/4169" rel="noopener">Airbnb policy</a>). A Wi-Fi QR code asks guests for nothing. More in our <a href="/en/airbnb-self-check-in-rules-november-20-smart-lock-math-2026">self check-in guide</a>.</p>
<h2 id="limits">Limits</h2>
<p>The PDF uses standard fonts: characters outside the Latin alphabet (emoji, Chinese, Arabic) do not print. The suggested US numbers are 911 and Poison Control (1-800-222-1222); add your local non-emergency police line. Your draft is kept in this browser, on this device.</p>`;

module.exports = { body };
