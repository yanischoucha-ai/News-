/* Outils fichiers (vidéo, image, PDF) : socle commun. Tout se passe dans le navigateur, aucun fichier n'est envoyé. */
(function () {
  var root = document.querySelector('[data-ft]');
  var fr = (document.documentElement.lang || 'fr').slice(0, 2) === 'fr';
  var FT = window.FT = { root: root, fr: fr, t: function (a, b) { return fr ? a : b; } };
  FT.$ = function (s, r) { return (r || root || document).querySelector(s); };
  FT.$$ = function (s, r) { return Array.prototype.slice.call((r || root || document).querySelectorAll(s)); };
  FT.el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  FT.num = function (n, d) { return n.toLocaleString(fr ? 'fr-FR' : 'en-US', { maximumFractionDigits: d == null ? 1 : d }); };
  FT.size = function (b) {
    if (b >= 1e9) return FT.num(b / 1e9, 2) + (fr ? ' Go' : ' GB');
    if (b >= 1e6) return FT.num(b / 1e6, b < 1e7 ? 2 : 1) + (fr ? ' Mo' : ' MB');
    return FT.num(Math.max(1, b / 1e3), 0) + (fr ? ' Ko' : ' KB');
  };
  FT.time = function (s) { s = Math.round(s); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x; };
  FT.gain = function (a, b) { return Math.round((1 - b / a) * 100); };
  FT.pc = fr ? ' %' : '%';
  FT.base = function (n) { return (n || 'fichier').replace(/\.[^.]+$/, '').slice(0, 80) || 'fichier'; };
  FT.tick = function () { return new Promise(function (r) { setTimeout(r, 0); }); };
  var loaded = {};
  FT.load = function (src) {
    return loaded[src] || (loaded[src] = new Promise(function (ok, ko) {
      var s = document.createElement('script'); s.src = src; s.onload = ok;
      s.onerror = function () { delete loaded[src]; ko(new Error('load')); }; document.head.appendChild(s);
    }));
  };
  FT.msg = function (txt, bad) { var m = FT.$('.ft-msg'); if (!m) return; m.textContent = txt || ''; m.hidden = !txt; m.classList.toggle('is-bad', !!bad); };
  FT.progress = function (p, txt) {
    var b = FT.$('.ft-prog'); if (!b) return; b.hidden = p == null; if (p == null) return;
    b.querySelector('progress').value = p; b.querySelector('span').textContent = txt || Math.round(p * 100) + FT.pc;
  };
  FT.save = function (blob, name) {
    var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  };
  FT.canShare = function (files) { try { return /Android|iPhone|iPad|Macintosh.*Mobile/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: files }); } catch (e) { return false; } };
  /* Boutons télécharger / partager d'un résultat. */
  FT.actions = function (blob, name, label) {
    var w = FT.el('div', 'ft-acts'), b = FT.el('button', 'pr-primary', label || FT.t('Télécharger', 'Download')); b.type = 'button';
    b.onclick = function () { FT.save(blob, name); }; w.appendChild(b);
    var f; try { f = new File([blob], name, { type: blob.type }); } catch (e) {}
    if (f && FT.canShare([f])) { var s = FT.el('button', '', FT.t('Partager', 'Share')); s.type = 'button'; s.onclick = function () { navigator.share({ files: [f] }).catch(function () {}); }; w.appendChild(s); }
    return w;
  };
  /* Zone de dépôt : clic, glisser-déposer, coller. */
  FT.drop = function (cb) {
    var z = FT.$('.pr-drop'), i = z.querySelector('input');
    var go = function (l) { l = Array.prototype.slice.call(l || []); if (l.length) cb(l); };
    i.addEventListener('change', function () { go(i.files); i.value = ''; });
    ['dragenter', 'dragover'].forEach(function (e) { z.addEventListener(e, function (v) { v.preventDefault(); z.classList.add('on'); }); });
    ['dragleave', 'drop'].forEach(function (e) { z.addEventListener(e, function (v) { v.preventDefault(); z.classList.remove('on'); }); });
    z.addEventListener('drop', function (e) { go(e.dataTransfer.files); });
    document.addEventListener('paste', function (e) { if (e.clipboardData && e.clipboardData.files.length) go(e.clipboardData.files); });
    if (location.hash === '#f') FT.take().then(function (l) { history.replaceState(null, '', location.pathname); go(l); }).catch(function () {});
  };
  FT.val = function (name) { var e = FT.$('[name="' + name + '"]:checked') || FT.$('[name="' + name + '"]'); return e ? (e.type === 'checkbox' ? e.checked : e.value) : ''; };
  FT.wake = function () { var l = null; if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (x) { l = x; }).catch(function () {}); return function () { if (l) l.release().catch(function () {}); }; };
  /* Passage de fichiers d'une page à l'autre, sur l'appareil (IndexedDB), effacé dès la lecture. */
  function db() { return new Promise(function (ok, ko) { var r = indexedDB.open('mb-ft', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ko(r.error); }; }); }
  FT.stash = function (files) { return db().then(function (d) { return new Promise(function (ok, ko) { var t = d.transaction('f', 'readwrite'); t.objectStore('f').put({ at: Date.now(), files: files }, 'x'); t.oncomplete = ok; t.onerror = t.onabort = function () { ko(t.error); }; }); }); };
  FT.take = function () { return db().then(function (d) { return new Promise(function (ok, ko) { var t = d.transaction('f', 'readwrite'), s = t.objectStore('f'), g = s.get('x'), v = []; g.onsuccess = function () { if (g.result && Date.now() - g.result.at < 6e5) v = g.result.files; s.delete('x'); }; t.oncomplete = function () { ok(v); }; t.onerror = function () { ko(t.error); }; }); }); };
  /* ZIP sans recompression (images et PDF sont déjà compressés). */
  var CRC; function crc(u) { if (!CRC) { CRC = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c; } } var x = -1; for (var i = 0; i < u.length; i++) x = CRC[(x ^ u[i]) & 255] ^ (x >>> 8); return (x ^ -1) >>> 0; }
  FT.zip = async function (list) {
    var parts = [], dir = [], off = 0, seen = {}, enc = new TextEncoder(), d = new Date();
    var dt = ((d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate()), tm = (d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1);
    for (var i = 0; i < list.length; i++) {
      var n = list[i].name; if (seen[n]) { var k = 2; while (seen[n.replace(/(\.[^.]+)$/, '-' + k + '$1')]) k++; n = n.replace(/(\.[^.]+)$/, '-' + k + '$1'); } seen[n] = 1;
      var u = new Uint8Array(await list[i].blob.arrayBuffer()), nb = enc.encode(n), c = crc(u);
      var mk = function (sig, extra) { var b = new DataView(new ArrayBuffer(extra)); b.setUint32(0, sig, true); return b; };
      var h = mk(0x04034b50, 30); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint16(10, tm, true); h.setUint16(12, dt, true); h.setUint32(14, c, true); h.setUint32(18, u.length, true); h.setUint32(22, u.length, true); h.setUint16(26, nb.length, true);
      var e = mk(0x02014b50, 46); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint16(8, 0x800, true); e.setUint16(12, tm, true); e.setUint16(14, dt, true); e.setUint32(16, c, true); e.setUint32(20, u.length, true); e.setUint32(24, u.length, true); e.setUint16(28, nb.length, true); e.setUint32(42, off, true);
      parts.push(h.buffer, nb, u); dir.push(e.buffer, nb); off += 30 + nb.length + u.length;
    }
    var ds = dir.reduce(function (a, b) { return a + b.byteLength; }, 0), z = new DataView(new ArrayBuffer(22));
    z.setUint32(0, 0x06054b50, true); z.setUint16(8, list.length, true); z.setUint16(10, list.length, true); z.setUint32(12, ds, true); z.setUint32(16, off, true);
    return new Blob(parts.concat(dir, [z.buffer]), { type: 'application/zip' });
  };
  /* Lecture d'une image, HEIC compris (Safari lit le HEIC ; ailleurs, décodeur chargé à la demande). */
  FT.isHeic = function (f) { return /\.(heic|heif)$/i.test(f.name) || /hei[cf]/.test(f.type); };
  function img(blob) { return new Promise(function (ok, ko) { var u = URL.createObjectURL(blob), i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { URL.revokeObjectURL(u); ko(new Error('decode')); }; i.src = u; }); }
  FT.image = async function (f) {
    try { return await img(f); } catch (e) {
      if (!FT.isHeic(f)) throw e;
      await FT.load('/assets/vendor/heic2any-0.0.4.min.js');
      var b = await window.heic2any({ blob: f, toType: 'image/jpeg', quality: .95 }); return img(Array.isArray(b) ? b[0] : b);
    }
  };
  FT.free = function (i) { if (i && i.src) URL.revokeObjectURL(i.src); };
  /* Réduction par paliers de moitié : plus net qu'un seul grand saut. */
  FT.canvas = function (src, sw, sh, w, h, bg) {
    var cur = src, cw = sw, ch = sh;
    for (;;) {
      var last = cw / 2 <= w, nw = last ? w : Math.round(cw / 2), nh = last ? h : Math.round(ch / 2);
      var c = document.createElement('canvas'); c.width = nw; c.height = nh; var x = c.getContext('2d');
      if (!x) throw new Error('canvas'); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, nw, nh); }
      x.imageSmoothingQuality = 'high'; x.drawImage(cur, 0, 0, nw, nh); if (cur !== src) cur.width = 0; if (last) return c; cur = c; cw = nw; ch = nh;
    }
  };
  FT.blob = function (c, type, q) { return new Promise(function (ok, ko) { c.toBlob(function (b) { b ? ok(b) : ko(new Error('encode')); }, type, q); }); };
  FT.pdfjs = async function () {
    var V = '/assets/vendor/pdfjs-6.5.438/', m = await import(V + 'pdf.min.mjs'); m.GlobalWorkerOptions.workerSrc = V + 'pdf.worker.min.mjs';
    return { open: function (data) { return m.getDocument({ data: data, cMapUrl: V + 'cmaps/', cMapPacked: true, standardFontDataUrl: V + 'standard_fonts/', wasmUrl: V + 'wasm/', iccUrl: V + 'iccs/' }).promise; } };
  };
  FT.page = async function (p, scale) {
    var v = p.getViewport({ scale: scale }), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(v.width)); c.height = Math.max(1, Math.round(v.height));
    await p.render({ canvas: c, viewport: v, background: '#fff' }).promise; return c;
  };
})();
