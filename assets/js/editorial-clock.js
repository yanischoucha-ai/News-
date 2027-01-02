/**
 * Editorial Clock — planning éditorial dynamique
 * Affiche le prochain article, le streak de publication, et le countdown
 * Se base sur un planning JSON embarqué (mis à jour par la scheduled task)
 */

(function () {
  // ─── PLANNING ÉDITORIAL ───────────────────────────────────────────────────
  // Chaque entrée : { date: "YYYY-MM-DD", title, lang, slug, tag, cat, min, desc }
  // cat = hotes|artisans|saas (3 piliers) ; si absent : selon le jour (voir ci-dessous). min = minutes de lecture ; desc = résumé 1-2 phrases (cartes, listes)
  // La scheduled task met à jour ce tableau en ajoutant les nouvelles entrées
  // ── PILIERS PAR JOUR (FR = France, EN = États-Unis uniquement) ────────────
  // Lun: Hôtes & location courte durée → residencemanager.online
  // Mar: Artisans & petites entreprises de services (appels manqués, devis, IA) → alturacom
  // Mer: Hôtes : réglementation, fiscalité, investissement locatif → residencemanager.online
  // Jeu: Artisans : tarifs, visibilité, avis, outils → alturacom
  // Ven: Marketing & contenu des éditeurs de SaaS → mayapilot.com
  // Sam: Artisans & indépendants : statuts, prix, trésorerie → alturacom
  // Dim: Réseaux sociaux & croissance des SaaS → mayapilot.com

  const SCHEDULE = [
    // ── PUBLIÉS ──────────────────────────────────────────────────────────────
    // Mardi 10 nov (IA)
    { date: "2026-11-10", title: "Conciergerie Airbnb à 20 % ou gestion directe : le calcul qui tranche en 2026", lang: "fr", slug: "/fr/automatiser-conciergerie-airbnb.html", tag: "Conciergerie", cat: "hotes", min: 6, desc: "Commission de 20 % : dans cet exemple, la conciergerie doit atteindre 81 % d'occupation (79,8 % avec les outils) pour égaler la gestion directe." },
    { date: "2026-11-10", title: "Airbnb Host Software in 2026: The Fee Switch Most Small Hosts Miss", lang: "en", slug: "/en/airbnb-host-concierge-app-2026.html", tag: "Airbnb", cat: "hotes", min: 5, desc: "Connecting software can move your Airbnb account to a 15.5% host-only fee. The math on a $150 night, vendor pricing, and a break-even test before you subscribe." },
    // Mercredi 11 nov (Immobilier)
    { date: "2026-11-11", title: "IA pour artisans : par où commencer en 2026, chiffres et calcul", lang: "fr", slug: "/fr/ia-pour-artisans-comment-se-lancer.html", tag: "IA & PME", cat: "artisans", min: 6, desc: "30 % des entreprises du bâtiment utilisent déjà l'IA (France Num 2026). Les usages à tester d'abord, la grille de gain en euros et les règles CNIL sur les appels." },
    { date: "2026-11-11", title: "Missed Calls in HVAC and Plumbing: What They Cost in 2026", lang: "en", slug: "/en/ai-for-hvac-plumbing-contractors.html", tag: "AI", cat: "artisans", min: 6, desc: "HVAC shops answer 34% of calls, plumbers 74% (Invoca 2026). What a missed call is worth, Google's charge for missed calls, and when an answering service pays." },
    // Mardi 18 nov (IA + Immobilier)
    { date: "2026-11-18", title: "Investir en location courte durée en 2026 : le calcul net, plafonds et commission à 15,5 %", lang: "fr", slug: "/fr/investir-location-courte-duree-2026.html", tag: "Immobilier", cat: "hotes", min: 6, desc: "Micro-BIC à 15 000 € ou 83 600 €, commission Airbnb unique de 15,5 %, DPE : un exemple chiffré à refaire pour savoir ce qu'un meublé rapporte vraiment." },
    { date: "2026-11-18", title: "Outils IA pour un petit business : les prix publiés et l'ordre dans lequel les essayer", lang: "fr", slug: "/fr/7-outils-ia-business-2026.html", tag: "Tech & IA", cat: "saas", min: 4, desc: "Prix lus sur les pages des éditeurs (Claude, Otter, Make, Tidio, Notion), coût d'une pile complète à 81 $ par mois et ordre d'essai du moins au plus engageant." },
    { date: "2026-11-18", title: "Going From 2 to 3 Short-Term Rentals: The Time Math and the U.S. Tax Rules That Start to Matter", lang: "en", slug: "/en/airbnb-host-plateau-3-listings.html", tag: "Airbnb", cat: "hotes", min: 5, desc: "A worksheet to price your time per turnover, what Airbnb's single 15.5% host fee does to three listings, and the IRS 7-day and 14-day rules to know." },
    { date: "2026-11-18", title: "AI Answering for Contractors: Published Prices and the Break-Even Math (2026)", lang: "en", slug: "/en/honest-guide-ai-tools-contractors-2026.html", tag: "AI Tools", cat: "artisans", min: 4, desc: "Jobber's $99 AI Receptionist add-on against Smith.ai's per-call plans: a formula to see how many recovered calls each needs to pay for itself." },

    // ── SEMAINE 47 (19–22 nov) ───────────────────────────────────────────────
    // Jeu 19 — Contractors & artisans
    { date: "2026-11-19", title: "Devis : répondre dans l'heure sans y passer 2 h par jour (calcul et gabarit)", lang: "fr", slug: "/fr/devis-repondre-vite-sans-y-passer-2h-par-jour.html", tag: "Artisans", cat: "artisans", min: 8, desc: "Sur 20 devis à 6 500 € et 30 % de marge, un point de signature vaut 390 € par mois. Le calcul, les mentions obligatoires et deux messages à copier." },
    { date: "2026-11-19", title: "Contractor Google Reviews in 2026: The Rating Math and What Google Now Removes", lang: "en", slug: "/en/contractor-google-reviews-2026-rating-math-policy.html", tag: "Contractors", cat: "artisans", min: 7, desc: "BrightLocal's 2026 survey says 47% skip businesses under 20 reviews. How many reviews lift 4.3 to 4.5, what Google bars you from asking, and what changed this fall." },
    // Ven 20 — Tech & outils productivité
    { date: "2026-11-20", title: "Meublé de tourisme classé F : la pompe à chaleur se rembourse en 6 à 10 ans sans aide", lang: "fr", slug: "/fr/pompe-a-chaleur-meuble-tourisme-dpe-aides-2027.html", tag: "Durable", cat: "hotes", min: 9, desc: "DPE F ou G en meublé de tourisme : calendrier 2025-2034, aides pompe à chaleur réservées à la résidence principale, retour sur investissement chiffré." },
    { date: "2026-11-20", title: "Heat Pump for a US Short-Term Rental: The Federal Credit Is Gone, and the Payback Math Depends on Your Electric Rate", lang: "en", slug: "/en/heat-pump-short-term-rental-us-tax-credit-gone-depreciation-math-2026.html", tag: "Hosts", cat: "hotes", min: 7, desc: "Section 25C ended for 2026 and never covered landlords. What a host can deduct instead, and a 5.5 to 17.8-year payback range by state, with math you can redo." },
    // Sam 21 — Business & entrepreneuriat
    { date: "2026-11-21", title: "Micro-entreprise ou SASU en 2026 : le seuil qui compte n'est pas le chiffre d'affaires, c'est la part de frais", lang: "fr", slug: "/fr/micro-entreprise-ou-sasu-seuil-frais-calcul-2026.html", tag: "Business", cat: "artisans", min: 8, desc: "Micro-entreprise ou SASU en 2026 : calcul du net à 30 000, 60 000 et 83 600 € de CA, et la part de frais réels (36 à 53 %) où la société devient meilleure.", modified: "2026-12-23" },
    { date: "2026-11-21", title: "Sole Proprietor vs. LLC vs. S-Corp: The Salary Share That Decides Whether the Election Pays (2026 Math)", lang: "en", slug: "/en/sole-proprietor-llc-s-corp-salary-share-math-2026.html", tag: "Business", cat: "artisans", min: 6, desc: "An LLC changes nothing on your federal tax. The S-corp election helps only while salary stays under about 65% of profit: 2026 math at $60K, $120K and $200K." },
    // Dim 22 — Réseaux sociaux → MayaPilot
    { date: "2026-11-22", title: "Fréquence de publication SaaS : ce que disent les données", lang: "fr", slug: "/fr/frequence-publication-saas-linkedin-donnees-2026.html", tag: "Réseaux sociaux", cat: "saas", min: 7, desc: "Combien de posts LinkedIn par semaine pour un SaaS ? Trois études (Buffer, Socialinsider) comparées : 2 à 5 posts, portée par post en baisse, calcul à refaire." },
    { date: "2026-11-22", title: "SaaS Founder LinkedIn Posting Frequency: What the Data Says", lang: "en", slug: "/en/saas-founder-linkedin-posting-frequency-timing-data-2026.html", tag: "Social Media", cat: "saas", min: 7, desc: "How often should a SaaS founder post on LinkedIn? Buffer's regression table, 4.8M-post timing data and a reach-per-hour calculation you can redo yourself." },

    // ── SEMAINE 48 (23–29 nov) ───────────────────────────────────────────────
    // Lun 23 — Airbnb & gestion locative → residencemanager.online
    { date: "2026-11-23", title: "Conciergerie Airbnb ou gestion seul : le seuil en €/heure", lang: "fr", slug: "/fr/conciergerie-airbnb-ou-seul-seuil-euros-par-heure-2026.html", tag: "Gestion locative", cat: "hotes", min: 8, desc: "Gérer seul coûte plus cher qu'une conciergerie quand votre heure dépasse commission ÷ heures par séjour : 40 €/h à 20 %. Calcul refaisable et budget 2027." },
    { date: "2026-11-23", title: "Self-Managing Airbnb vs. a Manager: The Hours Break-Even", lang: "en", slug: "/en/self-manage-airbnb-vs-property-manager-hours-break-even-2026.html", tag: "Airbnb Management", cat: "hotes", min: 6, desc: "A 20% manager costs $12,000 on a $60,000 listing, enough to buy 490 hours at the median wage. The break-even math, 2026 fees and Airbnb's fall update changes." },
    // Mar 24 — IA & automatisation
    { date: "2026-11-24", title: "Relance de devis automatique : Make, Zapier ou à la main ?", lang: "fr", slug: "/fr/relance-devis-automatique-artisan-make-zapier-main-2026.html", tag: "Automatisation", cat: "artisans", min: 8, desc: "Relancer 3 fois chaque devis coûte 11,25 € de temps à la main : l'automatisation Make ou Zapier devient rentable dès 6 à 8 devis par mois. Calcul et tarifs." },
    { date: "2026-11-24", title: "Contractor Estimate Follow-Up: Zapier vs Make vs By Hand", lang: "en", slug: "/en/contractor-estimate-follow-up-zapier-vs-make-vs-by-hand-2026.html", tag: "Automation", cat: "artisans", min: 7, desc: "Following up each estimate three times costs about $15 in time by hand. Zapier or Make pays off from 6 to 8 estimates a month. Math, Nov. 2026 prices, FCC text rule." },
    // Mer 25 — Immobilier → residencemanager.online
    { date: "2026-11-25", title: "Loi Le Meur 2026 : ce qui s'applique aux hôtes Airbnb", lang: "fr", slug: "/fr/loi-le-meur-2026-regles-hotes-airbnb-amortissement-lmnp.html", tag: "Réglementation", cat: "hotes", min: 8, desc: "Loi Le Meur : jours, amendes, enregistrement, changement d'usage, coût du plafond LMNP 2027 et ce que prévoit le budget 2027.", modified: "2026-12-23" },
    { date: "2026-11-25", title: "Buying an Airbnb in the US: 4 Rules to Check Before You Buy", lang: "en", slug: "/en/us-short-term-rental-rules-4-checks-before-you-buy-2026.html", tag: "Regulation", cat: "hotes", min: 7, desc: "Before you buy a short-term rental in the US: stress-test the mortgage rate, read the HOA covenant, track local votes and price new lodging taxes." },
    // Jeu 26 — Contractors & artisans
    { date: "2026-11-26", title: "Tarif horaire artisan 2026 : le calcul avant d'augmenter", lang: "fr", slug: "/fr/tarif-horaire-artisan-2026-calcul-avant-augmentation.html", tag: "Artisans", cat: "artisans", min: 7, desc: "Tarif horaire artisan : la formule sur les heures facturables, l'effet Smic et gazole de novembre 2026, et les chantiers que vous pouvez perdre." },
    { date: "2026-11-26", title: "Trade Pricing 2026: Set an Hourly Rate That Holds Margin", lang: "en", slug: "/en/trade-pricing-2026-hourly-rate-that-holds-margin.html", tag: "Contractors", cat: "artisans", min: 7, desc: "Trade pricing in 2026: a billable-hour rate formula using BLS data, fuel surcharge math, and how many jobs you can lose after raising prices." },
    // Ven 27 — Tech & outils
    { date: "2026-11-27", title: "Calendrier éditorial SaaS : Notion, Airtable ou tableur ?", lang: "fr", slug: "/fr/calendrier-editorial-saas-notion-airtable-tableur-2026.html", tag: "Marketing SaaS", cat: "saas", min: 8, desc: "Calendrier éditorial SaaS : coût de Notion, Airtable et Google Sheets pour 6 personnes, limites des offres gratuites et seuil de rentabilité (nov. 2026)." },
    { date: "2026-11-27", title: "SaaS Content Calendar: Notion vs Airtable vs Sheets", lang: "en", slug: "/en/saas-content-calendar-notion-vs-airtable-vs-sheets-2026.html", tag: "SaaS Marketing", cat: "saas", min: 7, desc: "Content calendar costs for a six-person SaaS team: Notion, Airtable and Google Sheets seat math, free-plan limits and break-even hours (November 2026)." },
    // Sam 28 — Business
    { date: "2026-11-28", title: "Augmenter ses prix en micro : le piège du seuil de TVA", lang: "fr", slug: "/fr/augmenter-prix-micro-entreprise-seuil-tva-2026.html", tag: "Prix", cat: "artisans", min: 8, desc: "Hausse de 20 % en micro-entreprise : combien de chantiers perdre sans gagner moins, et ce que change le seuil de TVA de 37 500 €. Calculs et message." },
    { date: "2026-11-28", title: "1099 Rate vs W-2 Salary: The 2027 Math", lang: "en", slug: "/en/1099-rate-vs-w2-salary-2027-math.html", tag: "Pricing", cat: "artisans", min: 6, desc: "What 1099 hourly rate matches a $60k, $90k or $120k W-2 salary? Worked 2027 math on payroll tax, health premiums, billable hours, plus a quote template." },
    // Dim 29 — Réseaux sociaux → MayaPilot
    { date: "2026-11-29", title: "Quand publier sur LinkedIn : 4 études, aucun accord", lang: "fr", slug: "/fr/quand-publier-linkedin-saas-b2b-etudes-test-2026.html", tag: "LinkedIn", cat: "saas", min: 8, desc: "Quand publier sur LinkedIn pour un SaaS B2B ? Quatre études se contredisent : voici leurs horaires, leurs limites et le calcul pour tester le vôtre." },
    { date: "2026-11-29", title: "Best Time to Post on LinkedIn for SaaS: Test Your Own", lang: "en", slug: "/en/best-time-to-post-linkedin-b2b-saas-test-2026.html", tag: "LinkedIn", cat: "saas", min: 8, desc: "Best time to post on LinkedIn for B2B SaaS: four 2026 benchmarks disagree. See the US time zone math and how many posts it takes to test yours." },

    // ── SEMAINE 49 (30 nov–6 déc) ────────────────────────────────────────────
    // Lun 30 — Airbnb → residencemanager.online
    { date: "2026-11-30", title: "Check-in autonome Airbnb : ce que change le 20 novembre", lang: "fr", slug: "/fr/check-in-autonome-airbnb-boite-a-cles-regle-20-novembre-2026.html", tag: "Gestion locative", cat: "hotes", min: 8, desc: "Check-in autonome Airbnb après le 20 novembre 2026 : appli imposée interdite, boîte à clés en copropriété, fiche de police et seuil de rentabilité à 287 €." },
    { date: "2026-11-30", title: "Airbnb Self Check-In After Nov. 20: What You Can Require", lang: "en", slug: "/en/airbnb-self-check-in-rules-november-20-smart-lock-math-2026.html", tag: "Airbnb", cat: "hotes", min: 6, desc: "Airbnb self check-in after Nov. 20, 2026: required apps and ID uploads are restricted. What to change this week and when a $299 keypad lock pays off." },
    { date: "2026-12-01", title: "Fin du cuivre au 31 janvier 2027 : garder vos appels", lang: "fr", slug: "/fr/fin-du-cuivre-31-janvier-2027-artisan-garder-numero-fixe.html", tag: "Téléphonie pro", cat: "artisans", min: 8, desc: "Artisans : vérifiez si votre ligne cuivre s'arrête le 31 janvier 2027, gardez votre numéro fixe, évitez la coupure et chiffrez le coût des appels perdus." },
    { date: "2026-12-01", title: "FCC Text Opt-Out Rule: What Contractors Must Change Now", lang: "en", slug: "/en/fcc-text-opt-out-rules-november-25-2026-contractors.html", tag: "SMS compliance", cat: "artisans", min: 7, desc: "The FCC's new text and robocall opt-out rule took effect Nov. 25, 2026. What contractors must change: STOP words, 10-day deadline, templates and exposure." },
    { date: "2026-12-01", title: "STR Loophole 2026: Is 100% Bonus Depreciation Worth It?", lang: "en", slug: "/en/str-loophole-2026-bonus-depreciation-cost-segregation-math.html", tag: "Taxes", cat: "hotes", min: 6, desc: "100% bonus depreciation is permanent for rentals acquired after Jan. 19, 2025: the math on a $500,000 Airbnb, the 3 conditions and the Dec. 31 deadline.", modified: "2026-12-23" },
    { date: "2026-12-01", title: "Contractor Deposit Limits by State: What You Can Ask", lang: "en", slug: "/en/contractor-deposit-limits-by-state-2026.html", tag: "Contracts", cat: "artisans", min: 5, desc: "California caps a contractor's deposit at $1,000 or 10%; Maryland, Massachusetts and Pennsylvania allow one-third. Statutes, a $48,000 example and a schedule." },
    { date: "2026-12-01", title: "Logiciel conciergerie Airbnb : lequel selon vos logements", lang: "fr", slug: "/fr/logiciel-conciergerie-airbnb-prix-nombre-de-logements-2026.html", tag: "Outils", cat: "hotes", min: 7, desc: "Logiciel de gestion de location courte durée : prix lus le 1er décembre 2026 pour 1, 3 et 10 logements, ce qu'Airbnb fait déjà gratuitement et le seuil de rentabilité." },
    { date: "2026-12-01", title: "Airbnb Cleaning App: What Turnover Software Costs", lang: "en", slug: "/en/airbnb-cleaning-app-turnover-software-cost-2026.html", tag: "Tools", cat: "hotes", min: 6, desc: "Airbnb cleaning and turnover apps compared on their own pricing pages (Dec. 1, 2026): cost at 1, 3 and 10 listings, what Airbnb does free, and the break-even." },
    { date: "2026-12-01", title: "Community manager SaaS : fondateur, freelance ou IA ?", lang: "fr", slug: "/fr/community-manager-saas-fondateur-freelance-agence-ou-ia-cout-2026.html", tag: "Réseaux sociaux", cat: "saas", min: 5, desc: "Réseaux sociaux d'un petit SaaS : coût réel du fondateur, d'un freelance (140 € par jour selon Codeur, nov. 2026), d'une agence ou d'un outil, avec la grille de choix." },
    { date: "2026-12-01", title: "SaaS Social Media: Founder, Freelancer or AI Tool?", lang: "en", slug: "/en/saas-social-media-manager-founder-freelancer-agency-ai-cost-2026.html", tag: "Social media", cat: "saas", min: 5, desc: "Who should run a small SaaS's social media? The real monthly cost of the founder, a freelancer ($14 to $35 an hour on Upwork), an agency or an AI tool, with a decision grid." },
    { date: "2026-12-02", title: "Rendement net d'un meublé : le calcul avant d'acheter", lang: "fr", slug: "/fr/rendement-net-meuble-calcul-avant-achat-lyon-aix-montpellier-2026.html", tag: "Investissement", cat: "hotes", min: 8, desc: "Studio meublé de 30 m² : rendement brut 5,1 %, net 3,6 % à Lyon, cash-flow de −299 € par mois. Le calcul sur trois villes avec taux, loyers et fiscalité de 2026." },
    { date: "2026-12-02", title: "Short-Term Rental Break-Even at 7.21% Mortgage Rates", lang: "en", slug: "/en/short-term-rental-break-even-7-percent-mortgage-350k-600k-900k-2026.html", tag: "Investing", cat: "hotes", min: 6, desc: "At a 7.21% rate a $600,000 vacation rental needs $66,163 in bookings to break even, 1.4x AirDNA's October average. Break-even math for $350K, $600K and $900K." },
    { date: "2026-12-03", title: "Avis Google artisan : combien en faut-il et ce qui change", lang: "fr", slug: "/fr/avis-google-artisan-combien-en-faut-il-regles-2026.html", tag: "Avis Google", cat: "artisans", min: 8, desc: "Avis Google artisan : combien d'avis à 5 étoiles pour passer de 4,4 à 4,6, les 4 règles Google changées fin 2026 et ce que risque un faux avis en France." },
    { date: "2026-12-03", title: "Contractor Markup vs Margin: 2026 Pricing After Cost Spikes", lang: "en", slug: "/en/contractor-markup-vs-margin-2026-material-prices.html", tag: "Pricing", cat: "artisans", min: 6, desc: "A 25% markup is a 20% margin, below the 23.6% overhead NAHB reports for remodelers. Markup table, worked example and a price clause for 2026 material costs." },
    { date: "2026-12-04", title: "Trafic non-marque SaaS : mesurer ce que rapporte le contenu", lang: "fr", slug: "/fr/trafic-non-marque-saas-search-console-roi-contenu-2026.html", tag: "Marketing SaaS", cat: "saas", min: 7, desc: "Retirer les clics de marque change le ROI d'un blog SaaS : de 3,4 à 9,7 mois dans notre exemple. Le filtre est dans l'API Search Console depuis le 16 nov. 2026." },
    { date: "2026-12-04", title: "Ahrefs vs Semrush for a Small SaaS: 3-Month Cost", lang: "en", slug: "/en/ahrefs-vs-semrush-small-saas-3-month-cost-2026.html", tag: "SaaS Marketing", cat: "saas", min: 6, desc: "Ahrefs Lite costs $507 and Semrush SEO $552 for two seats over three months (Dec. 2026 list prices). Credit caps, AI tracking and when free Search Console is enough." },
    { date: "2026-12-04", title: "Taxe de séjour 2027 : barème officiel, surtaxe régionale retirée", lang: "fr", slug: "/fr/taxe-de-sejour-2027-bareme-surtaxe-regionale.html", tag: "Fiscalité", cat: "hotes", min: 7, desc: "Le barème 2027 de la taxe de séjour reste celui de 2026 (de 0,20 € à 4,90 €). Votre commune peut monter son tarif ; la surtaxe régionale de 30 % votée au Sénat a été retirée le 11 décembre." },
    { date: "2026-12-05", title: "Facture électronique artisan, que risquez-vous au 1er janvier ?", lang: "fr", slug: "/fr/facture-electronique-micro-entreprise-artisan-sanctions-2027.html", tag: "Facturation", cat: "artisans", min: 8, desc: "Facture électronique : rien de nouveau au 1er janvier 2027. Sans plateforme agréée, mise en demeure puis 500 € ; 50 € par facture dès sept. 2027." },
    { date: "2026-12-05", title: "1099-NEC for 2026: $2,000 Threshold, Due Feb. 1, 2027", lang: "en", slug: "/en/1099-nec-2000-threshold-contractors-file-by-february-1-2027.html", tag: "Taxes", cat: "artisans", min: 6, desc: "2026 1099-NEC threshold: $2,000, due Feb. 1, 2027. E-filing runs through IRIS, and a TCC can take 45 days. Penalties: $60 to $340." },
    { date: "2026-12-06", title: "Quel format de post LinkedIn pour un SaaS en 2026 ? Les études comparées", lang: "fr", slug: "/fr/format-post-linkedin-saas-document-carrousel-video-etudes-2026.html", tag: "LinkedIn", cat: "saas", min: 6, desc: "Documents et carrousels devant, liens derniers : Socialinsider (2,45 M de posts) et Metricool (673 658 posts) comparés, avec un calcul de mix à refaire." },
    { date: "2026-12-06", title: "Do SaaS Founders and Employees Have to Disclose on LinkedIn? The FTC's Answers", lang: "en", slug: "/en/saas-founder-employee-linkedin-posts-ftc-disclosure-rules-2026.html", tag: "FTC rules", cat: "saas", min: 6, desc: "FTC rules for LinkedIn posts by SaaS founders, employees and paid creators: when to disclose, the 2024 testimonial rule, and a policy to copy." },
    { date: "2026-12-07", title: "Short-term rental occupancy: the wrong number to track", lang: "en", slug: "/en/short-term-rental-occupancy-wrong-metric-revenue-per-night-2026.html", tag: "Occupancy", cat: "hotes", min: 4, desc: "US occupancy was 55.4% in October 2026; AirDNA estimates 57.3% for the year. Net revenue per available night after fees and cleaning ranks listings better." },
    { date: "2026-12-07", title: "CFE pas payée au 15 décembre : que faire, combien ça coûte", lang: "fr", slug: "/fr/cfe-qui-paie-avant-15-decembre-2026.html", tag: "Fiscalité", cat: "hotes", min: 3, desc: "CFE 2026 en retard : majoration de 5 %, puis intérêt de 0,20 % par mois à partir de janvier. Exemple chiffré, paiement en ligne, délai et remise." },
    { date: "2026-12-11", title: "Fin du régime simplifié de TVA au 1er janvier 2027 : CA3 et acomptes", lang: "fr", slug: "/fr/fin-regime-simplifie-tva-1er-janvier-2027-artisan-ca3-acomptes.html", tag: "TVA", cat: "artisans", min: 4, desc: "Le régime simplifié de TVA disparaît le 1er janvier 2027 : bascule automatique au réel normal, CA3 trimestrielle sous 1 M€, pas d'acomptes en 2027 pour un exercice civil. Exemple chiffré." },
    { date: "2026-12-11", title: "Combien d'appels manqués faut-il récupérer pour qu'un assistant vocal d'artisan soit rentable", lang: "fr", slug: "/fr/appel-manque-artisan-assistant-vocal-ia-seuil-rentabilite-2026.html", tag: "Appels manqués", cat: "artisans", min: 6, desc: "Un assistant vocal à 119 € par mois sans engagement annuel se rentabilise à 2 ou 3 appels récupérés si le chantier vaut des centaines d'euros." },
    { date: "2026-12-11", title: "Jobber's AI Receptionist bills by conversation, so count yours before the 100th", lang: "en", slug: "/en/jobber-ai-receptionist-conversation-count-99-dollar-plan-100-limit-2026.html", tag: "Missed calls", cat: "artisans", min: 5, desc: "Jobber's AI Receptionist costs $99 a month for 100 conversations, then $0.79 each. Plan prices and the jobs needed to break even." },
    { date: "2026-12-11", title: "Peut-on interdire Airbnb en copropriété ? Oui, à deux tiers", lang: "fr", slug: "/fr/interdire-airbnb-copropriete-vote-deux-tiers-conseil-constitutionnel-2026.html", tag: "Réglementation", cat: "hotes", min: 5, desc: "Interdire Airbnb : majorité des copropriétaires et deux tiers des voix, avec une clause d'habitation bourgeoise. Validé le 19 mars 2026." },
    { date: "2026-12-11", title: "Does Airbnb collect lodging tax for you? Not all of it", lang: "en", slug: "/en/airbnb-lodging-tax-host-still-owes-texas-illinois-direct-bookings-2026.html", tag: "Taxes", cat: "hotes", min: 4, desc: "Airbnb collects some lodging taxes, not all, and none on direct bookings. Texas state and city tax, Illinois rules, a worked example and a checklist." },
    { date: "2026-12-11", title: "Numéro d'enregistrement meublé de tourisme : pas avant 2027", lang: "fr", slug: "/fr/numero-enregistrement-meuble-tourisme-teleservice-national-premier-trimestre-2027.html", tag: "Réglementation", cat: "hotes", min: 4, desc: "Le téléservice national d'enregistrement des meublés de tourisme n'ouvrira qu'au premier trimestre 2027, selon la DGE (26 nov. 2026). Ce que le loueur fait d'ici là." },
    { date: "2026-12-11", title: "Will Airbnb hosts get a 1099-K for 2026? The $20,000 test", lang: "en", slug: "/en/form-1099-k-airbnb-vrbo-hosts-20000-200-transactions-2026.html", tag: "Taxes", cat: "hotes", min: 5, desc: "Airbnb's 2026 1099-K test is over $20,000 and 200 transactions, with lower limits in some states. What to report if no form comes." },
    { date: "2026-12-11", title: "Sous-traiter des travaux aidés en 2027, faut-il être RGE ?", lang: "fr", slug: "/fr/sous-traiter-travaux-aides-2027-entreprise-principale-rge-facturation.html", tag: "RGE", cat: "artisans", min: 6, desc: "Au 1er janvier 2027, l'entreprise qui facture des travaux aidés sous-traités doit être qualifiée. Qui est visé, calcul d'amortissement d'une qualification, sanctions." },
    { date: "2026-12-11", title: "What an Angi lead costs per job, and the close rate that breaks even", lang: "en", slug: "/en/angi-leads-cost-per-job-close-rate-break-even-2026.html", tag: "Lead costs", cat: "artisans", min: 5, desc: "Angi publishes no lead price. The break-even close rate for a $30 to $300 lead, the $287.99 fee, shared-lead complaints, FTC findings and a renewal rule." },
    { date: "2026-12-11", title: "Quels e-mails envoyer pendant l'essai gratuit d'un SaaS ?", lang: "fr", slug: "/fr/emails-essai-gratuit-saas-cnil-prospection-ou-service-2026.html", tag: "Marketing SaaS", cat: "saas", min: 5, desc: "Essai gratuit SaaS : bienvenue et mot de passe sont des e-mails de service, une offre est de la prospection (CNIL, 10 juin 2026). Sanctions : 20 000 € au plus." },
    { date: "2026-12-11", title: "Is a Paid G2 Plan Worth It for a Small SaaS in 2026?", lang: "en", slug: "/en/g2-paid-plan-worth-it-small-saas-reviews-2026.html", tag: "SaaS Marketing", cat: "saas", min: 5, desc: "G2 Starter: $2,999 in year one, typically $6,000 a year after. Break-even math, the $100 review incentive cap, and what the free plan covers." },
    { date: "2026-12-12", title: "Facture payée à 60 jours : la trésorerie que ça immobilise", lang: "fr", slug: "/fr/facture-payee-60-jours-tresorerie-artisan-calcul-2026.html", tag: "Trésorerie", cat: "artisans", min: 5, desc: "72 000 € de chiffre d'affaires à 60 jours de délai bloquent 11 836 € de trésorerie, contre 5 918 € à 30 jours. Calcul, pénalités 2026 (12,40 %) et limites." },
    { date: "2026-12-12", title: "Estimated Tax Due Jan 15, 2027: Sole Proprietor Cash Math", lang: "en", slug: "/en/sole-proprietor-estimated-tax-jan-15-2027-cash-math.html", tag: "Cash flow", cat: "artisans", min: 5, desc: "The last 2026 estimated payment is due Jan. 15, 2027. See the 90%/100% safe harbor, or file and pay in full by Feb. 1 and skip it." },
    { date: "2026-12-13", title: "Quel taux d'engagement viser sur Instagram, 5,5 % ou 0,45 % ?", lang: "fr", slug: "/fr/taux-engagement-benchmark-buffer-socialinsider-saas-b2b-2026.html", tag: "Mesure", cat: "saas", min: 4, desc: "Buffer donne 5,5 % sur Instagram, Socialinsider 0,45 % : mêmes plateformes, formules différentes. Comment lire ces benchmarks et fixer un repère fiable." },
    { date: "2026-12-13", title: "What LinkedIn's AI Comment Crackdown Means for SaaS Founders", lang: "en", slug: "/en/linkedin-ai-comment-crackdown-saas-founders-reply-plan-2026.html", tag: "LinkedIn", cat: "saas", min: 4, desc: "LinkedIn re-ranks suspected AI comments (>20% fewer views in tests, Nov. 15, 2026). What is confirmed, what is not, and a 66-minute weekly reply budget." },
    { date: "2026-12-14", title: "Quelles nuitées espérer hors été avec un meublé de tourisme ?", lang: "fr", slug: "/fr/nuitees-meuble-tourisme-hors-ete-insee-occitanie-pays-de-la-loire-2026.html", tag: "Rentabilité", cat: "hotes", min: 4, desc: "INSEE : 60 % des nuitées d'Occitanie en juillet-août, 60 % hors été en Pays de la Loire. Le seuil en nuitées vendues, calculé zone par zone." },
    { date: "2026-12-14", title: "Will your Airbnb earn 4.1% more in 2027?", lang: "en", slug: "/en/airdna-2027-outlook-airbnb-income-forecast-one-home-net-math.html", tag: "Profitability", cat: "hotes", min: 5, desc: "AirDNA forecasts U.S. RevPAR +4.1% for 2027, but the same home gains about 2.9%. Worked net math: $72 a month after 3.7% cost inflation." },
    { date: "2026-12-15", title: "Faut-il emprunter pour financer de l'IA quand on est artisan ?", lang: "fr", slug: "/fr/pret-garanti-ia-artisan-faut-il-emprunter-osez-l-ia-2027.html", tag: "IA & PME", cat: "artisans", min: 5, desc: "Prêt garanti « Osez l'IA » : 130 M€ de prêts de 2 à 5 ans dès 2027. Mensualités à 5 % et seuil de chantiers à récupérer pour un artisan du bâtiment." },
    { date: "2026-12-15", title: "Under 10% of construction firms use AI. Does yours need to?", lang: "en", slug: "/en/do-contractors-need-ai-census-construction-under-10-percent-2026.html", tag: "AI & small business", cat: "artisans", min: 4, desc: "Census data put AI use in construction under 10%. A three-number test and Jobber's $99-per-100-conversations price show when an AI add-on pays for a contractor." },
    { date: "2026-12-16", title: "LMNP 2027, le 49.3 applique le plafond aux anciens loueurs", lang: "fr", slug: "/fr/lmnp-budget-2027-49-3-plafond-10000-euros-anciens-loueurs.html", tag: "Fiscalité", cat: "hotes", min: 4, desc: "LMNP 2027 : le texte du 49.3 plafonne l'amortissement à 10 000 € (5 000 € en meublé de tourisme), même pour les locations déjà en cours. Calcul et exemples.", modified: "2026-12-23" },
    { date: "2026-12-16", title: "Do Airbnb hosts need to send a 1099 to their cleaner?", lang: "en", slug: "/en/airbnb-host-1099-nec-cleaner-2000-threshold-2026.html", tag: "Taxes", cat: "hotes", min: 4, desc: "Run your rental for profit and pay a cleaner $2,000 or more by check or bank transfer in 2026? A 1099-NEC is likely due Feb. 1, 2027. Card payments don't count." },
    { date: "2026-12-17", title: "Devis 2027 : comment réviser vos prix quand les matériaux montent", lang: "fr", slug: "/fr/devis-2027-clause-revision-prix-artisan-index-bt01.html", tag: "Tarifs", cat: "artisans", min: 4, desc: "Matériaux du BT01 en hausse de 4,6 % selon la FFB : quelle clause mettre sur un devis d'artisan, quel index choisir et ce que coûte un prix figé.", modified: "2026-12-23" },
    { date: "2026-12-17", title: "Local Services Ads are moving to Google Ads: what to do", lang: "en", slug: "/en/local-services-ads-moving-to-google-ads-contractor-checklist-2026.html", tag: "Visibility", cat: "artisans", min: 4, desc: "Google is moving Local Services Ads into Google Ads. Save your reports, check the daily budget and set a cost-per-lead ceiling before your date." },
    { date: "2026-12-18", title: "Mesure d'audience d'un SaaS sans bandeau cookies : ce que la CNIL exempte vraiment", lang: "fr", slug: "/fr/mesure-audience-saas-sans-bandeau-cookies-cnil-matomo-plausible-2026.html", tag: "Mesure", cat: "saas", min: 6, desc: "Ce que la CNIL dispense de consentement, ce que change le mandat du Conseil de l'UE du 21 oct. 2026, et le coût d'un bandeau en inscriptions perdues, chiffré.", modified: "2026-12-23" },
    { date: "2026-12-18", title: "ChatGPT Traffic to a SaaS Site: What Three Studies Measure, and How to Count It in GA4", lang: "en", slug: "/en/chatgpt-traffic-saas-ga4-ai-assistant-channel-conversion-studies-2026.html", tag: "Measurement", cat: "saas", min: 4, desc: "GA4's AI Assistant channel undercounts. Orbit, Leadfeeder and Clarity measure different things. A 4.2x conversion rate on 0.5% of traffic is 2% of leads." },
    { date: "2026-12-19", title: "Que reste-t-il à un artisan en micro après ses frais ?", lang: "fr", slug: "/fr/artisan-micro-entreprise-net-apres-frais-cotisations-impot-2027.html", tag: "Statut", cat: "artisans", min: 5, desc: "Artisan en micro : 21,2 % de cotisations sur le CA et 50 % d'abattement. À 50 000 € et 60 % de frais, il reste 7 926 €. Calcul pour 9 cas et barème 2027." },
    { date: "2026-12-19", title: "How Many Customers Can You Lose After a Price Increase?", lang: "en", slug: "/en/contractor-price-increase-break-even-customer-loss-2026.html", tag: "Pricing", cat: "artisans", min: 5, desc: "At a 31% margin, a 10% raise breaks even until you lose 24.4% of jobs. Formula, a $10,000 job after AGC's 11.5% input jump, and what to track.", modified: "2026-12-23" },
    { date: "2026-12-20", title: "Faut-il poster sur Threads quand on édite un SaaS B2B ?", lang: "fr", slug: "/fr/threads-saas-b2b-france-algorithme-meta-7-decembre-2026.html", tag: "Réseaux sociaux", cat: "saas", min: 5, desc: "Meta a détaillé le 7 décembre comment Threads recommande les posts. Ce que dit le texte, 3,15 millions de comptes en France, un test de 6 semaines." },
    { date: "2026-12-20", title: "What X's Dec. 15 Algorithm Update Means for a SaaS Founder", lang: "en", slug: "/en/x-algorithm-open-source-dec-15-2026-saas-founder-quote-video-not-interested-weights.html", tag: "Social media", cat: "saas", min: 4, desc: "X changed three ranking weights in its public code on Dec. 15. What the commit shows, the math on a quote versus a tap, and a rule for 30 minutes a week." },
    { date: "2026-12-21", title: "Location au ski : janvier réservé à 35 % entre particuliers", lang: "fr", slug: "/fr/reservations-ski-2027-meubles-particuliers-janvier-fevrier.html", tag: "Occupation", cat: "hotes", min: 4, desc: "Ski 2027 : les meublés loués entre particuliers sont réservés à 35 % en janvier, contre 60 % en agence. Semaine par semaine, où baisser le prix et où le tenir." },
    { date: "2026-12-21", title: "Can Airbnb hosts require a rental agreement in 2026?", lang: "en", slug: "/en/airbnb-rental-agreement-rules-hosts-2026.html", tag: "Hosting Rules", cat: "hotes", min: 4, desc: "Mostly no for Airbnb bookings made since Nov. 20, 2026. Contracts are allowed for law, HOA or insurer rules, optional amenities, 28+ nights and Luxe." },
    { date: "2026-12-22", title: "Housecall Pro After the 50% Promo: What Month 4 Costs and the Jobs That Cover It", lang: "en", slug: "/en/housecall-pro-pricing-month-4-cost-promo-ends-break-even-2026.html", tag: "Software pricing", cat: "artisans", min: 5, desc: "Housecall Pro's 50% offer lasts 3 months, then Essentials goes from $94.50 to $189. Year-one cost, card fees, CSR AI add-on and the break-even in jobs and hours.", modified: "2026-12-23" },
    { date: "2026-12-22", title: "Devis non signé : l'artisan a-t-il le droit de rappeler le client depuis le 11 août 2026 ?", lang: "fr", slug: "/fr/devis-non-signe-rappeler-client-demarchage-telephonique-artisan-11-aout-2026.html", tag: "Réglementation", cat: "artisans", min: 5, desc: "Depuis le 11 août 2026, démarcher par téléphone exige un consentement. Ce que l'artisan peut faire pour relancer un devis, les créneaux, les preuves et les sanctions." },
    { date: "2026-12-23", title: "Un crédit à 3,66 % exige un loyer de 9 % du prix", lang: "fr", slug: "/fr/credit-immobilier-3-66-loyer-autofinancement-meuble-2026.html", tag: "Investissement locatif", cat: "hotes", min: 5, desc: "Taux moyen à 3,66 % en novembre 2026 : sur un bien à 150 000 € emprunté à 100 %, le loyer d'équilibre est de 1 141 € par mois, calcul et hypothèses à refaire." },
    { date: "2026-12-23", title: "STR Material Participation: Which Hours Count in Court", lang: "en", slug: "/en/str-material-participation-hours-tax-court-mirch-2026.html", tag: "Taxes", cat: "hotes", min: 5, desc: "Short-term rental material participation: the 100-hour test compares you with your cleaner, and the Tax Court rejected a log built on standard blocks of hours." },
    { date: "2026-12-24", title: "Quel chantier refuser en 2026 : le calcul de la marge par heure", lang: "fr", slug: "/fr/refuser-chantier-marge-par-heure-artisan-2026.html", tag: "Tarifs", cat: "artisans", min: 6, desc: "28 % des artisans du bâtiment voient leurs marges baisser (CAPEB, T3 2026). Le calcul de la marge par heure pour trier les chantiers à prendre ou à refuser." },
    { date: "2026-12-24", title: "How Long Should a Remodeling Estimate Stay Valid in 2026?", lang: "en", slug: "/en/remodeling-estimate-validity-input-costs-8-6-percent-2026.html", tag: "Pricing", cat: "artisans", min: 5, desc: "Remodeling input prices rose 8.6% in a year (NAHB, Q3 2026). What that costs on a $24,000 job, by start delay, and the estimate terms that protect your margin." },
    { date: "2026-12-25", title: "Customer.io Flex After Essentials: What 5,000 Profiles Cost in 2026", lang: "en", slug: "/en/customer-io-flex-pricing-small-saas-cost-per-profile-2026.html", tag: "Marketing SaaS", cat: "saas", min: 5, desc: "Customer.io swapped its $100 Essentials plan for Flex on Dec. 14, 2026. At 5,000 active profiles the bill is $141.50; below 3,200 it is cheaper. The math." },
    { date: "2026-12-25", title: "Brevo : le Starter à 7 € coûte plus cher que le Standard à 15 €", lang: "fr", slug: "/fr/brevo-starter-standard-logo-prix-reel-saas-2026.html", tag: "Marketing SaaS", cat: "saas", min: 6, desc: "Brevo Starter 7 € ou Standard 15 € ? Avec l'option sans logo à 8,10 €, le Starter revient à 15,10 €. Calcul sur 3 et 12 mois, crédits à 30 €, règle de choix." },
    { date: "2026-12-26", title: "L’ANTS refuse votre fichier de plus de 1 Mo ? Comment faire passer la carte grise d’un utilitaire", lang: "fr", slug: "/fr/ants-document-trop-lourd-1-mo-carte-grise-utilitaire-artisan.html", tag: "Démarches", cat: "artisans", min: 5, desc: "L’ANTS refuse les fichiers de plus de 1 Mo. Comment réduire un scan sans le rendre illisible, quels papiers pour l’utilitaire d’un artisan, et sous quel délai.", extra: true },
    { date: "2026-12-26", title: "Un bénéfice de 45 000 € laisse 29 000 € à l'artisan, pas 45 000", lang: "fr", slug: "/fr/artisan-benefice-45000-euros-reste-cotisations-impot-emprunt-2027.html", tag: "Trésorerie", cat: "artisans", min: 5, desc: "Artisan au réel : à 45 000 € de bénéfice, il reste 29 081 € après cotisations, impôt et emprunt. Calcul à 25 000, 45 000 et 70 000 €, taux Urssaf 2026." },
    { date: "2026-12-26", title: "Section 179 Moves Profit, Not Cash: A $30,000 Tool in Year Two", lang: "en", slug: "/en/schedule-c-profit-vs-cash-section-179-equipment-loan-2027.html", tag: "Cash flow", cat: "artisans", min: 3, desc: "A $30,000 financed tool expensed in year one: Schedule C profit reads $57,784, then $88,206. Same cash, $9,026 more federal tax. Math at $50K, $90K, $150K." },
    { date: "2026-12-27", title: "Tenir trois comptes sociaux quand on édite un SaaS : le temps avant l'outil", lang: "fr", slug: "/fr/tenir-trois-comptes-sociaux-saas-temps-par-semaine-metricool-calcul-2026.html", tag: "Réseaux sociaux", cat: "saas", min: 5, desc: "Trois comptes, 7 posts par semaine : 124 minutes si l'on décline une idée, 84 si on réécrit. Avec les paliers Metricool lus en euros, le calcul pour décider." },
    { date: "2026-12-27", title: "Do Links Hurt LinkedIn Reach? Buffer's 3.1M-Post Study", lang: "en", slug: "/en/linkedin-link-preview-card-impressions-buffer-3-million-posts-saas-founder-2026.html", tag: "LinkedIn", cat: "saas", min: 5, desc: "Buffer's Dec. 21 study of 3.1 million LinkedIn link posts: cards cut impressions 28%, plain URLs 16%. Limits, and a four-week test for a SaaS founder." },
    { date: "2026-12-27", title: "TVA non applicable en 2027 : que mettre à la place de l’article 293 B ?", lang: "fr", slug: "/fr/tva-non-applicable-2027-mention-facture-293-b-cibs.html", tag: "Facturation", cat: "artisans", min: 3, desc: "Au 1er janvier 2027, la franchise de TVA passe à l’article L. 233-3 du CIBS. La mention à écrire, celle à éviter, et jusqu’à quand garder 293 B.", extra: true },
    { date: "2026-12-27", title: "2026 IRS Mileage Rate Changed July 1: How to Split Your Log", lang: "en", slug: "/en/2026-irs-mileage-rate-two-rates-july-1-contractor-log.html", tag: "Taxes", cat: "artisans", min: 3, desc: "The 2026 business mileage rate is 72.5 cents through June 30 and 76 cents from July 1. How contractors split the log and rebuild a missing reading.", extra: true },
    { date: "2026-12-28", title: "Frais Airbnb de 15,5 % et plafond micro-BIC à surveiller", lang: "fr", slug: "/fr/frais-airbnb-15-5-seuil-micro-bic-15000-prix-a-afficher-2026.html", tag: "Rentabilité", cat: "hotes", min: 5, desc: "Pour garder le même net après les frais Airbnb de 15,5 %, il faut afficher 14,8 % de plus : le calcul et l'effet sur le plafond micro-BIC de 15 000 €." },
    { date: "2026-12-28", title: "Hillsborough County STR registry: $200 and a one-hour rule", lang: "en", slug: "/en/hillsborough-county-short-term-rental-registry-200-one-hour-rule-jan-1-2027.html", tag: "Management", cat: "hotes", min: 4, desc: "Hillsborough County's short-term rental registry starts Jan. 1, 2027: $200 a year plus a contact who can reach the house in an hour. The cost math for hosts." },
    { date: "2026-12-29", title: "Devis pompe à chaleur : le tri à faire avant le 31 décembre", lang: "fr", slug: "/fr/devis-pompe-a-chaleur-arrete-8-decembre-2026-maprimerenov-cee-31-decembre.html", tag: "Devis et aides", cat: "artisans", min: 6, desc: "Arrêté du 8 décembre 2026 : un dossier MaPrimeRénov' déposé avant le 1er janvier exclut le nouveau barème CEE. Trier vos devis de pompe à chaleur en attente." },
    { date: "2026-12-29", title: "Should Contractors Opt Out of ChatGPT Dots Calls Yet?", lang: "en", slug: "/en/chatgpt-dots-calling-contractors-call-log-opt-out-ai-receptionist-limits-2026.html", tag: "AI and phones", cat: "artisans", min: 4, desc: "OpenAI is testing ChatGPT dots that phone businesses. Before opting out or buying an AI receptionist, log 14 days of calls: the sheet and the overage math." },
    { date: "2026-12-30", title: "LMNP 2027 : le plafond de 10 000 € ne mord presque jamais, le taux de 2,5 % si", lang: "fr", slug: "/fr/lmnp-plafond-amortissement-2027-trois-cas-chiffres-decision-conseil-constitutionnel.html", tag: "Fiscalité", cat: "hotes", min: 6, desc: "Loi de finances 2027 : amortissement meublé limité à 2,5 % (1,5 % tourisme). Trois cas chiffrés, fin du report, décision du Conseil constitutionnel attendue." },
    { date: "2026-12-30", title: "A 1.72 DSCR Can Still Lose You $4,800 a Year on a Short-Term Rental", lang: "en", slug: "/en/dscr-loan-short-term-rental-gross-rent-ratio-cash-flow-math-7-21-percent-2026.html", tag: "Investing", cat: "hotes", min: 4, desc: "DSCR loans count gross rent, not profit. On a $400,000 STR at an assumed 8%, $60,000 of bookings clears 1.72 but loses $4,816 a year. The math and what to ask lenders." },
    { date: "2026-12-31", title: "Cabinet and vanity tariffs hit 50% on January 1. Which of your open quotes are exposed?", lang: "en", slug: "/en/cabinet-vanity-tariff-50-percent-january-1-2027-open-remodeling-quotes.html", tag: "Pricing", cat: "artisans", min: 5, desc: "Section 232 duties on imported kitchen cabinets and vanities double on Jan. 1, 2027. The math on a $35,000 kitchen and what to do with open quotes." },
    { date: "2026-12-31", title: "Votre code APE change le 1er janvier 2027, et un artisan du bâtiment doit le vérifier", lang: "fr", slug: "/fr/code-ape-artisan-batiment-1er-janvier-2027-naf-2025-verifier-corriger.html", tag: "Démarches", cat: "artisans", min: 4, desc: "Le 1er janvier 2027, la NAF 2025 remplace les codes APE, dont 43.99C et 43.34Z éclatés. Où vérifier le vôtre, le code APRM, et comment le corriger en 24 heures." },
    { date: "2027-01-01", title: "Outil de visibilité IA : ce que 79 € par mois achètent", lang: "fr", slug: "/fr/outil-visibilite-ia-saas-qwairy-79-euros-credits-prompts-cout-3-mois.html", tag: "Mesure", cat: "saas", min: 6, desc: "Qwairy Starter : 79 € par mois pour 2 500 crédits, soit 192 prompts suivis chaque semaine ou 28 chaque jour. Le calcul, le coût à 3 mois et le choix." },
    { date: "2027-01-01", title: "Search Console's AI Clicks: What a SaaS Can Actually Read", lang: "en", slug: "/en/search-console-ai-overviews-ai-mode-clicks-dec-1-2026-saas-what-to-measure.html", tag: "Measurement", cat: "saas", min: 5, desc: "Since Dec. 1, 2026 Search Console reports AI Overviews and AI Mode clicks and CTR. What a SaaS can read, what it can't, and a 5-minute share calculation." },
    { date: "2027-01-02", title: "Vos cotisations retenues par la plateforme : que reste-t-il sur le virement ?", lang: "fr", slug: "/fr/cotisations-retenues-plateforme-micro-entrepreneur-1er-janvier-2027-virement.html", tag: "Statuts et cotisations", cat: "artisans", min: 5, desc: "Depuis le 1er janvier 2027, les plateformes retiennent vos cotisations : 1 500 € facturés donnent 1 116 € virés en BNC. Calculs, plafond de TVA et attestation ARE." },
    { date: "2027-01-02", title: "Solo 401(k) or SEP-IRA in 2027? The math", lang: "en", slug: "/en/solo-401k-vs-sep-ira-2027-limits-self-employed-60k-120k-220k-profit.html", tag: "Taxes and status", cat: "artisans", min: 5, desc: "IRS Notice 2026-66 lifts the 2027 deferral to $25,500 and the cap to $75,000. See the SEP vs solo 401(k) math for a self-employed owner at three profit levels." },
  ];

  // ─── HELPERS ──────────────────────────────────────────────────────────────
  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function parseDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function msUntilMidnight() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(9, 0, 0, 0); // next 9 AM Paris
    if (midnight <= now) midnight.setDate(midnight.getDate() + 1);
    return midnight - now;
  }

  function formatCountdown(ms) {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    if (h > 0) return `dans ${h}h${m > 0 ? m + 'min' : ''}`;
    return `dans ${m} min`;
  }

  // ─── CALCULS ──────────────────────────────────────────────────────────────
  const today = todayStr();

  // Streak : combien de jours consécutifs (en remontant depuis aujourd'hui) ont ≥1 article publié
  function computeStreak() {
    const publishedDates = new Set(
      SCHEDULE.filter(a => a.slug !== null && a.date <= today).map(a => a.date)
    );
    let streak = 0;
    let d = new Date();
    for (let i = 0; i < 60; i++) {
      const s = d.toISOString().slice(0, 10);
      if (publishedDates.has(s)) {
        streak++;
      } else if (i > 0) {
        break; // gap → stop
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  // Prochain article à venir (slug === null et date >= today)
  function nextUpcoming() {
    return SCHEDULE
      .filter(a => a.slug === null && a.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))[0] || null;
  }

  // Articles publiés aujourd'hui
  function todayArticles() {
    return SCHEDULE.filter(a => a.date === today && a.slug !== null);
  }

  // Total articles publiés
  function totalPublished() {
    return SCHEDULE.filter(a => a.slug !== null).length;
  }

  // ─── INJECT DOM ──────────────────────────────────────────────────────────
  function inject() {
    const container = document.getElementById('editorial-clock');
    if (!container) return;

    const streak = computeStreak();
    const next = nextUpcoming();
    const todayPub = todayArticles();
    const total = totalPublished();

    // Build next-article label
    let nextHtml = '';
    if (next) {
      const dNext = parseDate(next.date);
      const dNow = new Date();
      dNow.setHours(0, 0, 0, 0);
      const diff = Math.round((dNext - dNow) / 86400000);
      let when = '';
      if (diff === 0) when = `aujourd'hui`;
      else if (diff === 1) when = 'demain';
      else when = `dans ${diff} jours`;

      const langLabel = next.lang === 'fr' ? '🇫🇷' : '🇬🇧';
      nextHtml = `
        <div class="ec-next">
          <span class="ec-label">Prochain article</span>
          <span class="ec-next-when">${when}</span>
          <span class="ec-next-title">${langLabel} ${next.tag} · <em>${next.title}</em></span>
        </div>`;
    }

    // Build today badge
    let todayHtml = '';
    if (todayPub.length > 0) {
      const links = todayPub.map(a =>
        `<a href="${a.slug.replace(/\.html$/, '')}" class="ec-today-link">${a.lang === 'fr' ? '🇫🇷' : '🇬🇧'} ${a.title}</a>`
      ).join('');
      todayHtml = `<div class="ec-today"><span class="ec-new-badge">NOUVEAU</span>${links}</div>`;
    }

    container.innerHTML = `
      <div class="ec-inner">
        <div class="ec-stats">
          <div class="ec-stat">
            <span class="ec-stat-num">${total}</span>
            <span class="ec-stat-label">articles publiés</span>
          </div>
          <div class="ec-stat">
            <span class="ec-stat-num">${streak > 0 ? streak + '🔥' : '0'}</span>
            <span class="ec-stat-label">jours actifs</span>
          </div>
        </div>
        ${todayHtml}
        ${nextHtml}
      </div>`;

    // Live countdown dans le label "quand"
    if (next) {
      const dNext = parseDate(next.date);
      const dNow2 = new Date(); dNow2.setHours(0, 0, 0, 0);
      const diff2 = Math.round((dNext - dNow2) / 86400000);
      if (diff2 === 0) {
        // Update countdown every minute
        const whenEl = container.querySelector('.ec-next-when');
        function tick() {
          if (whenEl) whenEl.textContent = formatCountdown(msUntilMidnight());
        }
        tick();
        setInterval(tick, 60000);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
