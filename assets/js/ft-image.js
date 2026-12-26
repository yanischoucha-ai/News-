/* Compresser / convertir des images. */
(function () {
  var FT = window.FT, t = FT.t, conv = FT.root.getAttribute('data-ft') === 'imgconv', files = [], out = [], run = 0, timer;
  var EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }, list = FT.$('.ft-list'), all = FT.$('.ft-all');
  async function png(c, colors) {
    await FT.load('/assets/vendor/pako-deflate-1.0.11.min.js'); await FT.load('/assets/vendor/upng-2.1.0.js');
    var d = c.getContext('2d').getImageData(0, 0, c.width, c.height); await FT.tick();
    return new Blob([window.UPNG.encode([d.data.buffer], c.width, c.height, colors)], { type: 'image/png' });
  }
  async function one(f, o) {
    var i = await FT.image(f), sw = i.naturalWidth, sh = i.naturalHeight; if (!sw) throw new Error('decode');
    if (o.sq && sw !== sh) { /* carré centré, sans agrandir */ var sd = Math.min(sw, sh), cq = document.createElement('canvas'); cq.width = cq.height = sd; cq.getContext('2d').drawImage(i, (sw - sd) / 2, (sh - sd) / 2, sd, sd, 0, 0, sd, sd); FT.free(i); i = cq; sw = sh = sd; }
    var src = f.type === 'image/png' ? 'image/png' : f.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
    var type = o.fmt === 'same' ? src : o.fmt, k = Math.min(1, o.max ? o.max / Math.max(sw, sh) : 1), b, w, h;
    try {
      for (var n = 0; n < 14; n++) {
        w = Math.max(1, Math.round(sw * k)); h = Math.max(1, Math.round(sh * k));
        var c; try { c = FT.canvas(i, sw, sh, w, h, type === 'image/jpeg' ? '#fff' : ''); b = null;
          if (type === 'image/png') b = conv && !o.target ? await FT.blob(c, type) : await png(c, o.target ? 128 : o.q >= .85 ? 0 : 256);
          else if (!o.target) b = await FT.blob(c, type, o.q);
          else { var lo = .3, hi = .92, best = null; b = await FT.blob(c, type, hi); if (b.size > o.target) { for (var s = 0; s < 6; s++) { var m = (lo + hi) / 2, x = await FT.blob(c, type, m); if (x.size <= o.target) { best = x; lo = m; } else { hi = m; b = x; } } if (best) b = best; } }
          c.width = 0;
          if (b.type !== type) { type = 'image/jpeg'; continue; }
        } catch (e) { if (c) c.width = 0; if (sw * k * sh * k < 4e6) throw e; k *= .7; continue; }
        if (!o.target || b.size <= o.target) break;
        k *= Math.max(.5, Math.min(.9, Math.sqrt(o.target / b.size) * .97));
      }
    } finally { FT.free(i); }
    var keep = !conv && b.size >= f.size && k === 1 && type === src && !FT.isHeic(f) && !o.sq;
    return { blob: keep ? f : b, kept: keep, over: !!o.target && b.size > o.target && !(keep && f.size <= o.target), w: keep ? sw : w, h: keep ? sh : h, name: FT.base(f.name) + (conv ? '' : '-' + t('compresse', 'compressed')) + '.' + (keep ? (f.name.split('.').pop() || EXT[type]) : EXT[type]) };
  }
  function opts() {
    var m = FT.val('mode'), kb = parseFloat(FT.val('kb'));
    return { sq: FT.val('crop') === 'sq', fmt: FT.val('fmt') || 'same', max: parseInt(FT.val('max'), 10) || 0, q: parseFloat(conv ? (FT.val('q') || .9) : (m && m !== 'kb' ? m : .72)), target: m === 'kb' && kb > 0 ? kb * 1000 : 0 };
  }
  async function go() {
    var id = ++run, o = opts(); out = []; list.textContent = ''; all.textContent = ''; FT.msg(''); if (!files.length) return;
    var kb = FT.$('.ft-kb'); if (kb) kb.hidden = FT.val('mode') !== 'kb';
    for (var n = 0; n < files.length; n++) {
      var f = files[n], li = FT.el('li', 'ft-row'), th = FT.el('span', 'ft-th'), md = FT.el('span', 'ft-md'); md.appendChild(FT.el('b', '', f.name)); var sm = FT.el('small', '', t('En cours…', 'Working…')); md.appendChild(sm); li.appendChild(th); li.appendChild(md); list.appendChild(li);
      FT.progress(n / files.length, (n + 1) + ' / ' + files.length); await FT.tick();
      try {
        var r = await one(f, o); if (id !== run) return; out.push(r);
        var im = new Image(); im.alt = ''; im.src = URL.createObjectURL(r.blob); th.appendChild(im);
        var g = FT.gain(f.size, r.blob.size); sm.textContent = FT.size(f.size) + ' → ' + FT.size(r.blob.size) + ' · ' + r.w + ' × ' + r.h + ' px';
        if (r.kept) sm.textContent = FT.size(f.size) + ' · ' + t('déjà bien compressée, fichier d’origine gardé', 'already well compressed, original kept');
        else if (g > 0) md.appendChild(FT.el('span', 'ft-gain', '−' + g + FT.pc));
        if (!conv && FT.isHeic(f) && g < 0) md.appendChild(FT.el('small', '', t('Le HEIC est déjà très compressé : cette copie JPG s’ouvre partout mais pèse plus lourd. Pour l’alléger, choisissez WebP, « Forte » ou un poids maximum.', 'HEIC is already tightly compressed: this JPG copy opens anywhere but is heavier. To shrink it, pick WebP, “Strong” or a maximum size.')));
        if (r.over) md.appendChild(FT.el('small', 'pr-warnline', t('Poids demandé impossible à atteindre pour cette image.', 'This image could not reach the size you asked for.')));
        li.appendChild(FT.actions(r.blob, r.name));
      } catch (e) { if (id !== run) return; sm.textContent = t('Image illisible par ce navigateur.', 'This browser cannot read this image.'); sm.className = 'pr-warnline'; }
    }
    FT.progress(null);
    if (out.length > 1) {
      var a = files.reduce(function (x, f) { return x + f.size; }, 0), z = out.reduce(function (x, r) { return x + r.blob.size; }, 0), b = FT.el('button', 'pr-primary', t('Tout télécharger (ZIP, ', 'Download all (ZIP, ') + FT.size(z) + ')'); b.type = 'button';
      b.onclick = async function () { b.disabled = true; try { FT.save(await FT.zip(out), 'images-' + t('marge-brief', 'marge-brief') + '.zip'); } finally { b.disabled = false; } };
      all.appendChild(b); if (!conv && a > z) all.appendChild(FT.el('span', 'ft-gain', '−' + FT.gain(a, z) + FT.pc));
    }
  }
  function add(l) {
    var ok = l.filter(function (f) { return /^image\//.test(f.type) || FT.isHeic(f); }); if (!ok.length) return FT.msg(t('Choisissez des images (JPG, PNG, WebP, HEIC).', 'Choose images (JPG, PNG, WebP, HEIC).'), true);
    files = files.concat(ok).slice(0, 60); FT.$('.ft-after').hidden = false; go();
  }
  var pk = parseFloat(new URLSearchParams(location.search).get('kb')); if (!conv && pk > 0) { FT.$('[name=mode][value=kb]').checked = true; FT.$('[name=kb]').value = pk; FT.$('.ft-kb').hidden = false; }
  FT.drop(add);
  FT.$('.ft-opts').addEventListener('input', function () { clearTimeout(timer); var kb = FT.$('.ft-kb'); if (kb) kb.hidden = FT.val('mode') !== 'kb'; timer = setTimeout(go, 450); });
  FT.$('.ft-clear').onclick = function () { run++; files = []; out = []; list.textContent = ''; all.textContent = ''; FT.progress(null); FT.msg(''); FT.$('.ft-after').hidden = true; };
})();
