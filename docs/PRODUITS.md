> **Nom public : AlturaCom** (et non « ALTURA »). Toute consigne ou tout article qui dit « ALTURA » doit s'écrire AlturaCom dans le texte publié.

# Produits du réseau : faits autorisés et planning de mentions

Source : pages officielles des produits (relevées le 18 nov. 2026). Le média est édité par AlturaCom, qui développe aussi Résidence Manager et Maya Pilot. **On n'écrit sur un produit que ce qui figure dans la section « Faits autorisés » ci-dessous.** Tout le reste est interdit, même si c'est plausible.

## Planning : quand mentionner (règle dure)

Soit W le numéro de semaine ISO de la date de publication (`date +%V`, sans zéro initial). Une mention n'est autorisée que si **toutes** les conditions de sa ligne sont vraies. Sinon : aucune mention, l'article est écrit comme si ces produits n'existaient pas.

| Jour | Produit | Condition FR | Condition EN (marché US) |
|---|---|---|---|
| Lundi | Résidence Manager | W pair | W impair |
| Mercredi | Résidence Manager | W = 1 modulo 4 (1, 5, 9, 13…), sujet location courte durée ou gestion locative | W = 3 modulo 4 (3, 7, 11, 15…), même condition de sujet |
| Jeudi | AlturaCom | W impair, sujet visibilité en ligne, site web, vidéo ou réseaux d'une petite entreprise | W pair, même condition de sujet (contractors, petites entreprises de services) |
| Dimanche | Maya Pilot | W impair, sujet marketing ou réseaux sociaux d'un éditeur de logiciel / SaaS | W pair, même condition de sujet |
| Vendredi | Maya Pilot (EN uniquement, ajouté le 5 déc. 2026) | jamais | W impair, sujet marketing, contenu ou réseaux sociaux d'un SaaS |
| Mardi, samedi (et vendredi en FR) | aucun | jamais | jamais |

Cette table remplace toute mention « article FR uniquement » d'un prompt de tâche. Résultat attendu : environ 2 à 4 mentions par semaine sur 14 articles, FR et EN alternées. Si la condition de sujet n'est pas remplie, ne pas forcer : pas de mention.

