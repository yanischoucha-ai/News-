// Formulations réelles sous lesquelles les gens cherchent chaque outil (FR = France, EN = États-Unis).
// Usage : mots-clés des données structurées, llms.txt (assistants IA), et questions fréquentes supplémentaires
// qui répondent vraiment à ces formulations. On ne crée pas une page par formulation (contenu de masse).
// Volumes non mesurés : à confirmer et compléter avec la Search Console.

const QUERIES = {
  social: {
    fr: ['les réseaux sociaux sont-ils rentables pour un SaaS', 'combien de clients rapporte Instagram', 'calculer le ROI de ses posts', 'combien dépenser en réseaux sociaux pour une startup', 'mesurer les visites venant des réseaux sociaux', 'coût d’un community manager rapporté au nombre de clients'],
    en: ['is social media worth it for a SaaS', 'how to calculate social media ROI', 'how many customers does Instagram bring', 'social media budget for a startup', 'track visits from social media posts', 'cost per customer from organic social'],
  },
  contenu: {
    fr: ['le SEO est-il rentable pour un SaaS', 'combien de temps pour que le SEO rapporte', 'combien rapporte un article de blog', 'calculer le ROI de son contenu', 'combien d’articles publier par mois', 'budget rédaction web SaaS'],
    en: ['is SEO worth it for a SaaS', 'how long does content marketing take to work', 'how much is one blog post worth', 'calculate content marketing ROI', 'how many blog posts per month for SaaS', 'content budget for an early-stage SaaS'],
  },
  livret: {
    fr: ['livret d’accueil Airbnb gratuit à télécharger', 'modèle de livret d’accueil location saisonnière en PDF', 'que mettre dans un livret d’accueil', 'exemple de livret d’accueil gîte', 'livret d’accueil en anglais pour voyageurs étrangers', 'créer un QR code Wi-Fi gratuit', 'QR code pour se connecter au Wi-Fi sans mot de passe à taper', 'consignes de départ Airbnb exemple', 'règlement intérieur location saisonnière exemple', 'livret d’accueil à imprimer', 'faut-il mettre le code d’accès dans le livret', 'liste des numéros d’urgence pour voyageurs'],
    en: ['free Airbnb welcome book template', 'what to put in an Airbnb welcome book', 'Airbnb house manual examples', 'vacation rental house rules template', 'Airbnb checkout instructions template', 'printable Wi-Fi sign for Airbnb', 'Wi-Fi QR code for guests', 'how to make a QR code for Wi-Fi', 'welcome binder ideas for Airbnb', 'Airbnb guidebook template free', 'house manual for short-term rental PDF', 'emergency numbers to list for Airbnb guests'],
  },
  photo: {
    fr: ['comment faire un rapport de chantier avec photos', 'modèle de rapport photo de chantier gratuit', 'application pour faire un état des lieux avec photos', 'faire un PDF avec plusieurs photos sur iPhone', 'transformer des photos en PDF gratuitement sans inscription', 'mettre la date et l’heure sur une photo', 'photos avant après travaux à envoyer au client', 'preuve photo de dégâts après un séjour Airbnb', 'compte rendu d’intervention avec photos', 'rapport de fin de chantier avec photos', 'dossier photo pour l’assurance après un sinistre', 'état des lieux d’entrée et de sortie location saisonnière', 'signer un document au doigt sur téléphone', 'convertir une photo HEIC en PDF'],
    en: ['how to make a photo report for a job', 'free construction photo report app', 'before and after photos for customers PDF', 'how to combine photos into one PDF on iPhone', 'add date and time stamp to a photo', 'Airbnb damage claim photos', 'move-out inspection photos PDF', 'property inspection report with photos', 'work completion report with photos', 'insurance claim photo documentation', 'HEIC to PDF free', 'sign a PDF with your finger on a phone', 'job site daily report with photos'],
  },
  hotes: {
    fr: ['est-ce rentable de louer sur Airbnb', 'combien rapporte un Airbnb par mois', 'calcul rentabilité Airbnb avec crédit', 'simulateur location saisonnière gratuit', 'cash-flow d’un meublé de tourisme', 'taux d’occupation minimum pour être rentable', 'micro-BIC ou réel pour une location saisonnière', 'rendement net d’une location courte durée', 'rentabilité LMNP Airbnb', 'acheter pour faire du Airbnb : calcul'],
    en: ['is Airbnb profitable calculator', 'how much can I make on Airbnb', 'Airbnb income calculator', 'short-term rental investment calculator', 'vacation rental cash flow with mortgage', 'break-even occupancy for Airbnb', 'should I buy a property for Airbnb', 'Airbnb rental property analysis', 'STR net profit after expenses'],
  },
  artisans: {
    fr: ['combien me coûte un appel manqué', 'appels manqués artisan chiffre d’affaires perdu', 'est-ce rentable de prendre un secrétariat téléphonique', 'permanence téléphonique artisan rentable', 'standard téléphonique IA pour artisan', 'ne plus rater d’appels clients', 'combien de clients je perds en ne répondant pas'],
    en: ['how much do missed calls cost a business', 'missed calls lost revenue for plumbers and HVAC', 'is an answering service worth it for contractors', 'virtual receptionist cost vs benefit', 'AI receptionist ROI for home services', 'how many jobs do I lose from missed calls', 'roofer missed calls cost'],
  },
  tarif: {
    fr: ['combien facturer de l’heure en tant qu’artisan', 'calcul du taux horaire auto-entrepreneur', 'comment fixer ses prix quand on est artisan', 'taux horaire minimum pour se verser un salaire', 'calculer son prix de main-d’œuvre', 'heures facturables par an pour un artisan', 'calculer son prix de l’heure de plombier, d’électricien ou de peintre', 'augmenter ses tarifs : de combien'],
    en: ['how much should I charge per hour as a contractor', 'contractor hourly rate formula', 'handyman rate calculator', 'labor rate calculator for contractors', 'billable hours per year for a contractor', 'how to price labor', 'plumber, electrician or painter hourly rate calculator', 'self-employed rate to replace a salary'],
  },
  saas: {
    fr: ['comment calculer le CAC d’un SaaS', 'formule du coût d’acquisition client', 'calcul LTV/CAC', 'formule du payback CAC', 'unit economics SaaS', 'bon ratio LTV CAC', 'en combien de mois récupérer le CAC'],
    en: ['CAC formula for SaaS', 'LTV to CAC ratio calculator', 'CAC payback formula', 'how to calculate customer lifetime value for SaaS', 'SaaS unit economics calculator', 'good LTV to CAC ratio', 'months to recover CAC'],
  },
  co: {
    fr: ['modèle avenant travaux supplémentaires gratuit', 'comment facturer des travaux supplémentaires', 'client refuse de payer les travaux supplémentaires', 'travaux supplémentaires sans devis signé', 'faire signer un avenant au client', 'avenant ou nouveau devis', 'TVA sur un avenant de travaux', 'travaux imprévus pendant le chantier : que faire', 'article 1793 travaux supplémentaires', 'avenant pour moins-value'],
    en: ['change order template free', 'how to write a change order', 'change order form PDF', 'customer wants extra work: how to charge', 'construction change order example', 'change order request form', 'how to get a change order signed', 'remodeling change order', 'change order vs contract addendum', 'scope change form for contractors'],
  },
  strhours: {
    en: ['how to track hours for the STR loophole', 'material participation log template', 'what counts as material participation for an Airbnb', 'STR loophole hours tracking app', '100-hour rule for Airbnb', '7-day average stay rule calculator', 'material participation spreadsheet', 'do my cleaner’s hours count against me', 'material participation log for an IRS audit'],
  },
  lien: {
    fr: ['client qui ne paie pas sa facture que faire', 'comment calculer les pénalités de retard', 'pénalités de retard taux BCE plus 10 points', 'indemnité de 40 euros facture impayée', 'mise en demeure facture impayée modèle', 'relancer une facture impayée sans se fâcher', 'délai de paiement entre professionnels 30 ou 60 jours', 'facture impayée particulier artisan', 'procédure petites créances commissaire de justice', 'injonction de payer formulaire', 'combien de temps pour réclamer une facture impayée', 'intérêts de retard particulier taux légal'],
    en: ['how long do I have to file a mechanics lien', 'California mechanics lien deadline for a contractor', 'Texas lien deadline for residential work', 'Florida lien deadline 90 days', 'New York mechanics lien filing deadline', 'Georgia mechanics lien deadline', 'North Carolina mechanics lien deadline', 'Washington mechanics lien deadline', 'Colorado mechanics lien deadline', 'Arizona mechanics lien deadline', 'Illinois mechanics lien deadline', 'Pennsylvania mechanics lien deadline', 'Ohio mechanics lien deadline', 'Virginia mechanics lien deadline', 'New Jersey construction lien deadline', 'Michigan mechanics lien deadline', 'Tennessee mechanics lien deadline', 'Massachusetts mechanics lien deadline', 'South Carolina mechanics lien deadline', 'customer won’t pay contractor: what to do', 'how to get paid by a homeowner', 'final notice before lien template', 'intent to lien letter', 'payment reminder letter for contractors', 'collect an unpaid construction invoice'],
  },
  fees: {
    fr: ['combien prend Airbnb sur une réservation', 'frais Airbnb hôte 15,5 % : de combien augmenter mon prix', 'nouveaux frais Airbnb 2026 hôte', 'commission Booking.com location saisonnière', 'commission Abritel propriétaire', 'Airbnb ou Booking : lequel prend le moins', 'prix différent sur Airbnb et Booking', 'calculer son prix de nuitée après commission', 'frais de ménage Airbnb commission', 'réservation directe location saisonnière économie'],
    en: ['how much does Airbnb take from hosts', 'Airbnb 15.5% host fee: how to adjust my price', 'how much to raise my Airbnb price for the new fee', 'Vrbo 12% commission', 'Vrbo host fees 2026', 'Booking.com commission for vacation rentals', 'how to price a vacation rental on several platforms', 'Airbnb vs Vrbo fees for hosts', 'direct booking vs Airbnb fees', 'Airbnb price after host-only fee'],
  },
};

