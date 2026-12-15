// Outils ajoutés le 4 décembre 2026 : taxe de séjour (France), taux de TVA des travaux (France),
// compteur de nuits (France : limite des 120 / 90 jours ; États-Unis : règle des 14 jours).
// Tout se calcule dans le navigateur (assets/js/taxe-sejour.js, tva-travaux.js, nights.js) : rien n'est envoyé.
const head = (...a) => require('./tools-ui').toolHead(...a);
const num = (pre, id, label, val, unit, extra = '') => `<div class="s-field"><label for="${pre}-${id}">${label}</label><span class="tk-in"><input id="${pre}-${id}" type="number" inputmode="decimal" min="0" step="any" value="${val}"${extra}><span class="tk-u" aria-hidden="true">${unit}</span></span></div>`;
const sel = (pre, id, label, opts) => `<div class="s-field"><label for="${pre}-${id}">${label}</label><select id="${pre}-${id}">${opts.map(([v, t, on]) => `<option value="${v}"${on ? ' selected' : ''}>${t}</option>`).join('')}</select></div>`;
const chk = (pre, id, label, on) => `<label class="pr-check"><input type="checkbox" id="${pre}-${id}"${on ? ' checked' : ''}> ${label}</label>`;
const acts = (pre, btns) => `<div class="calc-actions">${btns.map(([id, t]) => `<button type="button" id="${pre}-${id}">${t}</button>`).join('')}<span id="${pre}-msg" role="status"></span></div>`;
const src = (list) => `<h2>Sources</h2><ul>${list.map(([u, t]) => `<li><a href="${u}" rel="noopener">${t}</a></li>`).join('')}</ul>`;

