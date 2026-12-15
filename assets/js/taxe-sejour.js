/* Calculateur de taxe de séjour (France, barème 2026). Tout se calcule dans le navigateur. */
(function () {
  var $ = function (id) { return document.getElementById('ts-' + id); };
  if (!$('out')) return;
  var MAX = { p: 4.90, 5: 3.60, 4: 2.60, 3: 1.70, 2: 1.00, 1: 0.80, ch: 0.80 };
  var LAB = { p: 'Palace', 5: '5 étoiles', 4: '4 étoiles', 3: '3 étoiles', 2: '2 étoiles', 1: '1 étoile', ch: 'Chambre d’hôtes' };
  var K = 'mb-taxe-sejour', IDS = ['zone', 'cat', 'rate', 'cap', 'tarif', 'nights', 'adults', 'minors', 'price', 'dep', 'idf', 'lgv', 'reg'];
  var eur = function (n) { return (Math.round(n * 100) / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }).replace(/ /g, ' '); };
  var r2 = function (x) { return Math.round(x * 100 + 1e-9) / 100; };
  var n = function (id) { var x = parseFloat(String($(id).value).replace(',', '.')); return isFinite(x) && x > 0 ? x : 0; };
  var on = function (id) { return $(id).checked; };

  function adds() {
    var a = [];
    if (on('dep')) a.push(['Taxe additionnelle départementale (10 %)', 0.10]);
    if (on('idf')) { a.push(['Taxe additionnelle régionale Île-de-France (15 %)', 0.15]); a.push(['Taxe additionnelle Île-de-France Mobilités (200 %)', 2]); }
    if (on('lgv')) a.push(['Taxe additionnelle ligne nouvelle (34 %)', 0.34]);
    if (on('reg')) a.push(['Simulation : surtaxe régionale (30 %, pas en vigueur)', 0.30]);
    return a;
  }
  function perNight(base) { var parts = adds().map(function (a) { return [a[0], r2(base * a[1])]; }); return { base: base, parts: parts, total: r2(base + parts.reduce(function (s, p) { return s + p[1]; }, 0)) }; }
  function effectiveRate() { return Math.min(5, n('rate')); }
  function baseFor(cat) {
    if (cat !== 'nc') return cat === $('cat').value ? n('tarif') : MAX[cat];
    var people = n('adults') + n('minors'), nights = n('nights');
    if (!people || !nights) return 0;
    var cost = n('price') / nights / people;
    return Math.min(r2(cost * effectiveRate() / 100), n('cap') || MAX.p);
  }
  function show() {
    var cat = $('cat').value, nc = cat === 'nc', paris = $('zone').value === 'paris';
    document.querySelectorAll('.ts-nc').forEach(function (e) { e.hidden = !nc; });
    document.querySelectorAll('.ts-cl').forEach(function (e) { e.hidden = nc; });
    document.querySelector('.ts-other').hidden = paris;
    var nights = n('nights'), adults = n('adults'), b = baseFor(cat), pn = perNight(b);
    var total = r2(pn.total * nights * adults), out = $('out');
    if (!b || !nights) { out.innerHTML = '<p class="pr-warn">Renseignez le nombre de nuits, les voyageurs' + (nc ? ' et le prix du séjour' : ' et le tarif de la commune') + '.</p>'; $('cmp').textContent = ''; return; }
    var h = '<div class="calc-cards"><div class="calc-card"><span>Par adulte et par nuit</span><strong>' + eur(pn.total) + '</strong></div><div class="calc-card"><span>Total à facturer pour le séjour</span><strong>' + eur(total) + '</strong></div></div>';
    h += '<table class="calc-table"><caption>Détail par adulte et par nuit</caption>';
    if (nc) {
      var people = adults + n('minors'), cost = n('price') / nights / people, raw = r2(cost * effectiveRate() / 100);
      h += '<tr><th scope="row">Coût de la nuitée par personne (' + eur(n('price')) + ' ÷ ' + nights + ' nuits ÷ ' + people + ' voyageurs)</th><td>' + eur(cost) + '</td></tr>';
      h += '<tr><th scope="row">Taxe de séjour : ' + String(effectiveRate()).replace('.', ',') + ' % de ce coût' + (raw > b ? ', plafonnée à ' + eur(b) : '') + '</th><td>' + eur(b) + '</td></tr>';
    } else h += '<tr><th scope="row">Taxe de séjour (' + LAB[cat] + ')</th><td>' + eur(b) + '</td></tr>';
    pn.parts.forEach(function (p) { h += '<tr><th scope="row">' + p[0] + '</th><td>' + eur(p[1]) + '</td></tr>'; });
    h += '<tr class="calc-sum"><th scope="row">Total par adulte et par nuit</th><td>' + eur(pn.total) + '</td></tr></table>';
    h += '<p>' + eur(pn.total) + ' × ' + nights + ' nuit' + (nights > 1 ? 's' : '') + ' × ' + adults + ' adulte' + (adults > 1 ? 's' : '') + ' = <strong>' + eur(total) + '</strong>' + (n('minors') ? (n('minors') > 1 ? ' (les ' + n('minors') + ' mineurs sont exonérés).' : ' (le mineur est exonéré).') : '.') + ' À indiquer sur une ligne séparée du loyer, sauf si la plateforme la collecte déjà.</p>';
    out.innerHTML = h;
    var rows = ['1', '2', '3', '4', '5'].map(function (c) { var pc = perNight(c === cat ? b : MAX[c]).total, t = r2(pc * nights * adults); return '<tr><th scope="row">' + LAB[c] + '</th><td>' + eur(pc) + '</td><td>' + eur(t) + '</td><td>' + (nc ? (t < total ? '− ' + eur(total - t) : '+ ' + eur(t - total)) : '') + '</td></tr>'; });
    $('cmp').innerHTML = '<table class="calc-table"><tr><th>Classement</th><th>Par adulte et par nuit</th><th>Pour ce séjour</th><th>' + (nc ? 'Écart avec non classé' : '') + '</th></tr>' + rows.join('') + '</table><p class="calc-small">' + (paris ? 'Tarifs de Paris 2026 et 2027 annoncés par la Ville, sous réserve de modification législative.' : 'Maximums nationaux 2026 et 2027, et non tarifs votés par votre commune : comparaison indicative seulement.') + ' Mêmes taxes additionnelles que ci-dessus.</p>';
    save();
  }
  function save() { try { var o = {}; IDS.forEach(function (k) { var e = $(k); o[k] = e.type === 'checkbox' ? e.checked : e.value; }); localStorage.setItem(K, JSON.stringify(o)); } catch (e) { } }
  function load() {
    var q = new URLSearchParams(location.search), o = null;
    try { o = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { }
    IDS.forEach(function (k) { var e = $(k), v = q.has(k) ? q.get(k) : o && k in o ? o[k] : null; if (v === null) return; if (e.type === 'checkbox') e.checked = v === true || v === '1' || v === 'true'; else e.value = v; });
  }
  function preset() {
    var paris = $('zone').value === 'paris', cat = $('cat').value;
    if (cat !== 'nc') $('tarif').value = MAX[cat].toFixed(2);
    if (paris) { $('rate').value = 5; $('cap').value = '4.90'; $('dep').checked = true; $('idf').checked = true; $('lgv').checked = false; }
  }
  $('zone').addEventListener('change', function () { preset(); if ($('zone').value !== 'paris') $('idf').checked = false; show(); });
  $('cat').addEventListener('change', function () { preset(); show(); });
  document.querySelector('.ts-tool').addEventListener('input', show);
  document.querySelector('.ts-tool').addEventListener('change', show);
  function text() { return document.getElementById('ts-out').innerText; }
  $('copy').addEventListener('click', function () { navigator.clipboard.writeText(text()).then(function () { $('msg').textContent = 'Copié'; }, function () { $('msg').textContent = 'Copie impossible'; }); });
  $('link').addEventListener('click', function () {
    var p = new URLSearchParams(); IDS.forEach(function (k) { var e = $(k); p.set(k, e.type === 'checkbox' ? (e.checked ? '1' : '0') : e.value); });
    var u = location.origin + location.pathname + '?' + p; navigator.clipboard.writeText(u).then(function () { $('msg').textContent = 'Lien copié'; }, function () { $('msg').textContent = u; });
  });
  $('print').addEventListener('click', function () { window.print(); });
  window.MargeTaxeSejour = { snapshot: function () {
    var nights = n('nights'), adults = n('adults'), minors = n('minors'), base = baseFor($('cat').value);
    if (!nights || !adults || !base || !Number.isInteger(nights) || !Number.isInteger(adults) || !Number.isInteger(minors)) return null;
    var per = perNight(base);
    return { zone: $('zone').value, category: $('cat').value, nights: nights, adults: adults, minors: minors,
      base: base, additions: r2(per.total - base), perNight: per.total, total: r2(per.total * nights * adults) };
  } };
  load(); show();
})();