// Questions fréquentes supplémentaires : chacune répond réellement à une formulation ci-dessus.
const FAQ = {
  photo: {
    fr: [['Comment entourer ou flécher un défaut sur une photo ?', 'Touchez « Annoter » sous la photo et dessinez au doigt ou à la souris : cercle, flèche, trait. L’annotation ne modifie que la copie placée dans le PDF, pas votre photo d’origine.']],
    en: [['How do I circle or point to a defect on a photo?', 'Tap “Mark up” under the photo and draw with your finger or mouse: a circle, an arrow, a line. The markup only changes the copy placed in the PDF, not your original photo.']] },
  hotes: {
    fr: [['La taxe de séjour entre-t-elle dans les recettes ?', 'Non. La taxe de séjour est collectée pour la commune puis reversée : le calculateur l’exclut des recettes, qui comptent seulement les nuits louées et les frais de ménage facturés.']] },
  artisans: {
    fr: [['Tous les appels manqués sont-ils des chantiers perdus ?', 'Non. Le calculateur ne compte comme perdus que les appelants manqués qui partent chez un concurrent (60 % dans l’exemple), puis applique votre taux de transformation en chantier (30 %). Remplacez ces deux taux par les vôtres.']],
    en: [['Is every missed call a lost job?', 'No. The calculator counts as lost only the missed callers who go to a competitor, then applies your rate of calls that turn into jobs. Replace both rates with your own.']] },
  tarif: {
    fr: [['Que devient mon tarif si je facture une heure de moins par jour ?', 'Il monte d’environ 25 % dans l’exemple : 45 semaines de 5 jours à 5 heures facturées font 1 125 heures, à 4 heures 900 heures, et 1 125 ÷ 900 = 1,25. Les heures facturables pèsent plus que tout le reste.']],
    en: [['What happens to my rate if I bill one hour less per day?', 'It rises by about 25% in the example: 47 weeks of 5 days at 5 billed hours is 1,175 hours, at 4 hours it is 940, and 1,175 ÷ 940 = 1.25. Billable hours move the rate more than anything else.']] },
  saas: {
    fr: [['Pourquoi calculer le payback sur la marge brute et pas sur le revenu ?', 'Parce que l’hébergement, le support et les frais de paiement sont payés avant de rembourser l’acquisition. Avec 80 % de marge, un client à 60 € par mois ne rembourse que 48 € par mois de CAC.']],
    en: [['Why use gross margin rather than revenue for CAC payback?', 'Because hosting, support and payment fees are paid before anything repays acquisition. At 80% gross margin, an $80-a-month customer repays only $64 a month of CAC.']] },
  co: { en: [
    ['How do I track several change orders on one job?', 'The tool numbers change orders per job and keeps a log on this device. Enter the net total of previous change orders: the PDF shows the original contract sum, the previous changes, this change and the new contract sum.'],
    ['How do I write a change order?', 'Describe the change and why it is needed, price it line by line (labor, materials, credits for work removed), show the new contract total and the new completion date, then get the customer’s signature before you start. The tool lays all of this out and produces the PDF.'],
    ['Do I need a signed change order before doing extra work?', 'In California, a home improvement change order is not enforceable against the homeowner unless it states the scope of work, the amount added or subtracted and the effect on payments or the completion date, and the homeowner cannot require extra work without written authorization (Business and Professions Code 7159.6). Elsewhere, a signed change order is still your best proof if the customer disputes the bill.']] },
  lien: { en: [
    ['How long do I have to sue after recording a mechanics lien?', 'California: within 90 days after recording (Civil Code 8460). Texas: by the first anniversary of the last day you could file the affidavit (Property Code 53.158). New York: the lien lasts one year after filing unless you start a foreclosure action and file a notice of pendency (Lien Law 17). Florida: the statutory form says the lien is valid for one year from recording unless the owner shortens it. Georgia: within 365 days after filing (O.C.G.A. 44-14-361.1). North Carolina: within 180 days after your last furnishing (G.S. 44A-13). Washington: within eight calendar months after recording (RCW 60.04.141). Colorado: within six months after the last work or completion (C.R.S. 38-22-110).'],
    ['Does a notice of completion shorten my California lien deadline?', 'Yes. A direct contractor must record before the earlier of 90 days after completion of the work of improvement or 60 days after the owner records a notice of completion or cessation (Civil Code 8412). Enter that date in the tool and it uses the earlier deadline.'],
    ['What can I do if a homeowner won’t pay?', 'Call first, then send a written reminder and a past-due notice, offer a written payment plan, and, if nothing comes, record a mechanics lien before your state’s deadline. Small claims court or a lawsuit on the contract usually remain possible; ask a construction attorney when the amount is large.']] },
  fees: { en: [
    ['Why isn’t a 15.5% price increase enough to cover a 15.5% fee?', 'Because the fee is taken on the higher price. Raise $100 by 15.5% to $115.50 and Airbnb keeps 15.5% of $115.50, leaving $97.60. To keep $100 you must list $100 ÷ 0.845 = $118.34, an 18.3% increase.'],
    ['How much does Airbnb take from hosts?', 'On the single host-only fee, most hosts pay 15.5% of the booking subtotal, excluding taxes; others typically pay 14% to 16%, and listings in Brazil and Mexico 16% (Airbnb).'],
    ['Airbnb or Vrbo: which costs hosts less?', 'On the host fee alone, Vrbo’s 12% is lower than Airbnb’s 15.5%. Vrbo also charges guests a traveler service fee it does not disclose, so compare the payout per stay and your booking volume on each, not the percentages alone.']] },
  strhours: { en: [
    ['What counts as material participation for an Airbnb?', 'In general, work you do in connection with the rental: guest messages, pricing, turnover inspections, restocking, hiring and managing cleaners or repair people, bookkeeping. Investor-type work such as reviewing statements does not count unless you run day-to-day operations (IRS Publication 925).']] },
};

