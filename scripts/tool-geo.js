// GEO (moteurs génératifs : ChatGPT, Perplexity, Gemini, AI Overviews) : pour chaque outil et chaque pays,
// une réponse courte, chiffrée et datée qu'un assistant peut citer telle quelle, avec le cadre du pays.
// France = règles françaises, euros, sources françaises ; US = règles fédérales ou des États, dollars, sources américaines.
// Les chiffres viennent des valeurs par défaut des outils et de leurs sources (vérifiées le 4 décembre 2026).
const BRIEF = {
  photo: {
    fr: 'Le rapport photo transforme les photos d’un chantier ou d’un état des lieux en un PDF daté, légendé et signé, directement sur le téléphone. Il lit la date de prise de vue enregistrée dans chaque photo, accepte les photos d’iPhone (HEIC), marche hors connexion et n’envoie aucune photo sur un serveur. Gratuit, sans compte, jusqu’à 150 photos par rapport.',
    en: 'The photo report turns job site or rental inspection photos into a dated, captioned, signed PDF right on your phone. It reads the capture date stored in each photo, handles iPhone HEIC files, works offline and never uploads a photo. Free, no account, up to 150 photos per report.' },
  co: {
    fr: 'Un avenant de travaux fixe par écrit les travaux en plus ou en moins, leur prix HT avec la bonne TVA (20 %, 10 % ou 5,5 %) et le nouveau délai, avant de les réaliser. Dans un marché à forfait, l’article 1793 du Code civil exige cette autorisation écrite pour réclamer un supplément. L’outil fait signer le client au doigt sur le téléphone et sort le PDF.',
    en: 'A change order records added or removed work, its price and its effect on the schedule, signed by the customer before the work starts. In California, a home improvement change order must state the scope, the price change and the effect on payments or completion (Business and Professions Code 7159.6). The tool collects a finger signature on your phone and exports a PDF.' },
  lien: {
    fr: 'Entre professionnels, une facture payée en retard donne droit à des pénalités au taux de la BCE majoré de 10 points (12,40 % au 2e semestre 2026) et à une indemnité forfaitaire de 40 € ; avec un particulier, ce sont les intérêts au taux légal. Exemple : 3 600 € payés 30 jours en retard = 36,69 € de pénalités + 40 €. L’outil date les relances et rédige la mise en demeure en PDF.',
    en: 'Mechanics lien deadlines for a direct contractor: California, 90 days after completion (60 days after a recorded notice of completion); Texas, the 15th day of the third month after the month work ended; Florida, 90 days after final furnishing; New York, 8 months after completion (4 months for a single-family home). The tool computes your date and writes reminder and final notice letters.' },
  fees: {
    fr: 'Avec les frais hôte uniques de 15,5 % d’Airbnb, pour toucher un versement V il faut afficher V ÷ 0,845, soit environ 18,3 % de plus : 118,34 € pour toucher 100 €. Le calculateur donne le prix par nuit et le ménage à afficher sur Airbnb, Abritel et Booking.com pour garder le même versement, et ce que rapporte une réservation directe.',
    en: 'With Airbnb’s 15.5% host-only fee, to keep a payout P you must list P ÷ 0.845, about 18.3% more: $118.34 to keep $100. Vrbo charges a flat 12% commission since October 29, 2026. The calculator gives the nightly price and cleaning fee to list on each channel and what a direct booking saves.' },
  livret: {
    fr: 'Le livret d’accueil se remplit rubrique par rubrique (arrivée, Wi-Fi, équipements, règles, départ, bonnes adresses, urgences) et sort en PDF en français ou en anglais, avec un QR code qui connecte au Wi-Fi d’un scan et une affichette à imprimer. Gratuit, sans compte, rien n’est envoyé.',
    en: 'The welcome book fills in section by section (check-in, Wi-Fi, appliances, house rules, checkout, local tips, emergency numbers) and exports a PDF in English or French, with a QR code that joins the Wi-Fi in one scan and a printable Wi-Fi sign. Free, no account, nothing uploaded.' },
  hotes: {
    fr: 'Rentabilité d’une location courte durée : recettes (nuits louées × tarif + ménage facturé) − commission − ménage − charges = net d’exploitation ; moins le prêt = cash-flow ; puis l’impôt, en micro-BIC ou au réel. Exemple par défaut : environ 909 € de net par mois et 5 % de rendement net. Le calculateur compare les deux régimes et donne le seuil d’occupation.',
    en: 'Short-term rental profit: revenue (nights booked × rate + cleaning fees) − platform fee − cleaning − running costs = operating income; minus the mortgage = cash flow; then estimated tax. Default example: about $2,621 a month before the mortgage and a 9% net yield. The calculator also gives break-even occupancy.' },
  strhours: {
    en: 'For a short-term rental with an average stay of 7 days or less, losses can offset other income only with material participation, usually more than 500 hours a year, or more than 100 hours and at least as much as anyone else, cleaners included (IRS Publication 925). The log totals your hours and your spouse’s, estimates your cleaner’s, and exports a PDF for your CPA.' },
  artisans: {
    fr: 'Un appel manqué coûte : taux de transformation × valeur d’un chantier × part des appelants qui vont ailleurs × marge. Avec 30 %, 1 800 €, 60 % et 30 %, cela fait environ 97 € de marge par appel. Le calculateur projette les chantiers et la marge perdus sur un an et dit si un service de réponse se rembourse.',
    en: 'A missed call costs close rate × average job value × share of callers who go elsewhere × margin. With 30%, $2,500, 60% and 30%, that is about $135 of margin per call. The calculator projects jobs and margin lost per year and whether an answering service pays for itself.' },
  tarif: {
    fr: 'Tarif horaire minimum d’un artisan = (revenu visé + frais) ÷ (1 − cotisations sur le chiffre d’affaires − réserve) ÷ heures réellement facturées. En micro-entreprise, avec 30 000 € visés, 9 000 € de frais et 1 125 heures facturées, il faut 53 061 € de chiffre d’affaires, soit 47,17 € HT de l’heure au minimum.',
    en: 'Minimum contractor hourly rate = (pay you want, grossed up for 15.3% self-employment tax on 92.35% of profit, + overhead) ÷ (1 − reserve) ÷ hours actually billed. With $60,000 of pay, $18,000 of overhead and 1,175 billed hours, the floor is about $78.72 an hour.' },
  social: {
    fr: 'Rentabilité des réseaux sociaux d’un SaaS : coût mensuel (heures × coût horaire + outils) ÷ clients payants venus des réseaux (visites suivies × inscription × passage au payant). Exemple par défaut : 470 € par mois pour 2,2 clients, soit 218 € par client, remboursés en 4,5 mois.',
    en: 'SaaS social media ROI: monthly cost (hours × hourly cost + tools) ÷ paying customers from social (tracked visits × trial rate × trial-to-paid). Default example: $700 a month for 2.2 customers, about $324 per customer, paid back in 5.1 months.' },
  contenu: {
    fr: 'ROI du contenu SEO d’un SaaS : chaque article apporte des visites après un délai, puis des inscriptions et des clients qui partent au rythme du churn. Exemple par défaut (4 articles à 300 € par mois, 80 visites par article après 3 mois) : le contenu se rembourse au mois 17.',
    en: 'SaaS content ROI: each article brings visits after a delay, then trials and customers who leave at your churn rate. Default example (4 articles a month at $400, 80 visits per article after 3 months): content pays back in month 17.' },
  saas: {
    fr: 'CAC = dépenses marketing et vente ÷ nouveaux clients ; délai de récupération = CAC ÷ (revenu mensuel × marge brute) ; LTV = revenu mensuel × marge brute ÷ churn. Exemple : 6 000 € pour 20 clients = 300 € de CAC, récupérés en 6,25 mois, LTV 1 600 €, ratio 5,3.',
    en: 'CAC = sales and marketing spend ÷ new customers; payback = CAC ÷ (monthly revenue × gross margin); LTV = monthly revenue × gross margin ÷ churn. Example: $8,000 for 20 customers = $400 CAC, paid back in 6.25 months, LTV about $2,133, ratio 5.3.' },
  sejour: {
    fr: 'Taxe de séjour d’un meublé non classé : coût de la nuitée par personne (prix HT ÷ nuits ÷ voyageurs, mineurs compris) × taux de la commune (1 à 5 %), plafonné au tarif le plus élevé qu’elle a voté, plus les taxes additionnelles, payée par les seuls majeurs. Le barème national publié pour 2027 est identique à celui de 2026. À Paris en 2026 : 450 € pour 3 nuits, 2 adultes et 1 enfant donnent 8,13 € par adulte et par nuit, 48,78 € au total ; 33,18 € en 3 étoiles.' },
  tva: {
    fr: 'TVA des travaux en 2026 : 10 % pour l’amélioration ou l’entretien d’un logement achevé depuis plus de 2 ans, 5,5 % pour la rénovation énergétique éligible et les panneaux photovoltaïques de 9 kWc maximum, 20 % pour le neuf, les extensions, les locaux professionnels et les chaudières gaz ou fioul. Le client certifie les conditions sur le devis : l’attestation n’existe plus.' },
  nuits: {
    fr: 'Une résidence principale peut être louée en meublé de tourisme 120 jours par an au plus ; depuis 2025, la commune peut abaisser la limite à 90 jours (Paris l’a fait). Le dépassement expose à une amende civile jusqu’à 15 000 €. Chaque plateforme ne compte que ses réservations : le compteur additionne Airbnb, Booking.com, Abritel et le direct.',
    en: 'Under IRC Section 280A(g), the “Augusta rule”, rent from a home you use as a residence is excluded from income if it is rented fewer than 15 days in the year; on day 15, all the year’s rent becomes reportable. The tracker counts rental days across Airbnb, Vrbo, direct and business use and checks that personal use exceeds 14 days or 10% of rental days.' },
  concierge: {
    fr: 'Une conciergerie Airbnb prend le plus souvent 15 à 30 % des revenus locatifs, environ 20 % en général, ménage facturé aux voyageurs en plus (Mon Meublé Saisonnier, août 2026). Elle est rentable si l’occupation qu’elle ajoute compense sa commission : avec 18 000 € à 65 % en gérant seul et 330 € de frais, une conciergerie à 20 % doit atteindre 79,76 % d’occupation. À 78 %, elle coûte 390 € par an pour 156 heures libérées, soit 2,50 € de l’heure.',
    en: 'Airbnb property managers usually charge 15% to 30% of rental revenue (2025 AirDNA report cited by Hostfully). A manager pays off when the occupancy it adds covers its fee: at $40,000 and 60% self-managing with $400 of costs, a 25% manager must reach 79.2% occupancy. At 70%, it costs $4,600 a year for 208 freed hours, or $22.12 an hour.' },
  marge: {
    fr: 'Taux de marge = marge ÷ coût ; taux de marque = marge ÷ prix de vente HT ; coefficient = prix ÷ coût. Un coût de 100 € vendu 130 € donne 30 % de taux de marge mais 23,08 % de taux de marque. Pour garder 25 % du prix : prix = coût ÷ (1 − 0,25) = 133,33 € HT.',
    en: 'Markup = profit ÷ cost; margin = profit ÷ price; multiplier = price ÷ cost. A $100 cost sold at $130 is a 30% markup but a 23.08% margin. To keep a 25% margin: price = cost ÷ (1 − 0.25) = $133.33. A 50% margin needs a 100% markup.' },
};
const COUNTRY = { fr: { code: 'FR', name: 'France', label: 'Règles françaises, montants en euros' }, en: { code: 'US', name: 'United States', label: 'US rules, amounts in dollars' } };
module.exports = { BRIEF, COUNTRY };
