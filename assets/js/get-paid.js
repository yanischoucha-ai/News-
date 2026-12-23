/* Kit « se faire payer » d'un contractor (États-Unis) : dates limites de privilège (CA, TX, FL, NY, GA, NC, WA, CO, AZ, IL, PA, OH, VA, NJ, MI, TN, MA, SC), lettres PDF, suivi des impayés.
   Données gardées dans ce navigateur (localStorage), rien n'est envoyé. */
(function () {
  var D = window.MBDOC; if (!D) return;
  var $ = function (id) { return document.getElementById('gp-' + id); };
  var KEY = 'mb-get-paid-v1';
  var JOBF = ['state', 'owner', 'address', 'job', 'total', 'paid', 'due', 'done', 'noc', 'single', 'home', 'res', 'rec', 'kind', 'by'];
  var BIZ = ['company', 'license', 'contact', 'caddr', 'signer'];
  var NAME = { CA: 'California', TX: 'Texas', FL: 'Florida', NY: 'New York', GA: 'Georgia', NC: 'North Carolina', WA: 'Washington', CO: 'Colorado', AZ: 'Arizona', IL: 'Illinois', PA: 'Pennsylvania', OH: 'Ohio', VA: 'Virginia', NJ: 'New Jersey', MI: 'Michigan', TN: 'Tennessee', MA: 'Massachusetts', SC: 'South Carolina', XX: 'your state' };
  var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
  var S = D.get(KEY);
  if (!S || !S.jobs) S = { v: 1, biz: {}, jobs: [], cur: null };
  function blank() { return { id: uid(), state: 'CA', kind: 'r1', letter: '' }; }
  if (!S.jobs.length) { S.jobs.push(blank()); }
  if (!S.cur || !J()) S.cur = S.jobs[0].id;
  function J() { for (var i = 0; i < S.jobs.length; i++) if (S.jobs[i].id === S.cur) return S.jobs[i]; return null; }
  function save() { D.set(KEY, S); }

  /* ---------- dates ---------- */
  function pd(s) { if (!s) return null; var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function addM(d, n) { var y = d.getFullYear(), m = d.getMonth() + n, last = new Date(y, m + 1, 0).getDate(); return new Date(y, m, Math.min(d.getDate(), last)); }
  function nth(y, m, wd, k) { var d = new Date(y, m, 1), c = 0; while (true) { if (d.getDay() === wd && ++c === k) return d.getDate(); d.setDate(d.getDate() + 1); } }
  function lastWd(y, m, wd) { var d = new Date(y, m + 1, 0); while (d.getDay() !== wd) d.setDate(d.getDate() - 1); return d.getDate(); }
  function holiday(d) {
    var y = d.getFullYear(), m = d.getMonth(), x = d.getDate();
    var H = [[0, 1], [0, nth(y, 0, 1, 3)], [1, nth(y, 1, 1, 3)], [4, lastWd(y, 4, 1)], [5, 19], [6, 4], [8, nth(y, 8, 1, 1)], [9, nth(y, 9, 1, 2)], [10, 11], [10, nth(y, 10, 4, 4)], [11, 25]];
    return H.some(function (h) { return h[0] === m && h[1] === x; });
  }
  function nextBiz(d) { var x = new Date(d); while (x.getDay() === 0 || x.getDay() === 6 || holiday(x)) x.setDate(x.getDate() + 1); return x; }
  function today() { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  function left(d) { return Math.round((d - today()) / 864e5); }
  function fmt(d) { return D.day(iso(d)); }

  /* ---------- règles ---------- */
  function rules(j) {
    var done = pd(j.done), rec = pd(j.rec), st = j.state, out = { steps: [], notes: [] };
    if (st === 'XX' || !done) return out;
    var lien, lienLbl, base;
    if (st === 'CA') {
      lien = addD(done, 90); lienLbl = 'Record the mechanics lien (90 days after completion)';
      var noc = pd(j.noc); if (noc && addD(noc, 60) < lien) { lien = addD(noc, 60); lienLbl = 'Record the mechanics lien (60 days after the notice of completion or cessation)'; }
      out.steps.push({ d: lien, t: lienLbl, law: 'Civil Code 8412', key: true });
      base = rec || lien;
      out.steps.push({ d: base, t: 'Mail the owner a copy of the recorded lien (registered, certified, or first-class with certificate of mailing)', law: 'Civil Code 8416' });
      out.steps.push({ d: addD(base, 90), t: 'File suit to enforce the lien (90 days after recording)', law: 'Civil Code 8460' });
      out.notes.push('“Completion” means completion of the whole work of improvement; on a remodel where other trades keep working, it can come later than your last day. The tool uses your last day, the safer reading.');
      out.notes.push('If the owner records a notice of completion or cessation, your deadline drops to 60 days after it: enter its date above as soon as you learn of it.');
    } else if (st === 'TX') {
      var txM = (j.res || j.home) ? 3 : 4, raw = new Date(done.getFullYear(), done.getMonth() + txM, 15); lien = nextBiz(raw);
      out.steps.push({ d: lien, t: 'File the lien affidavit with the county clerk (15th day of the ' + (txM === 3 ? 'third' : 'fourth') + ' month after the month you finished (' + (txM === 3 ? 'residential' : 'non-residential') + ')' + (+lien !== +raw ? ', moved past a weekend or holiday' : '') + ')', law: 'Property Code 53.052, 53.003', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(base, 5), t: 'Send the owner a copy of the filed affidavit (within 5 days after filing; certified mail or traceable delivery)', law: 'Property Code 53.055' });
      out.steps.push({ d: addM(lien, 12), t: 'File suit to foreclose (first anniversary of the last day to file the affidavit)', law: 'Property Code 53.158' });
      out.notes.push('These rules apply to contracts signed on or after January 1, 2022. The tool checks weekends and federal holidays, not Texas-only holidays.');
      if (j.home) out.notes.push('Homestead: the lien depends on a written contract executed before the work started and filed with the county clerk, with the statutory notices (Property Code 53.254). Without it, talk to a lawyer before filing.');
    } else if (st === 'FL') {
      lien = addD(done, 90);
      out.steps.push({ d: lien, t: 'Record the claim of lien (90 days after final furnishing)', law: 'Fla. Stat. 713.08(5)', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(base, 15), t: 'Serve the owner a copy (before recording or within 15 days after)', law: 'Fla. Stat. 713.08(4)(c)' });
      out.steps.push({ d: addD(addM(base, 12), -5), t: 'Deliver your contractor’s final payment affidavit (at least 5 days before filing suit)', law: 'Fla. Stat. 713.06(3)(d)' });
      out.steps.push({ d: addM(base, 12), t: 'File suit (the lien form warns it stays valid one year from recording, unless the owner shortens that)', law: 'Fla. Stat. 713.08(3)' });
      out.notes.push('A contractor in direct contract with the owner does not send a notice to owner. The owner can shorten the one-year period: watch your mail after recording.');
    } else if (st === 'NY') {
      lien = addM(done, j.single ? 4 : 8);
      out.steps.push({ d: lien, t: 'File the notice of lien with the county clerk (' + (j.single ? 'four months: single-family dwelling' : 'eight months') + ' after completion)', law: 'Lien Law 10', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(base, 30), t: 'Serve the owner a copy (from 5 days before to 30 days after filing)', law: 'Lien Law 11' });
      out.steps.push({ d: addD(base, 35), t: 'File proof of service with the county clerk (within 35 days after filing, or the lien ends)', law: 'Lien Law 11' });
      out.steps.push({ d: addM(base, 12), t: 'Start the foreclosure action and file a notice of pendency (lien lasts one year)' + (j.single ? '; a single-family lien is extended only by court order' : ''), law: 'Lien Law 17' });
    } else if (st === 'GA') {
      lien = addD(done, 90);
      out.steps.push({ d: lien, t: 'File the claim of lien with the clerk of superior court (90 days after completion of the work)', law: 'O.C.G.A. 44-14-361.1(a)(2)', key: true });
      base = rec || lien;
      var b2 = new Date(base); for (var c2 = 0; c2 < 2;) { b2 = addD(b2, 1); if (+nextBiz(b2) === +b2) c2++; }
      out.steps.push({ d: b2, t: 'Send the owner a copy of the filed claim (no later than two business days after filing; registered or certified mail or statutory overnight delivery)', law: 'O.C.G.A. 44-14-361.1(a)(2)' });
      out.steps.push({ d: addD(base, 365), t: 'Commence the lien action (within 365 days after filing), then file a notice of the action with the clerk within 30 days after starting it', law: 'O.C.G.A. 44-14-361.1(a)(3)' });
      out.notes.push('The claim must include the statutory statement about its expiration and the owner’s right to contest (O.C.G.A. 44-14-367); without it the lien is invalid. The tool checks weekends and federal holidays only.');
    } else if (st === 'NC') {
      lien = addD(done, 120);
      out.steps.push({ d: lien, t: 'File the claim of lien on real property with the clerk of superior court (120 days after your last furnishing, not four months)', law: 'G.S. 44A-12(b)', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(done, 180), t: 'File suit to enforce the lien (180 days after your last furnishing), with a notice of lis pendens in any other county where the property lies', law: 'G.S. 44A-13' });
      out.notes.push('Both deadlines run from your last furnishing of labor or materials at the site, done in good faith: extra work added just to extend the date does not count.');
      out.notes.push('If the building permit names a lien agent, check G.S. 44A-11.2 before relying on these dates.');
    } else if (st === 'WA') {
      lien = addD(done, 90);
      out.steps.push({ d: lien, t: 'Record the notice of claim of lien with the county (90 days after you ceased to furnish labor or materials)', law: 'RCW 60.04.091', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(base, 14), t: 'Give the owner a copy (within 14 days after recording; certified or registered mail or personal service), or lose attorney fees and costs', law: 'RCW 60.04.091' });
      out.steps.push({ d: addM(base, 8), t: 'File the foreclosure action (eight calendar months after recording) and serve the owner within 90 days after filing it', law: 'RCW 60.04.141' });
      out.notes.push('Residential work on four units or fewer: before starting work, the contractor must have given the customer the “Notice to customer” disclosure statement; without proof of it, no lien claim can be brought (RCW 18.27.114).');
    } else if (st === 'CO') {
      lien = addM(done, 4);
      out.steps.push({ d: addD(lien, -10), t: 'Serve the notice of intent to file a lien statement on the owner (at least 10 days before filing; personal service or registered or certified mail, return receipt requested), with an affidavit of service', law: 'C.R.S. 38-22-109(3)' });
      out.steps.push({ d: lien, t: 'File the lien statement with the county clerk and recorder (four months after the day you performed your last labor or furnished your last materials)', law: 'C.R.S. 38-22-109(5)', key: true });
      base = rec || lien;
      out.steps.push({ d: addM(done, 6), t: 'Start the action to enforce and record a notice of it (six months after the last work or completion)', law: 'C.R.S. 38-22-110' });
      out.notes.push('Six months is counted from the later of your last work and completion of the whole job; the tool uses your last day, the safer reading. Abandonment for three months counts as completion (C.R.S. 38-22-109(7)).');
    } else if (st === 'AZ') {
      lien = addD(done, 120); var azl = 'Record the notice and claim of lien (120 days after completion)';
      var anoc = pd(j.noc); if (anoc && addD(anoc, 60) < lien) { lien = addD(anoc, 60); azl = 'Record the notice and claim of lien (60 days after the recorded notice of completion)'; }
      out.steps.push({ d: lien, t: azl, law: 'A.R.S. 33-993', key: true });
      base = rec || lien;
      out.steps.push({ d: addM(base, 6), t: 'File suit to foreclose and record a notice of pendency (six months after recording)', law: 'A.R.S. 33-998' });
      out.notes.push('Arizona requires a preliminary twenty-day notice sent to the owner, with proof of mailing attached to the lien; it only covers work done from 20 days before it was given (A.R.S. 33-992.01). If you never sent one, talk to an attorney before relying on these dates.');
      out.notes.push('“Completion” in Arizona can be later than your last day (30 days after final inspection and acceptance, or 60 days without work); the tool uses your last day, the safer reading.');
    } else if (st === 'IL') {
      lien = addM(done, 4);
      out.steps.push({ d: lien, t: 'Record the claim for lien with the county recorder (four months after completion), to keep it good against buyers and lenders', law: '770 ILCS 60/7', key: true });
      base = rec || lien;
      out.steps.push({ d: addM(done, 24), t: 'File suit to enforce (two years after completion); against the owner alone, the claim can still be recorded until then', law: '770 ILCS 60/9, 60/7' });
    } else if (st === 'PA') {
      lien = addM(done, 6);
      out.steps.push({ d: lien, t: 'File the mechanics’ lien claim with the prothonotary (six months after you completed your work)', law: '49 P.S. 1502(a)(1)', key: true });
      base = rec || lien;
      out.steps.push({ d: addM(base, 1), t: 'Serve written notice of the filing on the owner (within one month after filing; by the sheriff), then file the affidavit of service within 20 days after service', law: '49 P.S. 1502(a)(2), (c)' });
      out.steps.push({ d: addM(base, 24), t: 'Start the action to obtain judgment (two years after filing, unless the owner extends it in writing)', law: '49 P.S. 1701' });
      out.notes.push('A missed service or affidavit deadline is enough to strike the claim. The claim must exceed $500 (49 P.S. 1301).');
    } else if (st === 'OH') {
      lien = addD(done, j.res ? 60 : 75);
      out.steps.push({ d: lien, t: 'Record the affidavit for mechanics’ lien (' + (j.res ? '60 days: one- or two-family dwelling or residential condo unit' : '75 days') + ' after your last labor or materials)', law: 'R.C. 1311.06', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(base, 30), t: 'Serve the owner a copy of the affidavit (within 30 days after filing; if that fails, post it on the property within 10 more days)', law: 'R.C. 1311.07' });
      out.steps.push({ d: addM(base, 72), t: 'The lien lasts six years after filing; if the owner serves a notice to commence suit, you have only 60 days to sue', law: 'R.C. 1311.11, 1311.13' });
    } else if (st === 'VA') {
      lien = addD(done, 90);
      var eom = new Date(done.getFullYear(), done.getMonth() + 1, 0);
      out.steps.push({ d: lien, t: 'Record the memorandum of lien in the circuit court clerk’s office, with a certification that you mailed the owner a copy (90 days after completion)', law: 'Va. Code 43-4', key: true });
      base = rec || lien;
      var s1 = addM(base, 6), s2 = addD(done, 60);
      out.steps.push({ d: s1 > s2 ? s1 : s2, t: 'File suit to enforce (the later of six months after recording and 60 days after completion)', law: 'Va. Code 43-17' });
      out.notes.push('If the building is not finished when you stop, the limit is 90 days after the last day of the month you last worked (' + fmt(addD(eom, 90)) + '), but never later than 90 days after the building is completed. A memorandum cannot include work done more than 150 days before your last day (Va. Code 43-4).');
    } else if (st === 'NJ') {
      if (j.res) {
        lien = addD(done, 60);
        out.steps.push({ d: lien, t: 'Residential: record the Notice of Unpaid Balance and Right to File Lien (60 days after your last work)', law: 'N.J.S.A. 2A:44A-21', key: true });
        base = rec || lien;
        out.steps.push({ d: addD(base, 10), t: 'Demand arbitration with the American Arbitration Association (within 10 days after recording the notice)', law: 'N.J.S.A. 2A:44A-21' });
        out.steps.push({ d: addD(done, 120), t: 'Record the lien claim within 10 days after the arbitrator’s award, and no later than 120 days after your last work', law: 'N.J.S.A. 2A:44A-6' });
      } else {
        lien = addD(done, 90);
        out.steps.push({ d: lien, t: 'Record the lien claim with the county clerk (90 days after your last work)', law: 'N.J.S.A. 2A:44A-6', key: true });
        base = rec || lien;
        out.steps.push({ d: addD(base, 10), t: 'Serve the owner a copy of the lien claim (within 10 days after filing)', law: 'N.J.S.A. 2A:44A-7' });
      }
      out.steps.push({ d: addM(done, 12), t: 'Start the action to enforce (one year after your last work, or 30 days after the owner’s written demand)', law: 'N.J.S.A. 2A:44A-14' });
    } else if (st === 'MI') {
      lien = addD(done, 90);
      out.steps.push({ d: lien, t: 'Record the claim of lien with the register of deeds (90 days after your last furnishing: exactly 90 days)', law: 'MCL 570.1111(1)', key: true });
      base = rec || lien;
      out.steps.push({ d: addD(base, 15), t: 'Serve a copy on the owner or the designee in the notice of commencement (within 15 days after recording; personally or certified mail, return receipt)', law: 'MCL 570.1111(5)' });
      out.steps.push({ d: addM(base, 12), t: 'Start the foreclosure action (one year after recording)', law: 'MCL 570.1117' });
    } else if (st === 'TN') {
      lien = addD(done, 90); var tl = 'Record the sworn notice of lien (90 days after completion), to keep priority against buyers and lenders';
      var tnoc = pd(j.noc); if (tnoc) { var tn2 = addD(tnoc, j.res ? 10 : 30); if (tn2 < lien) { lien = tn2; tl = 'Record the notice of lien (' + (j.res ? '10' : '30') + ' days after the owner’s notice of completion)'; } }
      out.steps.push({ d: lien, t: tl, law: 'Tenn. Code 66-11-112, 66-11-143', key: true });
      base = rec || lien;
      out.steps.push({ d: addM(done, 12), t: 'File suit to enforce (one year after completion; 60 days after the owner’s written demand)', law: 'Tenn. Code 66-11-106' });
      out.notes.push('Against the owner, a prime contractor’s lien runs for a year even without recording; the recording protects you against later buyers and lenders.');
    } else if (st === 'MA') {
      lien = addD(done, 90); var mnoc = pd(j.noc); var ml = 'Record the notice of contract at the registry of deeds (90 days after the last work by you or anyone under you)';
      if (mnoc && addD(mnoc, 60) < lien) { lien = addD(mnoc, 60); ml = 'Record the notice of contract (60 days after the notice of substantial completion)'; }
      out.steps.push({ d: lien, t: ml, law: 'M.G.L. c. 254 § 2', key: true });
      var sa = addD(done, 120); if (mnoc && addD(mnoc, 90) < sa) sa = addD(mnoc, 90);
      out.steps.push({ d: sa, t: 'Record the statement of account (120 days after the last work, or 90 days after a notice of substantial completion)', law: 'M.G.L. c. 254 § 8' });
      base = rec || sa;
      out.steps.push({ d: addD(base, 90), t: 'File suit and record an attested copy (90 days after recording the statement of account)', law: 'M.G.L. c. 254 § 11' });
      out.notes.push('Massachusetts works in two filings: the notice of contract creates the lien, the statement of account perfects it. The tool dates the suit from the statement of account; enter its actual recording date to recompute.');
    } else if (st === 'SC') {
      lien = addD(done, 90);
      out.steps.push({ d: lien, t: 'Serve the owner and file the certificate of lien with a verified statement of account (90 days after you stopped furnishing labor or materials)', law: 'S.C. Code 29-5-90', key: true });
      base = rec || lien;
      out.steps.push({ d: addM(done, 6), t: 'File suit and a notice of pending action (six months after you stopped furnishing)', law: 'S.C. Code 29-5-120' });
    }
    out.lien = lien; out.base = base;
    if (!rec) out.notes.push('Dates after the lien assume you record it on the last day. Enter the actual recording date to recompute them.');
    // relances suggérées
    var due = pd(j.due) || done;
    out.steps.push({ d: due, t: 'Send a friendly payment reminder', law: 'our suggestion', sug: 'r1' });
    out.steps.push({ d: addD(due, 14), t: 'Send a past-due notice', law: 'our suggestion', sug: 'r2' });
    if (lien) out.steps.push({ d: addD(lien, -21), t: 'Send a final notice before a lien (leaves 3 weeks to prepare the lien)', law: 'our suggestion', sug: 'r3' });
    out.steps.sort(function (a, b) { return a.d - b.d; });
    return out;
  }
  function owed(j) { return Math.max(D.num(j.total) - D.num(j.paid), 0); }
  function nextStep(j) { var r = rules(j); for (var i = 0; i < r.steps.length; i++) if (left(r.steps[i].d) >= 0) return { s: r.steps[i], r: r }; return { s: null, r: r }; }

  /* ---------- rendu ---------- */
  function cls(n, key) { return n < 0 ? 'gp-past' : n <= 14 ? (key ? 'gp-hot' : 'gp-soon') : ''; }
  function renderOut() {
    var j = J(), r = rules(j), h = '';
    if (j.state === 'XX') { h = '<p class="sh-wait">Lien deadlines are not computed for this state yet. The letters below still work; check your state’s mechanics lien statute or a construction attorney for the dates.</p>'; }
    else if (!j.done) { h = '<p class="sh-wait">Enter the date you finished to see your deadlines.</p>'; }
    else {
      var L = r.lien, n = left(L);
      h += '<div class="' + (n < 0 ? 'sh-no' : n <= 21 ? 'sh-warn' : 'sh-ok') + '"><p class="sh-big"><strong>' + (n < 0 ? 'The lien deadline in ' + NAME[j.state] + ' passed on ' + fmt(L) + '.' : 'Lien deadline in ' + NAME[j.state] + ': ' + fmt(L) + ', in ' + n + ' day' + (n === 1 ? '' : 's') + '.') + '</strong></p>' +
        (owed(j) ? '<p>Balance owed: <strong>' + D.money(owed(j)) + '</strong>.</p>' : '') + (n < 0 ? '<p>Lien rights may be lost; other remedies (small claims, a lawsuit on the contract) usually remain. Talk to an attorney.</p>' : '') + '</div>';
      h += '<div class="sh-logwrap"><table class="sh-log"><thead><tr><th>Date</th><th>What to do</th><th>Rule</th></tr></thead><tbody>' + r.steps.map(function (s) {
        var k = left(s.d);
        return '<tr class="' + cls(k, s.key) + '"><td>' + fmt(s.d) + '<small>' + (k < 0 ? (-k) + ' days ago' : k === 0 ? 'today' : 'in ' + k + ' days') + '</small></td><td>' + (s.key ? '<strong>' + s.t + '</strong>' : s.t) + (s.sug ? ' <button type="button" class="pr-link" data-l="' + s.sug + '">Write it</button>' : '') + '</td><td><small>' + s.law + '</small></td></tr>';
      }).join('') + '</tbody></table></div>';
      h += r.notes.map(function (t) { return '<p class="s-form-note">' + t + '</p>'; }).join('');
    }
    $('out').innerHTML = h;
  }
  function renderDash() {
    var open = S.jobs.filter(function (j) { return (j.owner || j.job || j.total) && !j.closed; });
    var tot = open.reduce(function (a, j) { return a + owed(j); }, 0);
    if (!open.length) { $('dash').innerHTML = '<p class="s-form-note">No unpaid job saved yet. Fill in the job below and save it: it will appear here with its next deadline.</p>'; return; }
    $('dash').innerHTML = '<p class="sh-big"><strong>' + D.money(tot) + '</strong> owed on ' + open.length + ' job' + (open.length > 1 ? 's' : '') + '</p><ul class="sh-people">' + open.map(function (j) {
      var ns = nextStep(j), s = ns.s, k = s ? left(s.d) : null;
      return '<li data-id="' + j.id + '"' + (j.id === S.cur ? ' class="gp-cur"' : '') + '><span><strong>' + D.esc(j.owner || j.job || 'Untitled job') + '</strong> · ' + D.money(owed(j)) + ' · ' + NAME[j.state] + '<small>' + (s ? (k === 0 ? 'Today' : 'In ' + k + ' days') + ': ' + D.esc(s.t) : (j.state === 'XX' || !j.done ? 'No deadline computed' : 'All deadlines passed')) + '</small></span><button type="button" data-a="open">Open</button></li>';
    }).join('') + '</ul>';
  }

  /* ---------- lettres ---------- */
  function letter(kind) {
    var j = J(), b = S.biz, o = D.money(owed(j)), by = j.by ? D.day(j.by) : D.day(iso(addD(today(), 10))), ref = j.job || 'the work at the property', st = NAME[j.state];
    var head = 'Dear ' + (j.owner || '[Owner]') + ',\n\n';
    var tail = '\n\nYou can pay by [check / bank transfer / card link]. If you have already sent payment, thank you, and please disregard this letter. If there is a problem with the work, call me at ' + (b.contact || '[phone]') + ' so we can resolve it.\n\nSincerely,\n\n' + (b.signer || '[Your name]') + '\n' + (b.company || '[Company]');
    var r = rules(j), L = r.lien ? fmt(r.lien) : null;
    if (kind === 'r1') return head + 'Thank you for choosing us for ' + ref + ' at ' + (j.address || '[address]') + '. Our records show a remaining balance of ' + o + ' on the contract total of ' + D.money(D.num(j.total)) + (j.due ? ', which was due on ' + D.day(j.due) : '') + '.\n\nCould you send the payment by ' + by + '? The final invoice is attached.' + tail;
    if (kind === 'r2') return head + 'This is a reminder that the balance of ' + o + ' for ' + ref + ' at ' + (j.address || '[address]') + (j.due ? ' was due on ' + D.day(j.due) : ' is past due') + ' and has not been received.\n\nPlease send the full amount by ' + by + '. If you need to discuss a payment schedule, contact me before that date and we will put it in writing.' + tail;
    return head + 'Despite our previous reminders, the balance of ' + o + ' for ' + ref + ' at ' + (j.address || '[address]') + ' remains unpaid.\n\nIf full payment is not received by ' + by + ', we intend to protect our right to payment by ' + (j.state === 'XX' ? 'using the remedies available under ' + st + ' law, which may include a mechanics lien on the property' : 'recording a mechanics lien against the property, as allowed by ' + st + ' law' + (L ? ', before the deadline of ' + L : '')) + '. A lien is recorded in the property records and can affect a sale or refinancing until it is released.\n\nWe would much rather settle this directly. Please pay by ' + by + ' or call me to agree on a written payment plan.' + tail;
  }
  function setLetter(force) { var j = J(); if (force || !j.letter) { j.letter = letter(j.kind || 'r1'); } $('letter').value = j.letter; }

  function pdf() {
    var j = J(), b = S.biz; $('status').textContent = 'Creating the PDF…';
    D.pdfLib().then(function () { return D.newPdf('Payment letter', [612, 792]); }).then(function (K) {
      var M = 64, p = K.page(), y = K.H - M, g = K.rgb(0.35, 0.35, 0.35);
      K.text(p, b.company || '', M, y, 15, K.bold); y -= 16;
      [b.caddr, b.contact, b.license].filter(Boolean).forEach(function (t) { K.text(p, t, M, y, 9.5, K.font, g); y -= 12; });
      y -= 18; K.text(p, D.day(D.today()), M, y, 10.5); y -= 26;
      [j.owner, j.address].filter(Boolean).forEach(function (t) { K.text(p, t, M, y, 10.5); y -= 14; });
      y -= 12; K.text(p, 'Re: ' + (j.job || 'Balance due') + ' — balance ' + D.money(owed(j)), M, y, 10.5, K.bold); y -= 24;
      K.wrap(K.font, $('letter').value, 10.5, K.W - 2 * M).forEach(function (l) { if (y < M + 30) { p = K.page(); y = K.H - M; } K.text(p, l, M, y, 10.5); y -= 14.5; });
      K.footer((b.company || '') + (j.job ? ' · ' + j.job : ''), '');
      return K.doc.save();
    }).then(function (bytes) {
      D.deliver(bytes, 'payment-letter-' + (D.slug(j.owner || j.job) || 'job') + '-' + D.today() + '.pdf', 'application/pdf', $('dl'), $('share'));
      $('status').textContent = 'PDF ready.';
    }).catch(function () { $('status').textContent = 'The PDF could not be created. Copy the text instead.'; });
  }

  /* ---------- formulaire ---------- */
  function load() {
    var j = J();
    JOBF.forEach(function (k) { var el = $(k); if (!el) return; if (el.type === 'checkbox') el.checked = !!j[k]; else el.value = j[k] || (k === 'state' ? 'CA' : k === 'kind' ? 'r1' : ''); });
    BIZ.forEach(function (k) { $(k).value = S.biz[k] || ''; });
    showState(); setLetter(false); renderOut(); renderDash();
  }
  function showState() { var st = J().state; document.querySelectorAll('.gp-only').forEach(function (el) { el.hidden = el.getAttribute('data-st').split(' ').indexOf(st) < 0; }); }
  JOBF.forEach(function (k) {
    var el = $(k); if (!el) return;
    el.addEventListener(el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'date' ? 'change' : 'input', function () {
      var j = J(); j[k] = el.type === 'checkbox' ? el.checked : el.value;
      if (k === 'state') showState();
      if (k === 'kind' || k === 'by') j.edited = false;
      setLetter(!j.edited);
      save(); renderOut();
    });
  });
  BIZ.forEach(function (k) { $(k).addEventListener('input', function () { S.biz[k] = $(k).value; if (!J().edited) setLetter(true); save(); }); });
  $('letter').addEventListener('input', function () { var j = J(); j.letter = $('letter').value; j.edited = true; save(); });
  $('out').addEventListener('click', function (e) { var l = e.target.getAttribute('data-l'); if (!l) return; var j = J(); j.kind = l; j.edited = false; $('kind').value = l; setLetter(true); save(); $('letter').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  $('save').addEventListener('click', function () { J().closed = false; save(); renderDash(); $('msg').textContent = 'Saved on this device.'; setTimeout(function () { $('msg').textContent = ''; }, 2500); });
  $('paidall').addEventListener('click', function () { var j = J(); j.paid = j.total; j.closed = true; save(); load(); });
  $('del').addEventListener('click', function () { if (!confirm('Delete this job from this device?')) return; S.jobs = S.jobs.filter(function (j) { return j.id !== S.cur; }); if (!S.jobs.length) S.jobs.push(blank()); S.cur = S.jobs[0].id; save(); load(); });
  $('new').addEventListener('click', function () { var n = blank(); var c = J(); if (c) n.state = c.state; S.jobs.unshift(n); S.cur = n.id; save(); load(); $('owner').focus(); });
  $('dash').addEventListener('click', function (e) { var li = e.target.closest('[data-id]'); if (!li || e.target.getAttribute('data-a') !== 'open') return; S.cur = li.getAttribute('data-id'); save(); load(); $('owner').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  $('pdf').addEventListener('click', pdf);
  $('copy').addEventListener('click', function () { (navigator.clipboard ? navigator.clipboard.writeText($('letter').value) : Promise.reject()).then(function () { $('status').textContent = 'Text copied.'; }, function () { $('letter').select(); }); });
  $('backup').addEventListener('click', function () { D.deliver(JSON.stringify(S), 'unpaid-jobs-backup-' + D.today() + '.json', 'application/json', $('dl'), null); });
  $('restore').addEventListener('change', function () { var f = this.files[0]; if (!f) return; f.text().then(function (t) { var x = JSON.parse(t); if (!x.jobs) throw 0; S = x; if (!J()) S.cur = S.jobs[0].id; save(); load(); $('status').textContent = 'Backup restored.'; }).catch(function () { $('status').textContent = 'This file is not a backup from this tool.'; }); });
  $('wipe').addEventListener('click', function () { if (!confirm('Erase all jobs and details from this device?')) return; D.set(KEY, null); S = { v: 1, biz: {}, jobs: [blank()], cur: null }; S.cur = S.jobs[0].id; load(); });
  load();
  if (D.offline) D.offline();
})();
