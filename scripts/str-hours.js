// Outil (édition américaine uniquement) : carnet d'heures d'un loueur de courte durée et suivi de la « material participation » (IRS).
// Tout se passe dans le navigateur (assets/js/str-hours.js) : rien n'est envoyé, données gardées sur l'appareil.
const opt = (v, l, s) => `<option value="${v}"${s ? ' selected' : ''}>${l}</option>`;
const ROLES = [['cleaner', 'Cleaner'], ['cohost', 'Co-host'], ['pm', 'Property manager'], ['handy', 'Handyman or contractor'], ['spouse', 'Spouse (counts as you)'], ['other', 'Other person']];
const TASKS = ['Guest messages and reviews', 'Pricing and calendar', 'Listing, photos and marketing', 'Check-in or turnover inspection', 'Cleaning and laundry', 'Restocking supplies', 'Repairs and maintenance', 'Hiring and managing vendors', 'Bookkeeping and paying bills', 'Permits, taxes and compliance', 'Furnishing and setup', 'Other day-to-day management'];
const CHIPS = [['Guest messages and reviews', 0.25, 'Guest messages · 15 min'], ['Pricing and calendar', 0.5, 'Pricing review · 30 min'], ['Check-in or turnover inspection', 1, 'Turnover inspection · 1 h'], ['Restocking supplies', 1, 'Restock run · 1 h'], ['Bookkeeping and paying bills', 1, 'Bookkeeping · 1 h'], ['Repairs and maintenance', 2, 'Repair · 2 h']];