// ── Taxe de séjour (France) ──
function sejour() {
  return `<main class="s-page s-tool pr-tool ts-tool" data-lang="fr">
${head('sejour', 'fr', 'Calculateur de taxe de séjour 2026 et 2027 : meublé non classé, classé, Airbnb, chambre d’hôtes', 'Combien facturer de taxe de séjour à vos voyageurs ? Paris est préréglée ; ailleurs, renseignez les tarifs votés par votre commune. Le calculateur applique le pourcentage des meublés non classés avec son plafond, les taxes additionnelles et l’exonération des mineurs. Comparez un classement puis suivez vos réservations mois par mois, avec export CSV. <strong>Gratuit, sans compte, rien n’est envoyé.</strong>')}
<noscript><p class="pr-warn">Cet outil a besoin de JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. Votre commune et votre hébergement</h2>
<div class="pr-grid">
${sel('ts', 'zone', 'Commune', [['paris', 'Paris (tarifs 2026 et 2027 préréglés)', 1], ['autre', 'Autre commune (tarifs à renseigner)']])}
${sel('ts', 'cat', 'Hébergement', [['nc', 'Meublé non classé ou en attente de classement', 1], ['1', 'Meublé, hôtel ou résidence 1 étoile'], ['2', 'Meublé, hôtel ou résidence 2 étoiles'], ['3', 'Meublé, hôtel ou résidence 3 étoiles'], ['4', 'Meublé, hôtel ou résidence 4 étoiles'], ['5', 'Meublé, hôtel ou résidence 5 étoiles'], ['p', 'Palace'], ['ch', 'Chambre d’hôtes']])}
<div class="s-field ts-nc"><label for="ts-rate">Taux voté par la commune pour les non classés</label><span class="tk-in"><input id="ts-rate" type="number" inputmode="decimal" min="1" max="5" step="0.1" value="5"><span class="tk-u" aria-hidden="true">%</span></span><small>Entre 1 % et 5 % selon la commune.</small></div>
${num('ts', 'cap', 'Plafond par personne et par nuit (tarif le plus élevé voté par la commune)', '4.90', '€', ' step="0.01"').replace('</div>', '<small>4,90 € à Paris en 2026 (tarif palace), souvent moins ailleurs.</small></div>').replace('class="s-field"', 'class="s-field ts-nc"')}
${num('ts', 'tarif', 'Tarif de la commune pour cette catégorie, par personne et par nuit', '1.70', '€', ' step="0.01"').replace('class="s-field"', 'class="s-field ts-cl"')}
</div>
<p class="s-form-note ts-other" hidden>Les tarifs affichés sont des maximums nationaux, pas les tarifs de votre commune. Renseignez la catégorie, le taux, le plafond et les taxes additionnelles après consultation du <a href="https://taxesejour.impots.gouv.fr/FR/" rel="noopener">simulateur officiel par commune</a>. Le tableau de comparaison des classements utilise aussi les maximums nationaux et ne remplace pas la délibération locale.</p>
<fieldset class="ts-adds"><legend>Taxes additionnelles qui s’ajoutent dans votre commune</legend>
${chk('ts', 'dep', 'Taxe additionnelle départementale : + 10 % (instituée par la plupart des départements)', true)}
${chk('ts', 'idf', 'Île-de-France : + 15 % (Société des grands projets) et + 200 % (Île-de-France Mobilités)', true)}
${chk('ts', 'lgv', 'Ligne nouvelle : + 34 % (Grand Projet du Sud-Ouest, Provence-Côte d’Azur, Montpellier-Perpignan, selon la commune)', false)}
${chk('ts', 'reg', 'Simulation : surtaxe régionale de + 30 % votée par le Sénat le 28 novembre 2026 (projet de loi de finances pour 2027, <strong>pas en vigueur</strong>, seulement dans les régions qui la voteraient)', false)}
</fieldset>
</section>
<section class="pr-step">
<h2>2. Le séjour</h2>
<div class="pr-grid">
${num('ts', 'nights', 'Nombre de nuits', '3', 'nuits', ' step="1"')}
${num('ts', 'adults', 'Voyageurs majeurs (18 ans et plus)', '2', 'pers.', ' step="1"')}
${num('ts', 'minors', 'Voyageurs mineurs (exonérés)', '1', 'pers.', ' step="1"')}
${num('ts', 'price', 'Prix du logement pour tout le séjour, hors taxes (sans ménage facturé à part ni taxe de séjour)', '450', '€', ' step="0.01"').replace('class="s-field"', 'class="s-field ts-nc"')}
</div>
</section>
<section class="pr-step" aria-live="polite">
<h2>3. Taxe de séjour à facturer</h2>
<div id="ts-out"></div>
${acts('ts', [['copy', 'Copier le détail'], ['link', 'Copier un lien avec mes chiffres'], ['print', 'Imprimer ou enregistrer en PDF']])}
</section>
<section class="pr-step">
<h2>4. Et si votre meublé était classé ?</h2>
<p>Un meublé classé paie un tarif fixe par personne et par nuit au lieu d’un pourcentage du prix. Pour le même séjour, aux tarifs de la commune choisie :</p>
<div id="ts-cmp"></div>
</section>
<section class="pr-step ts-ledger" aria-labelledby="ts-ledger-title">
<h2 id="ts-ledger-title">5. Suivre mes réservations</h2>
<p>Enregistrez le calcul ci-dessus pour préparer votre suivi mensuel. Indiquez si vous collectez la taxe ou si la plateforme s’en charge : les montants calculés restent séparés. Rapprochez-les des montants réellement collectés et des déclarations de votre collectivité. Les réservations sont conservées uniquement dans ce navigateur.</p>
<div class="pr-grid">
<div class="s-field"><label for="ts-month">Mois du séjour à déclarer</label><input id="ts-month" type="month" required><small>Si le séjour chevauche deux mois, calculez et ajoutez chaque partie séparément (nuits et prix correspondants).</small></div>
<div class="s-field"><label for="ts-booking">Repère de réservation</label><input id="ts-booking" maxlength="60" placeholder="Ex. réservation 1042" autocomplete="off"><small>Évitez les noms et données personnelles des voyageurs.</small></div>
<div class="s-field"><label for="ts-collector">Taxe collectée par</label><select id="ts-collector"><option value="host">Moi, l’hébergeur</option><option value="platform">La plateforme</option></select></div>
</div>
<p><label><input id="ts-local-confirm" type="checkbox"> Pour une commune autre que Paris, j’ai vérifié et saisi les tarifs et les taxes additionnelles réellement applicables.</label></p>
<div class="calc-actions"><button type="button" id="ts-add-booking">Ajouter ce calcul</button><button type="button" id="ts-export-bookings">Exporter en CSV</button></div>
<p id="ts-ledger-status" role="status" aria-live="polite"></p>
<div id="ts-ledger-summary"></div><div class="ts-ledger-table" id="ts-ledger-rows"></div>
</section>
</div>
<h2 id="how">Comment la taxe de séjour est calculée</h2>
<ul>
<li><strong>Hébergement classé (étoiles), chambre d’hôtes :</strong> tarif de la commune pour la catégorie × nombre de nuits × nombre de voyageurs majeurs. La commune choisit son tarif dans une fourchette nationale revalorisée chaque année (par exemple de 0,50 € à 1,70 € pour 3 étoiles en 2026).</li>
<li><strong>Meublé non classé ou en attente de classement :</strong> on calcule d’abord le coût de la nuitée par personne = prix hors taxes du logement ÷ nombre de nuits ÷ nombre total de voyageurs, <em>mineurs compris</em>. Le tarif par personne et par nuit est le taux de la commune (1 % à 5 %) appliqué à ce coût, plafonné au tarif le plus élevé voté par la commune. Il est ensuite payé par les seuls voyageurs majeurs.</li>
<li><strong>Barème 2027 :</strong> les plafonds et planchers nationaux publiés pour 2027 sont identiques à ceux de 2026 (de 0,20 € à 4,90 € selon la catégorie ; 1 à 5 % pour les non classés). L’inflation retenue est de 0,9 %, et les limites sont arrondies au dixième d’euro. Ce sont les communes qui peuvent changer leurs tarifs au 1er janvier : vérifiez les vôtres.</li>
<li><strong>Taxes additionnelles :</strong> elles s’ajoutent en pourcentage du tarif : 10 % pour le département qui l’a instituée ; en Île-de-France, 15 % et 200 % ; 34 % dans les communes concernées par certaines lignes ferroviaires nouvelles. Chaque part est arrondie au centime, comme dans les tableaux officiels (à Paris, 4,90 € de taxe palace donnent 15,93 € au total).</li>
<li><strong>Exemple vérifié (Paris, non classé) :</strong> 450 € pour 3 nuits et 3 voyageurs donnent 50 € par personne et par nuit ; 5 % font 2,50 €, sous le plafond de 4,90 € ; avec 0,25 €, 0,38 € et 5,00 € de taxes additionnelles, on obtient 8,13 € par adulte et par nuit, soit 48,78 € pour 2 adultes et 3 nuits.</li>
</ul>
<h2>Bon à savoir</h2>
<ul>
<li>Les mineurs sont exonérés. La commune peut prévoir d’autres exonérations (saisonniers employés dans la commune, hébergement d’urgence…) : consultez sa délibération.</li>
<li>Quand le voyageur paie par une plateforme qui encaisse pour vous (Airbnb, Booking.com, Abritel…), c’est en principe elle qui collecte et reverse la taxe de séjour au réel : vérifiez dans votre compte ce qu’elle prélève, pour ne pas la facturer deux fois.</li>
<li>Pour une réservation directe, indiquez la taxe de séjour sur une ligne séparée de la facture : elle n’entre pas dans votre chiffre d’affaires.</li>
<li>Faire classer un meublé de tourisme (de 1 à 5 étoiles, par un organisme accrédité) remplace le pourcentage par un tarif fixe, souvent plus bas pour un logement cher. Le tableau ci-dessus montre l’écart pour votre séjour.</li>
</ul>
<h2>Limites</h2>
<p>La surtaxe régionale de 30 % n’est qu’une simulation : elle a été votée par le Sénat dans le projet de loi de finances pour 2027 mais n’est pas encore une loi, et chaque région devrait ensuite décider de l’appliquer. Le calcul suit le régime « au réel ». Si votre commune applique la taxe de séjour au forfait, c’est vous qui la payez selon la capacité d’accueil, quelle que soit l’occupation : le calcul est différent. Paris annonce les mêmes tarifs en 2027 qu’en 2026, sous réserve d’une modification législative ; ailleurs, vérifiez les délibérations et les taxes additionnelles de votre commune. Le suivi local est une aide à la préparation des déclarations et ne remplace pas le registre ou le télédéclaratif exigé par la collectivité. Information, pas un conseil fiscal.</p>
${src([['https://www.collectivites-locales.gouv.fr/files/files/2.%20G%C3%A9rer%20les%20finances%20publiques%20locales/3.%20La%20fiscalit%C3%A9%20locale/Fiscalit%C3%A9%20indirecte%20locale/Taxe%20de%20s%C3%A9jour/TS_TarifsMax2027.pdf', 'Taxe de séjour : barème applicable pour 2027, DGCL (collectivites-locales.gouv.fr)'], ['https://www.senat.fr/amendements/2026-2027/155/Amdt_I-1799.html', 'Amendement n° I-1799 au projet de loi de finances pour 2027 (taxe additionnelle régionale), Sénat, 28 novembre 2026'], ['https://taxedesejour.paris.fr/', 'Ville de Paris : tarifs 2027 et déclaration mensuelle'], ['https://www.service-public.gouv.fr/particuliers/actualites/A17929', 'Évolution en 2026 de la taxe de séjour à Paris, Service-Public (18 décembre 2025)'], ['https://www.justice.fr/fiche/taxe-sejour-touristique-tarifs', 'Taxe de séjour touristique : quels sont les tarifs ? Barème 2026 (mis à jour le 1er janvier 2026)'], ['https://www.collectivites-locales.gouv.fr/gerer-les-finances-publiques-locales/fiscalite-locale/fiscalite-indirecte-locale/taxe-de-sejour', 'Taxe de séjour, collectivites-locales.gouv.fr (taxes additionnelles de 10 %, 15 %, 200 % et 34 %)'], ['https://www.economie.gouv.fr/entreprises/taxe-de-sejour-quelles-sont-les-obligations-des-hebergeurs', 'Taxe de séjour : les obligations des hébergeurs, economie.gouv.fr (15 janvier 2026)'], ['https://taxesejour.impots.gouv.fr/FR/', 'Simulateur officiel des tarifs par commune, DGFiP']])}
<p class="s-form-note">Outil gratuit, sans inscription. Vos chiffres restent dans votre navigateur. Tarifs nationaux et parisiens vérifiés le 15 décembre 2026.</p>
<script src="/assets/js/taxe-sejour.js" defer></script>
<script src="/assets/js/taxe-ledger.js" defer></script>
</main>`;
}

