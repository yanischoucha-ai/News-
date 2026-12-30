# Audit qualité FR/US — 30 décembre 2026

Recherche : WebSearch et lecture de pages par l'agent web-fetch seulement (aucun Firecrawl, Apify ni Perplexity). Les 2 articles du jour (commit de 7 h) n'ont pas été réécrits. Audit plus court que prévu : priorité aux faits qui changent la justesse d'une page.

## Périmètre
- **Articles depuis le 23 déc.** : contrôle de fraîcheur (dates, sources, mentions du budget 2027, du barème IRS, du taux légal) sur 13 pages : FR refuser un chantier, ANTS 1 Mo, net artisan 45 000 €, Brevo, mention TVA 2027, frais Airbnb 15,5 %, devis pompe à chaleur ; EN remodeling estimate, Schedule C / Section 179, Customer.io, barème kilométrique IRS, LinkedIn/Buffer, Hillsborough, ChatGPT dots. Calculs détaillés non refaits cette semaine (voir « Non vérifié »).
- **Anciens** : FR investir en location courte durée (bandeau budget 2027 cohérent) ; EN heat pump STR (crédit 25C terminé le 31 déc. 2025, FS-2025-05, cohérent). Rotation 2 FR + 2 EN non complétée (voir plus bas).
- **Outils** : `scripts/test-calculators.js` (16 cas bilingues OK), `node --check assets/js/get-paid.js` OK. Aucune modification d'outil (gel des outils du 26 déc.).

## Corrections
- **EN barème kilométrique (/en/2026-irs-mileage-rate-two-rates-july-1-contractor-log)** : section « The 2027 rate was still missing on December 27 » (faux depuis le 28 déc.) → « The 2027 rate is out: 76.5 cents from January 1 » : IR-2026-155 du 28 déc. et Notice 2027-2 lus sur irs.gov le 30 déc. (76,5 ¢ affaires ; 22,5 ¢ médical/déménagement ; 14 ¢ bénévolat ; amortissement 36 ¢ ; un seul taux, pas de bascule en juillet). Exemple chiffré : 10 000 miles = 7 650 $. FAQ + JSON-LD, résumé, sources (Abell Advisors remplacé par les deux pages IRS), « Updated Dec 30 » et dateModified.
- **SEO** : titres et description des 2 articles du jour (FR LMNP 78 car., EN DSCR 67 car. et description 167 car.) ramenés dans les limites via assets/data/seo.json ; H1 inchangés. seo-audit.py : 0 problème.

## Vérifié sans changement
- Taux légal 1er semestre 2027 : 7,57 % (particuliers) et 3,33 % (professionnels), arrêté du 17 déc. 2026, JO du 24 déc. (legifiscal.fr, 28 déc. ; source secondaire). Plancher des pénalités B2B = 3 × 3,33 = 9,99 % ; le taux par défaut BCE + 10 points (12,90 %) utilisé par l'outil impayés et l'article « 60 jours » reste juste (le plancher n'est pas le taux applicable sans clause contractuelle).
- Décision 2026-919 DC (budget 2027) : toujours introuvable le 30 déc. (seules les saisines sont en ligne) ; les bandeaux « Conseil constitutionnel saisi » restent exacts.

## Non vérifié
- Seuil 1099 de 2 100 $ pour 2027 : le bulletin IRS (govdelivery, 5 nov.) confirme l'existence de la Rev. Proc. 2026-35 mais ne contient pas les chiffres ; rp-26-35.pdf non lu (refus de provenance).
- Arrêté du taux légal non relu sur Légifrance ; texte de l'ordonnance de Hillsborough ; amende de 15 000 € de la loi Le Meur ; BT01 de septembre/octobre.
- Calculs des 13 articles récents non refaits cette semaine ; Brevo / Customer.io : prix non revérifiés sur les pages tarifs.

## Pages EN « traduites »
Aucune. Les EN récents répondent à une demande américaine (IRS, 1099, STR Hillsborough, ChatGPT dots, DSCR).

## Échéances
Ajouts dans docs/ECHEANCES.md (barème IRS 2027, taux légal S1 2027, décision 2026-919 DC attendue). Proches et non couvertes : décision du Conseil constitutionnel (mise à jour groupée à prévoir) ; IRIS TCC et 1099-K fin janvier (sans article dédié).

## Rotation suivante
Anciens FR jamais audités : IA pour artisans, prêt IA, frais plateformes, devis (hors 17 déc.). Anciens EN : HVAC missed calls, contractor deposit limits, G2, 1099-K. Outils : lien (WA, CO, AZ, IL), TVA travaux (après la LFI 2027), tarif horaire, calcul-prix/avenant EN. Relire S-corp (partie 2027) et les 13 articles récents (calculs).

## Pages à redemander à l'indexation (Search Console)
- https://www.margebrief.com/en/2026-irs-mileage-rate-two-rates-july-1-contractor-log
