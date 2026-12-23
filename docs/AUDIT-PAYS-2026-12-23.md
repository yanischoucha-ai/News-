# Audit qualité FR/US — 23 décembre 2026

Recherche : WebSearch et lecture de pages par l'agent web-fetch seulement (aucun Firecrawl, Apify ni Perplexity). Plusieurs lectures ont été refusées (demande d'autorisation restée sans réponse) : pas de contournement. Les 2 articles du 23 déc. (commit de 7 h) n'ont pas été réécrits.

## Périmètre
- **Articles depuis le 16 déc. (14 lus, calculs refaits)** : FR LMNP 49.3, devis révision de prix BT01, mesure d'audience sans bandeau, net artisan en micro, Threads SaaS, ski 2027, devis non signé ; EN 1099 cleaner, LSA vers Google Ads, ChatGPT/GA4, price increase break-even, algorithme X, Airbnb rental agreement, Housecall Pro.
- **Anciens (première audit)** : FR loi Le Meur, micro-entreprise ou SASU ; EN STR loophole (bonus depreciation), sole prop / S-corp.
- **Outils** : kit « se faire payer » EN (lien : TX, CA, FL, NY, GA, NC), facture impayée FR, TVA travaux FR (lecture du code ; calculs recalculés à la main : 10 000 € × 12,90 % × 46 j = 162,58 € ; arrondi TVA OK). Marge : couvert par `test-calculators.js` (16 cas OK).

## Corrections faites
- **Outil lien (EN), Texas** : le délai était le 15e jour du 3e mois pour tous ; Property Code 53.052 (texte lu sur texas.public.law et FindLaw, versions « Verified May 26, 2025 » / « current as of Jan. 1, 2026 », pas sur le site officiel) donne le **4e mois** hors résidentiel et le 3e mois en résidentiel. Case « Residential » ajoutée pour TX (assets/js/get-paid.js, scripts/get-paid.js, tool-geo.js, tool-intents.js) ; le homestead compte comme résidentiel. Avant : 3e mois partout. Après : 4e mois par défaut, 3e mois si résidentiel.
- **Loi Le Meur (FR)** : téléservice national annoncé « 4e trimestre 2026 » → **1er trimestre 2027** (DGE, page mise à jour le 26 nov. 2026, lue le 23 déc.) ; « glissement non confirmé » retiré ; saisine du Conseil constitutionnel (20 déc., Économie Matin) ajoutée.
- **LMNP 49.3 (FR)** : « prochaine date : vote attendu le 18 décembre » (périmé) → décision du Conseil constitutionnel (saisi le 20 déc.), puis JO ; « peut encore bouger jusqu'au vote final » → censure possible.
- **Devis BT01 (FR)** : valeur de septembre (139,1, site tiers) non confirmée ; la page ANIL lue (copie du 26 oct.) donne août 2026 = 139,4 ; mention d'avertissement ajoutée.
- **STR loophole (EN)** : « deadline … this month: 30 days » (écrit le 1er déc.) → « 31 décembre 2026 ».
- **Micro/SASU (FR)** : barème « faute de barème 2026 voté » → budget 2027 (+2,2 %, non promulgué) signalé.
- **Mentions produits hors planning (PRODUITS.md)** retirées : AlturaCom dans l'article price increase (samedi), AlturaCom dans Housecall Pro (mardi), lien Maya Pilot « analyse gratuite » dans l'article mesure d'audience (vendredi FR ; la page officielle n'affiche plus cette analyse depuis le 20 déc.).
- `modified` / `dateModified` / « Mis à jour » mis à jour sur les 8 pages.

## Vérifié sans changement
- Calculs refaits et justes : price increase (24,4 %, 30,2 %, grille), BT01 (12 355,29 €), net micro (impôt 1 474 / 5 104 €, barème +2,2 % : 1 446 / 4 952 €), 1099 (pénalités 2027 : 60 / 130 / 340 / 690 $ lues sur irs.gov, copie du 22 déc.), part de leads GA4, poids X (1 sur 880), S-corp 120 000 $ (impôt 11 506 $), STR (77 091 $ à 20 %), Airbnb occupation (4 591 $ / 2 143 $), Threads (150 visites), mesure d'audience (18,2 €).
- Mentions produits : Résidence Manager (ski, lundi, S52 pair) conforme.

## Non vérifié (sources illisibles ce jour)
- Seuil 1099 de 2 100 $ pour 2027 (Rev. Proc. 2026-35 du 5 nov.) : deux sites secondaires concordent, rp-26-35.pdf refusé ; échéance 1er févr. 2027 déduite de la règle du jour ouvrable.
- Airbnb Help (contrats, 14 jours, 3 M$) ; commit xai-org/x-algorithm ; Insee BT01 ; conseil-constitutionnel.fr ; Légifrance ; Texas statutes.capitol.texas.gov et clause d'entrée en vigueur « contrats depuis le 1er janv. 2022 » (HB 2237 non lu) ; amende de 15 000 € (loi Le Meur) absente des pages DGE/Service-Public lues (qui donnent 10 000 € et 20 000 €) ; taux légal 1er semestre 2027.
- Outil impayés et TVA travaux : règles 2026 relues dans le code, non revérifiées à la source.

## Pages EN « traduites »
Aucune. Les 7 articles EN récents répondent à une demande américaine (Airbnb, IRS, GA4, X, HVAC/Housecall).

## Échéances
Voir docs/ECHEANCES.md (ajouts du 23 déc.). Proches et non couvertes : décision du Conseil constitutionnel sur la LFI 2027 (mise à jour groupée à prévoir, voir IDEES.md) ; taux légal 1er semestre 2027 (arrêté fin déc.) ; IRIS TCC (1099 avant le 1er févr.) toujours sans article dédié.

## À faire
- Relire les amendes de la loi Le Meur (15 000 € civil) sur Légifrance.
- Contractor Google reviews : encadré « Key points » (reporté du 16 déc.).
- Test `hotes` : branche morte (reporté du 16 déc.).
- Valeur BT01 de septembre/octobre sur Insee.

## Rotation suivante
Anciens FR : IA pour artisans, investir en location courte durée, devis (hors article du 17 déc.), prêt IA, frais plateformes. Anciens EN : HVAC missed calls, heat pump, contractor deposit limits, G2, 1099-K. Déjà audités ce jour : Le Meur, micro/SASU, STR loophole, S-corp (S-corp : relire la partie « 2027 » après Rev. Proc. 2026-35). Outils : lien (autres États : WA, CO, AZ, IL…), TVA travaux (relire LFI 2027), tarif horaire, calcul-prix/avenant EN.
