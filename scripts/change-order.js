// Outil (édition américaine uniquement) : avenant de chantier (« change order ») signé au doigt, en PDF.
// Tout se passe dans le navigateur (assets/js/change-order.js) : rien n'est envoyé.
const inp = (id, label, ph = '', type = 'text', extra = '') => `<div class="s-field"><label for="co-${id}">${label}</label><input id="co-${id}" type="${type}" placeholder="${ph}" autocomplete="off"${extra}></div>`;
const money = (id, label, ph = '') => `<div class="s-field"><label for="co-${id}">${label}</label><span class="tk-in"><input id="co-${id}" type="number" inputmode="decimal" step="0.01" placeholder="${ph}"><span class="tk-u" aria-hidden="true">$</span></span></div>`;
const REASONS = ['Customer request', 'Hidden or unforeseen condition', 'Design or plan change', 'Material substitution', 'Code or inspector requirement', 'Other'];
const PAY = ['Added to the next progress payment', 'Due before this work starts', 'Due when this work is completed', 'Credited against the next payment'];

function body(lang) {
  if (lang === 'fr') return bodyFr();
  return `<main class="s-page s-tool pr-tool co-tool" data-tool="co" data-lang="en">
${require('./tools-ui').toolHead('co', 'en', 'Free change order form: price it, sign it on your phone, send the PDF', 'Write the extra work, price it line by line, show the new contract total and completion date, add photos, and have the customer sign with a finger before you start. The PDF is ready in seconds. <strong>No account, nothing uploaded</strong>: everything runs in your browser and works offline on the job site.', ['Free, no signup', 'Signed on the phone', 'Photos included', 'Works offline'])}
<noscript><p class="pr-warn">This tool needs JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. The job</h2>
<div class="pr-grid">
${inp('client', 'Customer', 'John and Mary Miller')}
${inp('address', 'Job address', '1200 Oak Street, Austin, TX')}
${inp('contract', 'Original contract (number or date)', 'Contract #2026-041, signed Oct 3')}
${inp('no', 'Change order number', '1', 'number', ' inputmode="numeric" min="1" step="1"')}
${inp('date', 'Date', '', 'date')}
</div>
<details class="tk-fold"><summary>Your business details (saved on this device)</summary><div class="pr-grid">
${inp('company', 'Company name', 'Smith Remodeling LLC')}
${inp('license', 'License number (if your state requires it)', 'Lic. #123456')}
${inp('contact', 'Phone and email', '(555) 010-0000 · office@example.com')}
</div></details>
</section>

<section class="pr-step">
<h2>2. The change</h2>
<div class="pr-grid">
<div class="s-field"><label for="co-reason">Reason</label><select id="co-reason">${REASONS.map((r) => `<option>${r}</option>`).join('')}</select></div>
<div class="s-field pr-wide"><label for="co-scope">Scope of the change (what will be added, removed or done differently)</label><textarea id="co-scope" rows="4" placeholder="Replace rotted subfloor found under the old tub (about 40 sq ft) before tile install. Remove and haul away damaged plywood."></textarea></div>
</div>
<h3>Price</h3>
<div class="co-items" id="co-items"></div>
<div class="pr-bar"><button type="button" id="co-add">+ Add a line</button><button type="button" id="co-credit">+ Add a credit (work removed)</button></div>
<div class="pr-grid">
<div class="s-field"><label for="co-markup">Overhead and profit</label><span class="tk-in"><input id="co-markup" type="number" inputmode="decimal" step="0.1" min="0" placeholder="0"><span class="tk-u" aria-hidden="true">%</span></span></div>
<div class="s-field"><label for="co-tax">Sales tax, if you charge it</label><span class="tk-in"><input id="co-tax" type="number" inputmode="decimal" step="0.01" min="0" placeholder="0"><span class="tk-u" aria-hidden="true">%</span></span></div>
</div>
</section>

<section class="pr-step">
<h2>3. Contract total, schedule and payment</h2>
<div class="pr-grid">
${money('orig', 'Original contract sum', '24,500')}
${money('prior', 'Previous change orders (net)', '0')}
${inp('days', 'Days added to the schedule (use a minus sign to shorten)', '0', 'number', ' inputmode="numeric" step="1"')}
${inp('end', 'Current completion date', '', 'date')}
<div class="s-field pr-wide"><label for="co-pay">Payment for this change</label><select id="co-pay">${PAY.map((p) => `<option>${p}</option>`).join('')}</select></div>
</div>
<div class="co-sum" id="co-sum" aria-live="polite"></div>
</section>

<section class="pr-step">
<h2>4. Photos (optional)</h2>
<p>Show what you found: the rot, the leak, the out-of-code wiring. Up to 8 photos, compressed for email.</p>
<div class="pr-bar"><label class="pr-secondary" for="co-files">Add photos</label><input id="co-files" type="file" accept="image/*" multiple class="s-sr"><label class="pr-secondary" for="co-cam">📷 Take a photo</label><input id="co-cam" type="file" accept="image/*" capture="environment" class="s-sr"><span id="co-pcount"></span></div>
<ol class="co-photos" id="co-photos"></ol>
</section>

<section class="pr-step">
<h2>5. Signatures</h2>
<p class="co-auth">By signing, the customer authorizes this change, including the price and schedule shown, before the work begins. It becomes part of the original contract; all other terms stay the same.</p>
<div class="co-sigs">
<div><label for="co-sig1">Contractor signature</label><canvas id="co-sig1" class="mb-pad" width="600" height="200"></canvas>${inp('sname1', 'Name and title', 'Dan Smith, owner')}<button type="button" data-clear="1">Clear</button></div>
<div><label for="co-sig2">Customer signature</label><canvas id="co-sig2" class="mb-pad" width="600" height="200"></canvas>${inp('sname2', 'Customer name', 'John Miller')}<button type="button" data-clear="2">Clear</button></div>
</div>
<label class="pr-check"><input type="checkbox" id="co-credit-line" checked> Small “Made with Marge Brief” line in the footer</label>
</section>
<div class="pr-go"><button type="button" id="co-go" class="pr-primary">Create the PDF</button><span id="co-status" role="status" aria-live="polite"></span></div>
<p class="pr-done"><a id="co-dl" class="pr-secondary" hidden>Download again</a><button type="button" id="co-share" hidden>Share</button></p>
<section class="pr-step co-logbox" id="co-logbox" hidden>
<h2>Change orders for this job</h2>
<ul id="co-log"></ul>
<div class="pr-bar"><button type="button" id="co-next">Next change order for this job</button><button type="button" id="co-newjob">Start a new job</button></div>
</section>
<p class="s-form-note">Saved as a draft on this device only (photos and signatures are not kept once you leave the page). Nothing is sent to a server.</p>
</div>
${HELP}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/change-order.js" defer></script>
</main>`;
}

