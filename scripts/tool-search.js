// Formulations réelles sous lesquelles les gens cherchent chaque outil (FR = France, EN = États-Unis).
// Usage : mots-clés des données structurées, llms.txt (assistants IA), et questions fréquentes supplémentaires
// qui répondent vraiment à ces formulations. On ne crée pas une page par formulation (contenu de masse).
// Volumes non mesurés : à confirmer et compléter avec la Search Console.

const QUERIES = {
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
    en: ['change order template free', 'how to write a change order', 'change order form PDF', 'customer wants extra work: how to charge', 'construction change order example', 'change order request form', 'how to get a change order signed', 'remodeling change order', 'change order vs contract addendum', 'scope change form for contractors'],
  },
  strhours: {
    en: ['how to track hours for the STR loophole', 'material participation log template', 'what counts as material participation for an Airbnb', 'STR loophole hours tracking app', '100-hour rule for Airbnb', '7-day average stay rule calculator', 'material participation spreadsheet', 'do my cleaner’s hours count against me', 'material participation log for an IRS audit'],
  },
  lien: {
    en: ['how long do I have to file a mechanics lien', 'California mechanics lien deadline for a contractor', 'Texas lien deadline for residential work', 'Florida lien deadline 90 days', 'New York mechanics lien filing deadline', 'customer won’t pay contractor: what to do', 'how to get paid by a homeowner', 'final notice before lien template', 'intent to lien letter', 'payment reminder letter for contractors', 'collect an unpaid construction invoice'],
  },
  fees: {
    en: ['how much does Airbnb take from hosts', 'Airbnb 15.5% host fee: how to adjust my price', 'how much to raise my Airbnb price for the new fee', 'Vrbo 12% commission', 'Vrbo host fees 2026', 'Booking.com commission for vacation rentals', 'how to price a vacation rental on several platforms', 'Airbnb vs Vrbo fees for hosts', 'direct booking vs Airbnb fees', 'Airbnb price after host-only fee'],
  },
};

// Questions fréquentes supplémentaires : chacune répond réellement à une formulation ci-dessus.
const FAQ = {
  co: { en: [
    ['How do I write a change order?', 'Describe the change and why it is needed, price it line by line (labor, materials, credits for work removed), show the new contract total and the new completion date, then get the customer’s signature before you start. The tool lays all of this out and produces the PDF.'],
    ['Do I need a signed change order before doing extra work?', 'In California, a home improvement change order is not enforceable against the homeowner unless it states the scope of work, the amount added or subtracted and the effect on payments or the completion date, and the homeowner cannot require extra work without written authorization (Business and Professions Code 7159.6). Elsewhere, a signed change order is still your best proof if the customer disputes the bill.']] },
  lien: { en: [
    ['What can I do if a homeowner won’t pay?', 'Call first, then send a written reminder and a past-due notice, offer a written payment plan, and, if nothing comes, record a mechanics lien before your state’s deadline. Small claims court or a lawsuit on the contract usually remain possible; ask a construction attorney when the amount is large.']] },
  fees: { en: [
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
