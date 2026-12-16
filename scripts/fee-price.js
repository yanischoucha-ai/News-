// Outil (édition américaine uniquement) : prix à afficher sur Airbnb, Vrbo, Booking.com et en direct pour garder le même versement.
// Tout se passe dans le navigateur (assets/js/fee-price.js) : rien n'est envoyé, réglages gardés sur l'appareil.
const num = (id, label, ph, unit = '$', extra = '') => `<div class="s-field"><label for="fp-${id}">${label}</label><span class="tk-in"><input id="fp-${id}" type="number" inputmode="decimal" min="0" step="0.01" placeholder="${ph}"${extra}><span class="tk-u" aria-hidden="true">${unit}</span></span></div>`;
const scenarioPanel = (fr) => `<section class="pr-step fp-scenarios">
<h2>${fr ? 'Mes simulations' : 'My scenarios'}</h2>
<p>${fr ? 'Gardez plusieurs hypothèses de prix, de saison et de frais sur cet appareil pour les reprendre plus tard.' : 'Save several pricing, season and fee assumptions on this device to revisit them later.'}</p>
<div class="s-field"><label for="fp-scenario">${fr ? 'Simulation en cours' : 'Current scenario'}</label><select id="fp-scenario"></select></div>
<div class="pr-bar"><button type="button" id="fp-new">${fr ? 'Nouveau brouillon' : 'New draft'}</button><button type="button" id="fp-saveas">${fr ? 'Enregistrer la simulation' : 'Save scenario'}</button><button type="button" id="fp-rename">${fr ? 'Renommer' : 'Rename'}</button><button type="button" id="fp-remove">${fr ? 'Supprimer' : 'Delete'}</button></div>
<p class="s-form-note">${fr ? 'Les simulations sont gardées dans ce navigateur. Un lien partagé ouvre une copie indépendante et ne modifie pas votre simulation enregistrée.' : 'Scenarios are kept in this browser. A shared link opens an independent copy without changing a saved scenario.'}</p>
<span id="fp-scenario-msg" role="status" aria-live="polite"></span>
</section>`;

function body(lang) {
  if (lang === 'fr') return bodyFr();
  return `<main class="s-page s-tool pr-tool fp-tool" data-tool="fees" data-lang="en">
${require('./tools-ui').toolHead('fees', 'en', 'Airbnb, Vrbo and Booking.com fee calculator: the price to list to keep your payout', 'Airbnb moved hosts to a 15.5% host-only fee in 2026 and Vrbo switched to a flat 12% commission on October 29, 2026. Enter what you want to receive per night and for cleaning: the calculator gives the nightly price and cleaning fee to list on each channel, what each one keeps, and what a direct booking saves you. <strong>No account, nothing uploaded.</strong>', ['Free, no signup', 'Fee rates checked Dec 1, 2026', 'Season price grid', 'Saved on your device'])}
<noscript><p class="pr-warn">This tool needs JavaScript.</p></noscript>
<div class="pr-app">
${scenarioPanel(false)}
<section class="pr-step">
<h2>1. What you want to receive</h2>
<div class="pr-grid">
${num('night', 'Payout you want per night', '150')}
${num('clean', 'Payout you want for cleaning (per stay)', '90')}
${num('stay', 'Average nights per stay', '3', 'nights', ' step="0.1"')}
${num('nights', 'Nights booked per year', '180', 'nights', ' step="1"')}
${num('list', 'Optional: a nightly price you already list, to see what you keep', '150')}
</div>
<details class="tk-fold"><summary>I was on Airbnb’s old split fee: show the price change</summary>
<div class="pr-grid">${num('old', 'Nightly price you listed on the split fee', '150')}${num('oldfee', 'Your old Airbnb host fee', '3', '%', ' step="0.1"')}</div>
<p class="s-form-note">Most hosts paid 3% on the split fee, and guests paid their own service fee on top (Airbnb Help Center).</p>
</details>
</section>

<section class="pr-step">
<h2>2. Channel fees (edit if yours differ)</h2>
<div class="pr-grid">
${num('fa', 'Airbnb host-only fee', '15.5', '%', ' step="0.1"')}
${num('fv', 'Vrbo commission', '12', '%', ' step="0.1"')}
${num('fb', 'Booking.com commission', '15', '%', ' step="0.1"')}
${num('fbp', 'Booking.com payment fee (if Booking collects)', '2', '%', ' step="0.1"')}
${num('fd', 'Direct booking: card fee', '2.9', '%', ' step="0.1"')}
${num('fdx', 'Direct booking: fixed fee per payment', '0.30')}
</div>
<p class="s-form-note">Defaults: Airbnb 15.5% (most hosts), Vrbo 12% on rent and host fees, Stripe US cards 2.9% + $0.30. Booking.com rates vary by property: check your extranet. Taxes are excluded everywhere.</p>
</section>

<section class="pr-step fp-res" aria-live="polite">
<h2>3. What to list on each channel</h2>
<div id="fp-out"></div>
<div class="calc-actions"><button type="button" id="fp-copy">Copy the table</button><button type="button" id="fp-csv">Download CSV</button><button type="button" id="fp-link">Copy a link with my numbers</button><button type="button" id="fp-print">Print or save as PDF</button><span id="fp-msg" role="status"></span></div>
</section>

<section class="pr-step">
<h2>4. Season price grid</h2>
<p>Set the payout you want per night for each season or day type. The grid gives the price to enter on each channel, ready to copy into your calendar or pricing tool.</p>
<div id="fp-seasons"></div>
<button type="button" id="fp-addseason">+ Add a season</button>
<div id="fp-grid"></div>
</section>
</div>
${HELP}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/fee-price.js" defer></script>
</main>`;
}