// ── Taux de TVA des travaux (France) ──
function tva() {
  return `<main class="s-page s-tool pr-tool tv-tool" data-lang="fr">
${head('tva', 'fr', 'Quel taux de TVA pour vos travaux : 5,5 %, 10 % ou 20 % ? Calcul HT, TVA et TTC', 'Répondez à trois questions sur le logement et les travaux : l’outil donne le taux de TVA à appliquer en 2026, calcule la TVA et le TTC de votre devis, et rédige la mention que le client doit certifier sur le devis ou la facture (l’attestation papier n’existe plus depuis 2025). <strong>Gratuit, sans compte, rien n’est envoyé.</strong>')}
<noscript><p class="pr-warn">Cet outil a besoin de JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. Le local et les travaux</h2>
<div class="pr-grid">
${sel('tv', 'local', 'Où ont lieu les travaux ?', [['hab', 'Dans un logement (maison, appartement, dépendances), résidence principale ou secondaire', 1], ['pro', 'Dans un local professionnel ou commercial (bureau, boutique, entrepôt)']])}
${sel('tv', 'age', 'Le logement est-il achevé depuis plus de 2 ans au début des travaux ?', [['oui', 'Oui, plus de 2 ans', 1], ['non', 'Non, moins de 2 ans (ou construction neuve)']])}
${sel('tv', 'kind', 'Nature des travaux', [['amel', 'Amélioration, transformation, aménagement ou entretien (peinture, salle de bain, cuisine posée, plomberie, électricité, menuiseries, sols…)', 1], ['energ', 'Rénovation énergétique éligible (isolation, pompe à chaleur, chaudière bois ou granulés, chauffe-eau solaire ou thermodynamique, VMC double flux, régulation…)'], ['pv', 'Panneaux solaires photovoltaïques de 9 kWc maximum, répondant aux critères de l’arrêté du 8 septembre 2025'], ['fossil', 'Fourniture ou pose d’une chaudière au gaz ou au fioul'], ['neuf', 'Travaux qui rendent le bâtiment à l’état neuf, extension ou surélévation (plus de 10 % de surface de plancher en plus)']])}
</div>
</section>
<section class="pr-step">
<h2>2. Le montant</h2>
<div class="pr-grid">
${num('tv', 'ht', 'Montant hors taxes (fournitures posées et main-d’œuvre)', '8000', '€', ' step="0.01"')}
</div>
</section>
<section class="pr-step" aria-live="polite">
<h2>3. Taux, TVA et mention à porter sur le devis</h2>
<div id="tv-out"></div>
${acts('tv', [['copy', 'Copier la mention'], ['print', 'Imprimer ou enregistrer en PDF']])}
</section>
</div>
<h2 id="how">Les règles appliquées</h2>
<ul>
<li><strong>20 %</strong> est le taux normal : locaux professionnels, logements achevés depuis moins de 2 ans, constructions neuves, travaux qui rendent l’immeuble à l’état neuf (plus de la moitié du gros œuvre, ou au moins deux tiers de chacun des éléments de second œuvre), extensions et surélévations, et, depuis la loi de finances pour 2025, la fourniture ou la pose d’une chaudière susceptible d’utiliser des combustibles fossiles.</li>
<li><strong>10 %</strong> s’applique aux travaux d’amélioration, de transformation, d’aménagement et d’entretien d’un logement achevé depuis plus de 2 ans, réalisés et facturés par une entreprise.</li>
<li><strong>5,5 %</strong> s’applique aux travaux de rénovation énergétique listés par le code général des impôts dans un logement achevé depuis plus de 2 ans, et aux travaux induits indissociables. Depuis le 1er octobre 2025, il vaut aussi pour la fourniture et la pose de panneaux photovoltaïques de 9 kWc maximum dans les logements, neufs ou anciens, qui respectent les critères de l’arrêté du 8 septembre 2025 ; la loi de finances pour 2026 y ajoute une qualification de l’installateur, précisée par arrêté.</li>
<li>Depuis 2025, le client n’a plus à remplir d’attestation : il certifie sur le devis ou la facture que les conditions du taux réduit sont remplies. Gardez devis et facture signés.</li>
<li>Les matériaux achetés par le client lui-même dans un magasin restent à 20 % : seule la prestation de l’entreprise bénéficie du taux réduit.</li>
</ul>
<h2>Limites</h2>
<p>Un même chantier peut mêler plusieurs taux : chaque prestation suit son propre taux, sauf si elle n’est que l’accessoire d’une autre. Les cas particuliers (logements sociaux, locaux transformés en logement, Corse et outre-mer, critères techniques précis des équipements à 5,5 %) ne sont pas couverts. Vérifiez la liste exacte des travaux éligibles dans les sources ci-dessous. Information, pas un conseil fiscal.</p>
${src([['https://entreprendre.service-public.gouv.fr/vosdroits/F23568', 'Taux de TVA pour les travaux de rénovation d’un logement, Service-Public'], ['https://www.impots.gouv.fr/professionnel/questions/quel-taux-de-tva-appliquer-pour-les-travaux-realises-dans-les-logements', 'Quel taux de TVA appliquer pour les travaux réalisés dans les logements ? impots.gouv.fr'], ['https://www.economie.gouv.fr/particuliers/tva-taux-reduit-pour-quels-travaux', 'TVA à taux réduit : pour quels travaux ? economie.gouv.fr (11 décembre 2025)'], ['https://bofip.impots.gouv.fr/bofip/14971-PGP.html/ACTU-2026-00036', 'BOFiP, actualité du 9 septembre 2026 : travaux de rénovation et chaudières à combustibles fossiles'], ['https://www.service-public.gouv.fr/particuliers/actualites/A18469', 'TVA à 5,5 % pour les panneaux photovoltaïques, Service-Public']])}
<p class="s-form-note">Outil gratuit, sans inscription. Rien n’est envoyé. Règles vérifiées le 4 décembre 2026.</p>
<script src="/assets/js/tva-travaux.js" defer></script>
</main>`;
}

