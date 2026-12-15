/* Calculateurs gratuits : tout se calcule dans le navigateur. */
(function () {
  var root = document.querySelector('[data-tool]'); if (!root) return;
  var id = root.getAttribute('data-tool'), fr = root.getAttribute('data-lang') === 'fr';
  var nf = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US', { maximumFractionDigits: 1 });
  var cur = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US', { style: 'currency', currency: fr ? 'EUR' : 'USD', maximumFractionDigits: 0 });
  var pct = function (x) { return nf.format(x * 100) + ' %'; };
  function v(n) { var e = root.querySelector('[name=' + n + ']'); var x = parseFloat(e && e.value); if (!e || !isFinite(x)) return 0; if (e.min != null && e.min !== '') x = Math.max(Number(e.min), x); if (e.max != null && e.max !== '') x = Math.min(Number(e.max), x); return x; }
  function set(i, s) { root.querySelector('#o' + i).textContent = s; }
  var na = '–';
  function money2(x) { return new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US', { style: 'currency', currency: fr ? 'EUR' : 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(x); }
  function verdict(s) { var e = root.querySelector('#overdict'); if (e) e.textContent = s; }
  function table(title, head, rows) {
    var t = root.querySelector('#osens'); if (!t) return; t.textContent = '';
    if (!rows.length) return;
    var cap = t.createCaption(); cap.textContent = title;
    [head].concat(rows).forEach(function (r, i) {
      var tr = t.insertRow();
      r.forEach(function (c, j) { var el = document.createElement(i === 0 || j === 0 ? 'th' : 'td'); el.textContent = c; tr.appendChild(el); });
    });
  }
  function run() {
    if (id === 'hotes') {
      var nights = 365 * v('occ') / 100, stays = v('stay') > 0 ? nights / v('stay') : 0;
      var gross = nights * v('rate') + stays * v('cleanfee');
      var net = gross - gross * v('fee') / 100 - stays * v('clean') - 12 * v('fixed');
      set(0, cur.format(gross)); set(1, cur.format(net)); set(2, cur.format(net / 12));
      set(3, v('price') > 0 ? pct(net / v('price')) : na);
    } else if (id === 'artisans') {
      var lostCalls = v('calls') * v('miss') / 100 * v('lost') / 100, jobs = lostCalls * v('close') / 100;
      var rev = jobs * v('job') * 52;
      set(0, nf.format(jobs * 52 / 12)); set(1, cur.format(rev)); set(2, cur.format(rev * v('margin') / 100));
      var per = v('close') / 100 * v('job') * v('lost') / 100 * v('margin') / 100, month = rev * v('margin') / 100 / 12, price = v('service');
      set(3, cur.format(per));
      if (per <= 0) verdict('');
      else if (price > 0) {
        var needCalls = Math.ceil(price / per), missed = v('calls') * v('miss') / 100 * 52 / 12;
        verdict(needCalls > missed
          ? (fr ? 'À ' + cur.format(price) + ' par mois, il faudrait rattraper ' + needCalls + ' appels, plus que vos ' + nf.format(missed) + ' appels manqués par mois : avec ces chiffres, il ne se paie pas.' : 'At ' + cur.format(price) + ' a month it would need to recover ' + needCalls + ' calls, more than the ' + nf.format(missed) + ' you miss: with these numbers it does not pay for itself.')
          : (fr ? 'À ' + cur.format(price) + ' par mois, il se paie à partir de ' + needCalls + ' appels rattrapés, sur environ ' + nf.format(missed) + ' appels manqués par mois.' : 'At ' + cur.format(price) + ' a month it pays for itself from ' + needCalls + ' recovered calls, out of about ' + nf.format(missed) + ' missed calls a month.'));
      } else verdict(fr ? 'Avec ces chiffres, vous perdez environ ' + cur.format(month) + ' de marge par mois. Saisissez le prix d’un service de réponse pour voir s’il se paie.' : 'With these numbers you lose about ' + cur.format(month) + ' of margin a month. Enter the price of an answering service to see whether it pays off.');
      var steps = [10, 20, 30, 40].map(function (m) { return [m + ' %', cur.format(v('calls') * m / 100 * v('lost') / 100 * v('close') / 100 * v('job') * 52 * v('margin') / 100)]; });
      table(fr ? 'Et si vous manquiez moins d’appels ?' : 'What if you missed fewer calls?', fr ? ['Part d’appels manqués', 'Marge perdue par an'] : ['Share of calls missed', 'Margin lost per year'], per > 0 ? steps : []);
    } else if (id === 'tarif') {
      var keep = v('pay'), fixed = v('fixed'), free = 1 - v('reserve') / 100 - (fr ? v('levy') / 100 : 0), need;
      if (fr) { need = keep * (1 + v('paycharge') / 100) + fixed; }
      else {
        var profit = keep / (1 - 0.9235 * 0.153);
        if (0.9235 * profit > 184500) profit = (keep + 0.124 * 184500) / (1 - 0.9235 * 0.029);
        need = profit + fixed;
      }
      var ca = free > 0 ? need / free : 0, perDay = v('hours'), base = v('weeks') * v('days');
      var money = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US', { style: 'currency', currency: fr ? 'EUR' : 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
      set(0, ca > 0 ? cur.format(ca) : na); set(1, nf.format(base * perDay));
      set(2, ca > 0 && base * perDay > 0 ? money.format(ca / (base * perDay)) : na);
      set(3, ca > 0 && base > 0 && perDay > 1 ? money.format(ca / (base * (perDay - 1))) : na);
      var warn = root.querySelector('#owarn'); if (warn) warn.hidden = !(ca > 37500);
      var ok = ca > 0 && base > 0 && perDay > 0;
      verdict(ok ? (fr ? 'En dessous de ' + money2(ca / (base * perDay)) + ' de l’heure, vous n’atteignez pas le revenu visé avec ces hypothèses.' : 'Below ' + money2(ca / (base * perDay)) + ' an hour you will not reach your target pay with these inputs.') : '');
      table(fr ? 'Le tarif selon les heures réellement facturées' : 'Rate by hours actually billed', fr ? ['Heures facturées par jour', 'Tarif minimum'] : ['Billed hours per day', 'Minimum rate'], ok ? [3, 4, 5, 6, 7].map(function (h) { return [String(h), money2(ca / (base * h))]; }) : []);
    } else if (id === 'social') {
      var cost = v('posts') * v('hpost') * v('hour') + v('tools'), visits = v('posts') * v('visits');
      var paid = visits * v('signup') / 100 * v('paid') / 100, gpS = v('arpa') * v('gm') / 100;
      var cacS = paid > 0 ? cost / paid : 0;
      set(0, cur.format(cost)); set(1, nf.format(paid)); set(2, paid > 0 ? cur.format(cacS) : na); set(3, paid > 0 && gpS > 0 ? nf.format(cacS / gpS) : na);
      var needPaid = gpS > 0 ? cost / (12 * gpS) : 0, conv = v('signup') / 100 * v('paid') / 100, needVisits = conv > 0 && v('posts') > 0 ? needPaid / conv / v('posts') : 0;
      verdict(!(gpS > 0) || !conv || !(v('posts') > 0) ? '' : (paid > 0 && cacS / gpS <= 12
        ? (fr ? 'Avec ces chiffres, un client venu des réseaux coûte ' + cur.format(cacS) + ' et se rembourse en ' + nf.format(cacS / gpS) + ' mois. Le seuil pour rester sous 12 mois : ' + nf.format(needVisits) + ' visites par post.' : 'With these numbers, a customer from social costs ' + cur.format(cacS) + ' and pays back in ' + nf.format(cacS / gpS) + ' months. The bar to stay under 12 months: ' + nf.format(needVisits) + ' visits per post.')
        : (fr ? 'Avec ces chiffres, le canal ne se rembourse pas en 12 mois : il faudrait environ ' + nf.format(needVisits) + ' visites par post, ou un coût de production plus bas.' : 'With these numbers the channel does not pay back within 12 months: you would need about ' + nf.format(needVisits) + ' visits per post, or a lower production cost.')));
      table(fr ? 'Selon les visites qu’apporte chaque post' : 'By visits each post brings', fr ? ['Visites par post', 'Clients payants par mois', 'Coût par client'] : ['Visits per post', 'Paying customers a month', 'Cost per customer'], gpS > 0 && conv > 0 && v('posts') > 0 ? [10, 25, 50, 100, 200].map(function (n) { var pd = v('posts') * n * conv; return [String(n), nf.format(pd), pd > 0 ? cur.format(cost / pd) : na]; }) : []);
    } else if (id === 'contenu') {
      var M = Math.min(36, Math.max(1, Math.round(v('months')))), gpC = v('arpa') * v('gm') / 100, convC = v('signup') / 100 * v('paid') / 100, ch = v('churn') / 100;
      var pub = 0, cust = 0, cumCost = 0, cumGp = 0, be = 0, res = null, rows = [];
      for (var m = 1; m <= 36; m++) {
        pub += v('arts'); cumCost += v('arts') * v('cost');
        var live = Math.max(0, pub - v('arts') * v('delay')), visitsC = live * v('visits');
        cust = cust * (1 - ch) + visitsC * convC; cumGp += cust * gpC;
        if (!be && cumGp >= cumCost && cumCost > 0) be = m;
        if (m === M) res = { cost: cumCost, mrr: cust * v('arpa'), cust: cust, visits: visitsC };
        if (m === 6 || m === 12 || m === 18 || m === 24 || m === 36) rows.push([String(m), cur.format(cumCost), cur.format(cust * v('arpa')), cur.format(cumGp - cumCost)]);
      }
      if (!res) res = { cost: cumCost, mrr: cust * v('arpa'), cust: cust, visits: 0 };
      set(0, cur.format(res.cost)); set(1, cur.format(res.mrr)); set(2, nf.format(res.cust)); set(3, be ? (fr ? 'mois ' : 'month ') + be : (fr ? 'au-delà de 36 mois' : 'beyond 36 months'));
      verdict(be ? (fr ? 'La marge cumulée rattrape le coût cumulé du contenu au mois ' + be + '. Ce seuil est une estimation, sous réserve que les hypothèses de trafic, de conversion et de rétention se maintiennent.' : 'Cumulative gross profit catches up with cumulative content cost in month ' + be + '. This is an estimate, assuming traffic, conversion and retention remain consistent.') : (fr ? 'Sur 36 mois, la marge ne rattrape pas le coût du contenu avec ces chiffres : il faut plus de visites par article, un meilleur taux d’inscription ou des articles moins chers.' : 'Over 36 months, gross profit does not catch up with the content cost with these numbers: you need more visits per article, a better signup rate or cheaper articles.'));
      table(fr ? 'Mois par mois' : 'Month by month', fr ? ['Mois', 'Coût cumulé', 'MRR', 'Marge cumulée − coût'] : ['Month', 'Cumulative cost', 'MRR', 'Cumulative gross profit − cost'], rows);
    } else if (id === 'saas') {
      var cac = v('new') > 0 ? v('spend') / v('new') : 0, gp = v('arpa') * v('gm') / 100;
      var ltv = v('churn') > 0 ? gp / (v('churn') / 100) : 0;
      set(0, v('new') > 0 ? cur.format(cac) : na); set(1, gp > 0 && v('new') > 0 ? nf.format(cac / gp) : na);
      set(2, ltv > 0 ? cur.format(ltv) : na); set(3, ltv > 0 && cac > 0 ? nf.format(ltv / cac) + '×' : na);
      var life = v('churn') > 0 ? 100 / v('churn') : 0, pay = gp > 0 ? cac / gp : 0;
      verdict(!(v('new') > 0) || !(gp > 0) || !life ? '' : pay > life
        ? (fr ? 'Un client reste en moyenne ' + nf.format(life) + ' mois mais il en faut ' + nf.format(pay) + ' pour récupérer son coût : l’acquisition perd de l’argent.' : 'A customer stays ' + nf.format(life) + ' months on average but payback takes ' + nf.format(pay) + ': acquisition loses money.')
        : (fr ? 'Le coût d’un client est récupéré en ' + nf.format(pay) + ' mois, pour une durée de vie moyenne de ' + nf.format(life) + ' mois. Pour le récupérer en 12 mois, votre CAC ne doit pas dépasser ' + cur.format(gp * 12) + '.' : 'You recover the cost of a customer in ' + nf.format(pay) + ' months, against an average lifetime of ' + nf.format(life) + ' months. To recover it within 12 months, CAC must stay under ' + cur.format(gp * 12) + '.'));
      table(fr ? 'Ce que change le churn' : 'What churn changes', ['Churn', 'LTV', 'LTV / CAC'], gp > 0 && cac > 0 ? [1, 3, 5, 8].map(function (c) { return [c + ' %', cur.format(gp / (c / 100)), nf.format(gp / (c / 100) / cac) + '×']; }) : []);
    } else if (id === 'concierge') {
      var R = v('rev'), od = v('occd'), oc = v('occc'), adr = v('adr') / 100, r = v('rate') / 100, pf = v('pf') / 100;
      var mf = v('mgrfixed'), tl = v('tools'), hw = v('hours') * 52, hr = v('hr');
      var k = pf < 1 ? 1 / (1 - pf) : 0;
      var ok = R > 0 && od > 0 && od <= 100 && oc > 0 && oc <= 100 && adr > 0 && pf < 1 && r * k < 1;
      var Rc = ok ? R * oc / od * adr : 0, C = r * Rc * k, Nc = Rc - C - mf, Nd = R - tl;
      var be = ok ? Math.max(0, od * (Nd + mf) / (R * adr * (1 - r * k))) : 0, gap = Nd - Nc, ph = hw > 0 ? gap / hw : 0;
      var c2 = function (x) { return cur.format(Math.round(x)); }, pc1 = function (x) { return fr ? pct(x) : nf.format(x * 100) + '%'; };
      var threshold = function (x) { return x > 100 ? (fr ? 'Impossible (> 100 %)' : 'Unreachable (> 100%)') : pc1(x / 100); };
      set(0, ok ? c2(C) : na); set(1, ok ? c2(Nc) : na); set(2, R > 0 ? c2(Nd) : na); set(3, ok ? threshold(be) : na);
      verdict(!ok ? (fr ? 'Entrez des revenus, un prix moyen positif, des occupations entre 1 et 100 %, et des frais de plateforme et une commission cohérents.' : 'Enter revenue, a positive nightly rate, occupancy between 1% and 100%, and valid platform and management fee percentages.')
        : gap > 0 ? (fr ? 'La conciergerie vous laisse ' + c2(gap) + ' de moins par an. ' : 'The manager leaves you ' + c2(gap) + ' less per year. ')
          + (be > 100 ? (fr ? 'Même à 100 % d’occupation, elle ne rattrape pas cette différence avec ces prix et frais. ' : 'Even at 100% occupancy, it cannot close this gap at these rates and costs. ')
            : (fr ? 'Il lui faudrait ' + threshold(be) + ' d’occupation pour égaler votre revenu actuel. ' : 'It would need ' + threshold(be) + ' occupancy to match your current income. '))
          + (hw > 0 ? (fr ? 'Elle libère ' + nf.format(hw) + ' heures par an pour ' + money2(ph) + ' de revenu perdu par heure. ' : 'It frees ' + nf.format(hw) + ' hours a year at ' + money2(ph) + ' of forgone income per hour. ') : '')
          + (hr > 0 && hw > 0 ? (ph <= hr ? (fr ? 'Cette heure vous coûte moins que la valeur que vous lui donnez.' : 'That is below the value you put on an hour of your time.') : (fr ? 'Cette heure vous coûte plus que la valeur que vous lui donnez.' : 'That is above the value you put on an hour of your time.')) : '')
        : (fr ? 'Avec ces hypothèses, la conciergerie vous laisse ' + c2(-gap) + ' de plus par an et libère votre temps. Vérifiez le prix moyen et l’occupation promis sur des logements comparables.' : 'On these assumptions, the manager leaves you ' + c2(-gap) + ' more per year and frees your time. Verify the promised nightly rate and occupancy against comparable homes.'));
      table(fr ? 'Par an selon la commission (mêmes prix, occupation et autres frais)' : 'Per year by fee rate (same nightly rate, occupancy and other costs)', fr ? ['Taux', 'Commission', 'Il reste', 'Écart / seul', 'Équilibre'] : ['Rate', 'Fee', 'You keep', 'vs DIY', 'Break-even'], ok ? [15, 18, 20, 22, 25, 30].map(function (x) { var cc = x / 100 * Rc * k, nn = Rc - cc - mf, bb = x / 100 * k < 1 ? Math.max(0, od * (Nd + mf) / (R * adr * (1 - x / 100 * k))) : 101; return [fr ? x + '\u00a0%' : x + '%', c2(cc), c2(nn), (nn - Nd >= 0 ? '+' : '−') + c2(Math.abs(nn - Nd)), threshold(bb)]; }) : []);
    } else if (id === 'marge') {
      var co = v('cost'), pr = v('price'), tg = v('target') / 100, mg = pr - co;
      var p2 = function (x) { return new Intl.NumberFormat(fr ? 'fr-FR' : 'en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(x); };
      var pc = function (x) { return fr ? p2(x * 100) + ' %' : p2(x * 100) + '%'; };
      set(0, co > 0 && pr > 0 ? money2(mg) : na); set(1, co > 0 && pr > 0 ? pc(mg / co) : na); set(2, pr > 0 ? pc(mg / pr) : na); set(3, co > 0 && pr > 0 ? p2(pr / co) : na);
      var need = tg >= 0 && tg < 1 && co > 0 ? co / (1 - tg) : 0;
      verdict(!(co > 0 && pr > 0) ? '' : (fr
        ? 'Une majoration de ' + pc(mg / co) + ' sur le coût ne laisse que ' + pc(mg / pr) + ' du prix de vente. ' + (need ? 'Pour garder ' + pc(tg) + ' du prix (taux de marque), vendez ' + money2(need) + ' HT, soit un coefficient de ' + p2(need / co) + ' (majoration de ' + pc(need / co - 1) + ').' : '')
        : 'A ' + pc(mg / co) + ' markup on cost leaves only ' + pc(mg / pr) + ' of the selling price as margin. ' + (need ? 'To keep a ' + pc(tg) + ' margin, charge ' + money2(need) + ', a ' + p2(need / co) + '× multiplier (' + pc(need / co - 1) + ' markup).' : '')));
      table(fr ? 'Taux de marque visé : coefficient et prix pour ce coût' : 'Target margin: markup and price for this cost', fr ? ['Taux de marque visé', 'Coefficient', 'Majoration sur le coût', 'Prix de vente HT'] : ['Target margin', 'Multiplier', 'Markup on cost', 'Selling price'], co > 0 ? [10, 15, 20, 25, 30, 35, 40, 50].map(function (m) { var k = 1 / (1 - m / 100); return [fr ? m + ' %' : m + '%', p2(k), pc(k - 1), money2(co * k)]; }) : []);
    }
  }
  root.addEventListener('submit', function (e) { e.preventDefault(); });
  // lien partageable : les valeurs sont reprises depuis l'adresse
  var q = new URLSearchParams(location.search);
  root.querySelectorAll('input[name]').forEach(function (e) { var x = q.get(e.name); if (x !== null && x.trim() !== '' && isFinite(Number(x))) { var value = Number(x); if (e.min != null && e.min !== '') value = Math.max(Number(e.min), value); if (e.max != null && e.max !== '') value = Math.min(Number(e.max), value); e.value = value; } });
  if (typeof localStorage !== 'undefined') {
  var scenarioName = root.querySelector('#tk-scenario-name');
  var scenarioList = root.querySelector('#tk-scenario-list');
  var scenarioMsg = root.querySelector('#tk-scenario-msg');
  var scenarioKey = 'margebrief:scenarios:' + id + ':' + (fr ? 'fr' : 'en');
  var scenarios = [];
  try {
    var saved = JSON.parse(localStorage.getItem(scenarioKey) || '[]');
    if (Array.isArray(saved)) scenarios = saved.filter(function (s) { return s && typeof s.name === 'string' && s.values && typeof s.values === 'object'; }).slice(0, 20);
  } catch (e) { scenarioMsg.textContent = fr ? 'Le stockage local est indisponible sur cet appareil.' : 'Local storage is unavailable on this device.'; }
  function drawScenarios(selected) {
    scenarioList.replaceChildren();
    var first = document.createElement('option'); first.value = ''; first.textContent = fr ? 'Choisir un scénario' : 'Choose a scenario'; scenarioList.appendChild(first);
    scenarios.forEach(function (s, i) { var option = document.createElement('option'); option.value = String(i); option.textContent = s.name; scenarioList.appendChild(option); });
    scenarioList.value = selected === undefined ? '' : String(selected);
  }
  function saveScenarios() {
    try { localStorage.setItem(scenarioKey, JSON.stringify(scenarios)); return true; }
    catch (e) { scenarioMsg.textContent = fr ? 'Enregistrement impossible sur cet appareil.' : 'Could not save on this device.'; return false; }
  }
  drawScenarios();
  on('#tk-scenario-save', function () {
    var name = scenarioName.value.trim();
    if (!name) { scenarioMsg.textContent = fr ? 'Donnez un nom au scénario.' : 'Name this scenario.'; scenarioName.focus(); return; }
    var values = {}; root.querySelectorAll('form input[name]').forEach(function (e) { values[e.name] = e.value; });
    var index = scenarios.findIndex(function (s) { return s.name.toLocaleLowerCase() === name.toLocaleLowerCase(); });
    if (index >= 0 && !window.confirm(fr ? 'Remplacer ce scénario ?' : 'Replace this scenario?')) return;
    if (index < 0 && scenarios.length >= 20) { scenarioMsg.textContent = fr ? 'Limite de 20 scénarios : supprimez-en un avant de continuer.' : 'Limit of 20 scenarios: delete one before saving another.'; return; }
    var next = scenarios.slice(); if (index < 0) { index = next.length; next.push({ name: name, values: values }); } else next[index] = { name: name, values: values };
    var previous = scenarios; scenarios = next;
    if (!saveScenarios()) { scenarios = previous; return; }
    drawScenarios(index); scenarioMsg.textContent = fr ? 'Scénario enregistré sur cet appareil.' : 'Scenario saved on this device.';
  });
  scenarioList.addEventListener('change', function () {
    var s = scenarios[Number(scenarioList.value)]; if (scenarioList.value === '' || !s) return;
    root.querySelectorAll('form input[name]').forEach(function (e) {
      var value = s.values[e.name]; if (value === undefined || !isFinite(Number(value))) return;
      var n = Number(value); if (e.min !== '') n = Math.max(Number(e.min), n); if (e.max !== '') n = Math.min(Number(e.max), n);
      e.value = String(n);
    });
    scenarioName.value = s.name; history.replaceState(null, '', location.pathname); run();
    scenarioMsg.textContent = fr ? 'Scénario chargé.' : 'Scenario loaded.';
  });
  on('#tk-scenario-delete', function () {
    var index = scenarioList.value === '' ? -1 : Number(scenarioList.value);
    if (index < 0 || !scenarios[index]) { scenarioMsg.textContent = fr ? 'Choisissez un scénario à supprimer.' : 'Choose a scenario to delete.'; return; }
    if (!window.confirm(fr ? 'Supprimer « ' + scenarios[index].name + ' » ?' : 'Delete “' + scenarios[index].name + '”?')) return;
    var previous = scenarios; scenarios = scenarios.filter(function (_, i) { return i !== index; });
    if (!saveScenarios()) { scenarios = previous; return; }
    drawScenarios(); scenarioName.value = ''; scenarioMsg.textContent = fr ? 'Scénario supprimé.' : 'Scenario deleted.';
  });
  }
  function on(i, f) { var e = root.querySelector(i); if (e) e.addEventListener('click', f); }
  function resultUrl() {
    var p = new URLSearchParams(); root.querySelectorAll('input[name]').forEach(function (e) { p.set(e.name, e.value); });
    return location.origin + location.pathname + '?' + p.toString();
  }
  var shareButton = root.querySelector('#t-share');
  if (shareButton && typeof navigator.share === 'function') {
    shareButton.hidden = false;
    shareButton.addEventListener('click', function () {
      navigator.share({ title: document.title, url: resultUrl() }).catch(function (error) {
        if (error.name !== 'AbortError') root.querySelector('#t-msg').textContent = fr ? 'Utilisez « Copier le lien ».' : 'Use “Copy link” instead.';
      });
    });
  }
  on('#t-copy', function () {
    var url = resultUrl(), msg = root.querySelector('#t-msg');
    if (!msg) return;
    if (!navigator.clipboard || !navigator.clipboard.writeText) { msg.textContent = url; return; }
    navigator.clipboard.writeText(url).then(function () { msg.textContent = fr ? 'Lien copié' : 'Link copied'; }, function () { msg.textContent = url; });
  });
  on('#t-print', function () { window.print(); });
  on('#t-reset', function () { root.querySelector('form').reset(); history.replaceState(null, '', location.pathname); run(); });
  root.addEventListener('input', run); run();
})();
