/* QR code statique : le contenu est dans l'image, rien ne passe par un serveur, donc pas d'expiration. */
(function () {
  var FT = window.FT, t = FT.t, Q = window.qrcode, box = FT.$('.ft-qr'), acts = FT.$('.ft-res'), last = '';
  Q.stringToBytes = function (s) { return Array.prototype.slice.call(new TextEncoder().encode(s)); };
  var esc = function (s) { return s.replace(/([\\;,":])/g, '\\$1'); }, ve = function (s) { return s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n'); }, v = function (n) { return String(FT.val(n) || '').trim(); };
  function data() {
    var k = v('kind');
    if (k === 'url') { var u = v('url'); return u && !/^[a-z][a-z0-9+.-]*:/i.test(u) && /^[^\s]+\.[^\s]{2,}/.test(u) ? 'https://' + u : u; }
    if (k === 'text') return v('text');
    if (k === 'wifi') return v('ssid') ? 'WIFI:T:' + (v('pass') ? 'WPA' : 'nopass') + ';S:' + esc(v('ssid')) + ';' + (v('pass') ? 'P:' + esc(v('pass')) + ';' : '') + ';' : '';
    if (k === 'tel') return v('tel') ? 'tel:' + v('tel').replace(/[^\d+]/g, '') : '';
    if (k === 'mail') return v('mail') ? 'mailto:' + v('mail') + (v('subj') ? '?subject=' + encodeURIComponent(v('subj')) : '') : '';
    if (!v('vn')) return ''; var p = v('vn').split(/\s+/), f = p.shift();
    return ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + ve(p.join(' ')) + ';' + ve(f) + ';;;', 'FN:' + ve(v('vn')), v('vo') && 'ORG:' + ve(v('vo')), v('vt') && 'TEL;TYPE=CELL:' + v('vt'), v('vm') && 'EMAIL:' + v('vm'), v('vw') && 'URL:' + v('vw'), 'END:VCARD'].filter(Boolean).join('\r\n');
  }
  var lum = function (h) { var c = [1, 3, 5].map(function (i) { var x = parseInt(h.substr(i, 2), 16) / 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  function svg(q, fg, bg) { var n = q.getModuleCount(), d = ''; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) { var w = 1; while (x + w < n && q.isDark(y, x + w)) w++; d += 'M' + (x + 4) + ' ' + (y + 4) + 'h' + w + 'v1h-' + w + 'z'; x += w; } return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + 8) + ' ' + (n + 8) + '" width="1024" height="1024" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="' + bg + '"/><path fill="' + fg + '" d="' + d + '"/></svg>'; }
  function canvas(q, fg, bg) { var n = q.getModuleCount() + 8, s = Math.max(1, Math.floor(1200 / n)), c = document.createElement('canvas'); c.width = c.height = n * s; var x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, n * s, n * s); x.fillStyle = fg; for (var a = 0; a < n - 8; a++) for (var b = 0; b < n - 8; b++) if (q.isDark(a, b)) x.fillRect((b + 4) * s, (a + 4) * s, s, s); return c; }
  function draw() {
    FT.$$('[data-k]').forEach(function (e) { e.hidden = e.getAttribute('data-k') !== v('kind'); });
    var s = data(), fg = FT.val('fg'), bg = FT.val('bg'), key = s + fg + bg; if (key === last) return; last = key; FT.msg(''); acts.textContent = ''; box.textContent = '';
    if (!s) { box.appendChild(FT.el('p', 'calc-small', t('Remplissez le formulaire : le QR code apparaît ici.', 'Fill in the form: the QR code shows up here.'))); return; }
    var q; try { q = Q(0, 'M'); q.addData(s, 'Byte'); q.make(); } catch (e) { try { q = Q(0, 'L'); q.addData(s, 'Byte'); q.make(); } catch (x) { return FT.msg(t('Texte trop long pour un QR code.', 'Text too long for a QR code.'), true); } }
    var S = svg(q, fg, bg); box.innerHTML = S; box.firstChild.setAttribute('role', 'img'); box.firstChild.setAttribute('aria-label', 'QR code');
    var a = lum(fg), b = lum(bg); if (a > b) FT.msg(t('Le motif est plus clair que le fond : beaucoup de téléphones ne le liront pas.', 'The pattern is lighter than the background: many phones will not read it.'), true); else if ((b + .05) / (a + .05) < 4) FT.msg(t('Les deux couleurs sont trop proches pour être lues à coup sûr.', 'The two colors are too close to scan reliably.'), true);
    var p = FT.el('button', 'pr-primary', t('Télécharger en PNG', 'Download PNG')), g = FT.el('button', '', t('Télécharger en SVG (impression)', 'Download SVG (print)')), w = FT.el('div', 'ft-acts'); p.type = g.type = 'button';
    p.onclick = async function () { FT.save(await FT.blob(canvas(q, fg, bg), 'image/png'), 'qr-code.png'); }; g.onclick = function () { FT.save(new Blob([S], { type: 'image/svg+xml' }), 'qr-code.svg'); }; w.appendChild(p); w.appendChild(g); acts.appendChild(w);
  }
  FT.$('.ft-opts').addEventListener('input', draw); FT.$('.ft-opts').addEventListener('submit', function (e) { e.preventDefault(); }); draw();
})();
