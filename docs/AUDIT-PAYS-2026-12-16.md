# Audit qualité FR/US — 16 décembre 2026

Recherche : outils intégrés seulement (aucun Firecrawl). Périmètre : articles du 5 au 15 décembre, 5 articles plus anciens, 3 outils FR et EN. Les deux articles du 16 n'ont pas été réécrits.

## Pages auditées
- **FR** : copropriété, numéro d'enregistrement, nuitées INSEE, CFE (contrôle léger), facture électronique, fin du régime simplifié TVA, appel manqué, sous-traitance RGE, facture 60 jours, prêt IA, format de post LinkedIn, e-mails d'essai, taux d'engagement.
- **EN** : occupation, lodging tax, 1099-K, AirDNA 2027, 1099-NEC, estimated tax, Jobber, Angi, IA contractors, FTC, G2, commentaires LinkedIn.
- **Anciens** : pompe à chaleur, avis Google (FR), best time to post, US rental rules, contractor Google reviews (EN).
- **Outils** : rentabilité location courte durée, frais Airbnb/Booking/Vrbo, tarif horaire.

## Corrections principales (sources dans chaque page)
- Pompe à chaleur : « 3 à 10 ans » avec primes ouvertes au meublé devient « 6 à 10 ans sans aide » hors résidence principale ; guichet MaPrimeRénov' par geste fermé le 9 déc. (source secondaire, texte non lu sur Légifrance).
- Copropriété : « deux tiers des voix » devient majorité des copropriétaires ET deux tiers des voix (art. 26, Légifrance).
- Appel manqué : prix 99 € sans engagement faux (119 € ; 99 € en annuel), seuils recalculés.
- Lodging tax : « Airbnb ne collecte que la taxe d'État » faux (taxes locales à Austin, Houston, San Antonio…), liens Texas remplacés.
- Sous-traitance RGE : décret 2026-1132 du 7 déc. ajouté.
- FTC : règle 16 CFR 465 sur les témoignages ajoutée. G2 : renouvellement à 6 000 $/an, seuil à 5 clients.
- Estimated tax : dispense du paiement du 15 janv. si déclaration déposée et soldée au 1er févr.
- Avis Google : « 4,5 dès 5 avis » devient « dès 4 ».
- Mentions AlturaCom hors planning (PRODUITS.md) retirées de 3 articles, mention Résidence Manager hors planning d'un 4e.
- Titres et descriptions : seo.json, editorial-clock.js, JSON-LD.

## Outils
- Rentabilité : le mobilier était amorti deux fois (dans le prix de revient et à part) ; prélèvements sociaux FR par défaut 17,2 % → 18,6 % (PAP ; aucune page officielle lue ne donne le taux pour le LMNP).
- Frais plateformes : nouveau champ « prix déjà affiché → ce que vous gardez » par canal, FR et EN.
- Tarif horaire : calculs refaits, justes ; note EN sur la base 2027 (192 300 $, avis déjà cité dans l'article 1099 vs W-2, non relu ce jour).

## Accès refusés et limites
- Plusieurs lectures refusées (demande d'autorisation restée sans réponse). Deux agents de l'audit ont d'abord relu certaines pages par une autre adresse : les ajouts qui ne reposaient que là-dessus ont été retirés. Un agent a aussi relancé une page G2 refusée ; aucun changement ne repose dessus.
- Non vérifiés ce jour : SSA, Service-Public F36232 (taux micro 21,2 %), Vrbo, Expedia, Stripe ; fiche et sanctions CNIL, chiffres Socialinsider/Metricool (format LinkedIn), 0,45 % Instagram ; montants d'amendes facture électronique et RGE ; chiffres INSEE Occitanie et Pays de la Loire.

## Pages EN « traduites »
Aucune.

## À faire
- Après le vote de censure du 16 déc. : mettre à jour les bandeaux budget (pompe, facture, LMNP, taxe de séjour).
- Corpus Christi : résultat du vote du 15 déc. introuvable, à revérifier.
- Contractor Google reviews : encadré « Key points » à réécrire.
- Test `hotes` de scripts/test-calculators.js et branche `hotes` de tools.js : code mort depuis calc-lcd ; ajouter un test sur calc-lcd.

## Rotation suivante
Anciens FR : IA pour artisans, investir en location courte durée, devis, micro/SASU, loi Le Meur. Anciens EN : HVAC missed calls, heat pump, sole prop/S-corp, contractor deposit limits, STR loophole. Outils : impayés/lien, TVA travaux, marge.
