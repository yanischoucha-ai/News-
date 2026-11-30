/* Carnet d'heures d'un loueur de courte durée (États-Unis) : test des 7 jours, tests de « material participation »,
   export PDF / CSV / sauvegarde. Données gardées dans ce navigateur (localStorage), rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('sh-' + id); };
  var KEY = 'mb-str-hours-v1';
  var ROLE = { me: 'Owner (you)', spouse: 'Spouse', cleaner: 'Cleaner', cohost: 'Co-host', pm: 'Property manager', handy: 'Handyman or contractor', other: 'Other' };
  var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
  function blankProp(n) { return { id: uid(), name: n || '', people: [{ id: 'me', name: '', role: 'me' }], log: [], yr: {} }; }
  var S = D.get(KEY);
  if (!S || !S.props || !S.props.length) { S = { v: 1, year: String(new Date().getFullYear()), cur: null, props: [blankProp('')] }; }
  if (!S.cur || !S.props.some(function (p) { return p.id === S.cur; })) S.cur = S.props[0].id;
  var showAll = false, estFor = null;
  function P() { for (var i = 0; i < S.props.length; i++) if (S.props[i].id === S.cur) return S.props[i]; return S.props[0]; }
  function Y() { var p = P(); if (!p.yr[S.year]) p.yr[S.year] = { stays: '', nights: '', personal: '', svc: false }; return p.yr[S.year]; }
  function save() { D.set(KEY, S); }
  function person(id) { var ps = P().people; for (var i = 0; i < ps.length; i++) if (ps[i].id === id) return ps[i]; return null; }
  function pname(pp) { return pp ? (pp.role === 'me' ? (pp.name || 'You') : pp.name) : '?'; }
  function fmtH(h) { return (Math.round(h * 100) / 100).toLocaleString('en-US') + ' h'; }
  function mine(pp) { return pp && (pp.role === 'me' || pp.role === 'spouse'); }

  /* ---------- rendu ---------- */
  function renderProps() {
    $('prop').innerHTML = S.props.map(function (p, i) { return '<option value="' + p.id + '"' + (p.id === S.cur ? ' selected' : '') + '>' + D.esc(p.name || ('Property ' + (i + 1))) + '</option>'; }).join('');
    $('pname').value = P().name; $('me').value = person('me').name || ''; $('year').value = S.year;
    if (!$('year').value) { var o = document.createElement('option'); o.value = o.textContent = S.year; $('year').appendChild(o); $('year').value = S.year; }
    $('delprop').disabled = S.props.length < 2;
    var y = Y(); $('stays').value = y.stays; $('nights').value = y.nights; $('personal').value = y.personal; $('svc').checked = !!y.svc;
    $('ylabel').textContent = S.year;
  }
  function renderPeople() {
    var tot = totals();
    $('who').innerHTML = P().people.map(function (pp) { return '<option value="' + pp.id + '">' + D.esc(pname(pp)) + (pp.role !== 'me' ? ' (' + ROLE[pp.role] + ')' : '') + '</option>'; }).join('');
    $('people').innerHTML = P().people.map(function (pp) {
      return '<li data-id="' + pp.id + '"><span><strong>' + D.esc(pname(pp)) + '</strong> <small>' + ROLE[pp.role] + ' · ' + fmtH(tot.by[pp.id] || 0) + ' in ' + S.year + '</small></span>' +
        (pp.role === 'me' ? '' : (pp.role !== 'spouse' ? '<button type="button" data-a="est">Estimate hours</button>' : '') + '<button type="button" data-a="rm" aria-label="Remove ' + D.esc(pp.name) + '">Remove</button>') + '</li>';
    }).join('');
  }
  function yearLog() { return P().log.filter(function (e) { return e.d && e.d.slice(0, 4) === S.year; }).sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; }); }
  function renderLog() {
    var L = yearLog(); var shown = showAll ? L : L.slice(0, 25);
    $('count').textContent = L.length ? '(' + L.length + ' entr' + (L.length > 1 ? 'ies' : 'y') + ')' : '';
    $('log').innerHTML = shown.length ? shown.map(function (e) {
      return '<tr data-id="' + e.id + '"><td>' + D.esc(D.day(e.d)) + '</td><td>' + D.esc(pname(person(e.p))) + '</td><td>' + D.esc(e.c) + (e.n ? '<small>' + D.esc(e.n) + '</small>' : '') + (e.est ? '<small>Estimate</small>' : '') + '</td><td>' + fmtH(e.h) + '</td><td><button type="button" class="sh-x" aria-label="Delete this entry">×</button></td></tr>';
    }).join('') : '<tr><td colspan="5" class="sh-empty">No hours logged for ' + S.year + ' yet. Start with today’s work above.</td></tr>';
    $('more').hidden = showAll || L.length <= 25;
  }
  function totals() {
    var by = {}, all = 0; yearLog().forEach(function (e) { by[e.p] = (by[e.p] || 0) + e.h; all += e.h; });
    var you = 0, top = { name: '', h: 0 };
    P().people.forEach(function (pp) { var h = by[pp.id] || 0; if (mine(pp)) you += h; else if (h > top.h) top = { name: pname(pp), h: h, role: ROLE[pp.role] }; });
    return { by: by, all: all, you: you, top: top };
  }
  function rental() {
    var y = Y(), st = D.num(y.stays), ni = D.num(y.nights), pe = D.num(y.personal);
    var r = { avg: st > 0 ? ni / st : null, st: st, ni: ni, pe: pe };
    r.short = r.avg != null && (r.avg <= 7 || (r.avg <= 30 && y.svc));
    r.home = ni > 0 && pe > Math.max(14, 0.1 * ni);
    r.under15 = r.home && ni > 0 && ni < 15;
    return r;
  }
  function bar(v, max, label) { var pc = Math.max(0, Math.min(100, v / max * 100)); return '<div class="sh-bar" role="img" aria-label="' + label + '"><span style="width:' + pc.toFixed(1) + '%"></span></div>'; }
  function renderRental() {
    var r = rental(), out = '';
    if (r.avg == null) out = '<p>Enter guest stays and nights to see your average stay.</p>';
    else {
      out = '<p class="sh-big">Average stay: <strong>' + r.avg.toFixed(1) + ' days</strong></p>';
      out += r.avg <= 7 ? '<p class="sh-ok">7 days or less: not a “rental activity” under the passive loss rules. Whether losses are passive now depends on material participation (step 4).</p>'
        : r.short ? '<p class="sh-ok">30 days or less with significant personal services: not a “rental activity”. Material participation decides (step 4). Keep a record of the services you provide.</p>'
          : '<p class="sh-no">More than 7 days on average: this is generally a rental activity, and material participation alone does not make losses non-passive. Ask your tax preparer about the other exceptions and real estate professional status.</p>';
    }
    if (r.home) out += '<p class="sh-warn">Personal use (' + r.pe + ' days) is more than the greater of 14 days or 10% of nights rented (' + Math.max(14, Math.round(r.ni * 0.1 * 10) / 10) + '): the IRS treats the unit as used as a home, which limits rental expenses (Publication 527).' + (r.under15 ? ' Rented fewer than 15 days: the rental income is not reported at all.' : '') + '</p>';
    $('rental').innerHTML = out;
  }
  function renderResult() {
    var t = totals(), r = rental(), now = new Date(), cy = String(now.getFullYear()) === S.year, out = '';
    var t1 = t.you > 500, t3 = t.you > 100 && t.you >= t.top.h;
    out += '<div class="sh-score"><div><span>Your hours' + (P().people.some(function (p) { return p.role === 'spouse'; }) ? ' (with spouse)' : '') + '</span><strong>' + fmtH(t.you) + '</strong></div><div><span>Most hours by another person</span><strong>' + (t.top.h ? fmtH(t.top.h) : '0 h') + '</strong>' + (t.top.h ? '<small>' + D.esc(t.top.name) + '</small>' : '') + '</div><div><span>Your share of all hours</span><strong>' + (t.all ? Math.round(t.you / t.all * 100) + '%' : '–') + '</strong></div></div>';
    out += '<h3>Test 1: more than 500 hours</h3>' + bar(t.you, 500, fmtH(t.you) + ' of 500') + '<p class="' + (t1 ? 'sh-ok' : 'sh-wait') + '">' + (t1 ? 'Met: more than 500 hours logged.' : 'Not met yet: you need more than ' + (Math.round(Math.max(0, 500 - t.you) * 100) / 100).toLocaleString('en-US') + ' more hours.') + '</p>';
    var need3 = Math.max(100.01 - t.you, t.top.h - t.you, 0);
    out += '<h3>Test 3: more than 100 hours, and at least as much as anyone else</h3>' + bar(t.you, Math.max(100, t.top.h || 0), fmtH(t.you)) + '<p class="' + (t3 ? 'sh-ok' : 'sh-wait') + '">' + (t3 ? 'Met on this log: over 100 hours and no one logged more than you.' : 'Not met yet: ' + (t.you <= 100 ? 'you need more than ' + (Math.round((100 - t.you) * 100) / 100) + ' more hours' : '') + (t.you <= 100 && t.top.h > 100 ? ', and ' : '') + (t.top.h > t.you && t.top.h > 100 ? 'at least ' + (Math.round((t.top.h - t.you) * 100) / 100) + ' more hours' : '') + (t.top.h > 100 ? ' (to reach ' + D.esc(t.top.name) + '’s ' + fmtH(t.top.h) + ')' : '') + '.') + '</p>';
    if (!P().people.some(function (p) { return !mine(p); })) out += '<p class="sh-warn">No cleaner, co-host or manager listed. If anyone else works on this property, add them under “People”: Test 3 compares you with every other individual.</p>';
    if (cy && !(t1 && t3)) {
      var end = new Date(now.getFullYear(), 11, 31), days = Math.max(1, Math.ceil((end - now) / 864e5) + 1), wk = days / 7;
      var start = new Date(now.getFullYear(), 0, 1), done = Math.max(1, Math.ceil((now - start) / 864e5) + 1);
      var proj = t.you / done * (done + days - 1);
      out += '<p class="sh-pace">At your logged pace you would reach about <strong>' + fmtH(proj) + '</strong> by December 31. ' + (need3 > 0 ? 'Test 3 needs about <strong>' + (Math.round(need3 / wk * 10) / 10) + ' h a week</strong> until year end (' + days + ' days left).' : '') + '</p>';
    }
    if (r.avg != null && !r.short) out += '<p class="sh-no">Reminder: with an average stay above 7 days, these tests alone do not make the losses non-passive (step 2).</p>';
    out += '<p class="s-form-note">This reads your log against the IRS tests; it is not a ruling on your taxes. Show the PDF to your tax preparer.</p>';
    $('result').innerHTML = out;
  }
  function all() { renderProps(); renderPeople(); renderLog(); renderRental(); renderResult(); }

  /* ---------- saisie ---------- */
  $('date').value = D.today();
  $('prop').addEventListener('change', function () { S.cur = this.value; showAll = false; save(); all(); });
  $('year').addEventListener('change', function () { S.year = this.value; showAll = false; save(); all(); });
  $('pname').addEventListener('input', function () { P().name = this.value; save(); var o = $('prop').options[$('prop').selectedIndex]; if (o) o.textContent = this.value || 'Property'; });
  $('me').addEventListener('input', function () { person('me').name = this.value; save(); renderPeople(); renderLog(); renderResult(); });
  $('addprop').addEventListener('click', function () { var p = blankProp('Property ' + (S.props.length + 1)); S.props.push(p); S.cur = p.id; save(); all(); $('pname').focus(); $('pname').select(); });
  $('delprop').addEventListener('click', function () { if (S.props.length < 2 || !confirm('Delete “' + (P().name || 'this property') + '” and all its hours?')) return; S.props = S.props.filter(function (p) { return p.id !== S.cur; }); S.cur = S.props[0].id; save(); all(); });
  ['stays', 'nights', 'personal'].forEach(function (k) { $(k).addEventListener('input', function () { Y()[k] = this.value; save(); renderRental(); renderResult(); }); });
  $('svc').addEventListener('change', function () { Y().svc = this.checked; save(); renderRental(); renderResult(); });
  Array.prototype.forEach.call(document.querySelectorAll('.sh-chip'), function (b) {
    b.addEventListener('click', function () { $('task').value = b.getAttribute('data-c'); $('hours').value = b.getAttribute('data-h'); $('who').value = 'me'; $('note').focus(); });
  });
  $('form').addEventListener('submit', function (e) {
    e.preventDefault(); var h = D.num($('hours').value), d = $('date').value;
    if (!d || !(h > 0) || h > 24) { $('msg').textContent = 'Enter a date and between 0.05 and 24 hours.'; return; }
    P().log.push({ id: uid(), d: d, p: $('who').value, c: $('task').value, h: h, n: $('note').value.trim() });
    if (d.slice(0, 4) !== S.year) { S.year = d.slice(0, 4); }
    save(); $('hours').value = ''; $('note').value = ''; $('msg').textContent = 'Added: ' + fmtH(h) + '.'; all();
  });
  $('log').addEventListener('click', function (e) {
    if (!e.target.classList.contains('sh-x')) return; var id = e.target.closest('tr').getAttribute('data-id');
    P().log = P().log.filter(function (x) { return x.id !== id; }); save(); renderPeople(); renderLog(); renderResult();
  });
  $('more').addEventListener('click', function () { showAll = true; renderLog(); });
  $('padd').addEventListener('click', function () {
    var n = $('pnew').value.trim(); if (!n) { $('pnew').focus(); return; }
    P().people.push({ id: uid(), name: n, role: $('prole').value }); $('pnew').value = ''; save(); renderPeople(); renderResult();
  });
  $('people').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var id = b.closest('li').getAttribute('data-id'), pp = person(id);
    if (b.getAttribute('data-a') === 'rm') {
      var n = P().log.filter(function (x) { return x.p === id; }).length;
      if (n && !confirm('Remove ' + pp.name + ' and their ' + n + ' log entries?')) return;
      P().people = P().people.filter(function (x) { return x.id !== id; }); P().log = P().log.filter(function (x) { return x.p !== id; }); save(); all();
    } else { estFor = id; $('estname').textContent = pp.name; $('estbox').hidden = false; $('estn').focus(); }
  });
  $('estno').addEventListener('click', function () { $('estbox').hidden = true; estFor = null; });
  $('estok').addEventListener('click', function () {
    var n = D.num($('estn').value), h = D.num($('esth').value); if (!estFor || !(n > 0) || !(h > 0)) return;
    var today = D.today(), d = today.slice(0, 4) === S.year ? today : S.year + '-12-31';
    P().log.push({ id: uid(), d: d, p: estFor, c: 'Cleaning and laundry', h: Math.round(n * h * 100) / 100, n: 'Estimate: ' + n + ' turnovers or visits × ' + h + ' h', est: true });
    $('estbox').hidden = true; $('estn').value = ''; $('esth').value = ''; estFor = null; save(); all();
  });

  /* ---------- exports ---------- */
  function fileBase() { return 'str-hours-' + (D.slug(P().name) || 'property') + '-' + S.year; }
  $('csv').addEventListener('click', function () {
    var q = function (s) { s = String(s == null ? '' : s); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    var rows = [['Property', 'Date', 'Person', 'Role', 'Task', 'Hours', 'Description', 'Estimate']].concat(yearLog().slice().reverse().map(function (e) { var pp = person(e.p); return [P().name, e.d, pname(pp), pp ? ROLE[pp.role] : '', e.c, e.h, e.n || '', e.est ? 'yes' : '']; }));
    var size = D.deliver('﻿' + rows.map(function (r) { return r.map(q).join(','); }).join('\r\n'), fileBase() + '.csv', 'text/csv', $('dl'), $('share'));
    $('status').textContent = 'Spreadsheet ready (' + Math.max(1, Math.round(size / 1024)) + ' KB): opens in Excel, Numbers or Google Sheets.';
  });
  $('pdf').addEventListener('click', function () {
    $('status').textContent = 'Building the PDF…';
    D.pdfLib().then(buildPdf).catch(function (e) { $('status').textContent = 'Could not build the PDF: ' + (e && e.message ? e.message : e); });
  });
  function buildPdf() {
    var p = P(), t = totals(), r = rental(), L = yearLog().slice().reverse(), K, M = 40;
    var title = 'Short-term rental hours log, tax year ' + S.year;
    return D.newPdf(title, [612, 792]).then(function (k) {
      K = k; var rgb = K.rgb, g = rgb(0.35, 0.35, 0.35), pg = K.page(), W = K.W, y = K.H - M;
      K.text(pg, title, M, y - 16, 17, K.bold); y -= 36;
      [['Property', p.name || '(not named)'], ['Owner', person('me').name || '(not named)'], ['Other people', p.people.filter(function (x) { return x.role !== 'me'; }).map(function (x) { return x.name + ' (' + ROLE[x.role] + ')'; }).join(', ') || 'none listed'], ['Prepared', D.stamp(new Date())]].forEach(function (rw) {
        K.text(pg, rw[0] + ':', M, y, 9.5, K.bold, g); K.wrap(K.font, rw[1], 10, W - 2 * M - 90, 3).forEach(function (l) { K.text(pg, l, M + 90, y, 10); y -= 13; }); y -= 2;
      });
      y -= 6; K.line(pg, M, y, W - M, rgb(0.04, 0.48, 0.27), 0.8); y -= 18;
      K.text(pg, 'Summary', M, y, 12, K.bold); y -= 18;
      var sum = [
        ['Hours by owner' + (p.people.some(function (x) { return x.role === 'spouse'; }) ? ' and spouse' : ''), fmtH(t.you)],
        ['Most hours by another individual', t.top.h ? fmtH(t.top.h) + ' (' + t.top.name + ')' : '0 h'],
        ['All hours logged', fmtH(t.all) + (t.all ? ' (owner share ' + Math.round(t.you / t.all * 100) + '%)' : '')],
        ['Test 1: more than 500 hours', t.you > 500 ? 'met on this log' : 'not met on this log'],
        ['Test 3: more than 100 hours and at least as much as anyone', t.you > 100 && t.you >= t.top.h ? 'met on this log' : 'not met on this log'],
        ['Average guest stay', r.avg == null ? 'not entered' : r.avg.toFixed(1) + ' days (' + r.ni + ' nights / ' + r.st + ' stays)' + (r.avg <= 7 ? ', 7 days or less' : '')],
        ['Personal use days', r.pe ? r.pe + (r.home ? ' (more than 14 days or 10% of nights rented)' : '') : '0 or not entered'],
      ];
      sum.forEach(function (rw) { K.text(pg, rw[0], M, y, 9.5, K.font, g); K.text(pg, K.wrap(K.bold, rw[1], 9.5, W - M - 330, 1)[0], 330, y, 9.5, K.bold); y -= 14; });
      y -= 8;
      K.wrap(K.font, 'Tests as described in IRS Publication 925 (Passive Activity and At-Risk Rules). Spouse hours are counted with the owner’s. Entries marked “est.” are estimates. This log is a record, not a tax determination.', 8.5, W - 2 * M).forEach(function (l) { K.text(pg, l, M, y, 8.5, K.font, g); y -= 11; });
      y -= 12; K.text(pg, 'Detailed log (' + L.length + ' entries)', M, y, 12, K.bold); y -= 18;
      var cx = [M, M + 72, M + 170, W - M - 46], head = function () { ['Date', 'Person', 'Task and description', 'Hours'].forEach(function (c, i) { K.text(pg, c, cx[i], y, 8.5, K.bold); }); y -= 5; K.line(pg, M, y, W - M); y -= 12; };
      head();
      L.forEach(function (e) {
        var desc = K.wrap(K.font, e.c + (e.n ? ': ' + e.n : '') + (e.est ? ' (est.)' : ''), 8.5, cx[3] - cx[2] - 8, 4), hgt = desc.length * 10.5 + 4;
        if (y - hgt < M + 24) { pg = K.page(); y = K.H - M - 10; head(); }
        K.text(pg, D.day(e.d), cx[0], y, 8.5); K.text(pg, K.wrap(K.font, pname(person(e.p)), 8.5, 92, 1)[0], cx[1], y, 8.5);
        desc.forEach(function (l, i) { K.text(pg, l, cx[2], y - i * 10.5, 8.5); });
        K.right(pg, (Math.round(e.h * 100) / 100).toFixed(2), W - M, y, 8.5);
        y -= hgt; K.line(pg, M, y + 6, W - M, rgb(0.9, 0.9, 0.9));
      });
      if (!L.length) K.text(pg, 'No entries for this year.', M, y, 9);
      K.footer((p.name || 'Short-term rental') + ' · tax year ' + S.year, 'Made for free with Marge Brief — margebrief.com/en/tools/str-material-participation-tracker');
      return K.doc.save();
    }).then(function (bytes) { var size = D.deliver(bytes, fileBase() + '.pdf', 'application/pdf', $('dl'), $('share')); $('status').textContent = 'PDF ready (' + Math.max(1, Math.round(size / 1024)) + ' KB, ' + L.length + ' entries). Your download has started.'; });
  }
  $('backup').addEventListener('click', function () { D.deliver(JSON.stringify(S), 'str-hours-backup-' + D.today() + '.json', 'application/json', $('dl'), null); $('share').hidden = true; $('status').textContent = 'Backup downloaded. Open it here on any device to restore your log.'; });
  $('restore').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { try { var x = JSON.parse(rd.result); if (!x.props || !x.props.length) throw 0; if (!confirm('Replace the log on this device with this backup?')) return; S = x; if (!S.year) S.year = String(new Date().getFullYear()); S.cur = S.props[0].id; save(); all(); $('status').textContent = 'Backup restored.'; } catch (e) { $('status').textContent = 'This file is not a backup from this tool.'; } };
    rd.readAsText(f); this.value = '';
  });
  $('wipe').addEventListener('click', function () { if (!confirm('Erase every property and every hour logged on this device?')) return; S = { v: 1, year: String(new Date().getFullYear()), cur: null, props: [blankProp('')] }; S.cur = S.props[0].id; save(); all(); });

  all(); D.offline();
})();
