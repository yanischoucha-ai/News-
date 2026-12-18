/* Facture impayée (France) : pénalités de retard et indemnité de 40 € (professionnels), intérêts au taux légal (particuliers),
   étapes de relance, lettres en PDF, suivi des factures. Données gardées dans ce navigateur, rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('ip-' + id); };
  var KEY = 'mb-impayes-v1';
  var F = ['type', 'client', 'address', 'ref', 'amount', 'inv', 'due', 'rate', 'md', 'kind', 'by'];
  var BIZ = ['company', 'siret', 'caddr', 'contact', 'signer', 'iban'];
  /* Taux par semestre (Entreprendre Service-Public F23211, arrêté du 26 juin 2026). 2027-S1 pénalités : BCE 2,90 % en vigueur au 1er janv. 2027 (décision du 17 déc. 2026, effet le 23 déc.) + 10 points.
     Taux légal 2027-S1 : provisoire (reprend le 2e semestre 2026) jusqu'à l'arrêté de fin décembre. */
  var PEN = { '2025-2': 12.15, '2026-1': 12.15, '2026-2': 12.40, '2027-1': 12.90 };
  var LEG = { '2026-1': 2.62, '2026-2': 2.75, '2027-1': 2.75 };
  var PROV = { pen: {}, leg: { '2027-1': true } };
  var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
  var S = D.get(KEY); if (!S || !S.inv) S = { v: 1, biz: {}, inv: [], cur: null };
  function blank() { return { id: uid(), type: 'pro', kind: 'r1', letter: '' }; }
  if (!S.inv.length) S.inv.push(blank());
  function J() { for (var i = 0; i < S.inv.length; i++) if (S.inv[i].id === S.cur) return S.inv[i]; return null; }
  if (!S.cur || !J()) S.cur = S.inv[0].id;
  function save() { D.set(KEY, S); }
  function pd(s) { if (!s) return null; var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function addY(d, n) { return new Date(d.getFullYear() + n, d.getMonth(), d.getDate()); }
  function today() { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  function fmt(d) { return D.dayFr(iso(d)); }
  function pc(x) { return String(Math.round(x * 100) / 100).replace('.', ',') + ' %'; }
  function sem(d) { return d.getFullYear() + '-' + (d.getMonth() < 6 ? 1 : 2); }
  function yearDays(d) { var y = d.getFullYear(); return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 366 : 365; }

  /* Intérêts simples jour par jour, du lendemain de « from » jusqu'à aujourd'hui inclus. */
  function accrue(amount, from, table, fixed, prov) {
    var out = { total: 0, days: 0, missing: 0, prov: false, parts: {} }; if (!from || !(amount > 0)) return out;
    var d = addD(from, 1), end = today();
    while (d <= end) {
      var k = sem(d), r = fixed != null ? fixed : table[k];
      if (r == null) out.missing++;
      else { out.total += amount * r / 100 / yearDays(d); out.parts[k] = r; if (fixed == null && prov && prov[k]) out.prov = true; }
      out.days++; d = addD(d, 1);
    }
    out.total = Math.round(out.total * 100) / 100; return out;
  }
  function calc(j) {
    var amt = D.num(j.amount), due = pd(j.due), md = pd(j.md), late = due ? Math.round((today() - due) / 864e5) : 0, c = { amt: amt, late: late, due: due };
    if (j.type === 'pro') {
      var fixed = j.rate !== undefined && j.rate !== '' ? D.num(j.rate) : null;
      c.pen = late > 0 ? accrue(amt, due, PEN, fixed, PROV.pen) : accrue(0);
      c.ind = late > 0 ? 40 : 0; c.total = Math.round((amt + c.pen.total + c.ind) * 100) / 100; c.fixed = fixed;
      if (fixed != null && fixed < 8.25) c.low = true;
      c.presc = due ? addY(due, 5) : null;
    } else {
      c.int = md ? accrue(amt, md, LEG, null, PROV.leg) : accrue(0);
      c.total = Math.round((amt + c.int.total) * 100) / 100; c.presc = due ? addY(due, 2) : null;
    }
    if (due) {
      c.steps = [
        { d: addD(due, 1), t: 'Relance amiable (courriel ou appel, facture jointe)', l: 'r1' },
        { d: addD(due, 15), t: 'Deuxième relance, plus ferme', l: 'r2' },
        { d: addD(due, 30), t: 'Mise en demeure par lettre recommandée avec accusé de réception', l: 'r3', key: true },
        { d: addD(due, 45), t: amt + (c.pen ? c.pen.total : 0) <= 5000 ? 'Sans paiement : procédure simplifiée des petites créances (commissaire de justice) ou injonction de payer' : 'Sans paiement : injonction de payer au tribunal du lieu du débiteur' },
      ];
    }
    return c;
  }
  function nextStep(c) { if (!c.steps) return null; var t = today(); for (var i = 0; i < c.steps.length; i++) if (c.steps[i].d >= t) return c.steps[i]; return c.steps[c.steps.length - 1]; }

  function renderOut() {
    var j = J(), c = calc(j), h = '';
    if (!c.amt || !c.due) { $('out').innerHTML = '<p class="s-form-note">Entrez le reste à payer et la date d’échéance pour voir les montants dus et les étapes.</p>'; return; }
    var box = [['Reste à payer', D.eur(c.amt)]];
    if (j.type === 'pro') {
      box.push(['Pénalités de retard', D.eur(c.pen.total), (c.late > 0 ? c.late + ' jours de retard' + (c.fixed != null ? ' · taux ' + pc(c.fixed) : ' · taux BCE + 10 points') : 'pas encore en retard')]);
      box.push(['Indemnité forfaitaire', D.eur(c.ind), '40 € par facture, sans TVA']);
    } else {
      box.push(['Intérêts au taux légal', D.eur(c.int.total), (j.md ? 'depuis la mise en demeure du ' + D.dayFr(j.md) : 'ne courent qu’après la mise en demeure')]);
    }
    box.push(['Total à réclamer', D.eur(c.total)]);
    h += '<div class="sh-score">' + box.map(function (b) { return '<div><span>' + b[0] + '</span><strong>' + b[1] + '</strong>' + (b[2] ? '<small>' + b[2] + '</small>' : '') + '</div>'; }).join('') + '</div>';
    if (c.low) h += '<p class="pr-warn">Attention : un taux contractuel ne peut pas être inférieur à 3 fois le taux de l’intérêt légal, soit 8,25 % au 2e semestre 2026.</p>';
    var a = c.pen || c.int; if (a && a.missing) h += '<p class="pr-warn">' + a.missing + ' jours sont antérieurs aux taux intégrés : ' + (j.type === 'pro' ? 'saisissez votre taux pour les compter.' : 'les intérêts ne sont comptés qu’à partir de 2026.') + '</p>';
    if (a && a.prov) h += '<p class="s-form-note">Les jours de 2027 utilisent un taux légal provisoire (celui du 2e semestre 2026), en attendant l’arrêté qui fixe le taux du 1er semestre 2027.</p>';
    var t = today();
    h += '<div class="sh-logwrap"><table class="sh-log"><thead><tr><th>Quand</th><th>Étape</th><th></th></tr></thead><tbody>' + c.steps.map(function (s) {
      var past = s.d < t; return '<tr class="' + (past ? 'gp-past' : (Math.round((s.d - t) / 864e5) <= 7 ? 'gp-soon' : '')) + '"><td>' + fmt(s.d) + '</td><td>' + (s.key ? '<strong>' + s.t + '</strong>' : s.t) + '</td><td>' + (s.l ? '<button type="button" class="pr-link" data-l="' + s.l + '">Préparer la lettre</button>' : '') + '</td></tr>';
    }).join('') + '</tbody></table></div>';
    h += '<p class="s-form-note">Repère de prescription : ' + (j.type === 'pro' ? '5 ans entre professionnels' : '2 ans contre un consommateur') + ', soit vers le ' + fmt(c.presc) + ' en comptant depuis l’échéance. Le point de départ exact dépend du cas : agissez bien avant.</p>';
    $('out').innerHTML = h;
  }
  function renderDash() {
    var open = S.inv.filter(function (j) { return (j.client || j.amount) && !j.closed; });
    if (!open.length) { $('dash').innerHTML = '<p class="s-form-note">Aucune facture impayée enregistrée. Remplissez la facture ci-dessous et enregistrez-la : elle apparaîtra ici avec sa prochaine étape.</p>'; return; }
    var tot = open.reduce(function (s, j) { return s + calc(j).total; }, 0);
    $('dash').innerHTML = '<p class="sh-big"><strong>' + D.eur(tot) + '</strong> à réclamer sur ' + open.length + ' facture' + (open.length > 1 ? 's' : '') + '</p><ul class="sh-people">' + open.map(function (j) {
      var c = calc(j), n = nextStep(c);
      return '<li data-id="' + j.id + '"' + (j.id === S.cur ? ' class="gp-cur"' : '') + '><span><strong>' + D.esc(j.client || j.ref || 'Facture sans nom') + '</strong> · ' + D.eur(c.total) + (c.late > 0 ? ' · ' + c.late + ' j de retard' : '') + (n ? '<small>' + fmt(n.d) + ' : ' + n.t + '</small>' : '') + '</span><button type="button" class="pr-link" data-a="open">Ouvrir</button></li>';
    }).join('') + '</ul>';
  }

  /* ---------- lettres ---------- */
  function letter(kind) {
    var j = J(), b = S.biz, c = calc(j), o = D.eur(c.amt), by = j.by ? D.dayFr(j.by) : fmt(addD(today(), kind === 'r3' ? 8 : 10)), ref = j.ref || '[numéro et objet de la facture]';
    var pay = ' Vous pouvez régler par virement' + (b.iban ? ' (IBAN ' + b.iban + ')' : '') + ' ou par chèque.';
    var head = (j.type === 'pro' ? 'Madame, Monsieur,' : 'Madame, Monsieur,') + '\n\n';
    var sign = '\n\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\n' + (b.signer || '[Nom, qualité]') + (b.company ? '\n' + b.company : '');
    var dueTxt = j.due ? 'arrivée à échéance le ' + D.dayFr(j.due) : 'arrivée à échéance';
    if (kind === 'r1') return head + 'Sauf erreur de notre part, la facture ' + ref + ', d’un montant restant dû de ' + o + ', ' + dueTxt + ', n’a pas encore été réglée.\n\nIl s’agit peut-être d’un simple oubli. Pourriez-vous procéder au règlement avant le ' + by + ' ?' + pay + ' Si le paiement est déjà parti, merci de ne pas tenir compte de ce message.\n\nJe reste disponible au ' + (b.contact || '[téléphone]') + ' pour toute question.' + sign;
    if (kind === 'r2') return head + 'Malgré notre précédente relance, la facture ' + ref + ' (' + o + '), ' + dueTxt + ', reste impayée.\n\n' + (j.type === 'pro' ? 'Nous vous rappelons que, conformément à l’article L441-10 du Code de commerce, tout retard de paiement entraîne de plein droit des pénalités de retard' + (c.fixed != null ? ' au taux de ' + pc(c.fixed) : ' au taux de la BCE majoré de 10 points') + ' et une indemnité forfaitaire pour frais de recouvrement de 40 €.\n\n' : '') + 'Merci de régulariser la situation avant le ' + by + '.' + pay + sign;
    var claim = j.type === 'pro' ? 'soit ' + o + ' au principal, augmentés des pénalités de retard prévues à l’article L441-10 du Code de commerce' + (c.fixed != null ? ' au taux de ' + pc(c.fixed) : ' au taux de la BCE majoré de 10 points') + ' (' + D.eur(c.pen.total) + ' à ce jour) et de l’indemnité forfaitaire de 40 € pour frais de recouvrement (article D441-5 du Code de commerce), soit un total de ' + D.eur(c.total) + ' à ce jour' : 'soit ' + o + ', augmentés des intérêts au taux légal à compter de la réception de la présente mise en demeure (article 1231-6 du Code civil)';
    return 'Lettre recommandée avec accusé de réception\n\nObjet : mise en demeure de payer, facture ' + ref + '\n\n' + head + 'Malgré nos relances, vous ne nous avez pas réglé la facture ' + ref + ', ' + dueTxt + ', ' + claim + '.\n\nPar la présente, nous vous mettons en demeure de nous régler cette somme avant le ' + by + '.' + pay + '\n\nÀ défaut de paiement dans ce délai, nous engagerons sans autre avis une procédure de recouvrement, ' + (c.amt <= 5000 ? 'notamment la procédure simplifiée de recouvrement des petites créances ou une requête en injonction de payer' : 'notamment une requête en injonction de payer') + ', dont les frais pourront rester à votre charge.' + sign;
  }
  function setLetter(force) { var j = J(); if (force || !j.letter) j.letter = letter(j.kind || 'r1'); $('letter').value = j.letter; }
  function pdf() {
    var j = J(), b = S.biz; $('status').textContent = 'Création du PDF…';
    D.pdfLib().then(function () { return D.newPdf('Lettre de relance', [595.28, 841.89]); }).then(function (K) {
      var M = 64, p = K.page(), y = K.H - M, g = K.rgb(0.35, 0.35, 0.35);
      if (b.company) { K.text(p, b.company, M, y, 14, K.bold); y -= 16; }
      [b.caddr, b.contact, b.siret ? 'SIRET ' + b.siret.replace(/^siret\s*/i, '') : ''].filter(Boolean).forEach(function (t) { K.text(p, t, M, y, 9.5, K.font, g); y -= 12; });
      var yy = y - 24; [j.client, j.address].filter(Boolean).forEach(function (t) { K.wrap(K.font, t, 10.5, 220, 2).forEach(function (l) { K.text(p, l, K.W - M - 220, yy, 10.5); yy -= 14; }); });
      y = Math.min(y, yy) - 20; K.right(p, (b.caddr ? b.caddr.split(',').pop().replace(/\d{5}/, '').trim() + ', le ' : 'Le ') + D.dayFr(D.today()), K.W - M, y, 10.5); y -= 30;
      K.wrap(K.font, $('letter').value, 10.5, K.W - 2 * M).forEach(function (l) { if (y < M + 30) { p = K.page(); y = K.H - M; } K.text(p, l, M, y, 10.5, /^(Objet|Lettre recommandée)/.test(l) ? K.bold : K.font); y -= 14.5; });
      K.footer((b.company || '') + (j.ref ? ' · ' + j.ref : ''), '', true);
      return K.doc.save();
    }).then(function (bytes) {
      D.deliver(bytes, 'lettre-' + (j.kind === 'r3' ? 'mise-en-demeure' : 'relance') + '-' + (D.slug(j.client || j.ref) || 'facture') + '-' + D.today() + '.pdf', 'application/pdf', $('dl'), $('share'));
      $('status').textContent = 'PDF prêt.';
    }).catch(function () { $('status').textContent = 'Le PDF n’a pas pu être créé : copiez le texte.'; });
  }

  /* ---------- formulaire ---------- */
  function showType() { var t = J().type; document.querySelectorAll('.ip-only').forEach(function (el) { el.hidden = el.getAttribute('data-t') !== t; }); }
  function load() {
    var j = J();
    F.forEach(function (k) { var el = $(k); if (el) el.value = j[k] || (k === 'type' ? 'pro' : k === 'kind' ? 'r1' : ''); });
    BIZ.forEach(function (k) { $(k).value = S.biz[k] || ''; });
    showType(); setLetter(false); renderOut(); renderDash();
  }
  F.forEach(function (k) {
    var el = $(k); if (!el) return;
    el.addEventListener(el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input', function () {
      var j = J(); j[k] = el.value; if (k === 'type') showType(); if (k === 'kind' || k === 'by') j.edited = false;
      setLetter(!j.edited); save(); renderOut();
    });
  });
  BIZ.forEach(function (k) { $(k).addEventListener('input', function () { S.biz[k] = $(k).value; if (!J().edited) setLetter(true); save(); }); });
  $('letter').addEventListener('input', function () { var j = J(); j.letter = $('letter').value; j.edited = true; save(); });
  $('out').addEventListener('click', function (e) { var l = e.target.getAttribute('data-l'); if (!l) return; var j = J(); j.kind = l; j.edited = false; $('kind').value = l; setLetter(true); save(); $('letter').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  function flash(t) { $('msg').textContent = t; setTimeout(function () { $('msg').textContent = ''; }, 2500); }
  $('save').addEventListener('click', function () { J().closed = false; save(); renderDash(); flash('Enregistré sur cet appareil.'); });
  $('paidall').addEventListener('click', function () { J().closed = true; save(); renderDash(); flash('Facture marquée comme payée.'); });
  $('del').addEventListener('click', function () { if (!confirm('Supprimer cette facture de cet appareil ?')) return; S.inv = S.inv.filter(function (j) { return j.id !== S.cur; }); if (!S.inv.length) S.inv.push(blank()); S.cur = S.inv[0].id; save(); load(); });
  $('new').addEventListener('click', function () { var n = blank(), c = J(); if (c) n.type = c.type; S.inv.unshift(n); S.cur = n.id; save(); load(); $('client').focus(); });
  $('dash').addEventListener('click', function (e) { var li = e.target.closest('[data-id]'); if (!li || e.target.getAttribute('data-a') !== 'open') return; S.cur = li.getAttribute('data-id'); save(); load(); $('client').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  $('pdf').addEventListener('click', pdf);
  $('copy').addEventListener('click', function () { (navigator.clipboard ? navigator.clipboard.writeText($('letter').value) : Promise.reject()).then(function () { $('status').textContent = 'Texte copié.'; }, function () { $('status').textContent = 'Copie impossible : sélectionnez le texte.'; }); });
  $('backup').addEventListener('click', function () { D.deliver(JSON.stringify(S), 'factures-impayees-sauvegarde-' + D.today() + '.json', 'application/json', $('dl'), null); });
  $('restore').addEventListener('change', function () { var f = this.files[0]; if (!f) return; f.text().then(function (t) { var x = JSON.parse(t); if (!x.inv) throw 0; S = x; if (!J()) S.cur = S.inv[0].id; save(); load(); flash('Sauvegarde ouverte.'); }).catch(function () { flash('Fichier de sauvegarde illisible.'); }); this.value = ''; });
  $('wipe').addEventListener('click', function () { if (!confirm('Effacer toutes les factures et informations de cet appareil ?')) return; D.set(KEY, null); S = { v: 1, biz: {}, inv: [blank()], cur: null }; S.cur = S.inv[0].id; load(); });
  load();
  if (D.offline) D.offline();
})();
