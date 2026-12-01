// Outil (édition américaine uniquement) : prix à afficher sur Airbnb, Vrbo, Booking.com et en direct pour garder le même versement.
// Tout se passe dans le navigateur (assets/js/fee-price.js) : rien n'est envoyé, réglages gardés sur l'appareil.
const num = (id, label, ph, unit = '$', extra = '') => `<div class="s-field"><label for="fp-${id}">${label}</label><span class="tk-in"><input id="fp-${id}" type="number" inputmode="decimal" min="0" step="0.01" placeholder="${ph}"${extra}><span class="tk-u" aria-hidden="true">${unit}</span></span></div>`;

function body() {
  return `<main class="s-page s-tool pr-tool fp-tool" data-tool="fees" data-lang="en">
${require('./tools-ui').toolHead('fees', 'en', 'Airbnb, Vrbo and Booking.com fee calculator: the price to list to keep your payout', 'Airbnb moved hosts to a 15.5% host-only fee in 2026 and Vrbo switched to a flat 12% commission on October 29, 2026. Enter what you want to receive per night and for cleaning: the calculator gives the nightly price and cleaning fee to list on each channel, what each one keeps, and what a direct booking saves you. <strong>No account, nothing uploaded.</strong>', ['Free, no signup', 'Fee rates checked Dec 1, 2026', 'Season price grid', 'Saved on your device'])}
<noscript><p class="pr-warn">This tool needs JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. What you want to receive</h2>
<div class="pr-grid">
${num('night', 'Payout you want per night', '150')}
${num('clean', 'Payout you want for cleaning (per stay)', '90')}
${num('stay', 'Average nights per stay', '3', 'nights', ' step="0.1"')}
${num('nights', 'Nights booked per year', '180', 'nights', ' step="1"')}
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
<div class="calc-actions"><button type="button" id="fp-copy">Copy the table</button><button type="button" id="fp-link">Copy a link with my numbers</button><button type="button" id="fp-print">Print or save as PDF</button><span id="fp-msg" role="status"></span></div>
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

module.exports = { body };