function body() {
  const yr = 2026;
  return `<main class="s-page s-tool pr-tool sh-tool" data-tool="strhours" data-lang="en">
${require('./tools-ui').toolHead('strhours', 'en', 'Short-term rental hours log: free material participation tracker', 'Log the hours you, your spouse, your cleaner and your co-host spend on each rental. The tracker checks the IRS 7-day average stay rule and the 500-hour and 100-hour participation tests as you go, then exports a clean PDF log and a spreadsheet for your CPA. <strong>No account, nothing uploaded</strong>: your log stays on this device, and it works offline.', ['Free, no signup', 'PDF and spreadsheet export', 'Works offline', 'Data stays on your device'])}
<noscript><p class="pr-warn">This tool needs JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. Property and tax year</h2>
<div class="pr-grid">
<div class="s-field"><label for="sh-prop">Property</label><select id="sh-prop"></select></div>
<div class="s-field"><label for="sh-year">Tax year</label><select id="sh-year">${[yr + 1, yr, yr - 1, yr - 2].map((y) => opt(y, y, y === yr)).join('')}</select></div>
<div class="s-field"><label for="sh-pname">Property name or address</label><input id="sh-pname" type="text" autocomplete="off" placeholder="Lake cabin, 18 Pine Rd"></div>
<div class="s-field"><label for="sh-me">Your name (for the PDF)</label><input id="sh-me" type="text" autocomplete="name" placeholder="Jordan Lee"></div>
</div>
<div class="pr-bar"><button type="button" id="sh-addprop">+ Add another property</button><button type="button" id="sh-delprop">Delete this property</button></div>
<p class="s-form-note">Each property is tracked separately: the IRS applies these tests per activity, and grouping several rentals into one activity is a choice to make with your tax preparer.</p>
</section>

<section class="pr-step">
<h2>2. The 7-day average stay test</h2>
<p>Enter this year’s figures for this property (from your Airbnb or Vrbo earnings reports).</p>
<div class="pr-grid">
<div class="s-field"><label for="sh-stays">Guest stays (bookings) this year</label><input id="sh-stays" type="number" inputmode="numeric" min="0" step="1" placeholder="52"></div>
<div class="s-field"><label for="sh-nights">Nights rented this year</label><input id="sh-nights" type="number" inputmode="numeric" min="0" step="1" placeholder="190"></div>
<div class="s-field"><label for="sh-personal">Days of personal use (you or family)</label><input id="sh-personal" type="number" inputmode="numeric" min="0" step="1" placeholder="0"></div>
</div>
<label class="pr-check"><input type="checkbox" id="sh-svc"> You provide significant personal services, as a hotel would (daily cleaning during stays, meals, transportation)</label>
<div class="sh-verdict" id="sh-rental" aria-live="polite"></div>
</section>

<section class="pr-step">
<h2>3. Log your hours</h2>
<div class="sh-chips" aria-label="Quick add">${CHIPS.map(([c, h, l]) => `<button type="button" class="sh-chip" data-c="${c}" data-h="${h}">${l}</button>`).join('')}</div>
<form id="sh-form" class="pr-grid sh-form" autocomplete="off">
<div class="s-field"><label for="sh-date">Date</label><input id="sh-date" type="date" required></div>
<div class="s-field"><label for="sh-who">Who did it</label><select id="sh-who"></select></div>
<div class="s-field"><label for="sh-task">Task</label><select id="sh-task">${TASKS.map((t) => opt(t, t)).join('')}</select></div>
<div class="s-field"><label for="sh-hours">Hours</label><span class="tk-in"><input id="sh-hours" type="number" inputmode="decimal" min="0.05" max="24" step="0.05" placeholder="1.5" required><span class="tk-u" aria-hidden="true">h</span></span></div>
<div class="s-field pr-wide"><label for="sh-note">What you did (recommended)</label><input id="sh-note" type="text" placeholder="Replied to 6 guest messages, updated door code"></div>
<div class="pr-wide"><button type="submit" class="pr-primary">Add to the log</button> <span id="sh-msg" role="status"></span></div>
</form>
<details class="tk-fold"><summary>People who work on this property (cleaner, co-host, manager…)</summary>
<p>Add everyone who spends time on the rental. Their hours matter: under the 100-hour test, you must participate at least as much as any other individual. Your spouse’s hours count as yours.</p>
<ul class="sh-people" id="sh-people"></ul>
<div class="pr-grid">
<div class="s-field"><label for="sh-pnew">Name</label><input id="sh-pnew" type="text" placeholder="Maria (cleaner)"></div>
<div class="s-field"><label for="sh-prole">Role</label><select id="sh-prole">${ROLES.map(([v, l]) => opt(v, l)).join('')}</select></div>
</div>
<button type="button" id="sh-padd">+ Add this person</button>
<div class="sh-est" id="sh-estbox" hidden>
<p><strong id="sh-estname"></strong>: estimate hours from turnovers (when you do not have their timesheet).</p>
<div class="pr-grid">
<div class="s-field"><label for="sh-estn">Turnovers or visits this year</label><input id="sh-estn" type="number" inputmode="numeric" min="0" step="1" placeholder="52"></div>
<div class="s-field"><label for="sh-esth">Hours per turnover</label><input id="sh-esth" type="number" inputmode="decimal" min="0" step="0.25" placeholder="2.5"></div>
</div>
<button type="button" id="sh-estok">Add this estimate to the log</button> <button type="button" id="sh-estno">Cancel</button>
</div>
</details>
<h3 class="sh-h3">Log for <span id="sh-ylabel">${yr}</span> <small id="sh-count"></small></h3>
<div class="sh-logwrap"><table class="sh-log"><thead><tr><th>Date</th><th>Who</th><th>Task</th><th>Hours</th><th><span class="s-sr">Delete</span></th></tr></thead><tbody id="sh-log"></tbody></table></div>
<button type="button" id="sh-more" hidden>Show all entries</button>
</section>

<section class="pr-step sh-res" aria-live="polite">
<h2>4. Where you stand</h2>
<div id="sh-result"></div>
</section>

<section class="pr-step">
<h2>5. Export for your CPA</h2>
<div class="pr-go"><button type="button" id="sh-pdf" class="pr-primary">Download the PDF log</button><button type="button" id="sh-csv">Spreadsheet (CSV)</button><span id="sh-status" role="status" aria-live="polite"></span></div>
<p class="pr-done"><a id="sh-dl" class="pr-secondary" hidden>Download again</a><button type="button" id="sh-share" hidden>Share</button></p>
<details class="tk-fold"><summary>Backup, other device, erase</summary>
<p>Your log is saved in this browser only. To move it to another phone or computer, or to keep a copy, download a backup file and open it there.</p>
<div class="pr-bar"><button type="button" id="sh-backup">Download a backup file</button><label class="pr-secondary" for="sh-restore">Open a backup file</label><input id="sh-restore" type="file" accept="application/json,.json" class="s-sr"><button type="button" id="sh-wipe">Erase everything on this device</button></div>
</details>
</section>
</div>
${HELP}
<script src="/assets/js/mb-doc.js" defer></script>
<script src="/assets/js/str-hours.js" defer></script>
</main>`;
}