const HELP = `<h2 id="how">How the prices are calculated</h2>
<p>Each platform takes its fee as a percentage of what you charge the guest, before taxes. To keep a payout <em>P</em> when the fee is <em>f</em>, the price to list is <strong>P ÷ (1 − f)</strong>. A 15.5% fee is therefore not covered by raising your price 15.5%: you need about 18.3% more than the payout you want.</p>
<ul>
<li><strong>Airbnb:</strong> on the single host-only fee, “most hosts pay 15.5%”, others typically 14% to 16% (16% for listings in Brazil and Mexico). Airbnb set a deadline of September 15, 2026 for hosts outside the European Economic Area to switch; reservations made before your switch keep the old fee. Airbnb’s own example: a $100 listing becomes $115, the payout is $97; keeping $100 means you earn $84.50.</li>
<li><strong>Vrbo:</strong> since October 29, 2026, “a 12% commission rate is charged on the rental amount and any additional fees you charge to the traveler (such as cleaning, pet, and boat fees)”, not on taxes, refundable deposits or Vrbo’s traveler service fee. Hosts for whom Vrbo collects payment no longer pay a separate processing fee. The rate depends on when the booking was made, not on the stay dates. Vrbo also charges guests a traveler service fee it does not disclose, so the guest pays more than your listed price.</li>
<li><strong>Booking.com:</strong> commission varies by property; Hostfully reported a US baseline around 15% in 2026, with a global range of 10% to 25%, applied to the full reservation including cleaning and extra fees, plus 1.1% to 3.1% when Booking.com handles payments. Check the rate in your extranet.</li>
<li><strong>Direct booking:</strong> Stripe’s standard US card rate is 2.9% + 30¢ per successful payment, with 1.5% more for international cards. The fixed 30¢ is charged per payment, so the calculator applies it once per stay.</li>
</ul>
<h2 id="split">If you were on the old split fee</h2>
<p>On the split fee, a host paying 3% kept 97% of the listed price. On the 15.5% host-only fee, keeping that payout means listing 0.97 ÷ 0.845 = 1.148 times the old price, about 14.8% more. The guest’s total barely changes, because their separate service fee disappears; what changes is the number in your calendar. If you did not reprice, your payout per night fell by 12.5 points of the listed price.</p>
<h2 id="limits">Limits</h2>
<p>The calculator does not include taxes, your own software or payment costs on platforms, discounts (weekly, Genius, promotions) or Booking.com Preferred Partner fees. Airbnb’s help page does not state in so many words that cleaning is included in the fee base; platform guides say it is, and the calculator treats it that way. Fee rates were read on December 1, 2026 on Airbnb’s and Vrbo’s own pages; Booking.com and Stripe figures come from third-party pages.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://www.airbnb.com/resources/hosting-homes/a/simplifying-service-fees-on-airbnb-771" rel="noopener">Simplifying service fees on Airbnb, Airbnb Resource Center</a> (July 7, 2026, updated Aug. 24, 2026)</li>
<li><a href="https://www.airbnb.com/help/article/63" rel="noopener">Airbnb service fees, Airbnb Help Center</a></li>
<li><a href="https://help.vrbo.com/articles/How-is-the-booking-fee-calculated" rel="noopener">How is the booking fee calculated, Vrbo Help</a></li>
<li><a href="https://www.expedia.com/newsroom/vrbo-compensation-model-changes/" rel="noopener">Vrbo compensation model changes, Expedia Group</a> (Oct. 1, 2026)</li>
<li><a href="https://www.hostfully.com/blog/booking-com-host-fees/" rel="noopener">How much does Booking.com charge hosts, Hostfully</a> (Nov. 4, 2026)</li>
<li><a href="https://checkoutpage.com/blog/stripe-processing-fees" rel="noopener">Stripe fees 2026, Checkout Page</a></li>
</ul>`;

