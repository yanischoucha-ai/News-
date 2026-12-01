// Outil (édition américaine uniquement) : kit « se faire payer » d'un contractor : dates limites de privilège (mechanics lien)
// en Californie, au Texas, en Floride et dans l'État de New York, lettres de relance en PDF, suivi des sommes dues.
// Tout se passe dans le navigateur (assets/js/get-paid.js) : rien n'est envoyé, données gardées sur l'appareil.
const inp = (id, label, ph = '', type = 'text', extra = '') => `<div class="s-field"><label for="gp-${id}">${label}</label><input id="gp-${id}" type="${type}" placeholder="${ph}" autocomplete="off"${extra}></div>`;
const money = (id, label, ph = '') => `<div class="s-field"><label for="gp-${id}">${label}</label><span class="tk-in"><input id="gp-${id}" type="number" inputmode="decimal" min="0" step="0.01" placeholder="${ph}"><span class="tk-u" aria-hidden="true">$</span></span></div>`;

function body() {
  return `<main class="s-page s-tool pr-tool gp-tool" data-tool="lien" data-lang="en">
${require('./tools-ui').toolHead('lien', 'en', 'Get paid: mechanics lien deadline calculator and payment letters', 'Customer holding back the final payment? Enter the job and the date you finished: the tool computes your lien deadlines in California, Texas, Florida or New York from the statutes, tells you whom to serve and when, writes the reminder, past-due and final notice letters as PDFs, and keeps a list of every unpaid job with its next deadline. <strong>No account, nothing uploaded.</strong>', ['Free, no signup', 'Deadlines from the statutes', 'Letters in PDF', 'Unpaid jobs saved on your device'])}
<noscript><p class="pr-warn">This tool needs JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step gp-dash" aria-live="polite">
<h2>Unpaid jobs</h2>
<div id="gp-dash"></div>
<div class="pr-bar"><button type="button" id="gp-new">+ New unpaid job</button></div>
</section>

<section class="pr-step">
<h2>1. The job</h2>
<div class="pr-grid">
<div class="s-field"><label for="gp-state">State where the property is</label><select id="gp-state"><option value="CA">California</option><option value="TX">Texas</option><option value="FL">Florida</option><option value="NY">New York</option><option value="XX">Another state (letters only)</option></select></div>
${inp('owner', 'Property owner (as on the contract)', 'John and Mary Miller')}
${inp('address', 'Property address', '1200 Oak Street, Austin, TX 78704')}
${inp('job', 'Job or invoice reference', 'Kitchen remodel, invoice #1042')}
${money('total', 'Contract total, with signed change orders', '48000')}
${money('paid', 'Paid so far', '40000')}
${inp('due', 'Date the balance was due', '', 'date')}
${inp('done', 'Date you finished (last day of work or materials)', '', 'date')}
</div>
<div class="gp-only" data-st="CA">${inp('noc', 'California: date the owner recorded a notice of completion or cessation (if any)', '', 'date')}</div>
<label class="pr-check gp-only" data-st="NY"><input type="checkbox" id="gp-single"> New York: the property is a single-family dwelling</label>
<label class="pr-check gp-only" data-st="TX"><input type="checkbox" id="gp-home"> Texas: the property is the owner’s homestead</label>
${inp('rec', 'Date you recorded or filed the lien (leave empty if not yet)', '', 'date')}
<details class="tk-fold"><summary>Your business details (saved on this device)</summary><div class="pr-grid">
${inp('company', 'Company name', 'Smith Remodeling LLC')}
${inp('license', 'License number', 'Lic. #123456')}
${inp('contact', 'Phone and email', '(555) 010-0000 · office@example.com')}
${inp('caddr', 'Business address', '400 Main St, Austin, TX 78701')}
${inp('signer', 'Your name and title', 'Dan Smith, Owner')}
</div></details>
<div class="pr-bar"><button type="button" id="gp-save" class="pr-primary">Save this job</button><button type="button" id="gp-paidall">Mark as paid</button><button type="button" id="gp-del">Delete this job</button><span id="gp-msg" role="status"></span></div>
</section>

<section class="pr-step sh-res" aria-live="polite">
<h2>2. Your deadlines</h2>
<div id="gp-out"></div>
</section>

<section class="pr-step">
<h2>3. Letters to send</h2>
<div class="pr-grid"><div class="s-field"><label for="gp-kind">Letter</label><select id="gp-kind"><option value="r1">Friendly payment reminder</option><option value="r2">Past-due notice</option><option value="r3">Final notice before a lien</option></select></div>
${inp('by', 'Pay-by date in the letter', '', 'date')}</div>
<div class="s-field"><label for="gp-letter">Letter text (edit freely)</label><textarea id="gp-letter" rows="14"></textarea></div>
<div class="pr-go"><button type="button" id="gp-pdf" class="pr-primary">Download the PDF letter</button><button type="button" id="gp-copy">Copy the text</button><span id="gp-status" role="status" aria-live="polite"></span></div>
<p class="pr-done"><a id="gp-dl" class="pr-secondary" hidden>Download again</a><button type="button" id="gp-share" hidden>Share</button></p>
<details class="tk-fold"><summary>Backup, other device, erase</summary>
<p>Your jobs are saved in this browser only. Download a backup file to keep a copy or move it to another device.</p>
<div class="pr-bar"><button type="button" id="gp-backup">Download a backup file</button><label class="pr-secondary" for="gp-restore">Open a backup file</label><input id="gp-restore" type="file" accept="application/json,.json" class="s-sr"><button type="button" id="gp-wipe">Erase everything on this device</button></div>
</details>
</section>
</div>
${HELP}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/get-paid.js" defer></script>
</main>`;
}

