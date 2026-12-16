/* Prix à afficher par canal (Airbnb, Vrbo, Booking.com, direct) pour garder le même versement.
   Réglages gardés dans ce navigateur (localStorage) et dans le lien partagé ; rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('fp-' + id); };
  var FR = (document.querySelector('.fp-tool') || document.body).getAttribute('data-lang') === 'fr';
  var KEY = FR ? 'mb-frais-prix-v1' : 'mb-fee-price-v1';
  var L = FR ? { keep: 'Vous gardez par séjour', nightsC: ' nuits + ménage', airList: 'Prix par nuit à afficher sur Airbnb', over: ' par rapport à votre versement', vList: 'Prix par nuit sur Abritel', direct: function (w) { return 'Chaque séjour réservé en direct au lieu ' + (/^[AEIOU]/i.test(w) ? 'd’' : 'de ') + w; }, saved: 'd’économie de frais', ch: 'Canal', nl: 'Prix par nuit à afficher', cl: 'Frais de ménage à afficher', fs: 'Frais par séjour', fy: 'Frais par an', based: function (n, st) { return 'Sur la base de ' + n + ' nuits par an, soit environ ' + st + ' séjours.'; }, shift: function (w, a) { return ' Faire passer 10 % de ces séjours de ' + w + ' à la réservation directe économiserait environ <strong>' + a + ' par an</strong> de frais, avant le coût de votre site de réservation et de votre temps.'; }, split: function (o, k, n, pc, l, y, nn) { return '<strong>Des frais partagés aux frais hôte uniques :</strong> à ' + o + ' la nuit avec les frais partagés, vous gardiez ' + k + '. Pour garder la même somme, affichez <strong>' + n + '</strong> (+' + pc + '). En laissant le prix à ' + o + ', vous perdez ' + l + ' par nuit, environ ' + y + ' sur ' + nn + ' nuits.'; }, season: 'Saison ou type de jour', sp: 'Versement par nuit', rm: 'Retirer ', sh: 'Saison', yk: 'Vous gardez', copied: 'Tableau copié.', copyFail: 'Copie impossible : sélectionnez le tableau.', linkOk: 'Lien copié.', linkAsk: 'Copiez ce lien :', addS: { n: 'Week-end', p: 140 }, seasons: [{ n: 'Basse saison', p: 70 }, { n: 'Moyenne saison', p: 90 }, { n: 'Haute saison', p: 140 }] }
    : { keep: 'You keep per stay', nightsC: ' nights + cleaning', airList: 'Airbnb nightly price to list', over: ' over your payout', vList: 'Vrbo nightly price to list', direct: function (w) { return 'Each stay booked direct instead of ' + w; }, saved: 'saved in fees', ch: 'Channel', nl: 'Nightly price to list', cl: 'Cleaning fee to list', fs: 'Fees per stay', fy: 'Fees per year', based: function (n, st) { return 'Based on ' + n + ' nights a year, about ' + st + ' stays.'; }, shift: function (w, a) { return ' Shifting 10% of those stays from ' + w + ' to direct bookings would save about <strong>' + a + ' a year</strong> in fees, before the cost of your booking website and your time.'; }, split: function (o, k, n, pc, l, y, nn) { return '<strong>Split fee to host-only fee:</strong> at ' + o + ' a night on the split fee you kept ' + k + '. To keep it now, list <strong>' + n + '</strong> (+' + pc + '). If you left the price at ' + o + ', you lose ' + l + ' a night, about ' + y + ' over ' + nn + ' nights.'; }, season: 'Season or day type', sp: 'Payout per night', rm: 'Remove ', sh: 'Season', yk: 'You keep', copied: 'Table copied.', copyFail: 'Copy failed: select the table instead.', linkOk: 'Link copied.', linkAsk: 'Copy this link:', addS: { n: 'Weekend', p: 180 }, seasons: [{ n: 'Low season', p: 120 }, { n: 'Mid season', p: 150 }, { n: 'Peak season', p: 220 }] };
  var IDS = ['list', 'night', 'clean', 'stay', 'nights', 'old', 'oldfee', 'fa', 'fv', 'fb', 'fbp', 'fd', 'fdx'];
  var DEF = FR ? { list: '', night: 90, clean: 50, stay: 3, nights: 150, old: '', oldfee: 3, fa: 15.5, fv: 12, fb: 15, fbp: 0, fd: 1.5, fdx: 0.25 } : { list: '', night: 150, clean: 90, stay: 3, nights: 180, old: '', oldfee: 3, fa: 15.5, fv: 12, fb: 15, fbp: 2, fd: 2.9, fdx: 0.3 };
  var LIBKEY = FR ? 'mb-frais-prix-scenarios-v1' : 'mb-fee-price-scenarios-v1';
  function fresh() { return { v: 1, f: {}, seasons: L.seasons.map(function (x) { return { n: x.n, p: x.p }; }) }; }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  var previous = D.get(KEY), book = D.get(LIBKEY);
  if (!book || book.v !== 1 || !Array.isArray(book.items)) book = { v: 1, current: null, draft: previous && previous.v ? previous : fresh(), items: [] };
  var selected = book.items.find(function (x) { return x.id === book.current; });
  if (!selected) book.current = null;
  var S = copy(selected ? selected.data : book.draft || fresh());
  if (!S || !S.f || !Array.isArray(S.seasons)) S = fresh();
  var q = new URLSearchParams(location.search);
  if (IDS.some(function (k) { return q.has(k); }) || q.has('s')) { book.current = null; S = copy(S); }
  IDS.forEach(function (k) { if (q.has(k)) S.f[k] = q.get(k); });
  if (q.has('s')) { try { var seasons = JSON.parse(q.get('s')); if (Array.isArray(seasons)) S.seasons = seasons.slice(0, 12).filter(function (x) { return x && typeof x.n === 'string' && isFinite(+x.p); }).map(function (x) { return { n: x.n.slice(0, 80), p: Math.max(0, +x.p) }; }); } catch (e) { } }
  function val(k) { var v = S.f[k]; if (v === undefined || v === '') return DEF[k] === '' ? 0 : +DEF[k]; return D.num(v); }
  function save() {
    D.set(KEY, S);
    var item = book.items.find(function (x) { return x.id === book.current; });
    if (item) item.data = copy(S); else book.draft = copy(S);
    D.set(LIBKEY, book);
  }
  var m = FR ? D.eur : D.money;
  function pct(x) { return (Math.round(x * 10) / 10).toLocaleString(FR ? 'fr-FR' : 'en-US') + (FR ? ' %' : '%'); }

  function channels() {
    var fdx = val('fdx');
    return [
      { k: 'Airbnb', f: val('fa') / 100, note: FR ? 'frais hôte uniques' : 'host-only fee' },
      { k: FR ? 'Abritel (Vrbo)' : 'Vrbo', f: val('fv') / 100, note: FR ? 'commission ; le voyageur paie aussi des frais de service' : 'commission; guest also pays Vrbo’s traveler fee' },
      { k: 'Booking.com', f: (val('fb') + val('fbp')) / 100, note: FR ? 'commission + frais de paiement' : 'commission + payment fee' },
      { k: FR ? 'Direct (carte)' : 'Direct (card)', f: val('fd') / 100, fix: fdx, note: FR ? 'frais de carte ; partie fixe ajoutée au ménage' : 'card fee; fixed fee added to cleaning' },
    ];
  }
  function list(x, f) { return f >= 1 ? NaN : x / (1 - f); }

  function render() {
    var night = val('night'), clean = val('clean'), stay = Math.max(val('stay'), 0.1), nights = val('nights');
    var stays = nights / stay, Tt = night * stay + clean;
    var rows = channels().map(function (c) {
      var ln = list(night, c.f), lc = list(clean + (c.fix || 0), c.f), gross = ln * stay + lc, fee = gross - Tt;
      return { c: c, ln: ln, lc: lc, gross: gross, fee: fee, year: fee * stays, rise: night ? (ln / night - 1) * 100 : 0 };
    });
    var best = rows[3], worst = rows.slice(0, 3).reduce(function (a, b) { return b.fee > a.fee ? b : a; });
    var h = '<div class="sh-score">' +
      '<div><span>' + L.keep + '</span><strong>' + m(Tt) + '</strong><small>' + stay + L.nightsC + '</small></div>' +
      '<div><span>' + L.airList + '</span><strong>' + m(rows[0].ln) + '</strong><small>+' + pct(rows[0].rise) + L.over + '</small></div>' +
      '<div><span>' + L.vList + '</span><strong>' + m(rows[1].ln) + '</strong><small>+' + pct(rows[1].rise) + '</small></div>' +
      '<div><span>' + L.direct(worst.c.k) + '</span><strong>' + m(worst.fee - best.fee) + '</strong><small>' + L.saved + '</small></div></div>';
    h += '<div class="sh-logwrap"><table class="sh-log fp-table" id="fp-table"><thead><tr><th>' + L.ch + '</th><th>' + L.nl + '</th><th>' + L.cl + '</th><th>' + L.fs + '</th><th>' + L.fy + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td><strong>' + r.c.k + '</strong><small>' + pct(r.c.f * 100) + ' ' + r.c.note + (r.c.fix ? ' (' + m(r.c.fix) + ')' : '') + '</small></td><td>' + m(r.ln) + '</td><td>' + m(r.lc) + '</td><td>' + m(r.fee) + '</td><td>' + m(r.year) + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
    h += '<p class="sh-pace">' + L.based(Math.round(nights), Math.round(stays)) + L.shift(worst.c.k, m((worst.fee - best.fee) * stays * 0.1)) + '</p>';
    var shown = val('list');
    if (shown > 0) h += '<p class="sh-pace">' + (FR ? 'Si vous affichez ' + m(shown) + ' la nuit, vous gardez : ' : 'If you list ' + m(shown) + ' a night, you keep: ') + channels().map(function (c) { return c.k + ' <strong>' + m(shown * (1 - c.f)) + '</strong>'; }).join(' · ') + (FR ? ' (hors ménage, taxes et partie fixe des frais de carte).' : ' (excluding cleaning, taxes and the fixed card fee).') + '</p>';
    var old = val('old');
    if (old > 0) {
      var of = val('oldfee') / 100, keep = old * (1 - of), newP = list(keep, val('fa') / 100), lost = old * (1 - of) - old * (1 - val('fa') / 100);
      h += '<div class="sh-warn"><p>' + L.split(m(old), m(keep), m(newP), pct((newP / old - 1) * 100), m(lost), m(lost * nights), Math.round(nights)) + '</p></div>';
    }
    $('out').innerHTML = h;
    renderGrid();
  }

  function renderSeasons() {
    $('seasons').innerHTML = S.seasons.map(function (s, i) {
      return '<div class="pr-grid fp-season" data-i="' + i + '"><div class="s-field"><label for="fp-sn' + i + '">' + L.season + '</label><input id="fp-sn' + i + '" data-k="n" type="text" value="' + D.esc(s.n) + '"></div>' +
        '<div class="s-field"><label for="fp-sp' + i + '">' + L.sp + '</label><span class="tk-in"><input id="fp-sp' + i + '" data-k="p" type="number" inputmode="decimal" min="0" step="1" value="' + D.esc(s.p) + '"><span class="tk-u" aria-hidden="true">' + (FR ? '€' : '$') + '</span></span></div>' +
        '<div><button type="button" class="co-x" data-rm="' + i + '" aria-label="' + L.rm + D.esc(s.n) + '">×</button></div></div>';
    }).join('');
  }
  function renderGrid() {
    var ch = channels();
    $('grid').innerHTML = S.seasons.length ? '<div class="sh-logwrap"><table class="sh-log fp-table" id="fp-gridt"><thead><tr><th>' + L.sh + '</th><th>' + L.yk + '</th>' + ch.map(function (c) { return '<th>' + c.k + '</th>'; }).join('') + '</tr></thead><tbody>' +
      S.seasons.map(function (s) { var p = D.num(s.p); return '<tr><td>' + D.esc(s.n) + '</td><td>' + m(p) + '</td>' + ch.map(function (c) { return '<td>' + m(list(p, c.f)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '';
  }
  function tableText(id) {
    var t = document.getElementById(id); if (!t) return '';
    return Array.from(t.rows).map(function (r) { return Array.from(r.cells).map(function (c) { return c.firstChild && c.firstChild.textContent ? c.firstChild.textContent : c.textContent; }).join('\t'); }).join('\n');
  }
  function flash(t) { $('msg').textContent = t; setTimeout(function () { $('msg').textContent = ''; }, 2500); }
  function scenarioMessage(frText, enText) { $('scenario-msg').textContent = FR ? frText : enText; }
  function renderScenarioList() {
    var select = $('scenario'); select.textContent = '';
    var draft = document.createElement('option'); draft.value = ''; draft.textContent = FR ? 'Brouillon' : 'Draft'; select.appendChild(draft);
    book.items.forEach(function (item) { var option = document.createElement('option'); option.value = item.id; option.textContent = item.name; select.appendChild(option); });
    select.value = book.current || '';
    $('rename').disabled = $('remove').disabled = !book.current;
    $('saveas').disabled = book.items.length >= 10;
  }
  function scenarioName(original) {
    var name = prompt(FR ? 'Nom de la simulation (80 caractères maximum)' : 'Scenario name (up to 80 characters)', original || '');
    return name === null ? null : name.trim().slice(0, 80);
  }
  function applyScenario() {
    IDS.forEach(function (k) { var el = $(k); if (el) el.value = S.f[k] === undefined ? '' : S.f[k]; });
    renderSeasons(); render(); renderScenarioList();
  }
  $('scenario').addEventListener('change', function () {
    save(); book.current = this.value || null;
    var item = book.items.find(function (x) { return x.id === book.current; });
    S = copy(item ? item.data : book.draft || fresh()); save(); applyScenario();
    scenarioMessage('Simulation chargée.', 'Scenario loaded.');
  });
  $('new').addEventListener('click', function () {
    if (Object.keys(book.draft.f || {}).length && !confirm(FR ? 'Remplacer le brouillon actuel ? Enregistrez-le pour le garder.' : 'Replace the current draft? Save it first to keep it.')) return;
    save(); book.current = null; book.draft = fresh(); S = fresh(); save(); applyScenario();
    scenarioMessage('Nouveau brouillon prêt.', 'New draft ready.');
  });
  $('saveas').addEventListener('click', function () {
    if (book.items.length >= 10) { scenarioMessage('10 simulations au maximum.', 'Maximum of 10 scenarios.'); return; }
    var name = scenarioName(''); if (name === null) return;
    if (!name) { scenarioMessage('Indiquez un nom.', 'Enter a name.'); return; }
    save(); var id = 'scenario-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
    book.items.push({ id: id, name: name, data: copy(S) }); book.current = id; save(); renderScenarioList();
    scenarioMessage('Simulation enregistrée. Les modifications suivantes seront sauvegardées.', 'Scenario saved. Future edits will be saved.');
  });
  $('rename').addEventListener('click', function () {
    var item = book.items.find(function (x) { return x.id === book.current; }); if (!item) return;
    var name = scenarioName(item.name); if (name === null) return;
    if (!name) { scenarioMessage('Indiquez un nom.', 'Enter a name.'); return; }
    item.name = name; save(); renderScenarioList(); scenarioMessage('Simulation renommée.', 'Scenario renamed.');
  });
  $('remove').addEventListener('click', function () {
    var item = book.items.find(function (x) { return x.id === book.current; }); if (!item) return;
    if (!confirm((FR ? 'Supprimer la simulation « ' : 'Delete the scenario “') + item.name + (FR ? ' » ?' : '”?'))) return;
    book.items = book.items.filter(function (x) { return x.id !== item.id; }); book.current = null;
    S = copy(book.draft || fresh()); save(); applyScenario(); scenarioMessage('Simulation supprimée.', 'Scenario deleted.');
  });

  IDS.forEach(function (k) {
    var el = $(k); if (!el) return;
    el.placeholder = DEF[k] === '' ? el.placeholder : DEF[k];
    if (S.f[k] !== undefined) el.value = S.f[k];
    el.addEventListener('input', function () { S.f[k] = el.value; save(); render(); });
  });
  $('seasons').addEventListener('input', function (e) { var row = e.target.closest('[data-i]'); if (!row) return; S.seasons[+row.dataset.i][e.target.dataset.k] = e.target.value; save(); renderGrid(); });
  $('seasons').addEventListener('click', function (e) { var i = e.target.getAttribute('data-rm'); if (i === null) return; S.seasons.splice(+i, 1); save(); renderSeasons(); renderGrid(); });
  $('addseason').addEventListener('click', function () { if (S.seasons.length >= 12) { flash(FR ? '12 saisons au maximum.' : 'Maximum of 12 seasons.'); return; } S.seasons.push({ n: L.addS.n, p: L.addS.p }); save(); renderSeasons(); renderGrid(); });
  $('copy').addEventListener('click', function () { var t = tableText('fp-table') + (S.seasons.length ? '\n\n' + tableText('fp-gridt') : ''); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { flash(L.copied); }, function () { flash(L.copyFail); }); });
  $('csv').addEventListener('click', function () {
    var delimiter = FR ? ';' : ',';
    function safe(cell) {
      var value = String(cell == null ? '' : cell).replace(/[\r\n\t]/g, ' ');
      if (/^[\s]*[=+@-]/.test(value)) value = "'" + value;
      return '"' + value.replace(/"/g, '""') + '"';
    }
    function section(id, title) {
      var table = document.getElementById(id); if (!table) return [];
      return [[title]].concat(Array.from(table.rows).map(function (row) { return Array.from(row.cells).map(function (cell) { return cell.textContent.trim().replace(/\s+/g, ' '); }); }));
    }
    var rows = section('fp-table', FR ? 'Prix par canal' : 'Prices by channel').concat([[]], section('fp-gridt', FR ? 'Prix par saison' : 'Prices by season'));
    var blob = new Blob(['\ufeff' + rows.map(function (row) { return row.map(safe).join(delimiter); }).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = FR ? 'prix-airbnb-booking.csv' : 'airbnb-vrbo-prices.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 30000); flash(FR ? 'CSV téléchargé.' : 'CSV downloaded.');
  });
  $('link').addEventListener('click', function () {
    var u = new URL(location.href.split('?')[0]); IDS.forEach(function (k) { if (S.f[k] !== undefined && S.f[k] !== '') u.searchParams.set(k, S.f[k]); }); u.searchParams.set('s', JSON.stringify(S.seasons));
    (navigator.clipboard ? navigator.clipboard.writeText(u.toString()) : Promise.reject()).then(function () { flash(L.linkOk); }, function () { prompt(L.linkAsk, u.toString()); });
  });
  $('print').addEventListener('click', function () { window.print(); });
  save(); renderSeasons(); render(); renderScenarioList();
  if (D.offline) D.offline();
})();
