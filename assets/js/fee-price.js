/* Prix à afficher par canal (Airbnb, Vrbo, Booking.com, direct) pour garder le même versement.
   Réglages gardés dans ce navigateur (localStorage) et dans le lien partagé ; rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('fp-' + id); };
  var KEY = 'mb-fee-price-v1';
  var IDS = ['night', 'clean', 'stay', 'nights', 'old', 'oldfee', 'fa', 'fv', 'fb', 'fbp', 'fd', 'fdx'];
  var DEF = { night: 150, clean: 90, stay: 3, nights: 180, old: '', oldfee: 3, fa: 15.5, fv: 12, fb: 15, fbp: 2, fd: 2.9, fdx: 0.3 };
  var S = D.get(KEY) || {};
  if (!S.v) S = { v: 1, f: {}, seasons: [{ n: 'Low season', p: 120 }, { n: 'Mid season', p: 150 }, { n: 'Peak season', p: 220 }] };
  var q = new URLSearchParams(location.search);
  IDS.forEach(function (k) { if (q.has(k)) S.f[k] = q.get(k); });
  if (q.has('s')) { try { S.seasons = JSON.parse(q.get('s')); } catch (e) { } }
  function val(k) { var v = S.f[k]; if (v === undefined || v === '') return DEF[k] === '' ? 0 : +DEF[k]; return D.num(v); }
  function save() { D.set(KEY, S); }
  var m = D.money;
  function pct(x) { return (Math.round(x * 10) / 10).toLocaleString('en-US') + '%'; }

  function channels() {
    var fdx = val('fdx');
    return [
      { k: 'Airbnb', f: val('fa') / 100, note: 'host-only fee' },
      { k: 'Vrbo', f: val('fv') / 100, note: 'commission; guest also pays Vrbo’s traveler fee' },
      { k: 'Booking.com', f: (val('fb') + val('fbp')) / 100, note: 'commission + payment fee' },
      { k: 'Direct (card)', f: val('fd') / 100, fix: fdx, note: 'card fee; fixed fee added to cleaning' },
    ];
  }
  function list(x, f) { return f >= 1 ? NaN : x / (1 - f); }

  function render() {
    var night = val('night'), clean = val('clean'), stay = Math.max(val('stay'), 0.1), nights = val('nights');
    var stays = nights / stay, T = night * stay + clean;
    var rows = channels().map(function (c) {
      var ln = list(night, c.f), lc = list(clean + (c.fix || 0), c.f), gross = ln * stay + lc, fee = gross - T;
      return { c: c, ln: ln, lc: lc, gross: gross, fee: fee, year: fee * stays, rise: night ? (ln / night - 1) * 100 : 0 };
    });
    var best = rows[3], worst = rows.slice(0, 3).reduce(function (a, b) { return b.fee > a.fee ? b : a; });
    var h = '<div class="sh-score">' +
      '<div><span>You keep per stay</span><strong>' + m(T) + '</strong><small>' + stay + ' nights + cleaning</small></div>' +
      '<div><span>Airbnb nightly price to list</span><strong>' + m(rows[0].ln) + '</strong><small>+' + pct(rows[0].rise) + ' over your payout</small></div>' +
      '<div><span>Vrbo nightly price to list</span><strong>' + m(rows[1].ln) + '</strong><small>+' + pct(rows[1].rise) + '</small></div>' +
      '<div><span>Each stay booked direct instead of ' + worst.c.k + '</span><strong>' + m(worst.fee - best.fee) + '</strong><small>saved in fees</small></div></div>';
    h += '<div class="sh-logwrap"><table class="sh-log fp-table" id="fp-table"><thead><tr><th>Channel</th><th>Nightly price to list</th><th>Cleaning fee to list</th><th>Fees per stay</th><th>Fees per year</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td><strong>' + r.c.k + '</strong><small>' + pct(r.c.f * 100) + ' ' + r.c.note + (r.c.fix ? ' (' + m(r.c.fix) + ')' : '') + '</small></td><td>' + m(r.ln) + '</td><td>' + m(r.lc) + '</td><td>' + m(r.fee) + '</td><td>' + m(r.year) + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
    h += '<p class="sh-pace">Based on ' + Math.round(nights) + ' nights a year, about ' + Math.round(stays) + ' stays. Shifting 10% of those stays from ' + worst.c.k + ' to direct bookings would save about <strong>' + m((worst.fee - best.fee) * stays * 0.1) + ' a year</strong> in fees, before the cost of your booking website and your time.</p>';
    var old = val('old');
    if (old > 0) {
      var of = val('oldfee') / 100, keep = old * (1 - of), newP = list(keep, val('fa') / 100), lost = old * (1 - of) - old * (1 - val('fa') / 100);
      h += '<div class="sh-warn"><p><strong>Split fee to host-only fee:</strong> at ' + m(old) + ' a night on the split fee you kept ' + m(keep) + '. To keep it now, list <strong>' + m(newP) + '</strong> (+' + pct((newP / old - 1) * 100) + '). If you left the price at ' + m(old) + ', you lose ' + m(lost) + ' a night, about ' + m(lost * nights) + ' over ' + Math.round(nights) + ' nights.</p></div>';
    }
    $('out').innerHTML = h;
    renderGrid();
  }

  function renderSeasons() {
    $('seasons').innerHTML = S.seasons.map(function (s, i) {
      return '<div class="pr-grid fp-season" data-i="' + i + '"><div class="s-field"><label for="fp-sn' + i + '">Season or day type</label><input id="fp-sn' + i + '" data-k="n" type="text" value="' + D.esc(s.n) + '"></div>' +
        '<div class="s-field"><label for="fp-sp' + i + '">Payout per night</label><span class="tk-in"><input id="fp-sp' + i + '" data-k="p" type="number" inputmode="decimal" min="0" step="1" value="' + D.esc(s.p) + '"><span class="tk-u" aria-hidden="true">$</span></span></div>' +
        '<div><button type="button" class="co-x" data-rm="' + i + '" aria-label="Remove ' + D.esc(s.n) + '">×</button></div></div>';
    }).join('');
  }
  function renderGrid() {
    var ch = channels();
    $('grid').innerHTML = S.seasons.length ? '<div class="sh-logwrap"><table class="sh-log fp-table" id="fp-gridt"><thead><tr><th>Season</th><th>You keep</th>' + ch.map(function (c) { return '<th>' + c.k + '</th>'; }).join('') + '</tr></thead><tbody>' +
      S.seasons.map(function (s) { var p = D.num(s.p); return '<tr><td>' + D.esc(s.n) + '</td><td>' + m(p) + '</td>' + ch.map(function (c) { return '<td>' + m(list(p, c.f)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '';
  }
  function tableText(id) {
    var t = document.getElementById(id); if (!t) return '';
    return Array.from(t.rows).map(function (r) { return Array.from(r.cells).map(function (c) { return c.firstChild && c.firstChild.textContent ? c.firstChild.textContent : c.textContent; }).join('\t'); }).join('\n');
  }
  function flash(t) { $('msg').textContent = t; setTimeout(function () { $('msg').textContent = ''; }, 2500); }

  IDS.forEach(function (k) {
    var el = $(k); if (!el) return;
    el.placeholder = DEF[k] === '' ? el.placeholder : DEF[k];
    if (S.f[k] !== undefined) el.value = S.f[k];
    el.addEventListener('input', function () { S.f[k] = el.value; save(); render(); });
  });
  $('seasons').addEventListener('input', function (e) { var row = e.target.closest('[data-i]'); if (!row) return; S.seasons[+row.dataset.i][e.target.dataset.k] = e.target.value; save(); renderGrid(); });
  $('seasons').addEventListener('click', function (e) { var i = e.target.getAttribute('data-rm'); if (i === null) return; S.seasons.splice(+i, 1); save(); renderSeasons(); renderGrid(); });
  $('addseason').addEventListener('click', function () { S.seasons.push({ n: 'Weekend', p: 180 }); save(); renderSeasons(); renderGrid(); });
  $('copy').addEventListener('click', function () { var t = tableText('fp-table') + (S.seasons.length ? '\n\n' + tableText('fp-gridt') : ''); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { flash('Table copied.'); }, function () { flash('Copy failed: select the table instead.'); }); });
  $('link').addEventListener('click', function () {
    var u = new URL(location.href.split('?')[0]); IDS.forEach(function (k) { if (S.f[k] !== undefined && S.f[k] !== '') u.searchParams.set(k, S.f[k]); }); u.searchParams.set('s', JSON.stringify(S.seasons));
    (navigator.clipboard ? navigator.clipboard.writeText(u.toString()) : Promise.reject()).then(function () { flash('Link copied.'); }, function () { prompt('Copy this link:', u.toString()); });
  });
  $('print').addEventListener('click', function () { window.print(); });
  renderSeasons(); render();
  if (D.offline) D.offline();
})();
