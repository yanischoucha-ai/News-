// Pages de confiance (À propos, contact, mentions légales, financement) + outils gratuits + recherche.
const { BRAND, DOMAIN } = require('./site-config');
const ALTURA = 'https://alturacom-production.odoo.com';
const RM = 'https://www.residencemanager.online';
const MAYA = 'https://mayapilot.com';
const MAYA_EN = 'https://mayapilot.com/en'; // version anglaise (5 déc. 2026)

const PAGES = {
  about: { fr: '/fr/a-propos', en: '/en/about' },
  contact: { fr: '/fr/contact', en: '/en/contact' },
  legal: { fr: '/fr/mentions-legales', en: '/en/legal-notice' },
  money: { fr: '/fr/comment-nous-gagnons-de-l-argent', en: '/en/how-we-make-money' },
  search: { fr: '/fr/recherche', en: '/en/search' },
  echeances: { fr: '/fr/echeances-a-venir', en: '/en/upcoming-deadlines' },
};

const contactForm = (lang) => {
  const fr = lang === 'fr';
  return `<form class="s-form-stack" data-s-form="contact" data-ok="${fr ? 'Message bien reçu, merci.' : 'Message received, thank you.'}">
  <div class="s-field"><label for="k-name">${fr ? 'Nom' : 'Name'}</label><input id="k-name" name="name" required maxlength="120" autocomplete="name"></div>
  <div class="s-field"><label for="k-email">Email</label><input id="k-email" type="email" name="email" required maxlength="254" autocomplete="email"></div>
  <div class="s-field"><label for="k-msg">Message</label><textarea id="k-msg" name="message" required minlength="10" maxlength="4000" style="min-height:140px"></textarea></div>
  <input type="text" name="website" class="s-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button type="submit">${fr ? 'Envoyer' : 'Send'}</button>
  <p class="s-form-msg" role="status" aria-live="polite"></p>
</form>`;
};

const CONTENT = {
  about: {
    fr: { title: 'À propos', meta: `${BRAND} : un média indépendant pour les professionnels d’une petite activité. Qui l’édite, quels produits il publie, comment nous travaillons.`,
      html: () => `<h1>À propos de ${BRAND}</h1>
<p class="s-intro">${BRAND} est un média en ligne, en français pour la France et en anglais pour les États-Unis, destiné aux personnes qui font tourner une petite activité. Notre but : que vous repartiez avec un calcul, une source ou une méthode utilisables la semaine même, que vous achetiez quelque chose ou non.</p>
<h2>Trois sujets, rien d’autre</h2>
<ul>
<li><a href="/fr/categorie/hotes">Hôtes et location courte durée</a> : gestion, rentabilité nette, réglementation, fiscalité, investissement locatif.</li>
<li><a href="/fr/categorie/artisans">Artisans et petites entreprises de services</a> : appels manqués, devis, tarifs, visibilité, avis, statuts, trésorerie.</li>
<li><a href="/fr/categorie/saas">Marketing et croissance des éditeurs de SaaS</a> : contenu, community management, réseaux sociaux, algorithmes.</li>
</ul>
<h2>Qui édite ce site</h2>
<p>${BRAND} est édité par <a href="${ALTURA}" rel="noopener">AlturaCom</a>, qui publie aussi des produits :</p>
<ul>
<li><a href="${RM}" rel="noopener">Résidence Manager</a> : plateforme pour hôtes et conciergeries (portail voyageur par QR code, ménage, services à la demande).</li>
<li><a href="${ALTURA}" rel="noopener">AlturaCom</a> : agence de communication digitale pour artisans et petites entreprises de services (sites web, contenu, vidéo, acquisition et SEO).</li>
<li><a href="${MAYA}" rel="noopener">Maya Pilot</a> : community manager par IA pour les éditeurs de SaaS.</li>
</ul>
<p>Ces produits n’ont pas encore de clientèle : nous n’affichons donc ni clients, ni résultats chiffrés, ni témoignages. Quand un article cite l’un d’eux, il le dit dans la phrase (« un outil que nous éditons ») et ne le présente jamais comme un avis indépendant. Détails : <a href="${PAGES.money.fr}">comment nous gagnons de l’argent</a>.</p>
<h2>Comment nous travaillons</h2>
<p>Sources listées sur chaque article, calculs refaisables, dates de publication et de vérification visibles, et un recours assumé à l’IA pour la rédaction : voir la <a href="/fr/methode-editoriale">méthode éditoriale</a>.</p>
<h2>Nous écrire</h2>
<p>Une erreur, une question, une proposition : <a href="${PAGES.contact.fr}">page Contact</a>.</p>` },
    en: { title: 'About', meta: `${BRAND}: an independent publication for people running a small business. Who publishes it, which products the publisher makes, and how we work.`,
      html: () => `<h1>About ${BRAND}</h1>
<p class="s-intro">${BRAND} is an online publication, in French for France and in English for the United States, for people who run a small business. Our goal: you leave with a calculation, a source or a method you can use this week, whether or not you ever buy anything.</p>
<h2>Three subjects, nothing else</h2>
<ul>
<li><a href="/en/category/hotes">Hosts and short-term rentals</a>: operations, net profitability, regulation, taxes, rental investing.</li>
<li><a href="/en/category/artisans">Contractors and small service businesses</a>: missed calls, quotes, pricing, visibility, reviews, business structure, cash flow.</li>
<li><a href="/en/category/saas">SaaS marketing and growth</a>: content, community management, social media, algorithms.</li>
</ul>
<h2>Who publishes this site</h2>
<p>${BRAND} is published by <a href="${ALTURA}" rel="noopener">AlturaCom</a>, which also makes products:</p>
<ul>
<li><a href="${RM}" rel="noopener">Résidence Manager</a>: a platform for hosts and property managers (QR-code guest portal, cleaning, on-demand services).</li>
<li><a href="${ALTURA}" rel="noopener">AlturaCom</a>: a digital communications agency for tradespeople and small service businesses (websites, content, video, acquisition and SEO). Its website is currently in French.</li>
<li><a href="${MAYA_EN}" rel="noopener">Maya Pilot</a>: an AI community manager for SaaS companies in the US and France. It reads your SaaS website, proposes a social media content strategy and writes in the language of your site; the strategy analysis is free, with no account.</li>
</ul>
<p>These products do not have a customer base yet, so we show no clients, no figures from results and no testimonials. When an article mentions one, it says so in the sentence (“a tool we publish”) and never presents it as an independent review. Details: <a href="${PAGES.money.en}">how we make money</a>.</p>
<h2>How we work</h2>
<p>Sources listed on every article, calculations you can redo, visible publication and verification dates, and openly AI-assisted writing: see the <a href="/en/editorial-method">editorial method</a>.</p>
<h2>Write to us</h2>
<p>An error, a question, a proposal: <a href="${PAGES.contact.en}">Contact page</a>.</p>` },
  },
  money: {
    fr: { title: 'Comment nous gagnons de l’argent', meta: `${BRAND} ne vend ni publicité ni liens d’affiliation. Il est financé par son éditeur, qui publie aussi Résidence Manager, AlturaCom et Maya Pilot.`,
      html: () => `<h1>Comment nous gagnons de l’argent</h1>
<p class="s-intro">${BRAND} ne contient aucune publicité et aucun lien d’affiliation. Il est financé par son éditeur, AlturaCom, qui publie aussi Résidence Manager et Maya Pilot : si un lecteur découvre l’un de ces produits ici et choisit de l’acheter, l’éditeur en profite.</p>
<p>Pour cette raison, un produit n’apparaît dans un article que si le sujet le justifie, avec au plus un lien par article, signalé comme « un outil que nous éditons ». Le contenu reste utile sans lui. Si cela change (publicité, affiliation, sponsoring), nous l’écrirons ici avant de le faire.</p>
<p>Voir aussi : <a href="${PAGES.about.fr}">À propos</a> · <a href="/fr/methode-editoriale">Méthode éditoriale</a>.</p>` },
    en: { title: 'How we make money', meta: `${BRAND} carries no ads and no affiliate links. It is funded by its publisher, which also makes Résidence Manager, AlturaCom and Maya Pilot.`,
      html: () => `<h1>How we make money</h1>
<p class="s-intro">${BRAND} carries no advertising and no affiliate links. It is funded by its publisher, AlturaCom, which also makes Résidence Manager and Maya Pilot: if a reader finds one of these products here and chooses to buy it, the publisher benefits.</p>
<p>For that reason a product appears in an article only when the subject justifies it, with at most one link per article, flagged as “a tool we publish”. The content stays useful without it. If this changes (ads, affiliate links, sponsorship), we will write it here before we do it.</p>
<p>See also: <a href="${PAGES.about.en}">About</a> · <a href="/en/editorial-method">Editorial method</a>.</p>` },
  },
  contact: {
    fr: { title: 'Contact : écrire à la rédaction', meta: `Écrire à la rédaction de ${BRAND} : signaler une erreur, poser une question, proposer un sujet ou demander une autorisation.`,
      html: () => `<h1>Contact</h1>
<p class="s-intro">Une erreur à signaler, une question, un sujet à proposer, une autorisation de réutilisation à demander : écrivez-nous ci-dessous. Nous lisons tout et corrigeons les erreurs avec une date de correction.</p>
${contactForm('fr')}
<p>Pour proposer un texte complet : <a href="/fr/ecrire-pour-nous">écrire pour nous</a>.</p>` },
    en: { title: 'Contact', meta: `Write to the ${BRAND} team: report an error, ask a question, suggest a topic or request permission.`,
      html: () => `<h1>Contact</h1>
<p class="s-intro">An error to report, a question, a topic to suggest, a reuse permission to request: write to us below. We read everything and fix errors with a correction date.</p>
${contactForm('en')}
<p>To submit a full piece: <a href="/en/write-for-us">write for us</a>.</p>` },
  },
  legal: {
    fr: { title: 'Mentions légales', meta: `Mentions légales de ${BRAND} : éditeur, hébergeur, propriété intellectuelle, données personnelles et contact.`,
      html: () => `<h1>Mentions légales</h1>
<h2>Éditeur</h2>
<p>${BRAND} (margebrief.com) est édité par <a href="${ALTURA}" rel="noopener">AlturaCom</a>. Le directeur de la publication est le représentant légal de l’éditeur. Pour toute demande, utilisez la <a href="${PAGES.contact.fr}">page Contact</a>.</p>
<h2>Hébergeur</h2>
<p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
<h2>Propriété intellectuelle</h2>
<p>Les contenus sont protégés par le droit d’auteur. Conditions de citation et de réutilisation : <a href="${PAGES.reuse_fr || '/fr/reutilisation-contenu'}">page dédiée</a>. Les photographies sont libres de droits et créditées sous chaque image.</p>
<h2>Données personnelles</h2>
<p>Les adresses email recueillies (newsletter, contact) servent uniquement à envoyer la newsletter choisie ou à répondre à votre message ; elles ne sont pas revendues. Vous pouvez demander l’accès, la rectification ou la suppression de vos données via la <a href="${PAGES.contact.fr}">page Contact</a>. Les calculateurs fonctionnent dans votre navigateur : les valeurs saisies ne sont pas envoyées.</p>
<h2>Limite de responsabilité</h2>
<p>Les articles informent et ne remplacent pas un conseil juridique, fiscal, comptable ou financier. Vérifiez auprès d’un professionnel et de la source officielle citée avant toute décision.</p>` },
    en: { title: 'Legal notice', meta: `Legal notice for ${BRAND}: publisher, host, intellectual property, personal data and contact.`,
      html: () => `<h1>Legal notice</h1>
<h2>Publisher</h2>
<p>${BRAND} (margebrief.com) is published by <a href="${ALTURA}" rel="noopener">AlturaCom</a>. The publication director is the publisher’s legal representative. For any request, use the <a href="${PAGES.contact.en}">Contact page</a>.</p>
<h2>Hosting</h2>
<p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.</p>
<h2>Intellectual property</h2>
<p>Content is protected by copyright. Terms for quoting and reuse: <a href="/en/content-reuse">dedicated page</a>. Photographs are royalty-free and credited under each image.</p>
<h2>Personal data</h2>
<p>Email addresses collected (newsletter, contact) are used only to send the newsletter you chose or to answer your message; they are not sold. You can request access, correction or deletion through the <a href="${PAGES.contact.en}">Contact page</a>. The calculators run in your browser: the values you enter are not sent anywhere.</p>
<h2>Disclaimer</h2>
<p>Articles inform and do not replace legal, tax, accounting or financial advice. Check with a professional and with the official source cited before any decision.</p>` },
  },
  echeances: {
    fr: { title: 'Échéances à venir', seo: 'Échéances 2027 : dates pour artisans et loueurs', meta: `Les prochaines dates qui coûtent de l’argent aux hôtes et aux artisans en France : CFE, TVA, taxe de séjour, RGE. Qui est concerné, quoi faire, article détaillé.`,
      html: () => `<h1>Échéances à venir</h1>
<p class="s-intro">Les prochaines dates à ne pas manquer pour les hôtes en location courte durée et les artisans en France, classées par date. Chaque ligne renvoie à l’article qui détaille le calcul et cite la source officielle.</p>
<table><thead><tr><th>Date</th><th>Qui est concerné</th><th>Ce qu’il faut faire</th></tr></thead><tbody><tr><td><strong>31 déc. 2026</strong></td><td>Créateurs d’un meublé en 2026</td><td>Déclaration 1447-C-SD par voie postale pour la CFE de la première année. <a href="/fr/cfe-qui-paie-avant-15-decembre-2026">CFE : retard, exonération, première année</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Artisans et micro-entrepreneurs en franchise de TVA</td><td>La mention devient « TVA non applicable, article L. 233-3 du CIBS » ; l’ancienne (293 B du CGI) reste admise jusqu’au 30 juin 2028. Vérifiez aussi votre chiffre d’affaires 2026. <a href="/fr/tva-non-applicable-2027-mention-facture-293-b-cibs">Mention TVA 2027</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Hôtes nantais qui louent leur résidence principale</td><td>Le plafond passe de 120 à 90 jours par an dans la commune de Nantes, toutes plateformes confondues. <a href="/fr/loi-le-meur-2026-regles-hotes-airbnb-amortissement-lmnp">Règles des hôtes</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Artisans et indépendants qui facturent des professionnels</td><td>Pénalités de retard par défaut à 12,90 % pour le 1er semestre 2027 (taux BCE de 2,90 % au 23 décembre + 10 points) : vérifiez la mention sur vos factures. <a href="/fr/outils/facture-impayee-relance-penalites-retard">Suivre une facture impayée</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Artisans au régime simplifié de TVA</td><td>Fin du régime simplifié : déclarations CA3, plus d’acomptes semestriels en 2027 pour un exercice civil. <a href="/fr/fin-regime-simplifie-tva-1er-janvier-2027-artisan-ca3-acomptes">Fin du régime simplifié de TVA</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Artisans qui facturent des travaux aidés sous-traités</td><td>L’entreprise principale doit être RGE (décret du 12 août 2026). <a href="/fr/sous-traiter-travaux-aides-2027-entreprise-principale-rge-facturation">Sous-traiter des travaux aidés</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Hôtes en location courte durée</td><td>Barème 2027 de la taxe de séjour (celui de 2026 est reconduit ; votre commune peut décider plus haut). <a href="/fr/taxe-de-sejour-2027-bareme-surtaxe-regionale">Taxe de séjour 2027</a></td></tr><tr><td><strong>1er janv. 2027</strong></td><td>Loueurs en meublé non professionnels au réel</td><td>Plafond d’amortissement du budget 2027 : adopté le 18 décembre 2026, validé par le Conseil constitutionnel et promulgué (loi n° 2026-1330 du 30 décembre 2026, JO du 31 décembre). Chiffrez votre prévisionnel. <a href="/fr/lmnp-budget-2027-49-3-plafond-10000-euros-anciens-loueurs">LMNP et 49.3</a></td></tr><tr><td><strong>31 janv. 2027</strong></td><td>Artisans avec une ligne téléphonique cuivre</td><td>Arrêt annoncé de la ligne cuivre : gardez votre numéro fixe. <a href="/fr/fin-du-cuivre-31-janvier-2027-artisan-garder-numero-fixe">Fin du cuivre</a></td></tr></tbody></table>
<p>Dates reprises des articles liés, dont les sources officielles ont été relues par la rédaction entre le 4 et le 27 décembre 2026 ; page mise à jour le 27 décembre 2026. Une échéance passée est retirée. Information générale, pas un conseil fiscal : vérifiez sur impots.gouv.fr ou service-public.fr avant de payer ou de déclarer. Voir aussi les <a href="/en/upcoming-deadlines">échéances américaines</a> (en anglais).</p>` },
    en: { title: 'Upcoming deadlines', seo: '2027 Tax Deadlines for Contractors and Airbnb Hosts', meta: `The next US dates that cost hosts and contractors money: estimated tax, 1099-K, 1099-NEC. Who is affected, what to do, and the article with the math.`,
      html: () => `<h1>Upcoming deadlines</h1>
<p class="s-intro">The next dates that matter for short-term rental hosts and contractors in the United States, in date order. Each line links to the article that works through the numbers and cites the official source.</p>
<table><thead><tr><th>Date</th><th>Who is affected</th><th>What to do</th></tr></thead><tbody><tr><td><strong>Dec. 31, 2026</strong></td><td>Contractors and hosts who deduct business miles</td><td>Record your odometer. 2026 has two IRS rates: 72.5 cents through June 30, 76 cents from July 1. <a href="/en/2026-irs-mileage-rate-two-rates-july-1-contractor-log">Split your mileage log</a></td></tr><tr><td><strong>Jan. 1, 2027</strong></td><td>Short-term rental hosts in the city of Atlanta</td><td>The primary-residence-plus-one limit is deleted (Ordinance 26-O-1510). A city license is still required, and its number must appear on every ad. <a href="/en/us-short-term-rental-rules-4-checks-before-you-buy-2026">City rules to check</a></td></tr><tr><td><strong>Jan. 15, 2027</strong></td><td>Contractors, hosts and freelancers paid without withholding</td><td>Fourth 2026 estimated tax payment (Form 1040-ES). Safe harbor: the lower of 90% of this year’s tax or 100% of last year’s. <a href="/en/sole-proprietor-estimated-tax-jan-15-2027-cash-math">Estimated tax, Jan. 15</a></td></tr><tr><td><strong>Late Jan. 2027</strong></td><td>Hosts and anyone paid through a payment app</td><td>Form 1099-K for 2026 payments: more than $20,000 and more than 200 transactions. Confirm the mailing date on irs.gov. <a href="/en/form-1099-k-airbnb-vrbo-hosts-20000-200-transactions-2026">1099-K for hosts</a></td></tr><tr><td><strong>Feb. 1, 2027</strong></td><td>Contractors who paid subcontractors</td><td>Form 1099-NEC for 2026 payments of $2,000 or more. <a href="/en/1099-nec-2000-threshold-contractors-file-by-february-1-2027">1099-NEC deadline</a></td></tr></tbody></table>
<p>Dates are taken from the linked articles, whose official sources our team rechecked between December 5 and 27, 2026; this page was updated on December 27, 2026. Past deadlines are removed. General information, not tax advice: confirm on irs.gov or with a tax professional before you pay or file. French readers: <a href="/fr/echeances-a-venir">échéances françaises</a>.</p>` },
  },
  search: {
    fr: { title: 'Recherche', meta: `Rechercher dans les articles et outils de ${BRAND}.`,
      html: () => `<h1>Recherche</h1><search><div class="s-field"><label for="q">Rechercher un article ou un outil</label><input id="q" type="search" placeholder="Ex : appels manqués, DPE, CAC" autocomplete="off"></div></search><ul class="s-results" id="results" aria-live="polite"></ul><script src="/assets/js/search.js" defer></script>` },
    en: { title: 'Search', meta: `Search ${BRAND} articles and tools.`,
      html: () => `<h1>Search</h1><search><div class="s-field"><label for="q">Search articles and tools</label><input id="q" type="search" placeholder="Ex: missed calls, CAC, Airbnb tax" autocomplete="off"></div></search><ul class="s-results" id="results" aria-live="polite"></ul><script src="/assets/js/search.js" defer></script>` },
  },
};

