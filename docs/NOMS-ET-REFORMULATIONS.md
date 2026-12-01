# Noms et reformulations à couvrir (SEO et réponses des IA)

Fait le 1er décembre 2026. Objectif : que chaque produit et chaque outil soit trouvable avec les mots que les gens utilisent vraiment, pas seulement avec son nom. Aucun volume mesuré : ce sont les formulations naturelles d'un hôte, d'un artisan ou d'un fondateur, à confirmer dans la Search Console.

Où les utiliser : titre et description de page, H2 en forme de question, FAQ (avec données structurées FAQPage), texte d'ancre des liens depuis Marge Brief, champ `alternateName` des données structurées, fichier llms.txt. Une seule page par produit ou outil et par langue : on ne crée pas une page par variante (Google le considère comme du contenu de masse).

## Résidence Manager

### Français (France)
- logiciel conciergerie Airbnb
- logiciel de gestion location courte durée
- application pour hôte Airbnb
- gestion des ménages Airbnb / planning ménage location saisonnière
- checklist ménage Airbnb sur téléphone
- livret d'accueil numérique / livret d'accueil QR code
- guide voyageur en ligne pour location saisonnière
- code d'accès et wifi pour les voyageurs sans appli
- centraliser Airbnb et Booking
- logiciel gîte / meublé de tourisme
- outil pour conciergerie de location saisonnière
- gérer plusieurs logements Airbnb
- application gratuite pour 1 logement Airbnb
- vendre des services aux voyageurs (transfert, ménage supplémentaire)

### Anglais (États-Unis)
- Airbnb host software / short-term rental management software
- vacation rental cleaning app / turnover checklist app
- Airbnb cleaning schedule app / cleaner scheduling for Airbnb
- digital guidebook for Airbnb / QR code house manual
- Airbnb welcome book app / guest guide app
- check-in instructions app (door code, Wi-Fi)
- manage Airbnb and Booking.com in one place
- property management app for small hosts
- free Airbnb management app for one listing
- guest upsell app (airport transfer, early check-in)

## Maya Pilot

### Français (France)
- community manager IA / community manager automatique
- community manager pour SaaS / start-up
- générateur de posts Instagram pour logiciel
- créer des carrousels Instagram avec l'IA
- stratégie réseaux sociaux SaaS
- trouver des clients avec Instagram pour un SaaS
- alternative à une agence réseaux sociaux
- alternative à un community manager freelance
- planifier et publier ses posts automatiquement
- analyse gratuite de stratégie réseaux sociaux
Rappel PRODUITS.md : tant que la page officielle affiche la rédaction et la publication « en construction », un article ne présente que l'analyse de stratégie gratuite.

### Anglais (États-Unis)
- AI social media manager / AI community manager
- social media for SaaS / SaaS social media strategy
- AI Instagram post generator for software companies
- AI carousel maker for Instagram
- get customers from Instagram for a SaaS
- alternative to a social media agency / to hiring a freelancer
- auto-post to Instagram and Facebook
- free social media strategy analysis

## Outils gratuits de Marge Brief
- Autres noms (affichés sur la page de l'outil et déclarés en `alternateName`) : `scripts/extras.js`, NAMES.
- Formulations des lecteurs, FR et US (déclarées en mots-clés des données structurées et dans llms.txt) et questions fréquentes qui y répondent : `scripts/tool-search.js`.
- Ajouts du 1er décembre 2026 (environ 280 noms et formulations FR et US, tirés de titres de résultats et de sujets de forums, sans volume mesuré) : `scripts/tool-phrasings.json`, fusionnés sans doublon dans NAMES et QUERIES au build.
- Règle : une seule page par outil et par langue ; une nouvelle formulation s'ajoute à ces listes ou devient une question fréquente avec une vraie réponse, jamais une nouvelle page.

## Ce que fait Marge Brief pour les produits (discret, déclaré)
- Guides d'achat honnêtes (1er décembre 2026, à la demande du propriétaire) : chaque produit est présenté une fois, avec la mention de l'éditeur, au milieu de concurrents réels dont les prix sont lus sur leur page officielle. FR hôtes : /fr/logiciel-conciergerie-airbnb-prix-nombre-de-logements-2026 ; US hôtes : /en/airbnb-cleaning-app-turnover-software-cost-2026 ; FR SaaS : /fr/community-manager-saas-fondateur-freelance-agence-ou-ia-cout-2026 ; US SaaS : /en/saas-social-media-manager-founder-freelancer-agency-ai-cost-2026. Ces guides sont à mettre à jour quand un prix change, plutôt qu'à doubler.
- Page À propos : données structurées qui relient Marge Brief, son éditeur AlturaCom et les deux produits (AboutPage, NewsMediaOrganization, SoftwareApplication).
- llms.txt : section « Publisher and its products (disclosed) » avec une description factuelle de chaque produit.
- Outil gratuit « livret d’accueil » (FR /fr/outils/livret-accueil-airbnb-gratuit, US /en/tools/airbnb-welcome-book-template) : PDF, QR code Wi-Fi, affichette, texte pour le manuel Airbnb. Sa section « Pour aller plus loin » présente le portail voyageur par QR code de Résidence Manager, avec mention de l’éditeur. Noms (16 par langue) et formulations dans `scripts/extras.js` et `scripts/tool-search.js`.
- Liens en contexte : au plus un par article, environ 2 articles sur 3, et sur les outils dont le sujet colle (rentabilité, frais Airbnb, carnet d'heures → Résidence Manager ; CAC FR et US → Maya Pilot).
- Pas de lien vers les produits dans le pied de page de chaque page : des liens répétés sur tout le site n'apportent presque rien et Google peut les voir comme un schéma de liens.

## Constats techniques du 1er décembre 2026
- **Marge Brief et Résidence Manager** : depuis nos serveurs, les pages répondent 403 avec la page « Vercel Security Checkpoint » (en-tête `x-vercel-mitigated: challenge`). Les robots vérifiés (Google, Bing) passent normalement ce contrôle, mais il faut le vérifier : Search Console > Inspection de l'URL > Tester l'URL en ligne, et dans Vercel > Firewall, vérifier que le mode « Attack Challenge » n'est pas resté activé et que les robots des assistants IA ne sont pas bloqués. Résidence Manager n'a donc pas pu être audité.
- **Maya Pilot** : bonne base (pages FR et /en séparées, adresses canoniques, données structurées Organization, SoftwareApplication, FAQPage, sitemap de 22 adresses, llms.txt, robots.txt qui autorise les IA). À corriger : aucune balise hreflang entre la version française et /en ; llms.txt seulement en français ; adresse de contact en gmail dans les données structurées (moins crédible pour une marque). Ces corrections se font dans le code de mayapilot.com, pas dans ce dépôt.
