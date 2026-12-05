# Audit qualité et adaptation au pays — 5 décembre 2026

Question du propriétaire : les articles et outils EN sont-ils écrits pour les États-Unis, et les FR pour la France, ou traduits ?

## Méthode
Les 49 articles indexables (25 EN, 24 FR) : sujet, intertitres, domaines des sources, monnaie, date de l'événement. Les 33 pages d'outils : champs, valeurs par défaut, règles calculées. Contrôles automatiques ajoutés à `scripts/seo-audit.py`.

## Articles
- **EN (25)** : sources américaines dans tous les articles fiscaux et juridiques (irs.gov, fcc.gov, federalregister.gov, bls.gov, freddiemac.com, eia.gov, lois d'États). Sujets d'actualité US : seuil 1099-NEC à 2 000 $, règle FCC du 25 nov., fin du crédit fédéral pompe à chaleur, bonus depreciation 100 %, taux à 7,21 %, plafonds d'acompte par État, S-Corp. **1 défaut corrigé** : « Airbnb Host Software » citait Smoobu en euros → Hospitable en dollars.
- **FR (24)** : sources françaises (service-public, impots.gouv, legifrance, Sénat, URSSAF, INSEE, ARCEP, CAPEB). Sujets d'actualité FR : loi Le Meur, facture électronique, fin du cuivre, taxe de séjour 2027, seuil de TVA, Smic, DPE.
- **Paires sur le même thème** : 10 thèmes existent dans les deux langues. 6 sont réellement différents (micro/SASU ≠ Sole prop/S-Corp, check-in autonome avec fiche de police ≠ serrure + IRS, pompe à chaleur MaPrimeRénov' ≠ crédit fédéral, relance de devis CNIL ≠ FCC…). 4 sont proches (SaaS : heure LinkedIn, fréquence LinkedIn, calendrier éditorial, community manager) : mêmes études américaines, avec une section propre à chaque pays (fuseau horaire US / clients hors de France, prix convertis au taux BCE). Acceptable pour un sujet SaaS mondial, à ne pas multiplier.
- **Sources secondaires** : citées comme telles (« selon… »), toujours à côté d'une source primaire. Pas de correction nécessaire.

## Outils
- **US propres aux États-Unis** : délais de privilège (18 États), change order, Augusta rule, heures de participation STR, frais Airbnb/Vrbo, taux horaire avec self-employment tax (15,3 % sur 92,35 %, plafond 184 500 $).
- **FR propres à la France** : taxe de séjour 2027, compteur 120 nuits, TVA travaux, pénalités de retard (12,40 %, 40 €), avenant, taux horaire avec prélèvements micro, frais Airbnb/Booking/Abritel.
- **Même formule, unités du pays** : marge, rentabilité location courte durée, appel manqué, conciergerie, trois outils SaaS.
- Piste non faite : l'outil de rentabilité FR ne compare pas micro-BIC et régime réel (l'article le fait) ; l'outil US ne calcule pas l'impôt.

## Ce qui manquait : le calendrier de chaque pays
Échéances proches sans article : **CFE au 15 décembre 2026 (France)**, **acompte d'impôt estimé au 15 janvier 2027** et **1099-K fin janvier (États-Unis)**. Créé `docs/ECHEANCES.md`, et ajouté une étape « Échéances » à la veille du matin dans EDITORIAL.md. La réserve d'idées (paires FR/EN miroirs) est signalée comme à ne pas reprendre telle quelle.