// ── Outils gratuits (un par pilier) ──────────────────────────────────────────
const F = (id, label, val, step = 'any') => require('./tools-ui').numField('t', id, label, val, step);
const TOOLS = [
  { id: 'hotes', slug: { fr: 'calculateur-rentabilite-location-courte-duree', en: 'short-term-rental-profit-calculator' },
    fr: { title: 'Calculateur de rentabilité nette d’une location courte durée', desc: 'Du tarif à la nuit au revenu net par mois et au rendement : refaites le calcul avec vos propres chiffres, sans inscription.',
      intro: 'Entrez vos chiffres (les valeurs affichées sont des exemples à remplacer). Rien n’est envoyé : le calcul se fait dans votre navigateur.',
      fields: [['rate', 'Tarif moyen par nuit (€)', 90], ['occ', 'Taux d’occupation (%)', 62], ['stay', 'Durée moyenne d’un séjour (nuits)', 3], ['fee', 'Commission plateforme (% du revenu)', 15.5], ['clean', 'Coût du ménage par séjour (€)', 45], ['cleanfee', 'Frais de ménage facturés au voyageur par séjour (€)', 40], ['fixed', 'Charges fixes mensuelles : emprunt ou loyer, énergie, internet, assurance (€)', 750], ['price', 'Prix d’acquisition ou capital investi (€, 0 si non applicable)', 180000]],
      out: ['Revenu brut annuel', 'Net annuel avant impôt', 'Net mensuel avant impôt', 'Rendement net avant impôt'],
      how: ['Nuits louées = 365 × occupation. Séjours = nuits louées ÷ durée moyenne.', 'Revenu brut = nuits louées × tarif + séjours × frais de ménage facturés.', 'Net = revenu brut − commission − séjours × coût du ménage − 12 × charges fixes.', 'Rendement net = net annuel ÷ capital investi.'],
      limits: 'Ne calcule ni impôts ni cotisations (régime de loyers, amortissement, taxe de séjour, taxe foncière à ajouter dans les charges fixes). Les valeurs d’exemple ne sont pas des moyennes de marché.' },
    en: { title: 'Short-term rental net profit calculator', desc: 'From nightly rate to monthly net income and yield: redo the math with your own numbers, no signup.',
      intro: 'Enter your numbers (the values shown are examples to replace). Nothing is sent: the math runs in your browser.',
      fields: [['rate', 'Average nightly rate ($)', 150], ['occ', 'Occupancy (%)', 62], ['stay', 'Average stay (nights)', 3], ['fee', 'Platform fee (% of revenue)', 15.5], ['clean', 'Cleaning cost per stay ($)', 80], ['cleanfee', 'Cleaning fee charged to the guest per stay ($)', 75], ['fixed', 'Monthly fixed costs: mortgage or rent, utilities, internet, insurance, property tax ($)', 1500], ['price', 'Purchase price or capital invested ($, 0 if n/a)', 300000]],
      out: ['Annual gross revenue', 'Annual net before tax', 'Monthly net before tax', 'Net yield before tax'],
      how: ['Nights booked = 365 × occupancy. Stays = nights booked ÷ average stay.', 'Gross revenue = nights booked × rate + stays × cleaning fee charged.', 'Net = gross − platform fee − stays × cleaning cost − 12 × fixed costs.', 'Net yield = annual net ÷ capital invested.'],
      limits: 'Does not compute income tax or depreciation, and occupancy taxes and local lodging taxes must be added to your costs. The example values are not market averages.' } },
  { id: 'artisans', slug: { fr: 'calculateur-cout-appel-manque', en: 'missed-call-cost-calculator' },
    fr: { title: 'Calculateur du coût d’un appel manqué', desc: 'Combien vous coûtent les appels sans réponse : chantiers perdus, chiffre d’affaires et marge, avec vos propres taux.',
      intro: 'Entrez vos chiffres (valeurs d’exemple à remplacer par les vôtres). Le calcul se fait dans votre navigateur.',
      fields: [['calls', 'Appels de prospects par semaine', 25], ['miss', 'Part d’appels manqués (%)', 30], ['lost', 'Part des appelants manqués qui vont chez un concurrent (%)', 60], ['close', 'Part des appels qui deviennent un chantier (%)', 30], ['job', 'Valeur moyenne d’un chantier (€)', 1800], ['margin', 'Marge sur un chantier (%)', 30]],
      out: ['Chantiers perdus par mois', 'Chiffre d’affaires perdu par an', 'Marge perdue par an', 'Coût d’un appel manqué'],
      how: ['Appels manqués perdus = appels × part manquée × part qui part chez un concurrent.', 'Chantiers perdus = appels manqués perdus × taux de transformation.', 'CA perdu = chantiers perdus × valeur moyenne ; marge perdue = CA perdu × marge.', 'Coût d’un appel manqué = taux de transformation × valeur moyenne × part qui part × marge.'],
      limits: 'Chaque taux est une estimation que vous devez mesurer chez vous (carnet d’appels, devis signés). Un service de réponse ou un outil coûte lui aussi : comparez son prix mensuel à la marge perdue.' },
    en: { title: 'Missed call cost calculator', desc: 'What unanswered calls cost you: lost jobs, revenue and margin, using your own rates.',
      intro: 'Enter your numbers (example values to replace). The math runs in your browser.',
      fields: [['calls', 'Prospect calls per week', 25], ['miss', 'Share of calls missed (%)', 30], ['lost', 'Share of missed callers who go to a competitor (%)', 60], ['close', 'Share of calls that become a job (%)', 30], ['job', 'Average job value ($)', 2500], ['margin', 'Margin on a job (%)', 30]],
      out: ['Jobs lost per month', 'Revenue lost per year', 'Margin lost per year', 'Cost of one missed call'],
      how: ['Lost missed calls = calls × share missed × share who go elsewhere.', 'Jobs lost = lost missed calls × close rate.', 'Revenue lost = jobs lost × average job value; margin lost = revenue lost × margin.', 'Cost of one missed call = close rate × average job × share who go elsewhere × margin.'],
      limits: 'Each rate is an estimate you should measure yourself (call log, signed quotes). An answering service or tool has a cost too: compare its monthly price to the margin lost.' } },
  { id: 'tarif', cat: 'artisans', date: '2026-11-30', updated: '2026-12-16', slug: { fr: 'calculateur-tarif-horaire-artisan', en: 'contractor-hourly-rate-calculator' },
    articles: ['/fr/tarif-horaire-artisan-2026-calcul-avant-augmentation.html', '/fr/augmenter-prix-micro-entreprise-seuil-tva-2026.html', '/en/trade-pricing-2026-hourly-rate-that-holds-margin.html', '/en/1099-rate-vs-w2-salary-2027-math.html'],
    fr: { title: 'Calculateur de tarif horaire artisan', desc: 'Partez du revenu que vous voulez garder : chiffre d’affaires nécessaire, heures facturables et tarif horaire hors taxe minimum.',
      intro: 'Entrez vos chiffres. Les valeurs affichées correspondent à un exemple : artisan en micro-entreprise, prestations de services, à remplacer par les vôtres. Le calcul se fait dans votre navigateur.',
      fields: [['pay', 'Revenu annuel visé, avant impôt sur le revenu (€)', 30000], ['fixed', 'Frais professionnels par an : véhicule, assurances, outillage, local, logiciels (€)', 9000], ['levy', 'Prélèvements calculés sur le chiffre d’affaires (%) : micro artisan 21,2 + 0,3 ; mettez 0 hors micro', 21.5], ['paycharge', 'Cotisations calculées sur votre rémunération (%) : 0 en micro, sinon le taux donné par votre comptable', 0], ['reserve', 'Réserve pour impayés et imprévus (% du chiffre d’affaires, exemple)', 5], ['weeks', 'Semaines travaillées par an', 45], ['days', 'Jours travaillés par semaine', 5], ['hours', 'Heures réellement facturées par jour (hors devis, trajets, administratif)', 5]],
      out: ['Chiffre d’affaires annuel nécessaire (hors TVA)', 'Heures facturables par an', 'Tarif horaire minimum (hors TVA)', 'Tarif avec 1 heure facturée de moins par jour'],
      how: ['Chiffre d’affaires = (revenu visé × (1 + cotisations sur rémunération) + frais) ÷ (1 − prélèvements sur le chiffre d’affaires − réserve).', 'Heures facturables = semaines × jours × heures facturées par jour.', 'Tarif minimum = chiffre d’affaires ÷ heures facturables.', 'Exemple vérifié : (30 000 + 9 000) ÷ (1 − 0,215 − 0,05) = 53 061 € ; 45 × 5 × 5 = 1 125 heures ; soit 47,17 € de l’heure, et 58,96 € avec 4 heures facturées par jour.', 'En micro-entreprise, les cotisations sont de 21,2 % du chiffre d’affaires pour les prestations de services artisanales (Service-Public, 2026), plus 0,3 % de contribution à la formation pour un artisan (economie.gouv.fr).'],
      limits: 'Les fournitures refacturées ne sont pas incluses : elles comptent dans le chiffre d’affaires et supportent aussi les cotisations en micro. La taxe pour frais de chambre, l’impôt sur le revenu ou le versement libératoire et l’Acre ne sont pas calculés : ajoutez les taux qui vous concernent. La franchise de TVA s’arrête à 37 500 € de prestations de services, avec un seuil majoré de 41 250 € (Service-Public) ; le seuil de la micro-entreprise est une autre limite à vérifier. Ce tarif est un plancher, pas un prix de marché. Information, pas un conseil comptable.',
      warn: 'Votre chiffre d’affaires nécessaire dépasse 37 500 € : vérifiez votre situation au regard de la franchise de TVA, car la TVA s’ajouterait alors à ce tarif.',
      sources: [['https://entreprendre.service-public.gouv.fr/vosdroits/F36232', 'Cotisations sociales d’un micro-entrepreneur, Service-Public (vérifié le 1er janvier 2026)'], ['https://www.economie.gouv.fr/entreprises/gerer-sa-micro-entreprise/micro-entreprises-quel-est-le-montant-de-vos-cotisations-sociales', 'Micro-entreprises, montant des cotisations, economie.gouv.fr (6 mars 2026)'], ['https://entreprendre.service-public.gouv.fr/vosdroits/F21746', 'Franchise en base de TVA, Service-Public (vérifié le 1er janvier 2026)']] },
    en: { title: 'Contractor hourly rate calculator', desc: 'Start from the pay you want to keep: required revenue, billable hours, self-employment tax and your minimum hourly rate.',
      intro: 'Enter your numbers. The values shown are an example for a US sole proprietor and should be replaced with yours. The math runs in your browser.',
      fields: [['pay', 'Pay you want per year, after self-employment tax and before income tax ($)', 60000], ['fixed', 'Business overhead per year, including health insurance, truck, tools and software ($)', 18000], ['reserve', 'Reserve for bad debt and surprises (% of revenue, example)', 5], ['weeks', 'Weeks worked per year', 47], ['days', 'Days worked per week', 5], ['hours', 'Hours actually billed per day (excluding quotes, driving, admin)', 5]],
      out: ['Revenue needed per year', 'Billable hours per year', 'Minimum hourly rate', 'Rate with 1 fewer billed hour per day'],
      how: ['Self-employment tax is 12.4% Social Security plus 2.9% Medicare on 92.35% of net earnings (IRS Topic 554). The Social Security part stops at $184,500 for 2026 (SSA).', 'Net profit needed = target pay ÷ (1 − 0.9235 × 0.153) while 92.35% of profit stays under the wage base; above it, only the 2.9% Medicare part keeps growing.', 'Revenue = (net profit needed + overhead) ÷ (1 − reserve). Minimum rate = revenue ÷ (weeks × days × billed hours).', 'Checked example: $60,000 ÷ 0.8587 = $69,873 of profit; ($69,873 + $18,000) ÷ 0.95 = $92,498; over 1,175 hours that is $78.72, or $98.40 with 4 billed hours a day.'],
      limits: 'Federal and state income tax, the half self-employment tax deduction, the 0.9% Additional Medicare Tax (over $200,000 for single filers), other wage income that uses up the wage base, materials and markup are not computed. This is a floor, not a market price. The calculator uses the 2026 wage base ($184,500). For 2027 it rises to $192,300 (Social Security Administration notice, Federal Register, October 26, 2026), which only changes the result when net profit is near or above the cap. Information, not tax advice.',
      sources: [['https://www.irs.gov/taxtopics/tc554', 'Topic no. 554, Self-employment tax, Internal Revenue Service'], ['https://www.ssa.gov/oact/cola/cbb.html', 'Contribution and benefit base, Social Security Administration (2026: $184,500)'], ['https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes', 'Self-employment tax (Social Security and Medicare taxes), Internal Revenue Service'], ['https://www.federalregister.gov/documents/2026/10/26/2026-21796/cost-of-living-increase-and-other-determinations-for-2027', 'Cost-of-living increase and other determinations for 2027, Federal Register']] } },
  { id: 'photo', cat: 'artisans', cats: ['artisans', 'hotes'], date: '2026-11-30', custom: true, slug: { fr: 'rapport-photo-pdf', en: 'photo-report-pdf' },
    fr: { title: 'Rapport photo PDF (chantier, état des lieux)', desc: 'Photos de chantier ou d’état des lieux en PDF daté et légendé : annotation, signature, hors ligne. Gratuit, sans compte, les photos restent sur votre appareil.', go: 'Créer un rapport →' },
    en: { title: 'Photo report PDF maker (job site, rental inspection)', desc: 'Turn job site or rental inspection photos into a dated, captioned PDF: markup, signature, works offline. Free, no account, photos stay on your device.', go: 'Make a report →' } },
  { id: 'social', cat: 'saas', date: '2026-12-01', updated: '2026-12-01', fresh: true, slug: { fr: 'calculateur-rentabilite-reseaux-sociaux-saas', en: 'saas-social-media-roi-calculator' }, articles: ['/fr/community-manager-saas-fondateur-freelance-agence-ou-ia-cout-2026.html', '/en/saas-social-media-manager-founder-freelancer-agency-ai-cost-2026.html'],
    fr: { title: 'Calculateur de rentabilité des réseaux sociaux d’un SaaS', desc: 'Ce que coûtent vos posts par mois, combien de clients payants ils amènent, le coût par client et le délai de récupération, avec vos chiffres. Gratuit, sans compte.',
      intro: 'Entrez vos chiffres (valeurs d’exemple à remplacer par les vôtres). Le calcul se fait dans votre navigateur.',
      fields: [['posts', 'Posts publiés par mois', 12], ['hpost', 'Heures par post, visuel compris (heures)', 0.75], ['hour', 'Coût d’une heure : la vôtre ou celle d’un freelance (€)', 50], ['tools', 'Outils de programmation et de création par mois (€)', 20], ['visits', 'Visites sur votre site par post (exemple, à mesurer)', 40], ['signup', 'Visiteurs qui s’inscrivent à l’essai (%)', 3], ['paid', 'Essais qui deviennent payants (%)', 15], ['arpa', 'Revenu mensuel moyen par client (€)', 60], ['gm', 'Marge brute (%)', 80]],
      out: ['Coût des réseaux par mois', 'Clients payants par mois', 'Coût par client', 'Délai de récupération (mois)'],
      how: ['Coût mensuel = posts × heures par post × coût d’une heure + outils.', 'Clients payants = posts × visites par post × taux d’inscription × taux de passage au payant.', 'Coût par client = coût mensuel ÷ clients payants.', 'Délai de récupération = coût par client ÷ (revenu mensuel × marge brute).'],
      limits: 'Ne compte que les visites traçables vers votre site (lien suivi). Les réseaux ont aussi un effet de notoriété que ce calcul ne mesure pas, et les visites varient beaucoup d’un post à l’autre : prenez une moyenne sur au moins un mois.' },
    en: { title: 'SaaS social media ROI calculator', desc: 'What your posts cost a month, how many paying customers they bring, cost per customer and payback period, with your own numbers. Free, no account.',
      intro: 'Enter your numbers (example values to replace with yours). The math runs in your browser.',
      fields: [['posts', 'Posts published per month', 12], ['hpost', 'Hours per post, visuals included (hours)', 0.75], ['hour', 'Cost of an hour: yours or a freelancer’s ($)', 75], ['tools', 'Scheduling and design tools per month ($)', 25], ['visits', 'Website visits per post (example, measure yours)', 40], ['signup', 'Visitors who start a trial (%)', 3], ['paid', 'Trials that convert to paid (%)', 15], ['arpa', 'Average monthly revenue per customer ($)', 80], ['gm', 'Gross margin (%)', 80]],
      out: ['Social media cost per month', 'Paying customers per month', 'Cost per customer', 'Payback period (months)'],
      how: ['Monthly cost = posts × hours per post × hourly cost + tools.', 'Paying customers = posts × visits per post × trial rate × trial-to-paid rate.', 'Cost per customer = monthly cost ÷ paying customers.', 'Payback = cost per customer ÷ (monthly revenue × gross margin).'],
      limits: 'Counts only visits you can trace to your site (tracked link). Social media also builds awareness this does not measure, and visits swing a lot from post to post: use an average over at least a month.' } },
  { id: 'contenu', cat: 'saas', date: '2026-12-01', updated: '2026-12-04', fresh: true, slug: { fr: 'calculateur-roi-contenu-seo-saas', en: 'saas-content-roi-calculator' }, articles: ['/fr/calendrier-editorial-saas-notion-airtable-tableur-2026.html', '/en/saas-content-calendar-notion-vs-airtable-vs-sheets-2026.html'],
    fr: { title: 'Calculateur du retour sur investissement du contenu (SEO) d’un SaaS', desc: 'Articles publiés, coût, trafic, inscriptions et churn : le MRR apporté par votre contenu et le mois où il rembourse ce qu’il a coûté. Gratuit, sans compte.',
      intro: 'Entrez vos chiffres (valeurs d’exemple à remplacer par les vôtres). Le calcul se fait dans votre navigateur.',
      fields: [['arts', 'Articles publiés par mois', 4], ['cost', 'Coût d’un article : rédaction, relecture, visuels (€)', 300], ['visits', 'Visites par mois d’un article une fois installé (exemple)', 80], ['delay', 'Mois avant qu’un article attire ses visites (mois)', 3], ['signup', 'Visiteurs qui s’inscrivent à l’essai (%)', 2], ['paid', 'Essais qui deviennent payants (%)', 15], ['arpa', 'Revenu mensuel moyen par client (€)', 60], ['gm', 'Marge brute (%)', 80], ['churn', 'Churn mensuel (%)', 3], ['months', 'Période affichée (mois)', 12]],
      out: ['Coût du contenu sur la période', 'MRR apporté à la fin de la période', 'Clients actifs venus du contenu', 'Remboursement'],
      how: ['Chaque mois, les articles publiés depuis plus de « mois avant les visites » apportent chacun leurs visites mensuelles.', 'Nouveaux clients du mois = visites × taux d’inscription × taux de passage au payant ; les clients existants diminuent du churn chaque mois.', 'MRR = clients actifs × revenu mensuel moyen.', 'Remboursement = premier mois où la marge brute cumulée dépasse le coût cumulé des articles.'],
      limits: 'Modèle simple : un article passe d’un coup de zéro à son trafic, ne perd pas de visites ensuite, et tous les articles se valent. En réalité, quelques articles font l’essentiel du trafic : mesurez vos propres visites par article dans votre outil de statistiques avant de décider. Ne saisissez que les visites non-marque : depuis le 16 novembre 2026, l’API Search Console sépare les clics de marque des autres (données depuis le 21 février 2026), et compter les visiteurs qui tapaient déjà votre nom gonfle le résultat.' },
    en: { title: 'SaaS content marketing ROI calculator', desc: 'Articles published, cost, traffic, signups and churn: the MRR your content brings and the month it pays back what it cost. Free, no account.',
      intro: 'Enter your numbers (example values to replace with yours). The math runs in your browser.',
      fields: [['arts', 'Articles published per month', 4], ['cost', 'Cost of one article: writing, editing, visuals ($)', 400], ['visits', 'Monthly visits per article once it ranks (example)', 80], ['delay', 'Months before an article gets its traffic (months)', 3], ['signup', 'Visitors who start a trial (%)', 2], ['paid', 'Trials that convert to paid (%)', 15], ['arpa', 'Average monthly revenue per customer ($)', 80], ['gm', 'Gross margin (%)', 80], ['churn', 'Monthly churn (%)', 3], ['months', 'Period shown (months)', 12]],
      out: ['Content cost over the period', 'MRR from content at the end', 'Active customers from content', 'Payback'],
      how: ['Each month, articles published more than “months before traffic” ago each bring their monthly visits.', 'New customers in a month = visits × trial rate × trial-to-paid rate; existing customers shrink by churn every month.', 'MRR = active customers × average monthly revenue.', 'Payback = first month when cumulative gross profit exceeds the cumulative cost of the articles.'],
      limits: 'A simple model: an article jumps from zero to its traffic, keeps it, and all articles are equal. In reality a few articles bring most of the traffic: measure your own visits per article in your analytics before deciding. Enter non-branded visits only: since November 16, 2026, the Search Console API separates branded from non-branded clicks (data from February 21, 2026), and counting people who already typed your name inflates the result.' } },
  { id: 'saas', slug: { fr: 'calculateur-cac-delai-recuperation', en: 'cac-payback-calculator' },
    fr: { title: 'Calculateur de CAC et de délai de récupération', desc: 'Coût d’acquisition client, délai de récupération et LTV/CAC d’un SaaS, calculés avec vos chiffres.',
      intro: 'Entrez vos chiffres (valeurs d’exemple à remplacer). Le calcul se fait dans votre navigateur.',
      fields: [['spend', 'Dépenses marketing et vente par mois (€)', 6000], ['new', 'Nouveaux clients payants par mois', 20], ['arpa', 'Revenu mensuel moyen par client (€)', 60], ['gm', 'Marge brute (%)', 80], ['churn', 'Churn mensuel (% de clients perdus par mois)', 3]],
      out: ['CAC', 'Délai de récupération (mois)', 'LTV', 'LTV / CAC'],
      how: ['CAC = dépenses ÷ nouveaux clients.', 'Délai de récupération = CAC ÷ (revenu mensuel × marge brute).', 'LTV = revenu mensuel × marge brute ÷ churn mensuel.', 'LTV/CAC = LTV ÷ CAC.'],
      limits: 'Suppose un churn constant et ignore l’expansion de revenu. Avec peu de clients, les chiffres bougent beaucoup d’un mois à l’autre : prenez une moyenne sur plusieurs mois.' },
    en: { title: 'CAC and payback period calculator', desc: 'Customer acquisition cost, payback period and LTV/CAC for a SaaS, computed from your own numbers.',
      intro: 'Enter your numbers (example values to replace). The math runs in your browser.',
      fields: [['spend', 'Sales and marketing spend per month ($)', 8000], ['new', 'New paying customers per month', 20], ['arpa', 'Average monthly revenue per customer ($)', 80], ['gm', 'Gross margin (%)', 80], ['churn', 'Monthly churn (% of customers lost per month)', 3]],
      out: ['CAC', 'Payback period (months)', 'LTV', 'LTV / CAC'],
      how: ['CAC = spend ÷ new customers.', 'Payback = CAC ÷ (monthly revenue × gross margin).', 'LTV = monthly revenue × gross margin ÷ monthly churn.', 'LTV/CAC = LTV ÷ CAC.'],
      limits: 'Assumes constant churn and ignores expansion revenue. With few customers the figures swing month to month: use an average over several months.' } },
];
TOOLS.unshift(TOOLS.splice(TOOLS.findIndex((t) => t.id === 'photo'), 1)[0]); // outil phare en premier
// Outils réservés à l'édition américaine (langs: ['en']) : pas de version française, pas de hreflang.
TOOLS.splice(1, 0,
  { id: 'co', cat: 'artisans', date: '2026-12-01', updated: '2026-12-01', custom: true, fresh: true, slug: { fr: 'avenant-travaux-supplementaires', en: 'change-order-form' }, articles: ['/fr/devis-repondre-vite-sans-y-passer-2h-par-jour.html', '/fr/tarif-horaire-artisan-2026-calcul-avant-augmentation.html', '/en/contractor-deposit-limits-by-state-2026.html', '/en/contractor-estimate-follow-up-zapier-vs-make-vs-by-hand-2026.html'],
    fr: { title: 'Avenant de travaux supplémentaires (signé sur le téléphone)', desc: 'Chiffrez les travaux en plus ou en moins en HT avec la bonne TVA, mettez à jour le montant du marché et le délai, ajoutez des photos et faites signer le client au doigt : PDF en quelques secondes. Gratuit, sans compte.', go: 'Créer un avenant →' },
    en: { title: 'Change order form maker (signed on your phone)', desc: 'Price the extra work, update the contract total and completion date, add photos and get the customer’s finger signature: PDF in seconds. Free, no account.', go: 'Make a change order →' } },
  { id: 'strhours', cat: 'hotes', langs: ['en'], date: '2026-12-01', updated: '2026-12-01', custom: true, fresh: true, slug: { en: 'str-material-participation-tracker' }, articles: ['/en/str-loophole-2026-bonus-depreciation-cost-segregation-math.html', '/en/airbnb-cleaning-app-turnover-software-cost-2026.html', '/en/heat-pump-short-term-rental-us-tax-credit-gone-depreciation-math-2026.html'],
    en: { title: 'Short-term rental hours log (material participation tracker)', desc: 'Log your hours and your cleaner’s, check the IRS 7-day average stay rule and the 500- and 100-hour tests, export a PDF for your CPA. Free, no account, works offline.', go: 'Start my log →' } },
  { id: 'lien', cat: 'artisans', translated: false, date: '2026-12-01', updated: '2026-12-01', custom: true, fresh: true, slug: { fr: 'facture-impayee-relance-penalites-retard', en: 'mechanics-lien-deadline-calculator' }, articles: ['/fr/relance-devis-automatique-artisan-make-zapier-main-2026.html', '/fr/micro-entreprise-ou-sasu-seuil-frais-calcul-2026.html', '/en/contractor-deposit-limits-by-state-2026.html', '/en/contractor-estimate-follow-up-zapier-vs-make-vs-by-hand-2026.html'],
    fr: { title: 'Facture impayée : pénalités de retard, relances et mise en demeure', desc: 'Pénalités de retard et indemnité de 40 € entre professionnels, intérêts au taux légal pour un particulier, étapes de relance, lettres et mise en demeure en PDF, suivi des impayés. Gratuit, sans compte.', go: 'Suivre une facture impayée →' },
    en: { title: 'Get paid: mechanics lien deadline calculator and payment letters', desc: 'Lien deadlines in 18 states (CA, TX, FL, NY, GA, NC, WA, CO, AZ, IL, PA, OH, VA, NJ, MI, TN, MA, SC) from the statutes, reminder and final notice letters in PDF, and a list of every unpaid job. Free, no account.', go: 'Track an unpaid job →' } },
  { id: 'fees', cat: 'hotes', date: '2026-12-01', updated: '2026-12-16', custom: true, fresh: true, slug: { fr: 'prix-airbnb-booking-frais-hote', en: 'airbnb-vrbo-fee-calculator' }, articles: ['/fr/logiciel-conciergerie-airbnb-prix-nombre-de-logements-2026.html', '/fr/conciergerie-airbnb-ou-seul-seuil-euros-par-heure-2026.html', '/en/airbnb-cleaning-app-turnover-software-cost-2026.html', '/en/airbnb-host-concierge-app-2026.html'],
    fr: { title: 'Calculateur de prix Airbnb, Booking et Abritel (frais hôte 15,5 %)', desc: 'Frais hôte uniques de 15,5 % d’Airbnb, commission de Booking.com et d’Abritel : le prix par nuit et les frais de ménage à afficher sur chaque plateforme pour garder le même versement. Gratuit, sans compte.', go: 'Recalculer mes prix →' },
    en: { title: 'Airbnb, Vrbo and Booking.com fee calculator (price to keep your payout)', desc: 'Airbnb’s 15.5% host-only fee and Vrbo’s 12% commission: the nightly price and cleaning fee to list on each channel, fees per year, and a season price grid. Free, no account.', go: 'Reprice my listing →' } },
  { id: 'livret', cat: 'hotes', date: '2026-12-01', updated: '2026-12-01', custom: true, fresh: true, slug: { fr: 'livret-accueil-airbnb-gratuit', en: 'airbnb-welcome-book-template' }, articles: ['/fr/check-in-autonome-airbnb-boite-a-cles-regle-20-novembre-2026.html', '/fr/logiciel-conciergerie-airbnb-prix-nombre-de-logements-2026.html', '/en/airbnb-self-check-in-rules-november-20-smart-lock-math-2026.html', '/en/airbnb-cleaning-app-turnover-software-cost-2026.html'],
    fr: { title: 'Livret d’accueil Airbnb gratuit (PDF et QR code Wi-Fi)', desc: 'Créez votre livret d’accueil de location saisonnière en PDF, en français ou en anglais, avec un QR code qui connecte au Wi-Fi et une affichette à imprimer. Gratuit, sans compte.', go: 'Créer mon livret →' },
    en: { title: 'Airbnb welcome book maker (PDF and Wi-Fi QR code)', desc: 'Make your vacation rental welcome book as a PDF, in English or French, with a QR code that joins the Wi-Fi and a printable Wi-Fi sign. Free, no account.', go: 'Make my welcome book →' } });