const HELP = `<h2 id="what">What a change order must say</h2>
<p>A change order is a written amendment to the contract: it records added, removed or different work, its price and its effect on the schedule, and the customer’s approval before the work is done. The form above puts all of that on one signed page.</p>
<p><strong>California example:</strong> for home improvement work, an extra work or change order is not enforceable against the homeowner unless it states the scope of work, the amount added to or subtracted from the contract, and the effect on the progress payments or the completion date. The homeowner also cannot require extra work without written authorization (Business and Professions Code section 7159.6). The form covers these three items. Other states have their own rules for home improvement contracts: check with your state contractor licensing board, and read the change clause in your own contract, which may require a specific format or notice period.</p>
<h2 id="when">When to write one</h2>
<ul>
<li>The customer asks for an upgrade or extra work (“while you’re here…”).</li>
<li>You open a wall or floor and find a hidden condition: rot, mold, a leak, wiring that is not to code.</li>
<li>The plans change, or a material is substituted because the original is unavailable.</li>
<li>An inspector requires work the contract did not include.</li>
<li>Work is removed from the job: a change order with a credit keeps the contract total accurate.</li>
</ul>
<p>Get the signature <strong>before</strong> doing the work. Work done first and priced later is the classic unpaid invoice.</p>
<h2 id="math">How the totals are calculated</h2>
<ul>
<li>Line amount = quantity × unit price. Credits are negative amounts.</li>
<li>Change order amount = sum of lines + overhead and profit (% of the sum) + sales tax (% of the sum after overhead and profit, if you enter a rate).</li>
<li>New contract sum = original contract sum + previous change orders + this change order.</li>
<li>New completion date = current completion date + days added (calendar days).</li>
</ul>
<p>The tool keeps a list of the change orders you create for each job on this device, so the next one starts with the right number and the previous total filled in.</p>
<h2 id="limits">Limits</h2>
<p>This form is a template and a calculator, not legal advice, and it does not check your state’s specific contract requirements. Sales tax rules on labor and materials differ by state: leave the rate at 0 unless you know it applies. Signatures drawn on the screen are an image in the PDF; for disputed or high-value changes, have your contract and process reviewed by a construction attorney. Rules checked on December 1, 2026.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&amp;sectionNum=7159.6." rel="noopener">California Business and Professions Code section 7159.6, extra work and change orders</a></li>
</ul>`;


