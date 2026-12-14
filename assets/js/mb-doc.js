/* Outils partagés des générateurs de documents (PDF dans le navigateur, rien n'est envoyé).
   window.MBDOC : stockage local, chargement de pdf-lib, mise en page de texte, signature au doigt, téléchargement / partage. */
(function () {
  var M = {};
  M.get = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  M.set = function (k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  var pl;
  M.pdfLib = function () {
    if (window.PDFLib) return Promise.resolve();
    if (!pl) pl = new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = '/assets/vendor/pdf-lib-1.17.1.min.js'; s.onload = ok; s.onerror = function () { pl = null; ko(new Error('pdf-lib')); }; document.head.appendChild(s); });
    return pl;
  };
  M.offline = function () {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) navigator.serviceWorker.register('/pr-sw.js', { scope: location.pathname }).catch(function () { });
  };
  M.money = function (n) { n = +n || 0; try { return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }); } catch (e) { return '$' + n.toFixed(2); } };
  M.eur = function (n) { n = +n || 0; try { return n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }).replace(/\u202f/g, '\u00a0'); } catch (e) { return n.toFixed(2).replace('.', ',') + ' €'; } };
  M.dayFr = function (s) { if (!s) return ''; var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); try { return d.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }).replace(/^1 /, '1er '); } catch (e) { return s; } };
  M.num = function (v) { var s = String(v == null ? '' : v).replace(/[$€\s\u00a0\u202f]/g, ''); if (s.indexOf(',') >= 0 && s.indexOf('.') >= 0) { s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''); } else if (s.indexOf(',') >= 0) { s = /,\d{1,2}$/.test(s) ? s.replace(',', '.') : s.replace(/,/g, ''); } var n = Number(s); return isFinite(n) ? n : 0; };
  M.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  M.day = function (s) { if (!s) return ''; var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); try { return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }); } catch (e) { return s; } };
  M.stamp = function (d) { try { return d.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); } };
  M.today = function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

  /* Nouveau PDF : renvoie un petit kit de mise en page. */
  M.newPdf = function (title, size) {
    var P = window.PDFLib, rgb = P.rgb, K = { P: P, rgb: rgb, W: size[0], H: size[1], pages: [] }, cache = {};
    return P.PDFDocument.create().then(function (doc) {
      K.doc = doc; doc.setTitle(title); doc.setCreator('Marge Brief'); doc.setProducer('Marge Brief (pdf-lib)');
      return Promise.all([doc.embedFont(P.StandardFonts.Helvetica), doc.embedFont(P.StandardFonts.HelveticaBold)]);
    }).then(function (f) {
      K.font = f[0]; K.bold = f[1];
      K.safe = function (fo, s) {
        s = String(s == null ? '' : s).replace(/\r/g, '').replace(/\t/g, ' ').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
        var out = ''; Array.from(s).forEach(function (ch) { if (ch === '\n') { out += ch; return; } var k = fo.name + ch; if (!(k in cache)) { try { fo.encodeText(ch); cache[k] = true; } catch (e) { cache[k] = false; } } if (cache[k]) out += ch; });
        return out;
      };
      K.wrap = function (fo, text, sz, maxW, maxLines) {
        var lines = []; K.safe(fo, text).split('\n').forEach(function (para) {
          var words = para.split(/\s+/).filter(Boolean), cur = '';
          if (!words.length) { lines.push(''); return; }
          words.forEach(function (w) {
            var t = cur ? cur + ' ' + w : w;
            if (fo.widthOfTextAtSize(t, sz) <= maxW) { cur = t; return; }
            if (cur) lines.push(cur);
            while (fo.widthOfTextAtSize(w, sz) > maxW && w.length > 1) { var k = w.length; while (k > 1 && fo.widthOfTextAtSize(w.slice(0, k), sz) > maxW) k--; lines.push(w.slice(0, k)); w = w.slice(k); }
            cur = w;
          });
          lines.push(cur);
        });
        if (maxLines && lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] += '...'; }
        return lines;
      };
      K.text = function (p, s, x, y, sz, fo, color) { p.drawText(K.safe(fo || K.font, s), { x: x, y: y, size: sz, font: fo || K.font, color: color || rgb(0.1, 0.1, 0.1) }); };
      K.right = function (p, s, xr, y, sz, fo, color) { fo = fo || K.font; s = K.safe(fo, s); K.text(p, s, xr - fo.widthOfTextAtSize(s, sz), y, sz, fo, color); };
      K.page = function () { var p = K.doc.addPage(size); K.pages.push(p); return p; };
      K.line = function (p, x1, y, x2, c, t) { p.drawLine({ start: { x: x1, y: y }, end: { x: x2, y: y }, thickness: t || 0.5, color: c || rgb(0.8, 0.8, 0.8) }); };
      K.footer = function (left, credit, fr) {
        var n = K.pages.length, g = rgb(0.45, 0.45, 0.45), Mg = 40;
        K.pages.forEach(function (p, k) {
          K.line(p, Mg, Mg + 14, K.W - Mg);
          K.text(p, K.wrap(K.font, left, 8, K.W / 2, 1)[0], Mg, Mg + 2, 8, K.font, g);
          K.right(p, 'Page ' + (k + 1) + (fr ? ' sur ' : ' of ') + n, K.W - Mg, Mg + 2, 8, K.font, g);
          if (credit) { var c = K.safe(K.font, credit); K.text(p, c, (K.W - K.font.widthOfTextAtSize(c, 6.5)) / 2, Mg - 12, 6.5, K.font, rgb(0.6, 0.6, 0.6)); }
        });
      };
      return K;
    });
  };

  /* Signature au doigt ou à la souris sur un <canvas>. */
  M.pad = function (c) {
    var x = c.getContext('2d'), on = false, S = { signed: false, at: null };
    x.lineWidth = 3; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#111';
    function pos(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; }
    c.addEventListener('pointerdown', function (e) { on = true; try { c.setPointerCapture(e.pointerId); } catch (er) { } var p = pos(e); x.beginPath(); x.moveTo(p[0], p[1]); e.preventDefault(); });
    c.addEventListener('pointermove', function (e) { if (!on) return; var p = pos(e); x.lineTo(p[0], p[1]); x.stroke(); if (!S.signed) { S.signed = true; S.at = new Date(); } e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { c.addEventListener(ev, function () { on = false; }); });
    S.clear = function () { x.clearRect(0, 0, c.width, c.height); S.signed = false; S.at = null; };
    S.png = function () { return new Promise(function (ok, ko) { c.toBlob(function (b) { if (b) ok(b); else ko(new Error('Signature image unavailable')); }, 'image/png'); }).then(function (b) { return b.arrayBuffer(); }); };
    return S;
  };

  /* Téléchargement (et partage depuis le téléphone quand c'est possible). */
  var last = {};
  M.deliver = function (bytes, name, type, dl, share) {
    var blob = new Blob([bytes], { type: type });
    if (last[dl.id]) URL.revokeObjectURL(last[dl.id]); last[dl.id] = URL.createObjectURL(blob);
    dl.href = last[dl.id]; dl.download = name; dl.hidden = false;
    var file = null; try { file = new File([blob], name, { type: type }); } catch (e) { }
    if (share) { var can = false; try { can = !!(file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) {} share.hidden = !can; share.onclick = can ? function () { navigator.share({ files: [file], title: name }).catch(function () { }); } : null; }
    dl.click();
    return blob.size;
  };
  M.slug = function (s) { s = String(s || '').toLowerCase(); if (s.normalize) s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); return s.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40); };
  window.MBDOC = M;
})();