const HELP = `<h2 id="how">How the tracker reads the IRS rules</h2>
<h3>Step 1: is your rental a “rental activity” at all?</h3>
<p>Under the passive activity rules, an activity is not a rental activity if <strong>the average period of customer use is 7 days or less</strong>. The IRS computes it by dividing the total days in all rental periods by the number of rentals in the tax year (Publication 925). A second exception covers average stays of 30 days or less when you provide significant personal services. When one of these exceptions applies, the rental is treated like any other business: whether its losses are passive depends on whether you <strong>materially participate</strong>. That is the mechanism often called the “short-term rental loophole”.</p>
<p>If the average stay is longer, the rental is generally a rental activity, and its losses are passive unless you qualify as a real estate professional, a separate test this tool does not cover.</p>
<h3>Step 2: did you materially participate?</h3>
<p>Publication 925 lists seven tests; you need to meet one. The tracker follows the two most used by hosts:</p>
<ul>
<li><strong>Test 1:</strong> you participated in the activity for more than 500 hours during the year.</li>
<li><strong>Test 3:</strong> you participated for more than 100 hours, and at least as much as any other individual, including people who own no part of the rental, such as your cleaner or co-host.</li>
</ul>
<p>It also shows your share of all hours logged, as a pointer for Test 2 (your participation was substantially all the participation of all individuals). The IRS gives no percentage for “substantially all”: ask your tax preparer.</p>
<h3>Personal use: the 14-day and 10% rule</h3>
<p>You use a dwelling as a home if your personal use is more than the greater of 14 days or 10% of the days it is rented at a fair price (Publication 527). Expenses are then limited, and if the unit is also rented fewer than 15 days, the rental income is not reported. The tracker flags both cases.</p>
<h2 id="counts">What counts as participation</h2>
<ul>
<li><strong>Counts:</strong> in general, any work you do in connection with the rental, such as answering guests, setting prices, inspecting after checkout, restocking, hiring and supervising cleaners or repair people, bookkeeping and paying bills.</li>
<li><strong>Your spouse:</strong> your spouse’s hours count as yours, even if your spouse does not own the property and you file separately.</li>
<li><strong>Does not count:</strong> work done as an investor, such as reviewing statements or analyzing finances for your own use, unless you are directly involved in day-to-day management. Nor does work an owner would not usually do, done mainly to get past the passive loss limits.</li>
</ul>
<h2 id="proof">Keeping a log that holds up</h2>
<p>The IRS accepts any reasonable method: you do not have to keep daily time sheets if you can establish your participation another way, for example with an appointment book, calendar or narrative summary (Publication 925). In practice, a log written as you go, with a short description of each task, is much easier to defend than numbers rebuilt at tax time. Keep the evidence behind it too: guest message threads, receipts, invoices from vendors you hired and managed.</p>
<p>Log other people honestly. If your cleaner spends 2.5 hours on each of 52 turnovers, that is 130 hours: to pass the 100-hour test you need more than that. Leaving them out of the log does not change the rule.</p>
<h2 id="limits">Limits</h2>
<p>This tool organizes records; it is not tax advice and does not decide your tax position. It does not compute depreciation, cost segregation or tax savings, does not apply the other five participation tests or real estate professional status, and does not handle grouping of activities. Your log is stored only in this browser: download a backup regularly. Rules checked on December 1, 2026 against IRS Publications 925 and 527 (2025 editions).</p>
<h2>Sources</h2>
<ul>
<li><a href="https://www.irs.gov/publications/p925" rel="noopener">Publication 925, Passive Activity and At-Risk Rules, Internal Revenue Service</a> (rental activity exceptions, material participation tests, spouse’s participation, proof of participation, investor work)</li>
<li><a href="https://www.irs.gov/publications/p527" rel="noopener">Publication 527, Residential Rental Property, Internal Revenue Service</a> (dwelling unit used as a home)</li>
</ul>
<h2>Going further</h2>
<p>Cleaning turnovers are often the hours that tip the 100-hour test. <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=str-hours-log">Résidence Manager</a>, a platform from the company that publishes this site, creates a cleaning task and checklist at each checkout and shows when it is done, which gives you a dated record of every turnover. The Solo plan is free for one property.</p>`;

module.exports = { body };