**Règles propres aux mentions EN (honnêteté)** : le média vise la France (articles FR) et les États-Unis (articles EN) ; le Royaume-Uni n'est pas une cible. Vérifié le 18 nov. 2026 avec un navigateur en anglais :
- **Résidence Manager** a une version anglaise (la langue suit celle du navigateur, avec un sélecteur FR/EN). Un article EN peut donc mentionner et lier Résidence Manager normalement, sans réserve de langue. Ne jamais affirmer qu'il est « implanté » ou « adopté » aux États-Unis ou au Royaume-Uni, et ne citer que des faits listés dans « Faits autorisés ».
- **AlturaCom** (https://alturacom-production.odoo.com) était encore en français ce jour-là, et n'a pas de présence commerciale américaine établie sur le site. Dans un article EN, pour AlturaCom : ne jamais affirmer une offre ou une implantation aux États-Unis, ne citer aucun prix ni fonctionnalité qui ne figure pas dans « Faits autorisés », et écrire que le site est actuellement en français (« the site is currently in French »). L'éditeur supprimera cette réserve quand la version anglaise d'AlturaCom sera en ligne.
- **Maya Pilot** (consigne du propriétaire, 5 déc. 2026 : « Maya Pilot est conçu pour être accessible aux Américains et aux Français », il doit être vraiment présent sur la partie américaine) : version anglaise vérifiée le 5 déc. 2026 sur https://mayapilot.com/en. **Dans tout article, outil ou page EN, le lien va toujours vers `https://mayapilot.com/en`** (avec les paramètres de suivi), jamais vers la page française. Faits utilisables en anglais, en plus des « Faits autorisés » : interface en anglais (titre « Customers, not just views. », bouton « Create my content », « Free, no account ») ; « Maya Pilot writes in the language of your site » ; prix affichés en dollars (Démarrage à partir de $33 par mois, ou $28 par mois en annuel) mais facturés en euros (« you're charged in euros ») : si un prix est cité dans un article EN, écrire les deux (« from $33 a month, billed in euros ») ; données hébergées en Europe. À ne pas dire : que les exemples du site sont en anglais (ils sont en français), qu'il publie sur LinkedIn ou X (non cités), que le paiement en ligne est ouvert (il ne l'est pas au 5 déc. 2026). Les mêmes limites de statut que la version française s'appliquent (relire la page avant chaque mention).

## Backlinks : un lien contextuel dans environ 2 articles sur 3

Objectif : la majorité des articles envoient un lien normal vers un site du réseau, sans régularité visible. Distinguer deux choses : le **backlink** (un simple lien de référence, fréquent) et la **mention produit** (1-2 phrases qui présentent l'outil, rare, voir planning ci-dessus).

- **Règle de fréquence (prime sur le prompt de la tâche)** : environ **2 articles sur 3** portent un lien réseau, pas tous. Calcul : u = jour ISO (`date +%u`, lundi = 1 … dimanche = 7), W = semaine ISO (`date +%V`). L'article **FR** porte un lien si (W + u) n'est pas multiple de 3 ; l'article **EN** porte un lien si (W + u + 1) n'est pas multiple de 3. Sinon : aucun lien réseau dans cet article. Jamais plus de 1 lien réseau par article. Si l'article est autorisé mais qu'aucun endroit n'est vraiment naturel, ne pas forcer.
- **Variation obligatoire** : avant d'écrire, regarder les liens réseau des 5 derniers articles publiés (`grep -o 'href="https://[^"]*\(residencemanager\|mayapilot\|alturacom\)[^"]*"' fr/*.html en/*.html` avec leur ancre) puis varier : ne pas reprendre la même ancre, ne pas placer le lien dans le même type d'endroit (alterner : exemple dans le corps, outil cité dans une liste, renvoi dans un encadré de méthode, réponse de FAQ), ne pas viser deux fois de suite le même site si le sujet permet de choisir.
- **Objectif business (confirmé par le propriétaire le 21 nov. 2026)** : le média sert à faire venir des lecteurs grâce à de la vraie valeur, et une partie d'entre eux deviennent clients des trois produits. La promotion est rare et discrète (pas de bandeau, pas de pop-up), mais **elle doit pouvoir convertir** : un lien qu'aucun lecteur ne remarque est inutile.
- **Placement utile** : le lien apparaît là où le lecteur vient de rencontrer exactement le problème que le produit résout, soit dans une liste de 2 à 4 références réelles (concurrents, administration, étude) traitées loyalement, soit dans une phrase dédiée si la mention produit du jour est autorisée. Jamais dans un paragraphe qui parle d'autre chose.
- **Ton** : sobre et factuel, sans superlatif, sans promesse de résultat, sans urgence. Quand la mention produit est autorisée, la phrase peut indiquer l'entrée gratuite qui lève le risque, telle que listée dans « Faits autorisés » (formule Solo gratuite pour Résidence Manager, devis gratuit pour AlturaCom, analyse gratuite pour Maya Pilot).
- **Quel site** selon le sujet : Airbnb, location courte durée, gestion locative, conciergerie, immobilier locatif → https://www.residencemanager.online ; marketing de contenu et réseaux sociaux d'un éditeur de SaaS, croissance d'un SaaS → https://mayapilot.com ; artisans, PME, site web, visibilité en ligne, vidéo, IA et automatisation en entreprise, business → https://alturacom-production.odoo.com. Si la mention produit du jour est autorisée et faite, elle tient lieu de lien : n'en ajouter aucun autre.
- **Ancres** : piocher le texte du lien dans `docs/NOMS-ET-REFORMULATIONS.md` (formulations réelles des lecteurs, FR et US), en changeant d'ancre à chaque article.
- **Suivi** : chaque lien vers un site du réseau porte des paramètres de suivi, par exemple `?utm_source=margebrief&utm_medium=article&utm_campaign=<slug-de-l-article>` (ajouter `&utm_content=<ancre>` si utile), pour que le propriétaire sache quels articles ramènent des visites. Ne jamais mettre de paramètre personnel.
- **Forme** : lien HTML normal dans une phrase utile (exemple, ressource, outil à tester), sans `rel="nofollow"` ni `rel="sponsored"`, ouvert dans le même onglet. Texte d'ancre descriptif et **varié** d'un article à l'autre (« gestion des départs et du ménage », « un portail voyageur par QR code », « agence de communication digitale »…), jamais « cliquez ici », jamais deux fois la même ancre de suite.
- **Placement** : dans le corps, à l'endroit où le lecteur en a besoin, pas dans la conclusion ni dans un bloc à part, pas de bouton. Le lien reste un renvoi, pas un argumentaire : pas de superlatif ni de promesse. Les faits sur le produit restent limités à « Faits autorisés ». Un simple lien de référence n'exige pas de mention de l'éditeur dans la phrase (le pied de page indique « Marge Brief est édité par AlturaCom ») ; une phrase qui présente l'outil, elle, garde la transparence naturelle.
- **Compte rendu** : « backlink : oui/non, URL, ancre ».

**Exception du 1er décembre 2026 (demande explicite du propriétaire)** : quatre guides d'achat FR/US (voir `docs/NOMS-ET-REFORMULATIONS.md`) présentent Résidence Manager ou Maya Pilot hors du planning ci-dessus, avec les mêmes règles d'honnêteté. Ce n'est pas une règle nouvelle pour les articles du jour : le planning reste la règle.

## Comment mentionner

- Dans le corps de l'article, dans la section où le besoin apparaît, **1 à 2 phrases maximum**, avec **un seul lien** (inline, pas de bouton, pas de `cta-box`, pas de bloc séparé, pas de conclusion promotionnelle).
- La mention répond à un problème précis que l'article vient de décrire. Elle vient après le conseil, jamais à la place.
- Transparence naturelle, dans la même phrase : « un outil que nous éditons », « édité par la même société que ce média », « (nous éditons cet outil) ». Jamais présenté comme un avis indépendant, jamais de comparatif truqué : si l'article compare des outils, les concurrents sont décrits aussi loyalement que le nôtre.
- Aucun superlatif (« le meilleur », « imbattable »), aucune promesse de résultat, aucun chiffre de revenu ou de gain.
- Transparence : la mention d'éditeur dans la phrase (« un outil que nous éditons ») est requise quand l'outil est présenté ou recommandé, pas pour un simple lien de référence. Le site nomme l'éditeur et ses produits sur la page À propos et dans le pied de page.
- Le reste de l'article doit rester utile **sans** la mention : si on la supprime, rien ne manque.
- Dans le compte rendu final : indiquer « mention produit : oui/non », le produit, et la règle du tableau qui l'autorisait.

## Faits autorisés

Les trois produits sont opérationnels et attendent leurs premiers clients (confirmé par l'éditeur le 21 nov. 2026). On peut donc les décrire au présent, mais jamais citer de clients, de résultats chiffrés, d'avis ou d'études de cas : il n'y en a pas encore.

### Résidence Manager : https://www.residencemanager.online
- Plateforme pour hôtes et conciergeries : réunit Airbnb, Booking et le ménage au même endroit.
- Portail voyageur par QR code posé dans le logement : code d'accès, WiFi, guide du logement, météo, en 5 langues, sans application à télécharger.
- Ménage : chaque départ génère une tâche, la personne de ménage reçoit une checklist sur son téléphone, l'hôte voit en temps réel si c'est terminé.
- Services à la demande : le voyageur commande depuis son portail (ex. transfert, vélo, chef), l'hôte confirme.
- Formule Solo gratuite pour 1 logement, sans carte bancaire ; formules payantes avec 30 jours d'essai.
- Mise en place annoncée en environ 15 minutes (à présenter comme « annoncée par l'éditeur »).
- Interdit : « déjà adopté par 10 hôtes », « +380 € par logement et par mois », tout chiffre de revenu, toute promesse de « zéro appel / zéro SMS ».

### Maya Pilot : https://mayapilot.com
- « Community manager IA » **pour les SaaS** (pas pour tous les métiers) : lit le site du SaaS, comprend la cible, propose une stratégie de contenu en 3 étages (attirer / rapprocher / convertir, environ 70 / 20 / 10 %) et rédige posts, carrousels et stories.
- Rien n'est publié sans l'accord de l'utilisateur.
- Analyse de stratégie gratuite, sans carte ni compte, en environ 2 minutes.
- Tarifs affichés : à partir de 29 € par mois sans engagement (offre Démarrage), tout compris.
- Statut (confirmé par l'éditeur le 21 nov. 2026) : l'outil est opérationnel, y compris la publication, et peut être décrit au présent. Ne rien affirmer au-delà de ce qu'affichent les pages officielles de mayapilot.com ; en cas de doute sur une fonction (Facebook, paiement en ligne), ne pas la citer. Il n'a pas encore de clientèle : aucun client, résultat ou témoignage à citer.
- Interdit : les chiffres des exemples du site (visiteurs, abonnés, MRR : ils sont fictifs), « Kinélys / Devisimo / Coachéo » comme cas réels, toute promesse de clients gagnés.

- **Constat du 30 nov. 2026 (page officielle relue par le manager, prime sur la ligne « Statut » tant que la page n'a pas changé)** : la page affiche « Disponible » pour la lecture du site et la stratégie, « En construction » pour la rédaction des posts et la validation, « Instagram en construction, Facebook bientôt » pour la publication, et « Le paiement en ligne n'est pas encore ouvert ». LinkedIn n'est pas cité. Dans un article : ne présenter au présent que l'analyse de stratégie gratuite ; ne pas parler de rédaction ni de publication disponibles ; ne jamais le citer comme outil LinkedIn. Relire la page avant chaque mention.

- **Constat du 20 déc. 2026 (tâche de 7 h, prime sur les lignes ci-dessus)** : la page affiche « premier post offert, dès 29 € HT », Instagram seulement, sans analyse gratuite ni cible SaaS. Aucune mention produit de Maya Pilot tant que la page et les « Faits autorisés » ne concordent pas (un simple lien de référence reste possible).

### AlturaCom (AlturaCom) : https://alturacom-production.odoo.com
- Agence de communication digitale : sites web et e-commerce, contenu et réseaux sociaux de marque, production vidéo, acquisition et SEO. Devis gratuit.
- Contact : formulaire sur https://alturacom-production.odoo.com/contactus
- Interdit : « tarifs imbattables », témoignage client cité, promesse de résultats chiffrés, numéro de téléphone ou adresse personnelle.
