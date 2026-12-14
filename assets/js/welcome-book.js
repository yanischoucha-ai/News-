/* Livret d'accueil (welcome book) en PDF avec QR code Wi-Fi, affichette Wi-Fi, texte pour le manuel Airbnb.
   Tout se fait dans le navigateur ; brouillon gardé dans localStorage ; rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('wb-' + id); };
  var PAGE = document.querySelector('.wb-tool').getAttribute('data-lang');
  var KEY = 'mb-welcome-book-v1';
  var IDS = ['blang', 'country', 'name', 'address', 'host', 'phone', 'welcome', 'in', 'out', 'access', 'parking', 'checkout', 'ssid', 'pass', 'sec', 'rules', 'equip', 'trash', 'hospital', 'pharma', 'urg', 'link', 'linklabel', 'size'];
  var UI = PAGE === 'fr'
    ? { cat: 'Type', place: 'Nom', tip: 'Conseil', rm: 'Retirer', qrNo: 'Saisissez le nom du réseau pour voir le QR code.', qrOk: 'Scannez avec l’appareil photo d’un téléphone pour vérifier.', building: 'Création du PDF…', fail: 'Impossible de créer le PDF : ', done: 'PDF prêt : ', copied: 'Texte copié : collez-le dans Annonces > Guide d’arrivée > Manuel de la maison.', copyFail: 'La copie a échoué : sélectionnez le texte à la main.', needName: 'Indiquez au moins le nom du logement ou le Wi-Fi.', needWifi: 'Indiquez le nom du réseau Wi-Fi (étape 3).', wiped: 'Tout est effacé sur cet appareil.', ask: 'Effacer le livret enregistré sur cet appareil ?', max: '12 adresses au maximum.' }
    : { cat: 'Type', place: 'Name', tip: 'Tip', rm: 'Remove', qrNo: 'Enter the network name to see the QR code.', qrOk: 'Scan it with a phone camera to check.', building: 'Building the PDF…', fail: 'Could not build the PDF: ', done: 'PDF ready: ', copied: 'Text copied: paste it into Listings > Arrival guide > House manual.', copyFail: 'Copy failed: select the text by hand.', needName: 'Enter at least the name of the home or the Wi-Fi.', needWifi: 'Enter the Wi-Fi network name (step 3).', wiped: 'Everything is erased on this device.', ask: 'Erase the welcome book saved on this device?', max: '12 places at most.' };

  /* Textes du livret (langue choisie, indépendante de la page). */
  var B = {
    fr: { welcome: 'Bienvenue', hello: 'Bonjour et bienvenue', at: 'chez', host: 'Votre hôte', call: 'Une question ? Appelez ou écrivez à', inT: 'Arrivée', outT: 'Départ', from: 'à partir de', by: 'avant', wifi: 'Wi-Fi', net: 'Réseau', pw: 'Mot de passe', scan: 'Scannez pour vous connecter', noPw: 'sans mot de passe', s: { arrive: 'Arrivée', parking: 'Stationnement et transports', rules: 'Règles de la maison', equip: 'Mode d’emploi', trash: 'Poubelles et tri', checkout: 'Avant de partir', tips: 'Nos bonnes adresses', urg: 'Urgences', link: 'Lien utile' }, hospital: 'Hôpital / urgences', pharma: 'Pharmacie', card: 'Connectez-vous au Wi-Fi', card2: 'Ouvrez l’appareil photo et visez le code', page: 'Page', of: 'sur', credit: 'Créé avec Marge Brief : livret d’accueil gratuit sur margebrief.com', file: 'livret-accueil' },
    en: { welcome: 'Welcome', hello: 'Hi and welcome', at: 'to', host: 'Your host', call: 'Any question? Call or text', inT: 'Check-in', outT: 'Checkout', from: 'from', by: 'by', wifi: 'Wi-Fi', net: 'Network', pw: 'Password', scan: 'Scan to connect', noPw: 'no password', s: { arrive: 'Getting in', parking: 'Parking and getting around', rules: 'House rules', equip: 'How things work', trash: 'Trash and recycling', checkout: 'Before you leave', tips: 'Our local tips', urg: 'Emergencies', link: 'Useful link' }, hospital: 'Hospital / urgent care', pharma: 'Pharmacy', card: 'Join the Wi-Fi', card2: 'Open your camera and point it at the code', page: 'Page', of: 'of', credit: 'Made with Marge Brief: free welcome book maker at margebrief.com', file: 'welcome-book' },
  };
  var URG = {
    FR: { fr: ['112 : numéro d’urgence européen', '15 : SAMU (urgence médicale)', '17 : police secours', '18 : pompiers', '114 : urgences par SMS (personnes sourdes ou malentendantes)', '3237 : pharmacie de garde'], en: ['112: European emergency number', '15: medical emergency (SAMU)', '17: police', '18: fire brigade', '114: emergency by text message (deaf or hard of hearing)', '3237: on-duty pharmacy'] },
    US: { fr: ['911 : urgences (police, pompiers, ambulance)', 'Centre antipoison : 1-800-222-1222'], en: ['911: emergency (police, fire, ambulance)', 'Poison Control: 1-800-222-1222'] },
    XX: { fr: [], en: [] },
  };
  var EX = {
    fr: { name: 'Studio Vieux-Port', address: '12 rue de la République, 13002 Marseille', host: 'Claire', phone: '06 12 34 56 78', welcome: 'Merci d’avoir choisi notre studio. Tout ce qu’il faut savoir pour votre séjour est ici ; pour le reste, écrivez-moi, je réponds vite.', in: '16:00', out: '11:00', access: 'Le code de la porte d’entrée vous est envoyé dans la messagerie Airbnb le jour de l’arrivée. Studio au 3e étage, porte de gauche, ascenseur au fond du hall.', parking: 'Parking public Vieux-Port à 300 m (payant). Métro Vieux-Port, ligne 1, à 4 minutes à pied.', checkout: 'Lancez le lave-vaisselle.\nMettez les serviettes utilisées dans la baignoire.\nSortez les poubelles dans le local au rez-de-chaussée.\nFermez les fenêtres et éteignez la climatisation.\nRefermez la porte : elle se verrouille seule.', ssid: 'Livebox-4F2A', pass: 'soleil-marseille-2026', rules: 'Logement non-fumeur, y compris au balcon.\nPas de fête ni d’événement.\nSilence après 22 h : pensez aux voisins.\nNombre de voyageurs : celui de la réservation.', equip: 'Plaques : appuyez 3 secondes sur le cadenas pour les déverrouiller.\nClimatisation : télécommande dans le tiroir de l’entrée, mode « cool », 24 °C.\nMachine à laver : programme « coton 40 », lessive sous l’évier.', trash: 'Tri : emballages dans le bac jaune, verre dans la colonne au coin de la rue.', hospital: 'Hôpital de la Timone, 264 rue Saint-Pierre', pharma: 'Pharmacie du Port, 5 quai du Port', tips: [['Boulangerie', 'Le Pain de l’Opéra', 'Ouverte dès 7 h, fermée le lundi'], ['Marché', 'Marché aux poissons du Vieux-Port', 'Tous les matins, arrivez avant 10 h']] },
    en: { name: 'Lakeview Cottage', address: '48 Shore Rd, Lake George, NY 12845', host: 'Sarah', phone: '(555) 010-0000', welcome: 'Thanks for choosing our cottage. Everything you need for your stay is here; for anything else, text me, I answer fast.', in: '16:00', out: '11:00', access: 'Your door code arrives in the Airbnb message thread on the day of arrival. The keypad is on the side door, by the driveway.', parking: 'Two cars in the driveway. No street parking from Nov 1 to Apr 1 (snow plowing).', checkout: 'Start the dishwasher.\nLeave used towels in the tub.\nTake trash and recycling to the bins by the garage.\nSet the thermostat to 62°F.\nLock the side door: press the lock button on the keypad.', ssid: 'Lakeview-Guest', pass: 'canoe-season-2026', rules: 'No smoking anywhere on the property.\nNo parties or events.\nQuiet hours 10 pm to 8 am.\nMaximum guests: the number on your booking.', equip: 'Thermostat: hallway, set between 62 and 72°F.\nFireplace: gas, switch on the left wall, never leave it on unattended.\nWasher and dryer: basement, detergent on the shelf.', trash: 'Trash pickup Tuesday morning: roll the bins to the road Monday night.', hospital: 'Glens Falls Hospital, 100 Park St', pharma: 'CVS, 1 Main St', tips: [['Coffee', 'Bay Road Coffee', 'Opens at 6:30, great breakfast sandwiches'], ['Hike', 'Prospect Mountain', 'About 2 hours round trip, views over the lake']] },
  };

  var LIBKEY = 'mb-welcome-books-v1';
  var legacy = D.get(KEY);
  function blank() { return { v: 1, f: {}, tips: [], hidden: false, credit: true }; }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  var library = D.get(LIBKEY);
  if (!library || library.v !== 1 || !Array.isArray(library.items)) library = { v: 1, current: null, draft: legacy || blank(), items: [] };
  var current = library.items.find(function (x) { return x.id === library.current; });
  if (!current) library.current = null;
  var S = copy(current ? current.data : library.draft || blank());
  function save() {
    D.set(KEY, S);
    var item = library.items.find(function (x) { return x.id === library.current; });
    if (item) item.data = copy(S); else library.draft = copy(S);
    D.set(LIBKEY, library);
  }
  function v(k) { return String(S.f[k] == null ? '' : S.f[k]).trim(); }
  function sep() { return lang() === 'en' ? ': ' : ' : '; }
  function lang() { return v('blang') === 'en' || (!v('blang') && PAGE === 'en') ? 'en' : 'fr'; }

  /* ---------- QR ---------- */
  function wifiEsc(s) { return String(s).replace(/([\\;,:"])/g, '\\$1'); }
  function wifiStr() {
    var sec = v('sec') || 'WPA', s = 'WIFI:T:' + sec + ';S:' + wifiEsc(v('ssid')) + ';';
    if (sec !== 'nopass') s += 'P:' + wifiEsc(v('pass')) + ';';
    if (S.hidden) s += 'H:true;';
    return s + ';';
  }
  function qr(text) {
    if (!window.qrcode) return null;
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
    var q = window.qrcode(0, 'M'); q.addData(text, 'Byte'); q.make(); return q;
  }
  function renderQr() {
    var box = $('qr');
    if (!v('ssid')) { box.innerHTML = '<p>' + UI.qrNo + '</p>'; return; }
    var q; try { q = qr(wifiStr()); } catch (e) { box.textContent = PAGE === 'en' ? 'Wi-Fi details are too long for a QR code.' : 'Les informations Wi-Fi sont trop longues pour un QR code.'; return; } if (!q) { box.textContent = PAGE === 'en' ? 'QR code unavailable.' : 'QR code indisponible.'; return; }
    box.innerHTML = q.createSvgTag(5, 4) + '<p>' + UI.qrOk + '</p>';
    var svg = box.querySelector('svg'); if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR code Wi-Fi ' + v('ssid')); }
  }
  function drawQr(K, page, text, x, y, size) {
    var q = qr(text); if (!q) return;
    var n = q.getModuleCount(), cell = size / (n + 8), ox = x + 4 * cell, oy = y + 4 * cell;
    page.drawRectangle({ x: x, y: y, width: size, height: size, color: K.rgb(1, 1, 1) });
    for (var r = 0; r < n; r++) {
      var c = 0;
      while (c < n) {
        if (!q.isDark(r, c)) { c++; continue; }
        var s = c; while (c < n && q.isDark(r, c)) c++;
        page.drawRectangle({ x: ox + s * cell, y: oy + (n - 1 - r) * cell, width: (c - s) * cell, height: cell + 0.05, color: K.rgb(0, 0, 0) });
      }
    }
  }

  /* ---------- Adresses ---------- */
  function renderTips() {
    $('tips').innerHTML = S.tips.map(function (t, i) {
      return '<li class="wb-tiprow" data-i="' + i + '"><div class="pr-grid">' +
        '<div class="s-field"><label for="wb-tc' + i + '">' + UI.cat + '</label><input id="wb-tc' + i + '" data-k="0" value="' + D.esc(t[0]) + '"></div>' +
        '<div class="s-field"><label for="wb-tn' + i + '">' + UI.place + '</label><input id="wb-tn' + i + '" data-k="1" value="' + D.esc(t[1]) + '"></div>' +
        '<div class="s-field pr-wide"><label for="wb-tt' + i + '">' + UI.tip + '</label><input id="wb-tt' + i + '" data-k="2" value="' + D.esc(t[2]) + '"></div></div>' +
        '<button type="button" class="co-x" data-rm="' + i + '" aria-label="' + UI.rm + ' ' + D.esc(t[1] || i + 1) + '">×</button></li>';
    }).join('');
  }
  $('tips').addEventListener('input', function (e) { var li = e.target.closest('[data-i]'); if (!li) return; S.tips[+li.dataset.i][+e.target.dataset.k] = e.target.value; save(); });
  $('tips').addEventListener('click', function (e) { var i = e.target.getAttribute('data-rm'); if (i === null) return; S.tips.splice(+i, 1); save(); renderTips(); });
  $('addtip').addEventListener('click', function () { if (S.tips.length >= 12) { status(UI.max); return; } S.tips.push(['', '', '']); save(); renderTips(); var f = document.getElementById('wb-tc' + (S.tips.length - 1)); if (f) f.focus(); });

  /* ---------- Champs ---------- */
  function fillFields() {
    var defaults = { blang: PAGE, country: PAGE === 'fr' ? 'FR' : 'US', sec: 'WPA', size: PAGE === 'fr' ? 'a4' : 'letter' };
    IDS.forEach(function (k) { var el = $(k); if (!el) return; el.value = S.f[k] === undefined ? (defaults[k] || '') : S.f[k]; });
    $('hidden').checked = !!S.hidden; $('credit').checked = S.credit !== false;
    renderTips(); renderQr();
  }
  IDS.forEach(function (k) {
    var el = $(k); if (!el) return;
    el.addEventListener('input', function () { S.f[k] = el.value; save(); if (/^(ssid|pass|sec)$/.test(k)) renderQr(); });
    el.addEventListener('change', function () { S.f[k] = el.value; save(); if (/^(ssid|pass|sec)$/.test(k)) renderQr(); });
  });
  $('hidden').addEventListener('change', function () { S.hidden = this.checked; save(); renderQr(); });
  $('credit').addEventListener('change', function () { S.credit = this.checked; save(); });
  function example() {
    var l = lang(), e = EX[l];
    Object.keys(e).forEach(function (k) { if (k !== 'tips') S.f[k] = e[k]; });
    S.f.country = l === 'en' ? 'US' : 'FR'; S.f.blang = l; S.tips = e.tips.map(function (t) { return t.slice(); });
    save(); fillFields();
  }
  /* textes par défaut quand les zones sont vides : l'exemple de la langue de la page sert de modèle visible */
  ['welcome', 'access', 'parking', 'checkout', 'rules', 'equip', 'trash'].forEach(function (k) { var el = $(k); if (el && !el.placeholder) el.placeholder = EX[PAGE][k]; });
  $('example').addEventListener('click', example);
  $('wipe').addEventListener('click', function () { if (!confirm(PAGE === 'fr' ? 'Effacer tous les livrets et logements enregistrés sur cet appareil ?' : 'Erase every saved welcome book and property on this device?')) return; D.set(KEY, null); D.set(LIBKEY, null); library = { v: 1, current: null, draft: blank(), items: [] }; S = blank(); fillFields(); renderLibrary(); status(UI.wiped); });
  function status(t) { $('status').textContent = t; }

  /* Plusieurs logements sans compte : les changements du livret ouvert sont sauvegardés automatiquement. */
  function libraryStatus(frText, enText) { $('library-status').textContent = PAGE === 'fr' ? frText : enText; }
  function renderLibrary() {
    var select = $('library'); select.textContent = '';
    var draft = document.createElement('option'); draft.value = ''; draft.textContent = PAGE === 'fr' ? 'Brouillon' : 'Draft'; select.appendChild(draft);
    library.items.forEach(function (item) { var option = document.createElement('option'); option.value = item.id; option.textContent = item.name; select.appendChild(option); });
    select.value = library.current || '';
    $('rename').disabled = $('remove').disabled = !library.current;
    $('saveas').disabled = library.items.length >= 12;
  }
  function nameInput(initial) {
    var answer = prompt(PAGE === 'fr' ? 'Nom du logement (80 caractères maximum)' : 'Property name (up to 80 characters)', initial || '');
    return answer === null ? null : answer.trim().slice(0, 80);
  }
  $('library').addEventListener('change', function () {
    save(); library.current = this.value || null;
    var item = library.items.find(function (x) { return x.id === library.current; });
    S = copy(item ? item.data : library.draft || blank());
    save(); fillFields(); renderLibrary(); libraryStatus('Livret chargé.', 'Welcome book loaded.');
  });
  $('new').addEventListener('click', function () {
    var oldDraft = library.draft || blank();
    if ((Object.keys(oldDraft.f).some(function (key) { return String(oldDraft.f[key]).trim() && key !== 'blang'; }) || oldDraft.tips.length) && !confirm(PAGE === 'fr' ? 'Remplacer le brouillon existant ? Enregistrez-le comme logement pour le garder.' : 'Replace the existing draft? Save it as a property first to keep it.')) return;
    save(); library.current = null; library.draft = blank(); S = blank(); save(); fillFields(); renderLibrary();
    libraryStatus('Nouveau brouillon prêt.', 'New draft ready.');
  });
  $('saveas').addEventListener('click', function () {
    if (library.items.length >= 12) { libraryStatus('12 logements au maximum.', 'Maximum of 12 properties.'); return; }
    var name = nameInput(v('name')); if (name === null) return;
    if (!name) { libraryStatus('Donnez un nom au logement.', 'Enter a property name.'); return; }
    save(); var id = 'home-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
    library.items.push({ id: id, name: name, data: copy(S) }); library.current = id;
    save(); renderLibrary(); libraryStatus('Logement enregistré. Les modifications suivantes seront sauvegardées automatiquement.', 'Property saved. Future edits will be saved automatically.');
  });
  $('rename').addEventListener('click', function () {
    var item = library.items.find(function (x) { return x.id === library.current; }); if (!item) return;
    var name = nameInput(item.name); if (name === null) return;
    if (!name) { libraryStatus('Donnez un nom au logement.', 'Enter a property name.'); return; }
    item.name = name; save(); renderLibrary(); libraryStatus('Logement renommé.', 'Property renamed.');
  });
  $('remove').addEventListener('click', function () {
    var item = library.items.find(function (x) { return x.id === library.current; }); if (!item) return;
    if (!confirm((PAGE === 'fr' ? 'Supprimer définitivement le livret « ' : 'Permanently delete the welcome book “') + item.name + (PAGE === 'fr' ? ' » sur cet appareil ?' : '” from this device?'))) return;
    library.items = library.items.filter(function (x) { return x.id !== item.id; }); library.current = null;
    S = copy(library.draft || blank()); save(); fillFields(); renderLibrary(); libraryStatus('Logement supprimé.', 'Property deleted.');
  });
  $('export').addEventListener('click', function () {
    save();
    if (!confirm(PAGE === 'fr' ? 'Cette sauvegarde contient les mots de passe Wi-Fi et les coordonnées de vos logements. L’enregistrer sur cet appareil ?' : 'This backup includes Wi-Fi passwords and property contact details. Save it on this device?')) return;
    var file = new Blob([JSON.stringify({ format: 'marge-brief-welcome-books', v: 1, library: library }, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(file), a = document.createElement('a'); a.href = url; a.download = 'marge-brief-livrets.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000); libraryStatus('Sauvegarde téléchargée.', 'Backup downloaded.');
  });
  function validBook(book) {
    if (!book || typeof book !== 'object' || !book.f || typeof book.f !== 'object' || Array.isArray(book.f) || !Array.isArray(book.tips) || book.tips.length > 12) return null;
    var clean = blank();
    IDS.forEach(function (key) { if (typeof book.f[key] === 'string') clean.f[key] = book.f[key].slice(0, 10000); });
    clean.tips = book.tips.map(function (row) { return Array.isArray(row) ? [0, 1, 2].map(function (i) { return String(row[i] == null ? '' : row[i]).slice(0, 1000); }) : null; });
    if (clean.tips.some(function (row) { return !row; })) return null;
    clean.hidden = !!book.hidden; clean.credit = book.credit !== false;
    return clean;
  }
  $('import').addEventListener('change', function () {
    var input = this, file = input.files && input.files[0]; if (!file) return;
    if (file.size > 1024 * 1024) { libraryStatus('Fichier trop volumineux (1 Mo maximum).', 'File too large (1 MB maximum).'); input.value = ''; return; }
    file.text().then(function (text) {
      var payload = JSON.parse(text), incoming = payload.library;
      if (payload.format !== 'marge-brief-welcome-books' || payload.v !== 1 || !incoming || !Array.isArray(incoming.items) || incoming.items.length > 12) throw new Error('format');
      var items = incoming.items.map(function (item, i) {
        var book = validBook(item.data);
        if (!book || typeof item.name !== 'string' || !item.name.trim()) throw new Error('item');
        return { id: 'import-' + Date.now() + '-' + i, name: item.name.trim().slice(0, 80), data: book };
      });
      var draft = validBook(incoming.draft); if (!draft) throw new Error('draft');
      if (!confirm(PAGE === 'fr' ? 'Remplacer les livrets enregistrés sur cet appareil par ceux du fichier ?' : 'Replace the welcome books saved on this device with those in the file?')) return;
      library = { v: 1, current: null, draft: draft, items: items }; S = copy(draft);
      save(); fillFields(); renderLibrary(); libraryStatus('Sauvegarde importée. Choisissez un logement dans la liste.', 'Backup imported. Select a property from the list.');
    }).catch(function () { libraryStatus('Sauvegarde invalide : aucun livret modifié.', 'Invalid backup: no welcome books changed.'); }).then(function () { input.value = ''; });
  });

  /* ---------- Contenu commun (PDF et texte) ---------- */
  function lines(s) { return String(s || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function sections(L, pdf) {
    var out = [], l = lang(), urg = URG[v('country') || (l === 'en' ? 'US' : 'FR')][l].slice();
    var arrive = []; if (!pdf && v('in')) arrive.push(L.inT + ' : ' + L.from + ' ' + v('in')); if (!pdf && v('out')) arrive.push(L.outT + ' : ' + L.by + ' ' + v('out'));
    if (l === 'en') arrive = arrive.map(function (x) { return x.replace(' : ', ': '); });
    out.push([L.s.arrive, arrive.concat(lines(v('access')))]);
    out.push([L.s.parking, lines(v('parking'))]);
    out.push([L.s.rules, lines(v('rules'))]);
    out.push([L.s.equip, lines(v('equip'))]);
    out.push([L.s.trash, lines(v('trash'))]);
    out.push([L.s.checkout, lines(v('checkout'))]);
    out.push([L.s.tips, S.tips.filter(function (t) { return (t[1] || '').trim(); }).map(function (t) { return (t[0] ? t[0].trim() + ' · ' : '') + t[1].trim() + (t[2] ? ' : ' + t[2].trim() : ''); })]);
    if (v('hospital')) urg.push(L.hospital + ' : ' + v('hospital'));
    if (v('pharma')) urg.push(L.pharma + ' : ' + v('pharma'));
    out.push([L.s.urg, urg.concat(lines(v('urg')))]);
    if (l === 'en') out.forEach(function (s) { s[1] = s[1].map(function (x) { return x.replace(/ : /g, ': '); }); });
    return out.filter(function (s) { return s[1].length; });
  }
  function plain() {
    var L = B[lang()], t = [];
    t.push(L.welcome + (v('name') ? ' · ' + v('name') : '')); if (v('address')) t.push(v('address'));
    if (v('welcome')) t.push('', v('welcome'));
    if (v('ssid')) t.push('', L.wifi + ' · ' + L.net + ' : ' + v('ssid') + (v('sec') === 'nopass' ? ' (' + L.noPw + ')' : ' · ' + L.pw + ' : ' + v('pass')));
    sections(L).forEach(function (s) { t.push('', s[0].toUpperCase()); s[1].forEach(function (x) { t.push('- ' + x); }); });
    if (v('link')) t.push('', L.s.link + (v('linklabel') ? ' (' + v('linklabel') + ')' : '') + ' : ' + v('link'));
    if (v('phone')) t.push('', L.call + ' ' + (v('host') || L.host) + ' : ' + v('phone'));
    var out = t.join('\n'); return lang() === 'en' ? out.replace(/ : /g, ': ') : out;
  }
  $('copy').addEventListener('click', function () {
    var txt = plain();
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { status(UI.copied); }, function () { status(UI.copyFail); prompt('', txt); });
  });

  /* ---------- PDF ---------- */
  var SIZES = { a4: [595.28, 841.89], letter: [612, 792] };
  function size() { return SIZES[v('size') || (PAGE === 'en' ? 'letter' : 'a4')]; }
  function run(fn) {
    var btns = [$('pdf'), $('card')]; btns.forEach(function (b) { b.disabled = true; }); status(UI.building);
    Promise.all([D.pdfLib()]).then(fn).catch(function (e) { status(UI.fail + (e && e.message ? e.message : e)); }).then(function () { btns.forEach(function (b) { b.disabled = false; }); });
  }
  $('pdf').addEventListener('click', function () { if (!v('name') && !v('ssid')) { status(UI.needName); $('name').focus(); return; } run(book); });
  $('card').addEventListener('click', function () { if (!v('ssid')) { status(UI.needWifi); $('ssid').focus(); return; } run(card); });
  function colsOf(K) { return { g: K.rgb(0.38, 0.38, 0.38), green: K.rgb(0.04, 0.48, 0.27), pale: K.rgb(0.94, 0.97, 0.95), ink: K.rgb(0.08, 0.08, 0.08) }; }
  function finish(K, L, name) {
    var credit = S.credit !== false ? L.credit : '', Mg = 40, g = K.rgb(0.5, 0.5, 0.5), n = K.pages.length;
    K.pages.forEach(function (p, k) {
      if (n > 1) K.right(p, L.page + ' ' + (k + 1) + ' ' + L.of + ' ' + n, K.W - Mg, 24, 8, K.font, g);
      if (credit) K.text(p, K.safe(K.font, credit), Mg, 24, 7, K.font, g);
    });
    return K.doc.save().then(function (bytes) { var kb = Math.round(D.deliver(bytes, name, 'application/pdf', $('dl'), $('share')) / 1024); status(UI.done + name + ' (' + kb + ' KB)'); });
  }
  function book() {
    var L = B[lang()];
    return D.newPdf(L.welcome + (v('name') ? ' - ' + v('name') : ''), size()).then(function (K) {
      var C = colsOf(K), M = 48, W = K.W, pg = K.page(), y = K.H - M;
      function need(h) { if (y - h < 56) { pg = K.page(); y = K.H - M; } }
      /* couverture */
      pg.drawRectangle({ x: 0, y: K.H - 8, width: W, height: 8, color: C.green });
      K.text(pg, L.welcome.toUpperCase(), M, y - 14, 11, K.bold, C.green); y -= 50;
      K.wrap(K.bold, v('name') || L.welcome, 28, W - 2 * M, 2).forEach(function (l) { K.text(pg, l, M, y, 28, K.bold, C.ink); y -= 34; });
      if (v('address')) { K.wrap(K.font, v('address'), 11, W - 2 * M, 2).forEach(function (l) { K.text(pg, l, M, y, 11, K.font, C.g); y -= 15; }); }
      y -= 10;
      if (v('welcome')) { K.wrap(K.font, v('welcome'), 12, W - 2 * M).forEach(function (l) { need(17); K.text(pg, l, M, y, 12); y -= 17; }); y -= 8; }
      /* encadrés arrivée / départ */
      if (v('in') || v('out')) {
        need(70); var bw = (W - 2 * M - 16) / 2;
        [[L.inT, v('in') ? L.from + ' ' + v('in') : ''], [L.outT, v('out') ? L.by + ' ' + v('out') : '']].forEach(function (b, i) {
          var x = M + i * (bw + 16); pg.drawRectangle({ x: x, y: y - 56, width: bw, height: 56, color: C.pale });
          K.text(pg, b[0].toUpperCase(), x + 12, y - 18, 9, K.bold, C.green); K.text(pg, b[1] || '-', x + 12, y - 42, 17, K.bold, C.ink);
        });
        y -= 74;
      }
      /* Wi-Fi + QR */
      if (v('ssid')) {
        need(150); var q = 120; pg.drawRectangle({ x: M, y: y - q - 16, width: W - 2 * M, height: q + 16, borderColor: K.rgb(0.8, 0.86, 0.82), borderWidth: 1 });
        drawQr(K, pg, wifiStr(), M + 8, y - q - 8, q);
        var tx = M + q + 28; K.text(pg, L.wifi.toUpperCase(), tx, y - 26, 9, K.bold, C.green);
        K.text(pg, L.net, tx, y - 46, 9, K.font, C.g); K.text(pg, K.wrap(K.bold, v('ssid'), 14, W - M - tx - 10, 1)[0], tx, y - 63, 14, K.bold);
        K.text(pg, L.pw, tx, y - 84, 9, K.font, C.g); K.text(pg, K.wrap(K.bold, v('sec') === 'nopass' ? L.noPw : v('pass'), 14, W - M - tx - 10, 1)[0], tx, y - 101, 14, K.bold);
        K.text(pg, L.scan, tx, y - 122, 9, K.font, C.g);
        y -= q + 34;
      }
      if (v('phone')) { need(30); K.text(pg, K.wrap(K.bold, L.call + ' ' + (v('host') || L.host) + sep() + v('phone'), 11, W - 2 * M, 1)[0], M, y, 11, K.bold); y -= 24; }
      /* rubriques */
      sections(L, true).forEach(function (s) {
        need(50); y -= 6; K.text(pg, s[0].toUpperCase(), M, y, 10, K.bold, C.green); y -= 6; K.line(pg, M, y, W - M, C.green, 0.7); y -= 16;
        s[1].forEach(function (item) {
          var ls = K.wrap(K.font, item, 11, W - 2 * M - 14); need(ls.length * 15 + 4);
          pg.drawCircle({ x: M + 3, y: y + 3.5, size: 1.8, color: C.green });
          ls.forEach(function (l) { K.text(pg, l, M + 14, y, 11); y -= 15; }); y -= 3;
        });
        y -= 6;
      });
      if (v('link')) {
        need(120); y -= 6; K.text(pg, L.s.link.toUpperCase(), M, y, 10, K.bold, C.green); y -= 6; K.line(pg, M, y, W - M, C.green, 0.7); y -= 10;
        drawQr(K, pg, v('link'), M, y - 90, 90);
        var lx = M + 104; if (v('linklabel')) { K.text(pg, K.wrap(K.bold, v('linklabel'), 12, W - M - lx, 1)[0], lx, y - 30, 12, K.bold); }
        K.wrap(K.font, v('link'), 9, W - M - lx, 3).forEach(function (l, i) { K.text(pg, l, lx, y - 48 - i * 12, 9, K.font, C.g); });
        y -= 100;
      }
      return finish(K, L, B[lang()].file + (v('name') ? '-' + D.slug(v('name')) : '') + '.pdf');
    });
  }
  function card() {
    var L = B[lang()];
    return D.newPdf(L.card + ' - ' + v('ssid'), size()).then(function (K) {
      var C = colsOf(K), W = K.W, H = K.H, pg = K.page(), q = Math.min(W - 160, 330), cx = (W - q) / 2;
      function center(s, y, sz, fo, col) { s = K.wrap(fo, s, sz, W - 96, 1)[0]; K.text(pg, s, (W - fo.widthOfTextAtSize(s, sz)) / 2, y, sz, fo, col); }
      pg.drawRectangle({ x: 0, y: H - 10, width: W, height: 10, color: C.green });
      center(v('name') || L.wifi, H - 80, 16, K.font, C.g);
      center(L.card, H - 120, 32, K.bold, C.ink);
      center(L.card2, H - 150, 13, K.font, C.g);
      drawQr(K, pg, wifiStr(), cx, H - 190 - q, q);
      var y = H - 230 - q;
      center(L.net + sep() + v('ssid'), y, 17, K.bold, C.ink);
      center(v('sec') === 'nopass' ? L.noPw : L.pw + sep() + v('pass'), y - 28, 17, K.bold, C.ink);
      return finish(K, L, 'wifi-' + D.slug(v('ssid') || 'qr') + '.pdf');
    });
  }

  fillFields();
  if (!S.f.blang) { S.f.blang = PAGE; $('blang').value = PAGE; }
  save(); renderLibrary();
  /* les bibliothèques sont chargées en « defer » : le QR s'affiche dès que qrcode est prêt */
  if (!window.qrcode) window.addEventListener('load', renderQr); else renderQr();
  if (D.offline) D.offline();
})();