const HELP = `<h2 id="rules">The deadlines the tool applies</h2>
<p>All four rules below are for a contractor hired directly by the owner (a “direct” or “original” contractor). Subcontractors and suppliers have different and usually earlier notice duties, which this tool does not cover.</p>
<h3>California</h3>
<ul>
<li><strong>Record the lien</strong> after you complete your contract and before the earlier of 90 days after completion of the work of improvement or 60 days after the owner records a notice of completion or cessation (Civil Code 8412).</li>
<li><strong>Serve the owner</strong> a copy of the recorded claim by registered, certified or first-class mail with a certificate of mailing; failing to serve it makes the lien unenforceable (Civil Code 8416).</li>
<li><strong>Sue to enforce</strong> within 90 days after recording (Civil Code 8460).</li>
<li>A direct contractor gives a preliminary notice only to the construction lender, if there is one (Civil Code 8200).</li>
</ul>
<h3>Texas</h3>
<ul>
<li><strong>File the lien affidavit</strong> on a residential project no later than the 15th day of the third month after the month your work was completed, terminated or abandoned (Property Code 53.052). A deadline on a Saturday, Sunday or legal holiday moves to the next business day (53.003); the tool checks weekends and federal holidays only.</li>
<li><strong>Send the owner a copy</strong> no later than the fifth day after filing (53.055), in person, by certified mail or by another traceable delivery (53.003).</li>
<li><strong>Sue to foreclose</strong> no later than the first anniversary of the last day you could file the affidavit (53.158).</li>
<li>These rules apply to contracts entered into on or after January 1, 2022. On a homestead, the lien depends on a written contract executed before the work starts and filed with the county clerk (53.254): if you have none, talk to a lawyer before filing.</li>
</ul>
<h3>Florida</h3>
<ul>
<li><strong>Record the claim of lien</strong> no later than 90 days after your final furnishing of labor, services or materials (Florida Statutes 713.08(5)).</li>
<li><strong>Serve the owner</strong> before recording or within 15 days after; late service makes the lien voidable to the extent the owner was prejudiced (713.08(4)(c)).</li>
<li>Before suing, deliver your <strong>contractor’s final payment affidavit</strong> to the owner at least 5 days before filing the action (713.06(3)(d)).</li>
<li>The statutory lien form warns that the lien stays valid for one year from recording unless the owner shortens that period (713.08(3)). A contractor in direct contract with the owner does not send a notice to owner.</li>
</ul>
<h3>New York</h3>
<ul>
<li><strong>File the notice of lien</strong> with the county clerk within eight months after completion of the contract or the last work or materials, or within <strong>four months</strong> for a single-family dwelling (Lien Law 10).</li>
<li><strong>Serve the owner</strong> within five days before or thirty days after filing, and file proof of service with the county clerk within 35 days after filing, or the lien ends (Lien Law 11).</li>
<li>The lien lasts one year after filing unless you start a foreclosure action and file a notice of pendency; a single-family lien can be extended only by court order (Lien Law 17).</li>
</ul>
<h2 id="letters">Why the letters come first</h2>
<p>Most unpaid balances end with a phone call and a clear letter, not a lien. The tool suggests a friendly reminder when the balance is due, a past-due notice two weeks later and a final notice about three weeks before your lien deadline, which leaves time to prepare the lien if nothing comes. Those dates are our suggestion, not a legal requirement. A final notice may mention a lien only if you actually have lien rights: check your license, your contract and your deadline first.</p>
<h2 id="limits">Limits</h2>
<p>This tool computes dates from the statutes we read on December 1, 2026; it is not legal advice and does not check your license, contract or notices. Rules differ for subcontractors, suppliers, public projects, condominiums and contracts signed before the current law. Count conservatively: file well before the last day, and ask a construction attorney when the amount is large or the dates are close.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://law.justia.com/codes/california/code-civ/division-4/part-6/title-2/chapter-4/article-2/section-8412/" rel="noopener">California Civil Code 8412 (Justia)</a>; Civil Code 8200, 8416 and 8460 as quoted by <a href="https://www.levelset.com/mechanics-lien/california-lien-law-faqs/" rel="noopener">Levelset</a> and <a href="https://www.kassounilaw.com/2026/10/california-mechanics-liens-how-to-file-challenge-or-remove-a-lien/" rel="noopener">Kassouni Law (Oct. 2026)</a></li>
<li><a href="https://tcss.legis.texas.gov/resources/PR/pdf/PR.53.pdf" rel="noopener">Texas Property Code chapter 53, Texas Legislature</a></li>
<li><a href="https://www.flsenate.gov/Laws/Statutes/2025/713.08" rel="noopener">Florida Statutes 713.08, Florida Senate</a> and <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0700-0799%2F0713%2FSections%2F0713.06.html" rel="noopener">713.06</a></li>
<li><a href="https://legislation.nysenate.gov/pdf/laws/LIE10" rel="noopener">New York Lien Law 10, New York State Senate</a>; Lien Law <a href="https://law.onecle.com/new-york/lien/LIE011_11.html" rel="noopener">11</a> and <a href="https://law.onecle.com/new-york/lien/LIE017_17.html" rel="noopener">17</a></li>
</ul>`;

module.exports = { body };
