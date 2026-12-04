/* Taux de TVA des travaux (France, règles 2026) et calcul HT / TVA / TTC. Tout se calcule dans le navigateur. */
(function () {
  var $ = function (id) { return document.getElementById('tv-' + id); };
  if (!$('out')) return;
  var K = 'mb-tva-travaux', IDS = ['local', 'age', 'kind', 'ht'];
  var eur = function (n) { return (Math.round(n * 100) / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }).replace(/ /g, ' '); };
  var pct = function (r) { return String(r).replace('.', ',') + ' %'; };
  var mention = '';
  function rule() {
    var local = $('local').value, age = $('age').value, kind = $('kind').value;
    if (local === 'pro') return [20, 'Les taux réduits sont réservés aux locaux à usage d’habitation : un local professionnel ou commercial est à 20 %.'];
    if (kind === 'pv') return [5.5, 'Depuis le 1er octobre 2025, la fourniture et la pose de panneaux photovoltaïques de 9 kWc maximum dans un logement, neuf ou ancien, sont à 5,5 % si l’équipement respecte les critères de l’arrêté du 8 septembre 2025 (bilan carbone des modules notamment). La loi de finances pour 2026 y ajoute une qualification de l’installateur, précisée par arrêté. Sinon, c’est 20 %.'];
    if (kind === 'fossil') return [20, 'Depuis la loi de finances pour 2025, la fourniture ou la pose d’une chaudière susceptible d’utiliser des combustibles fossiles (gaz, fioul) est exclue des taux de 5,5 % et de 10 %, même dans un logement de plus de 2 ans.'];
    if (age === 'non') return [20, 'Les taux réduits ne s’appliquent qu’aux logements achevés depuis plus de 2 ans au début des travaux. Pour un logement plus récent ou une construction neuve, c’est 20 %.'];
    if (kind === 'neuf') return [20, 'Des travaux qui rendent le bâtiment à l’état neuf (plus de la moitié du gros œuvre, ou au moins deux tiers de chacun des éléments de second œuvre), une extension ou une surélévation sont assimilés à une construction neuve : 20 %.'];
    if (kind === 'energ') return [5.5, 'Les travaux de rénovation énergétique listés par le code général des impôts, dans un logement achevé depuis plus de 2 ans, sont à 5,5 %, ainsi que les travaux induits qui leur sont indissociablement liés. Chaque équipement doit respecter des critères techniques précis : vérifiez la liste.'];
    return [10, 'Les travaux d’amélioration, de transformation, d’aménagement et d’entretien d’un logement achevé depuis plus de 2 ans, facturés par une entreprise, sont à 10 %.'];
  }
  function show() {
    var r = rule(), rate = r[0], ht = parseFloat(String($('ht').value).replace(',', '.')) || 0;
    var tva = Math.round(ht * rate) / 100, ttc = ht + tva, at20 = ht * 1.2;
    mention = rate < 20 ? 'Le client certifie que les travaux portent sur un local à usage d’habitation achevé depuis plus de deux ans' + ($('kind').value === 'pv' ? ' (ou sur un logement neuf, pour les panneaux photovoltaïques)' : '') + ', qu’ils ne rendent pas l’immeuble à l’état neuf et que les conditions d’application du taux réduit de TVA de ' + pct(rate) + ' sont remplies. Date, nom et signature du client :' : '';
    if ($('kind').value === 'pv') mention = rate < 20 ? 'Le client certifie que les panneaux photovoltaïques sont installés dans un local à usage d’habitation et que les conditions d’application du taux réduit de TVA de 5,5 % sont remplies. Date, nom et signature du client :' : '';
    var h = '<div class="calc-cards"><div class="calc-card"><span>Taux de TVA</span><strong>' + pct(rate) + '</strong></div><div class="calc-card"><span>Montant TTC</span><strong>' + eur(ttc) + '</strong></div></div>';
    h += '<p>' + r[1] + '</p>';
    h += '<table class="calc-table"><tr><th scope="row">Montant hors taxes</th><td>' + eur(ht) + '</td></tr><tr><th scope="row">TVA à ' + pct(rate) + '</th><td>' + eur(tva) + '</td></tr><tr class="calc-sum"><th scope="row">Total TTC</th><td>' + eur(ttc) + '</td></tr>' + (rate < 20 ? '<tr><th scope="row">Au taux normal de 20 %, le client aurait payé</th><td>' + eur(at20) + '</td></tr><tr><th scope="row">Économie pour le client</th><td>' + eur(at20 - ttc) + '</td></tr>' : '') + '</table>';
    h += rate < 20 ? '<h3>Mention à faire certifier par le client sur le devis ou la facture</h3><blockquote class="tv-mention">' + mention + '</blockquote><p class="calc-small">Formulation proposée : depuis 2025, aucune formule officielle n’est imposée, le client certifie simplement que les conditions sont remplies. Gardez le document signé.</p>' : '<p class="calc-small">Pas de mention particulière à faire certifier : le taux normal s’applique.</p>';
    $('out').innerHTML = h; $('copy').hidden = rate >= 20;
    try { var o = {}; IDS.forEach(function (k) { o[k] = $(k).value; }); localStorage.setItem(K, JSON.stringify(o)); } catch (e) { }
  }
  try { var o = JSON.parse(localStorage.getItem(K) || 'null'); if (o) IDS.forEach(function (k) { if (k in o) $(k).value = o[k]; }); } catch (e) { }
  var q = new URLSearchParams(location.search); IDS.forEach(function (k) { if (q.has(k)) $(k).value = q.get(k); });
  document.querySelector('.tv-tool').addEventListener('input', show);
  document.querySelector('.tv-tool').addEventListener('change', show);
  $('copy').addEventListener('click', function () { navigator.clipboard.writeText(mention).then(function () { $('msg').textContent = 'Mention copiée'; }, function () { $('msg').textContent = 'Copie impossible'; }); });
  $('print').addEventListener('click', function () { window.print(); });
  show();
})();