// ── Compteur de nuits (France : 120 / 90 jours ; États-Unis : règle des 14 jours) ──
function nuits(lang) {
  const fr = lang === 'fr';
  const plat = fr ? ['Airbnb', 'Booking.com', 'Abritel', 'Réservation directe', 'Autre'] : ['Airbnb', 'Vrbo', 'Booking.com', 'Direct booking', 'Business (Augusta rule)', 'Other'];
  const yr = 2026;
  if (fr) return `<main class="s-page s-tool pr-tool nt-tool" data-lang="fr">
${head('nuits', 'fr', 'Compteur de nuits de location : limite des 120 jours (ou 90) pour une résidence principale', 'Vous louez votre résidence principale sur Airbnb, Booking ou en direct ? La loi limite la location à 120 jours par an, et votre commune peut descendre à 90 (Paris l’a fait). Chaque plateforme ne compte que ses propres réservations : notez vos séjours ici, tous canaux confondus, et voyez combien de nuits il vous reste. <strong>Gratuit, sans compte, vos séjours restent sur votre appareil.</strong>', ['Gratuit', 'Sans inscription', 'Gardé sur votre appareil', 'Sauvegarde et export'])}
<noscript><p class="pr-warn">Cet outil a besoin de JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. Votre limite</h2>
<div class="pr-grid">
${sel('nt', 'limit', 'Nombre maximum de jours par an dans votre commune', [['120', '120 jours (règle générale)', 1], ['90', '90 jours (commune qui a abaissé la limite, dont Paris)'], ['x', 'Autre limite']])}
${num('nt', 'custom', 'Autre limite', '100', 'jours', ' step="1" min="90" max="120"').replace('class="s-field"', 'class="s-field nt-custom" hidden')}
${sel('nt', 'year', 'Année affichée', [yr + 1, yr, yr - 1].map((y) => [y, y, y === yr]))}
</div>
</section>
<section class="pr-step">
<h2>2. Ajouter un séjour</h2>
<div class="pr-grid">
<div class="s-field"><label for="nt-a">Arrivée</label><input id="nt-a" type="date"></div>
<div class="s-field"><label for="nt-d">Départ</label><input id="nt-d" type="date"></div>
${sel('nt', 'p', 'Plateforme', plat.map((x, i) => [x, x, !i]))}
${num('nt', 'amt', 'Montant encaissé (facultatif)', '', '€', ' step="0.01" placeholder="0"')}
</div>
<button type="button" class="pr-primary" id="nt-add">Ajouter le séjour</button> <span id="nt-err" class="pr-warnline" role="alert"></span>
</section>
<section class="pr-step" aria-live="polite">
<h2>3. Où vous en êtes</h2>
<div id="nt-sum"></div>
<div id="nt-list"></div>
${acts('nt', [['csv', 'Exporter en tableur (CSV)'], ['print', 'Imprimer ou enregistrer en PDF'], ['save', 'Télécharger une sauvegarde'], ['load', 'Restaurer une sauvegarde'], ['clear', 'Tout effacer']])}
<input type="file" id="nt-file" accept="application/json,.json" hidden>
</section>
</div>
<h2 id="how">Comment le compteur compte</h2>
<ul>
<li>Un séjour compte ses nuits : arrivée le 1er, départ le 4, cela fait 3 nuits. Un séjour à cheval sur deux années est réparti entre les deux.</li>
<li>Tous les canaux s’additionnent : Airbnb bloque parfois les réservations quand ses propres nuits atteignent la limite, mais il ne voit ni Booking.com, ni Abritel, ni vos réservations directes.</li>
<li>Le compteur passe à l’orange à 80 % de la limite et au rouge quand vous la dépassez.</li>
</ul>
<h2>La règle en 2026</h2>
<ul>
<li>Une résidence principale peut être louée en meublé de tourisme au plus 120 jours par an. Depuis le 1er janvier 2025, la loi Le Meur permet à chaque commune d’abaisser cette limite jusqu’à 90 jours par délibération motivée ; Paris est passée à 90 jours.</li>
<li>La commune peut vous demander le nombre de jours de location de l’année. En cas de dépassement, l’amende civile peut aller jusqu’à 15 000 € par meublé.</li>
<li>Au-delà de la limite, ce n’est plus une résidence principale louée occasionnellement : il faut alors, dans les communes qui l’exigent, une autorisation de changement d’usage.</li>
</ul>
<h2>Limites</h2>
<p>Le compteur additionne ce que vous saisissez : il ne lit pas vos plateformes. Le code du tourisme parle de jours ; ce compteur compte les nuits louées, la méthode la plus courante. Si votre commune compte autrement, suivez sa règle. Vos séjours sont gardés dans ce navigateur, sur cet appareil : téléchargez une sauvegarde pour ne rien perdre. Information, pas un conseil juridique.</p>
${src([['https://www.ecologie.gouv.fr/politiques-publiques/location-touristique-meublee', 'Location touristique meublée, ministère de la Transition écologique (limite de 90 à 120 jours, amende jusqu’à 15 000 €)'], ['https://www.notaires.fr/fr/article/location-les-regles-applicables-aux-meubles-de-tourisme', 'Location : les règles applicables aux meublés de tourisme, notaires.fr'], ['https://www.vie-publique.fr/loi/292100-loi-airbnb-desequilibres-du-marche-locatif-2024', 'Loi du 19 novembre 2024 sur les meublés de tourisme (loi Le Meur), vie-publique.fr']])}
<p class="s-form-note">Outil gratuit, sans inscription. Rien n’est envoyé. Règles vérifiées le 4 décembre 2026.</p>
<script src="/assets/js/nights.js" defer></script>
</main>`;
  return `<main class="s-page s-tool pr-tool nt-tool" data-lang="en">
${head('nuits', 'en', 'Augusta rule tracker: count your rental days under the IRS 14-day rule', 'Rent your home 14 days or fewer in a year and that rent is generally tax-free (IRC Section 280A(g)); rent it a 15th day and all of it becomes reportable. Log every rental across Airbnb, Vrbo, direct bookings and your own business, plus your personal-use days: the tracker shows how many tax-free days you have left. <strong>Free, no account, your log stays on your device.</strong>', ['Free', 'No signup', 'Saved on your device', 'Backup and export'])}
<noscript><p class="pr-warn">This tool needs JavaScript.</p></noscript>
<div class="pr-app">
<section class="pr-step">
<h2>1. Tax year and personal use</h2>
<div class="pr-grid">
${sel('nt', 'year', 'Tax year shown', [yr + 1, yr, yr - 1].map((y) => [y, y, y === yr]))}
${num('nt', 'personal', 'Days you or your family used the home this year', '300', 'days', ' step="1"')}
</div>
<p class="s-form-note">The 14-day rule applies to a home you use as a residence: your personal use must exceed the greater of 14 days or 10% of the days it is rented at a fair price.</p>
</section>
<section class="pr-step">
<h2>2. Add a rental</h2>
<div class="pr-grid">
<div class="s-field"><label for="nt-a">Check-in</label><input id="nt-a" type="date"></div>
<div class="s-field"><label for="nt-d">Checkout</label><input id="nt-d" type="date"></div>
${sel('nt', 'p', 'Booked through', plat.map((x, i) => [x, x, !i]))}
${num('nt', 'amt', 'Rent received (optional)', '', '$', ' step="0.01" placeholder="0"')}
</div>
<button type="button" class="pr-primary" id="nt-add">Add the rental</button> <span id="nt-err" class="pr-warnline" role="alert"></span>
</section>
<section class="pr-step" aria-live="polite">
<h2>3. Where you stand</h2>
<div id="nt-sum"></div>
<div id="nt-list"></div>
${acts('nt', [['csv', 'Export spreadsheet (CSV)'], ['print', 'Print or save as PDF'], ['save', 'Download a backup'], ['load', 'Restore a backup'], ['clear', 'Erase everything']])}
<input type="file" id="nt-file" accept="application/json,.json" hidden>
</section>
</div>
<h2 id="how">How the 14-day rule works</h2>
<ul>
<li>If you use a dwelling as a residence during the year and rent it for fewer than 15 days, the rental income is not included in your gross income, and you deduct no rental expenses (IRC Section 280A(g); IRS Publication 527).</li>
<li>Day 15 changes everything: from 15 rental days, you report all the rent for the year, not just the extra days, and you split expenses between rental and personal use.</li>
<li>The rent must be a fair rental price for the area. When your own business rents your home for meetings (the “Augusta rule” strategy), keep an agenda, minutes and evidence of comparable rates for each day.</li>
<li>The tracker counts nights: check-in on the 1st and checkout on the 4th is 3 rental days. Stays that cross New Year are split between the two years.</li>
</ul>
<h2>Limits</h2>
<p>The tracker adds up what you enter; it does not read your booking platforms. State income tax rules and local occupancy taxes may still apply to short rentals, and platforms may still send you a 1099-K. How each day is counted can depend on your facts: confirm with a CPA or enrolled agent before relying on the exclusion. Information, not tax advice.</p>
${src([['https://www.irs.gov/publications/p527', 'Publication 527, Residential Rental Property, Internal Revenue Service'], ['https://www.irs.gov/taxtopics/tc415', 'Topic no. 415, Renting residential and vacation property, Internal Revenue Service'], ['https://www.law.cornell.edu/uscode/text/26/280A', '26 U.S. Code § 280A, Disallowance of certain expenses in connection with business use of home, rental of vacation homes, etc. (Cornell LII)']])}
<p class="s-form-note">Free tool, no signup. Nothing is uploaded. Rules checked December 4, 2026.</p>
<script src="/assets/js/nights.js" defer></script>
</main>`;
}

module.exports = { sejour, tva, nuits };
