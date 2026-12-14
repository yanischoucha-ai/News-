// Editorial-to-tool links. Only link when a useful, concrete calculation/action complements the article.
// Paths are normalized without the domain or .html; no geographic/language fallbacks.
const ARTICLE_TOOL = {
  "fr/ia-pour-artisans-comment-se-lancer": "artisans",
  "en/ai-for-hvac-plumbing-contractors": "artisans",
  "fr/investir-location-courte-duree-2026": "hotes",
  "en/airbnb-host-plateau-3-listings": "hotes",
  "en/honest-guide-ai-tools-contractors-2026": "artisans",
  "fr/frequence-publication-saas-linkedin-donnees-2026": "social",
  "en/saas-founder-linkedin-posting-frequency-timing-data-2026": "social",
  "en/us-short-term-rental-rules-4-checks-before-you-buy-2026": "hotes",
  "fr/quand-publier-linkedin-saas-b2b-etudes-test-2026": "social",
  "en/best-time-to-post-linkedin-b2b-saas-test-2026": "social",
  "fr/fin-du-cuivre-31-janvier-2027-artisan-garder-numero-fixe": "artisans",
  "fr/rendement-net-meuble-calcul-avant-achat-lyon-aix-montpellier-2026": "hotes",
  "en/short-term-rental-break-even-7-percent-mortgage-350k-600k-900k-2026": "hotes",
  "en/contractor-markup-vs-margin-2026-material-prices": "marge",
  "fr/trafic-non-marque-saas-search-console-roi-contenu-2026": "contenu",
  "en/ahrefs-vs-semrush-small-saas-3-month-cost-2026": "contenu",
  "fr/format-post-linkedin-saas-document-carrousel-video-etudes-2026": "social",
  "en/saas-founder-employee-linkedin-posts-ftc-disclosure-rules-2026": "social",
  "en/short-term-rental-occupancy-wrong-metric-revenue-per-night-2026": "hotes",
  "fr/appel-manque-artisan-assistant-vocal-ia-seuil-rentabilite-2026": "artisans",
  "en/jobber-ai-receptionist-conversation-count-99-dollar-plan-100-limit-2026": "artisans",
  "en/angi-leads-cost-per-job-close-rate-break-even-2026": "artisans",
  "en/g2-paid-plan-worth-it-small-saas-reviews-2026": "saas",
  "fr/facture-payee-60-jours-tresorerie-artisan-calcul-2026": "lien",
  "fr/taux-engagement-benchmark-buffer-socialinsider-saas-b2b-2026": "social",
  "en/linkedin-ai-comment-crackdown-saas-founders-reply-plan-2026": "social",
  "fr/nuitees-meuble-tourisme-hors-ete-insee-occitanie-pays-de-la-loire-2026": "hotes",
  "en/airdna-2027-outlook-airbnb-income-forecast-one-home-net-math": "hotes"
};
const SUGGESTIONS = [
  [/\/(?:appel-manque|missed-call|ai-receptionist)(?:-|$)/, 'artisans'],
  [/\/(?:markup-vs-margin|taux-de-marge|margin-vs-markup)(?:-|$)/, 'marge'],
  [/\/(?:taxe-de-sejour|tourist-tax)(?:-|$)/, 'sejour'],
  [/\/(?:revenu-net|rendement-net|rental-break-even|rental-occupancy)(?:-|$)/, 'hotes'],
  [/\/(?:publier-linkedin|linkedin-posting|taux-engagement|social-media-manager)(?:-|$)/, 'social'],
  [/\/(?:trafic-non-marque|content-marketing|seo-content)(?:-|$)/, 'contenu'],
  [/\/(?:facture-payee|facture-impayee|late-invoice)(?:-|$)/, 'lien'],
  [/\/(?:airbnb-management-fee|property-management-fee)(?:-|$)/, 'concierge'],
];
function suggestedTool(slug, lang, available) {
  const clean = String(slug || '').replace(/^\/|\.html$/g, '');
  if (!clean.startsWith(lang + '/')) return null;
  let id = ARTICLE_TOOL[clean];
  if (!id) { for (const [pattern, candidate] of SUGGESTIONS) if (pattern.test('/'+clean)) { id = candidate; break; } }
  return (available || []).find(t => t.id === id && !!t[lang]) || null;
}
module.exports = { ARTICLE_TOOL, suggestedTool };