// Outils ajoutés le 4 décembre 2026 (recherches : barème 2026 de la taxe de séjour, TVA des travaux, loi Le Meur, IRC 280A(g)).
TOOLS.push(
  { id: 'sejour', cat: 'hotes', langs: ['fr'], date: '2026-12-04', updated: '2026-12-04', custom: true, fresh: true, slug: { fr: 'calcul-taxe-de-sejour' }, articles: ['/fr/taxe-de-sejour-2027-bareme-surtaxe-regionale.html', '/fr/loi-le-meur-2026-regles-hotes-airbnb-amortissement-lmnp.html'],
    fr: { title: 'Calculateur de taxe de séjour 2026-2027 (meublé non classé, classé, Airbnb)', desc: 'Calculez la taxe de séjour d’un séjour : barème 2026, 1 à 5 % pour un meublé non classé avec son plafond, taxes additionnelles, mineurs exonérés, Paris préréglé. Gratuit.', go: 'Calculer ma taxe de séjour →' } },
  { id: 'nuits', cat: 'hotes', translated: false, date: '2026-12-04', updated: '2026-12-04', custom: true, fresh: true, slug: { fr: 'compteur-nuits-120-jours-residence-principale', en: 'augusta-rule-14-day-rental-tracker' }, articles: ['/fr/loi-le-meur-2026-regles-hotes-airbnb-amortissement-lmnp.html', '/fr/taxe-de-sejour-2027-bareme-surtaxe-regionale.html'],
    fr: { title: 'Compteur de nuits : limite des 120 jours (ou 90) pour louer sa résidence principale', desc: 'Notez vos séjours Airbnb, Booking, Abritel et directs : le compteur additionne les nuits de l’année et vous prévient avant la limite de 120 ou 90 jours. Gratuit, gardé sur votre appareil.', go: 'Compter mes nuits →' },
    en: { title: 'Augusta rule tracker: IRS 14-day rental limit', desc: 'Log every rental of your home across Airbnb, Vrbo, direct and business use: see how many of the 14 tax-free days you have left and check personal use. Free, saved on your device.', go: 'Track my rental days →' } },
  { id: 'tva', cat: 'artisans', langs: ['fr'], date: '2026-12-04', updated: '2026-12-04', custom: true, fresh: true, slug: { fr: 'taux-tva-travaux-5-5-10-20' }, articles: [],
    fr: { title: 'Taux de TVA des travaux (5,5 %, 10 % ou 20 %) et calcul TTC', desc: 'Trois questions pour trouver le taux de TVA de vos travaux en 2026, le calcul HT, TVA et TTC, et la mention à faire certifier par le client sur le devis. Gratuit.', go: 'Trouver le bon taux →' } },
  { id: 'marge', cat: 'artisans', date: '2026-12-04', updated: '2026-12-04', fresh: true, slug: { fr: 'calcul-taux-de-marge-taux-de-marque', en: 'markup-vs-margin-calculator' }, articles: ['/fr/tarif-horaire-artisan-2026-calcul-avant-augmentation.html', '/fr/augmenter-prix-micro-entreprise-seuil-tva-2026.html', '/en/trade-pricing-2026-hourly-rate-that-holds-margin.html'],
    fr: { title: 'Calcul du taux de marge, du taux de marque et du coefficient', desc: 'Entrez un coût et un prix de vente HT : marge, taux de marge, taux de marque et coefficient, et le prix à demander pour garder la marge que vous visez.',
      intro: 'Entrez un coût et un prix de vente hors taxes (valeurs d’exemple à remplacer). Le calcul se fait dans votre navigateur.',
      fields: [['cost', 'Coût de revient ou d’achat hors taxes (€)', 100], ['price', 'Prix de vente hors taxes (€)', 130], ['target', 'Taux de marque que vous voulez garder (% du prix de vente)', 25]],
      out: ['Marge brute (HT)', 'Taux de marge (sur le coût)', 'Taux de marque (sur le prix de vente)', 'Coefficient multiplicateur'],
      how: ['Marge = prix de vente HT − coût HT.', 'Taux de marge = marge ÷ coût. Taux de marque = marge ÷ prix de vente HT.', 'Coefficient = prix de vente ÷ coût. Pour garder un taux de marque t, prix = coût ÷ (1 − t).', 'Exemple vérifié : coût 100 €, prix 130 € : marge 30 €, taux de marge 30 %, taux de marque 23,08 %, coefficient 1,30. Pour garder 25 % du prix : 100 ÷ 0,75 = 133,33 €.'],
      limits: 'Tout est hors taxes : la TVA s’ajoute ensuite au prix de vente. Le coût saisi doit être complet (fournitures, main-d’œuvre, déplacement, part des frais fixes) pour que la marge veuille dire quelque chose.' },
    en: { title: 'Markup vs margin calculator', desc: 'Enter a cost and a selling price: profit, markup, margin and multiplier, plus the price to charge to keep the margin you want. Free, no signup.',
      intro: 'Enter a cost and a selling price (example values to replace). The math runs in your browser.',
      fields: [['cost', 'Your cost ($)', 100], ['price', 'Selling price ($)', 130], ['target', 'Margin you want to keep (% of the selling price)', 25]],
      out: ['Gross profit', 'Markup (on cost)', 'Margin (on selling price)', 'Multiplier'],
      how: ['Profit = price − cost.', 'Markup = profit ÷ cost. Margin = profit ÷ price.', 'Multiplier = price ÷ cost. To keep a margin m, price = cost ÷ (1 − m).', 'Checked example: cost $100, price $130: profit $30, 30% markup, 23.08% margin, 1.30× multiplier. To keep a 25% margin: $100 ÷ 0.75 = $133.33.'],
      limits: 'Your cost must be complete (materials, labor, travel and a share of overhead) for the margin to mean anything. Sales tax, where it applies, comes on top of the selling price.' } });
TOOLS.push({ id: 'concierge', cat: 'hotes', date: '2026-12-05', updated: '2026-12-15', fresh: true, slug: { fr: 'commission-conciergerie-airbnb-calcul', en: 'airbnb-property-management-fee-calculator' }, articles: ['/fr/automatiser-conciergerie-airbnb.html', '/fr/logiciel-conciergerie-airbnb-prix-nombre-de-logements-2026.html', '/en/self-manage-airbnb-vs-property-manager-hours-break-even-2026.html', '/en/airbnb-host-concierge-app-2026.html'],
    fr: { title: 'Commission de conciergerie Airbnb : ce qu’il vous reste', desc: 'Entrez vos revenus, votre occupation et la commission de la conciergerie : ce qu’elle vous coûte par an, ce qu’il vous reste, l’occupation qu’elle doit atteindre et le prix de votre temps libéré.',
      intro: 'Remplacez les valeurs d’exemple par les vôtres et par celles annoncées par la conciergerie. Le calcul se fait dans votre navigateur, rien n’est envoyé.',
      fields: [['rev', 'Vos revenus par an en gérant seul, après frais de plateforme (€)', 18000], ['occd', 'Votre taux d’occupation en gérant seul (%)', 65], ['occc', 'Taux d’occupation annoncé par la conciergerie (%)', 78], ['adr', 'Prix moyen par nuit annoncé par la conciergerie, en % de votre prix actuel (100 = identique)', 100], ['rate', 'Commission de la conciergerie (%)', 20], ['pf', 'Si la commission porte sur le prix avant frais Airbnb ou Booking : ces frais (%, par ex. 15,5 ; sinon 0)', 0], ['mgrfixed', 'Autres frais annuels de conciergerie (installation répartie sur un an, abonnement, ménage à votre charge) (€)', 0], ['tools', 'Ce que vous coûte la gestion seule par an : logiciel, serrure, linge en plus (€)', 330], ['hours', 'Heures par semaine passées à gérer seul (messages, ménage à organiser, dépannages)', 3], ['hr', 'Valeur d’une heure de votre temps (€)', 25]],
      out: ['Commission versée par an', 'Il vous reste avec la conciergerie', 'Il vous reste en gérant seul (frais déduits)', 'Occupation pour que la conciergerie ne vous coûte rien'],
      how: ['Revenus avec la conciergerie = vos revenus × occupation promise ÷ votre occupation × rapport des prix moyens par nuit (100 % = prix identique).', 'Commission = taux × revenus avec la conciergerie, divisés par (1 − frais de plateforme) si elle porte sur le prix avant frais.', 'Avec conciergerie : revenus − commission − autres frais annuels. Seul : revenus − frais de gestion seul. L’occupation d’équilibre égalise ces deux montants.', 'Exemple à prix identique et sans autre frais de conciergerie : 18 000 € à 65 %, commission de 20 % et occupation de 78 % donnent 21 600 € de revenus, 4 320 € de commission, 17 280 € restants contre 17 670 € seul. Équilibre à 79,76 %.'],
      limits: 'Simulation avant impôts, charges de copropriété et prêt, supposés identiques dans les deux cas. Si le gestionnaire prend le ménage sur votre part, indiquez ce coût dans les frais annuels supplémentaires. L’installation est répartie sur la première année seulement. Comparez les prix moyens et les taux d’occupation de logements réellement comparables, avec les mêmes frais de plateforme. Un seuil d’occupation supérieur à 100 % est impossible à atteindre.' },
    en: { title: 'Airbnb property management fee calculator', desc: 'Compare the manager’s quote with self-management: include percentage fees, fixed charges, promised occupancy and nightly rate to see the break-even point and cost per hour freed.',
      intro: 'Replace the example values with yours and with what the property manager quotes. The math runs in your browser; nothing is uploaded.',
      fields: [['rev', 'Your yearly revenue self-managing, after platform fees ($)', 40000], ['occd', 'Your occupancy self-managing (%)', 60], ['occc', 'Occupancy the manager promises (%)', 70], ['adr', 'Manager’s average nightly rate as % of yours (100 = same rate)', 100], ['rate', 'Management fee (%)', 25], ['pf', 'If the fee is charged on the price before Airbnb or Vrbo fees: those fees (%, e.g. 15.5; otherwise 0)', 0], ['mgrfixed', 'Other yearly manager costs ($): setup spread over year one, subscriptions, cleaning paid by you', 0], ['tools', 'What self-managing costs you per year: software, smart lock, extra supplies ($)', 400], ['hours', 'Hours per week you spend self-managing (messages, cleaners, repairs)', 4], ['hr', 'What an hour of your time is worth ($)', 30]],
      out: ['Management fee per year', 'You keep with a manager', 'You keep self-managing (costs deducted)', 'Occupancy where the manager costs you nothing'],
      how: ['Revenue with a manager = your revenue × manager occupancy ÷ your occupancy × average-nightly-rate ratio (100% = same rate).', 'Fee = rate × revenue with the manager, divided by (1 − platform fee) if the fee is charged before platform fees.', 'With a manager: revenue − fee − other yearly manager costs. Self-managing: revenue − self-management costs. Break-even: the occupancy where both amounts are equal.', 'At the same nightly rate and no extra manager costs: $40,000 at 60%, a 25% manager reaching 70% yields $46,666.67 revenue, $11,666.67 fee, $35,000 kept vs $39,600 self-managing. Break-even is 79.2%.'],
      limits: 'Estimate before income tax, HOA dues and mortgage, assumed equal in both cases. If the manager takes cleaning from your share, include it in other yearly costs. Setup costs are spread across year one only. Compare average rates and occupancy for genuinely comparable homes with the same platform fee assumptions. Break-even occupancy above 100% is unreachable.', sources: [['https://www.airdna.co/blog/how-much-do-property-managers-charge', 'AirDNA, How Much Do Property Managers Charge for Airbnbs? (updated November 13, 2026)']] } });