function bodyFr() {
  return `<main class="s-page s-tool pr-tool fp-tool" data-tool="fees" data-lang="fr">
${require('./tools-ui').toolHead('fees', 'fr', 'Prix Airbnb, Booking et Abritel : le tarif à afficher pour garder le même versement', 'Airbnb fait passer les hôtes à des frais de service uniques de 15,5 % payés par l’hôte, Booking.com prend une commission qui varie selon l’établissement, et Vrbo (Abritel) a changé sa commission le 29 octobre 2026. Indiquez ce que vous voulez toucher par nuit et pour le ménage : le calculateur donne le prix et les frais de ménage à afficher sur chaque plateforme, ce que chacune garde, et ce que vous économisez en direct. <strong>Sans compte, rien n’est envoyé.</strong>', ['Gratuit, sans inscription', 'Taux lus le 1er déc. 2026', 'Grille par saison', 'Gardé sur votre appareil'])}
<noscript><p class="pr-warn">Cet outil a besoin de JavaScript.</p></noscript>
<div class="pr-app">
${scenarioPanel(true)}
<section class="pr-step">
<h2>1. Ce que vous voulez toucher</h2>
<div class="pr-grid">
${num('night', 'Versement voulu par nuit', '90', '€')}
${num('clean', 'Versement voulu pour le ménage (par séjour)', '50', '€')}
${num('stay', 'Nombre moyen de nuits par séjour', '3', 'nuits', ' step="0.1"')}
${num('nights', 'Nuits réservées par an', '150', 'nuits', ' step="1"')}
${num('list', 'Facultatif : un prix par nuit déjà affiché, pour voir ce que vous gardez', '90', '€')}
</div>
<details class="tk-fold"><summary>J’étais aux frais partagés d’Airbnb : voir la hausse de prix nécessaire</summary>
<div class="pr-grid">${num('old', 'Prix par nuit affiché avec les frais partagés', '90', '€')}${num('oldfee', 'Vos anciens frais hôte Airbnb', '3', '%', ' step="0.1"')}</div>
<p class="s-form-note">Avec les frais partagés, la plupart des hôtes payaient 3 % et les voyageurs payaient leurs propres frais de service, de 14,1 à 16,5 % selon Airbnb.</p>
</details>
</section>

<section class="pr-step">
<h2>2. Frais des plateformes (modifiez-les si les vôtres diffèrent)</h2>
<div class="pr-grid">
${num('fa', 'Frais hôte Airbnb', '15.5', '%', ' step="0.1"')}
${num('fv', 'Commission Abritel (Vrbo)', '12', '%', ' step="0.1"')}
${num('fb', 'Commission Booking.com (exemple, voir votre extranet)', '15', '%', ' step="0.1"')}
${num('fbp', 'Frais de paiement Booking.com (si Booking encaisse)', '0', '%', ' step="0.1"')}
${num('fd', 'Réservation directe : frais de carte', '1.5', '%', ' step="0.1"')}
${num('fdx', 'Réservation directe : partie fixe par paiement', '0.25', '€')}
</div>
<p class="s-form-note">Valeurs par défaut : Airbnb 15,5 % (la plupart des hôtes, frais uniques) ; si vous êtes encore aux frais partagés, entrez 3. Vrbo annonce 12 % depuis le 29 octobre 2026, avec des taux de 12 à 15 % selon les régions et ses marques, dont Abritel : vérifiez le vôtre dans votre espace propriétaire. Booking.com : la commission varie selon le pays et l’établissement. Stripe : 1,5 % + 0,25 € pour une carte standard de l’Espace économique européen. Taxe de séjour exclue partout.</p>
</section>

<section class="pr-step fp-res" aria-live="polite">
<h2>3. Le prix à afficher sur chaque plateforme</h2>
<div id="fp-out"></div>
<div class="calc-actions"><button type="button" id="fp-copy">Copier le tableau</button><button type="button" id="fp-csv">Télécharger le CSV</button><button type="button" id="fp-link">Copier un lien avec mes chiffres</button><button type="button" id="fp-print">Imprimer ou enregistrer en PDF</button><span id="fp-msg" role="status"></span></div>
</section>

<section class="pr-step">
<h2>4. Grille de prix par saison</h2>
<p>Indiquez le versement voulu par nuit pour chaque saison ou type de jour. La grille donne le prix à saisir sur chaque plateforme, prêt à copier dans votre calendrier ou votre outil de tarification.</p>
<div id="fp-seasons"></div>
<button type="button" id="fp-addseason">+ Ajouter une saison</button>
<div id="fp-grid"></div>
</section>
</div>
${HELP_FR}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/fee-price.js" defer></script>
</main>`;
}

