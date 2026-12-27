# Charte éditoriale et procédure de publication

Source unique de vérité pour les 7 tâches planifiées (une par jour de semaine, 7h00 Paris). Chaque exécution produit **2 articles : 1 FR + 1 EN**, avec pour objectif d'être les meilleurs articles possibles sur leur sujet : plus utiles, plus précis et mieux sourcés que ce que le lecteur trouve en première page de Google.



## Outils de lecture : règle permanente du propriétaire (reportée le 21 déc. 2026 — PRIME sur les sections ci-dessous)
Recherche web et lecture de pages intégrées de Claude d'abord. Firecrawl seulement pour lire une page précise (`firecrawl_scrape` avec une URL), en dernier recours. Jamais `firecrawl_search`, `firecrawl_agent`, Alexandria ni outil de données payant. Les passages plus bas qui disent « firecrawl_search d'abord » ou « Firecrawl search, agent » ne s'appliquent plus.

## Conseils concrets et actualité à temps (consigne du propriétaire, 27 déc. 2026 — PRIME sur tout le reste, y compris les prompts des tâches planifiées)
Le site ne doit pas ressembler à de la publicité pour des outils : il donne de vrais conseils, et il suit surtout l'actualité.
1. **Le lecteur repart avec des gestes précis.** Chaque article contient au moins 3 actions qu'il peut faire lui-même, avec le document à ouvrir, le montant, la phrase à écrire ou la date. Elles se placent là où elles servent (étapes, tableau, fil du texte), sans bloc identique d'un article à l'autre. Le JSON les recopie dans `actions` (3 à 6 extraits exacts du corps) ; `new-article.js` refuse l'article sans elles.
2. **Un outil du site n'est jamais le sujet ni la conclusion.** Au plus 1 lien d'outil par article, seulement si le calcul est utile. Le conseil doit fonctionner sans l'outil. Le script refuse au-delà de 2.
3. **Changements à date fixe : 21 jours avant, pas le jour même.** Chaque dimanche, le manager cherche « ce qui change le 1er [mois suivant] » (France : artisans, micro-entreprises, loueurs) et « changes [next month] 1 » (US : contractors, small business, short-term rentals), compare avec `docs/ECHEANCES.md` et le site, et note les trous en tête de `docs/IDEES.md`. Constat du 27 déc. : la mention de TVA 2027, Nantes à 90 jours, le double barème kilométrique IRS et Atlanta manquaient à 5 jours de l'échéance.
4. **Être citable** : une phrase autonome qui répond (chiffre, date, texte officiel), et l'erreur courante corrigée quand d'autres sites se trompent, preuve à l'appui.
5. **Anciens articles** : lors des réécritures quotidiennes du manager, commencer par ceux qui expliquent sans dire quoi faire.

## Autonomie des tâches : jamais d'attente d'autorisation (décision du propriétaire, 13 déc. 2026)
Le propriétaire a donné l'autorisation permanente d'utiliser tous les outils du projet. Aucune tâche (7 h, manager, veille, audit) n'attend une permission ni ne s'arrête sur un refus.
**Ordre de recherche (règle permanente du propriétaire, 21 déc. 2026, réaffirmée le 27 déc.) :**
1. Trouver des sources : `WebSearch` (mode `extended` pour l'actualité). Jamais `firecrawl_search`.
2. Lire une page : `WebFetch` sur l'URL vue dans les résultats. `firecrawl_scrape` seulement pour une page précise que WebFetch ne lit pas, en dernier recours.
3. Page bloquée : citer ce qui est lu ailleurs, le dire dans l'article et le journal, ne rien inventer.
4. Le manager relit à la source, chaque jour, les articles marqués « NON VÉRIFIÉ » du journal avant toute autre initiative.


## Faire revenir les lecteurs : actualité et annonces (décision du propriétaire, 13 déc. 2026)
Objectif : que les lecteurs reviennent souvent sur Marge Brief parce qu'ils y trouvent ce qui arrive et ce qui change, pas seulement un article trouvé une fois sur Google.
1. **Chaque article s'appuie sur une actualité datée et annonce la suite** : dans le corps (pas dans un bloc promotionnel), une phrase factice-free « Prochaine date à surveiller : … (source) » quand une échéance ou une décision connue suit (taux, loi, tarif, date limite). Jamais de date inventée : source vérifiée ou rien.
2. **Pages vivantes** : le manager entretient, à partir de `docs/ECHEANCES.md`, une page d'agenda par marché, « Échéances à venir » (FR) et « Upcoming deadlines » (EN) : date, qui est concerné, ce qu'il faut faire, lien vers l'article qui le détaille, date de dernière vérification. Initiative prioritaire des prochains passages du manager : la créer (HTML sobre dans le style du site, schéma d'événements inutile, ajout au menu, au sitemap et au maillage interne), puis la mettre à jour à chaque passage (une échéance passée est retirée ou archivée, une nouvelle est ajoutée avec sa source).
3. **Mises à jour visibles** : quand une actualité change un ancien article, le mettre à jour (« Mis à jour le … : ce qui a changé ») plutôt que d'en écrire un nouveau ; c'est ce qui donne une raison de revenir.
4. **Le manager chaque semaine** (dimanche) : liste dans son bilan les 3 échéances ou annonces de la semaine suivante, et vérifie que chacune a un article ou une mise à jour programmée par la veille.
5. Pas de promesse de trafic ni de newsletter ou de service tiers sans décision du propriétaire (inscription, dépense).

## Durée du mois et budget : le manager pilote (décision du propriétaire, 13 déc. 2026)
Le propriétaire autorise l'usage de Firecrawl pour ce projet, à condition que les crédits **durent jusqu'au renouvellement du 4 janv. 2027** et que le site tourne sans lui, sans interruption, tous les jours. Cette règle remplace les anciens plafonds (25 par jour, 775 par cycle, répartition 16/5/4) là où ils la contredisent.
1. **Budget** : solde estimé au 13 déc. : environ 860 crédits (910 au 6 déc. moins les consommations du journal) ; à recaler avec le tableau de bord quand le propriétaire le montre. Rythme cible : solde ÷ jours restants (environ 38 par jour). Chaque tâche vise une lecture utile, pas un maximum : 7 h jusqu'à 18, manager jusqu'à 10, veille jusqu'à 5, audit jusqu'à 5.
2. **Le manager pilote** : chaque jour il additionne les crédits du journal, écrit « solde estimé : N, rythme : N/jour » dans sa ligne, et si le solde passe sous le rythme (solde < 38 × jours restants), il baisse les plafonds des tâches ici même. Il ne laisse jamais le solde tomber à 0 avant le 4 janv.
3. **Pas de navigateur** : aucune tâche n'utilise le navigateur de Claude (intégré ou Chrome) ni la recherche étendue pour lire des pages : trop cher. Ordre : `WebSearch` puis `WebFetch` (voir « Autonomie des tâches »).
4. **Les tâches se gèrent elles-mêmes** : chacune lit le journal, note ce qu'elle a appris, corrige ses propres erreurs de forme et reprend ce qui n'a pas été fait la veille (articles « NON VÉRIFIÉ », échéances), sans demander ni attendre personne. Le manager contrôle et corrige ce qui échappe aux tâches.
5. **Économiser les jetons Claude (le compte est professionnel, peu de jetons)** : pas de sous-agent pour lire une page ; ne lire que les 2 ou 3 pages clés ; extraire par script (grep, python) les chiffres d'un résultat sauvegardé au lieu de le recopier ; ne pas relire un fichier déjà lu ; pas de commentaire entre les appels ; un seul commit et un seul push par passage ; ne rien réécrire « pour le plaisir ». Le manager rappelle cette règle dans sa ligne de journal si une tâche la dépasse.

## Cap fixé par le propriétaire (30 nov. 2026 — hyper important)

Toujours des articles de qualité : c'est ce qui paye à court et à long terme. Le but est d'avoir du trafic, pour promouvoir gratuitement ses applications et potentiellement gagner de l'argent avec le site.

- L'actualité seule ne suffit pas : sur une grosse actualité, les grands médias passent souvent devant un site récent.
- La meilleure chance du site : expliquer ce que la nouveauté change concrètement. Pas « une nouvelle règle est sortie », mais « est-ce que je suis concerné, combien ça me coûte, que dois-je faire et avant quand ? ».
- Les questions pratiques sont tapées pendant des mois, alors qu'une actualité s'essouffle vite. Quand une règle change, mettre à jour un ancien article peut valoir mieux que d'en écrire un nouveau.
- La qualité avant la vitesse : un article rapide mais faux ou creux fait du tort. Les chiffres sont vérifiés à la source.
- Le manager (8h) est autonome et autorisé à prendre des initiatives pour tenir ce cap. Restent au propriétaire : piliers, marchés, rythme, dépenses, publicité ou revenus, prises de contact ou publications hors du site.

## Écrire comme un magazine : forme libre, voix humaine, lisible par les IA (consigne du propriétaire, 12 déc. 2026 — PRIME sur tout le reste, y compris les prompts des tâches planifiées)
Le propriétaire veut que le site se lise comme un vrai magazine ou un vrai journal en ligne, écrit par quelqu'un qui connaît le terrain : reconnaissance des lecteurs français et américains, bon référencement, bonne place dans les réponses des IA. Le 12 déc. 2026, 19 articles sur 19 avaient encore le même squelette : encadré « En résumé », sommaire, 7 à 10 intertitres, section Sources, FAQ de 4 questions. Le gabarit du script imposait trois de ces blocs ; il est désormais facultatif. Le fond ne change pas (réponse d'abord, chiffres lus à la source, date de vérification, honnêteté). La forme change à chaque article.