const FT = require('./file-tools'); // compresser vidéo / image / PDF, fusionner, convertir, QR code (26 déc. 2026)
TOOLS.push(...FT.tools());
const toolsFor = (lang) => TOOLS.filter((t) => !t.langs || t.langs.includes(lang));
const langsOf = (t) => t.langs || ['fr', 'en'];
// Titre pour les moteurs, questions fréquentes (réponses calculées avec les valeurs d'exemple) par outil
const SEO = {
  hotes: {
    fr: { seo: 'Rentabilité location courte durée : calculateur gratuit', faq: [
      ['Comment calculer la rentabilité nette d’une location courte durée ?', 'Partez des recettes (nuits louées × tarif, plus les frais de ménage facturés), retirez la commission, le ménage et les charges : c’est le net d’exploitation. Retirez ensuite le prêt pour le cash-flow, puis l’impôt.'],
      ['Quelle différence entre rendement brut et rendement net ?', 'Le rendement brut compare les seules recettes au capital investi. Le rendement net retire d’abord la commission, le ménage et les charges. L’écart est souvent important : calculez les deux avec vos chiffres.'],
      ['Quel taux d’occupation faut-il pour être à l’équilibre ?', 'Il dépend de votre tarif, de vos charges et de votre prêt. Le calculateur affiche l’occupation pour laquelle le cash-flow avant impôt est nul.']] },
    en: { seo: 'Short-term rental profit calculator (free)', faq: [
      ['How do I calculate short-term rental net profit?', 'Start with revenue (nights booked × rate, plus cleaning fees charged), subtract the platform fee, cleaning and running costs to get operating income, then subtract mortgage payments and estimated tax.'],
      ['What is the difference between gross and net yield?', 'Gross yield compares revenue alone with the capital invested. Net yield first removes the platform fee, cleaning and costs. Calculate both with your own numbers.'],
      ['What occupancy rate do I need to break even?', 'It depends on your rate, costs and loan. The calculator shows the occupancy at which cash flow before tax reaches zero.']] },
  },
  artisans: {
    fr: { seo: 'Coût d’un appel manqué pour un artisan : calculateur', faq: [
      ['Combien coûte un appel manqué à un artisan ?', 'Multipliez le taux de transformation par la valeur d’un chantier, par la part des appelants qui vont ailleurs et par votre marge. Avec 30 %, 1 800 €, 60 % et 30 %, un appel manqué coûte environ 97 € de marge.'],
      ['Comment mesurer ma part d’appels manqués ?', 'Pendant deux à quatre semaines, relevez dans le journal d’appels de votre téléphone les appels entrants de prospects et ceux restés sans réponse, puis divisez les seconds par le total.'],
      ['Un service de réponse est-il rentable ?', 'Divisez son prix mensuel par la marge perdue par appel manqué : vous obtenez le nombre d’appels qu’il doit rattraper chaque mois pour se payer. Saisissez son prix dans le calculateur.']] },
    en: { seo: 'Missed call cost calculator for contractors (free)', faq: [
      ['What does a missed call cost a contractor?', 'Multiply close rate by average job value, by the share of callers who go elsewhere and by your margin. With 30%, $2,500, 60% and 30%, one missed call costs about $135 in margin.'],
      ['How do I measure my missed call rate?', 'For two to four weeks, count incoming prospect calls in your phone log and those left unanswered, then divide the second by the first.'],
      ['Does an answering service pay for itself?', 'Divide its monthly price by the margin lost per missed call: that is how many calls it must recover each month to break even. Enter the price in the calculator.']] },
  },
  tarif: {
    fr: { seo: 'Calcul du tarif horaire artisan : outil gratuit', faq: [
      ['Comment calculer son tarif horaire d’artisan ?', 'Additionnez le revenu visé et vos frais, divisez par (1 moins les prélèvements sur le chiffre d’affaires et la réserve), puis divisez par vos heures réellement facturées dans l’année.'],
      ['Combien d’heures facturables compter par an ?', 'Uniquement les heures payées par un client : devis, trajets et administratif sont à retirer. Avec 45 semaines, 5 jours et 5 heures facturées par jour, on obtient 1 125 heures.'],
      ['Le tarif affiché inclut-il la TVA ?', 'Non, il est hors TVA. Au-delà du seuil de franchise, la TVA s’ajoute à ce tarif.']] },
    en: { seo: 'Contractor Hourly Rate Calculator: Labor & Overhead (2026)', faq: [
      ['How do I calculate my contractor hourly rate?', 'Turn your target pay into the profit needed after self-employment tax, add overhead and a reserve, then divide by the hours you actually bill in a year.'],
      ['How many billable hours should I count?', 'Only hours a customer pays for; remove quoting, driving and admin. At 47 weeks, 5 days and 5 billed hours a day, that is 1,175 hours.'],
      ['Is self-employment tax included?', 'Yes: 12.4% Social Security up to the 2026 wage base and 2.9% Medicare, on 92.35% of net earnings. Income tax is not included.']] },
  },
  photo: {
    fr: { seo: 'Rapport photo PDF gratuit : chantier, état des lieux, avant/après', faq: [
      ['Comment faire un rapport photo de chantier en PDF ?', 'Ajoutez vos photos dans l’outil, choisissez l’étape (avant, pendant, après) et écrivez une légende courte pour chacune. Le PDF reprend vos coordonnées, l’adresse, la date de prise de vue de chaque photo et peut recevoir la signature du client.'],
      ['Mes photos sont-elles envoyées sur internet ?', 'Non. Le PDF est fabriqué par votre navigateur, sur votre téléphone ou votre ordinateur. Aucune photo n’est envoyée sur un serveur, et tout est effacé quand vous fermez la page.'],
      ['La date affichée sous les photos est-elle fiable ?', 'C’est la date de prise de vue enregistrée par l’appareil photo dans le fichier. Elle est juste si l’horloge du téléphone l’était. Quand une photo n’en contient pas, l’outil le signale par un astérisque et affiche la date du fichier.'],
      ['L’outil marche-t-il sans réseau sur un chantier ?', 'Oui. Une fois la page ouverte, tout fonctionne hors connexion.'],
      ['Peut-on reprendre un rapport plus tard ?', 'Oui. Le brouillon (photos, légendes, informations) est gardé sur votre appareil, dans le navigateur. Vous pouvez prendre les photos « avant » le premier jour et ajouter les « après » à la fin du chantier.'],
      ['Comment mettre plusieurs photos dans un seul PDF ?', 'Choisissez « Photos en PDF, sans en-tête », ajoutez vos photos JPG, PNG, WebP ou HEIC, réglez de 1 à 6 photos par page et cliquez sur « Créer le PDF ». Rien n’est envoyé sur internet.'],
      ['Comment ajouter la date et l’heure sur une photo ?', 'Cochez « Incruster la date et l’heure dans la photo » : l’outil écrit dans l’image la date de prise de vue enregistrée par le téléphone. Une photo sans date enregistrée porte un astérisque.'],
      ['Est-ce vraiment gratuit et sans limite ?', 'Oui : pas de compte, pas de filigrane imposé, pas de limite de rapports, jusqu’à 150 photos par rapport. Une petite mention « Créé avec Marge Brief » en bas de page peut être retirée d’un clic.']] },
    en: { seo: 'Free photo report PDF maker for contractors and hosts', faq: [
      ['How do I make a job site photo report in PDF?', 'Add your photos to the tool, pick the stage (before, during, after) and write a short caption for each. The PDF includes your details, the address, the date each photo was taken and an optional customer signature.'],
      ['Are my photos uploaded anywhere?', 'No. Your browser builds the PDF on your phone or computer. No photo is sent to a server, and everything is erased when you close the page.'],
      ['Is the date shown under each photo reliable?', 'It is the date the camera stored in the file, so it is accurate if the phone clock was. When a photo has none, the tool marks it with an asterisk and shows the file date instead.'],
      ['Does it work without signal on a job site?', 'Yes. Once the page is open, everything works offline.'],
      ['Can I finish a report later?', 'Yes. The draft (photos, captions, details) is kept on your device, in the browser. Shoot the “before” photos on day one and add the “after” photos when the job is done.'],
      ['How do I combine several photos into one PDF?', 'Choose “Photos to PDF, no header”, add your JPG, PNG, WebP or HEIC photos, pick 1 to 6 photos per page and click “Create the PDF”. Nothing is uploaded.'],
      ['How do I add the date and time to a photo?', 'Tick “Stamp the date and time onto the photo”: the tool writes the date the phone recorded into the image. A photo with no stored date gets an asterisk.'],
      ['Is it really free with no limits?', 'Yes: no account, no forced watermark, no limit on reports, up to 150 photos per report. A small “Made with Marge Brief” footer line can be removed with one click.']] },
  },
  lien: {
    fr: { seo: 'Facture impayée : calcul des pénalités de retard et lettres de relance', desc: 'Calcul gratuit des pénalités de retard (BCE + 10 points, 12,40 % au 2e semestre 2026) et de l’indemnité de 40 €, intérêts légaux pour un particulier, relances et mise en demeure en PDF.', faq: [
      ['Comment calculer les pénalités de retard d’une facture ?', 'Entre professionnels, sauf taux prévu dans vos conditions : montant dû × taux × jours de retard ÷ 365, avec le taux de la BCE majoré de 10 points, soit 12,40 % au 2e semestre 2026 et 12,90 % au 1er semestre 2027. Exemple : 3 600 € payés 30 jours en retard donnent 3 600 × 12,40 % × 30 ÷ 365 = 36,69 €, plus l’indemnité forfaitaire de 40 €.'],
      ['L’indemnité de 40 € est-elle due par un particulier ?', 'Non. L’indemnité forfaitaire de 40 € pour frais de recouvrement ne concerne que les factures entre professionnels. Avec un particulier, ce sont les intérêts au taux légal qui s’appliquent, en principe à partir de la mise en demeure.'],
      ['Quel est le taux de l’intérêt légal au 2e semestre 2026 ?', '6,84 % quand le créancier est un particulier qui n’agit pas pour des besoins professionnels, 2,75 % dans les autres cas, notamment pour un artisan ou une entreprise créancière (arrêté du 26 juin 2026).'],
      ['Quand envoyer une mise en demeure ?', 'Après une ou deux relances restées sans effet ; nous suggérons environ 30 jours après l’échéance. Envoyez-la en lettre recommandée avec accusé de réception, en indiquant clairement la somme, le délai et la suite prévue.'],
      ['Que faire si le client ne paie toujours pas ?', 'Jusqu’à 5 000 € intérêts compris, la procédure simplifiée de recouvrement des petites créances passe par un commissaire de justice. Sinon, une requête en injonction de payer : gratuite au tribunal judiciaire, 33,47 € de frais de greffe au tribunal de commerce entre commerçants.'],
      ['Mes factures sont-elles enregistrées en ligne ?', 'Non. Elles restent dans ce navigateur, sur cet appareil. Téléchargez une sauvegarde pour garder une copie ou changer d’appareil.']] },
    en: { seo: 'Mechanics lien deadline calculator (18 states, free)', desc: 'Free mechanics lien deadline calculator for contractors in 18 states, from California and Texas to New Jersey and Massachusetts, with reminder and final notice letters in PDF and an unpaid jobs list.', faq: [
      ['How long does a contractor have to file a mechanics lien in California?', 'A direct contractor must record the lien before the earlier of 90 days after completion of the work of improvement or 60 days after the owner records a notice of completion or cessation (Civil Code 8412), then sue within 90 days after recording (8460).'],
      ['What is the Texas lien deadline for residential work?', 'An original contractor files the lien affidavit no later than the 15th day of the third month after the month the work was completed, terminated or abandoned (Property Code 53.052), sends the owner a copy within 5 days, and sues by the first anniversary of the filing deadline.'],
      ['How long do I have to file a lien in Florida?', 'Record the claim of lien no later than 90 days after your final furnishing of labor or materials, and serve the owner before recording or within 15 days after (Florida Statutes 713.08). Deliver your final payment affidavit at least 5 days before suing.'],
      ['How long do I have to file a mechanics lien in Georgia?', 'Within 90 days after completion of the work, with the clerk of superior court; send the owner a copy within two business days after filing and commence the lien action within 365 days after filing (O.C.G.A. 44-14-361.1).'],
      ['What is the North Carolina claim of lien deadline?', 'No later than 120 days after your last furnishing of labor or materials at the site (G.S. 44A-12), and suit within 180 days after that last furnishing (G.S. 44A-13). 120 days is not four months.'],
      ['How long do I have to file a lien in Washington State?', 'Record the claim within 90 days after you stopped furnishing labor or materials, give the owner a copy within 14 days after recording (RCW 60.04.091) and file the foreclosure action within eight calendar months after recording (RCW 60.04.141).'],
      ['How long do I have to file a mechanics lien in Arizona?', 'Within 120 days after completion, or 60 days after a recorded notice of completion (A.R.S. 33-993), and only if you gave the preliminary twenty-day notice (33-992.01). Suit is due six months after recording (33-998).'],
      ['What is the Illinois mechanics lien deadline?', 'Record within four months after completion to bind buyers and lenders (770 ILCS 60/7); against the owner, up to two years. Suit is due within two years after completion (60/9).'],
      ['How long do I have to file a mechanics lien in Pennsylvania?', 'Six months after you completed your work, then serve the owner through the sheriff within one month and file the affidavit of service within 20 days (49 P.S. 1502). The action must start within two years after filing (1701).'],
      ['What is the Ohio mechanics lien deadline?', '60 days after your last labor or materials for a one- or two-family dwelling or residential condo unit, 75 days otherwise (R.C. 1311.06), with a copy served on the owner within 30 days after filing (1311.07).'],
      ['When must a memorandum of lien be filed in Virginia?', 'No later than 90 days after the last day of the month you last worked, and never later than 90 days after the building is completed (Va. Code 43-4). Suit is due by the later of six months after recording and 60 days after completion (43-17).'],
      ['How long do I have to file a construction lien in New Jersey?', '90 days after your last work, with a copy to the owner within 10 days (N.J.S.A. 2A:44A-6, -7). On residential work, record a Notice of Unpaid Balance within 60 days and go through arbitration first; the lien is then due within 120 days (2A:44A-21).'],
      ['What is the Michigan claim of lien deadline?', 'Exactly 90 days after your last furnishing (MCL 570.1111(1)), with a copy served within 15 days after recording (570.1111(5)) and foreclosure within one year (570.1117).'],
      ['How do mechanics liens work in Massachusetts?', 'Two filings: a notice of contract within 90 days after the last work (60 days after a notice of substantial completion), then a statement of account within 120 days (90 days after that notice), and suit within 90 days after the statement (M.G.L. c. 254 §§ 2, 8, 11).'],
      ['What is the South Carolina mechanics lien deadline?', 'Serve the owner and file the certificate of lien within 90 days after you stop furnishing (S.C. Code 29-5-90), then sue and file a notice of pending action within six months (29-5-120).'],
      ['Do I need a notice of intent to lien in Colorado?', 'Yes: serve it on the owner at least 10 days before filing the lien statement (C.R.S. 38-22-109(3)). The lien statement is due four months after your last labor or materials, and the action within six months after the last work or completion (38-22-110).'],
      ['How long do I have to file a mechanic’s lien in New York?', 'Eight months after completion, or four months for a single-family dwelling (Lien Law 10). Serve the owner within 5 days before or 30 days after filing and file proof of service within 35 days, or the lien ends (Lien Law 11).'],
      ['Should I send a letter before filing a lien?', 'Colorado requires a notice of intent served at least 10 days before filing (C.R.S. 38-22-109(3)). Arizona requires a preliminary twenty-day notice to the owner (A.R.S. 33-992.01), and New Jersey residential work starts with a Notice of Unpaid Balance and arbitration (N.J.S.A. 2A:44A-21). In the other states covered it is not required for a direct contractor, but most balances are paid after a clear written notice. The tool suggests a reminder when payment is due, a past-due notice two weeks later and a final notice about three weeks before the lien deadline.'],
      ['Is my data stored online?', 'No. Your jobs and letters stay in this browser; nothing is uploaded. Download a backup file to keep a copy or move to another device.']] },
  },
  fees: {
    fr: { seo: 'Prix Airbnb après les frais hôte de 15,5 % : calculateur gratuit', desc: 'Calculateur gratuit : le prix à afficher sur Airbnb (frais hôte 15,5 %), Booking.com et Abritel pour garder le même versement par nuit et pour le ménage, avec grille par saison.', faq: [
      ['De combien augmenter mon prix Airbnb avec les frais hôte de 15,5 % ?', 'Pour garder un versement V, affichez V ÷ 0,845, soit environ 18,3 % de plus que le versement voulu : 118,34 € pour garder 100 €. Si vous étiez aux frais partagés de 3 %, multipliez l’ancien prix par 0,97 ÷ 0,845 = 1,148, soit environ 14,8 % de plus.'],
      ['Pourquoi +15,5 % ne suffit pas à couvrir 15,5 % de frais ?', 'Parce que les frais sont pris sur le prix augmenté. 100 € + 15,5 % = 115,50 € ; Airbnb en garde 15,5 %, il vous reste 97,60 €. Pour garder 100 €, il faut afficher 118,34 €.'],
      ['Quelle est la commission de Booking.com en France ?', 'Booking.com indique que sa commission varie selon le pays, le type d’établissement et l’emplacement, sans publier de taux unique. Entrez le taux de votre extranet : les 15 % proposés ne sont qu’un exemple.'],
      ['Combien économise une réservation directe ?', 'Avec les valeurs par défaut, un séjour de 3 nuits à 90 € plus 50 € de ménage coûte environ 59 € de frais sur Airbnb contre environ 5 € de frais de carte Stripe (1,5 % + 0,25 €) en direct, avant le coût de votre site et de votre temps.'],
      ['La taxe de séjour entre-t-elle dans le calcul ?', 'Non. Elle est collectée pour la commune puis reversée : elle ne change ni vos recettes ni les frais des plateformes.'],
      ['Puis-je conserver plusieurs simulations de prix ?', 'Oui. Enregistrez jusqu’à 10 simulations sur cet appareil, retrouvez vos prix et vos saisons, puis exportez les tableaux en CSV. Un lien partagé ouvre une copie indépendante.']],
      promo: 'Vous louez sur Airbnb et Booking ? Résidence Manager, une plateforme éditée par la même société que ce média, <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=prix-airbnb-booking&amp;utm_content=centraliser-airbnb-booking">réunit Airbnb, Booking et le ménage au même endroit</a>, avec une checklist de ménage sur le téléphone de la personne de ménage à chaque départ. La formule Solo est gratuite pour un logement.' },
    en: { seo: 'Airbnb, Vrbo and Booking.com fee calculator (2026)', desc: 'Free calculator for Airbnb’s 15.5% host-only fee and Vrbo’s 12% commission: the nightly price and cleaning fee to list on each channel to keep the same payout.', faq: [
      ['How much should I raise my Airbnb price for the 15.5% host-only fee?', 'To keep a payout P, list P ÷ 0.845, about 18.3% above the payout you want. If you were on the 3% split fee, list 0.97 ÷ 0.845 = 1.148 times your old price, about 14.8% more.'],
      ['What does Vrbo charge hosts since October 29, 2026?', 'A 12% commission on the rental amount and host fees such as cleaning and pet fees, not on taxes, refundable deposits or Vrbo’s traveler service fee. Hosts for whom Vrbo collects payment no longer pay a separate processing fee.'],
      ['Is Airbnb’s fee charged on the cleaning fee?', 'Airbnb says its service fees are a percentage of the nightly price and any fees charged by the host, excluding taxes and the guest service fee. The calculator applies the fee to cleaning too.'],
      ['How much does a direct booking save?', 'With the default rates, a $540 stay costs about $99 in Airbnb fees and about $16.40 in Stripe card fees, so each stay moved to direct saves about $82.60 before your website and time.'],
      ['Are the fee rates up to date?', 'Airbnb and Vrbo rates were read on their own pages on December 1, 2026. Booking.com commission varies by property: enter yours.'],
      ['Can I save several pricing scenarios?', 'Yes. Save up to 10 scenarios on this device, reopen your prices and seasons, and download the tables as CSV. A shared link opens a separate copy.']] },
  },
  strhours: {
    en: { seo: 'STR material participation tracker: free hours log', desc: 'Free short-term rental hours log: checks the IRS 7-day average stay rule and the 500- and 100-hour material participation tests, exports a PDF for your CPA.', faq: [
      ['What is the 7-day rule for short-term rentals?', 'If the average guest stay is 7 days or less, the IRS does not treat the property as a rental activity under the passive loss rules. Average stay = total days rented ÷ number of rentals in the year. Whether losses are passive then depends on material participation (IRS Publication 925).'],
      ['How many hours do I need for material participation on an Airbnb?', 'Most hosts rely on one of two IRS tests: more than 500 hours in the year, or more than 100 hours and at least as much as any other individual, including your cleaner or co-host. Your spouse’s hours count as yours. Five other tests exist; ask your tax preparer.'],
      ['Do my cleaner’s hours count against me?', 'For the 100-hour test, yes: you must participate at least as much as any other individual, even one who owns nothing. A cleaner doing 52 turnovers of 2.5 hours logs 130 hours, so you would need more than that. The tracker estimates their hours from your turnovers.'],
      ['Do I need a log written as I go?', 'The IRS accepts any reasonable method, such as an appointment book, calendar or narrative summary, and does not require daily time reports (Publication 925). A log kept as you go, with a short description of each task, is still much easier to support than hours rebuilt at tax time.'],
      ['Do my spouse’s hours count?', 'Yes. Your participation includes your spouse’s, even if your spouse does not own the property and you file separate returns (Publication 925). Add your spouse with the role “Spouse” and their hours are added to yours.'],
      ['What work does not count?', 'Investor-type work, such as reviewing statements or analyzing the finances for your own use, does not count unless you are directly involved in day-to-day management. Work an owner would not usually do, done mainly to get around the passive loss limits, does not count either.'],
      ['Where is my log stored?', 'Only in this browser, on this device. Nothing is uploaded. Download a backup file to keep a copy or to open your log on another phone or computer, and export the PDF or spreadsheet for your tax preparer.'],
      ['Is this tax advice?', 'No. The tool organizes your records and reads them against the IRS tests; it does not compute depreciation or tax savings and does not decide your tax position. Show the PDF to a CPA or enrolled agent.']] },
  },
  livret: {
    fr: { seo: 'Livret d’accueil Airbnb gratuit : modèle PDF et QR code Wi-Fi', desc: 'Livret d’accueil gratuit pour location saisonnière : modèle à remplir, PDF en français ou en anglais, QR code Wi-Fi et affichette à imprimer. Sans compte, rien n’est envoyé.', faq: [
      ['Que mettre dans un livret d’accueil Airbnb ?', 'Dans l’ordre où le voyageur le cherche : arrivée et accès, Wi-Fi, mode d’emploi des équipements, règles de la maison, poubelles, consignes de départ, bonnes adresses et numéros d’urgence. L’outil propose un exemple pour chaque rubrique.'],
      ['Faut-il mettre le code de la porte dans le livret ?', 'Mieux vaut non : changez le code entre deux séjours et envoyez-le dans la messagerie Airbnb avant l’arrivée. Un livret imprimé reste dans le logement et peut être photographié.'],
      ['Comment créer un QR code Wi-Fi pour mes voyageurs ?', 'Saisissez le nom du réseau, le mot de passe et le type de sécurité : l’outil fabrique un QR code au format standard « WIFI: », que l’appareil photo d’un iPhone ou d’un Android récent lit pour se connecter en un geste. Il sort aussi une affichette à imprimer.'],
      ['Le livret peut-il être en anglais pour des voyageurs étrangers ?', 'Oui : choisissez la langue du livret, français ou anglais, indépendamment de la langue de la page. Les titres, les numéros d’urgence et la ponctuation suivent la langue choisie ; vos textes restent ceux que vous écrivez.'],
      ['Puis-je le copier dans le manuel de la maison d’Airbnb ?', 'Oui : « Copier le texte » met tout le livret en texte simple, à coller dans le manuel de la maison du guide d’arrivée, visible des voyageurs dont la réservation est confirmée.'],
      ['Mes informations sont-elles envoyées quelque part ?', 'Non. Les PDF et QR codes sont fabriqués dans votre navigateur. Vous pouvez conserver jusqu’à 12 livrets par appareil, les exporter en fichier JSON et les importer ailleurs. La sauvegarde contient les mots de passe Wi-Fi : conservez-la en lieu sûr.'],
      ['Puis-je modifier un livret pour plusieurs logements ?', 'Oui. Enregistrez chaque logement dans « Mes logements » : les modifications de son livret sont gardées dans votre navigateur. Exportez une sauvegarde pour les retrouver sur un autre appareil.']],
      promo: 'Vos livrets PDF restent modifiables sur cet appareil, mais un PDF déjà imprimé ne se met pas à jour chez le voyageur. Pour un guide toujours à jour, Résidence Manager, une plateforme éditée par la même société que ce média, propose un <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=livret-accueil-airbnb&amp;utm_content=livret-accueil-qr-code">livret d’accueil numérique ouvert par QR code</a> (code d’accès, Wi-Fi, guide du logement, météo) en 5 langues, sans application à télécharger. La formule Solo est gratuite pour un logement.' },
    en: { seo: 'Free Airbnb welcome book template: PDF and Wi-Fi QR code', desc: 'Free Airbnb welcome book maker: fill-in template, PDF in English or French, Wi-Fi QR code and a printable Wi-Fi sign. No account, nothing uploaded.', faq: [
      ['What should an Airbnb welcome book include?', 'In the order guests look for it: check-in and access, Wi-Fi, how appliances work, house rules, trash days, checkout instructions, local tips and emergency numbers. The tool offers an example for each section.'],
      ['Should I put the door code in the welcome book?', 'Better not: change the code between stays and send it in the Airbnb message thread before arrival. A printed book stays in the home and can be photographed.'],
      ['How do I make a Wi-Fi QR code for guests?', 'Enter the network name, password and security type: the tool builds a QR code in the standard “WIFI:” format that the camera on an iPhone or recent Android reads to join in one tap. It also makes a printable sign.'],
      ['Can the welcome book be in French for international guests?', 'Yes: pick the book’s language, English or French, separately from the page language. Headings, emergency numbers and punctuation follow the language you choose; your own text stays as you write it.'],
      ['Can I paste it into Airbnb’s house manual?', 'Yes: “Copy the text” turns the whole book into plain text to paste into the house manual in the arrival guide, which guests see once their booking is confirmed.'],
      ['Is my information uploaded?', 'No. PDFs and QR codes are built in your browser. You can save up to 12 books per device, export a JSON backup and import it elsewhere. The backup includes Wi-Fi passwords: store it safely.'],
      ['Can I update books for several properties?', 'Yes. Save each property in “My properties”: edits to its book are kept in your browser. Export a backup to move them to another device.']],
      promo: 'Your saved PDF books can be edited here, but a PDF already printed or sent to a guest does not update itself. For a guide that stays current, Résidence Manager, a platform from the company that publishes this site, offers <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=airbnb-welcome-book&amp;utm_content=digital-guidebook-qr-code">a digital guidebook opened by QR code</a> (door code, Wi-Fi, house guide, weather) in 5 languages, with no app to download. The Solo plan is free for one property.' },
  },
  co: {
    fr: { seo: 'Avenant de travaux supplémentaires : modèle gratuit signé en PDF', desc: 'Modèle d’avenant de travaux gratuit : lignes HT, TVA 10 %, 5,5 % ou 20 %, nouveau montant du marché et délai, photos, signature du client sur le téléphone. PDF, sans compte.', faq: [
      ['Faut-il un écrit pour des travaux supplémentaires ?', 'Dans un marché à forfait, l’article 1793 du Code civil ne permet de demander un supplément de prix que si les changements ont été autorisés par écrit et leur prix convenu avec le propriétaire. Faites signer l’avenant avant de commencer.'],
      ['Que mettre dans un avenant de travaux ?', 'Les mentions d’un devis : date, entreprise, client, lieu des travaux, nature exacte des travaux, quantités et prix unitaires, total HT et TTC avec le taux de TVA, et l’effet sur le délai. Le formulaire les réunit sur une page.'],
      ['Quel taux de TVA pour des travaux dans un logement ?', '10 % pour l’amélioration ou l’entretien d’un logement achevé depuis plus de 2 ans, 5,5 % pour la rénovation énergétique (logement achevé depuis au moins 2 ans), 20 % notamment pour les locaux non affectés à l’habitation et les extensions de plus de 10 %. Le client certifie les conditions sur le devis ou la facture.'],
      ['Le client peut-il signer sur mon téléphone ?', 'Oui : il signe au doigt à l’écran, précédé de « Bon pour accord », et le PDF enregistre la signature avec la date et l’heure. Pour un montant élevé ou contesté, faites relire votre procédure.'],
      ['Un avenant peut-il baisser le prix ?', 'Oui : saisissez les travaux retirés comme une moins-value (montant négatif). L’outil la déduit et affiche le nouveau montant du marché.'],
      ['Mes données sont-elles envoyées ?', 'Non. Le PDF est fabriqué dans votre navigateur ; photos et signatures ne quittent pas votre téléphone. Le brouillon et la liste des avenants par chantier restent sur cet appareil.']] },
    en: { seo: 'Free change order form for contractors (sign on phone)', desc: 'Free construction change order form: line items, markup, new contract sum and completion date, photos and customer signature on your phone. PDF in seconds, no signup.', faq: [
      ['What is a change order in construction?', 'A written amendment to the contract that records added, removed or different work, its price and its effect on the schedule, signed by the customer before the work is done. Once signed, it becomes part of the original contract.'],
      ['What should a change order include?', 'At least the scope of the change, the amount added or subtracted, and the effect on payments or the completion date. California makes these three items a condition for a home improvement change order to be enforceable against the homeowner (Business and Professions Code 7159.6).'],
      ['Should the customer sign before the work starts?', 'Yes. The point of a change order is to agree on scope, price and schedule before the extra work. Work done first and priced later is the most common source of unpaid change work. In California, the homeowner cannot require extra work without written authorization.'],
      ['Can the customer sign on my phone?', 'Yes: the customer draws a signature on the screen and the PDF records it with the date and time. Whether that is enough for your contract depends on its terms and your state’s rules; for large or disputed changes, ask a construction attorney.'],
      ['How do I price a change order?', 'List labor and materials as lines, add your overhead and profit percentage, then sales tax if it applies in your state. Example: $1,800 of lines plus 15% overhead and profit is a $2,070 change order.'],
      ['Can a change order lower the contract price?', 'Yes. Enter removed work as a credit line (a negative amount). The tool subtracts it and shows the lower new contract sum.'],
      ['Is anything uploaded?', 'No. The PDF is built in your browser; your photos and signatures never leave the phone or computer. The draft and the list of change orders per job stay on this device.']] },
  },
  social: {
    fr: { seo: 'Rentabilité des réseaux sociaux d’un SaaS : calculateur gratuit', desc: 'Calculez le coût de vos posts, les clients payants qu’ils amènent, le coût par client et le délai de récupération de vos réseaux sociaux, avec vos chiffres. Gratuit.', faq: [
      ['Comment mesurer la rentabilité des réseaux sociaux d’un SaaS ?', 'Comptez le coût mensuel (temps × coût horaire + outils), puis les clients payants venus des réseaux (visites suivies × taux d’inscription × passage au payant). Avec 470 € par mois et 2,2 clients, un client coûte 218 € et se rembourse en 4,5 mois pour 60 € par mois à 80 % de marge.'],
      ['Combien de visites par post faut-il pour que ce soit rentable ?', 'Dans l’exemple par défaut, environ 15 visites par post suffisent pour récupérer le coût d’un client en 12 mois. Le calculateur donne ce seuil pour vos propres chiffres.'],
      ['Comment savoir combien de visites apporte un post ?', 'Mettez un lien suivi (paramètres UTM) dans chaque post ou dans la bio, puis lisez les visites par source dans votre outil de statistiques sur au moins un mois.']],
      promo: 'Pour améliorer le résultat sans y passer plus d’heures, le levier est la pertinence des posts. Maya Pilot, un outil édité par la même société que ce média, propose <a href="https://mayapilot.com/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=rentabilite-reseaux-sociaux-saas&amp;utm_content=analyse-strategie-gratuite">une analyse gratuite de stratégie réseaux sociaux pour SaaS</a>, sans carte ni compte.' },
    en: { seo: 'SaaS social media ROI calculator (free)', desc: 'Calculate what your posts cost, the paying customers they bring, cost per customer and payback period for your SaaS social media, with your own numbers. Free.', faq: [
      ['How do I measure social media ROI for a SaaS?', 'Add up the monthly cost (time × hourly cost + tools), then the paying customers from social (tracked visits × trial rate × trial-to-paid rate). In the default example, $700 a month for 2.2 customers means about $324 per customer and a 5.1-month payback at $80 a month and 80% margin.'],
      ['How many visits per post does it take to break even?', 'The calculator gives the visits per post needed to recover a customer’s cost within 12 months, for your own numbers.'],
      ['How do I know how many visits a post brings?', 'Put a tracked link (UTM parameters) in each post or in your bio, then read visits by source in your analytics over at least a month.']],
      promo: 'To improve the result without more hours, the lever is post relevance. Maya Pilot, a tool made by the company that publishes this site, offers <a href="https://mayapilot.com/en?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=saas-social-media-roi&amp;utm_content=free-strategy-analysis">a free social media strategy analysis for SaaS</a>, with no card or account.' },
  },
  contenu: {
    fr: { seo: 'ROI du contenu SEO d’un SaaS : calculateur gratuit', desc: 'Calculez le MRR apporté par vos articles, le coût du contenu et le mois où il se rembourse, selon le trafic, les inscriptions et le churn de votre SaaS. Gratuit, sans compte.', faq: [
      ['Combien de temps avant que le contenu SEO d’un SaaS soit rentable ?', 'Dans l’exemple par défaut (4 articles à 300 € par mois, 80 visites par article après 3 mois, 2 % d’inscriptions, 15 % de passage au payant, 60 € par mois, 3 % de churn), la marge cumulée rattrape le coût au mois 17.'],
      ['Comment calculer le retour sur investissement d’un article ?', 'Visites mensuelles de l’article × taux d’inscription × taux de passage au payant donne les clients apportés chaque mois ; multipliez par le revenu et la marge, et comparez au coût de l’article sur la durée de vie des clients.'],
      ['Pourquoi tenir compte du churn ?', 'Parce que les clients apportés par le contenu partent aussi : avec 3 % de churn par mois, un client reste en moyenne 33 mois, et le MRR ne grandit que si les nouveaux clients compensent les départs.']] },
    en: { seo: 'SaaS Content Marketing ROI Calculator: MRR & Payback', desc: 'Calculate the MRR your articles bring, the content cost and the month it pays back, from traffic, signups and churn for your SaaS. Free, no account.', faq: [
      ['How long does SaaS content marketing take to pay off?', 'In the default example (4 articles a month at $400, 80 visits per article after 3 months, 2% trials, 15% trial-to-paid, $80 a month, 3% churn), cumulative gross profit catches up with the cost in month 17.'],
      ['How do I calculate the ROI of one article?', 'Monthly visits to the article × trial rate × trial-to-paid rate gives the customers it brings each month; multiply by revenue and margin and compare with the article’s cost over the customers’ lifetime.'],
      ['Why does churn matter?', 'Because customers from content leave too: at 3% monthly churn a customer stays about 33 months on average, and MRR only grows if new customers outpace the losses.']] },
  },
  saas: {
    fr: { seo: 'Calculateur CAC, payback et LTV d’un SaaS (gratuit)', faq: [
      ['Comment calculer le CAC d’un SaaS ?', 'Divisez les dépenses marketing et vente d’une période par le nombre de nouveaux clients payants de la même période. 6 000 € pour 20 clients donnent un CAC de 300 €.'],
      ['Comment calculer le délai de récupération du CAC ?', 'Divisez le CAC par la marge brute mensuelle d’un client (revenu mensuel × taux de marge). Pour 300 €, 60 € et 80 %, il faut 6,25 mois.'],
      ['Comment calculer la LTV ?', 'Revenu mensuel × marge brute ÷ churn mensuel. Avec 60 €, 80 % et 3 %, la LTV est de 1 600 €, en supposant un churn constant.']] },
    en: { seo: 'CAC payback period calculator for SaaS (free)', faq: [
      ['How do you calculate SaaS CAC?', 'Divide sales and marketing spend for a period by the new paying customers from the same period. $8,000 for 20 customers is a $400 CAC.'],
      ['How do you calculate CAC payback period?', 'Divide CAC by monthly gross profit per customer (monthly revenue × gross margin). With $400, $80 and 80%, payback is 6.25 months.'],
      ['How do you calculate LTV?', 'Monthly revenue × gross margin ÷ monthly churn. With $80, 80% and 3%, LTV is about $2,133, assuming constant churn.']] },
  },
};
Object.assign(SEO, {
  sejour: {
    fr: { seo: 'Taxe de séjour 2027 : calcul, tarifs Paris et suivi des réservations', desc: 'Calculez la taxe de séjour 2026–2027 : Paris préréglée, tarifs à saisir pour les autres communes, exonération des mineurs et taxes additionnelles. Suivez vos réservations par mois et exportez un CSV.', faq: [
      ['Comment calculer la taxe de séjour d’un meublé non classé ?', 'Divisez le prix hors taxes du logement par le nombre de nuits et par le nombre total de voyageurs, mineurs compris. Appliquez le taux de la commune (de 1 % à 5 %), plafonnez au tarif le plus élevé qu’elle a voté, ajoutez les taxes additionnelles, puis multipliez par les nuits et par les seuls voyageurs majeurs.'],
      ['Combien coûte la taxe de séjour à Paris en 2027 ?', 'La Ville de Paris annonce pour 2027 la même grille qu’en 2026, sous réserve de modification législative. Par adulte et par nuit, taxes additionnelles comprises : 15,93 € pour un palace, 11,70 € en 5 étoiles, 8,45 € en 4 étoiles, 5,53 € en 3 étoiles, 3,25 € en 2 étoiles, 2,60 € en 1 étoile et chambre d’hôtes. Un meublé non classé paie 5 % du coût de la nuitée par personne, plafonné à 4,90 € avant taxes additionnelles, soit 15,93 € au plus.'],
      ['Les enfants paient-ils la taxe de séjour ?', 'Non : les mineurs sont exonérés. Mais pour un meublé non classé, ils comptent dans le nombre de voyageurs qui sert à calculer le coût de la nuitée par personne.'],
      ['Airbnb collecte-t-il la taxe de séjour ?', 'Quand la plateforme encaisse le paiement pour le loueur, c’est en principe elle qui collecte la taxe de séjour au réel et la reverse à la commune. Vérifiez ce qu’elle prélève dans votre compte, et facturez vous-même la taxe pour les réservations directes.'],
      ['Comment suivre les taxes de séjour de plusieurs réservations ?', 'Ajoutez chaque séjour au suivi mensuel après le calcul, en distinguant les sommes collectées par vous de celles collectées par une plateforme. Vous pouvez exporter un CSV. Pour un séjour à cheval sur deux mois, ajoutez chaque partie séparément avec ses nuits et son prix. Vérifiez ensuite le montant à déclarer auprès de votre collectivité.'],
      ['Faire classer mon meublé fait-il baisser la taxe de séjour ?', 'Souvent, pour un logement cher : le pourcentage du non classé est remplacé par un tarif fixe par étoile. Dans l’exemple parisien de l’outil (450 € pour 3 nuits, 2 adultes et 1 enfant), le séjour passe de 48,78 € en non classé à 33,18 € en 3 étoiles.'],
      ['Quels sont les tarifs minimum et maximum de la taxe de séjour en 2026 et en 2027 ?', 'Le barème national est le même en 2026 et en 2027. Il va de 0,70 € à 4,90 € pour un palace, de 0,70 € à 3,60 € en 5 étoiles, de 0,70 € à 2,60 € en 4 étoiles, de 0,50 € à 1,70 € en 3 étoiles, de 0,30 € à 1,00 € en 2 étoiles et de 0,20 € à 0,80 € en 1 étoile et en chambre d’hôtes, par personne et par nuit, hors taxes additionnelles.']] },
  },
  tva: {
    fr: { seo: 'Taux de TVA travaux 2026 : 5,5 %, 10 % ou 20 % ? Outil gratuit', desc: 'Trouvez le taux de TVA de vos travaux en 3 questions (logement de plus de 2 ans, rénovation énergétique, chaudière, panneaux solaires), calculez le TTC et copiez la mention du devis.', faq: [
      ['Quand appliquer la TVA à 10 % sur des travaux ?', 'Pour des travaux d’amélioration, de transformation, d’aménagement ou d’entretien dans un logement achevé depuis plus de 2 ans, réalisés et facturés par une entreprise : peinture, salle de bain, cuisine posée, plomberie, électricité.'],
      ['Quels travaux bénéficient de la TVA à 5,5 % ?', 'Les travaux de rénovation énergétique listés par le code général des impôts dans un logement de plus de 2 ans (isolation, pompe à chaleur, chaudière bois, chauffe-eau solaire ou thermodynamique, VMC double flux…) et, depuis le 1er octobre 2025, les panneaux photovoltaïques de 9 kWc maximum qui respectent les critères de l’arrêté du 8 septembre 2025.'],
      ['Une chaudière gaz est-elle à 5,5 % ou 10 % ?', 'Ni l’un ni l’autre : depuis la loi de finances pour 2025, la fourniture ou la pose d’une chaudière susceptible d’utiliser des combustibles fossiles est exclue des taux réduits. Elle est facturée à 20 %.'],
      ['L’attestation de TVA à taux réduit est-elle encore obligatoire ?', 'Non. Depuis 2025, le client certifie directement sur le devis ou la facture que les conditions du taux réduit sont remplies. L’outil rédige une mention à faire dater et signer.'],
      ['Quelle TVA pour une extension de maison ?', '20 % : une extension ou une surélévation, comme des travaux qui rendent le bâtiment à l’état neuf, est assimilée à une construction neuve.'],
      ['Combien économise le client avec la TVA à 10 % ?', 'Sur 8 000 € HT, il paie 8 800 € TTC à 10 % contre 9 600 € à 20 %, soit 800 € de moins ; à 5,5 %, 8 440 €, soit 1 160 € de moins.']] },
  },
  nuits: {
    fr: { seo: 'Compteur 120 jours Airbnb résidence principale (ou 90 jours)', desc: 'Compteur gratuit des nuits louées de votre résidence principale sur Airbnb, Booking, Abritel et en direct : limite de 120 jours ou 90 jours (Paris, Nantes en 2027), alerte, export pour la mairie.', faq: [
      ['Combien de jours peut-on louer sa résidence principale sur Airbnb ?', '120 jours par an au maximum. Depuis le 1er janvier 2025, la loi Le Meur permet à chaque commune d’abaisser cette limite jusqu’à 90 jours. Paris l’a fait, et Nantes suit au 1er janvier 2027 (vote du conseil municipal du 4 décembre 2026).'],
      ['Que risque-t-on si on dépasse 120 jours ?', 'Une amende civile pouvant aller jusqu’à 15 000 € par meublé. Au-delà de la limite, le logement ne peut plus être loué comme résidence principale : il faut, dans les communes qui l’exigent, une autorisation de changement d’usage.'],
      ['Airbnb compte-t-il les nuits pour moi ?', 'Airbnb ne voit que ses propres réservations. Si vous louez aussi sur Booking.com, Abritel ou en direct, le total n’est suivi nulle part ailleurs : c’est ce que fait ce compteur.'],
      ['Ma commune peut-elle me demander le nombre de jours loués ?', 'Oui : la commune peut demander au loueur de lui transmettre le nombre de jours de location de l’année. L’export en tableur de l’outil vous donne la liste des séjours.'],
      ['Comment sont comptées les nuits d’un séjour ?', 'Arrivée le 1er et départ le 4 font 3 nuits. Un séjour à cheval sur le 31 décembre est réparti entre les deux années.'],
      ['Mes séjours sont-ils envoyés quelque part ?', 'Non. Ils restent dans ce navigateur, sur cet appareil. Téléchargez une sauvegarde pour les garder ou changer d’appareil.']] },
    en: { seo: 'Augusta rule tracker: 14-day rental limit (IRS 280A(g))', desc: 'Free Augusta rule tracker: log rental days across Airbnb, Vrbo, direct and business use, see tax-free days left under the IRS 14-day rule, check personal use, export a CSV.', faq: [
      ['What is the 14-day rule for renting your home?', 'If you use a home as a residence and rent it for fewer than 15 days in the year, the rent is not included in your income and you deduct no rental expenses (IRC Section 280A(g), IRS Publication 527). It is often called the Augusta rule or Masters exemption.'],
      ['What happens if I rent my home for 15 days?', 'The exclusion no longer applies: all the rent for the year becomes reportable, not just the 15th day, and expenses are split between rental and personal use.'],
      ['Does the Augusta rule apply to a vacation home?', 'It applies to a dwelling you use as a residence during the year: your personal use must exceed the greater of 14 days or 10% of the days it is rented at a fair price. A second home you use enough can qualify.'],
      ['Can my business rent my home under the Augusta rule?', 'Yes, at a fair rental price and for real business use, such as meetings. Keep an agenda, minutes and comparable rental rates for each day; the IRS and the Tax Court have rejected inflated rents.'],
      ['Do I still get a 1099-K from Airbnb?', 'You may, depending on the platform’s reporting thresholds. Receiving a form does not by itself change whether the income is excluded: keep your log and discuss the form with your tax preparer.'],
      ['Is my log uploaded?', 'No. It stays in this browser, on this device. Download a backup file to keep a copy or move to another device.']] },
  },
  marge: {
    fr: { seo: 'Calcul taux de marge et taux de marque (coefficient) : outil gratuit', desc: 'Calculez taux de marge, taux de marque et coefficient multiplicateur à partir d’un coût et d’un prix de vente HT, et le prix pour garder la marge visée. Gratuit, sans inscription.', faq: [
      ['Quelle différence entre taux de marge et taux de marque ?', 'Le taux de marge rapporte la marge au coût d’achat ou de revient ; le taux de marque la rapporte au prix de vente HT. Avec un coût de 100 € et un prix de 130 €, la marge de 30 € fait 30 % de taux de marge mais 23,08 % de taux de marque.'],
      ['Comment calculer un prix de vente avec un taux de marque ?', 'Prix de vente HT = coût ÷ (1 − taux de marque). Pour garder 25 % du prix sur un coût de 100 €, vendez 100 ÷ 0,75 = 133,33 € HT.'],
      ['Qu’est-ce que le coefficient multiplicateur ?', 'C’est le nombre par lequel multiplier le coût pour obtenir le prix de vente HT : coefficient = prix ÷ coût. Un coefficient de 1,30 donne 30 % de taux de marge et 23,08 % de taux de marque.'],
      ['Pourquoi ajouter 30 % au coût ne donne pas 30 % de marge ?', 'Parce que la marge se lit ensuite sur un prix plus grand : 30 € sur 130 € font 23,08 % du prix. Pour garder 30 % du prix, il faut un coefficient de 1,43, soit 42,86 % de majoration.']] },
    en: { seo: 'Markup vs margin calculator (free, with conversion table)', desc: 'Free markup vs margin calculator: profit, markup on cost, margin on price and multiplier, plus the price and markup needed to keep your target margin. No signup.', faq: [
      ['What is the difference between markup and margin?', 'Markup is profit divided by cost; margin is profit divided by the selling price. A $100 cost sold at $130 is a 30% markup but only a 23.08% margin.'],
      ['How do I price for a target margin?', 'Price = cost ÷ (1 − margin). To keep a 25% margin on a $100 cost, charge $100 ÷ 0.75 = $133.33.'],
      ['What markup gives a 50% margin?', 'A 100% markup: double the cost. A 20% margin needs a 25% markup, 30% needs about 42.86%, and 40% needs about 66.67%.'],
      ['Why does a 30% markup not give a 30% margin?', 'Because margin is measured on the bigger number, the price: $30 on $130 is 23.08%. That gap is how contractors underprice jobs when they confuse the two.']] },
  },
});
SEO.concierge = {
  fr: { seo: 'Commission conciergerie Airbnb : calcul de ce qu’il reste', desc: 'Calculez ce qu’une conciergerie Airbnb à 15, 20 ou 25 % vous coûte vraiment : commission par an, net restant, occupation d’équilibre et prix de votre temps.', faq: [
    ['Quelle est la commission moyenne d’une conciergerie Airbnb ?', 'Le plus souvent entre 15 % et 30 % des revenus locatifs, et environ 20 % plus les frais de ménage facturés aux voyageurs, selon Mon Meublé Saisonnier (page mise à jour le 17 août 2026). Le taux dépend des prestations incluses.'],
    ['La commission se calcule-t-elle sur le brut ou sur le net ?', 'Cela dépend du contrat : certaines conciergeries prennent leur pourcentage sur le prix payé par le voyageur, d’autres sur votre versement après les frais d’Airbnb ou de Booking. L’écart peut changer votre revenu réel de 3 à 5 % selon la même source. Indiquez les frais de plateforme dans le calculateur si la commission porte sur le prix avant frais.'],
    ['À partir de quelle occupation une conciergerie est-elle rentable ?', 'Il faut que ses revenus en plus compensent sa commission. Dans l’exemple (18 000 € à 65 % en gérant seul, 330 € de frais, conciergerie à 20 %), elle doit atteindre 79,76 % d’occupation pour vous laisser autant qu’en gérant seul.'],
    ['Comment savoir si la conciergerie vaut mon temps ?', 'Divisez ce qu’elle vous coûte en plus par les heures qu’elle vous libère. Dans l’exemple, 390 € pour 156 heures font 2,50 € de l’heure : si votre heure vaut davantage, la conciergerie est une bonne affaire pour votre temps.'],
    ['Le ménage est-il compris dans la commission ?', 'Rarement : il est le plus souvent facturé aux voyageurs en frais de ménage. Si la conciergerie le prend sur votre part, ajoutez-le à sa commission avant de comparer.']],
    promo: 'Vous hésitez à déléguer ? <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=commission-conciergerie">Résidence Manager</a>, une plateforme éditée par la même société que ce média, réunit Airbnb, Booking et le ménage au même endroit pour gérer seul avec moins d’heures : une tâche et une checklist de ménage à chaque départ, un portail voyageur par QR code. La formule Solo est gratuite pour un logement.' },
  en: { seo: 'Airbnb Property Management Fee Calculator: Net & Break-Even', desc: 'Compare an Airbnb manager quote with self-management: percentage and fixed fees, gross vs net fee basis, occupancy and nightly rate. Calculate your net income and break-even occupancy.', faq: [
    ['How much do Airbnb property managers charge?', 'AirDNA’s November 2026 guide describes a broad 15% to 40% range and 20% to 30% for many full-service Airbnb managers. Services and additional charges vary. Compare the actual contract, not just the headline rate.'],
    ['Is the management fee charged on gross or net revenue?', 'It depends on the contract. Some managers take their percentage on the booking total before platform fees, others on your payout; some include the cleaning fee in the base. Enter the platform fee in the calculator if the fee is charged before it.'],
    ['What occupancy does a property manager need to be worth it?', 'Enough extra revenue to cover the fee. In the example ($40,000 at 60% self-managing, $400 costs, 25% fee), the manager must reach 79.2% occupancy to leave you as much as self-managing.'],
    ['How do I know if a manager is worth my time?', 'Divide what the manager costs you on top by the hours it frees. In the example, $4,600 for 208 hours is $22.12 an hour: if your hour is worth more, management pays for your time.'],
    ['Are cleaning fees included in the management fee?', 'Check the contract: cleaning may be charged to guests, billed separately or taken from your payout. Enter any cost you bear in other yearly manager costs.'],
    ['What if the manager promises a higher nightly rate?', 'Enter the proposed average nightly rate as a percentage of your current rate (for example 110 for 10% more). The calculator applies it alongside the promised occupancy and recomputes your net and break-even point. Ask for comparable listings and a realistic annual estimate.']],
    promo: 'Thinking about handing it off? <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=property-management-fee-calculator">Résidence Manager</a>, a platform from the company that publishes this site, brings Airbnb, Booking.com and cleaning together so self-managing takes fewer hours: a cleaning task and checklist at each checkout and a guest portal by QR code. The Solo plan is free for one property.' },
};
TOOLS.find((t) => t.id === 'artisans').fr.fields.push(['service', 'Prix mensuel d’un service de réponse ou d’un outil que vous envisagez (€, 0 si aucun)', 0]);
TOOLS.find((t) => t.id === 'artisans').en.fields.push(['service', 'Monthly price of an answering service or tool you are considering ($, 0 if none)', 0]);