const HELP_FR = `<h2 id="calcul">Comment les prix sont calculés</h2>
<p>Chaque plateforme prélève ses frais en pourcentage de ce que vous facturez au voyageur, hors taxes. Pour garder un versement <em>V</em> avec des frais <em>f</em>, le prix à afficher est <strong>V ÷ (1 − f)</strong>. Augmenter son prix de 15,5 % ne couvre donc pas des frais de 15,5 % : il faut environ 18,3 % de plus que le versement voulu. Exemple : pour garder 100 €, affichez 100 ÷ 0,845 = 118,34 €.</p>
<ul>
<li><strong>Airbnb :</strong> « Pour la plupart des hôtes, les frais s’élèvent à 15,5 % », et Airbnb indique faire « actuellement passer tous les hôtes de logements à des frais de service uniques » (centre d’aide). Avec les anciens frais partagés, la plupart des hôtes payaient 3 %. Votre taux exact figure sur votre relevé de versement.</li>
<li><strong>Abritel (Vrbo) :</strong> Vrbo annonce une commission fixe de 12 %, frais de paiement compris, entrée en vigueur à partir du 29 octobre 2026, en précisant que les taux peuvent aller de 12 à 15 % selon les régions et ses marques. Abritel n’est pas nommé : vérifiez votre taux.</li>
<li><strong>Booking.com :</strong> « Le pourcentage de commission varie selon les pays et en fonction de votre type d’établissement ou de votre emplacement » (Booking.com pour les partenaires). Entrez le taux de votre extranet ; les 15 % proposés sont un exemple.</li>
<li><strong>Réservation directe :</strong> Stripe facture 1,5 % + 0,25 € par paiement avec une carte standard de l’Espace économique européen, 2,8 % + 0,25 € pour une carte premium et 3,15 % + 0,25 € pour une carte internationale. La partie fixe est comptée une fois par séjour.</li>
</ul>
<h2 id="taxe">Et la taxe de séjour ?</h2>
<p>Elle n’entre pas dans le calcul : collectée pour la commune puis reversée, elle ne change ni vos recettes ni les frais des plateformes. Pour le revenu net de votre location, une fois les frais connus, passez au <a href="/fr/outils/calculateur-rentabilite-location-courte-duree">calculateur de rentabilité d’une location courte durée</a>.</p>
<h2 id="limites">Limites</h2>
<p>Le calculateur ne compte ni les taxes, ni vos logiciels, ni les réductions (semaine, Genius, promotions), ni les programmes payants de Booking.com. Les taux d’Airbnb, de Vrbo, de Booking.com et de Stripe ont été lus sur leurs propres pages le 1er décembre 2026 ; ils changent, et votre contrat prime.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://www.airbnb.fr/help/article/1857" rel="noopener">Frais de service d’Airbnb, centre d’aide Airbnb</a></li>
<li><a href="https://www.airbnb.fr/resources/hosting-homes/a/how-much-does-airbnb-charge-hosts-288" rel="noopener">Combien Airbnb facture-t-il aux hôtes, Airbnb</a> (13 oct. 2026)</li>
<li><a href="https://www.expedia.com/newsroom/vrbo-compensation-model-changes/" rel="noopener">Vrbo compensation model changes, Expedia Group</a> (1er oct. 2026)</li>
<li><a href="https://partner.booking.com/fr/aide/commission-factures-et-taxes/commission/comprendre-notre-commission" rel="noopener">Comprendre notre commission, Booking.com pour les partenaires</a></li>
<li><a href="https://stripe.com/fr/pricing" rel="noopener">Tarifs, Stripe France</a></li>
</ul>`;

module.exports = { body };