const inpF = (id, label, ph = '', type = 'text', extra = '') => `<div class="s-field"><label for="av-${id}">${label}</label><input id="av-${id}" type="${type}" placeholder="${ph}" autocomplete="off"${extra}></div>`;
const eurF = (id, label, ph = '') => `<div class="s-field"><label for="av-${id}">${label}</label><span class="tk-in"><input id="av-${id}" type="number" inputmode="decimal" step="0.01" placeholder="${ph}"><span class="tk-u" aria-hidden="true">€ HT</span></span></div>`;
const MOTIFS = ['Demande du client', 'Imprévu découvert sur le chantier', 'Modification des plans', 'Changement de matériau', 'Exigence réglementaire ou du contrôleur', 'Autre'];
const PAIE = ['Ajouté à la prochaine situation ou facture', 'Payable avant le début de ces travaux', 'Payable à la fin de ces travaux', 'Déduit de la prochaine facture'];
function bodyFr() {
  return `<main class="s-page s-tool pr-tool co-tool av-tool" data-tool="co" data-lang="fr">
${require('./tools-ui').toolHead('co', 'fr', 'Avenant de travaux supplémentaires gratuit : chiffré, signé sur le téléphone, en PDF', 'Décrivez les travaux en plus (ou en moins), chiffrez-les ligne par ligne en HT avec la bonne TVA, voyez le nouveau montant du marché et le nouveau délai, ajoutez des photos et faites signer le client au doigt avant de commencer. Le PDF est prêt en quelques secondes. <strong>Sans compte, rien n’est envoyé</strong> : tout se passe dans votre navigateur, même hors connexion sur le chantier.', ['Gratuit, sans inscription', 'Signé sur le téléphone', 'HT, TVA et TTC', 'Marche hors connexion'])}
<noscript><p class="pr-warn">Cet outil a besoin de JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. Le chantier</h2>
<div class="pr-grid">
${inpF('client', 'Client', 'M. et Mme Martin')}
${inpF('address', 'Adresse des travaux', '8 rue des Lilas, 69003 Lyon')}
${inpF('contract', 'Devis ou marché d’origine (numéro, date)', 'Devis n° 2026-041 accepté le 3 octobre')}
${inpF('no', 'Numéro de l’avenant', '1', 'number', ' inputmode="numeric" min="1" step="1"')}
${inpF('date', 'Date', '', 'date')}
</div>
<details class="tk-fold"><summary>Votre entreprise (gardé sur cet appareil)</summary><div class="pr-grid">
${inpF('company', 'Raison sociale', 'Dupont Rénovation')}
${inpF('license', 'SIRET', '123 456 789 00012')}
${inpF('contact', 'Adresse, téléphone et e-mail', '12 av. Jean-Jaurès, 69007 Lyon · 06 12 34 56 78')}
${inpF('insur', 'Assurance décennale (assureur, n° de contrat)', 'MAAF n° 123456789')}
</div></details>
</section>

<section class="pr-step">
<h2>2. Les travaux en plus ou en moins</h2>
<div class="pr-grid">
<div class="s-field"><label for="av-reason">Motif</label><select id="av-reason">${MOTIFS.map((r) => `<option>${r}</option>`).join('')}</select></div>
<div class="s-field pr-wide"><label for="av-scope">Description des travaux (ce qui est ajouté, retiré ou modifié)</label><textarea id="av-scope" rows="4" placeholder="Remplacement du plancher pourri découvert sous l’ancienne baignoire (environ 4 m²) avant la pose du carrelage. Dépose et évacuation des panneaux abîmés."></textarea></div>
</div>
<h3>Prix (HT)</h3>
<div class="co-items" id="av-items"></div>
<div class="pr-bar"><button type="button" id="av-add">+ Ajouter une ligne</button><button type="button" id="av-credit">+ Ajouter une moins-value (travaux retirés)</button></div>
<div class="pr-grid">
<div class="s-field"><label for="av-tva">TVA</label><select id="av-tva"><option value="10">10 % (travaux dans un logement achevé depuis plus de 2 ans)</option><option value="5.5">5,5 % (rénovation énergétique, logement achevé depuis au moins 2 ans)</option><option value="20">20 %</option><option value="0">TVA non applicable, article 293 B du CGI</option></select></div>
</div>
<label class="pr-check"><input type="checkbox" id="av-cert" checked> Ajouter la phrase par laquelle le client certifie que les conditions du taux réduit sont remplies</label>
</section>

<section class="pr-step">
<h2>3. Montant du marché, délai et paiement</h2>
<div class="pr-grid">
${eurF('orig', 'Montant du marché d’origine', '18 500')}
${eurF('prior', 'Avenants précédents (total)', '0')}
${inpF('days', 'Jours ajoutés au délai (signe moins pour raccourcir)', '0', 'number', ' inputmode="numeric" step="1"')}
${inpF('end', 'Date de fin prévue actuelle', '', 'date')}
<div class="s-field pr-wide"><label for="av-pay">Paiement de cet avenant</label><select id="av-pay">${PAIE.map((p) => `<option>${p}</option>`).join('')}</select></div>
</div>
<div class="co-sum" id="av-sum" aria-live="polite"></div>
</section>

<section class="pr-step">
<h2>4. Photos (facultatif)</h2>
<p>Montrez ce que vous avez trouvé : bois pourri, fuite, installation hors normes. Jusqu’à 8 photos, compressées pour l’e-mail.</p>
<div class="pr-bar"><label class="pr-secondary" for="av-files">Ajouter des photos</label><input id="av-files" type="file" accept="image/*" multiple class="s-sr"><label class="pr-secondary" for="av-cam">📷 Prendre une photo</label><input id="av-cam" type="file" accept="image/*" capture="environment" class="s-sr"><span id="av-pcount"></span></div>
<ol class="co-photos" id="av-photos"></ol>
</section>

<section class="pr-step">
<h2>5. Signatures</h2>
<p class="co-auth">En signant, le client accepte ces travaux, leur prix et le nouveau délai avant leur exécution. L’avenant complète le devis ou le marché d’origine, dont les autres conditions restent inchangées.</p>
<div class="co-sigs">
<div><label for="av-sig1">Signature de l’entreprise</label><canvas id="av-sig1" class="mb-pad" width="600" height="200"></canvas>${inpF('sname1', 'Nom et qualité', 'Paul Dupont, gérant')}<button type="button" data-clear="1">Effacer</button></div>
<div><label for="av-sig2">Signature du client, précédée de « Bon pour accord »</label><canvas id="av-sig2" class="mb-pad" width="600" height="200"></canvas>${inpF('sname2', 'Nom du client', 'Jean Martin')}<button type="button" data-clear="2">Effacer</button></div>
</div>
<label class="pr-check"><input type="checkbox" id="av-credit-line" checked> Petite mention « Créé avec Marge Brief » en bas de page</label>
</section>
<div class="pr-go"><button type="button" id="av-go" class="pr-primary">Créer le PDF</button><span id="av-status" role="status" aria-live="polite"></span></div>
<p class="pr-done"><a id="av-dl" class="pr-secondary" hidden>Télécharger à nouveau</a><button type="button" id="av-share" hidden>Partager</button></p>
<section class="pr-step co-logbox" id="av-logbox" hidden>
<h2>Avenants de ce chantier</h2>
<ul id="av-log"></ul>
<div class="pr-bar"><button type="button" id="av-next">Avenant suivant pour ce chantier</button><button type="button" id="av-newjob">Nouveau chantier</button></div>
</section>
<p class="s-form-note">Brouillon gardé sur cet appareil uniquement (les photos et signatures ne sont pas conservées quand vous quittez la page). Rien n’est envoyé sur un serveur.</p>
</div>
${HELP_FR}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/avenant.js" defer></script>
</main>`;
}