// Descriptions pour les moteurs (plus complètes que celles des cartes) et questions fréquentes supplémentaires.
const MORE = {
  photo: { fr: { desc: 'Créez gratuitement un rapport photo PDF de chantier ou un état des lieux avec photos : avant/après, annotation, date, signature, hors ligne, sans compte.' }, en: { desc: 'Free photo report PDF maker for job sites and rental inspections: before/after, markup, timestamps, signature, works offline, no account, nothing uploaded.' } },
  hotes: {
    fr: { desc: 'Calculez la rentabilité nette d’une location courte durée ou Airbnb : revenu net, cash-flow après prêt, micro-BIC ou réel, seuil d’occupation. Gratuit.', faq: [
      ['Micro-BIC ou régime réel : lequel choisir pour un meublé de tourisme ?', 'Cela dépend de vos recettes, de vos charges et de l’amortissement. Le calculateur estime l’impôt dans les deux régimes avec vos chiffres et indique le moins cher. Le micro-BIC n’est ouvert que sous un plafond de recettes qui dépend du classement du meublé.'],
      ['Où trouver le prix par nuit et l’occupation à saisir ?', 'Regardez les annonces comparables autour de chez vous sur Airbnb et Booking (même taille, même nombre de voyageurs) et notez leurs prix sur plusieurs dates. Des simulateurs comme celui d’AirDNA estiment aussi les revenus d’une adresse à partir des données du marché : reprenez leur prix moyen et leur occupation ici pour obtenir le net après charges, prêt et impôt, qu’ils ne calculent pas.'],
      ['Le calcul tient-il compte du prêt ?', 'Oui : la mensualité (capital et intérêts) est calculée à partir du montant emprunté, du taux et de la durée, puis retirée du net d’exploitation pour donner le cash-flow.']] },
    en: { desc: 'Free Airbnb and short-term rental profit calculator: monthly net income, cash flow after the mortgage, estimated tax and break-even occupancy. No signup.', faq: [
      ['Where do I get the nightly rate and occupancy to enter?', 'Check comparable listings near you on Airbnb and Vrbo (same size and guest count) and note their prices across several dates. Estimators such as AirDNA’s also project revenue for an address from market data: bring their average rate and occupancy here to get net income after costs, mortgage and tax, which they do not compute.'],
      ['Does the calculator include the mortgage?', 'Yes: the monthly payment is computed from the loan amount, rate and term, then subtracted from operating income to get cash flow.'],
      ['Does it estimate taxes?', 'Roughly: it applies your federal and state marginal rates to rental profit after depreciation of the building and furniture. Ask a CPA for your actual return.']] },
  },
  artisans: {
    fr: { desc: 'Combien vous coûtent les appels manqués ? Chantiers perdus, chiffre d’affaires et marge par an, et rentabilité d’un service de réponse. Calculateur gratuit.', faq: [
      ['Quelle part d’appels un artisan manque-t-il en moyenne ?', 'Nous n’avons pas trouvé de mesure publique fiable pour la France. Mesurez la vôtre pendant deux à quatre semaines avec le journal d’appels de votre téléphone : c’est le chiffre qui compte.'],
      ['Comment rater moins d’appels sans embaucher ?', 'Un message de répondeur clair avec un délai de rappel, un créneau de rappel chaque jour, puis, si les pertes restent importantes, un renvoi vers un service de réponse. Le calculateur indique combien ce service doit rattraper d’appels pour être rentable.']] },
    en: { desc: 'What do missed calls cost your contracting business? Lost jobs, revenue and margin per year, and the break-even of an answering service. Free calculator.', faq: [
      ['What share of calls do contractors miss?', 'Invoca’s 2026 home-services benchmark reports that a person answers 34% of calls to HVAC companies and 74% of calls to plumbers. Measure your own rate before relying on an average.'],
      ['How can I miss fewer calls without hiring?', 'A clear voicemail with a callback time, a daily callback block, then, if losses stay high, call forwarding to an answering service. The calculator shows how many calls that service must recover to pay for itself.']] },
  },
  tarif: {
    fr: { desc: 'Calculez votre tarif horaire minimum d’artisan : revenu voulu, frais, cotisations de micro-entreprise, heures vraiment facturables. Gratuit, sans inscription.', faq: [
      ['Faut-il compter les congés et les jours sans chantier ?', 'Oui : ne comptez que les semaines réellement travaillées et seulement les heures facturées au client. C’est ce qui fait le plus monter le tarif minimum.'],
      ['Le calcul marche-t-il hors micro-entreprise ?', 'Oui : mettez 0 en prélèvements sur le chiffre d’affaires et indiquez le taux de cotisations sur votre rémunération donné par votre comptable.']] },
    en: { desc: 'Contractor hourly rate calculator: start from the pay you want, add overhead and self-employment tax, divide by billable hours. Free, no signup, 2026 rates.', faq: [
      ['Should I count vacation and slow weeks?', 'Yes: count only the weeks you actually work and only the hours a customer pays for. That is what raises the minimum rate the most.'],
      ['Does it include income tax?', 'No. It covers self-employment tax only; federal and state income tax depend on your whole household and are not computed.']] },
  },
  saas: {
    fr: { desc: 'Calculez le CAC, le délai de récupération (payback), la LTV et le ratio LTV/CAC de votre SaaS avec vos propres chiffres. Calculateur gratuit, sans inscription.', faq: [
      ['Quel ratio LTV/CAC viser ?', 'Un repère souvent cité est 3 pour 1, mais ce n’est pas une règle : l’essentiel est de récupérer le CAC assez vite pour votre trésorerie. Suivez surtout l’évolution de votre ratio d’un trimestre à l’autre.'],
      ['Faut-il inclure les salaires dans le CAC ?', 'Oui pour un CAC complet : publicité, outils et part des salaires marketing et vente. Un CAC limité à la publicité paraît meilleur qu’il n’est.']] },
    en: { desc: 'Free SaaS calculator for CAC, payback period, LTV and LTV/CAC ratio from your own numbers. See how fast you recover acquisition cost. No signup.', faq: [
      ['What LTV/CAC ratio should I aim for?', 'A commonly cited benchmark is 3 to 1, but it is not a rule: what matters is recovering CAC fast enough for your cash. Track how your ratio moves quarter to quarter.'],
      ['Should salaries be included in CAC?', 'Yes for a fully loaded CAC: ad spend, tools and the share of marketing and sales salaries. An ads-only CAC looks better than it is.']] },
  },
};
Object.keys(MORE).forEach((id) => ['fr', 'en'].forEach((l) => { const m = MORE[id][l]; if (m.desc) SEO[id][l].desc = m.desc; if (m.faq) SEO[id][l].faq.push(...m.faq); }));
// Lien discret vers un produit du réseau, seulement quand il colle au sujet de l'outil (faits autorisés de docs/PRODUITS.md).
SEO.hotes.fr.promo = 'Vous louez déjà ? <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=calculateur-rentabilite">Résidence Manager</a>, une plateforme éditée par la même société que ce média, réunit Airbnb, Booking et le ménage au même endroit : une tâche et une checklist de ménage à chaque départ, un portail voyageur par QR code. La formule Solo est gratuite pour un logement.';
SEO.hotes.en.promo = 'Already hosting? <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=str-profit-calculator">Résidence Manager</a>, a platform from the company that publishes this site, brings Airbnb, Booking.com and cleaning together: a cleaning task and checklist at each checkout and a guest portal by QR code. The Solo plan is free for one property.';
SEO.saas.fr.promo = 'Pour faire baisser le CAC par le contenu : <a href="https://mayapilot.com/?utm_source=margebrief&amp;utm_medium=outil&amp;utm_campaign=calculateur-cac">Maya Pilot</a>, édité par la même société que ce média, lit le site de votre SaaS et propose une stratégie de contenu en environ 2 minutes, gratuitement, sans carte ni compte.';
// Autres noms sous lesquels les gens cherchent chaque outil (affichés sur la page et déclarés aux moteurs) et fonctions clés.
const NAMES = {
  social: {
    fr: ['rentabilité réseaux sociaux SaaS', 'ROI réseaux sociaux', 'calcul ROI Instagram', 'coût par client réseaux sociaux', 'combien rapportent mes posts', 'calculateur ROI community management', 'coût d’acquisition réseaux sociaux', 'budget réseaux sociaux startup'],
    en: ['social media ROI calculator', 'SaaS social media ROI', 'Instagram ROI calculator', 'social media cost per customer', 'is social media worth it for SaaS', 'social media budget calculator for startups', 'organic social CAC calculator', 'LinkedIn post ROI calculator'],
    feat: { fr: ['Coût mensuel des posts', 'Clients payants venus des réseaux', 'Coût par client et délai de récupération', 'Seuil de visites par post'], en: ['Monthly cost of posting', 'Paying customers from social', 'Cost per customer and payback', 'Visits-per-post threshold'] } },
  contenu: {
    fr: ['ROI contenu SEO', 'rentabilité d’un blog SaaS', 'calcul ROI content marketing', 'combien rapporte un article de blog', 'retour sur investissement SEO', 'MRR apporté par le contenu', 'budget contenu SaaS', 'délai de rentabilité du SEO'],
    en: ['content marketing ROI calculator', 'SEO ROI calculator', 'SaaS blog ROI', 'how much is a blog post worth', 'content ROI for SaaS', 'SEO payback period calculator', 'MRR from content', 'content marketing budget calculator'],
    feat: { fr: ['Coût cumulé du contenu', 'MRR et clients apportés', 'Churn pris en compte', 'Mois de remboursement', 'Tableau mois par mois'], en: ['Cumulative content cost', 'MRR and customers from content', 'Churn included', 'Payback month', 'Month-by-month table'] } },
  livret: {
    fr: ['livret d’accueil Airbnb', 'livret d’accueil location saisonnière', 'modèle de livret d’accueil gratuit', 'livret d’accueil gîte', 'livret d’accueil meublé de tourisme', 'livret d’accueil numérique', 'livret d’accueil QR code', 'guide du voyageur location saisonnière', 'welcome book Airbnb', 'manuel de la maison Airbnb', 'QR code Wi-Fi pour location', 'affichette Wi-Fi à imprimer', 'générateur de QR code Wi-Fi', 'carnet de bienvenue chambre d’hôtes', 'livret d’accueil conciergerie', 'livret d’accueil en anglais'],
    en: ['Airbnb welcome book', 'Airbnb welcome book template', 'vacation rental welcome book', 'house manual template', 'Airbnb house manual', 'guest guidebook', 'digital guidebook for Airbnb', 'welcome binder for short-term rentals', 'Airbnb guest book of instructions', 'house rules and check-in guide', 'Wi-Fi QR code generator', 'printable Wi-Fi sign', 'Wi-Fi password sign for guests', 'Vrbo welcome book', 'cabin rental welcome book', 'welcome book in French for guests'],
    feat: { fr: ['PDF prêt à imprimer, A4 ou Letter', 'QR code Wi-Fi (connexion en un scan)', 'Affichette Wi-Fi', 'Livret en français ou en anglais', 'Numéros d’urgence France ou États-Unis', 'Bonnes adresses', 'Texte à coller dans le manuel Airbnb', 'Jusqu’à 12 livrets par appareil', 'Export et import des livrets'], en: ['Print-ready PDF, Letter or A4', 'Wi-Fi QR code (join in one scan)', 'Wi-Fi sign', 'Book in English or French', 'US or France emergency numbers', 'Local tips', 'Text to paste into the Airbnb house manual', 'Up to 12 books per device', 'Export and import welcome books'] } },
  photo: {
    fr: ['rapport photo de chantier', 'compte rendu de chantier avec photos', 'rapport d’intervention avec photos', 'photos avant / après travaux en PDF', 'état des lieux photo', 'état des lieux avec photos (location, Airbnb, conciergerie)', 'constat photo de dégâts', 'reportage photo de chantier', 'dossier photo PDF', 'mettre plusieurs photos dans un PDF', 'convertir des photos JPG, PNG ou HEIC en PDF', 'photo horodatée (date et heure sur la photo)', 'annoter une photo (entourer, flécher)', 'application rapport de chantier gratuite'],
    en: ['job site photo report', 'construction photo report', 'contractor photo documentation', 'before and after photo report', 'service report with photos', 'rental property photo inspection', 'move-in / move-out photo checklist', 'Airbnb damage photo report', 'insurance claim photo report', 'combine photos into one PDF', 'JPG, PNG or HEIC to PDF', 'timestamp photos (date and time on photo)', 'mark up photos (circle, arrow)', 'free photo report app'],
    feat: { fr: ['Photos en PDF daté et légendé', 'Étapes avant / pendant / après ou entrée / sortie', 'Date, heure et GPS lus dans les photos', 'Horodatage incrusté', 'Annotation au doigt', 'Photos d’iPhone (HEIC)', 'Signature au doigt', 'Annexe d’empreintes SHA-256', 'Brouillon gardé sur l’appareil', 'Fonctionne hors ligne', 'Aucun envoi de photo sur un serveur'], en: ['Dated, captioned photo PDF', 'Before / during / after or check-in / check-out stages', 'Date, time and GPS read from photos', 'Stamped timestamp', 'Finger markup', 'iPhone photos (HEIC)', 'Finger signature', 'SHA-256 fingerprint appendix', 'Draft kept on the device', 'Works offline', 'No photo uploaded to a server'] } },
  hotes: {
    fr: ['simulateur de rentabilité Airbnb', 'calcul de rentabilité d’une location saisonnière', 'calculateur de cash-flow location courte durée', 'rendement locatif d’un meublé de tourisme', 'micro-BIC ou régime réel : comparaison', 'seuil de rentabilité en taux d’occupation', 'calculateur de rentabilité LMNP', 'simulateur de rendement Airbnb avec crédit', 'simulateur location courte durée', 'marge Airbnb : ce qu’il reste par nuit', 'rentabilité gestion locative Airbnb'],
    en: ['Airbnb profit calculator', 'short-term rental cash flow calculator', 'vacation rental ROI calculator', 'Airbnb break-even occupancy calculator', 'STR net yield calculator', 'vacation rental income calculator', 'Airbnb investment calculator', 'rental property cash flow calculator for Airbnb'],
    feat: { fr: ['Net mensuel et cash-flow avant et après impôt', 'Comparaison micro-BIC et réel', 'Seuil d’occupation', 'Scénarios « et si »'], en: ['Monthly net and cash flow before and after tax', 'Break-even occupancy', 'What-if scenarios'] } },
  artisans: {
    fr: ['coût d’un appel manqué', 'chiffre d’affaires perdu par les appels sans réponse', 'rentabilité d’une permanence téléphonique', 'rentabilité d’un secrétariat externalisé ou d’un standard IA', 'calculateur d’appels perdus', 'coût d’un client perdu au téléphone'],
    en: ['missed call revenue calculator', 'lost revenue from unanswered calls', 'answering service ROI calculator', 'AI receptionist break-even calculator', 'missed call cost calculator for plumbers and HVAC', 'virtual receptionist ROI calculator'],
    feat: { fr: ['Chantiers et marge perdus par an', 'Seuil de rentabilité d’un service de réponse'], en: ['Jobs and margin lost per year', 'Answering service break-even'] } },
  tarif: {
    fr: ['calcul du taux horaire artisan', 'combien facturer de l’heure', 'simulateur de prix de l’heure auto-entrepreneur', 'calculer son tarif horaire en micro-entreprise', 'tarif horaire minimum hors TVA', 'calculateur de prix de main-d’œuvre', 'calcul du coût horaire d’un artisan', 'taux horaire auto-entrepreneur', 'tarif horaire artisan auto-entrepreneur', 'grille tarifaire artisan', 'combien facturer une heure'],
    en: ['how much to charge per hour as a contractor', 'self-employed hourly rate calculator', 'handyman hourly rate calculator', 'contractor billing rate calculator', 'labor rate calculator', 'trade hourly rate calculator (plumber, electrician, painter)'],
    feat: { fr: ['Chiffre d’affaires nécessaire', 'Heures facturables', 'Cotisations micro-entreprise'], en: ['Revenue needed', 'Billable hours', 'Self-employment tax'] } },
  lien: {
    fr: ['calcul pénalités de retard facture', 'calculateur de pénalités de retard', 'calcul des intérêts de retard', 'indemnité forfaitaire 40 € calcul', 'lettre de relance facture impayée', 'modèle de mise en demeure de payer', 'relance client qui ne paie pas', 'suivi des factures impayées', 'recouvrement de créance artisan', 'taux des pénalités de retard 2026', 'intérêts au taux légal calcul', 'injonction de payer : quand la demander', 'pénalité de retard sur facture : exemple chiffré', 'frais de relance facture (indemnité de 40 €)'],
    en: ['mechanics lien deadline calculator', 'lien deadline calculator', 'contractor lien calculator', 'California mechanics lien deadline', 'Texas lien affidavit deadline', 'Florida claim of lien deadline', 'New York mechanics lien deadline', 'Georgia claim of lien deadline', 'North Carolina claim of lien deadline', 'Washington lien deadline', 'Colorado notice of intent to lien', 'Arizona mechanics lien deadline', 'Illinois mechanics lien 4 months', 'Pennsylvania mechanics lien 6 months', 'Ohio mechanics lien 60 or 75 days', 'Virginia memorandum of lien deadline', 'New Jersey construction lien 90 days', 'Michigan claim of lien 90 days', 'Tennessee notice of lien', 'Massachusetts notice of contract and statement of account', 'South Carolina mechanics lien 90 days', 'final notice before lien letter', 'past due invoice letter for contractors', 'notice of intent to lien template'],
    feat: { fr: ['Pénalités de retard et indemnité de 40 € entre professionnels', 'Intérêts au taux légal pour un particulier', 'Taux officiels 2026 par semestre', 'Étapes datées jusqu’à l’injonction de payer', 'Relances et mise en demeure en PDF', 'Liste des factures impayées', 'Sauvegarde et rien n’est envoyé'], en: ['Lien deadlines for California, Texas, Florida, New York, Georgia, North Carolina, Washington, Colorado, Arizona, Illinois, Pennsylvania, Ohio, Virginia, New Jersey, Michigan, Tennessee, Massachusetts and South Carolina', 'Owner service and suit deadlines', 'Notice of completion and single-family rules', 'Weekend and federal holiday roll-over for Texas', 'Reminder, past-due and final notice letters in PDF', 'Unpaid jobs list with next deadline', 'Backup file', 'Works offline', 'Nothing uploaded'] } },
  fees: {
    fr: ['calculateur frais Airbnb', 'calcul commission Airbnb 15,5 %', 'frais hôte Airbnb calcul', 'calculateur commission Booking', 'calcul prix location saisonnière après commission', 'prix Abritel après commission', 'simulateur frais plateformes location saisonnière', 'combien prend Airbnb sur une réservation', 'augmenter son prix Airbnb', 'frais partagés ou frais uniques Airbnb', 'économie réservation directe location saisonnière', 'grille tarifaire location saisonnière par saison'],
    en: ['Airbnb fee calculator', 'Airbnb host-only fee calculator', 'Airbnb 15.5% fee calculator', 'Vrbo fee calculator', 'Vrbo 12% commission calculator', 'Booking.com commission calculator', 'vacation rental pricing calculator', 'direct booking savings calculator', 'Airbnb price increase calculator', 'Airbnb host service fee percentage 2026', 'Airbnb host fees 2026'],
    feat: { fr: ['Prix à afficher sur Airbnb, Abritel, Booking.com et en direct', 'Frais de ménage par plateforme', 'Frais par séjour et par an', 'Passage des frais partagés aux frais uniques', 'Grille par saison', 'Jusqu’à 10 simulations gardées sur l’appareil', 'Tableau CSV et lien partageable'], en: ['Price to list on Airbnb, Vrbo, Booking.com and direct', 'Cleaning fee per channel', 'Fees per stay and per year', 'Split-fee to host-only repricing', 'Season price grid', 'Up to 10 saved scenarios on this device', 'CSV download and shareable link'] } },
  strhours: {
    en: ['material participation log', 'material participation tracker', 'STR loophole hours log', 'Airbnb hours log for taxes', 'short-term rental time log', 'rental property hours tracker', 'IRS 7-day rule average stay calculator', '100-hour test tracker', '500-hour test tracker', 'vacation rental material participation spreadsheet'],
    feat: { en: ['IRS 7-day average stay check', '14-day / 10% personal use check', 'Test 1 (500 hours) and Test 3 (100 hours and more than anyone) as you log', 'Spouse hours pooled', 'Cleaner and co-host hours, with an estimate from turnovers', 'Several properties', 'PDF log and CSV spreadsheet for your CPA', 'Backup file to move devices', 'Works offline', 'Nothing uploaded'] } },
  co: {
    fr: ['avenant de travaux', 'avenant travaux supplémentaires', 'modèle d’avenant de travaux gratuit', 'devis de travaux supplémentaires', 'avenant au devis', 'avenant marché de travaux', 'bon de travaux supplémentaires', 'ordre de service travaux supplémentaires', 'travaux supplémentaires non prévus au devis', 'moins-value travaux', 'avenant chantier signé', 'avenant PDF artisan'],
    en: ['change order form', 'change order template', 'construction change order', 'change order generator', 'contractor change order PDF', 'extra work order', 'additional work authorization form', 'change order app', 'scope change form', 'home improvement change order'],
    feat: { fr: ['Lignes HT et moins-values', 'TVA 20 %, 10 %, 5,5 % ou non applicable', 'Nouveau montant du marché et nouveau délai', 'Signatures au doigt du client et de l’entreprise', 'Photos des imprévus', 'Numérotation et suivi des avenants par chantier', 'PDF à télécharger ou partager', 'Hors connexion', 'Rien n’est envoyé'], en: ['Line items and credits', 'Overhead, profit and sales tax', 'New contract sum and completion date', 'Customer and contractor finger signatures', 'Photos of hidden conditions', 'Change order log and numbering per job', 'PDF to download or share', 'Works offline', 'Nothing uploaded'] } },
  saas: {
    fr: ['calcul du CAC', 'coût d’acquisition client', 'ratio LTV / CAC', 'délai de récupération du CAC (payback)', 'calculateur d’unit economics SaaS', 'calcul de la valeur vie client (LTV)'],
    en: ['customer acquisition cost calculator', 'LTV to CAC ratio calculator', 'CAC payback period calculator', 'SaaS unit economics calculator', 'customer lifetime value calculator for SaaS'],
    feat: { fr: ['CAC', 'Payback', 'LTV', 'LTV/CAC'], en: ['CAC', 'Payback', 'LTV', 'LTV/CAC'] } },
};
Object.assign(NAMES, {
  sejour: {
    fr: ['calcul taxe de séjour', 'calculateur taxe de séjour 2026', 'taxe de séjour meublé non classé', 'taxe de séjour Airbnb', 'taxe de séjour Paris 2026', 'taxe de séjour 2027', 'barème taxe de séjour 2027', 'surtaxe régionale taxe de séjour', 'montant taxe de séjour par nuit', 'taxe de séjour 5 % non classé', 'plafond taxe de séjour', 'taxe additionnelle départementale 10 %', 'taxe de séjour gîte', 'taxe de séjour chambre d’hôtes', 'taxe de séjour location saisonnière', 'taxe de séjour enfants mineurs', 'taxe de séjour Île-de-France Mobilités 200 %', 'combien facturer de taxe de séjour', 'barème taxe de séjour 2026'],
    feat: { fr: ['Barème national 2026', 'Pourcentage et plafond des meublés non classés', 'Taxes additionnelles 10 %, Île-de-France et 34 %', 'Mineurs exonérés', 'Paris préréglé', 'Comparaison classé / non classé', 'Lien partageable et impression'] } },
  tva: {
    fr: ['taux TVA travaux', 'TVA travaux 10 %', 'TVA 5,5 % rénovation énergétique', 'TVA travaux 2026', 'quel taux de TVA pour des travaux', 'TVA rénovation logement plus de 2 ans', 'TVA chaudière gaz 2026', 'TVA panneaux solaires 5,5 %', 'attestation TVA taux réduit supprimée', 'mention TVA réduite sur devis', 'TVA extension maison', 'TVA salle de bain', 'TVA travaux locataire', 'calcul HT TTC travaux', 'calculateur TVA artisan'],
    feat: { fr: ['Taux 5,5 %, 10 % ou 20 % en 3 questions', 'Règles 2026 (chaudières fossiles, photovoltaïque)', 'Calcul HT, TVA, TTC', 'Économie pour le client', 'Mention à faire certifier sur le devis', 'Copie et impression'] } },
  nuits: {
    fr: ['compteur 120 jours Airbnb', 'limite 120 nuits résidence principale', 'limite 90 jours Airbnb Paris', 'Airbnb Nantes 90 jours 2027', 'loi Le Meur 90 jours', 'nombre de jours location résidence principale', 'compter ses nuits Airbnb et Booking', 'combien de nuits louer sa résidence principale', 'dépassement 120 jours amende', 'suivi des nuitées location courte durée', 'déclaration nombre de jours loués mairie', 'calendrier location meublé de tourisme', 'compteur de nuitées multi-plateformes'],
    en: ['Augusta rule tracker', '14-day rule calculator', 'IRS 14 day rental rule', 'Section 280A(g) tracker', 'Masters exemption rental days', 'rent your home tax free 14 days', 'Airbnb 14 day rule tax', 'rental days counter', 'tax-free rental income tracker', 'Augusta rule log for business meetings', 'personal use days vs rental days', 'vacation home 14 day rule'],
    feat: { fr: ['Limite 120, 90 ou autre', 'Toutes plateformes additionnées', 'Alerte à 80 % et au dépassement', 'Séjours à cheval sur deux années', 'Export tableur et impression', 'Sauvegarde et restauration', 'Rien n’est envoyé'], en: ['14-day limit countdown', 'All channels and business use added up', 'Personal use residence check', 'Rent logged per year', 'Stays split across years', 'CSV export and print', 'Backup and restore', 'Nothing uploaded'] } },
  concierge: {
    fr: ['commission conciergerie Airbnb', 'pourcentage conciergerie Airbnb', 'tarif conciergerie Airbnb', 'calcul rentabilité conciergerie Airbnb', 'conciergerie ou gestion seul', 'frais de conciergerie location saisonnière', 'combien prend une conciergerie Airbnb', 'gestion locative Airbnb : commission', 'simulateur conciergerie Airbnb', 'co-hôte Airbnb pourcentage', 'commission moyenne conciergerie', 'calcul commission conciergerie'],
    en: ['Airbnb property management fee calculator', 'vacation rental management fee calculator', 'Airbnb co-host fee calculator', 'short-term rental management cost', 'property manager vs self-managing Airbnb', 'how much do Airbnb property managers charge', 'STR management fee percentage', 'Airbnb management company commission'],
    feat: { fr: ['Commission et frais fixes par an', 'Prix moyen par nuit et occupation', 'Net avec conciergerie et en gérant seul', 'Occupation d’équilibre', 'Prix de l’heure libérée', 'Tableau de 15 à 30 %', 'Scénarios et lien partageable'], en: ['Percentage fee and other yearly costs', 'Average nightly rate and occupancy', 'Net with a manager and self-managing', 'Break-even occupancy', 'Price per freed-up hour', '15% to 30% table', 'Saved scenarios and shareable link'] } },
  marge: {
    fr: ['calcul taux de marge', 'calcul taux de marque', 'différence taux de marge taux de marque', 'coefficient multiplicateur prix de vente', 'calculer un prix de vente à partir du coût', 'calcul marge brute', 'formule taux de marque', 'calculateur de marge artisan', 'calcul marge commerciale', 'passer du taux de marge au taux de marque'],
    en: ['markup vs margin calculator', 'margin calculator', 'markup calculator', 'markup to margin conversion', 'margin to markup chart', 'contractor markup calculator', 'gross profit margin calculator', 'selling price calculator from cost', 'price multiplier calculator', 'how much to mark up materials'],
    feat: { fr: ['Marge, taux de marge, taux de marque, coefficient', 'Prix pour garder la marge visée', 'Tableau des coefficients', 'Lien partageable'], en: ['Profit, markup, margin, multiplier', 'Price for a target margin', 'Markup-to-margin table', 'Shareable link'] } },
});
Object.assign(SEO, FT.faqs()); Object.assign(NAMES, FT.names());
// Formulations des lecteurs (scripts/tool-search.js) : questions fréquentes en plus et liens produits discrets.
const TS = require('./tool-search');
Object.keys(TS.FAQ).forEach((id) => Object.keys(TS.FAQ[id]).forEach((l) => SEO[id][l].faq.push(...TS.FAQ[id][l])));
Object.keys(TS.PROMO).forEach((id) => Object.keys(TS.PROMO[id]).forEach((l) => { if (!SEO[id][l].promo) SEO[id][l].promo = TS.PROMO[id][l]; }));
const QUERIES = TS.QUERIES;
Object.assign(QUERIES, FT.pick('q'));
Object.keys(TS.MORE).forEach((id) => Object.keys(TS.MORE[id]).forEach((l) => {
  if (!NAMES[id] || !NAMES[id][l]) return; const seen = new Set(NAMES[id][l].map(TS.norm));
  TS.MORE[id][l].names.forEach((x) => { if (!seen.has(TS.norm(x))) { seen.add(TS.norm(x)); NAMES[id][l].push(x); } });
}));
// SEO par pays : titres courts (affichés en entier par Google, ≤ 60 caractères avec « | Marge Brief »)
// et descriptions de moins de 160 caractères, avec les mots que chaque pays tape.
const TITLES = {
  "fr": {
    "photo": "Rapport photo PDF gratuit : chantier, état des lieux",
    "co": "Avenant travaux supplémentaires : PDF à signer",
    "lien": "Facture impayée : calcul pénalités et lettre PDF",
    "fees": "Frais Airbnb et Booking : simulateur de prix gratuit",
    "livret": "Livret d’accueil Airbnb gratuit : PDF et QR Wi-Fi",
    "hotes": "Rentabilité Airbnb : calculateur du revenu net",
    "artisans": "Appel manqué artisan : calcul de la marge perdue",
    "tarif": "Calculateur taux horaire artisan : charges et marge",
    "social": "ROI réseaux sociaux SaaS : calculateur gratuit",
    "contenu": "ROI SEO SaaS : rentabilité des articles de blog",
    "saas": "CAC et payback SaaS : calculateur LTV gratuit",
    "sejour": "Taxe de séjour 2026-2027 : simulateur Airbnb",
    "nuits": "Compteur nuits Airbnb : limite 120 ou 90 jours",
    "tva": "TVA travaux 5,5 %, 10 % ou 20 % : simulateur",
    "marge": "Taux de marge et taux de marque : calculateur",
    "concierge": "Commission conciergerie Airbnb : calcul rentable"
  },
  "en": {
    "photo": "Free Photo Report PDF for Contractors & Rentals",
    "co": "Free Change Order Form PDF with Customer Signature",
    "strhours": "STR Material Participation Tracker: Hours Log",
    "lien": "Mechanics Lien Deadline Calculator for 18 States",
    "fees": "Airbnb & Vrbo Fee Calculator: Host Payout",
    "livret": "Free Airbnb Welcome Book Template with Wi-Fi QR",
    "hotes": "Short-Term Rental Profit Calculator: Net Income",
    "artisans": "Missed Call Cost Calculator for Contractors",
    "tarif": "Contractor Hourly Rate Calculator: Labor & Overhead",
    "social": "SaaS Social Media ROI Calculator: CAC & Payback",
    "contenu": "SaaS Content Marketing ROI & Payback Calculator",
    "saas": "CAC Payback & LTV Calculator for SaaS",
    "nuits": "Augusta Rule 14-Day Rental Tracker: Free Log",
    "marge": "Markup vs Margin Calculator: Price & Profit",
    "concierge": "Airbnb Property Management Fee Calculator"
  }
};
const DESCS = {
  "fr": {
    "photo": "Créez un rapport photo de chantier ou d’état des lieux avec légendes et dates. Exportez en PDF depuis votre téléphone, sans compte.",
    "co": "Créez un avenant chiffré : travaux ajoutés, prix HT, TVA, délai et signatures sur téléphone. Téléchargez le PDF gratuitement.",
    "lien": "Calculez les pénalités de retard d’une facture et générez une relance ou mise en demeure en PDF. Suivi gratuit des impayés.",
    "fees": "Calculez le prix Airbnb, Booking ou Abritel pour garder votre versement. Gardez plusieurs scénarios et exportez les tarifs en CSV.",
    "livret": "Créez et retrouvez vos livrets d’accueil par logement : PDF gratuit, QR Wi-Fi, sauvegarde locale et export. Sans compte.",
    "hotes": "Simulez les nuits louées, commissions, ménage et charges de votre location courte durée. Résultat net mensuel et rendement gratuit.",
    "artisans": "Estimez le nombre de clients et la marge perdus quand vous manquez des appels. Calculez le seuil de rentabilité d’une permanence.",
    "tarif": "Calculez votre tarif horaire minimum selon revenu souhaité, charges et heures facturables. Simulation gratuite pour artisans.",
    "social": "Évaluez le coût de production des posts, les clients payants obtenus et le délai de récupération. Simulez votre ROI social SaaS.",
    "contenu": "Mesurez coûts, trafic, conversions et MRR d’un blog SaaS. Découvrez à quel mois votre investissement en contenu est rentabilisé.",
    "saas": "Calculez votre coût d’acquisition, délai de récupération et LTV selon ARPA, marge brute et churn. Outil gratuit, sans compte.",
    "sejour": "Calculez la taxe de séjour selon le classement, le tarif et les nuits, avec plafonds et taxes locales. Vérifiez le barème communal.",
    "nuits": "Comptez les nuits louées sur Airbnb, Booking et en direct pour suivre le plafond annuel de votre résidence principale.",
    "tva": "Déterminez le taux de TVA applicable aux travaux selon logement et prestation. Calculez HT, TVA, TTC et mention sur le devis.",
    "marge": "Saisissez coût et prix de vente HT : calculez taux de marge, taux de marque, coefficient et prix cible. Gratuit, sans compte.",
    "concierge": "Comparez les revenus en gestion directe et avec une conciergerie selon commission et occupation. Calculez votre seuil de rentabilité."
  },
  "en": {
    "photo": "Turn jobsite or rental inspection photos into a dated, captioned PDF on your phone. Free report builder, no signup required.",
    "co": "Create a change order with line items, contract price, schedule and signatures. Download a PDF directly from your phone.",
    "strhours": "Log your short-term rental participation hours and activities for tax records. Free tracker with a printable record.",
    "lien": "Check construction lien and notice deadlines by state. Create reminder and notice PDFs; verify local rules before filing.",
    "fees": "Compare Airbnb, Vrbo and Booking fees to find your listing price. Save pricing scenarios and export a CSV. Free, no signup.",
    "livret": "Create a free PDF welcome book with Wi-Fi QR code. Save books for several properties and export a backup. No account.",
    "hotes": "Estimate Airbnb or vacation rental revenue, cleaning, platform fees, monthly net profit and yield with your own occupancy rates.",
    "artisans": "Estimate lost jobs, revenue and profit from unanswered calls and compare with an answering service cost. Free contractor tool.",
    "tarif": "Calculate your minimum billable hourly rate from pay goals, overhead and working hours. Test scenarios for your service business.",
    "social": "Estimate content costs, paying customers from social and acquisition payback. Free calculator for organic SaaS marketing.",
    "contenu": "Model blog production cost, organic visits, conversion, churn and MRR to estimate content marketing break-even.",
    "saas": "Calculate SaaS customer acquisition cost, payback months, lifetime value and LTV/CAC from ARPA, gross margin and churn.",
    "nuits": "Track days rented under the IRS 14-day rule, including direct stays and Airbnb. Keep records and review tax eligibility.",
    "marge": "Convert markup to margin, calculate selling price and see the multiplier for a target margin. Free contractor pricing tool.",
    "concierge": "Compare property manager commission, occupancy and self-managing costs. Calculate the break-even fee and annual net income."
  }
};
['fr', 'en'].forEach((l) => { Object.keys(TITLES[l]).forEach((id) => { if (SEO[id] && SEO[id][l]) SEO[id][l].seo = TITLES[l][id]; }); Object.keys(DESCS[l]).forEach((id) => { if (SEO[id] && SEO[id][l]) SEO[id][l].desc = DESCS[l][id]; }); });
NAMES.social.fr.push('calculateur rentabilité LinkedIn', 'ROI community manager SaaS', 'coût d’acquisition organique', 'les réseaux sociaux rapportent-ils des clients', 'calcul coût par lead réseaux sociaux');
NAMES.social.en.push('organic social ROI calculator', 'cost per lead from social media', 'social media manager ROI for SaaS', 'B2B social media ROI calculator');
NAMES.contenu.fr.push('rentabilité rédaction web', 'combien d’articles de blog par mois', 'calculateur ROI blog', 'coût d’un article SEO rentabilisé');
NAMES.contenu.en.push('blog ROI calculator', 'content payback calculator', 'organic traffic to MRR calculator', 'SEO content budget calculator');
NAMES.photo.fr.push('alternative gratuite à CompanyCam'); NAMES.photo.en.includes('free CompanyCam alternative') || NAMES.photo.en.push('free CompanyCam alternative');
NAMES.concierge.en.push('Airbnb co-host commission calculator', 'vacation rental management cost calculator', 'is a property manager worth it calculator', 'STR property manager fee comparison');
NAMES.marge.en.push('profit margin calculator for contractors', 'markup percentage calculator', 'margin vs markup chart', 'price from cost and margin');
NAMES.marge.fr.push('calcul du prix de vente HT', 'calculer sa marge en pourcentage', 'taux de marge et coefficient', 'calcul de marge artisan BTP');
NAMES.livret.fr.push('alternative gratuite à Touch Stay'); NAMES.livret.en.push('free Touch Stay alternative');
Object.assign(QUERIES, {
  sejour: { fr: ['combien de taxe de séjour pour un Airbnb', 'comment calculer la taxe de séjour d’un meublé non classé', 'taxe de séjour Paris 2026 montant', 'qui paie la taxe de séjour', 'Airbnb collecte-t-il la taxe de séjour', 'taxe de séjour pour un enfant', 'taxe de séjour chambre d’hôtes 2026'] },
  nuits: { fr: ['combien de nuits peut-on louer sa résidence principale', 'comment compter la limite des 120 jours', 'Paris 90 jours location résidence principale', 'amende en cas de dépassement des 120 jours', 'Airbnb bloque-t-il après 120 nuits', 'comment prouver le nombre de nuits louées'], en: ['how does the Augusta rule work', 'can I rent my house for 14 days tax free', 'what happens if I rent my home for 15 days', 'Augusta rule for business owners', 'do I report Airbnb income under 14 days', 'Masters week rental tax free'] },
  tva: { fr: ['quel taux de TVA pour une salle de bain', 'TVA 10 % ou 20 % pour une rénovation', 'TVA pompe à chaleur 2026', 'TVA chaudière gaz 2026', 'l’attestation de TVA réduite est-elle encore obligatoire', 'TVA travaux maison de moins de 2 ans', 'TVA panneaux solaires 2026'] },
  concierge: { fr: ['quel pourcentage prend une conciergerie Airbnb', 'conciergerie Airbnb est-ce rentable', 'commission conciergerie sur le brut ou le net', 'le ménage est-il compris dans la commission', 'quelle occupation pour rentabiliser une conciergerie'], en: ['how much do Airbnb property managers charge', 'is a vacation rental manager worth it', 'property management fee on gross or net', 'are cleaning fees included in the management fee', 'what occupancy makes a property manager worth it'] },
  marge: { fr: ['différence entre taux de marge et taux de marque', 'comment calculer un coefficient multiplicateur', 'calculer un prix de vente avec 30 % de marge', 'formule du taux de marque', 'passer d’un taux de marge à un taux de marque'], en: ['markup vs margin difference', 'how to calculate margin from cost', 'what markup gives a 30% margin', 'margin formula', 'how much should a contractor mark up materials', 'markup to margin chart'] },
});
// Bloc commun sous chaque outil : questions fréquentes, articles liés, autres outils
function toolMore(t, lang, related) {
  const fr = lang === 'fr';
  const others = toolsFor(lang).filter((o) => o.id !== t.id && (o.cat || o.id) === (t.cat || t.id)).slice(0, 6);
  const TI = require('./tool-intents'); const steps = TI.stepsFor(t, lang); const need = (TI.NEED[t.id] || {})[lang];
  return `<section class="s-tool-more">
${steps ? `<h2 id="mode-emploi">${fr ? `Mode d’emploi en ${steps.length} étapes` : `How to use it in ${steps.length} steps`}</h2><ol class="tk-steps">${steps.map((x) => `<li>${x}</li>`).join('')}</ol>` : ''}
${(() => { const cp = (TI.COMPARE[t.id] || {})[lang]; if (!cp) return ''; return `<h2 id="${fr ? 'comparatif' : 'comparison'}">${cp.title}</h2><table class="calc-table tk-cmp"><tr><th></th><th>${fr ? 'Cet outil' : 'This tool'}</th><th>${fr ? 'Application payante' : 'Paid app'}</th></tr>${cp.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table><p>${cp.verdict}</p><p class="calc-small">${fr ? 'Prix vérifiés le 5 décembre 2026 : ' : 'Prices checked December 5, 2026: '}${cp.src.map((x) => `<a href="${x[0]}" rel="noopener">${x[1]}</a>`).join(' ; ')}.</p>`; })()}
<h2>${fr ? 'Questions fréquentes' : 'Frequently asked questions'}</h2>
${SEO[t.id][lang].faq.map((f) => `<h3>${f[0]}</h3><p>${f[1]}</p>`).join('\n')}
${SEO[t.id][lang].promo ? `<h2>${fr ? 'Pour aller plus loin' : 'Going further'}</h2><p>${SEO[t.id][lang].promo}</p>` : ''}


<aside class="tk-discover" aria-label="${fr ? 'À découvrir aussi' : 'Explore more'}">
<h2>${fr ? 'À découvrir aussi' : 'Explore more'}</h2>
${related.length ? `<div class="tk-discover-group"><h3>${fr ? 'Articles liés' : 'Related articles'}</h3><ul>${related.map((a) => `<li><a href="${a.url}">${a.title}</a></li>`).join('')}</ul></div>` : ''}
<div class="tk-discover-group"><h3>${fr ? 'Autres outils gratuits' : 'Other free tools'}</h3>
<ul class="tk-others">${others.map((o) => `<li><a href="${toolPath(o, lang)}">${o[lang].title}</a></li>`).join('')}<li><a href="${fr ? '/fr/outils' : '/en/tools'}">${fr ? 'Voir tous les outils gratuits' : 'Browse all free tools'}</a></li></ul></div>
</aside>
</section>`;
}

const toolPath = (t, lang) => (lang === 'fr' ? '/fr/outils/' : '/en/tools/') + (t.slug[lang] || t.slug.en);

function toolBody(t, lang, related = []) {
  return withBrief(toolBody0(t, lang, related), t, lang);
}
// GEO : réponse courte et citable en haut de chaque page d'outil, avec le pays et la date de vérification.
function withBrief(html, t, lang) {
  const G = require('./tool-geo'); const b = (G.BRIEF[t.id] || {})[lang]; if (!b) return html;
  const fr = lang === 'fr'; const d = t.updated || t.date || '2026-11-30';
  const day = new Date(d + 'T12:00:00Z').toLocaleDateString(fr ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const box = `<section class="tk-brief" aria-labelledby="brief-${t.id}"><h2 id="brief-${t.id}">${fr ? 'En bref' : 'In short'}</h2><p>${b}</p><p class="tk-brief-meta">${t.cat === 'fichiers' ? (fr ? 'Traitement sur votre appareil' : 'Runs on your device') : `${fr ? 'Pour la France' : 'For the United States'} · ${G.COUNTRY[lang].label}`} · ${fr ? 'vérifié le' : 'checked'} <time datetime="${d}">${day}</time></p></section>`;
  if (t.cat === 'fichiers') return html.replace('<!--brief-->', () => box); // outil d'abord, explication ensuite
  return html.replace(/(<header class="tk-head[\s\S]*?<\/header>)/, (m) => m + '\n' + box);
}
function toolBody0(t, lang, related = []) {
  const more = toolMore(t, lang, related);
  const ui = '<script src="/assets/js/tool-ui.js" defer></script>';
  if (t.id === 'hotes') return require('./calc-lcd').body(lang).replace(/<\/main>\s*$/, () => `${more}\n${ui}\n</main>`);
  if (t.cat === 'fichiers') return FT.body(t, lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'photo') return require('./photo-report').body(lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'strhours') return require('./str-hours').body().replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'lien') return require('./get-paid').body(lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'fees') return require('./fee-price').body(lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'livret') return require('./welcome-book').body(lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'co') return require('./change-order').body(lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'sejour' || t.id === 'tva') return require('./new-tools')[t.id]().replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  if (t.id === 'nuits') return require('./new-tools').nuits(lang).replace(/<\/main>\s*$/, () => `${more}\n</main>`);
  const c = t[lang]; const fr = lang === 'fr';
  return require('./prerender-tools').inject(`<main class="s-page s-tool" data-tool="${t.id}" data-lang="${lang}">
${require('./tools-ui').toolHead(t.id, lang, c.title, c.intro)}
<form class="s-form-stack s-tool-form">
${c.fields.map((f) => F(f[0], f[1], f[2])).join('\n')}
</form>
<section class="tk-scenarios" aria-labelledby="tk-scenarios-title"><h2 id="tk-scenarios-title">${fr ? 'Mes scénarios' : 'My scenarios'}</h2><p>${fr ? 'Retrouvez vos hypothèses sur cet appareil. Rien n’est envoyé au site.' : 'Keep your assumptions on this device. Nothing is sent to the site.'}</p><div class="tk-scenario-controls"><label for="tk-scenario-name">${fr ? 'Nom du scénario' : 'Scenario name'}</label><input id="tk-scenario-name" maxlength="60" autocomplete="off" placeholder="${fr ? 'Ex. Studio centre-ville' : 'E.g. Downtown studio'}"><button type="button" id="tk-scenario-save">${fr ? 'Enregistrer' : 'Save'}</button><label for="tk-scenario-list">${fr ? 'Scénarios enregistrés' : 'Saved scenarios'}</label><select id="tk-scenario-list"><option value="">${fr ? 'Choisir un scénario' : 'Choose a scenario'}</option></select><button type="button" id="tk-scenario-delete">${fr ? 'Supprimer le scénario' : 'Delete scenario'}</button></div><p id="tk-scenario-msg" role="status" aria-live="polite"></p></section>
<section class="s-tool-out" aria-live="polite"><h2>${fr ? 'Résultat' : 'Result'}</h2><dl>${c.out.map((o, i) => `<div><dt>${o}</dt><dd id="o${i}">–</dd></div>`).join('')}</dl><p id="overdict" class="s-tool-verdict"></p>${c.warn ? `<p id="owarn" hidden>${c.warn}</p>` : ''}<table class="calc-table" id="osens"></table>
<div class="calc-actions"><button type="button" id="t-share" hidden>${fr ? 'Partager ce calcul' : 'Share this calculation'}</button><button type="button" id="t-copy">${fr ? 'Copier le lien de ce calcul' : 'Copy the link to this calculation'}</button><button type="button" id="t-print">${fr ? 'Imprimer ou enregistrer en PDF' : 'Print or save as PDF'}</button><button type="button" id="t-reset">${fr ? 'Réinitialiser' : 'Reset'}</button><span id="t-msg" role="status"></span></div></section>
<h2>${fr ? 'Comment c’est calculé' : 'How it is calculated'}</h2>
<ul>${c.how.map((h) => `<li>${h}</li>`).join('')}</ul>
<h2>${fr ? 'Limites' : 'Limits'}</h2>
<p>${c.limits}</p>${c.sources ? `
<h2>Sources</h2>
<ul>${c.sources.map((s) => `<li><a href="${s[0]}" rel="noopener">${s[1]}</a></li>`).join('')}</ul>` : ''}
<p class="s-form-note">${fr ? 'Outil gratuit, sans inscription. Les valeurs saisies restent dans votre navigateur.' : 'Free tool, no signup. The values you enter stay in your browser.'} ${fr ? 'Publié le' : 'Published'} ${t.date || '2026-11-21'}.${c.sources ? ` ${fr ? 'Taux vérifiés le' : 'Rates checked'} ${t.date}.` : ''}</p>
${more}
<script src="/assets/js/tools.js" defer></script>
${ui}
</main>`, t.id, lang, c.fields);
}

module.exports = { TITLES, PAGES, CONTENT, TOOLS, SEO, NAMES, QUERIES, toolPath, toolBody, contactForm, toolsFor, langsOf };
