/* Suivi local de taxe de séjour : aucun envoi de réservations au serveur. */
(function () {
  var root = document.querySelector('.ts-ledger');
  if (!root || !window.MargeTaxeSejour) return;
  var $ = function (id) { return document.getElementById('ts-' + id); };
  var key = 'mb-taxe-sejour-bookings-v1', records = [];
  var money = function (n) { return n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }); };
  var status = function (s) { $('ledger-status').textContent = s; };
  try {
    var stored = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(stored)) records = stored.filter(function (r) {
      return r && typeof r.id === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(r.month) &&
        typeof r.label === 'string' && r.label.length <= 60 && ['host', 'platform'].includes(r.collector) &&
        typeof r.total === 'number' && isFinite(r.total) && r.total >= 0 && r.total < 10000000 &&
        Number.isInteger(r.nights) && r.nights > 0 && Number.isInteger(r.adults) && r.adults > 0 &&
        ['base', 'additions', 'perNight'].every(function (k) { return typeof r[k] === 'number' && isFinite(r[k]); });
    }).slice(0, 500);
  } catch (e) { status('Stockage local indisponible : vérifiez les réglages de votre navigateur.'); }
  var now = new Date(); $('month').value = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
  function persist(next) {
    try { localStorage.setItem(key, JSON.stringify(next)); records = next; return true; }
    catch (e) { status('Enregistrement impossible sur cet appareil. Libérez de l’espace ou exportez vos données.'); return false; }
  }
  function cell(row, value, heading) {
    var el = document.createElement(heading ? 'th' : 'td'); el.textContent = value;
    if (heading) el.scope = 'row'; row.appendChild(el); return el;
  }
  function render() {
    var groups = {}, summary = $('ledger-summary'), rows = $('ledger-rows');
    summary.replaceChildren(); rows.replaceChildren();
    records.forEach(function (r) {
      var g = groups[r.month] || (groups[r.month] = { host: 0, platform: 0, count: 0 });
      g[r.collector] += r.total; g.count++;
    });
    if (!records.length) { var empty = document.createElement('p'); empty.textContent = 'Aucune réservation enregistrée sur cet appareil.'; summary.appendChild(empty); return; }
    var sum = document.createElement('table'); sum.className = 'calc-table';
    var cap = sum.createCaption(); cap.textContent = 'Récapitulatif par mois';
    var header = sum.insertRow(); ['Mois', 'Séjours', 'Calcul : à collecter par vous', 'Calcul : prise en charge plateforme'].forEach(function (h) { var th = document.createElement('th'); th.scope = 'col'; th.textContent = h; header.appendChild(th); });
    Object.keys(groups).sort().forEach(function (month) {
      var row = sum.insertRow(), g = groups[month]; cell(row, month, true); cell(row, String(g.count)); cell(row, money(g.host)); cell(row, money(g.platform));
    }); summary.appendChild(sum);
    var table = document.createElement('table'); table.className = 'calc-table';
    var title = table.createCaption(); title.textContent = 'Réservations enregistrées';
    var head = table.insertRow(); ['Mois', 'Repère', 'Collecte', 'Calcul', 'Montant', ''].forEach(function (h) { var th = document.createElement('th'); th.scope = 'col'; th.textContent = h; head.appendChild(th); });
    records.slice().reverse().forEach(function (r) {
      var row = table.insertRow(); cell(row, r.month, true); cell(row, r.label || 'Sans repère');
      cell(row, r.collector === 'host' ? 'Vous' : 'Plateforme'); cell(row, r.adults + ' adulte(s) × ' + r.nights + ' nuit(s)'); cell(row, money(r.total));
      var action = row.insertCell(), button = document.createElement('button'); button.type = 'button'; button.textContent = 'Supprimer';
      button.setAttribute('aria-label', 'Supprimer ' + (r.label || 'la réservation') + ' de ' + r.month);
      button.addEventListener('click', function () {
        if (!window.confirm('Supprimer cette réservation du suivi local ?')) return;
        if (persist(records.filter(function (item) { return item.id !== r.id; }))) { render(); status('Réservation supprimée.'); }
      }); action.appendChild(button);
    }); rows.appendChild(table);
  }
  $('add-booking').addEventListener('click', function () {
    var month = $('month').value, snapshot = window.MargeTaxeSejour.snapshot();
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) { status('Choisissez un mois valide.'); $('month').focus(); return; }
    if (!snapshot) { status('Indiquez un tarif, au moins un adulte et un nombre entier de nuits et de voyageurs.'); return; }
    if (snapshot.zone !== 'paris' && !$('local-confirm').checked) { status('Vérifiez les tarifs et les taxes additionnelles de votre commune avant d’enregistrer ce calcul.'); $('local-confirm').focus(); return; }
    if (records.length >= 500) { status('Limite de 500 réservations : exportez le CSV avant de supprimer des lignes.'); return; }
    var entry = Object.assign({ id: String(Date.now()) + '-' + Math.random().toString(36).slice(2), month: month,
      label: $('booking').value.trim().slice(0, 60), collector: $('collector').value }, snapshot);
    if (persist(records.concat(entry))) { render(); status('Réservation enregistrée sur cet appareil.'); $('booking').value = ''; }
  });
  $('export-bookings').addEventListener('click', function () {
    if (!records.length) { status('Ajoutez d’abord une réservation.'); return; }
    var safe = function (s) { var v = String(s == null ? '' : s); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    var lines = [['Mois', 'Repère', 'Collectée par', 'Commune', 'Catégorie', 'Nuits', 'Adultes', 'Mineurs', 'Taxe de base par adulte/nuit', 'Taxes additionnelles par adulte/nuit', 'Total par adulte/nuit', 'Total séjour']];
    records.forEach(function (r) { lines.push([r.month, r.label, r.collector === 'host' ? 'Hébergeur' : 'Plateforme', r.zone, r.category, r.nights, r.adults, r.minors, r.base, r.additions, r.perNight, r.total]); });
    var blob = new Blob(['\ufeff' + lines.map(function (line) { return line.map(safe).join(';'); }).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'taxe-sejour-reservations.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000); status('CSV exporté. Conservez-le dans un endroit sûr.');
  });
  render();
})();
