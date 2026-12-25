// Editorial-to-tool links. Each association must solve a concrete question raised by the article.
// An omitted article receives no automatic tool box. Review new articles before adding them here.
const ARTICLE_TOOL = {
  'fr/ants-document-trop-lourd-1-mo-carte-grise-utilitaire-artisan': 'pdfcomp',
  'fr/avis-google-artisan-combien-en-faut-il-regles-2026': 'qr',
  'en/contractor-google-reviews-2026-rating-math-policy': 'qr',
  'fr/appel-manque-artisan-assistant-vocal-ia-seuil-rentabilite-2026': 'artisans',
  'fr/augmenter-prix-micro-entreprise-seuil-tva-2026': 'tarif',
  'fr/automatiser-conciergerie-airbnb': 'concierge',
  'fr/calendrier-editorial-saas-notion-airtable-tableur-2026': 'contenu',
  'fr/check-in-autonome-airbnb-boite-a-cles-regle-20-novembre-2026': 'livret',
  'fr/community-manager-saas-fondateur-freelance-agence-ou-ia-cout-2026': 'social',
  'fr/conciergerie-airbnb-ou-seul-seuil-euros-par-heure-2026': 'concierge',
  'fr/facture-payee-60-jours-tresorerie-artisan-calcul-2026': 'lien',
  'fr/fin-du-cuivre-31-janvier-2027-artisan-garder-numero-fixe': 'artisans',
  'fr/format-post-linkedin-saas-document-carrousel-video-etudes-2026': 'social',
  'fr/frequence-publication-saas-linkedin-donnees-2026': 'social',
  'fr/ia-pour-artisans-comment-se-lancer': 'artisans',
  'fr/investir-location-courte-duree-2026': 'hotes',
  'fr/logiciel-conciergerie-airbnb-prix-nombre-de-logements-2026': 'concierge',
  'fr/loi-le-meur-2026-regles-hotes-airbnb-amortissement-lmnp': 'nuits',
  'fr/nuitees-meuble-tourisme-hors-ete-insee-occitanie-pays-de-la-loire-2026': 'hotes',
  'fr/quand-publier-linkedin-saas-b2b-etudes-test-2026': 'social',
  'fr/rendement-net-meuble-calcul-avant-achat-lyon-aix-montpellier-2026': 'hotes',
  'fr/tarif-horaire-artisan-2026-calcul-avant-augmentation': 'tarif',
  'fr/taux-engagement-benchmark-buffer-socialinsider-saas-b2b-2026': 'social',
  'fr/taxe-de-sejour-2027-bareme-surtaxe-regionale': 'sejour',
  'fr/trafic-non-marque-saas-search-console-roi-contenu-2026': 'contenu',
  'en/1099-rate-vs-w2-salary-2027-math': 'tarif',
  'en/ahrefs-vs-semrush-small-saas-3-month-cost-2026': 'contenu',
  'en/ai-for-hvac-plumbing-contractors': 'artisans',
  'en/airbnb-host-concierge-app-2026': 'fees',
  'en/airbnb-host-plateau-3-listings': 'hotes',
  'en/airbnb-self-check-in-rules-november-20-smart-lock-math-2026': 'livret',
  'en/airdna-2027-outlook-airbnb-income-forecast-one-home-net-math': 'hotes',
  'en/best-time-to-post-linkedin-b2b-saas-test-2026': 'social',
  'en/contractor-markup-vs-margin-2026-material-prices': 'marge',
  'en/honest-guide-ai-tools-contractors-2026': 'artisans',
  'en/jobber-ai-receptionist-conversation-count-99-dollar-plan-100-limit-2026': 'artisans',
  'en/linkedin-ai-comment-crackdown-saas-founders-reply-plan-2026': 'social',
  'en/saas-content-calendar-notion-vs-airtable-vs-sheets-2026': 'contenu',
  'en/saas-founder-linkedin-posting-frequency-timing-data-2026': 'social',
  'en/saas-social-media-manager-founder-freelancer-agency-ai-cost-2026': 'social',
  'en/self-manage-airbnb-vs-property-manager-hours-break-even-2026': 'concierge',
  'en/short-term-rental-break-even-7-percent-mortgage-350k-600k-900k-2026': 'hotes',
  'en/short-term-rental-occupancy-wrong-metric-revenue-per-night-2026': 'hotes',
  'en/str-loophole-2026-bonus-depreciation-cost-segregation-math': 'strhours',
  'en/trade-pricing-2026-hourly-rate-that-holds-margin': 'tarif',
  'en/us-short-term-rental-rules-4-checks-before-you-buy-2026': 'hotes',
};

function suggestedTool(slug, lang, available) {
  const clean = String(slug || '').replace(/^\/|\.html$/g, '');
  if (!clean.startsWith(lang + '/')) return null;
  const id = ARTICLE_TOOL[clean];
  return id ? (available || []).find(t => t.id === id && !!t[lang]) || null : null;
}
module.exports = { ARTICLE_TOOL, suggestedTool };
