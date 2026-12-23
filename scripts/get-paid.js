// Outil (édition américaine uniquement) : kit « se faire payer » d'un contractor : dates limites de privilège (mechanics lien)
// en Californie, au Texas, en Floride et dans l'État de New York, lettres de relance en PDF, suivi des sommes dues.
// Tout se passe dans le navigateur (assets/js/get-paid.js) : rien n'est envoyé, données gardées sur l'appareil.
const inp = (id, label, ph = '', type = 'text', extra = '') => `<div class="s-field"><label for="gp-${id}">${label}</label><input id="gp-${id}" type="${type}" placeholder="${ph}" autocomplete="off"${extra}></div>`;
const money = (id, label, ph = '') => `<div class="s-field"><label for="gp-${id}">${label}</label><span class="tk-in"><input id="gp-${id}" type="number" inputmode="decimal" min="0" step="0.01" placeholder="${ph}"><span class="tk-u" aria-hidden="true">$</span></span></div>`;

function body(lang) {
  if (lang === 'fr') return bodyFr();
  return `<main class="s-page s-tool pr-tool gp-tool" data-tool="lien" data-lang="en">
${require('./tools-ui').toolHead('lien', 'en', 'Get paid: mechanics lien deadline calculator and payment letters', 'Customer holding back the final payment? Enter the job and the date you finished: the tool computes your lien deadlines in California, Texas, Florida, New York, Georgia, North Carolina, Washington, Colorado, Arizona, Illinois, Pennsylvania, Ohio, Virginia, New Jersey, Michigan, Tennessee, Massachusetts or South Carolina from the statutes, tells you whom to serve and when, writes the reminder, past-due and final notice letters as PDFs, and keeps a list of every unpaid job with its next deadline. <strong>No account, nothing uploaded.</strong>', ['Free, no signup', 'Deadlines from the statutes', 'Letters in PDF', 'Unpaid jobs saved on your device'])}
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
<div class="s-field"><label for="gp-state">State where the property is</label><select id="gp-state"><option value="CA">California</option><option value="TX">Texas</option><option value="FL">Florida</option><option value="NY">New York</option><option value="GA">Georgia</option><option value="NC">North Carolina</option><option value="WA">Washington</option><option value="CO">Colorado</option><option value="AZ">Arizona</option><option value="IL">Illinois</option><option value="PA">Pennsylvania</option><option value="OH">Ohio</option><option value="VA">Virginia</option><option value="NJ">New Jersey</option><option value="MI">Michigan</option><option value="TN">Tennessee</option><option value="MA">Massachusetts</option><option value="SC">South Carolina</option><option value="XX">Another state (letters only)</option></select></div>
${inp('owner', 'Property owner (as on the contract)', 'John and Mary Miller')}
${inp('address', 'Property address', '1200 Oak Street, Austin, TX 78704')}
${inp('job', 'Job or invoice reference', 'Kitchen remodel, invoice #1042')}
${money('total', 'Contract total, with signed change orders', '48000')}
${money('paid', 'Paid so far', '40000')}
${inp('due', 'Date the balance was due', '', 'date')}
${inp('done', 'Date you finished (last day of work or materials)', '', 'date')}
</div>
<div class="gp-only" data-st="CA AZ TN MA">${inp('noc', 'Date the owner recorded a notice of completion (Massachusetts: of substantial completion), if any', '', 'date')}</div>
<label class="pr-check gp-only" data-st="OH NJ TN TX"><input type="checkbox" id="gp-res"> Residential (Texas: residential construction project, deadline one month shorter; Ohio: one- or two-family dwelling or condo unit; New Jersey: residential construction contract; Tennessee: residential property)</label>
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
<p>All eighteen rules below are for a contractor hired directly by the owner (a “direct” or “original” contractor). Subcontractors and suppliers have different and usually earlier notice duties, which this tool does not cover.</p>
<h3>California</h3>
<ul>
<li><strong>Record the lien</strong> after you complete your contract and before the earlier of 90 days after completion of the work of improvement or 60 days after the owner records a notice of completion or cessation (Civil Code 8412).</li>
<li><strong>Serve the owner</strong> a copy of the recorded claim by registered, certified or first-class mail with a certificate of mailing; failing to serve it makes the lien unenforceable (Civil Code 8416).</li>
<li><strong>Sue to enforce</strong> within 90 days after recording (Civil Code 8460).</li>
<li>A direct contractor gives a preliminary notice only to the construction lender, if there is one (Civil Code 8200).</li>
</ul>
<h3>Texas</h3>
<ul>
<li><strong>File the lien affidavit</strong> no later than the 15th day of the <strong>fourth</strong> month after the month your work was completed, terminated or abandoned, or the <strong>third</strong> month on a residential construction project (Property Code 53.052; read at texas.public.law and FindLaw on Dec. 23, 2026, not yet on the official capitol site). A deadline on a Saturday, Sunday or legal holiday moves to the next business day (53.003); the tool checks weekends and federal holidays only.</li>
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
<h3>Georgia</h3>
<ul>
<li><strong>File the claim of lien</strong> with the clerk of superior court within 90 days after completion of the work (O.C.G.A. 44-14-361.1(a)(2)).</li>
<li><strong>Send the owner a copy</strong> no later than two business days after filing, by registered or certified mail or statutory overnight delivery (same section).</li>
<li><strong>Commence the lien action</strong> within 365 days after filing, and file a notice of the action with the clerk within 30 days after starting it (44-14-361.1(a)(3)). The claim must carry the statutory statement on expiration and the owner’s right to contest (44-14-367).</li>
</ul>
<h3>North Carolina</h3>
<ul>
<li><strong>File the claim of lien on real property</strong> with the clerk of superior court no later than 120 days after your last furnishing of labor or materials at the site (G.S. 44A-12(b)). 120 days is not four months.</li>
<li><strong>Sue to enforce</strong> no later than 180 days after that last furnishing (G.S. 44A-13), with a notice of lis pendens in any other county where the property lies.</li>
</ul>
<h3>Washington</h3>
<ul>
<li><strong>Record the notice of claim of lien</strong> in the county no later than 90 days after you ceased to furnish labor, materials or equipment (RCW 60.04.091).</li>
<li><strong>Give the owner a copy</strong> within 14 days after recording, by certified or registered mail or personal service; otherwise you forfeit attorney fees and costs against the owner (same section).</li>
<li><strong>File the foreclosure action</strong> within eight calendar months after recording and serve the owner within 90 days after filing it (RCW 60.04.141).</li>
<li>On residential work on four units or fewer, the contractor must give the customer the “Notice to customer” disclosure statement before starting; without proof of it, no lien claim can be brought (RCW 18.27.114).</li>
</ul>
<h3>Colorado</h3>
<ul>
<li><strong>Serve a notice of intent</strong> to file a lien statement on the owner (and the prime contractor, if you are not it) at least 10 days before filing, by personal service or registered or certified mail, return receipt requested (C.R.S. 38-22-109(3)).</li>
<li><strong>File the lien statement</strong> with the county clerk and recorder within four months after the day you performed your last labor or furnished your last materials (38-22-109(5)).</li>
<li><strong>Start the action</strong> and record a notice of it within six months after the last work or the completion of the improvement (38-22-110).</li>
</ul>
<h3>Arizona</h3>
<ul>
<li><strong>Record the notice and claim of lien</strong> within 120 days after completion, or within 60 days after the owner records a notice of completion (A.R.S. 33-993). Completion can be 30 days after final inspection and acceptance, or 60 days without work.</li>
<li>The lien requires a <strong>preliminary twenty-day notice</strong> to the owner, with proof of mailing attached to the lien (33-992.01).</li>
<li><strong>Sue to foreclose</strong> within six months after recording (33-998).</li>
</ul>
<h3>Illinois</h3>
<ul>
<li><strong>Record the claim for lien</strong> within four months after completion to keep it good against buyers, lenders and other creditors (770 ILCS 60/7). Against the owner alone it can be recorded up to two years after completion.</li>
<li><strong>Sue to enforce</strong> within two years after completion (770 ILCS 60/9).</li>
</ul>
<h3>Pennsylvania</h3>
<ul>
<li><strong>File the lien claim</strong> with the prothonotary within six months after completing your work (49 P.S. 1502(a)(1)); the claim must exceed $500.</li>
<li><strong>Serve the owner</strong> written notice of the filing within one month, by the sheriff, and file the affidavit of service within 20 days after service; missing either can get the claim struck (1502(a)(2)).</li>
<li><strong>Start the action</strong> to obtain judgment within two years after filing, unless the owner extends it in writing (1701).</li>
</ul>
<h3>Ohio</h3>
<ul>
<li><strong>Record the affidavit for mechanics’ lien</strong> within 75 days after your last labor or materials, or 60 days for a one- or two-family dwelling or a residential condo unit (R.C. 1311.06).</li>
<li><strong>Serve the owner</strong> a copy within 30 days after filing; if that fails, post it on the property within 10 more days (1311.07).</li>
<li>The lien lasts six years, but if the owner serves a <strong>notice to commence suit</strong>, you have 60 days to sue (1311.11, 1311.13).</li>
</ul>
<h3>Virginia</h3>
<ul>
<li><strong>Record the memorandum of lien</strong> no later than 90 days after the last day of the month you last worked, and never later than 90 days after the building is completed or the work ends; a general contractor files it with a certification of mailing a copy to the owner (Va. Code 43-4).</li>
<li>A memorandum cannot include work done more than 150 days before your last day.</li>
<li><strong>Sue to enforce</strong> by the later of six months after recording and 60 days after completion (43-17).</li>
</ul>
<h3>New Jersey</h3>
<ul>
<li><strong>Record the lien claim</strong> with the county clerk within 90 days after your last work (N.J.S.A. 2A:44A-6) and serve the owner within 10 days after filing (2A:44A-7).</li>
<li><strong>Residential construction:</strong> first record a Notice of Unpaid Balance and Right to File Lien within 60 days after your last work, demand arbitration within 10 days, then record the lien within 10 days after the award and within 120 days after your last work (2A:44A-21, 2A:44A-6).</li>
<li><strong>Start the action</strong> within one year after your last work, or 30 days after the owner’s written demand (2A:44A-14).</li>
</ul>
<h3>Michigan</h3>
<ul>
<li><strong>Record the claim of lien</strong> within 90 days after your last furnishing; courts read it as exactly 90 days (MCL 570.1111(1)).</li>
<li><strong>Serve a copy</strong> on the owner or the designee named in the notice of commencement within 15 days after recording (570.1111(5)).</li>
<li><strong>Foreclose</strong> within one year after recording (570.1117).</li>
</ul>
<h3>Tennessee</h3>
<ul>
<li>A prime contractor’s lien runs for <strong>one year after completion</strong>; sue within that year, or within 60 days after the owner’s written demand (Tenn. Code 66-11-106).</li>
<li><strong>Record a notice of lien</strong> within 90 days after completion to keep priority against buyers and lenders (66-11-112); if the owner records a notice of completion, respond within 30 days, or 10 days on residential property (66-11-143).</li>
</ul>
<h3>Massachusetts</h3>
<ul>
<li><strong>Record a notice of contract</strong> by the earliest of 90 days after the last work by you or anyone under you, 60 days after a notice of substantial completion, or 90 days after a notice of termination (M.G.L. c. 254 § 2).</li>
<li><strong>Record the statement of account</strong> by the earliest of 120 days after the last work or 90 days after a notice of substantial completion (§ 8).</li>
<li><strong>Sue</strong> within 90 days after recording the statement of account (§ 11).</li>
</ul>
<h3>South Carolina</h3>
<ul>
<li><strong>Serve the owner and file a certificate of lien</strong> with a verified statement of account within 90 days after you stopped furnishing labor or materials (S.C. Code 29-5-90).</li>
<li><strong>Sue and file a notice of pending action</strong> within six months after you stopped (29-5-120).</li>
</ul>
<h2 id="letters">Why the letters come first</h2>
<p>Most unpaid balances end with a phone call and a clear letter, not a lien. The tool suggests a friendly reminder when the balance is due, a past-due notice two weeks later and a final notice about three weeks before your lien deadline, which leaves time to prepare the lien if nothing comes. Those dates are our suggestion, not a legal requirement. A final notice may mention a lien only if you actually have lien rights: check your license, your contract and your deadline first.</p>
<h2 id="limits">Limits</h2>
<p>This tool computes dates from the statutes we read on December 1, 2026 (Georgia, North Carolina, Washington, Colorado, Arizona, Illinois, Pennsylvania, Ohio, Virginia, New Jersey, Michigan, Tennessee, Massachusetts and South Carolina on December 5, 2026); it is not legal advice and does not check your license, contract or notices. Rules differ for subcontractors, suppliers, public projects, condominiums and contracts signed before the current law. Count conservatively: file well before the last day, and ask a construction attorney when the amount is large or the dates are close.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://law.justia.com/codes/california/code-civ/division-4/part-6/title-2/chapter-4/article-2/section-8412/" rel="noopener">California Civil Code 8412 (Justia)</a>; Civil Code 8200, 8416 and 8460 as quoted by <a href="https://www.levelset.com/mechanics-lien/california-lien-law-faqs/" rel="noopener">Levelset</a> and <a href="https://www.kassounilaw.com/2026/10/california-mechanics-liens-how-to-file-challenge-or-remove-a-lien/" rel="noopener">Kassouni Law (Oct. 2026)</a></li>
<li><a href="https://tcss.legis.texas.gov/resources/PR/pdf/PR.53.pdf" rel="noopener">Texas Property Code chapter 53, Texas Legislature</a></li>
<li><a href="https://www.flsenate.gov/Laws/Statutes/2025/713.08" rel="noopener">Florida Statutes 713.08, Florida Senate</a> and <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;URL=0700-0799%2F0713%2FSections%2F0713.06.html" rel="noopener">713.06</a></li>
<li><a href="https://law.justia.com/codes/georgia/2021/title-44/chapter-14/article-8/part-3/section-44-14-361-1/" rel="noopener">O.C.G.A. 44-14-361.1 (Justia)</a></li>
<li><a href="https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_44A/GS_44A-12.html" rel="noopener">N.C. G.S. 44A-12</a> and <a href="https://www.ncleg.gov/enactedlegislation/statutes/html/bysection/chapter_44a/gs_44a-13.html" rel="noopener">44A-13</a>, North Carolina General Assembly</li>
<li><a href="https://app.leg.wa.gov/RCW/default.aspx?cite=60.04.091" rel="noopener">RCW 60.04.091</a>, <a href="https://lawfilesext.leg.wa.gov/Law/RCW/RCW%20%2060%20%20TITLE/RCW%20%2060%20.%2004%20%20CHAPTER/RCW%20%2060%20.%2004%20.141.htm" rel="noopener">60.04.141</a> and <a href="https://apps.leg.wa.gov/RCW/default.aspx?cite=18.27.114" rel="noopener">18.27.114</a>, Washington Legislature</li>
<li><a href="https://www.azleg.gov/ars/33/00993.htm" rel="noopener">A.R.S. 33-993</a> and <a href="https://www.azleg.gov/ars/33/00992-01.htm" rel="noopener">33-992.01</a>, Arizona Legislature</li>
<li><a href="https://www.ilga.gov/Documents/legislation/ilcs/documents/077000600K7.htm" rel="noopener">770 ILCS 60/7</a> and <a href="https://ilga.gov/legislation/ilcs/documents/077000600K9.htm" rel="noopener">60/9</a>, Illinois General Assembly</li>
<li><a href="https://codes.findlaw.com/pa/title-49-ps-mechanics-liens/pa-st-sect-49-1502/" rel="noopener">49 P.S. 1502</a> (FindLaw) and the Pennsylvania Supreme Court’s <a href="https://cases.justia.com/pennsylvania/supreme-court/2021-15-map-2020.pdf" rel="noopener">2021 opinion quoting it</a></li>
<li><a href="https://codes.ohio.gov/ohio-revised-code/section-1311.06" rel="noopener">Ohio R.C. 1311.06</a> and <a href="https://codes.ohio.gov/ohio-revised-code/section-1311.07" rel="noopener">1311.07</a></li>
<li><a href="https://law.lis.virginia.gov/vacode/43-4" rel="noopener">Va. Code 43-4</a> and <a href="https://law.lis.virginia.gov/vacode/title43/section43-17/" rel="noopener">43-17</a>, Virginia Legislative Information System</li>
<li><a href="https://law.justia.com/codes/new-jersey/title-2a/section-2a-44a-6/" rel="noopener">N.J.S.A. 2A:44A-6</a> and <a href="https://law.justia.com/codes/new-jersey/title-2a/section-2a-44a-21/" rel="noopener">2A:44A-21</a> (Justia)</li>
<li><a href="https://ombudsman.legislature.mi.gov/documents/mcl/pdf/MCL-570-1111.pdf" rel="noopener">MCL 570.1111</a>, Michigan Legislature</li>
<li><a href="https://law.justia.com/codes/tennessee/2021/title-66/chapter-11/part-1/section-66-11-106/" rel="noopener">Tenn. Code 66-11-106</a> and <a href="https://law.justia.com/codes/tennessee/2020/title-66/chapter-11/part-1/section-66-11-112/" rel="noopener">66-11-112</a> (Justia)</li>
<li><a href="https://malegislature.gov/Laws/GeneralLaws/PartIII/TitleIV/Chapter254/Section8" rel="noopener">M.G.L. c. 254 § 8</a>, Massachusetts Legislature, and the <a href="https://www.mass.gov/info-details/36-mechanics-liens" rel="noopener">mass.gov summary</a></li>
<li><a href="https://www.scstatehouse.gov/Archives/CodeofLaws2024/t29c005.php" rel="noopener">S.C. Code title 29, chapter 5</a>, South Carolina Legislature</li>
<li><a href="https://colorado.public.law/statutes/crs_38-22-109" rel="noopener">C.R.S. 38-22-109</a> and <a href="https://colorado.public.law/statutes/crs_38-22-110" rel="noopener">38-22-110</a></li>
<li><a href="https://legislation.nysenate.gov/pdf/laws/LIE10" rel="noopener">New York Lien Law 10, New York State Senate</a>; Lien Law <a href="https://law.onecle.com/new-york/lien/LIE011_11.html" rel="noopener">11</a> and <a href="https://law.onecle.com/new-york/lien/LIE017_17.html" rel="noopener">17</a></li>
</ul>`;


const inF = (id, label, ph = '', type = 'text', extra = '') => `<div class="s-field"><label for="ip-${id}">${label}</label><input id="ip-${id}" type="${type}" placeholder="${ph}" autocomplete="off"${extra}></div>`;
function bodyFr() {
  return `<main class="s-page s-tool pr-tool gp-tool ip-tool" data-tool="lien" data-lang="fr">
${require('./tools-ui').toolHead('lien', 'fr', 'Facture impayée : pénalités de retard, lettres de relance et mise en demeure', 'Un client ne paie pas ? Entrez la facture : l’outil calcule les pénalités de retard et l’indemnité de 40 € entre professionnels, ou les intérêts au taux légal pour un particulier, vous dit quand relancer, quand envoyer la mise en demeure et quel recours choisir, écrit les lettres en PDF et garde la liste de toutes vos factures impayées. <strong>Sans compte, rien n’est envoyé.</strong>', ['Gratuit, sans inscription', 'Taux 2026 officiels', 'Lettres en PDF', 'Impayés gardés sur votre appareil'])}
<noscript><p class="pr-warn">Cet outil a besoin de JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step gp-dash" aria-live="polite">
<h2>Factures impayées</h2>
<div id="ip-dash"></div>
<div class="pr-bar"><button type="button" id="ip-new">+ Nouvelle facture impayée</button></div>
</section>

<section class="pr-step">
<h2>1. La facture</h2>
<div class="pr-grid">
<div class="s-field"><label for="ip-type">Votre client est</label><select id="ip-type"><option value="pro">un professionnel (entreprise, artisan, commerçant)</option><option value="part">un particulier</option></select></div>
${inF('client', 'Nom du client', 'SARL Bâtir Plus')}
${inF('address', 'Adresse du client', '15 rue Victor-Hugo, 33000 Bordeaux')}
${inF('ref', 'Numéro et objet de la facture', 'Facture F-2026-118, rénovation de la salle de bains')}
<div class="s-field"><label for="ip-amount">Reste à payer (TTC)</label><span class="tk-in"><input id="ip-amount" type="number" inputmode="decimal" min="0" step="0.01" placeholder="3 600"><span class="tk-u" aria-hidden="true">€</span></span></div>
${inF('inv', 'Date de la facture', '', 'date')}
${inF('due', 'Date d’échéance (date limite de paiement)', '', 'date')}
<div class="s-field ip-only" data-t="pro"><label for="ip-rate">Taux de pénalités prévu dans vos conditions (laisser vide si aucun)</label><span class="tk-in"><input id="ip-rate" type="number" inputmode="decimal" min="0" step="0.01" placeholder="taux légal par défaut"><span class="tk-u" aria-hidden="true">%</span></span></div>
${inF('md', 'Date de la mise en demeure, si déjà envoyée', '', 'date')}
</div>
<details class="tk-fold"><summary>Votre entreprise (gardé sur cet appareil)</summary><div class="pr-grid">
${inF('company', 'Raison sociale', 'Dupont Rénovation')}
${inF('siret', 'SIRET', '123 456 789 00012')}
${inF('caddr', 'Adresse', '12 av. Jean-Jaurès, 69007 Lyon')}
${inF('contact', 'Téléphone et e-mail', '06 12 34 56 78 · contact@exemple.fr')}
${inF('signer', 'Nom et qualité du signataire', 'Paul Dupont, gérant')}
${inF('iban', 'IBAN pour le virement (facultatif)', 'FR76 …')}
</div></details>
<div class="pr-bar"><button type="button" id="ip-save" class="pr-primary">Enregistrer cette facture</button><button type="button" id="ip-paidall">Marquer comme payée</button><button type="button" id="ip-del">Supprimer</button><span id="ip-msg" role="status"></span></div>
</section>

<section class="pr-step sh-res" aria-live="polite">
<h2>2. Ce qui vous est dû et la marche à suivre</h2>
<div id="ip-out"></div>
</section>

<section class="pr-step">
<h2>3. Les lettres</h2>
<div class="pr-grid"><div class="s-field"><label for="ip-kind">Lettre</label><select id="ip-kind"><option value="r1">Relance amiable</option><option value="r2">Deuxième relance</option><option value="r3">Mise en demeure (lettre recommandée avec accusé de réception)</option></select></div>
${inF('by', 'Payer avant le (date dans la lettre)', '', 'date')}</div>
<div class="s-field"><label for="ip-letter">Texte de la lettre (modifiable)</label><textarea id="ip-letter" rows="16"></textarea></div>
<div class="pr-go"><button type="button" id="ip-pdf" class="pr-primary">Télécharger la lettre en PDF</button><button type="button" id="ip-copy">Copier le texte</button><span id="ip-status" role="status" aria-live="polite"></span></div>
<p class="pr-done"><a id="ip-dl" class="pr-secondary" hidden>Télécharger à nouveau</a><button type="button" id="ip-share" hidden>Partager</button></p>
<details class="tk-fold"><summary>Sauvegarde, autre appareil, effacer</summary>
<p>Vos factures sont gardées dans ce navigateur uniquement. Téléchargez une sauvegarde pour garder une copie ou passer sur un autre appareil.</p>
<div class="pr-bar"><button type="button" id="ip-backup">Télécharger une sauvegarde</button><label class="pr-secondary" for="ip-restore">Ouvrir une sauvegarde</label><input id="ip-restore" type="file" accept="application/json,.json" class="s-sr"><button type="button" id="ip-wipe">Tout effacer sur cet appareil</button></div>
</details>
</section>
</div>
${HELP_FR}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/impayes.js" defer></script>
</main>`;
}

const HELP_FR = `<h2 id="pro">Client professionnel : pénalités de retard et 40 €</h2>
<ul>
<li><strong>Délai de paiement :</strong> en principe 30 jours après la réception de la marchandise ou la réalisation de la prestation ; un délai convenu ne peut dépasser 60 jours à compter de la facture, ou 45 jours fin de mois.</li>
<li><strong>Pénalités :</strong> sauf taux prévu dans vos conditions, le taux de la BCE majoré de 10 points : 12,15 % au 1er semestre 2026 et 12,40 % au 2e semestre 2026. Un taux contractuel ne peut pas être inférieur à 3 fois le taux de l’intérêt légal, soit 8,25 % au 2e semestre 2026. Les pénalités courent dès le lendemain de l’échéance, sans relance préalable.</li>
<li><strong>Indemnité forfaitaire pour frais de recouvrement :</strong> 40 € par facture, sans TVA.</li>
</ul>
<p>Source : <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23211" rel="noopener">Entreprendre Service-Public, délais de paiement et pénalités (vérifié le 7 août 2026)</a>, qui reprend les articles L441-10 et D441-5 du Code de commerce. Au 1er semestre 2027, le taux de la BCE retenu est celui en vigueur au 1er janvier 2027 : 2,90 %, après la hausse décidée le 17 décembre 2026 et applicable depuis le 23 décembre (<a href="https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.fr.html" rel="noopener">BCE</a>), soit <strong>12,90 %</strong> de pénalités par défaut.</p>
<h2 id="particulier">Client particulier : intérêts au taux légal</h2>
<p>Pas de pénalités de 40 € avec un particulier. Les intérêts de retard au taux légal courent en principe à compter de la mise en demeure (article 1231-6 du Code civil). Pour un créancier professionnel, le taux légal est de 2,62 % au 1er semestre 2026 et de 2,75 % au 2e semestre 2026 (<a href="https://www.service-public.gouv.fr/entreprendre/actualites/A15398" rel="noopener">arrêté du 26 juin 2026, Service-Public</a>). C’est pourquoi la mise en demeure compte : sans elle, les intérêts ne démarrent pas.</p>
<h2 id="etapes">Les étapes et les recours</h2>
<ol>
<li><strong>Relance amiable</strong> dès le lendemain de l’échéance : courriel ou appel, avec la facture.</li>
<li><strong>Deuxième relance</strong> environ 15 jours après, plus ferme.</li>
<li><strong>Mise en demeure</strong> environ 30 jours après l’échéance, par lettre recommandée avec accusé de réception, en termes clairs : somme, délai, suite prévue (<a href="https://entreprendre.service-public.gouv.fr/vosdroits/F38586" rel="noopener">Entreprendre Service-Public</a>).</li>
<li><strong>Recours :</strong> jusqu’à 5 000 € intérêts compris, la procédure simplifiée de recouvrement des petites créances, confiée à un commissaire de justice ; le débiteur a 1 mois pour répondre. Sinon, ou en cas de refus, l’<strong>injonction de payer</strong> : requête gratuite au tribunal judiciaire (Cerfa n° 12948), ou au tribunal de commerce entre commerçants (Cerfa n° 12946, 33,47 € de frais de greffe), auprès du tribunal du lieu où demeure le débiteur (<a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1746" rel="noopener">Service-Public, vérifié le 1er septembre 2026</a>).</li>
</ol>
<p>Ces délais de 15 et 30 jours sont notre suggestion, pas une obligation. Ne laissez pas traîner : l’action d’un professionnel contre un consommateur se prescrit par 2 ans, et entre commerçants par 5 ans (<a href="https://entreprendre.service-public.gouv.fr/vosdroits/F38432" rel="noopener">Entreprendre Service-Public</a>). L’outil affiche ces durées comptées depuis l’échéance, à titre de repère : le point de départ exact dépend du cas.</p>
<h2 id="limites">Limites</h2>
<p>Information, pas un conseil juridique. Les pénalités sont calculées en intérêts simples, jour par jour, avec le taux de chaque semestre ; les retards antérieurs au 1er juillet 2025 demandent de saisir un taux. Les intérêts d’un particulier ne sont calculés qu’à partir de 2026. Pour un montant important ou un client qui conteste les travaux, demandez conseil à un avocat ou à un commissaire de justice. Taux lus le 1er décembre 2026.</p>`;

module.exports = { body };
