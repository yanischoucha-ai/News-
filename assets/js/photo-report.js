/* Rapport photo PDF — tout se passe dans le navigateur : aucune photo n'est envoyée.
   Bibliothèques : pdf-lib (PDF), exifr (date et GPS des photos), heic2any (photos d'iPhone, chargé seulement si besoin). */
(function () {
  'use strict';
  var root = document.querySelector('.pr-tool'); if (!root) return;
  var fr = root.getAttribute('data-lang') === 'fr';
  var LOC = fr ? 'fr-FR' : 'en-US';
  var $ = function (id) { return document.getElementById('pr-' + id); };
  var MAX = 150;
  var L = fr ? {
    phases: { chantier: ['Avant', 'Pendant', 'Après'], location: ['Entrée / état initial', 'Sortie / état final', 'Dégât constaté'], autre: [] },
    none: 'Sans étape', titles: { chantier: 'Rapport de chantier', location: 'État des lieux photo', autre: 'Rapport photo' },
    count: function (n) { return n ? n + ' photo' + (n > 1 ? 's' : '') : 'Aucune photo pour l’instant.'; },
    caption: 'Légende (ce qu’on voit, la pièce, le défaut…)', taken: 'Prise le', fileDate: 'Date du fichier (pas de date de prise de vue dans la photo)', noDate: 'Date inconnue',
    up: 'Monter', down: 'Descendre', rm: 'Retirer', reading: 'Lecture des photos', building: 'Création du PDF : photo', saving: 'Finalisation du PDF…',
    done: function (n, kb) { return 'PDF prêt : ' + n + ' photo' + (n > 1 ? 's' : '') + ', ' + kb + '. Le téléchargement a démarré.'; },
    bad: function (n) { return n + ' fichier(s) ignoré(s) : format non lisible par ce navigateur.'; }, tooMany: 'Limite de 150 photos atteinte.',
    heic: 'Conversion des photos d’iPhone…', err: 'Une erreur est survenue : ', page: 'Page', of: 'sur', photo: 'Photo',
    client: 'Client', address: 'Adresse', date: 'Date', ref: 'Référence', notes: 'Observations', made: 'Rapport créé le', photos: 'photos',
    annex: 'Annexe : empreintes des photos d’origine (SHA-256)', annexNote: 'Conservez les fichiers d’origine : leur empreinte SHA-256 recalculée doit être identique à celle-ci. Toute modification du fichier change l’empreinte.',
    cols: ['N°', 'Fichier', 'Prise de vue', 'Empreinte SHA-256'], sign: 'Signature', signed: 'Nom', credit: 'Créé gratuitement avec Marge Brief — margebrief.com/fr/outils/rapport-photo-pdf',
    gps: 'GPS', file: 'rapport-photo',
  } : {
    phases: { chantier: ['Before', 'During', 'After'], location: ['Check-in / initial', 'Check-out / final', 'Damage found'], autre: [] },
    none: 'No stage', titles: { chantier: 'Job site photo report', location: 'Rental photo inspection', autre: 'Photo report' },
    count: function (n) { return n ? n + ' photo' + (n > 1 ? 's' : '') : 'No photos yet.'; },
    caption: 'Caption (what it shows, room, defect…)', taken: 'Taken', fileDate: 'File date (no date taken stored in the photo)', noDate: 'Unknown date',
    up: 'Move up', down: 'Move down', rm: 'Remove', reading: 'Reading photos', building: 'Building the PDF: photo', saving: 'Finishing the PDF…',
    done: function (n, kb) { return 'PDF ready: ' + n + ' photo' + (n > 1 ? 's' : '') + ', ' + kb + '. Your download has started.'; },
    bad: function (n) { return n + ' file(s) skipped: this browser cannot read their format.'; }, tooMany: '150-photo limit reached.',
    heic: 'Converting iPhone photos…', err: 'Something went wrong: ', page: 'Page', of: 'of', photo: 'Photo',
    client: 'Customer', address: 'Address', date: 'Date', ref: 'Reference', notes: 'Notes', made: 'Report created on', photos: 'photos',
    annex: 'Appendix: fingerprints of the original photos (SHA-256)', annexNote: 'Keep the original files: their recomputed SHA-256 fingerprint must match this one. Any change to a file changes its fingerprint.',
    cols: ['#', 'File', 'Taken', 'SHA-256 fingerprint'], sign: 'Signature', signed: 'Name', credit: 'Made for free with Marge Brief — margebrief.com/en/tools/photo-report-pdf',
    gps: 'GPS', file: 'photo-report',
  };

  var items = []; var logo = null; var seq = 0; var busy = false; var lastUrl = null; var lastFile = null;

  /* ---------- utilitaires ---------- */
  function fmtDate(d) { try { return d.toLocaleString(LOC, { dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); } }
  function fmtDay(s) { if (!s) return ''; var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); try { return d.toLocaleDateString(LOC, { dateStyle: 'long' }); } catch (e) { return s; } }
  function kb(n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace('.', fr ? ',' : '.') + (fr ? ' Mo' : ' MB') : Math.max(1, Math.round(n / 1024)) + (fr ? ' Ko' : ' KB'); }
  function status(t) { $('status').textContent = t || ''; }
  function isHeic(f) { return /\.(heic|heif)$/i.test(f.name) || /hei[cf]/i.test(f.type); }
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
  function store(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function loadScript(src) { return new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
  var heicReady = null;
  function heicLib() { if (!heicReady) heicReady = window.heic2any ? Promise.resolve() : loadScript('/assets/vendor/heic2any-0.0.4.min.js'); return heicReady; }

  function decode(blob) {
    if (window.createImageBitmap) {
      return createImageBitmap(blob, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(blob); }).catch(function () { return viaImg(blob); });
    }
    return viaImg(blob);
  }
  function viaImg(blob) {
    return new Promise(function (ok, ko) {
      var u = URL.createObjectURL(blob); var im = new Image();
      im.onload = function () { ok(im); }; im.onerror = function () { URL.revokeObjectURL(u); ko(new Error('decode')); }; im.src = u;
    });
  }
  function dims(b) { return { w: b.width || b.naturalWidth, h: b.height || b.naturalHeight }; }
  function toJpeg(bmp, maxEdge, q) {
    var d = dims(bmp); var s = Math.min(1, maxEdge / Math.max(d.w, d.h));
    var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(d.w * s)); c.height = Math.max(1, Math.round(d.h * s));
    var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise(function (ok) { c.toBlob(function (b) { ok({ blob: b, w: c.width, h: c.height }); }, 'image/jpeg', q); });
  }

  /* ---------- ajout des photos ---------- */
  function addFiles(list) {
    if (busy) return; var files = Array.prototype.slice.call(list || []).filter(function (f) { return /^image\//.test(f.type) || isHeic(f); });
    var room = MAX - items.length; var over = files.length > room; files = files.slice(0, Math.max(0, room));
    if (!files.length) { if (over) status(L.tooMany); return; }
    busy = true; refreshButtons(); var bad = 0; var i = 0;
    var next = function () {
      if (i >= files.length) { busy = false; renderList(); refreshButtons(); status((bad ? L.bad(bad) + ' ' : '') + (over ? L.tooMany : '')); return; }
      var f = files[i++]; status(L.reading + ' ' + i + '/' + files.length + '…');
      prepare(f).then(function (it) { items.push(it); renderList(); }).catch(function () { bad++; }).then(next);
    };
    next();
  }
  function prepare(f) {
    var it = { id: ++seq, name: f.name || ('photo-' + seq + '.jpg'), taken: null, exif: false, gps: null, phase: '', caption: '', hash: '', src: f, thumb: '' };
    var meta = (window.exifr ? window.exifr.parse(f, { tiff: true, exif: true, gps: true, xmp: false, icc: false, iptc: false, jfif: false, ihdr: false }) : Promise.resolve(null)).catch(function () { return null; });
    var hash = (window.crypto && crypto.subtle ? f.arrayBuffer().then(function (b) { return crypto.subtle.digest('SHA-256', b); }).then(hex) : Promise.resolve('')).catch(function () { return ''; });
    return Promise.all([meta, hash]).then(function (r) {
      var m = r[0] || {}; it.hash = r[1];
      var d = m.DateTimeOriginal || m.CreateDate || m.ModifyDate;
      if (d instanceof Date && !isNaN(d)) { it.taken = d; it.exif = true; } else if (f.lastModified) { it.taken = new Date(f.lastModified); }
      if (typeof m.latitude === 'number' && typeof m.longitude === 'number') it.gps = [m.latitude, m.longitude];
      return decode(f).catch(function (e) {
        if (!isHeic(f)) throw e;
        status(L.heic);
        return heicLib().then(function () { return window.heic2any({ blob: f, toType: 'image/jpeg', quality: 0.9 }); })
          .then(function (out) { it.src = Array.isArray(out) ? out[0] : out; return decode(it.src); });
      });
    }).then(function (bmp) {
      return toJpeg(bmp, 360, 0.7).then(function (t) { if (bmp.close) bmp.close(); it.thumb = URL.createObjectURL(t.blob); return it; });
    });
  }

  /* ---------- liste ---------- */
  function phaseOpts(sel) {
    var k = $('kind').value; var ps = L.phases[k] || [];
    return '<option value="">' + L.none + '</option>' + ps.map(function (p) { return '<option' + (p === sel ? ' selected' : '') + '>' + p + '</option>'; }).join('');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderList() {
    var ol = $('list'); $('count').textContent = L.count(items.length);
    ol.innerHTML = items.map(function (it, i) {
      var when = it.taken ? (it.exif ? L.taken + ' ' + fmtDate(it.taken) : '<span class="pr-warnline" title="' + esc(L.fileDate) + '">' + fmtDate(it.taken) + ' *</span>') : L.noDate;
      return '<li data-id="' + it.id + '"><img src="' + it.thumb + '" alt="" loading="lazy"><div class="pr-meta"><strong>' + L.photo + ' ' + (i + 1) + '</strong> <small>' + when + '</small>'
        + '<select class="pr-phase" aria-label="' + L.none + '">' + phaseOpts(it.phase) + '</select>'
        + '<textarea class="pr-cap" rows="2" maxlength="300" placeholder="' + esc(L.caption) + '" aria-label="' + esc(L.caption) + '">' + esc(it.caption) + '</textarea></div>'
        + '<div class="pr-act"><button type="button" data-a="up" aria-label="' + L.up + '"' + (i ? '' : ' disabled') + '>↑</button><button type="button" data-a="down" aria-label="' + L.down + '"' + (i < items.length - 1 ? '' : ' disabled') + '>↓</button><button type="button" data-a="rm" aria-label="' + L.rm + '">✕</button></div></li>';
    }).join('');
    if (items.some(function (it) { return !it.exif; })) $('count').textContent += ' · * ' + L.fileDate;
    refreshButtons();
  }
  function find(el) { var li = el.closest('li'); if (!li) return -1; var id = +li.getAttribute('data-id'); for (var i = 0; i < items.length; i++) if (items[i].id === id) return i; return -1; }
  $('list').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || busy) return; var i = find(b); if (i < 0) return; var a = b.getAttribute('data-a');
    if (a === 'rm') { URL.revokeObjectURL(items[i].thumb); items.splice(i, 1); }
    if (a === 'up' && i > 0) items.splice(i - 1, 0, items.splice(i, 1)[0]);
    if (a === 'down' && i < items.length - 1) items.splice(i + 1, 0, items.splice(i, 1)[0]);
    renderList();
  });
  $('list').addEventListener('input', function (e) { var i = find(e.target); if (i < 0) return; if (e.target.classList.contains('pr-cap')) items[i].caption = e.target.value; });
  $('list').addEventListener('change', function (e) { var i = find(e.target); if (i < 0) return; if (e.target.classList.contains('pr-phase')) items[i].phase = e.target.value; });
  $('sort').addEventListener('click', function () { items.sort(function (a, b) { return (a.taken ? +a.taken : Infinity) - (b.taken ? +b.taken : Infinity); }); renderList(); });
  $('clear').addEventListener('click', function () { items.forEach(function (it) { URL.revokeObjectURL(it.thumb); }); items = []; renderList(); status(''); });
  function refreshButtons() { $('sort').disabled = $('clear').disabled = busy || items.length < 1; $('go').disabled = busy || !items.length; }

  $('files').addEventListener('change', function (e) { addFiles(e.target.files); e.target.value = ''; });
  var drop = $('drop');
  ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('on'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('on'); }); });
  drop.addEventListener('drop', function (e) { addFiles(e.dataTransfer && e.dataTransfer.files); });
  document.addEventListener('paste', function (e) { if (e.clipboardData && e.clipboardData.files && e.clipboardData.files.length) addFiles(e.clipboardData.files); });

  /* ---------- type de rapport, logo, mémoire ---------- */
  function syncKind() { var k = $('kind').value; $('title').placeholder = L.titles[k]; Array.prototype.forEach.call(document.querySelectorAll('.pr-phase'), function (s, i) { s.innerHTML = phaseOpts(items[i] ? items[i].phase : ''); }); }
  $('kind').addEventListener('change', function () { items.forEach(function (it) { if ((L.phases[$('kind').value] || []).indexOf(it.phase) < 0) it.phase = ''; }); syncKind(); });
  function setLogo(dataUrl) {
    logo = dataUrl || null; $('logo-prev').hidden = !logo; $('logo-rm').hidden = !logo; if (logo) $('logo-prev').src = logo;
  }
  $('logo').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    decode(f).then(function (bmp) {
      var d = dims(bmp); var s = Math.min(1, 600 / Math.max(d.w, d.h)); var c = document.createElement('canvas'); c.width = Math.round(d.w * s); c.height = Math.round(d.h * s);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); setLogo(c.toDataURL('image/png')); saveMem();
    }).catch(function () { status(L.bad(1)); });
  });
  $('logo-rm').addEventListener('click', function () { setLogo(null); $('logo').value = ''; saveMem(); });
  var MEM = 'mb-photo-report-v1';
  function saveMem() { if (!$('remember').checked) return; store(MEM, { company: $('company').value, contact: $('contact').value, logo: logo && logo.length < 400000 ? logo : null, kind: $('kind').value }); }
  $('remember').addEventListener('change', function () { if (this.checked) saveMem(); else store(MEM, null); });
  ['company', 'contact'].forEach(function (k) { $(k).addEventListener('input', saveMem); });
  var mem = load(MEM);
  if (mem) { $('remember').checked = true; $('company').value = mem.company || ''; $('contact').value = mem.contact || ''; if (mem.kind) $('kind').value = mem.kind; if (mem.logo) setLogo(mem.logo); }
  syncKind();

  /* ---------- signature ---------- */
  var pad = $('signpad'); var pctx = pad.getContext('2d'); var signed = false; var drawing = false;
  $('osign').addEventListener('change', function () { $('signbox').hidden = !this.checked; });
  function pos(e) { var r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * pad.width / r.width, (e.clientY - r.top) * pad.height / r.height]; }
  pctx.lineWidth = 3; pctx.lineCap = 'round'; pctx.lineJoin = 'round'; pctx.strokeStyle = '#111';
  pad.addEventListener('pointerdown', function (e) { drawing = true; pad.setPointerCapture(e.pointerId); var p = pos(e); pctx.beginPath(); pctx.moveTo(p[0], p[1]); e.preventDefault(); });
  pad.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pos(e); pctx.lineTo(p[0], p[1]); pctx.stroke(); signed = true; e.preventDefault(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { pad.addEventListener(ev, function () { drawing = false; }); });
  $('signclear').addEventListener('click', function () { pctx.clearRect(0, 0, pad.width, pad.height); signed = false; });

  /* ---------- PDF ---------- */
  $('go').addEventListener('click', function () { if (!busy && items.length) build().catch(function (e) { busy = false; refreshButtons(); status(L.err + (e && e.message ? e.message : e)); }); });

  function build() {
    if (!window.PDFLib) return Promise.reject(new Error('pdf-lib'));
    busy = true; refreshButtons(); $('done').hidden = true;
    var P = window.PDFLib; var rgb = P.rgb;
    var per = +$('per').value; var size = $('size').value === 'a4' ? [595.28, 841.89] : [612, 792];
    var Q = { std: [1600, 0.8], light: [1100, 0.62], hd: [2400, 0.9] }[$('quality').value] || [1600, 0.8];
    var maxEdge = per === 4 ? Math.round(Q[0] * 0.65) : per === 2 ? Math.round(Q[0] * 0.85) : Q[0];
    var showDate = $('odate').checked, showGps = $('ogps').checked, annex = $('ohash').checked, wantSign = $('osign').checked, credit = $('ocredit').checked;
    var kind = $('kind').value;
    var title = $('title').value.trim() || L.titles[kind];
    var info = { company: $('company').value.trim(), contact: $('contact').value.trim(), client: $('client').value.trim(), address: $('address').value.trim(), date: fmtDay($('date').value), ref: $('ref').value.trim(), notes: $('notes').value.trim() };
    var W = size[0], H = size[1], M = 40, FOOT = 34, GAP = 14;
    var doc, font, bold, mono; var pages = [];
    var safeCache = {};
    function safe(f, s) {
      s = String(s || '').replace(/\r/g, '').replace(/[\u2028\u2029]/g, '\n').replace(/\t/g, ' ');
      var out = ''; var cps = Array.from(s); for (var i = 0; i < cps.length; i++) { var ch = cps[i]; if (ch === '\n') { out += ch; continue; } var k = f.name + ch; if (!(k in safeCache)) { try { f.encodeText(ch); safeCache[k] = true; } catch (e) { safeCache[k] = false; } } out += safeCache[k] ? ch : ''; }
      return out.replace(/ {2,}/g, ' ').replace(/ +$/gm, '');
    }
    function wrap(f, text, sz, maxW, maxLines) {
      var lines = []; safe(f, text).split('\n').forEach(function (para) {
        var words = para.split(/\s+/).filter(Boolean); var cur = '';
        if (!words.length) { lines.push(''); return; }
        words.forEach(function (w) {
          var t = cur ? cur + ' ' + w : w;
          if (f.widthOfTextAtSize(t, sz) <= maxW) { cur = t; return; }
          if (cur) lines.push(cur);
          while (f.widthOfTextAtSize(w, sz) > maxW && w.length > 1) { var k = w.length; while (k > 1 && f.widthOfTextAtSize(w.slice(0, k), sz) > maxW) k--; lines.push(w.slice(0, k)); w = w.slice(k); }
          cur = w;
        });
        lines.push(cur);
      });
      if (maxLines && lines.length > maxLines) { lines = lines.slice(0, maxLines); var l = lines[maxLines - 1]; while (l && f.widthOfTextAtSize(l + '…', sz) > maxW) l = l.slice(0, -1); lines[maxLines - 1] = l + '…'; }
      return lines;
    }
    function newPage() { var p = doc.addPage(size); pages.push(p); return p; }
    function text(p, s, x, y, sz, f, color) { p.drawText(safe(f || font, s), { x: x, y: y, size: sz, font: f || font, color: color || rgb(0.1, 0.1, 0.1) }); }

    return P.PDFDocument.create().then(function (d) {
      doc = d; doc.setTitle(title); doc.setCreator('Marge Brief'); doc.setProducer('Marge Brief — rapport photo (pdf-lib)'); if (info.company) doc.setAuthor(info.company);
      return Promise.all([doc.embedFont(P.StandardFonts.Helvetica), doc.embedFont(P.StandardFonts.HelveticaBold), doc.embedFont(P.StandardFonts.Courier)]);
    }).then(function (fs) {
      font = fs[0]; bold = fs[1]; mono = fs[2];
      return logo ? fetch(logo).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return doc.embedPng(b); }).catch(function () { return null; }) : null;
    }).then(function (logoImg) {
      /* en-tête de la première page */
      var p = newPage(); var y = H - M; var x0 = M;
      if (logoImg) { var lh = 46, lw = Math.min(140, logoImg.width * lh / logoImg.height); p.drawImage(logoImg, { x: M, y: y - lh, width: lw, height: lh }); x0 = M + lw + 14; }
      var tl = wrap(bold, title, 18, W - x0 - M, 2); tl.forEach(function (l, i) { text(p, l, x0, y - 18 - i * 21, 18, bold); });
      var yy = y - 18 - (tl.length - 1) * 21 - 16;
      if (info.company) { text(p, info.company, x0, yy, 10.5, bold); yy -= 13; }
      if (info.contact) { wrap(font, info.contact, 9.5, W - x0 - M, 2).forEach(function (l) { text(p, l, x0, yy, 9.5, font, rgb(0.3, 0.3, 0.3)); yy -= 12; }); }
      y = Math.min(yy, logoImg ? y - 46 : yy) - 10;
      p.drawLine({ start: { x: M, y: y }, end: { x: W - M, y: y }, thickness: 0.8, color: rgb(0.04, 0.48, 0.27) }); y -= 16;
      var rows = [[L.client, info.client], [L.address, info.address], [L.date, info.date], [L.ref, info.ref]].filter(function (r) { return r[1]; });
      rows.forEach(function (r) { text(p, r[0] + ' :', M, y, 9.5, bold, rgb(0.3, 0.3, 0.3)); wrap(font, r[1], 10, W - 2 * M - 80, 2).forEach(function (l) { text(p, l, M + 80, y, 10); y -= 13; }); y -= 2; });
      if (info.notes) { text(p, L.notes + ' :', M, y, 9.5, bold, rgb(0.3, 0.3, 0.3)); y -= 13; wrap(font, info.notes, 10, W - 2 * M, 8).forEach(function (l) { text(p, l, M, y, 10); y -= 13; }); }
      text(p, L.made + ' ' + fmtDate(new Date()) + ' · ' + items.length + ' ' + L.photos, M, y - 2, 8.5, font, rgb(0.45, 0.45, 0.45)); y -= 20;
      return { y: y };
    }).then(function (st) {
      /* grille de photos */
      var cols = per === 4 ? 2 : 1, rowsPer = per === 1 ? 1 : 2;
      var areaTop = H - M, areaBot = M + FOOT;
      var cellW = (W - 2 * M - (cols - 1) * GAP) / cols;
      var cellH = (areaTop - areaBot - (rowsPer - 1) * GAP) / rowsPer;
      var capH = (showGps ? 12 : 0) + (per === 4 ? 40 : 46);
      var page = pages[0], top = st.y, row = 0, col = 0;
      var firstRows = Math.floor((top - areaBot + GAP) / (cellH + GAP));
      if (firstRows < 1) { page = newPage(); top = areaTop; }
      var i = 0;
      function placeNext() {
        if (i >= items.length) return Promise.resolve({ page: page, y: top - row * (cellH + GAP) - (col ? cellH + GAP : 0) });
        var it = items[i]; var n = i + 1; i++;
        status(L.building + ' ' + n + '/' + items.length + '…');
        return decode(it.src).then(function (bmp) { return toJpeg(bmp, maxEdge, Q[1]).then(function (j) { if (bmp.close) bmp.close(); return j; }); })
          .then(function (j) { return j.blob.arrayBuffer().then(function (b) { return doc.embedJpg(b); }); })
          .then(function (img) {
            if (top - row * (cellH + GAP) - cellH < areaBot - 0.5) { page = newPage(); top = areaTop; row = 0; col = 0; }
            var x = M + col * (cellW + GAP), yTop = top - row * (cellH + GAP);
            var ih = cellH - capH, iw = cellW;
            var s = Math.min(iw / img.width, ih / img.height); var dw = img.width * s, dh = img.height * s;
            page.drawRectangle({ x: x, y: yTop - ih, width: iw, height: ih, color: rgb(0.965, 0.965, 0.955) });
            page.drawImage(img, { x: x + (iw - dw) / 2, y: yTop - ih + (ih - dh) / 2, width: dw, height: dh });
            var cy = yTop - ih - 12;
            var head = L.photo + ' ' + n + (it.phase ? ' · ' + it.phase : '') + (showDate && it.taken ? ' · ' + fmtDate(it.taken) + (it.exif ? '' : ' *') : '');
            text(page, wrap(bold, head, 9, cellW, 1)[0], x, cy, 9, bold); cy -= 11;
            if (showGps && it.gps) { text(page, L.gps + ' ' + it.gps[0].toFixed(5) + ', ' + it.gps[1].toFixed(5), x, cy, 8, font, rgb(0.35, 0.35, 0.35)); cy -= 11; }
            if (it.caption) wrap(font, it.caption, 9, cellW, per === 4 ? 2 : 3).forEach(function (l) { text(page, l, x, cy, 9, font, rgb(0.2, 0.2, 0.2)); cy -= 11; });
            col++; if (col >= cols) { col = 0; row++; }
            return placeNext();
          });
      }
      return placeNext();
    }).then(function (end) {
      /* signature */
      if (!wantSign) return;
      var name = $('signname').value.trim(); var boxH = 110; var page = end.page; var y = end.y - 10;
      if (y - boxH < M + FOOT) { page = newPage(); y = H - M; }
      page.drawRectangle({ x: M, y: y - boxH, width: 260, height: boxH, borderColor: rgb(0.6, 0.6, 0.6), borderWidth: 0.8 });
      text(page, L.sign + (name ? ' — ' + L.signed + ' : ' + name : ''), M + 8, y - 14, 9, bold);
      text(page, fmtDate(new Date()), M + 8, y - boxH + 8, 8, font, rgb(0.4, 0.4, 0.4));
      if (!signed) return;
      return new Promise(function (ok) { pad.toBlob(ok, 'image/png'); }).then(function (b) { return b.arrayBuffer(); }).then(function (buf) { return doc.embedPng(buf); }).then(function (png) {
        var w = 240, h = w * png.height / png.width; if (h > boxH - 34) { h = boxH - 34; w = h * png.width / png.height; }
        page.drawImage(png, { x: M + 10, y: y - 22 - h, width: w, height: h });
      });
    }).then(function () {
      /* annexe des empreintes */
      if (!annex || !items.some(function (it) { return it.hash; })) return;
      var page = newPage(); var y = H - M;
      text(page, L.annex, M, y - 14, 13, bold); y -= 30;
      wrap(font, L.annexNote, 9, W - 2 * M, 3).forEach(function (l) { text(page, l, M, y, 9, font, rgb(0.3, 0.3, 0.3)); y -= 11; }); y -= 8;
      var cx = [M, M + 26, M + 170, M + 262];
      var headRow = function () { L.cols.forEach(function (c, k) { text(page, c, cx[k], y, 8.5, bold); }); y -= 4; page.drawLine({ start: { x: M, y: y }, end: { x: W - M, y: y }, thickness: 0.5, color: rgb(0.7, 0.7, 0.7) }); y -= 11; };
      headRow();
      items.forEach(function (it, k) {
        if (y < M + FOOT + 12) { page = newPage(); y = H - M - 10; headRow(); }
        text(page, String(k + 1), cx[0], y, 8);
        text(page, wrap(font, it.name, 8, cx[2] - cx[1] - 6, 1)[0], cx[1], y, 8);
        text(page, it.taken ? fmtDate(it.taken) + (it.exif ? '' : ' *') : '—', cx[2], y, 8);
        var hsz = 6.2; var hw = mono.widthOfTextAtSize(it.hash || '—', hsz); var maxw = W - M - cx[3];
        if (hw <= maxw) text(page, it.hash || '—', cx[3], y, hsz, mono); else { text(page, it.hash.slice(0, 32), cx[3], y + 3.5, hsz, mono); text(page, it.hash.slice(32), cx[3], y - 3.5, hsz, mono); }
        y -= 14;
      });
      if (items.some(function (it) { return !it.exif; })) { y -= 4; wrap(font, '* ' + L.fileDate, 8, W - 2 * M, 2).forEach(function (l) { text(page, l, M, y, 8, font, rgb(0.4, 0.4, 0.4)); y -= 10; }); }
    }).then(function () {
      /* pieds de page */
      var n = pages.length; var g = rgb(0.45, 0.45, 0.45);
      pages.forEach(function (p, k) {
        p.drawLine({ start: { x: M, y: M + 14 }, end: { x: W - M, y: M + 14 }, thickness: 0.4, color: rgb(0.8, 0.8, 0.8) });
        var left = wrap(font, title + (info.company ? ' · ' + info.company : ''), 8, W / 2 - M, 1)[0];
        text(p, left, M, M + 2, 8, font, g);
        var pg = L.page + ' ' + (k + 1) + ' ' + L.of + ' ' + n; text(p, pg, W - M - font.widthOfTextAtSize(pg, 8), M + 2, 8, font, g);
        if (credit) { var c = safe(font, L.credit); text(p, c, (W - font.widthOfTextAtSize(c, 6.5)) / 2, M - 10, 6.5, font, rgb(0.6, 0.6, 0.6)); }
      });
      status(L.saving);
      return doc.save();
    }).then(function (bytes) {
      var name = (L.file + '-' + (title.toLowerCase().normalize ? title.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '') : title.toLowerCase()).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '-' + new Date().toISOString().slice(0, 10)).replace(/-+/g, '-') + '.pdf';
      var blob = new Blob([bytes], { type: 'application/pdf' });
      if (lastUrl) URL.revokeObjectURL(lastUrl); lastUrl = URL.createObjectURL(blob);
      try { lastFile = new File([blob], name, { type: 'application/pdf' }); } catch (e) { lastFile = null; }
      var a = $('dl'); a.href = lastUrl; a.download = name; $('done').hidden = false;
      $('share').hidden = !(lastFile && navigator.canShare && navigator.canShare({ files: [lastFile] }));
      a.click();
      busy = false; refreshButtons(); status(L.done(items.length, kb(blob.size)));
    });
  }
  $('share').addEventListener('click', function () { if (lastFile && navigator.share) navigator.share({ files: [lastFile], title: lastFile.name }).catch(function () { }); });
})();