// Liens discrets vers un produit du même éditeur, seulement quand il colle au sujet (faits autorisés de docs/PRODUITS.md).
const PROMO = {
  saas: { en: 'To lower CAC with content: <a href="https://mayapilot.com/en?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=cac-payback-calculator">Maya Pilot</a>, made by the company that publishes this site, reads your SaaS website and proposes a content strategy in about 2 minutes, free, with no card or account.' },
  fees: { en: 'Listing on both Airbnb and Booking.com? <a href="https://www.residencemanager.online/?utm_source=margebrief&amp;utm_medium=tool&amp;utm_campaign=airbnb-vrbo-fee-calculator">Résidence Manager</a>, a platform from the company that publishes this site, brings Airbnb, Booking.com and cleaning into one place, with a cleaning checklist on the cleaner’s phone at each checkout. The Solo plan is free for one property.' },
};

// Ajouts du 1er décembre 2026 (recherche web, titres et forums ; volumes non mesurés) : scripts/tool-phrasings.json.
const MORE = require('./tool-phrasings.json');
const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
Object.keys(MORE).forEach((id) => Object.keys(MORE[id]).forEach((l) => {
  QUERIES[id] = QUERIES[id] || {}; const cur = QUERIES[id][l] = QUERIES[id][l] || [];
  const seen = new Set(cur.map(norm));
  MORE[id][l].queries.forEach((q) => { if (!seen.has(norm(q))) { seen.add(norm(q)); cur.push(q); } });
}));

module.exports = { QUERIES, FAQ, PROMO, MORE, norm };
