/* Compteur de nuits louées : limite des 120 / 90 jours (France) ou règle des 14 jours (États-Unis).
   Les séjours restent dans ce navigateur (localStorage). Rien n'est envoyé. */
(function () {
  var root = document.querySelector('.nt-tool'); if (!root) return;
  var fr = root.getAttribute('data-lang') === 'fr';
  var $ = function (id) { return document.getElementById('nt-' + id); };
  var K = fr ? 'mb-nuits-fr' : 'mb-nights-us';
  var D = { stays: [], limit: '120', custom: 100, personal: 300 };
  try { var saved = JSON.parse(localStorage.getItem(K) || 'null'); if (saved && saved.stays) D = Object.assign(D, saved); } catch (e) { }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (n) { n = +n || 0; return fr ? n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }).replace(/ /g, ' ') : n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }); };
  var day = function (s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  var fmt = function (s) { try { return day(s).toLocaleDateString(fr ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }) + (s.slice(0, 4) !== $('year').value ? ' ' + s.slice(0, 4) : ''); } catch (e) { return s; } };
  function nightsIn(st, y) { // nuits du séjour comprises dans l'année y
    var a = day(st.a), d = day(st.d), s = Date.UTC(y, 0, 1), e = Date.UTC(y + 1, 0, 1);
    var from = Math.max(a, s), to = Math.min(d, e);
    return to > from ? Math.round((to - from) / 864e5) : 0;
  }
  function limit() { return fr ? (D.limit === 'x' ? Math.max(1, +D.custom || 120) : +D.limit) : 14; }
  function persist() { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) { } }
  function render() {
    var y = +$('year').value, L = limit(), stays = D.stays.filter(function (s) { return nightsIn(s, y) > 0; }).sort(function (a, b) { return a.a < b.a ? -1 : 1; });
    var used = stays.reduce(function (t, s) { return t + nightsIn(s, y); }, 0), left = L - used;
    var cash = stays.reduce(function (t, s) { var n = nightsIn(s, y), all = Math.round((day(s.d) - day(s.a)) / 864e5) || 1; return t + (+s.amt || 0) * n / all; }, 0);
    var byP = {}; stays.forEach(function (s) { byP[s.p] = (byP[s.p] || 0) + nightsIn(s, y); });
    var pctUsed = Math.min(100, used / L * 100), cls = used > L ? 'nt-over' : used >= L * 0.8 ? 'nt-near' : 'nt-ok';
    var h = '<div class="calc-cards"><div class="calc-card"><span>' + (fr ? 'Nuits louées en ' : 'Rental days in ') + y + '</span><strong>' + used + '</strong></div><div class="calc-card"><span>' + (fr ? 'Restant avant la limite de ' + L + ' jours' : 'Tax-free days left (limit 14)') + '</span><strong>' + Math.max(0, left) + '</strong></div></div>';
    h += '<div class="nt-bar ' + cls + '" role="img" aria-label="' + used + ' / ' + L + '"><i style="width:' + pctUsed + '%"></i></div>';
    if (fr) {
      h += '<p class="' + cls + '-t">' + (used > L ? '<strong>Limite dépassée de ' + (used - L) + ' nuit' + (used - L > 1 ? 's' : '') + '.</strong> Pour une résidence principale, l’amende civile peut aller jusqu’à 15 000 € : bloquez vos calendriers et vérifiez votre situation.' : used >= L * 0.8 ? '<strong>Plus que ' + left + ' nuit' + (left > 1 ? 's' : '') + '.</strong> Pensez à bloquer les dates sur toutes vos plateformes.' : 'Vous êtes à ' + Math.round(pctUsed) + ' % de la limite.') + '</p>';
    } else {
      var resid = +D.personal || 0, need = Math.max(14, Math.ceil(used * 0.1)), isRes = resid > need;
      h += '<p class="' + cls + '-t">' + (used >= 15 ? '<strong>' + used + ' rental days: the 14-day exclusion no longer applies for ' + y + '.</strong> All the rent for the year (' + money(cash) + ' logged) is reportable, with expenses split between rental and personal use.' : used === 14 ? '<strong>You have used all 14 days.</strong> The ' + money(cash) + ' logged generally stays excluded, but one more rental day this year would make all of it reportable.' : used >= 12 ? '<strong>Only ' + left + ' day' + (left > 1 ? 's' : '') + ' left.</strong> One more booking could make the whole year’s rent taxable.' : 'Rent logged so far: ' + money(cash) + (isRes ? ', generally excluded from income while you stay at 14 days or fewer.' : '.')) + '</p>';
      h += '<p class="calc-small">' + (isRes ? 'Personal use: ' + resid + ' days, more than the ' + need + ' needed for the home to count as your residence.' : '<strong>Check personal use:</strong> ' + resid + ' days is not more than ' + need + ' (the greater of 14 days or 10% of rental days), so the home may not count as a residence for this rule.') + '</p>';
    }
    var ps = Object.keys(byP); if (ps.length > 1) h += '<p class="calc-small">' + ps.map(function (p) { return esc(p) + (fr ? ' : ' : ': ') + byP[p]; }).join(' · ') + '</p>';
    $('sum').innerHTML = h;
    $('list').innerHTML = stays.length ? '<table class="calc-table nt-table"><tr><th>' + (fr ? 'Séjour' : 'Stay') + '</th><th>' + (fr ? 'Canal' : 'Channel') + '</th><th>' + (fr ? 'Nuits' : 'Days') + '</th><th>' + (fr ? 'Montant' : 'Rent') + '</th><th><span class="sr-only">' + (fr ? 'Supprimer' : 'Delete') + '</span></th></tr>' + stays.map(function (s) { return '<tr><th scope="row">' + fmt(s.a) + ' → ' + fmt(s.d) + '</th><td>' + esc(s.p) + '</td><td>' + nightsIn(s, y) + '</td><td>' + (s.amt ? money(s.amt) : '–') + '</td><td><button type="button" class="pr-link" data-del="' + s.id + '" aria-label="' + (fr ? 'Supprimer ce séjour' : 'Delete this stay') + '">✕</button></td></tr>'; }).join('') + '</table>' : '<p class="calc-small">' + (fr ? 'Aucun séjour noté pour ' + y + '. Ajoutez le premier ci-dessus.' : 'No rental logged for ' + y + '. Add the first one above.') + '</p>';
  }
  function err(m) { $('err').textContent = m || ''; }
  $('add').addEventListener('click', function () {
    var a = $('a').value, d = $('d').value;
    if (!a || !d) return err(fr ? 'Indiquez les dates d’arrivée et de départ.' : 'Enter check-in and checkout dates.');
    if (d <= a) return err(fr ? 'Le départ doit être après l’arrivée.' : 'Checkout must be after check-in.');
    var clash = D.stays.some(function (s) { return a < s.d && d > s.a; });
    D.stays.push({ id: Date.now().toString(36), a: a, d: d, p: $('p').value, amt: parseFloat(String($('amt').value).replace(',', '.')) || 0 });
    persist(); err(clash ? (fr ? 'Ajouté, mais ce séjour chevauche un autre : vérifiez qu’il n’est pas en double.' : 'Added, but it overlaps another stay: check it is not a duplicate.') : '');
    $('year').value = String(day(a).getUTCFullYear()); $('a').value = d; $('d').value = ''; $('amt').value = ''; render();
  });
  $('list').addEventListener('click', function (e) { var b = e.target.closest('[data-del]'); if (!b) return; D.stays = D.stays.filter(function (s) { return s.id !== b.getAttribute('data-del'); }); persist(); render(); });
  $('year').addEventListener('change', render);
  if (fr) {
    $('limit').value = D.limit; $('custom').value = D.custom;
    var showCustom = function () { document.querySelector('.nt-custom').hidden = $('limit').value !== 'x'; };
    $('limit').addEventListener('change', function () { D.limit = $('limit').value; showCustom(); persist(); render(); });
    $('custom').addEventListener('input', function () { D.custom = +$('custom').value; persist(); render(); });
    showCustom();
  } else {
    $('personal').value = D.personal;
    $('personal').addEventListener('input', function () { D.personal = +$('personal').value; persist(); render(); });
  }
  function download(name, type, text) { var u = URL.createObjectURL(new Blob([text], { type: type })), l = document.createElement('a'); l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); }
  $('csv').addEventListener('click', function () {
    var y = +$('year').value, sep = fr ? ';' : ',', rows = [fr ? ['Arrivée', 'Départ', 'Canal', 'Nuits ' + y, 'Montant'] : ['Check-in', 'Checkout', 'Channel', 'Days in ' + y, 'Rent']];
    D.stays.filter(function (s) { return nightsIn(s, y) > 0; }).forEach(function (s) { rows.push([s.a, s.d, s.p, nightsIn(s, y), fr ? String(s.amt || 0).replace('.', ',') : s.amt || 0]); });
    download((fr ? 'nuits-louees-' : 'rental-days-') + y + '.csv', 'text/csv;charset=utf-8', '﻿' + rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(sep); }).join('\r\n'));
  });
  $('print').addEventListener('click', function () { window.print(); });
  $('save').addEventListener('click', function () { download((fr ? 'sauvegarde-nuits' : 'rental-days-backup') + '.json', 'application/json', JSON.stringify(D)); $('msg').textContent = fr ? 'Sauvegarde téléchargée' : 'Backup downloaded'; });
  $('load').addEventListener('click', function () { $('file').click(); });
  $('file').addEventListener('change', function () {
    var f = this.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () { try { var o = JSON.parse(r.result); if (!o || !Array.isArray(o.stays)) throw 0; D = Object.assign(D, o); persist(); if (fr) { $('limit').value = D.limit; $('custom').value = D.custom; } else $('personal').value = D.personal; render(); $('msg').textContent = fr ? 'Sauvegarde restaurée' : 'Backup restored'; } catch (e) { $('msg').textContent = fr ? 'Fichier illisible' : 'Unreadable file'; } };
    r.readAsText(f);
  });
  $('clear').addEventListener('click', function () {
    if (!D.stays.length) return;
    if ($('clear').dataset.sure !== '1') { $('clear').dataset.sure = '1'; $('clear').textContent = fr ? 'Confirmer : tout effacer' : 'Confirm: erase everything'; return; }
    D.stays = []; persist(); $('clear').dataset.sure = ''; $('clear').textContent = fr ? 'Tout effacer' : 'Erase everything'; render();
  });
  render();
})();