1. **Un article est une pièce de presse, pas un formulaire.** Avant d'écrire, choisir le genre et le noter dans le compte rendu : brève (500 à 800 mots, une actualité et sa conséquence), enquête chiffrée, décryptage d'un texte, comparatif, mode d'emploi, reportage sur un cas public réel, entretien ou citation d'un texte officiel commentée, billet tranché (une position argumentée, avec ses limites), échéancier. Les articles du même jour (FR et EN) n'ont pas le même genre. Longueur : celle du sujet, de 600 à 2 000 mots ; ne jamais gonfler une réponse courte.
2. **Blocs facultatifs du script** : `summary` reste obligatoire (il alimente cartes, flux et réponses des IA) mais son étiquette se choisit (`summaryLabel` : « L'essentiel », « Ce qu'il faut savoir », « Pour les pressés », « The short version »…) ; `toc: true` seulement au-delà de 1 500 mots ; `faq` de 0 à 6 questions, seulement celles que des lecteurs posent vraiment (« autres questions posées » vues dans la recherche), avec `faqTitle` propre au sujet ; pas de FAQ si elle redit le texte. Le tableau, l'exemple chiffré, la liste à copier et la section « limites » sont des modules : un par article au plus souvent, jamais tous.
3. **Voix** : une plume qui a un point de vue et le dit (« à mon sens » est interdit, il n'y a pas de « je » inventé ; la rédaction dit « nous »). Phrases de longueurs inégales, vocabulaire du métier, une image ou un détail concret par section, des verbes plutôt que des listes d'adjectifs. Intertitres informatifs ou en phrase, jamais un intitulé réutilisable (« Contexte », « Enjeux », « Que retenir »). Chapeau et titre comme dans un journal : un fait, un enjeu, pas une promesse marketing. Un article peut commencer par une scène réelle, un chiffre, une citation du texte officiel, une erreur courante.
4. **Zéro style machine** : en plus des listes interdites plus bas, éviter les symétries (trois exemples, trois adjectifs, trois questions de suite), les « d'un côté / de l'autre » mécaniques, les paragraphes de même longueur, la même phrase d'ouverture et de clôture d'un article à l'autre. Relire à voix haute (mentalement) : si deux phrases consécutives ont le même rythme, en retravailler une.
5. **Lisible et citable par les IA, sans artifice** : réponse en une phrase autonome sous l'intertitre qui pose la question (sujet, chiffre, unité, date, source) ; faits écrits en texte HTML comme la source primaire les écrit ; date de vérification visible ; chaque affirmation chiffrée nomme sa source dans la phrase ; données structurées générées par le script (Article, FAQPage seulement si FAQ). Ne jamais découper un texte « pour l'IA » : c'est le texte le plus clair pour un humain qui est le plus cité.
6. **Réécrire sans casser le référencement** (anciens articles) : conserver l'adresse (slug), la balise canonical, `datePublished`, les sources et les chiffres vérifiés, et le titre quand il porte déjà la requête (le changer seulement si une meilleure formulation de la requête existe, jamais pour le plaisir). Changer : le plan, les intertitres, l'entrée, le rythme, les blocs obligatoires de l'ancien gabarit. Utiliser `"replace": true` avec `"modified"` à la date du jour (vrai changement de contenu). Garder ou améliorer les liens internes entrants. Lancer `python3 scripts/seo-audit.py` puis IndexNow après le push. Ne jamais supprimer de fichier ni changer d'adresse sans redirection.
7. **Chaîne de réécriture (manager de 8 h)** : après le contrôle du jour, réécrire au plus 2 anciens articles par jour (1 FR, 1 EN), en commençant par ceux qui cumulent le plus de blocs de l'ancien gabarit (résumé + sommaire + FAQ de 4 + « À retenir ») et le plus de formules usées ; les noter dans le journal (« réécrit : slug, ancien plan → nouveau plan, sources relues »). Une réécriture ne se publie que si les chiffres ont été relus à la source ; sinon seule la forme change et le journal le dit.
8. **Modèle** : toutes les tâches du site tournent en Sonnet 5.5 (décision du propriétaire, 12 déc. 2026). Ne pas les repasser en Haiku.
9. **Vérification des sources** : les pages se lisent avec les outils de lecture habituels (agent web-fetch). Si une lecture est refusée (PROVENANCE_REQUIRED), ne rien contourner : le noter dans le journal avec les pages concernées, publier seulement ce qui est confirmé.

## Chercher et informer comme une vraie rédaction (consigne du propriétaire, 12 déc. 2026 — PRIME sur tout le reste, y compris les prompts des tâches planifiées)

Le site doit tenir les gens au courant de ce qui se passe, pas recopier des généralités. Chaque tâche s'instruit elle-même sur internet avant d'écrire, sans budget payant.

[Outils de lecture : voir « Autonomie des tâches » (WebSearch, puis WebFetch).] 1. **Outils de lecture, dans cet ordre (tous gratuits)** : `WebSearch` (mode `extended` pour l'actualité et les sujets minces), puis `WebFetch` (agent `web-fetch`), puis le navigateur intégré de Claude si une page résiste. `firecrawl_scrape` d'une seule URL reste le dernier recours pour une page indispensable ; les règles de plafond de la section « Économie de crédits » s'appliquent. Jamais `firecrawl_search`, `firecrawl_agent`, Alexandria ni outil de données payant. Le but est que les crédits Firecrawl durent jusqu'à la fin du cycle mensuel.
2. **Actualité d'abord** : partir de ce qui vient de changer (24 h, puis 72 h, puis 7 jours), dans le pays du lecteur. Un article qui n'apprend rien de neuf à quelqu'un qui connaît déjà le sujet est un article raté ; trouver l'élément daté, le chiffre ou la décision qui le rend utile aujourd'hui.
3. **Savoir ce qui existe déjà** : avant d'écrire, chercher les 3 premiers résultats de la requête. Ne pas refaire ce qu'ils disent : apporter ce qui manque (calcul, cas concret, date, comparaison, démarche, ce que la presse n'a pas relevé).
4. **Une information, trois contrôles** : source primaire lue en entier, date de la source, recoupement avec une seconde source indépendante pour tout chiffre qui engage le lecteur. Un fait non confirmé est écrit comme tel (« selon… », « non confirmé à ce jour ») ou omis.
5. **Suivre les histoires** : si un article du site porte sur un sujet qui bouge (taux, loi, barème, échéance), le mettre à jour (`"modified"`, mention visible « Mis à jour le… ») plutôt qu'en publier un deuxième ; lier l'ancien et le nouveau.
6. **Choisir la forme selon l'information** : brève (un fait, 500 mots), décryptage (pourquoi ça change), échéancier (qui doit faire quoi avant quand), comparatif chiffré, mode d'emploi, enquête sur des chiffres publics, billet tranché. Titre : une information précise, jamais un slogan.
7. **Contrôle avant publication** : relire comme un rédacteur en chef (« qu'est-ce que le lecteur sait de plus après ? »). Si la réponse est « rien », ne pas publier ; écrire une brève honnête ou rien.
8. **Les tâches s'améliorent** : à chaque passage, noter dans le journal une ligne « appris : … » (une source fiable trouvée, un angle qui marche, un piège). Le manager de 8 h reporte ces leçons dans cette charte chaque dimanche, en les retirant quand elles sont périmées.

## Deux marchés, deux rédactions (consigne du propriétaire, 5 déc. 2026 — PRIME sur tout le reste, y compris les prompts des tâches planifiées)

Le site vise deux marchés qui ne se regardent pas : un Américain ne s'intéresse pas à ce qui se passe en France, un Français pas à ce qui se passe aux États-Unis. L'article EN n'est jamais la traduction ni l'adaptation de l'article FR du jour, et inversement.

1. **Deux veilles séparées, deux choix séparés.** Le sujet FR est choisi d'après l'actualité française et les questions que tapent les Français (`docs/ETUDE-FR.md`) ; le sujet EN d'après l'actualité américaine et les questions que tapent les Américains (`docs/ETUDE-US.md`). Choisir les deux sujets sans regarder l'autre langue. Par défaut, les deux articles du jour traitent de sujets différents.
2. **Même thème le même jour : exception justifiée.** Seulement si un même événement touche vraiment les deux pays (ex. changement mondial de frais Airbnb) et que chaque marché le cherche. Même alors : angle, exemples, chiffres, monnaie, règles, plateformes, sources et plan propres à chaque pays, écrits séparément. Le compte rendu justifie l'exception en une phrase.
3. **Rien d'un pays dans l'article de l'autre** : pas de France, d'euro, d'URSSAF, de BCE ou de source française dans un article EN ; pas d'IRS, de dollar ou d'État américain dans un article FR, sauf si c'est le sujet même pour ce lecteur (ex. un Français qui loue à des touristes américains). Pas de phrase « en France, en revanche… » dans un article EN.
4. **Vocabulaire et repères du pays** : EN = anglais américain, $, impôts fédéraux et d'État, villes et comtés, Airbnb/Vrbo/Turno, contractors, LLC/S-Corp, 1099 ; FR = €, micro-entreprise, URSSAF, impôts.gouv, communes, Airbnb/Booking/Abritel, artisans, CAPEB. Les exemples chiffrés utilisent des montants réalistes du pays (loyers, taux horaires, prix des outils dans sa monnaie, lus sur la page de prix locale).
5. **Outils gratuits** : chaque version a ses valeurs par défaut, ses règles, ses sources et ses exemples du pays ; un outil qui n'a de sens que dans un pays n'existe que dans cette langue.
6. **Contrôle** : `scripts/seo-audit.py` signale les sources ou monnaies de l'autre pays ; le manager (8h) et l'audit hebdomadaire du mercredi vérifient en plus que les deux articles du jour ne sont pas un miroir l'un de l'autre. Un miroir publié est réécrit pour son marché.

## Actualité et recherche d'abord (consigne du propriétaire, 30 nov. 2026 — PRIME sur tout le reste, y compris les prompts des tâches planifiées)

Les sujets ne sont plus planifiés à l'avance. Chaque article répond à une question que des gens tapent vraiment, de préférence parce que quelque chose vient de changer. Le tableau SCHEDULE n'enregistre que les articles publiés : l'absence d'entrée du jour avant publication est normale, `new-article.js` la crée.

### Chaque matin, avant d'écrire (une fois par langue, FR = France, EN = États-Unis)
1. **Veille** (refaite chaque jour, le matin même ; aucun sujet décidé plus d'un jour à l'avance) : chercher d'abord ce qui a changé depuis 24 heures (élargir à 72 heures, puis 7 jours, seulement si rien d'utile) dans les 3 piliers : textes officiels, impôts, URSSAF, Service-Public, Légifrance, annonces de plateformes et d'outils, chiffres publics ; côté US : IRS, SBA, DOL, BLS, FTC, annonces de plateformes. Regarder aussi les échéances proches (date limite, entrée en vigueur sous 30 jours).
1 bis. **Échéances** : ouvrir `docs/ECHEANCES.md`. Une échéance du pays de l'article (FR = France, EN = États-Unis) dans les 21 jours sans article = sujet prioritaire, sauf actualité plus lourde le jour même.
2. **Liste courte** : 3 à 5 sujets, chacun avec l'événement daté, le lecteur concerné et la requête qu'il taperait (formulation naturelle : « est-ce que… », « combien… », « que change… », « how much… », « do I need to… »).
3. **Contrôle de la demande** : lancer la requête dans la recherche web. Regarder qui répond, ce qui manque (calcul, exemple, tableau, démarche, date) et les questions associées. Ne jamais inventer un volume de recherche : dire « non mesuré ».
4. **Choix**, dans cet ordre : (a) conséquence concrète pour le lecteur (argent, obligation, délai) ; (b) fraîcheur ; (c) première page incomplète ou confuse ; (d) source primaire disponible. Écarter l'actualité sans conséquence pratique et les rumeurs non confirmées.
5. **Pilier** : celui du jour par défaut ; une actualité nettement plus importante dans un autre des 3 piliers passe devant (renseigner `cat`). Les mentions de produits restent soumises à `docs/PRODUITS.md` (jour ET sujet).
6. **S'il n'y a aucune actualité utile** : écrire un article pratique durable qui répond à une question précise (voir `docs/SEO-PLAN.md`, réserve `docs/IDEES.md` ; pour l'article FR, lire d'abord `docs/ETUDE-FR.md` ; pour l'article EN, `docs/ETUDE-US.md` ; chacune classe les questions des lecteurs de son pays par pilier). Ne pas fabriquer une actualité.

### Veille de l'après-midi (13h47, Paris)
Une tâche planifiée distincte réagit aux seules actualités majeures des dernières 24 heures : source primaire lue, conséquence concrète et rapide pour le lecteur, aucun article existant qui la traite. Au plus un article (`"extra": true`) ou une mise à jour par passage ; la plupart des jours, rien. Mêmes exigences de qualité que le matin.

### Écrire pour être trouvé et pour instruire
- Titre : les mots de la requête en premier, 60 caractères environ. Slug construit sur la requête.
- Les deux premières phrases donnent la réponse. Ensuite : qui est concerné, ce qui change et à partir de quand, un exemple chiffré refaisable, la marche à suivre étape par étape, les cas particuliers, ce qui reste incertain.
- Le lecteur doit comprendre et savoir agir sans connaître le sujet au départ : définir les termes.
- La FAQ est facultative : s'il y en a une, elle reprend les autres formulations réellement vues pendant la recherche.
- Lier vers 2 ou 3 articles ou outils du site sur le même sujet.

### Chaque article a sa propre forme (consigne du propriétaire, 5 déc. 2026 — PRIME sur les listes de contrôle de ce document)
Le propriétaire a constaté que les articles se ressemblent tous, « comme des copier-coller ». Google et les lecteurs recommandent mal les textes qui suivent tous le même moule. La ligne éditoriale ne change pas : réponse d'abord, chiffres sourcés, ce que ça change pour le lecteur, date de vérification. Ce qui change : la **forme**, qui naît du sujet et non d'un gabarit. Mesure du 5 déc. 2026 sur 48 articles : presque tous empilent le même squelette (encadré « En résumé », puis une intro qui redit la même chose, puis « À retenir » qui la redit une troisième fois, H2 « Ce que… change / What changed », tableau, « exemple fictif », « liste à copier », « ce que l'analyse ne tranche pas », phrase finale « la décision tient en une ligne », FAQ).

1. **Choisir la forme d'après la question**, avant d'écrire, et la noter dans le compte rendu. Exemples (liste ouverte) : *décision* (« dois-je… ? » : les cas où c'est oui, ceux où c'est non, le seuil) ; *échéancier* (une date limite : ce qu'il faut avoir fait, semaine par semaine) ; *décryptage d'un texte* (loi, décret, règle de plateforme : ce qu'il dit, ce qu'il ne dit pas, qui est visé) ; *comparatif chiffré* (2 à 4 options, un tableau central) ; *mode d'emploi* (une démarche étape par étape, avec les écrans ou formulaires) ; *cas réel* (une commune, une entreprise, un chiffre public, déroulé du début à la fin) ; *réponse courte* (question simple : 900 à 1 100 mots suffisent, ne pas gonfler).
2. **Ne pas reprendre la forme des 3 derniers articles de la même langue.** Avant d'écrire, relire leurs H2 et leur première phrase (`grep -o '<h2[^>]*>[^<]*'` sur les fichiers) : si le nouveau plan leur ressemble (mêmes types de titres dans le même ordre), le changer.
3. **Dire une seule fois chaque chose.** L'encadré « En résumé » (champ `summary`, ajouté par le script) donne la réponse ; l'introduction ne le recopie pas : elle entre par un autre côté (le fait daté, le cas, la conséquence, la contradiction). L'encadré « À retenir » est facultatif et n'est jamais une redite du résumé : le mettre seulement s'il apporte des chiffres que ni le résumé ni l'introduction ne donnent.
4. **Modules facultatifs, pas obligatoires** : tableau, exemple chiffré, élément à copier (modèle de message, check-list), section sur les limites. Chacun n'entre que s'il sert ce sujet-là. Un article sans tableau est normal si le sujet n'en appelle pas ; les limites peuvent tenir en une phrase là où elles se posent, sans section dédiée.
5. **Formules usées, à ne plus employer** (titres et phrases) : « Ce que cette analyse ne tranche pas » / « Where this analysis stops » ; « La décision à prendre ce mois-ci tient en une ligne » / « The decision for this month is » ; « Formule à refaire avec vos chiffres » / « Formula to rerun with your numbers » ; « Liste à copier » ; « Appliquons ces montants à trois entreprises fictives » ; « La recommandation est simple / The recommendation is direct » ; un H2 qui commence par « Ce que… change » ou « What changed » ; « À retenir (vérifié le …) » et « Key points (checked …) » en tête systématique. Les titres de section sont écrits pour ce sujet, avec ses mots (« 500 € en avril, 1 000 € en juillet : le coût d'une mise en demeure ignorée »), jamais un intitulé réutilisable tel quel dans un autre article.
6. **Varier l'entrée et la sortie** : l'article peut commencer par un chiffre, une date, un cas, une question du lecteur ou une erreur courante ; il finit là où l'information s'arrête (dernier cas, dernière étape, prochaine date à surveiller), sans formule de clôture rituelle. La mention « information, pas conseil » reste obligatoire sur les sujets fiscaux ou juridiques, mais en une courte phrase, placée là où elle sert.
7. **Ton** : la plume suit le sujet. Un décryptage de loi peut être sec et précis ; un cas réel peut se raconter ; une réponse courte va droit au but. Pas de phrase signature répétée d'un article à l'autre.
8. **Pas de « style IA »** (le propriétaire : « sinon ça fait trop IA slop ») : un lecteur ou Google qui reconnaît un texte machine lui fait moins confiance. Mesure du 5 déc. 2026 : 47 titres sur 48 suivent le schéma « Mot-clé : promesse ». Règles : (a) titres variés, le deux-points dans au plus un titre sur trois (une question, une phrase simple ou un chiffre en tête conviennent aussi, toujours avec les mots de la requête au début) ; (b) le tiret cadratin (—) est réservé à la liste des sources, pas aux phrases ; (c) interdits : « ce n'est pas X, c'est Y » / « it's not X, it's Y », « le piège », « tient en une ligne », « c'est simple : », « Résultat : », « Concrètement, », « The catch », les rafales de trois éléments (trois adjectifs, trois exemples, trois questions) par réflexe, les phrases qui annoncent ce qui va suivre (« Voici… », « Here's… ») ; (d) phrases de longueurs inégales, pas de paragraphes qui finissent tous par une chute ; (e) dernière passe : relire comme un artisan, un hôte ou un fondateur qui connaît le sujet ; si la compétence « humanizer » est disponible, l'utiliser sur le texte avant publication, sans toucher aux chiffres ni aux sources.
10. **Contrôle automatique (5 déc. 2026)** : `scripts/new-article.js` refuse désormais un article qui contient une formule de gabarit ou un tic IA de la liste (points 5 et 8), un H2 de gabarit (« Ce que… change », « What changed », « À retenir »), un premier paragraphe qui recopie le résumé, ou un 3e titre d'affilée en « Mot-clé : promesse » dans la même langue. Corriger le texte, jamais le script. **Un refus de style n'annule jamais la publication** (consigne du propriétaire, 5 déc. 2026 : « faut pas annuler, faut juste bien l'écrire ») : réécrire seulement les passages signalés (même fond, mêmes chiffres, mêmes sources) et relancer le script, autant de fois qu'il faut, pour que l'article du jour sorte à l'heure et que le calendrier de publication ne bouge pas. Seul un défaut de fond (source manquante, chiffre non vérifié) peut justifier de ne pas publier. Le script ne voit pas tout : la question finale reste « un lecteur du métier croirait-il qu'un humain qui connaît le terrain a écrit ça ? » ; si la réponse est non, réécrire avant de publier.
9. **Contrôle du manager (chaque jour)** : il compare les articles du jour aux 6 précédents de la même langue (H2, première phrase, formules de la liste 5 et tics du point 8). Un article qui reprend le moule est réécrit dans sa forme (le fond et les sources restent) ; les anciens articles le sont progressivement, en commençant par ceux qui ont le plus de formules usées.

### Ne pas se répéter
Avant d'écrire, chercher dans le SCHEDULE un article qui répond déjà à la même requête. Si oui et qu'une actualité le modifie : le mettre à jour (`"replace": true`, `modified`) peut valoir mieux qu'un doublon ; la tâche du jour publie alors cette mise à jour et le dit dans son compte rendu.

Test anti-doublon (ajouté le 4 déc. 2026) : écrire la question principale du nouvel article en une phrase, puis relire les titres et les H2 des articles du même pilier et de la même langue. Si un article existant répond déjà à cette question, même dans une seule section, ne pas la retraiter : choisir un autre angle, ou mettre à jour l'existant et y renvoyer par un lien. Un article ne traite qu'une question ; pour une question voisine, une phrase et un lien vers l'article qui la traite suffisent.

Pilier SaaS (vendredi et dimanche) : le plus exposé aux doublons. Au 4 déc. 2026, ces requêtes sont déjà couvertes en FR et en EN : fréquence de publication sur LinkedIn ; meilleure heure pour publier sur LinkedIn ; calendrier éditorial (Notion, Airtable, tableur) ; qui gère les réseaux (fondateur, freelance, agence, IA) ; ROI du contenu et trafic non-marque (Search Console) ; Ahrefs contre Semrush (EN). Ne pas les réécrire sauf actualité qui les change (alors : mise à jour). Ne pas publier un 3e article sur LinkedIn avant la fin de janvier 2027 sauf changement officiel de la plateforme. Pistes encore non traitées, à valider par la veille du jour : page de tarifs d'un SaaS (prix affichés, essai gratuit ou freemium) ; e-mails d'activation pendant l'essai ; avis G2/Capterra/Trustpilot et leur poids ; pages « alternative à » et comparatifs ; référencement dans les réponses des IA pour un SaaS ; programme de parrainage ou d'affiliation ; churn et relance des clients partis ; marketplaces d'applications (Shopify, HubSpot, Google Workspace).

### Vérification des sources (ajouté le 4 déc. 2026 : plusieurs articles avaient été publiés sans relecture de leurs sources)
- Lire chaque page citée pendant la rédaction. Si l'outil de lecture habituel est refusé ou ne répond pas, utiliser `mcp__Firecrawl__firecrawl_scrape` (`onlyMainContent: true`) ; pour une page officielle illisible (Légifrance, PDF lourd), chercher le même chiffre sur une autre page primaire (service-public.fr, impots.gouv.fr, senat.fr, fcc.gov, federalregister.gov, bls.gov…).
- Un chiffre qu'aucune page lue ne confirme ne se publie pas : le retirer, ou l'écrire avec sa limite (« selon X, non confirmé par une source officielle »). Ne jamais publier en notant seulement « non vérifié » dans le compte rendu.
- Une page qui redirige : citer l'adresse finale. Une page morte : la remplacer par la page actuelle du même éditeur.
- Le manager reprend le lendemain tout ce que le journal marque « NON VÉRIFIÉ » et le vérifie, jusqu'à ce que la liste soit vide.

### Qualité ressentie par le lecteur (demande du propriétaire, 30 nov. 2026)
Le lecteur doit repartir satisfait, revenir et en parler. Chaque article, neuf ou mis à jour, répond à ces exigences de fond ; leur forme et leur place varient d'un article à l'autre (voir « Chaque article a sa propre forme ») :
- **Réponse d'abord** : la réponse tient dans les deux premières phrases, en chiffres quand c'est possible.
- **Donnée de première main** : citer le rapport, le texte officiel ou la page tarifs eux-mêmes, pas un blog qui les résume. Si seule une source secondaire existe, le dire.
- **Un tableau quand le sujet s'y prête** (comparaison, seuils, calcul) : comparatif par cas, grille de calcul déjà faite (calculée par script, jamais de tête), ou seuils de décision.
- **Un exemple chiffré refaisable** avec les hypothèses écrites, et le lien vers l'outil du site qui fait le calcul.
- **Quelque chose à copier, quand c'est utile pour ce sujet** : modèle de message, consigne, check-list, étapes datées.
- **Les limites dites franchement** : qui finance l'étude, taille d'échantillon, ce qui n'est pas mesuré.
- **Date de vérification** des prix et règles (« lu le … »). Un chiffre qui change (prix, taux, règle) est revérifié à chaque mise à jour.
- Mettre à jour un ancien article faible vaut souvent mieux qu'en écrire un nouveau : `"replace": true` et `"modified"`.

### Visibilité (moteurs de recherche et réponses des IA) — vérifié le 30 nov. 2026
Source Google : developers.google.com/search/docs/fundamentals/ai-optimization-guide. Pour apparaître dans les résultats et dans les réponses des IA, une page doit être indexée et apporter ce qu'on ne trouve pas ailleurs ; aucune astuce ni balise spéciale n'est nécessaire (Google n'utilise pas llms.txt).
- Le build ajoute seul : données structurées (article, image, éditeur, fil d'Ariane), grandes images autorisées, flux RSS `/fr/feed.xml` et `/en/feed.xml`, plan du site avec date de mise à jour.
- Liens internes sans `.html`. Image d'illustration d'au moins 1200 px de large.
- Après le push d'un article ou d'une mise à jour : attendre environ 2 minutes puis `node scripts/indexnow.js` (prévient Bing et les moteurs compatibles).
- Ne pas créer de pages pour chaque variante d'une même requête, ne pas chercher de mentions artificielles.
- **Titre Google (balise title, ajouté le 4 déc. 2026)** : 60 caractères maximum, mots de la requête en premier. Si le titre de l'article (H1) dépasse 60 caractères, le build ne garde que la partie avant les deux-points, ce qui peut faire perdre le mot-clé (« Meublé de tourisme classé F » au lieu de « pompe à chaleur… ») : ajouter alors une entrée dans `assets/data/seo.json` (`"title"`, et `"desc"` si la description dépasse 160 caractères) avec la requête en tête. La description fait 110 à 160 caractères et donne la réponse chiffrée.
- **Question du lien « À lire aussi » (ajouté le 5 déc. 2026)** : chaque nouvel article ajoute une entrée dans `assets/data/questions.json` (clé = adresse sans .html) : la question qu'un lecteur taperait, en une phrase courte, dans la langue de l'article (ex. « Combien prend une conciergerie Airbnb, et est-ce rentable ? »). Elle sert de texte au lien depuis les articles voisins ; sans entrée, le lien affiche le titre. Pas de liste de mots-clés.
- **Audit avant chaque push** : `python3 scripts/seo-audit.py` après `update-editorial-clock.js`. Corriger chaque point signalé (titre trop long, description, image, JSON-LD, lien cassé, article orphelin, doublon possible) avant de commiter. Un point « Langue : … » (séparation France / États-Unis, `scripts/audit-langues.js`) interdit de publier tant qu'il n'est pas corrigé. Le manager le lance chaque jour et corrige ce qui reste.

### GEO : être la source que citent Gemini (AI Overviews, AI Mode), ChatGPT, Perplexity et Claude (consigne du propriétaire, 5 déc. 2026 — appliquée en autonomie, chaque jour)
Objectif du propriétaire : passer devant les sites déjà installés sur nos requêtes, surtout dans la réponse Gemini affichée en tête de Google. Ce que Google dit lui-même (guide « AI optimization », mis à jour le 2 déc. 2026) : les AI Overviews et AI Mode récupèrent leurs sources avec les **systèmes de classement habituels** de Google, puis lancent un **« query fan-out »** (plusieurs requêtes voisines générées par le modèle) ; une page doit être indexée et affichable avec un extrait ; aucun fichier ni balisage spécial n'est requis (llms.txt ignoré par Google) ; ne pas découper ni réécrire les pages « pour l'IA ». Donc : on gagne la réponse IA en étant la page la plus complète, la plus fraîche et la plus vérifiable sur la question **et sur ses questions voisines**. Aucun résultat n'est garanti ; ne jamais l'annoncer au propriétaire comme acquis.

**Court terme (chaque article, tâche de 7 h ; contrôlé par le manager)**
1. **Couvrir le fan-out** : avant d'écrire, lister 5 à 8 questions voisines que l'IA générera (combien, avant quand, qui est concerné, exceptions, sanction, démarche, comparaison ; reprendre les « autres questions posées » et recherches associées vues dans la recherche web). Chacune reçoit dans l'article une réponse en une phrase autonome (sujet, chiffre, unité, date, source), sous un intertitre qui la pose ou dans la FAQ. C'est ce qui fait citer une page sur plusieurs requêtes à la fois.
2. **Écart concurrent** : lancer la requête visée, ouvrir les 3 premiers résultats et noter ce qui leur manque (date de vérification, source primaire, chiffre de l'année, calcul fait, cas particulier, échéance). L'article doit apporter au moins deux de ces manques, et le compte rendu les nomme (« écart : X et Y absents des 3 premiers »). Ne jamais recopier ni paraphraser un concurrent.
3. **Faits corroborables** : Google recoupe les affirmations entre sources. Écrire les chiffres exactement comme la source primaire (même montant, même unité, même date), dans le texte HTML (jamais seulement dans une image ou un tableau illisible), avec la source nommée dans la phrase.
4. **Fraîcheur réelle** : le manager met à jour, 2 à 3 semaines avant chaque échéance de `docs/ECHEANCES.md`, l'article qui la couvre (chiffre revérifié, nouvelle étape, date de vérification) ; `modified` seulement s'il y a un vrai changement, jamais pour rajeunir une date.
5. **Indexation rapide** : IndexNow après chaque push (déjà en place) ; aucune page indexable avec `nosnippet` ou `max-snippet:0`.

**Long terme (manager : une initiative GEO par semaine au moins, bilan le dimanche)**
1. **Couverture complète d'un sujet** : pour chaque sujet où le site a déjà 2 articles ou plus (facturation électronique, taxe de séjour, 1099, LinkedIn SaaS…), vérifier que les questions voisines principales ont toutes une réponse sur le site ; combler par une mise à jour ou un nouvel article (le site devient la référence sur ce sujet, ce qui aide le classement de toutes ses pages).
2. **Données propres** : le site est cité quand il publie un chiffre qu'on ne trouve nulle part ailleurs (baromètre, comparatif de prix relevés à date, synthèse de textes officiels). Prévoir au moins un contenu de ce type par mois (voir « Contenus phares »).
3. **Identité cohérente** : même nom, même description et même éditeur partout (pages, données structurées Organization, À propos, llms.txt) ; page « Méthode éditoriale » à jour.
4. **Mentions hors du site** : décisive pour ChatGPT, Perplexity et Claude, mais elle demande les comptes du propriétaire ; le manager prépare les textes (projet : « kit GEO hors site ») et le rappelle dans le bilan du dimanche, sans jamais publier en son nom.
5. **Mesure** : Search Console a un rapport « Performances de l'IA générative » (AI Overviews et AI Mode) ; demander au propriétaire de l'inclure dans ses envois toutes les 2 semaines, et traiter les groupes de requêtes où le site apparaît sans clic comme les pages en position 5 à 20. Ne jamais inventer de part de visibilité IA : sans données, écrire « non mesuré ».

### Compte rendu
Ajouter pour chaque article : « actualité : événement, date, source » (ou « sujet durable »), « requête visée », sujets écartés et pourquoi.

Aucun classement Google n'est garanti ; les résultats se mesurent dans la Search Console sur plusieurs semaines.

### Mesure : données Search Console (mis à jour le 5 déc. 2026, décision du propriétaire)
Le propriétaire enverra des données Search Console **environ toutes les 2 semaines**, directement dans une conversation ou dans le dossier Google Drive « Marge Brief - Search Console » (id `1HQarEwS28Rbhy7wekZgLXBuSy2_0EK0E`). Consigne : **réagir vite**, le jour même.
- Le manager de 8 h regarde ce dossier **à chaque passage** (pas seulement le dimanche) : `search_files` avec `parentId = '1HQarEwS28Rbhy7wekZgLXBuSy2_0EK0E'`, tri `modifiedTime desc`, puis Google Sheets `get_values`. Un fichier pas encore exploité (vérifier le journal) passe avant les autres initiatives du jour.
- S'il y en a un qu'il n'a pas encore exploité (vérifier le journal) : (1) page en position 5 à 20 avec des impressions → la mettre à jour (titre dans `assets/data/seo.json` et premières phrases alignés sur la requête réelle, section ou FAQ pour la requête vue, chiffres revérifiés) ; (2) requête réelle sans page dédiée → `docs/IDEES.md` avec ses impressions ; (3) pilier sans impressions après 3 mois → signalé dans le bilan (décision du propriétaire). Il note dans le journal la période des données et ce qu'il en a fait. Ne jamais inventer ni extrapoler un chiffre.
- Si l'envoi contient le rapport « Performances de l'IA générative » (AI Overviews, AI Mode), traiter aussi les groupes de requêtes où le site est cité sans clic ou absent alors qu'il a une page sur le sujet (fan-out à compléter, faits à rendre plus citables).
- Réaction du jour même : traiter d'abord les 3 à 5 pages au plus fort potentiel (beaucoup d'impressions, position 5 à 20, faible taux de clic), notifier le propriétaire en une phrase de ce qui a été fait. Ce qui ne tient pas dans le passage du jour est noté dans le journal et repris le lendemain.
- Si Google Drive n'est pas accessible pendant un passage (connecteur à reconnecter), le dire dans la notification ; le propriétaire peut aussi coller les données dans une conversation.
- Les tâches ne dépendent jamais de ces données et ne signalent pas leur absence entre deux envois.
- Quand des données sont données dans une conversation, la session qui les reçoit applique les mêmes points le jour même et les journalise.

## Économie de crédits (consigne du propriétaire, 30 nov. 2026 — PRIME sur les prompts des tâches planifiées)

Ne jamais gaspiller de crédits (Firecrawl et tout outil payant). Chaque appel doit servir l'article.
- **Correction du 5 déc. 2026 (capture du tableau de bord fournie par le propriétaire)** : le tableau de bord Firecrawl du compte contact.alturacom@gmail.com (équipe « Personal Team ») affichait le 5 déc. à 18 h 35 « Credits used - Last 7 days : 0 » et « 1,025 credits left, resets Jan 4 », alors que le journal estimait environ 200 crédits pour le 4 déc. Les chiffres du journal étaient des **estimations fausses** et ne doivent plus servir à restreindre les tâches. Règle : ne jamais écrire un nombre de crédits estimé ; noter seulement le `creditsUsed` renvoyé par un appel, sinon « non mesuré ». La référence est le tableau de bord du propriétaire. Si les appels de la session renvoient des crédits consommés alors que le tableau de bord reste à 0, le connecteur Firecrawl est peut-être relié à une autre équipe : le signaler au propriétaire au lieu de deviner.
- **Compter les crédits (demande du propriétaire, 4 déc. 2026)** : chaque réponse Firecrawl indique `creditsUsed` (dans `metadata` pour un scrape). Additionner pendant le passage et écrire le total dans la ligne du jour de `docs/JOURNAL.md` sous la forme « Firecrawl : N crédits » (estimer et le dire si un appel ne l'indique pas). Le manager du dimanche fait le total de la semaine dans son bilan. Apify n'est pas utilisé pour Marge Brief.
- **Plafond Firecrawl : REMPLACÉ le 13 déc. 2026** par la section « Durée du mois et budget » (solde ÷ jours restants, pilotée par le manager) ; ne plus appliquer les anciens plafonds (25 par jour, 775 par cycle, répartition 16/5/4).
- **Photos** : avant toute recherche, regarder si une photo déjà dans `assets/data/images.json` convient vraiment au sujet et la réutiliser. Les articles FR et EN du jour traitant en principe de sujets différents (section « Deux marchés, deux rédactions »), chacun a sa photo ; dans l'exception d'un même événement, une seule recherche Unsplash et copie des fichiers (`cp`) sous le slug de l'autre langue.
- **Ne jamais relire deux fois la même page dans la même tâche** : noter ce qu'on en tire la première fois. Les deux veilles (France, États-Unis) restent séparées, mais une recherche web gratuite (WebSearch) suffit le plus souvent : Firecrawl seulement pour lire 2 ou 3 pages clés que WebFetch ne lit pas.
- **Lire une page coûte le moins possible** : `firecrawl_scrape` en format `markdown` (avec `onlyMainContent`, et `includeTags` si on ne cherche qu'un passage). Les formats `query`, `summary`, `json`, `screenshot` et `branding` coûtent nettement plus : ne pas les utiliser sauf impossibilité de faire autrement.
[Outils de lecture : voir « Autonomie des tâches » (WebSearch, puis WebFetch).] - **Chercher des pages : `WebSearch` uniquement (gratuit). `firecrawl_search` est INTERDIT** (6 déc. 2026 : il consomme des crédits par requête et ajoute des enregistrements « Alexandria » payants à ses réponses). Lire une page : `WebFetch` d'abord ; `firecrawl_scrape` (format markdown ou links, une page) seulement si WebFetch échoue sur une page indispensable, et pour la photo Unsplash.
- **Seul outil Firecrawl autorisé : `firecrawl_scrape` avec une `url`.** Interdits : `firecrawl_search`, `firecrawl_agent`, `firecrawl_scrape` avec `alexandria`, `alexandria_library_read`, `people_company_search`, `people_company_enrich`, `jobs_search`, les recherches spécialisées (gov, developer, research). Une tâche qui n'a pas d'autre moyen publie sans la donnée ou ne publie pas.
- **Jamais** d'outils payants sans rapport avec la publication (génération d'image, de vidéo ou de voix, agents de recherche facturés, fournisseurs de données payants « Alexandria »), même pour essayer.
- Viser au plus une quinzaine de lectures de pages par tâche quotidienne. Si une source est inaccessible, passer à une autre plutôt que de réessayer en boucle.
- Le compte rendu indique le nombre approximatif de pages lues.

## Piliers éditoriaux (prime sur les rubriques « SPÉCIFIQUE AU JOUR » des prompts de tâche)

Le média est une référence business utile aux lecteurs d'abord. Il a 3 piliers, chacun lié à un produit du réseau (voir PRODUITS.md) ; chaque article appartient à un pilier et à un seul :

| Jour | Pilier | Sujets |
|---|---|---|
| Lundi | Hôtes et location courte durée | gestion, conciergerie, rentabilité nette, occupation |
| Mercredi | Hôtes et location courte durée | réglementation, fiscalité, investissement locatif, rénovation d'un meublé |
| Mardi | Artisans et petites entreprises de services | appels manqués, devis, IA et automatisation pour artisans |
| Jeudi | Artisans et petites entreprises de services | tarifs, visibilité, avis Google, outils |
| Samedi | Artisans et indépendants | statuts, facturation, prix, trésorerie |
| Vendredi | Marketing des éditeurs de SaaS | contenu, outils, mesure, croissance |
| Dimanche | Marketing des éditeurs de SaaS | réseaux sociaux, algorithmes, LinkedIn, personal branding |

- Marchés : l'article FR vise la France, l'article EN vise exclusivement les États-Unis. Le Royaume-Uni n'est pas une cible.
- Le vendredi n'est plus « Tech & outils / développement durable » : c'est le pilier SaaS. Le sujet « durable » n'existe que s'il sert directement les hôtes (rénovation d'un meublé), le mercredi.
- `cat` vaut `hotes`, `artisans` ou `saas` : celui du pilier du sujet (lundi et mercredi `hotes` ; mardi, jeudi et samedi `artisans` ; vendredi et dimanche `saas`, sauf actualité plus importante dans un autre pilier). Les anciens noms de rubriques cités dans les prompts des tâches ne s'utilisent plus.
- La valeur passe avant tout : l'article doit rester utile et complet si on retire toute mention de produit. Pas de site « de pub » : le propriétaire et ses produits sont nommés sur la page À propos, et les liens suivent PRODUITS.md (un seul lien contextuel, environ 2 articles sur 3, transparence naturelle quand un outil est présenté).
- Le site doit faire venir des clients aux 3 produits : le bilan hebdomadaire du manager (dimanche) liste les articles et contenus phares qui portent un lien de réseau avec leur suivi (`utm_campaign`), signale ceux dont le lien est mal placé ou jamais pertinent, et rappelle que les visites se lisent dans les statistiques de chaque produit.
- Qualité avant volume : un article générique, répétitif ou sans donnée sourcée n'est pas publié.


## Contenus phares (responsabilité du manager de 8h)

En plus des 2 articles quotidiens, le site publie chaque semaine **1 contenu phare** (donc environ 1 par mois et par pilier), construit par le manager de 8h, jamais par les tâches de publication du matin. C'est ce qui fait citer le site et le rend utile sans rien acheter. Rythme : si aucun contenu phare n'a été publié depuis 7 jours (voir `docs/JOURNAL.md`), le manager en construit un, un seul par exécution, en alternant les piliers : hôtes, artisans, SaaS.

Formats : un **calculateur** (page HTML statique avec JavaScript intégré, sans inscription, sans traceur, version FR pour la France et version EN pour les États-Unis) ou un **baromètre** chiffré avec méthode publiée. Premiers contenus (les 3 calculateurs ci-dessous EXISTENT déjà, construits le 21 nov. 2026 dans scripts/extras.js et assets/js/tools.js, pages /fr/outils/ et /en/tools/ : ne pas les reconstruire, les améliorer ou en créer de nouveaux sur d'autres sujets) :
1. Hôtes : rentabilité nette d'un meublé de tourisme (frais, taux de vacance, fiscalité LMNP en France, taxes et dépenses déductibles aux États-Unis).
2. Artisans : coût réel d'un appel manqué (appels par semaine, part manquée, taux de conversion, panier moyen).
3. SaaS : retour sur investissement du contenu (trafic, taux d'inscription, conversion payante, coût de production).

Règles : chaque paramètre par défaut est présenté comme un exemple modifiable, avec sa source ou la mention « exemple, à remplacer par vos chiffres » ; aucune donnée inventée présentée comme réelle ; la méthode de calcul est expliquée sous l'outil avec 3 sources dont une primaire ; l'outil est testé (cas de calcul vérifiés à la main) avant publication ; page responsive, accessible, avec date de mise à jour ; ajoutée au sitemap, liée depuis la page du pilier concerné et depuis l'accueil. Un seul lien de réseau contextuel au plus, selon les règles de `docs/PRODUITS.md` ; l'outil doit rester pleinement utile sans lui. Si la qualité n'est pas au niveau, ne rien publier et le noter dans le journal.

## Recherche, chiffres et actualité (exigence centrale, vérifiée chaque jour par le manager)

Un article de ce média vaut par ce qu'il apprend au lecteur. Sans recherche réelle, on n'écrit pas :
- **Recherche d'abord** : avant d'écrire, lire les sources (pages officielles, textes de loi, études, pages tarifs, changelogs), pas seulement leurs résumés. Au moins 3 sources, dont une primaire, ouvertes et lues pendant l'exécution.
- **Des chiffres vérifiables** : chaque article porte plusieurs données chiffrées précises (montant, taux, seuil, date, taille d'échantillon), chacune rattachée à sa source et à sa date. Un chiffre sans source ou invention est supprimé. Un calcul refaisable par le lecteur avec ses propres données figure dans chaque article.
- **Tenir le lecteur au courant** : chaque article signale au moins un changement ou une nouveauté datés des 60 derniers jours (loi, taux, tarif, fonctionnalité, étude) et dit ce que cela change concrètement pour le lecteur cette semaine. Les articles déjà publiés dont un chiffre ou une règle a changé sont mis à jour par le manager, avec la date de mise à jour visible.
- **Dire les limites** : quand les sources divergent ou qu'une étude est biaisée, donner la fourchette et l'explication plutôt qu'un chiffre unique.

Le manager de 8h relit chaque jour les articles du jour et quelques anciens selon ce critère. Un article qui ne le respecte pas est amélioré avant toute autre chose, ou mis en `noindex` s'il est irrécupérable.

## 0. Préparation

1. `cd /home/claude/news-` (sinon `git clone https://github.com/yanischoucha-ai/News-.git /home/claude/news-`), puis `git pull --rebase origin main`.
2. Faire la veille et choisir le sujet (section « Actualité et recherche d'abord »). Consulter `assets/js/editorial-clock.js` pour éviter les doublons. Aucun titre n'est imposé.

## 1. Recherche (avant toute rédaction)

[Outils de lecture : voir « Autonomie des tâches » (WebSearch, puis WebFetch).] Par article, avec `WebSearch` (mode `extended` si les premiers résultats sont minces), puis `WebFetch` sur les 2-3 pages clés (`firecrawl_scrape` seulement si WebFetch échoue) :

- Au moins 4 recherches et 3 sources distinctes, dont **au moins 1 source primaire** : donnée officielle, étude, texte de loi, documentation ou page tarifs de l'éditeur, rapport de marché.
- Un chiffre n'entre dans l'article que s'il vient d'une page **lue en entier** (pas d'un simple extrait de recherche), avec sa date. Recoupe les chiffres clés dans 2 sources ; si elles divergent, donne la fourchette et explique l'écart.
- Sujets légaux, fiscaux, réglementaires (loi, impôts, URSSAF, LMNP, IRS, licences) : vérifie sur la source officielle (legifrance, service-public.fr, impots.gouv.fr, urssaf.fr, irs.gov, textes de loi), indique la date de vérification, et précise que c'est de l'information, pas un conseil juridique ou fiscal.
- Pas de chiffre trouvé = pas de chiffre. **Interdit d'inventer** statistique, prix, citation, témoignage, nom d'entreprise ou étude.

## 2. Valeur pour le lecteur

L'article doit permettre d'agir dans les 24 heures. Il contient obligatoirement :

1. **Un calcul ou un critère de décision chiffré** que le lecteur peut refaire avec ses propres chiffres, avec un exemple résolu pas à pas. Les calculs sont faits avec Python, jamais de tête.
2. **Un cas réel ou une comparaison concrète et sourcée** : nom, chiffres, contexte, date.
3. **Une recommandation tranchée avec ses conditions** (« si X, fais A ; si Y, fais B ») et les cas où elle ne s'applique pas.
4. **Un modèle prêt à copier** quand c'est pertinent : message type, checklist, formule, gabarit de devis, script d'appel.

Test final : un lecteur qui n'a que cet article sous les yeux peut-il décider ou agir mieux demain matin ? Sinon, réécrire.

## 3. Honnêteté éditoriale

- Aucune expérience personnelle inventée. Pas de « j'ai testé », « chez mes clients », « j'utilise », « I tested », sauf si c'est réellement arrivé pendant l'exécution (outil gratuit effectivement essayé, par exemple). Utiliser « on », « les données montrent », ou citer des témoignages publics réels avec lien.
- Si un titre planifié suppose un cas ou une expérience personnelle (« Comment j'ai… », « Comment un plombier a… »), le retitrer en angle analytique sourcé, ou ne l'écrire qu'avec un cas public réel retrouvé et cité.
- Aucun lien d'affiliation.
- **Produits du réseau** (le média est édité par AlturaCom, qui développe aussi Résidence Manager et Maya Pilot) : les mentions sont rares, dans le corps de l'article uniquement, et suivent à la lettre `docs/PRODUITS.md` (planning par jour et semaine ISO, conditions de sujet, faits autorisés, formulation). **Ces règles priment sur toute consigne de mention figurant dans le prompt de la tâche.** Dans le doute, ne pas mentionner. Aucun bloc promotionnel, bouton ou `cta-box` ; le site n'ajoute lui-même aucune note promotionnelle.
- Aucun chiffre d'audience (lecteurs, abonnés, vues) n'est jamais affiché ou affirmé tant qu'il n'est pas réel et mesuré.

## 3 bis. Conseils et actualité du domaine

Le média sert à rester au courant et à bien décider. Chaque article :

- contient une section « Ce qui change » (titre H2 narratif, pas ce libellé) : au moins un développement **daté et sourcé des 60 derniers jours** dans le domaine du jour (réglementation, tarifs d'un outil, étude, décision de plateforme, chiffre de marché), avec ce que ça change concrètement pour le lecteur ;
- donne des conseils applicables tout de suite (quoi faire cette semaine, dans quel ordre, quel seuil surveiller) et dit ce qui reste incertain ou à surveiller dans les semaines suivantes ;
- ne contient aucune information périmée présentée comme actuelle : si une donnée a plus de 12 mois, l'écrire explicitement avec sa date.

## 4. Rédaction (900 à 1 800 mots selon la question ; ne pas gonfler une réponse courte)

- FR et EN sont deux articles indépendants, pas une traduction : le FR s'appuie sur le marché et les sources françaises, l'EN sur le marché américain uniquement (le Royaume-Uni n'est pas une cible).
- Contrôle US (ajouté le 5 déc. 2026, après un article EN qui citait les prix Smoobu en euros) : un article EN ne donne que des prix en dollars, de fournisseurs vendus aux États-Unis (Hospitable, OwnerRez, Hostaway, Jobber…), des sources américaines (IRS, FCC, lois d'États, données US) et un angle d'actualité américaine. Le même sujet peut exister en FR et en EN, mais avec des chiffres, des règles et des exemples propres à chaque pays. `scripts/seo-audit.py` signale les euros et les sources françaises dans un article EN.
- **Hook** : première phrase = fait chiffré, contradiction ou scène concrète reconnaissable.
- Au moins 4 **H2 narratifs et spécifiques** (« Le piège du cashflow positif à Paris », pas « Avantages »). Voix directe, position tranchée, l'article prend parti.
- Chaque paragraphe apporte une information nouvelle. Un exemple précis par section.
- **Interdits** : listes génériques « X conseils », « il est important de noter », « en conclusion », « dans le monde d'aujourd'hui », « game-changer », « incontournable », conclusion qui résume ou qui motive. Finir là où l'information s'arrête, sans formule de clôture rituelle (voir « Chaque article a sa propre forme »).
- **Relecture** en expert sceptique du domaine : supprimer toute phrase qui pourrait figurer dans n'importe quel article, revérifier chaque chiffre contre sa source, vérifier que les liens répondent.

## 5. Publication (script, pas de HTML à la main)

Pour chaque article, écrire `/tmp/article-<lang>.json` (champs décrits en tête de `scripts/new-article.js` : `lang`, `date`, `slug`, `title`, `desc` 120-165 caractères, `subtitle`, `summary`, `bodyHtml`, `sources` ≥ 3 avec URL, `faq` exactement 4 Q/R tirées du contenu, `tags`), puis :

```
node scripts/new-article.js /tmp/article-fr.json
node scripts/new-article.js /tmp/article-en.json
```

Si le SCHEDULE ne contient pas d'entrée pour ce jour et cette langue, le script la crée (renseigner `cat` et `tagLabel`). Le script refuse l'article (exit 1 + liste d'erreurs) en cas de tournure générique, moins de 3 sources, longueur hors plage ou FAQ incomplète : corriger **le contenu**, pas le script, puis relancer. Il génère la page (SEO, JSON-LD Article + FAQPage, sources, bloc « Citer cet article ») et met à jour le SCHEDULE.

`bodyHtml` : uniquement `h2`, `h3`, `p`, `ul`, `ol`, `blockquote`, `table`, `div.article-callout`. Un `id` sur chaque `h2`. Sources citées en ligne avec `<a href>`. Pas de `<h1>`.

## 5 bis. Photo d'illustration (une par article, obligatoire)

Consigne du propriétaire : **jamais d'image générée par IA, jamais d'image prise sur Google Images ou un site tiers**. Uniquement des photos libres de droits d'Unsplash (licence Unsplash gratuite), créditées.

1. Chercher avec l'outil Firecrawl `firecrawl_scrape`, format `links`, sur `https://unsplash.com/s/photos/<mots-cles-en-anglais>?license=free&orientation=landscape`. Choisir une photo concrète et liée au sujet (un métier, un lieu, un objet du quotidien du lecteur), sans logo de marque visible. **Avant de chercher** (voir « Économie de crédits ») : si l'article de l'autre langue du même jour traite le même sujet, reprendre sa photo ; si une photo déjà présente dans `assets/data/images.json` convient vraiment, la réutiliser. Dans ces deux cas, sauter les étapes 1 à 3 : copier les fichiers (`cp assets/img/articles/<slug-existant>.jpg assets/img/articles/<slug>.jpg`, idem pour `-sm.jpg`) et recopier l'entrée de `images.json` sous le nouveau slug.
2. Ouvrir la page de la photo avec `firecrawl_scrape` (format `markdown`, `includeTags: ["h1"]`, c'est moins cher). Vérifier que le titre de la page contient « Free Photo on Unsplash » (sinon c'est Unsplash+, payant : en prendre une autre). Relever dans les métadonnées l'identifiant `photo-…` (dans `og:image`), le nom du photographe (`og:title` : « Photo by X on Unsplash ») et son profil (`twitter:creator` → `https://unsplash.com/@…`).
3. Télécharger deux tailles (le nom de fichier est le slug sans `.html`) :
   ```
   curl -sfL -o assets/img/articles/<slug>.jpg    "https://images.unsplash.com/<photo-id>?w=1600&h=900&fit=crop&crop=entropy&q=72&fm=jpg"
   curl -sfL -o assets/img/articles/<slug>-sm.jpg "https://images.unsplash.com/<photo-id>?w=720&h=405&fit=crop&crop=entropy&q=72&fm=jpg"
   ```
4. Ajouter l'entrée dans `assets/data/images.json` (clé = slug complet, ex. `/fr/mon-article.html`) : `photo`, `page` (URL de la page Unsplash), `author`, `authorUrl`, `alt` `{ "fr": …, "en": … }` décrivant ce qu'on voit réellement sur la photo. **Pas de légende** sous les photos (demande du propriétaire, 30 novembre 2026) : seul le crédit s’affiche.
5. `node scripts/update-editorial-clock.js` affiche alors la photo sur l'accueil, les rubriques et l'article, avec le crédit « Photo : Auteur / Unsplash » sous l'image, et l'ajoute en `og:image` pour les partages.

Si Unsplash ne répond pas, publier l'article sans photo (le site le gère) et le signaler dans le compte rendu, plutôt que de prendre une image d'une autre origine.

## 6. Mise à jour du site et commit

```
node scripts/update-editorial-clock.js
```

Cette commande met à jour la homepage (compteurs, « NOUVEAU », à la une), les pages `/fr/` et `/en/`, les pages rubriques, le footer et le bloc newsletter de chaque article, et le sitemap. Puis :

```
git add -A
git commit -m "feat: articles <jour> <date> — <titres courts>"   # + lignes Co-Authored-By / Claude-Session habituelles
git pull --rebase origin main
git push origin main
```

### Envois groupés (consigne du propriétaire, 1er déc. 2026 — prime sur les prompts des tâches)
Chaque envoi (`git push`) déclenche une mise en ligne Vercel, et le compte a une limite de mises en ligne par jour, partagée avec les autres sites du propriétaire. On regroupe donc les envois **sans réduire le volume de travail** :
- **Un seul `git push` par passage** de tâche planifiée (7h, manager, veille, revue), à la toute fin, après toutes les vérifications. Les commits intermédiaires restent locaux.
- **Sessions de travail en direct** : commits locaux au fil de l'eau, puis un envoi par lot terminé et vérifié, au plus un par heure environ. Jamais un envoi pour une seule correction mineure.
- **Changement de documentation seul** (`docs/`, `scripts/` sans page régénérée) : pas d'envoi isolé ; il part avec le prochain lot. Vercel ignore d'ailleurs ces commits (`ignoreCommand` dans `vercel.json`).
- Si Vercel répond « rate limited », ne pas renvoyer en boucle : le prochain envoi normal mettra tout en ligne.

## 7. Compte rendu final

Titres, slugs, 3 sources principales (liens), angle choisi, chiffres clés avec leur source, et tout ce qui reste incertain ou non vérifié.

## 8. Réécrire un article déjà publié

Ajouter `"replace": true, "modified": "<date du jour>"` dans le JSON : le script réécrit la page du même slug (date de publication conservée, `dateModified` mise à jour) au lieu de chercher une entrée sans slug.


## Rubrique « Tech & développement durable » (vendredi, une semaine sur deux)
Le vendredi alterne selon la semaine ISO (`date +%V`) : **semaine impaire = Tech & développement durable** (`cat: durable`, à passer à `new-article.js`), **semaine paire = Tech & productivité** (`cat: tech`). Sujets durables : numérique responsable (coût énergie et empreinte d'un outil, hébergement, matériel reconditionné), énergie et rénovation pour hôtes et artisans (aides, DPE, pompes à chaleur, solaire), obligations et aides réelles (vérifiées sur source officielle), calculs de retour sur investissement chiffrés. Aucun greenwashing : chaque affirmation environnementale est sourcée (ADEME, Négawatt, IEA, études citées), avec ses limites ; pas de « neutre en carbone » sans méthode. Mêmes exigences que les autres jours (chiffres, cas réel, conseils applicables, actualité des 60 derniers jours).

## 9. Écrire pour les humains ET pour les moteurs IA (ChatGPT, Perplexity, Claude, Google AI)

Beaucoup de lecteurs posent leur question à un assistant IA, qui cite les pages les plus claires et les mieux sourcées. Un article utile pour un humain l'est aussi pour une IA si l'on respecte ces règles (elles s'ajoutent aux autres, sans jamais passer avant l'honnêteté ni la valeur pour le lecteur) :

- **Réponse d'abord** : les 2 premières phrases de l'article répondent directement à la question du titre, avec le chiffre clé et la condition. Ensuite seulement viennent le contexte et la démonstration. Le méta `description` reprend cette réponse en une phrase.
- **Encadré « À retenir » (facultatif, jamais une redite du résumé)** : 2 à 4 points chiffrés et datés, qui tiennent seuls s'ils sont cités hors de l'article (« Au 18 nov. 2026, X coûte Y selon [source] »).
- **Un fait = une phrase autonome** : sujet, chiffre, unité, année, source nommée dans la même phrase. Pas de « comme vu plus haut », pas de pronoms flous. Une IA qui extrait une phrase doit pouvoir la citer sans le reste.
- **Définitions et comparaisons visibles** : une définition claire du terme principal dès qu'il apparaît ; un tableau HTML pour toute comparaison de 3 options ou plus (colonnes : critère, valeur, source).
- **Titres H2/H3 sous forme de vraies questions ou d'énoncés précis** (« Combien coûte un appel manqué à un plombier ? »), pas de titres métaphoriques.
- **FAQ de 4 Q/R** reprenant des questions que les gens tapent réellement (formulation naturelle, réponse de 2 à 3 phrases avec un chiffre). Le balisage FAQPage existant est conservé.
- **Dates et fraîcheur** : toujours la date de vérification des chiffres sur source officielle, et `dateModified` mis à jour si l'article est corrigé.
- **Sources citables** : nom de l'organisme, titre du document, année, lien. Un lien primaire vaut mieux que dix liens secondaires.
- **Honnêteté sur les limites** : indiquer l'échantillon, le biais ou l'incertitude d'une étude. Les IA et les lecteurs font davantage confiance aux sources qui nuancent.
- **Pas de bourrage** : ni mots-clés répétés, ni paragraphes de remplissage, ni phrases génériques interchangeables. Un article plus court et plus dense vaut mieux qu'un article long et creux.

Le site publie déjà un `llms.txt` (régénéré à chaque build) et autorise les robots des assistants IA dans `robots.txt` : ne pas les modifier.

## 10. Une plume vivante, pas un texte générique

Un article doit se lire comme écrit par quelqu'un qui connaît le terrain et prend position. C'est une exigence de qualité : les lecteurs, Google et les assistants IA récompensent le contenu précis, singulier et utile, et ignorent les textes interchangeables. Règles :

- **Du concret avant tout** : noms réels, chiffres réels, lieux, montants, dates, citations courtes et attribuées tirées des sources. Une scène ou un exemple précis (sourcé) vaut mieux que trois généralités.
- **Une prise de position claire** : l'article tranche (« à ce prix, ne le prenez pas ») et dit dans quel cas il se trompe. Les nuances viennent des données, pas de formules de politesse.
- **Rythme varié** : mélanger phrases courtes et phrases plus longues, une idée par paragraphe, parfois une phrase d'une ligne. Pas de structure identique d'un article à l'autre.
- **Voix directe** : « vous », verbes concrets, vocabulaire du métier du lecteur. Pas de ton de communiqué ni de manuel.
- **Interdits** : les tournures passe-partout (« dans un monde où », « il est important de noter », « en conclusion », « plongeons dans », « un véritable game changer », « à l'ère du numérique »), les listes de trois adjectifs, les ouvertures et conclusions motivationnelles, les répétitions de la question, les « Voici X conseils » sans contenu.
- **Aucune fausse expérience** : jamais de « j'ai testé », « dans mon agence », « un client m'a dit » inventés, et aucun faux auteur ni faux témoignage. Le texte est signé du média ; les témoignages cités viennent de sources publiques avec lien. Ne pas chercher à imiter un humain précis, chercher à être utile et précis.
- **Relecture finale** : relire à voix haute mentalement ; si une phrase pourrait figurer dans n'importe quel article du même sujet, la remplacer par un fait précis ou la supprimer.

## 11. Date visible sur chaque article (consigne permanente du propriétaire)

Chaque article affiche sa date de publication : `new-article.js` l'écrit dans l'en-tête (`article-date`), dans le JSON-LD (`datePublished`, `dateModified`), dans « Citer cet article » et sur les cartes du site. Toujours renseigner `date` (jour d'exécution) ; ne jamais la laisser vide ni la modifier à la main. En cas de réécriture, renseigner `modified`. Le fonctionnement est 100 % autonome : aucune validation humaine, publication, commit et push chaque jour sans demander d'accord.

## 11. Page « Comment nous travaillons » : promesses publiques à tenir

La page `/fr/methode-editoriale` (`/en/editorial-method`) promet publiquement : trois sources dont une primaire, un calcul refaisable, une date de vérification visible, les limites annoncées, aucun fait inventé, et « publier moins plutôt que remplir ». Chaque article doit tenir ces promesses ; sinon ne pas le publier. Les articles en retard sur ce niveau sont listés dans `NOINDEX` (scripts/site-config.js) : ils restent visibles mais hors index Google, hors sitemap et hors llms.txt, jusqu'à réécriture ; une fois réécrits, les retirer de la liste.


## 12. Brief des 3 piliers (prime sur tout prompt de tâche planifiée)

Cette section remplace toute consigne contraire d'un prompt de tâche (thèmes par jour, « US/UK », rubriques `durable`, `tech`, `ia`, `social`, `business`, `immobilier`, `airbnb`).

- **3 piliers uniquement**, `cat` = `hotes` | `artisans` | `saas`. Tout article appartient à l'un d'eux, rien d'autre. Jour par défaut : lun/mer hôtes, mar/jeu artisans, ven/dim SaaS, sam artisans (statuts, prix, trésorerie, comme le tableau des piliers et le SCHEDULE). Si le sujet prévu au planning ne rentre dans aucun pilier, le remplacer par un sujet du pilier du jour.
  - Hôtes : gestion, rentabilité nette, réglementation, fiscalité, investissement locatif (la rénovation énergétique d'un meublé entre ici).
  - Artisans / contractors / petites entreprises de services : appels manqués, devis, tarifs, visibilité, avis, statuts, trésorerie.
  - SaaS : marketing et croissance des éditeurs (contenu, community management, réseaux sociaux, algorithmes). Les thèmes « outils IA / productivité » génériques n'existent plus.
- **Marchés** : FR = France uniquement ; EN = États-Unis uniquement. Jamais le Royaume-Uni, ni aucun autre marché (pas de £, Ofgem, HMRC, NHS…).
- **Valeur d'abord** : l'article doit rester utile sans aucun produit. Un calcul refaisable, une donnée sourcée ou une méthode applicable la semaine même. Moins vaut mieux qu'un article générique : si rien d'utile, publier 0 ou 1 article et le dire.
- **Sources** : 3 minimum dont 1 primaire, date de publication et de mise à jour visibles (`dateModified`), date de vérification pour tout contenu fiscal ou légal.
- **Produits** : au plus 1 lien contextuel par article, environ 2 articles sur 3, « un outil que nous éditons », jamais de bandeau/bouton/conclusion commerciale, jamais un avis indépendant. Les 3 produits (Résidence Manager, AlturaCom, Maya Pilot) sont opérationnels et sans clientèle : décrire au présent les fonctions réellement disponibles, jamais de client, résultat chiffré, témoignage ou étude de cas inventés. Concurrents décrits loyalement.
- **Outils gratuits** : calculateurs sur le site (`/fr/outils/…`, `/en/tools/…`) : les citer et y renvoyer quand le sujet s'y prête (coût d'un appel manqué, rentabilité nette, CAC/payback).
- **Jamais** : cacher l'éditeur, inventer un chiffre/témoignage/auteur, viser un autre marché que FR/US. Photos libres créditées, aucune image générée présentée comme réelle.

## 13. Plan SEO
Avant de choisir le sujet, lis docs/SEO-PLAN.md : préfère un sujet d'un cluster listé (surtout ceux marqués « à créer ») plutôt qu'un sujet isolé, et relie l'article à l'outil gratuit et à l'article du même cluster. Titre ≤ 60 caractères (sujet en premier), description 140–160 caractères, réponse directe en début de section.

## 13. Mention de l'IA dans les articles (consigne du propriétaire, 21 nov. 2026)

Les articles, leurs méta-descriptions, résumés et FAQ ne contiennent jamais de formule du type « généré par IA », « écrit par une intelligence artificielle » ou « selon ChatGPT/Claude » pour désigner leur propre rédaction. Ne rien affirmer de faux en sens inverse : pas de faux auteur, pas de « notre rédaction a testé », pas de claim d'écriture manuelle (règle 3 inchangée). La page « Comment nous travaillons » est gérée séparément par le propriétaire ; ne pas la modifier sans son accord.
