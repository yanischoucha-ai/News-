/* Compresser un PDF, fusionner / organiser des PDF, PDF en images. pdf-lib (MIT) et PDF.js (Apache-2.0). */
(function () {
  var FT = window.FT, t = FT.t, kind = FT.root.getAttribute('data-ft'), res = FT.$('.ft-res'), LIB = '/assets/vendor/pdf-lib-1.17.1.min.js';
  var isPdf = function (f) { return f.type === 'application/pdf' || /\.pdf$/i.test(f.name); };
  var bytes = async function (f) { return new Uint8Array(await f.arrayBuffer()); };
  function fail(e) {
    var m = String(e && (e.name + ' ' + e.message)); console.error(e);
    FT.msg(/encrypt|password/i.test(m) ? t('Ce PDF est protégé par un mot de passe ou contre la modification. Retirez la protection dans l’application d’origine, puis réessayez.', 'This PDF is protected by a password or against editing. Remove the protection in the original app, then try again.') : /^Error load/.test(m) ? t('Chargement impossible, vérifiez votre connexion.', 'Could not load, check your connection.') : t('Ce PDF n’a pas pu être lu. Il est peut-être abîmé.', 'This PDF could not be read. It may be damaged.'), true);
  }
  function summary(a, b) { var h = FT.el('p', 'ft-sum'); h.appendChild(FT.el('b', '', FT.size(a) + ' → ' + FT.size(b))); if (b < a) h.appendChild(FT.el('span', 'ft-gain', '−' + FT.gain(a, b) + FT.pc)); return h; }

  if (kind === 'pdfcomp') (function () {
    var LEV = { light: [2200, .8], std: [1500, .68], strong: [1000, .52], low: [750, .42] }, file, run = 0;
    /* Lignes PNG d'une image Flate (prédicteurs 10 à 15). */
    function unpng(u, w, h, n) {
      var row = w * n, o = new Uint8Array(row * h), p = 0; if (u.length < (row + 1) * h) return null;
      for (var y = 0; y < h; y++) { var f = u[p++]; for (var x = 0; x < row; x++) { var i = y * row + x, a = x >= n ? o[i - n] : 0, b = y ? o[i - row] : 0, c = x >= n && y ? o[i - row - n] : 0, v = u[p++], r;
        if (f === 0) r = v; else if (f === 1) r = v + a; else if (f === 2) r = v + b; else if (f === 3) r = v + ((a + b) >> 1); else { var q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); r = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); } o[i] = r; } }
      return o;
    }
    /* Retire l'EXIF : dans un PDF, l'orientation de l'appareil photo ne compte pas. */
    function noexif(u) {
      var k = [u.subarray(0, 2)], i = 2;
      while (i + 4 < u.length && u[i] === 255 && u[i + 1] !== 218) { var n = 2 + (u[i + 2] << 8 | u[i + 3]); if (u[i + 1] !== 225) k.push(u.subarray(i, i + n)); i += n; }
      k.push(u.subarray(i)); return new Blob(k, { type: 'image/jpeg' });
    }
    /* Firefox refuse certains JPEG dans createImageBitmap mais les lit dans une balise image. */
    async function bitmap(b) { try { return await createImageBitmap(b); } catch (e) { var i = await FT.image(new File([b], 'x.jpg', { type: b.type })), c = FT.canvas(i, i.naturalWidth, i.naturalHeight, i.naturalWidth, i.naturalHeight); FT.free(i); c.close = function () { c.width = 0; }; return c; } }
    async function images(P, doc, lev, id) {
      var N = P.PDFName, ctx = doc.context, l = ctx.enumerateIndirectObjects().filter(function (e) { return e[1] instanceof P.PDFRawStream && e[1].dict.lookup(N.of('Subtype')) === N.of('Image'); }), max = lev[0], q = lev[1];
      for (var k = 0; k < l.length; k++) {
        if (id !== run) return; FT.progress(.1 + .8 * k / l.length, t('Image ', 'Image ') + (k + 1) + ' / ' + l.length); await FT.tick();
        try {
          var s = l[k][1], d = s.dict, g = function (n) { return d.lookup(N.of(n)); }, f = g('Filter'), w = g('Width').asNumber(), h = g('Height').asNumber(), src;
          var raw = s.contents;
          if (f instanceof P.PDFArray) { var z0 = f.size(), pre = []; for (var y0 = 0; y0 < z0 - 1; y0++) pre.push(f.lookup(y0)); f = z0 ? f.lookup(z0 - 1) : null; if (pre.length) raw = P.decodePDFRawStream(P.PDFRawStream.of(ctx.obj({ Filter: pre }), raw)).decode(); }
          if (!f || w * h < 6000 || g('ImageMask') || g('Decode') || g('Mask') instanceof P.PDFArray || (g('BitsPerComponent') && g('BitsPerComponent').asNumber() !== 8)) continue;
          var cs = g('ColorSpace'), n = cs === N.of('DeviceRGB') || cs === N.of('CalRGB') ? 3 : cs === N.of('DeviceGray') ? 1 : 0;
          if (cs instanceof P.PDFArray && cs.lookup(0) === N.of('ICCBased')) n = cs.lookup(1).dict.lookup(N.of('N')).asNumber();
          if (n !== 1 && n !== 3) continue;
          if (f === N.of('DCTDecode')) { src = await bitmap(noexif(raw)); if (src.width !== w || src.height !== h) { src.close(); continue; } }
          else if (f === N.of('FlateDecode')) {
            var dp = g('DecodeParms'); if (dp instanceof P.PDFArray) dp = dp.size() ? dp.lookup(dp.size() - 1) : null; var pr = dp && dp.lookup ? dp.lookup(N.of('Predictor')) : null, u = P.decodePDFRawStream(P.PDFRawStream.of(ctx.obj({ Filter: 'FlateDecode' }), raw)).decode();
            pr = pr ? pr.asNumber() : 1; if (pr >= 10) u = unpng(u, w, h, n); else if (pr !== 1) continue; if (!u || u.length < w * h * n) continue;
            var im = new ImageData(w, h), z = im.data; for (var a = 0, b = 0; a < z.length; a += 4, b += n) { z[a] = u[b]; z[a + 1] = n === 3 ? u[b + 1] : u[b]; z[a + 2] = n === 3 ? u[b + 2] : u[b]; z[a + 3] = 255; } src = await createImageBitmap(im);
          } else continue;
          var r = Math.min(1, max / Math.max(w, h)), nw = Math.max(1, Math.round(w * r)), nh = Math.max(1, Math.round(h * r)), c = FT.canvas(src, w, h, nw, nh, '#fff'); src.close();
          var j = await FT.blob(c, 'image/jpeg', q); c.width = 0; if (j.size > s.contents.length * .93) continue;
          var nd = d.clone(ctx); ['DecodeParms', 'Length', 'Intent'].forEach(function (x) { nd.delete(N.of(x)); });
          nd.set(N.of('Filter'), N.of('DCTDecode')); nd.set(N.of('ColorSpace'), N.of('DeviceRGB')); nd.set(N.of('BitsPerComponent'), P.PDFNumber.of(8)); nd.set(N.of('Width'), P.PDFNumber.of(nw)); nd.set(N.of('Height'), P.PDFNumber.of(nh));
          ctx.assign(l[k][0], P.PDFRawStream.of(nd, new Uint8Array(await j.arrayBuffer())));
        } catch (e) { /* image laissée telle quelle */ }
      }
    }
    async function raster(P, data, id, dpi, q) {
      var js = await FT.pdfjs(), src = await js.open(data.slice()), out = await P.PDFDocument.create();
      try { for (var n = 1; n <= src.numPages; n++) {
        if (id !== run) return null; FT.progress((n - 1) / src.numPages, 'Page ' + n + ' / ' + src.numPages); var p = await src.getPage(n), v = p.getViewport({ scale: 1 }), c = await FT.page(p, Math.min((dpi || 110) / 72, 3000 / Math.max(v.width, v.height)));
        var j = await out.embedJpg(await bytes(await FT.blob(c, 'image/jpeg', q || .55))); c.width = 0; out.addPage([v.width, v.height]).drawImage(j, { x: 0, y: 0, width: v.width, height: v.height }); p.cleanup();
      } } finally { src.loadingTask.destroy(); }
      return out.save({ useObjectStreams: true });
    }
    async function go() {
      if (!file) return; var id = ++run, L = FT.val('level'); res.textContent = ''; FT.msg(''); FT.progress(.03, t('Lecture…', 'Reading…'));
      try {
        await FT.load(LIB); var P = window.PDFLib, data = await bytes(file), doc = await P.PDFDocument.load(data, { updateMetadata: false }), o, np = doc.getPageCount();
        var signed = doc.context.enumerateIndirectObjects().some(function (e) { return e[1] instanceof P.PDFDict && e[1].has(P.PDFName.of('ByteRange')); });
        var goal = L === 'goal' ? parseFloat(FT.val('mb')) * 1e6 : 0, asImg = L === 'max';
        if (L === 'goal') {
          if (!(goal > 0)) { FT.progress(null); return FT.msg(t('Indiquez un poids en Mo.', 'Enter a size in MB.'), true); }
          if (file.size <= goal) { FT.progress(null); return FT.msg(t('Ce PDF pèse déjà ', 'This PDF is already ') + FT.size(file.size) + t(' : il passe sous la limite sans rien changer.', ': it fits under the limit as is.')); }
          /* D'abord les images seules (texte gardé), de plus en plus fort ; les pages en image en dernier recours. */
          var ks = ['light', 'std', 'strong', 'low'], x, best = null;
          for (x = 0; x < ks.length; x++) { if (x) doc = await P.PDFDocument.load(data, { updateMetadata: false }); await images(P, doc, LEV[ks[x]], id); if (id !== run) return; o = await doc.save({ useObjectStreams: true, objectsPerTick: 200 }); if (!best || o.length < best.length) best = o; if (o.length <= goal) break; }
          if (o.length > goal) { var ds = [[130, .55], [110, .48], [92, .42], [75, .36]]; for (x = 0; x < ds.length; x++) { o = await raster(P, data, id, ds[x][0], ds[x][1]); if (!o || id !== run) return; asImg = true; if (o.length <= goal) break; } if (o.length > goal && best.length <= o.length) { o = best; asImg = false; } }
        } else if (L === 'max') o = await raster(P, data, id); else { await images(P, doc, LEV[L], id); if (id !== run) return; FT.progress(.93, t('Écriture du PDF…', 'Writing the PDF…')); await FT.tick(); o = await doc.save({ useObjectStreams: true, objectsPerTick: 200 }); }
        if (id !== run) return; FT.progress(null); var small = o.length < file.size * .98, b = new Blob([o], { type: 'application/pdf' });
        if (!small) { FT.msg(L === 'max' ? t('Ce PDF est déjà plus léger que des pages en image : gardez l’original ou choisissez un autre niveau.', 'This PDF is already lighter than page images: keep the original or pick another level.') : t('Ce PDF est déjà bien compressé : il contient surtout du texte ou des images légères. Le niveau « Maximale » peut aider pour un document scanné.', 'This PDF is already well compressed: it is mostly text or light images. The “Maximum” level can help with a scanned document.')); return; }
        res.appendChild(summary(file.size, b.size)); res.appendChild(FT.el('p', 'calc-small', np + ' page' + (np > 1 ? 's' : '') + ' · ' + (asImg ? t('pages converties en images, texte non sélectionnable', 'pages turned into images, text not selectable') : t('texte et liens conservés', 'text and links kept'))));
        if (goal && b.size > goal) res.appendChild(FT.el('p', 'pr-warnline', t('Impossible de descendre sous ', 'Could not get under ') + FT.size(goal) + t(' en restant lisible. Séparez le document en plusieurs fichiers avec l’outil « Fusionner des PDF ».', ' and stay readable. Split the document into several files with the “Merge PDFs” tool.')));
        else if (goal && asImg) res.appendChild(FT.el('p', 'pr-warnline', t('Relisez le fichier avant de l’envoyer : les petits caractères ont pu perdre en netteté.', 'Check the file before you send it: small print may be less sharp.')));
        if (signed) res.appendChild(FT.el('p', 'pr-warnline', t('Ce PDF porte une signature électronique : elle n’est plus valable dans la version compressée. Gardez l’original.', 'This PDF carries a digital signature: it is no longer valid in the compressed copy. Keep the original.')));
        res.appendChild(FT.actions(b, FT.base(file.name) + '-' + t('compresse', 'compressed') + '.pdf'));
      } catch (e) { if (id === run) { FT.progress(null); fail(e); } }
    }
    FT.drop(function (l) { var f = l.filter(isPdf)[0]; if (!f) return FT.msg(t('Choisissez un fichier PDF.', 'Choose a PDF file.'), true); file = f; FT.$('.ft-after').hidden = false; FT.$('.ft-file').textContent = f.name + ' · ' + FT.size(f.size); go(); });
    var sync = function () { FT.$('.ft-custom').hidden = FT.val('level') !== 'goal'; }, tm, pm = parseFloat(new URLSearchParams(location.search).get('mb'));
    if (pm > 0) { FT.$('[name=level][value=goal]').checked = true; FT.$('[name=mb]').value = pm; } sync();
    FT.$('.ft-opts').addEventListener('input', function () { sync(); clearTimeout(tm); tm = setTimeout(go, 500); });
  })();

  if (kind === 'pdfjpg') (function () {
    var file, run = 0, list = FT.$('.ft-pages');
    async function go() {
      if (!file) return; var id = ++run, out = [], png = FT.val('fmt') === 'png', dpi = parseInt(FT.val('dpi'), 10), all = FT.$('.ft-all'); list.textContent = ''; all.textContent = ''; FT.msg(''); FT.progress(0, t('Lecture…', 'Reading…'));
      try {
        var js = await FT.pdfjs(), d = await js.open(await bytes(file)), pad = String(d.numPages).length;
        try { for (var n = 1; n <= d.numPages; n++) {
          if (id !== run) return; FT.progress((n - 1) / d.numPages, 'Page ' + n + ' / ' + d.numPages);
          var p = await d.getPage(n), v = p.getViewport({ scale: 1 }), c = await FT.page(p, Math.min(dpi / 72, Math.sqrt(1.6e7 / (v.width * v.height)))), b = await FT.blob(c, png ? 'image/png' : 'image/jpeg', .9); if (id !== run) return;
          var name = FT.base(file.name) + '-' + String(n).padStart(pad, '0') + (png ? '.png' : '.jpg'), li = FT.el('li', 'ft-pg'), i = new Image(); i.alt = 'Page ' + n; i.src = URL.createObjectURL(b); li.appendChild(i); li.appendChild(FT.el('small', '', 'Page ' + n + ' · ' + c.width + ' × ' + c.height + ' · ' + FT.size(b.size))); c.width = 0; p.cleanup();
          (function (b, name) { var k = FT.el('button', '', t('Télécharger', 'Download')); k.type = 'button'; k.onclick = function () { FT.save(b, name); }; li.appendChild(k); })(b, name); list.appendChild(li); out.push({ blob: b, name: name });
        } } finally { d.loadingTask.destroy(); }
        FT.progress(null); if (out.length > 1) { var z = FT.el('button', 'pr-primary', t('Télécharger les ', 'Download all ') + out.length + ' images (ZIP)'); z.type = 'button'; z.onclick = async function () { z.disabled = true; try { FT.save(await FT.zip(out), FT.base(file.name) + '-images.zip'); } finally { z.disabled = false; } }; all.appendChild(z); }
      } catch (e) { if (id === run) { FT.progress(null); fail(e); } }
    }
    FT.drop(function (l) { var f = l.filter(isPdf)[0]; if (!f) return FT.msg(t('Choisissez un fichier PDF.', 'Choose a PDF file.'), true); file = f; FT.$('.ft-after').hidden = false; FT.$('.ft-file').textContent = f.name + ' · ' + FT.size(f.size); go(); });
    FT.$('.ft-opts').addEventListener('change', go);
  })();

  if (kind === 'pdfmerge') (function () {
    var docs = [], pages = [], list = FT.$('.ft-pages'), drag = null, first = '', busy = Promise.resolve();
    async function add(files) {
      FT.msg(''); FT.$('.ft-after').hidden = false; res.textContent = ''; await FT.load(LIB);
      for (var n = 0; n < files.length; n++) {
        var f = files[n]; FT.progress(n / files.length, f.name); await FT.tick();
        try {
          if (isPdf(f)) {
            var data = await bytes(f), src = await window.PDFLib.PDFDocument.load(data, { updateMetadata: false }), k = docs.push({ pdf: src }) - 1, js = await FT.pdfjs(), d = await js.open(data.slice()), many = d.numPages;
            for (var i = 1; i <= many; i++) { var p = await d.getPage(i), v = p.getViewport({ scale: 1 }), c = await FT.page(p, Math.min(1, 260 / Math.max(v.width, v.height))), b = await FT.blob(c, 'image/jpeg', .75); c.width = 0; p.cleanup(); pages.push({ d: k, i: i - 1, rot: 0, src: URL.createObjectURL(b), from: f.name + ' · p. ' + i }); if (i % 8 === 0) { draw(); FT.progress(n / files.length, f.name + ' · ' + i + ' / ' + many); } }
            d.loadingTask.destroy();
          } else if (/^image\//.test(f.type) || FT.isHeic(f)) {
            var im = await FT.image(f), r = Math.min(1, 2600 / Math.max(im.naturalWidth, im.naturalHeight)), cv = FT.canvas(im, im.naturalWidth, im.naturalHeight, Math.round(im.naturalWidth * r), Math.round(im.naturalHeight * r), '#fff'), jb = await FT.blob(cv, 'image/jpeg', .85); FT.free(im);
            pages.push({ jpg: jb, w: cv.width, h: cv.height, rot: 0, src: URL.createObjectURL(jb), from: f.name }); cv.width = 0;
          } else throw new Error('type');
          first = first || FT.base(f.name);
        } catch (e) { if (e.message === 'type') FT.msg(f.name + t(' : seuls les PDF et les images sont acceptés.', ': only PDFs and images are accepted.'), true); else fail(e); }
        draw();
      }
      FT.progress(null);
    }
    function move(a, b) { if (b < 0 || b >= pages.length || a === b) return; pages.splice(b, 0, pages.splice(a, 1)[0]); draw(); }
    function draw() {
      list.textContent = ''; res.textContent = ''; pages.forEach(function (p, n) {
        var li = FT.el('li', 'ft-pg'); li.draggable = true; var w = FT.el('span', 'ft-pgv'), i = new Image(); i.alt = 'Page ' + (n + 1); i.draggable = false; i.src = p.src; i.style.transform = 'rotate(' + p.rot + 'deg)' + (p.rot % 180 ? ' scale(.72)' : ''); w.appendChild(i); w.appendChild(FT.el('b', '', n + 1)); li.appendChild(w); li.appendChild(FT.el('small', '', p.from));
        var r = FT.el('span', 'ft-pgb'); [['←', t('Avancer la page', 'Move earlier'), function () { move(n, n - 1); }], ['→', t('Reculer la page', 'Move later'), function () { move(n, n + 1); }], ['↻', t('Pivoter', 'Rotate'), function () { p.rot = (p.rot + 90) % 360; draw(); }], ['✕', t('Retirer', 'Remove'), function () { pages.splice(n, 1); draw(); }]].forEach(function (x) { var b = FT.el('button', '', x[0]); b.type = 'button'; b.title = x[1]; b.setAttribute('aria-label', x[1] + ' (page ' + (n + 1) + ')'); b.onclick = x[2]; r.appendChild(b); }); li.appendChild(r);
        li.addEventListener('dragstart', function (e) { drag = n; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(n)); }); li.addEventListener('dragover', function (e) { if (drag != null) e.preventDefault(); }); li.addEventListener('drop', function (e) { if (drag == null) return; e.preventDefault(); var a = drag; drag = null; move(a, n); }); li.addEventListener('dragend', function () { drag = null; });
        list.appendChild(li);
      });
      FT.$('.ft-count').textContent = pages.length + ' page' + (pages.length > 1 ? 's' : ''); FT.$('.ft-go').disabled = FT.$('.ft-split').disabled = !pages.length;
    }
    async function build(sel) {
      var P = window.PDFLib, out = await P.PDFDocument.create(), by = {};
      sel.forEach(function (p) { if (p.jpg) return; (by[p.d] = by[p.d] || []).push(p); });
      for (var k in by) { var cp = await out.copyPages(docs[k].pdf, by[k].map(function (p) { return p.i; })); by[k].forEach(function (p, n) { p.cp = cp[n]; }); }
      for (var n = 0; n < sel.length; n++) { var p = sel[n], g;
        if (p.jpg) { var F = FT.fr ? [595.28, 841.89] : [612, 792], im = await out.embedJpg(await bytes(p.jpg)); if (p.w > p.h) F = [F[1], F[0]]; var s = Math.min(F[0] / p.w, F[1] / p.h); g = out.addPage(F); g.drawImage(im, { x: (F[0] - p.w * s) / 2, y: (F[1] - p.h * s) / 2, width: p.w * s, height: p.h * s }); } else { g = out.addPage(p.cp); delete p.cp; }
        if (p.rot) g.setRotation(P.degrees((g.getRotation().angle + p.rot) % 360));
      }
      return new Blob([await out.save({ useObjectStreams: true })], { type: 'application/pdf' });
    }
    FT.$('.ft-go').onclick = async function () { FT.msg(''); res.textContent = ''; FT.progress(.5, t('Création du PDF…', 'Creating the PDF…')); try { var b = await build(pages); res.appendChild(FT.el('p', 'ft-sum', pages.length + ' page' + (pages.length > 1 ? 's' : '') + ' · ' + FT.size(b.size))); res.appendChild(FT.actions(b, first + '-' + t('fusionne', 'merged') + '.pdf')); res.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { fail(e); } FT.progress(null); };
    FT.$('.ft-split').onclick = async function () { FT.msg(''); var z = []; try { for (var n = 0; n < pages.length; n++) { FT.progress(n / pages.length, (n + 1) + ' / ' + pages.length); z.push({ blob: await build([pages[n]]), name: first + '-' + String(n + 1).padStart(String(pages.length).length, '0') + '.pdf' }); } FT.save(await FT.zip(z), first + '-pages.zip'); } catch (e) { fail(e); } FT.progress(null); };
    FT.$('.ft-clear').onclick = function () { pages = []; docs = []; first = ''; draw(); FT.msg(''); FT.$('.ft-after').hidden = true; };
    FT.drop(function (l) { busy = busy.then(function () { return add(l); }); });
  })();
})();