const HELP_FR = `<h2 id="pourquoi">Pourquoi un avenant écrit et signé avant les travaux</h2>
<p>Dans un marché à forfait, l’article 1793 du Code civil prévoit que l’entrepreneur ne peut demander aucune augmentation de prix pour des changements ou augmentations de travaux, sauf s’ils ont été autorisés par écrit et leur prix convenu avec le propriétaire. Un supplément fait « sur parole » et chiffré après coup est la première source d’impayés sur un chantier. L’avenant ci-dessus réunit sur une page signée ce que le client accepte : les travaux, leur prix et le délai.</p>
<h2 id="mentions">Les mentions à reprendre</h2>
<p>Un avenant est un devis complémentaire : reprenez les mentions du devis d’origine. Service-Public liste notamment la date, le nom et l’adresse de l’entreprise, le nom du client, le lieu des travaux, la nature exacte des travaux, le détail de chaque prestation (quantité et prix unitaire), les frais de déplacement, le total HT et TTC avec le taux de TVA et la durée de validité de l’offre (<a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2533" rel="noopener">Service-Public, vérifié le 16 octobre 2026</a>). Le formulaire couvre ces points ; ajoutez la durée de validité dans la description si elle diffère du devis d’origine.</p>
<h2 id="tva">Quel taux de TVA ?</h2>
<ul>
<li><strong>10 %</strong> : travaux d’amélioration, de transformation, d’aménagement ou d’entretien dans un local d’habitation achevé depuis plus de 2 ans.</li>
<li><strong>5,5 %</strong> : travaux de rénovation énergétique dans un local d’habitation achevé depuis au moins 2 ans.</li>
<li><strong>20 %</strong> : notamment locaux non affectés à l’habitation, extensions de plus de 10 % de la surface, démolitions, chaudières à énergie fossile depuis le 1er mars 2025.</li>
</ul>
<p>Pour les taux réduits, le client certifie sur le devis ou la facture que les conditions sont remplies ; le justificatif se conserve jusqu’au 31 décembre de la 5e année (<a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23568" rel="noopener">Entreprendre Service-Public, vérifié le 21 février 2026</a>). En micro-entreprise sans TVA, choisissez « TVA non applicable, article 293 B du CGI ».</p>
<h2 id="calcul">Comment les totaux sont calculés</h2>
<ul>
<li>Montant d’une ligne = quantité × prix unitaire HT ; une moins-value est un montant négatif.</li>
<li>Avenant HT = somme des lignes ; TVA = avenant HT × taux ; avenant TTC = HT + TVA.</li>
<li>Nouveau montant du marché HT = marché d’origine + avenants précédents + cet avenant.</li>
<li>Nouvelle date de fin = date de fin actuelle + jours ajoutés (jours calendaires).</li>
</ul>
<p>L’outil garde sur cet appareil la liste des avenants de chaque chantier : le suivant reprend le bon numéro et le total des précédents.</p>
<h2 id="limites">Limites</h2>
<p>Ce formulaire est un modèle et un calcul, pas un conseil juridique. Il ne vérifie pas les clauses de votre marché, qui peut imposer une forme ou un délai pour les modifications. Une signature dessinée à l’écran est une image dans le PDF : pour un montant élevé ou contesté, faites relire votre procédure. Règles lues le 1er décembre 2026.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721" rel="noopener">Code civil (article 1793, marché à forfait), Légifrance</a></li>
<li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2533" rel="noopener">Devis : mentions obligatoires, Service-Public</a></li>
<li><a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23568" rel="noopener">Taux de TVA des travaux dans les logements, Entreprendre Service-Public</a></li>
</ul>`;

module.exports = { body };
