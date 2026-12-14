/* Avenant de chantier (« change order », États-Unis) : lignes de prix, total du contrat, délai, photos, deux signatures, PDF.
   Brouillon et historique des avenants gardés dans ce navigateur (localStorage). Rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('co-' + id); };
  var KEY = 'mb-co-draft-v1', LOG = 'mb-co-log-v1';
  var F = ['client', 'address', 'contract', 'no', 'date', 'company', 'license', 'contact', 'reason', 'scope', 'markup', 'tax', 'orig', 'prior', 'days', 'end', 'pay', 'sname1', 'sname2'];
  var st = D.get(KEY) || {}, items = st.items && st.items.length ? st.items : [{ d: '', q: 1, u: '' }], photos = [], priorTouched = !!st.priorTouched;
  var pads = { 1: D.pad($('sig1')), 2: D.pad($('sig2')) };
  F.forEach(function (k) { if (st.f && st.f[k] != null && st.f[k] !== '') $(k).value = st.f[k]; });
  if (!$('date').value) $('date').value = D.today();
  if (!$('no').value) $('no').value = 1;
  var t; function save() { clearTimeout(t); t = setTimeout(function () { var f = {}; F.forEach(function (k) { f[k] = $(k).value; }); D.set(KEY, { f: f, items: items, priorTouched: priorTouched }); }, 300); }
  function jobKey() { return [$('client').value, $('address').value, $('contract').value].map(function (s) { return s.trim().toLowerCase(); }).join('|'); }
  function log() { return D.get(LOG) || []; }
  function jobLog() { var k = jobKey(); return log().filter(function (x) { return x.k === k; }).sort(function (a, b) { return a.no - b.no; }); }

  /* ---------- lignes ---------- */
  function renderItems() {
    $('items').innerHTML = '<div class="co-row co-head" aria-hidden="true"><span>Description</span><span>Qty</span><span>Unit price</span><span>Amount</span><span></span></div>' + items.map(function (it, i) {
      return '<div class="co-row" data-i="' + i + '"><input aria-label="Line ' + (i + 1) + ' description" data-k="d" value="' + D.esc(it.d) + '" placeholder="' + (i === 0 ? 'Labor: remove and replace subfloor' : 'Description') + '"><input aria-label="Quantity" data-k="q" type="number" inputmode="decimal" step="any" placeholder="Qty" value="' + D.esc(it.q) + '"><input aria-label="Unit price in dollars" data-k="u" type="number" inputmode="decimal" step="0.01" value="' + D.esc(it.u) + '" placeholder="' + (it.credit ? '-' : '') + 'Unit price $"><output>' + D.money(D.num(it.q) * D.num(it.u)) + '</output><button type="button" class="co-x" aria-label="Remove line ' + (i + 1) + '">×</button></div>';
    }).join('');
  }
  function calc() {
    var sub = items.reduce(function (s, it) { return s + D.num(it.q) * D.num(it.u); }, 0);
    var mk = sub * D.num($('markup').value) / 100, tax = (sub + mk) * D.num($('tax').value) / 100, ch = Math.round((sub + mk + tax) * 100) / 100;
    var orig = D.num($('orig').value), prior = D.num($('prior').value), days = Math.round(D.num($('days').value)), end = $('end').value, nend = '';
    if (end) { var p = end.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2] + days); nend = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    return { sub: sub, mk: mk, tax: tax, ch: ch, orig: orig, prior: prior, total: orig + prior + ch, days: days, end: end, nend: nend };
  }
  function renderSum() {
    var c = calc(), rows = [['Lines', D.money(c.sub)]];
    if (c.mk) rows.push(['Overhead and profit (' + D.num($('markup').value) + '%)', D.money(c.mk)]);
    if (c.tax) rows.push(['Sales tax (' + D.num($('tax').value) + '%)', D.money(c.tax)]);
    rows.push(['<strong>This change order</strong>', '<strong>' + (c.ch > 0 ? '+' : '') + D.money(c.ch) + '</strong>']);
    rows.push(['Original contract sum', D.money(c.orig)], ['Previous change orders', D.money(c.prior)], ['<strong>New contract sum</strong>', '<strong>' + D.money(c.total) + '</strong>']);
    rows.push(['Schedule', (c.days ? (c.days > 0 ? '+' : '') + c.days + ' calendar day' + (Math.abs(c.days) > 1 ? 's' : '') : 'no change') + (c.nend ? ' · completion ' + D.day(c.nend) : '')]);
    Array.prototype.forEach.call(document.querySelectorAll('#co-items output'), function (o, i) { o.textContent = D.money(D.num(items[i].q) * D.num(items[i].u)); });
    $('sum').innerHTML = '<dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  function renderLog() {
    var L = jobLog(); $('logbox').hidden = !L.length;
    $('log').innerHTML = L.map(function (x) { return '<li>No. ' + x.no + ' · ' + D.esc(D.day(x.date)) + ' · ' + (x.amt > 0 ? '+' : '') + D.money(x.amt) + (x.days ? ' · ' + (x.days > 0 ? '+' : '') + x.days + ' days' : '') + (x.signed ? ' · signed' : '') + '</li>'; }).join('') + (L.length ? '<li><strong>Total of change orders: ' + D.money(L.reduce(function (s, x) { return s + x.amt; }, 0)) + '</strong></li>' : '');
  }
  function autoPrior() {
    if (priorTouched) return; var no = D.num($('no').value);
    var p = jobLog().filter(function (x) { return x.no < no; }).reduce(function (s, x) { return s + x.amt; }, 0);
    $('prior').value = p ? Math.round(p * 100) / 100 : '';
  }
  $('items').addEventListener('input', function (e) { var r = e.target.closest('.co-row'); if (!r || !e.target.getAttribute('data-k')) return; items[+r.getAttribute('data-i')][e.target.getAttribute('data-k')] = e.target.value; renderSum(); save(); });
  $('items').addEventListener('click', function (e) { if (!e.target.classList.contains('co-x')) return; items.splice(+e.target.closest('.co-row').getAttribute('data-i'), 1); if (!items.length) items.push({ d: '', q: 1, u: '' }); renderItems(); renderSum(); save(); });
  $('add').addEventListener('click', function () { items.push({ d: '', q: 1, u: '' }); renderItems(); save(); $('items').querySelector('.co-row:last-child input').focus(); });
  $('credit').addEventListener('click', function () { items.push({ d: 'Credit: ', q: 1, u: '', credit: true }); renderItems(); save(); var r = $('items').querySelector('.co-row:last-child'); r.querySelector('[data-k=u]').focus(); });
  F.forEach(function (k) { $(k).addEventListener('input', function () { if (k === 'prior') priorTouched = true; if (k === 'client' || k === 'address' || k === 'contract' || k === 'no') { autoPrior(); renderLog(); } renderSum(); save(); }); $(k).addEventListener('change', save); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-clear]'), function (b) { b.addEventListener('click', function () { pads[b.getAttribute('data-clear')].clear(); }); });

  /* ---------- photos ---------- */
  function shrink(file) {
    var load = window.createImageBitmap ? createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); }) : Promise.reject();
    return load.catch(function () { return new Promise(function (ok, ko) { var im = new Image(), u = URL.createObjectURL(file); im.onload = function () { URL.revokeObjectURL(u); ok(im); }; im.onerror = function (e) { URL.revokeObjectURL(u); ko(e); }; im.src = u; }); }).then(function (b) {
      var w = b.width || b.naturalWidth, h = b.height || b.naturalHeight, s = Math.min(1, 1400 / Math.max(w, h)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s)); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); if (b.close) b.close();
      return new Promise(function (ok, ko) { c.toBlob(function (bl) { if (!bl) { ko(new Error('Image encoding failed')); return; } ok({ blob: bl, url: URL.createObjectURL(bl), cap: '' }); }, 'image/jpeg', 0.8); });
    });
  }
  function renderPhotos() {
    $('pcount').textContent = photos.length ? photos.length + ' photo' + (photos.length > 1 ? 's' : '') : '';
    $('photos').innerHTML = photos.map(function (p, i) { return '<li data-i="' + i + '"><img src="' + p.url + '" alt="Photo ' + (i + 1) + '"><input aria-label="Caption for photo ' + (i + 1) + '" value="' + D.esc(p.cap) + '" placeholder="Caption: rot found under tub"><button type="button" class="co-x" aria-label="Remove photo ' + (i + 1) + '">×</button></li>'; }).join('');
  }
  function addPhotos(list) {
    var files = Array.prototype.slice.call(list || []).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name); }).slice(0, 8 - photos.length);
    var bad = 0; $('status').textContent = files.length ? 'Adding photos…' : (photos.length >= 8 ? '8-photo limit reached.' : '');
    files.reduce(function (p, f) { return p.then(function () { return shrink(f).then(function (x) { photos.push(x); renderPhotos(); }).catch(function () { bad++; }); }); }, Promise.resolve()).then(function () { $('status').textContent = bad ? bad + ' photo(s) could not be read by this browser (try JPG).' : ''; });
  }
  $('files').addEventListener('change', function () { addPhotos(this.files); this.value = ''; });
  $('cam').addEventListener('change', function () { addPhotos(this.files); this.value = ''; });
  $('photos').addEventListener('input', function (e) { var li = e.target.closest('li'); if (li) photos[+li.getAttribute('data-i')].cap = e.target.value; });
  $('photos').addEventListener('click', function (e) { if (!e.target.classList.contains('co-x')) return; var i = +e.target.closest('li').getAttribute('data-i'); URL.revokeObjectURL(photos[i].url); photos.splice(i, 1); renderPhotos(); });

  /* ---------- PDF ---------- */
  $('go').addEventListener('click', function () {
    if (!$('scope').value.trim() && !items.some(function (it) { return it.d.trim(); })) { $('status').textContent = 'Describe the change first (step 2).'; $('scope').focus(); return; }
    $('go').disabled = true; $('status').textContent = 'Building the PDF…';
    D.pdfLib().then(build).catch(function (e) { $('status').textContent = 'Could not build the PDF: ' + (e && e.message ? e.message : e); }).then(function () { $('go').disabled = false; });
  });
  function build() {
    var c = calc(), K, M = 40, no = $('no').value || '1', v = function (k) { return $(k).value.trim(); };
    var title = 'Change order No. ' + no + (v('client') ? ' - ' + v('client') : '');
    var sig = [1, 2].map(function (k) { return { pad: pads[k], name: v('sname' + k), at: pads[k].at }; });
    return D.newPdf(title, [612, 792]).then(function (k) {
      K = k; var rgb = K.rgb, g = rgb(0.35, 0.35, 0.35), green = rgb(0.04, 0.48, 0.27), W = K.W, pg = K.page(), y = K.H - M;
      function need(h) { if (y - h < M + 28) { pg = K.page(); y = K.H - M; } }
      function heading(s) { need(40); y -= 8; K.text(pg, s.toUpperCase(), M, y, 9, K.bold, green); y -= 5; K.line(pg, M, y, W - M, green, 0.6); y -= 14; }
      function para(s, sz) { K.wrap(K.font, s, sz || 10, W - 2 * M).forEach(function (l) { need(14); K.text(pg, l, M, y, sz || 10); y -= (sz || 10) + 3.5; }); }
      /* en-tête */
      K.right(pg, 'CHANGE ORDER', W - M, y - 16, 18, K.bold); K.right(pg, 'No. ' + no + ' · ' + D.day(v('date')), W - M, y - 32, 10, K.font, g);
      var yy = y - 14; if (v('company')) { K.text(pg, K.wrap(K.bold, v('company'), 13, 300, 1)[0], M, yy, 13, K.bold); yy -= 15; }
      [v('license'), v('contact')].filter(Boolean).forEach(function (s) { K.wrap(K.font, s, 9.5, 300, 2).forEach(function (l) { K.text(pg, l, M, yy, 9.5, K.font, g); yy -= 12; }); });
      y = Math.min(yy, y - 40) - 10; K.line(pg, M, y, W - M, rgb(0.1, 0.1, 0.1), 1); y -= 18;
      [['Customer', v('client')], ['Job address', v('address')], ['Original contract', v('contract')], ['Reason', v('reason')]].filter(function (r) { return r[1]; }).forEach(function (r) {
        K.text(pg, r[0] + ':', M, y, 9.5, K.bold, g); K.wrap(K.font, r[1], 10, W - 2 * M - 100, 2).forEach(function (l) { K.text(pg, l, M + 100, y, 10); y -= 13; }); y -= 2;
      });
      if (v('scope')) { heading('Scope of the change'); para(v('scope')); }
      /* lignes */
      heading('Price of the change');
      var cx = [M, W - M - 210, W - M - 120], rows = items.filter(function (it) { return it.d.trim() || D.num(it.u); });
      K.text(pg, 'Description', cx[0], y, 8.5, K.bold); K.right(pg, 'Qty', cx[1] + 30, y, 8.5, K.bold); K.right(pg, 'Unit price', cx[2] + 30, y, 8.5, K.bold); K.right(pg, 'Amount', W - M, y, 8.5, K.bold); y -= 5; K.line(pg, M, y, W - M); y -= 12;
      rows.forEach(function (it) {
        var ls = K.wrap(K.font, it.d || '-', 9.5, cx[1] - cx[0] - 20, 4); need(ls.length * 12 + 4);
        ls.forEach(function (l, i) { K.text(pg, l, cx[0], y - i * 12, 9.5); });
        K.right(pg, String(D.num(it.q)), cx[1] + 30, y, 9.5); K.right(pg, D.money(D.num(it.u)), cx[2] + 30, y, 9.5); K.right(pg, D.money(D.num(it.q) * D.num(it.u)), W - M, y, 9.5);
        y -= ls.length * 12 + 4;
      });
      K.line(pg, M, y + 6, W - M); y -= 6;
      var tot = [['Lines', D.money(c.sub)]];
      if (c.mk) tot.push(['Overhead and profit (' + D.num(v('markup')) + '%)', D.money(c.mk)]);
      if (c.tax) tot.push(['Sales tax (' + D.num(v('tax')) + '%)', D.money(c.tax)]);
      tot.forEach(function (r) { need(14); K.right(pg, r[0], W - M - 110, y, 9.5, K.font, g); K.right(pg, r[1], W - M, y, 9.5); y -= 14; });
      need(18); K.right(pg, 'This change order', W - M - 110, y, 11, K.bold); K.right(pg, (c.ch > 0 ? '+' : '') + D.money(c.ch), W - M, y, 11, K.bold); y -= 20;
      /* contrat, délai, paiement */
      heading('Contract sum, schedule and payment');
      [['Original contract sum', D.money(c.orig)], ['Previous change orders (net)', D.money(c.prior)], ['This change order', (c.ch > 0 ? '+' : '') + D.money(c.ch)], ['New contract sum', D.money(c.total)]].forEach(function (r, i) {
        need(14); var b = i === 3; K.text(pg, r[0], M, y, b ? 11 : 10, b ? K.bold : K.font); K.right(pg, r[1], M + 330, y, b ? 11 : 10, b ? K.bold : K.font); y -= b ? 18 : 14;
      });
      need(30); K.text(pg, 'Schedule: ' + (c.days ? (c.days > 0 ? '+' : '') + c.days + ' calendar day' + (Math.abs(c.days) > 1 ? 's' : '') : 'no change to the contract time') + (c.end ? '. Completion date: ' + D.day(c.end) + (c.days ? ' -> ' + D.day(c.nend) : ' (unchanged)') : '') + '.', M, y, 10); y -= 14;
      K.text(pg, 'Payment: ' + v('pay') + '.', M, y, 10); y -= 16;
      /* autorisation et signatures */
      heading('Authorization');
      para('By signing, the customer authorizes this change, including the price and schedule shown above, before the work begins. This change order becomes part of the original contract; all other terms of that contract remain unchanged.', 9.5);
      y -= 6; need(130);
      var bw = (W - 2 * M - 20) / 2, top = y;
      return Promise.all(sig.map(function (s) { return s.pad.signed ? s.pad.png().then(function (b) { return K.doc.embedPng(b); }) : null; })).then(function (imgs) {
        sig.forEach(function (s, i) {
          var x = M + i * (bw + 20), bh = 110;
          pg.drawRectangle({ x: x, y: top - bh, width: bw, height: bh, borderColor: rgb(0.6, 0.6, 0.6), borderWidth: 0.8 });
          K.text(pg, i ? 'Customer' : 'Contractor', x + 8, top - 13, 8.5, K.bold, g);
          if (imgs[i]) { var w = bw - 20, h = w * imgs[i].height / imgs[i].width; if (h > 58) { h = 58; w = h * imgs[i].width / imgs[i].height; } pg.drawImage(imgs[i], { x: x + 10, y: top - 18 - h, width: w, height: h }); }
          K.text(pg, K.wrap(K.font, s.name || 'Name: ____________________', 9.5, bw - 16, 1)[0], x + 8, top - bh + 22, 9.5);
          K.text(pg, s.at ? 'Signed ' + D.stamp(s.at) : 'Date: ______________', x + 8, top - bh + 8, 8, K.font, g);
        });
        y = top - 126;
        /* photos */
        if (!photos.length) return;
        pg = K.page(); y = K.H - M; heading('Photos (' + photos.length + ')');
        var cw = (W - 2 * M - 16) / 2, ch = 230, col = 0;
        return photos.reduce(function (p, ph, i) {
          return p.then(function () { return ph.blob.arrayBuffer(); }).then(function (b) { return K.doc.embedJpg(b); }).then(function (img) {
            if (col === 0 && y - ch - 30 < M + 28) { pg = K.page(); y = K.H - M; }
            var x = M + col * (cw + 16), s = Math.min(cw / img.width, ch / img.height), dw = img.width * s, dh = img.height * s;
            pg.drawRectangle({ x: x, y: y - ch, width: cw, height: ch, color: rgb(0.965, 0.965, 0.955) });
            pg.drawImage(img, { x: x + (cw - dw) / 2, y: y - ch + (ch - dh) / 2, width: dw, height: dh });
            K.wrap(K.font, 'Photo ' + (i + 1) + (ph.cap ? ': ' + ph.cap : ''), 9, cw, 2).forEach(function (l, j) { K.text(pg, l, x, y - ch - 12 - j * 11, 9); });
            col++; if (col > 1) { col = 0; y -= ch + 40; }
          });
        }, Promise.resolve());
      });
    }).then(function () {
      K.footer('Change order No. ' + no + (v('client') ? ' · ' + v('client') : '') + (v('address') ? ' · ' + v('address') : ''), $('credit-line').checked ? 'Made for free with Marge Brief — margebrief.com/en/tools/change-order-form' : '');
      return K.doc.save();
    }).then(function (bytes) {
      var size = D.deliver(bytes, 'change-order-' + no + (v('client') ? '-' + D.slug(v('client')) : '') + '-' + v('date') + '.pdf', 'application/pdf', $('dl'), $('share'));
      var L = log().filter(function (x) { return !(x.k === jobKey() && x.no === +no); });
      L.push({ k: jobKey(), no: +no, date: v('date'), amt: c.ch, days: c.days, signed: pads[2].signed }); D.set(LOG, L.slice(-300));
      renderLog();
      $('status').textContent = 'PDF ready (' + Math.max(1, Math.round(size / 1024)) + ' KB). Your download has started.' + (pads[2].signed ? '' : ' Not signed by the customer yet.');
    });
  }
  $('next').addEventListener('click', function () {
    var L = jobLog(), n = L.length ? L[L.length - 1].no + 1 : D.num($('no').value) + 1, c = calc();
    $('no').value = n; $('scope').value = ''; $('days').value = ''; if (c.nend) $('end').value = c.nend;
    items = [{ d: '', q: 1, u: '' }]; photos = []; pads[1].clear(); pads[2].clear(); $('sname2').value = $('sname2').value; priorTouched = false; autoPrior();
    renderItems(); renderPhotos(); renderSum(); renderLog(); save(); $('dl').hidden = true; $('share').hidden = true; $('status').textContent = 'Change order No. ' + n + ': previous total filled in.'; $('scope').focus();
  });
  $('newjob').addEventListener('click', function () {
    if (!confirm('Clear the customer, job and price fields? Your business details stay.')) return;
    ['client', 'address', 'contract', 'scope', 'markup', 'tax', 'orig', 'prior', 'days', 'end', 'sname2'].forEach(function (k) { $(k).value = ''; });
    $('no').value = 1; $('date').value = D.today(); items = [{ d: '', q: 1, u: '' }]; photos = []; pads[1].clear(); pads[2].clear(); priorTouched = false;
    renderItems(); renderPhotos(); renderSum(); renderLog(); save(); $('dl').hidden = true; $('share').hidden = true; $('status').textContent = '';
  });

  renderItems(); renderPhotos(); autoPrior(); renderSum(); renderLog(); D.offline();
})();
