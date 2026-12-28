/* ==========================================================================
   PORTFOLIO-DATA.JS — SEUL FICHIER À REMPLIR POUR PERSONNALISER TON SITE
   ==========================================================================
   Mode d'emploi rapide :
   1. Les champs déjà renseignés proviennent de ton CV et de ton Google Doc.
      Les champs encore à compléter sont laissés VIDES ("") ou [].
   2. Dépose tes captures d'écran / GIFs / portrait dans `assets/images/`
      puis indique leur chemin ci-dessous.
   3. Avant la mise en ligne finale / soutenance, passe `showAuthorHints`
      à `false` pour masquer les éventuels encarts optionnels restants.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  config: {
    // Passe à `false` avant ta soutenance / mise en ligne finale
    showAuthorHints: false,
    // Année affichée dans le pied de page
    year: "2026",
    // Intitulé du diplôme / établissement
    institution: "IUT Montpellier-Sète · BUT Informatique",
    trackCode: "RACDV",
    trackName: "Réalisation d'applications : conception, développement, validation",
  },

  /* ------------------------------------------------------------------------
     1. IDENTITÉ & PAGE D'ACCUEIL (Slide 6 : Présentation, Parcours, Post-BUT, CV)
     ------------------------------------------------------------------------ */
  profile: {
    fullName: "Oyann Mayet",
    monogram: "OM",
    headline: "BUT 2 Informatique · Parcours RACDV",
    tagline: "Conception logicielle, applications interactives & rigueur technique.",
    // Portrait affiché dans la fiche signalétique de l'accueil
    photo: "assets/images/photoProfil.jpg",
    photoAlt: "Portrait d'Oyann Mayet",
    location: "Montpellier · Permis B et véhiculé",
    availability: "Stage 8–10 semaines · 5 avril au 11 juin 2027",
    focusArea: "Développement logiciel & Java",

    // ÉTAPE 1 (Slide 6) : Présentation de soi (valeurs, personnalité, PPP)
    // Paragraphe 1 affiché dans le Hero · Paragraphe(s) suivant(s) dans la section « Qui je suis »
    aboutParagraphs: [
      "Étudiant en 2e année de BUT Informatique (parcours RACDV) à l'IUT de Montpellier-Sète, je conçois des applications logicielles, web et interactives en m'appuyant sur la programmation orientée objet, une architecture propre et des tests automatisés.",
      "Rigoureux et méthodique, j'aime comprendre les systèmes en profondeur, du diagnostic matériel jusqu'au code back-end. En dehors de l'informatique, mes centres d'intérêt — la musculation, la nutrition, l'anatomie et l'automobile — reflètent ma discipline, ma curiosité pour le fonctionnement concret des mécanismes et mon goût pour la progression régulière.",
    ],

    values: [
      "Rigueur",
      "Esprit d'équipe",
      "Sens du diagnostic",
      "Qualité logicielle",
      "Curiosité technique",
    ],

    // ÉTAPE 3 (Slide 6) : Projet professionnel et projet de formation post-BUT
    postButParagraphs: [
      "Après la validation de mon BUT Informatique (parcours RACDV), j'envisage de poursuivre mes études en Master informatique afin d'approfondir mes compétences techniques et d'élargir mes perspectives professionnelles.",
      "Je n'ai pas encore arrêté de spécialisation précise pour le moment : je compte m'appuyer sur mes prochains projets, mon stage et ma troisième année pour affiner mon choix vers le domaine qui me correspond le mieux.",
    ],
    postButGoals: [
      "Poursuite d'études en Master informatique",
      "Validation du BUT 3 RACDV",
      "Spécialisation à affiner via les projets et le stage",
    ],

    // ÉTAPE 4 (Slide 6) : CV en PDF à télécharger
    cvPath: "assets/cv/MAYET-Oyann-CV.pdf",
    cvUpdatedAt: "Document PDF à jour · Consultation et téléchargement direct",
  },

  /* ------------------------------------------------------------------------
     2. PARCOURS DE FORMATION & EXPÉRIENCES (Slide 6 Étape 2 + Grille "Parcours")
     ------------------------------------------------------------------------ */
  timeline: [
    {
      period: "2025 — Présent",
      type: "Formation · Projets",
      title: "BUT Informatique — Parcours RACDV (2e année)",
      place: "IUT de Montpellier-Sète · Université de Montpellier",
      description:
        "Formation orientée conception, développement et validation d'applications. Réalisation de projets concrets : plateforme web PHP 8 MVC sécurisée (RGPD, PDO, PHPUnit, GitLab CI), application logicielle interactive en JavaFX (modélisation UML, JUnit 5) et programmation système sous Linux en C (gestion de processus avec fork, exec et pipes).",
      highlights: [
        "Java / JavaFX & UML",
        "PHP 8 MVC & SQL",
        "C / Linux",
        "GitLab CI & Agile",
      ],
    },
    {
      period: "2024 — 2025",
      type: "Formation",
      title: "Baccalauréat Général — Maths, NSI & Maths Expertes",
      place: "Lycée Georges Pompidou — Castelnau-le-Lez",
      description:
        "Baccalauréat Général avec les spécialités Mathématiques et Numérique et Sciences Informatiques (NSI), complétées par l'option Mathématiques Expertes. Acquisition de bases solides en algorithmique, programmation et raisonnement logique.",
      highlights: [
        "Spécialité Mathématiques",
        "Spécialité NSI",
        "Option Maths Expertes",
      ],
    },
    {
      period: "2023",
      type: "Stage d'immersion",
      title: "Stage d'immersion professionnelle en informatique",
      place: "Dell Technologies — Montpellier",
      description:
        "Découverte de l'organisation technique d'un grand groupe informatique : supervision d'infrastructures serveurs, réseaux d'entreprise et sensibilisation aux solutions de cybersécurité. Observation de la maintenance matérielle des postes, du diagnostic de dysfonctionnements, des procédures de support technique et des méthodes de travail collaboratif sur la gestion de parcs.",
      highlights: [
        "Infrastructures & Réseaux",
        "Sensibilisation cybersécurité",
        "Diagnostic & Support",
        "Travail collaboratif",
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     3. COMPÉTENCES TECHNIQUES & HUMAINES (Bloc aperçu sur l'accueil)
     ------------------------------------------------------------------------ */
  skillGroups: [
    {
      title: "Développement & Langages",
      items: [
        "Java 21 (POO, JavaFX, FXML)",
        "PHP 8.4 / 8.5 (MVC natif)",
        "C (Système Linux)",
        "SQL (MariaDB, SQLite)",
        "CSS & Notions C# / Unity",
      ],
    },
    {
      title: "Conception, Web & Sécurité",
      items: [
        "Architecture MVC, PSR-4 & Façades",
        "Modélisation UML",
        "Design Patterns (Singleton, Repository)",
        "Programmation réactive (Bindings, Listeners)",
        "Sécurité applicative (XSS, RBAC, RGPD)",
      ],
    },
    {
      title: "Systèmes, Tests & DevOps",
      items: [
        "Environnement Linux (fork, exec, pipes)",
        "Git & GitLab (branches, Merge Requests)",
        "Intégration continue (GitLab CI) & Maven",
        "Tests unitaires (PHPUnit, JUnit 5)",
        "Documentation PHPDoc",
      ],
    },
    {
      title: "Méthodes, Langues & Savoir-être",
      items: [
        "Méthode Agile (Trello, suivi itératif)",
        "Pair programming & Travail en équipe",
        "Débogage méthodique & Esprit analytique",
        "Anglais B2 (technique & documentation)",
        "Espagnol B1",
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     4. LES 3 RÉALISATIONS (Slides 8 & 9 : 1 page web dédiée par réalisation)
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "projet-1",
      number: "01",
      pageUrl: "projets/projet-1.html",
      category: "academique",
      categoryLabel: "Projet académique · SAÉ 3A",

      // Identité visuelle propre au projet 01 (Encre Outremer & Craie)
      theme: {
        bg: "#edf1f6",
        surface: "#f9fbfd",
        accent: "#1d4273",
        soft: "#dbe5f1",
      },

      title: "Plateforme Alumni — Suivi des anciens étudiants (SAÉ 3A)",
      summary:
        "Application web back-end en PHP natif sans framework conçue pour centraliser le suivi des anciens étudiants des huit départements et du PREA de l'IUT de Montpellier-Sète.",

      period: "Semestre 3 · 2026",
      duration: "3 mois (BUT 2 · S3)",
      team: "Équipe de 6 étudiants",
      role: "Sécurité, cycle de vie des comptes (RBAC / RGPD) & tests",

      coverImage: "assets/images/alumni-proof-1.png",
      coverAlt: "Annuaire multicritère Rechercher des alumni en mode Administrateur sur la plateforme Alumni IUT Montpellier-Sète",
      coverCaption:
        "Interface Administrateur (RBAC) de l'annuaire multicritère permettant de filtrer, trier et administrer les profils des anciens étudiants des 8 départements de l'IUT.",

      // Renseigne tes liens GitLab / démo si publics (sinon laisse "")
      links: {
        repo: "",
        demo: "",
        doc: "",
      },

      // CHAPITRE 1 — Contexte & contraintes
      context:
        "Réalisée sur 3 mois au semestre 3 de ma deuxième année de BUT Informatique, cette commande académique répondait à un besoin réel de l'IUT de Montpellier-Sète : centraliser le suivi des anciens étudiants de ses huit départements et du PREA. Développée en équipe de six étudiants, la plateforme devait offrir un outil fiable, maintenable et respectueux de la confidentialité des données.",
      constraints: [
        "PHP 8.4 / 8.5 natif sans framework (architecture MVC, autoloading PSR-4)",
        "Traitement métier 100 % côté serveur sans JavaScript métier",
        "Accès base de données MariaDB via PDO (DataObject / Repository)",
        "Conformité stricte au RGPD et contrôle d'accès par rôles (RBAC)",
      ],

      // CHAPITRE 2 — Méthodes de travail & Contribution personnelle
      methodology:
        "Nous avons suivi une démarche agile structurée autour d'un tableau Trello et d'un dossier d'analyse, associée à un workflow collaboratif rigoureux sur GitLab : branches dédiées par fonctionnalité, Merge Requests avec revues de code et pipeline d'intégration continue (GitLab CI) exécutant automatiquement les tests PHPUnit sur SQLite.",
      personalContribution:
        "Ma contribution s'est concentrée sur la sécurité et le cycle de vie des comptes utilisateurs : authentification, gestion des sessions et des rôles (RBAC), verrouillage à la première connexion avec paramétrage du consentement RGPD, et édition de l'espace personnel. J'ai également conçu l'interface d'administration des profils, mis en place le masquage dynamique des données personnelles selon les droits et préférences, et rédigé 40 tests unitaires PHPUnit documentés en PHPDoc.",

      // CHAPITRE 3 — Résultats obtenus & Preuves commentées
      resultsSummary:
        "La plateforme livrée intègre un annuaire multicritère, un module d'export CSV, un fil d'événements, une gestion complète des comptes et des rôles, ainsi que plus de 100 tests automatisés validés en intégration continue.",
      proofs: [
        {
          src: "assets/images/alumni-proof-1.png",
          title: "Trace n° 1 — Annuaire multicritère & administration des profils",
          comment:
            "Vue Administrateur de l'annuaire permettant de filtrer les anciens étudiants selon 8 critères combinés (nom, ville, année, département, formation, option, état de fiche, situation professionnelle), avec tri par colonne, pagination, sélection multiple et accès direct à l'édition des fiches.",
          alt: "Capture de l'annuaire multicritère Rechercher des alumni en mode Administrateur",
        },
        {
          src: "assets/images/alumni-proof-2.png",
          title: "Trace n° 2 — Espace « Mon compte » Alumni, RBAC & consentement RGPD",
          comment:
            "Vue connectée en tant qu'Alumni illustrant directement ma contribution : menu dynamiquement adapté au rôle (RBAC), informations d'identité et cursus IUT verrouillés/certifiés, gestion de la sécurité (changement de mot de passe, suppression de compte), accès aux accords de communication RGPD et édition complète de la fiche personnelle.",
          alt: "Capture de la page Mon compte en rôle Alumni avec sécurité, RGPD et édition de fiche",
        },
      ],
      videoEmbedUrl: "",
      videoTitle: "",

      // CHAPITRE 4 — Compétences travaillées
      techStack: [
        "PHP 8.4 / 8.5",
        "Architecture MVC",
        "PSR-4",
        "MariaDB & PDO",
        "SQLite",
        "PHPUnit",
        "GitLab CI",
        "PHPDoc",
        "Trello",
      ],
      technicalSkills: [
        "Architecture MVC back-end en PHP natif (autoloading PSR-4, patrons DataObject et Repository)",
        "Sécurité applicative : authentification, gestion des sessions/rôles (RBAC), protection XSS et validation par expressions régulières",
        "Conformité RGPD : consentement obligatoire à la première connexion et masquage conditionnel des données personnelles",
        "Qualité logicielle : rédaction de 40 tests unitaires PHPUnit (sur plus de 100), documentation PHPDoc et pipeline GitLab CI sur SQLite",
      ],
      humanSkills: [
        "Travail collaboratif en équipe agile de 6 développeurs (pilotage Trello et dossier d'analyse)",
        "Discipline Git en équipe : branches dédiées, Merge Requests et revues de code",
        "Sensibilisation aux enjeux éthiques et juridiques liés à la protection des données personnelles",
      ],
      butCompetences: ["Réaliser", "Administrer", "Gérer", "Conduire", "Collaborer"],

      // CHAPITRE 5 — Bilan & Posture réflexive
      retrospective:
        "Ce projet m'a permis de consolider l'architecture MVC back-end en PHP natif ainsi que les réflexes de sécurité applicative (protection XSS, validation regex, RBAC et masquage conditionnel RGPD). Il a également renforcé mes pratiques de qualité logicielle (tests automatisés PHPUnit, GitLab CI) et mon aisance dans une organisation de projet agile en équipe.",
    },

    {
      id: "projet-2",
      number: "02",
      pageUrl: "projets/projet-2.html",
      category: "academique",
      categoryLabel: "Projet académique · BUT 1",

      // Identité visuelle propre au projet 02 (Sauge Forêt & Ambre)
      theme: {
        bg: "#edf3ec",
        surface: "#f8fbf8",
        accent: "#1f543b",
        soft: "#dce9dc",
      },

      title: "Jeu de Blackjack en terminal — Refonte POO & IA probabiliste",
      summary:
        "Jeu de Blackjack multi-joueurs en terminal développé en binôme en Java natif, mené d'une version procédurale vers une architecture orientée objet de dix classes intégrant une IA probabiliste (Monte-Carlo).",

      period: "Novembre 2025 — Janvier 2026",
      duration: "3 mois (BUT 1 · S1)",
      team: "Binôme (2 étudiants)",
      role: "Logique métier, modèle de cartes POO & cohérence globale",

      // Projet 100 % terminal : affichage éditorial structuré sans cadre image
      hideVisuals: true,
      coverImage: "",
      coverAlt: "",
      coverCaption: "",

      links: {
        repo: "",
        demo: "",
        doc: "",
      },

      context:
        "Réalisé de novembre 2025 à janvier 2026 lors de ma première année de BUT Informatique à l'IUT de Montpellier-Sète, ce projet consistait à concevoir un jeu de Blackjack interactif directement dans le terminal. Développé en binôme en Java natif, le programme devait évoluer à travers trois étapes progressives : version procédurale de base, ajout des règles étendues, puis refonte complète en Programmation Orientée Objet.",
      constraints: [
        "Développement en Java natif avec interface entièrement en terminal",
        "Cahier des charges strict imposant les signatures de méthodes et de classes",
        "Progression incrémentale en trois jalons : procédural, règles avancées, puis refonte POO complète",
      ],

      methodology:
        "Nous avons travaillé de manière étroitement collaborative en combinant séances de pair programming et suivi de versions sur GitLab. Cette organisation nous a permis de sécuriser chaque jalon et de faire évoluer sereinement la base procédurale vers une architecture modulaire composée de dix classes Java.",
      personalContribution:
        "Au sein de ce développement commun, ma contribution s'est principalement portée sur la logique des cartes, des scores et des mécaniques de jeu : génération et mélange du sabot multi-paquets, pioche des joueurs et du croupier, calcul dynamique des scores avec gestion de l'As, puis implémentation des options de double mise, d'assurance et d'abandon. Lors de la refonte orientée objet, j'ai conçu les classes socles du modèle de cartes (Card, CardSequence, Shoe) et assuré la vérification transversale de la cohérence des attributs et des interactions avec le moteur de jeu et l'IA.",

      resultsSummary:
        "L'application livrée permet de jouer en multi-joueurs (humains et ordinateur) avec un sabot multi-paquets et l'ensemble des règles avancées, tout en intégrant une IA probabiliste (simulations de Monte-Carlo et matrices d'espérance de gain) ainsi qu'un mode de simulation statistique pour évaluer sa stratégie.",
      proofs: [],
      textProofs: [
        {
          tag: "Architecture POO · 10 classes",
          title: "Classes socles Card, CardSequence & Shoe",
          detail:
            "Refonte complète d'une base procédurale vers un modèle orienté objet modulaire respectant des signatures strictement imposées : génération et mélange du sabot multi-paquets, encapsulation des séquences de cartes et calcul dynamique de la valeur de l'As.",
        },
        {
          tag: "Moteur de jeu en terminal",
          title: "Multi-joueurs & règles avancées complètes",
          detail:
            "Gestion simultanée de joueurs humains et d'ordinateurs dans le terminal avec toutes les règles étendues du Blackjack : pioche joueurs/croupier, double mise, assurance et abandon.",
        },
        {
          tag: "Algorithmique & probabilités",
          title: "IA Monte-Carlo & simulation statistique",
          detail:
            "Vérification transversale des interactions entre le modèle de cartes et l'IA probabiliste (simulations de Monte-Carlo et matrices d'espérance de gain), complétée par un mode de simulation statistique pour évaluer une stratégie.",
        },
      ],
      videoEmbedUrl: "",
      videoTitle: "",

      techStack: [
        "Java",
        "POO",
        "Algorithmique",
        "Simulations Monte-Carlo",
        "GitLab",
        "Terminal",
      ],
      technicalSkills: [
        "Maîtrise des fondamentaux de Java et transition de la programmation procédurale vers la Programmation Orientée Objet (encapsulation, structuration en 10 classes)",
        "Conception et réutilisation de structures de données métier (Card, CardSequence, Shoe)",
        "Algorithmique : mélange aléatoire de sabot multi-paquets et modélisation probabiliste (simulations de Monte-Carlo, matrices d'espérance de gain)",
        "Débogage rigoureux et contrôle transversal de la cohérence entre le moteur de jeu et l'IA",
      ],
      humanSkills: [
        "Collaboration étroite en binôme et pratique du pair programming",
        "Rigueur face à un cahier des charges aux signatures strictement imposées",
        "Suivi et synchronisation de code sur GitLab",
      ],
      butCompetences: ["Réaliser", "Optimiser", "Collaborer"],

      retrospective:
        "Ce projet m'a permis de maîtriser les fondamentaux de Java et de comprendre concrètement l'apport de la Programmation Orientée Objet (encapsulation, découpage modulaire, lisibilité) par rapport à une approche procédurale. Il a aussi renforcé mes bases en algorithmique, mon exigence de débogage et l'efficacité du travail en binôme.",
    },

    {
      id: "projet-3",
      number: "03",
      pageUrl: "projets/projet-3.html",
      category: "academique",
      categoryLabel: "Projet académique · SAÉ S2.01",

      // Identité visuelle propre au projet 03 (Terre Cuite & Sable — en écho au thème parchemin)
      theme: {
        bg: "#f6ece5",
        surface: "#fdf9f6",
        accent: "#9e341c",
        soft: "#eedad0",
      },

      title: "Interface graphique Dominion-Seaside (SAÉ S2.01)",
      summary:
        "Interface graphique complète du jeu de cartes Dominion-Seaside développée en binôme avec Java 21, JavaFX et Maven, pilotant un moteur en boîte noire via des interfaces façades dans une architecture réactive de neuf vues.",

      period: "Mai — Juin 2026",
      duration: "2 mois (BUT 1 · S2)",
      team: "Binôme (2 étudiants)",
      role: "Vue ChoosePlayersView, événements, bindings & UI JavaFX",

      coverImage: "assets/images/dominion-cover.png",
      coverAlt: "Plateau de jeu Dominion-Seaside en JavaFX avec thème parchemin, main du joueur et réserves de cartes",
      coverCaption:
        "Vue principale du jeu (GameView) habillée en thème parchemin avec la police Caribbean : suivi temps réel des adversaires, compteurs réactifs du joueur courant et réserves interactives de l'extension Seaside.",

      links: {
        repo: "",
        demo: "",
        doc: "",
      },

      context:
        "Réalisé de mai à juin 2026 lors de ma première année de BUT Informatique à l'IUT de Montpellier-Sète, ce projet (SAÉ S2.01, phase 2) consistait à concevoir l'interface graphique complète du jeu de cartes Dominion-Seaside. Développée en binôme avec Java 21, JavaFX et Maven, l'application devait piloter un moteur de jeu fourni en boîte noire (incluant les cartes communes et celles de l'extension Seaside) exclusivement via des interfaces façades (IGame, IPlayer, ICard), sans aucune saisie console.",
      constraints: [
        "Développement en Java 21 avec JavaFX (FXML / CSS) et gestion de projet Maven",
        "Pilotage d'un moteur de jeu fourni en boîte noire (cartes communes + extension Seaside)",
        "Dialogue exclusif via les interfaces façades (IGame, IPlayer, ICard), sans saisie console",
        "Séparation stricte entre la logique métier et l'interface graphique événementielle",
      ],

      methodology:
        "Nous avons collaboré sur GitLab autour d'une architecture modulaire composée de neuf vues JavaFX (associées à leurs fichiers FXML et six feuilles CSS) suivant le principe du composant qui est son propre contrôleur. Les mises à jour de l'interface reposaient sur une approche réactive combinant propriétés observables, bindings et listeners.",
      personalContribution:
        "Ma contribution principale a porté sur la fenêtre de sélection des joueurs (ChoosePlayersView) : activation du flux au démarrage, conception des fichiers Java, FXML et CSS, choix dynamique de 2 à 4 participants, validation des noms et chargement forcé de la police personnalisée. J'ai également contribué aux autres vues du projet, notamment par l'écriture d'EventHandler sur GameView, la co-écriture des bindings et listeners dans CurrentPlayerView et PopUpView, l'animation de zoom sur CardSupplyView ainsi que des ajustements FXML et CSS sur OtherPlayersView et ScoresView.",

      resultsSummary:
        "L'application livrée intègre la configuration de 2 à 4 joueurs, des réserves interactives (zoom au survol, compteurs de cartes et d'embargos), la gestion de la main, des adversaires et des fenêtres contextuelles (Yes/No, cartes temporaires), ainsi qu'un écran de fin de partie habillé en thème parchemin avec la police Caribbean et des effets sonores.",
      proofs: [
        {
          src: "assets/images/dominion-proof-1.png",
          title: "Trace n° 1 — Sélection des joueurs (ChoosePlayersView) & thème parchemin",
          comment:
            "Ma contribution principale sur le projet : fenêtre d'ouverture conçue en Java, FXML et CSS gérant le choix dynamique de 2 à 4 joueurs via la liste déroulante, la validation des noms saisis, le chargement forcé de la police Caribbean et le lancement fluide vers le plateau.",
          alt: "Capture de la fenêtre ChoosePlayersView permettant de choisir de 2 à 4 joueurs et leurs noms",
        },
        {
          src: "assets/images/dominion-cover.png",
          title: "Trace n° 2 — Plateau de jeu (GameView), bindings & réserves Seaside",
          comment:
            "Assemblage des vues réactives pilotées par les interfaces façades : barre des adversaires (OtherPlayersView), phase d'action et bouton Skip (EventHandler sur GameView), compteurs synchronisés par bindings/listeners (Actions, Buys, Money, Draw, Discard, Pirate Ships sur CurrentPlayerView) et réserves de cartes Seaside avec compteurs et zoom au survol (CardSupplyView).",
          alt: "Capture du plateau complet Dominion-Seaside avec main de cartes et réserves à droite",
        },
      ],
      videoEmbedUrl: "",
      videoTitle: "",

      techStack: [
        "Java 21",
        "JavaFX",
        "FXML",
        "CSS",
        "Maven",
        "Interfaces façades",
        "Bindings & Listeners",
        "GitLab",
      ],
      technicalSkills: [
        "Développement d'interfaces graphiques événementielles en JavaFX (9 vues FXML, 6 feuilles CSS, conteneurs, animations de zoom, effets sonores)",
        "Programmation réactive par propriétés observables, bindings et listeners (CurrentPlayerView, PopUpView)",
        "Architecture par interfaces façades (IGame, IPlayer, ICard) assurant une séparation stricte entre moteur en boîte noire et IHM",
        "Conception complète de la vue ChoosePlayersView (flux de démarrage, choix dynamique de 2 à 4 joueurs, validation et police personnalisée Caribbean)",
      ],
      humanSkills: [
        "Collaboration en binôme sur une architecture multi-vues partagée sous GitLab",
        "Coordination sur l'identité visuelle (thème parchemin) et l'intégration des contributions entre vues",
        "Adaptation rigoureuse à un moteur existant fourni en boîte noire",
      ],
      butCompetences: ["Réaliser", "Conduire", "Collaborer"],

      retrospective:
        "Ce projet m'a permis de maîtriser le développement d'interfaces graphiques événementielles en JavaFX (FXML, CSS, conteneurs, animations, audio) et la programmation réactive par propriétés observables, bindings et listeners. Il a également renforcé ma compréhension de l'architecture par façades (séparation stricte entre logique métier et IHM) ainsi que mes pratiques de travail collaboratif et de suivi de versions sous GitLab.",
    },
  ],

  /* ------------------------------------------------------------------------
     5. PORTFOLIO D'APPRENTISSAGE (S4 — Parcours RACDV)
     Les 3 compétences Niveau 2 en RACDV : Administrer, Gérer, Conduire.
     ------------------------------------------------------------------------ */
  learningPortfolio: {
    introNote:
      "Ce portfolio d'apprentissage rassemble mon analyse réflexive sur les trois compétences du parcours RACDV évaluées au Niveau 2 (Administrer, Gérer, Conduire). Je m'appuie sur des situations concrètes vécues depuis mon entrée au BUT — en particulier la SAÉ 3A Alumni, le projet Blackjack en Java, mes travaux JavaFX / C sous Linux et mon stage d'immersion chez Dell Technologies — en distinguant clairement les acquis consolidés de ceux que je souhaite encore approfondir au semestre 4 et lors de mon stage du printemps 2027.",

    racdvOverview: [
      { code: "C1", name: "Réaliser", maxLevel: 3, n2Title: "Partir des exigences et aller jusqu'à une application complète", documentedHere: false },
      { code: "C2", name: "Optimiser", maxLevel: 3, n2Title: "Sélectionner les algorithmes adéquats pour répondre à un problème donné", documentedHere: false },
      { code: "C3", name: "Administrer", maxLevel: 2, n2Title: "Déployer des services dans une architecture réseau", documentedHere: true, anchor: "#comp-administrer" },
      { code: "C4", name: "Gérer", maxLevel: 2, n2Title: "Optimiser une base de données, interagir avec une application et mettre en œuvre la sécurité", documentedHere: true, anchor: "#comp-gerer" },
      { code: "C5", name: "Conduire", maxLevel: 2, n2Title: "Appliquer une démarche de suivi de projet en fonction des besoins métiers des clients et des utilisateurs", documentedHere: true, anchor: "#comp-conduire" },
      { code: "C6", name: "Collaborer", maxLevel: 3, n2Title: "Situer son rôle et ses missions au sein d'une équipe informatique", documentedHere: false },
    ],

    competences: [
      {
        id: "administrer",
        code: "Compétence 3 · Niveau 2",
        name: "Administrer",
        levelTitle: "Déployer des services dans une architecture réseau",
        summaryReflection:
          "Au fil de mes projets (SAÉ 3A Alumni, programmation système en C sous Linux, intégration continue GitLab CI) et de mon immersion chez Dell Technologies, j'ai consolidé les réflexes liés à la sécurité applicative, aux normes de conception et à la communication client-serveur. La partie administration réseau et virtualisation pure reste en cours d'approfondissement pour le semestre 4 et mon stage.",
        composantesEssentielles: [
          {
            code: "CE3.01",
            label: "en sécurisant le système d'information",
            status: "acquis",
            analysis:
              "Lors de la SAÉ 3A Alumni, j'ai pris en charge la sécurisation des accès et du cycle de vie des comptes : authentification, gestion des sessions et des rôles (RBAC), verrouillage à la première connexion, protection contre les failles XSS, validation stricte des entrées par expressions régulières et accès base de données via PDO.\n\nMon stage d'immersion chez Dell Technologies m'avait déjà sensibilisé aux enjeux concrets de cybersécurité en entreprise ; la SAÉ m'a permis d'appliquer ces principes directement dans le code dès la conception.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Espace Mon compte — Sécurité & rôle Alumni (SAÉ Alumni)", url: "", image: "assets/images/alumni-proof-2.png", note: "Navigation filtrée par rôle RBAC, gestion du mot de passe, suppression de compte et accords RGPD" },
              { label: "Immersion Dell Technologies (2023)", url: "", image: "", note: "Sensibilisation aux solutions de cybersécurité et infrastructures" },
            ],
          },
          {
            code: "CE3.02",
            label: "en offrant une qualité de service optimale",
            status: "acquis",
            analysis:
              "Sur la plateforme Alumni, le choix d'un traitement 100 % serveur en PHP 8.4/8.5 natif sans surcouche lourde et la mise en place de plus de 100 tests automatisés PHPUnit (dont 40 que j'ai rédigés) exécutés en GitLab CI ont permis de garantir un comportement fiable et sans régression à chaque évolution.\n\nJ'ai suivi la même exigence sur mon application JavaFX (tests JUnit 5 intégrés en GitLab CI) ainsi que dans mes travaux système en C sous Linux avec une démarche méthodique de débogage et d'optimisation.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Pipeline GitLab CI — PHPUnit (SAÉ Alumni) & JUnit 5 (JavaFX)", url: "", image: "", note: "Validation automatique avant fusion des branches" },
              { label: "Programmation système C sous Linux", url: "", image: "", note: "Débogage méthodique et optimisation des processus" },
            ],
          },
          {
            code: "CE3.03",
            label: "en appliquant les normes en vigueur et les bonnes pratiques architecturales et de sécurité",
            status: "acquis",
            analysis:
              "Dans la SAÉ Alumni, j'ai structuré mon code selon les standards de l'écosystème PHP : architecture MVC stricte, autoloading PSR-4, patrons DataObject, Repository et Singleton, documentation PHPDoc et conformité RGPD.\n\nEn Java, le projet Blackjack (respect rigoureux des signatures imposées et refonte POO en 10 classes) et la modélisation UML complète de l'application JavaFX m'ont habitué à respecter des conventions architecturales précises afin de garder un code lisible et maintenable en équipe.",
            relatedProjects: ["projet-1", "projet-2", "projet-3"],
            traces: [
              { label: "Architecture MVC / PSR-4 & PHPDoc (SAÉ Alumni)", url: "", image: "", note: "Respect des conventions et revues par Merge Requests" },
              { label: "Interfaces façades & 9 vues JavaFX (Dominion) / 10 classes POO (Blackjack)", url: "", image: "assets/images/dominion-proof-1.png", note: "Vue ChoosePlayersView en FXML/CSS et séparation stricte métier/IHM" },
            ],
          },
          {
            code: "CE3.04",
            label: "en assurant la continuité d'activité",
            status: "en-cours",
            analysis:
              "Sur la SAÉ Alumni et le projet JavaFX, l'usage systématique de branches Git dédiées, de Merge Requests et de pipelines GitLab CI empêche de casser la branche principale et maintient une version toujours fonctionnelle. Mon stage chez Dell Technologies m'a aussi permis d'observer la supervision de serveurs et les procédures de support et de maintenance matérielle.\n\nAvec du recul, j'ai encore peu pratiqué en autonomie la haute disponibilité, les sauvegardes automatisées ou les plans de reprise d'activité : ce sont des aspects que je compte approfondir au semestre 4 et lors de mon stage.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Workflow GitLab (branches, MR, CI) — SAÉ Alumni", url: "", image: "", note: "Garantie d'une branche principale stable" },
              { label: "Stage Dell Technologies", url: "", image: "", note: "Observation de la supervision serveurs et du support" },
            ],
          },
        ],
        apprentissagesCritiques: [
          {
            code: "AC 1",
            label: "Concevoir et développer des applications communicantes",
            status: "acquis",
            analysis:
              "Avec la SAÉ 3A Alumni, j'ai développé une application web client-serveur complète en PHP natif échangeant avec un serveur de base de données MariaDB via PDO, en gérant les requêtes HTTP, les sessions utilisateurs et les droits d'accès côté serveur.\n\nEn parallèle, mes travaux en programmation système sous Linux en C m'ont permis de comprendre la communication bas niveau entre processus via les primitives fork, exec et pipes.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Application web client-serveur PHP 8 / MariaDB (SAÉ Alumni)", url: "", image: "assets/images/alumni-proof-1.png", note: "Échanges HTTP, sessions, rôle Administrateur et requêtes multicritères PDO" },
              { label: "Projet système Linux en C", url: "", image: "", note: "Communication inter-processus (fork, exec, pipes)" },
            ],
          },
          {
            code: "AC 2",
            label: "Utiliser des serveurs et des services réseaux virtualisés",
            status: "en-cours",
            analysis:
              "J'ai utilisé des environnements isolés de façon indirecte via les runners GitLab CI pour exécuter automatiquement les suites PHPUnit sur SQLite (SAÉ Alumni) et JUnit 5 (projet JavaFX), et j'ai découvert les infrastructures serveurs et réseaux d'entreprise lors de mon immersion chez Dell Technologies.\n\nCet apprentissage reste en voie d'acquisition : je souhaite pratiquer davantage la configuration et le déploiement direct de services virtualisés ou conteneurisés (machines virtuelles réseau, Docker) au S4 et en entreprise.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Runners GitLab CI — SAÉ Alumni & JavaFX", url: "", image: "", note: "Exécution isolée des tests automatisés" },
              { label: "Immersion Dell Technologies (2023)", url: "", image: "", note: "Découverte des infrastructures serveurs et réseaux" },
            ],
          },
          {
            code: "AC 3",
            label: "Sécuriser les services et données d'un système",
            status: "acquis",
            analysis:
              "C'est le cœur de ma contribution sur la SAÉ 3A Alumni : mise en œuvre complète de l'authentification, gestion des sessions et du contrôle d'accès par rôles (RBAC), protection XSS, validation des champs par expressions régulières, requêtes PDO sécurisées et masquage dynamique des données personnelles en fonction des permissions.\n\nLes 40 tests unitaires PHPUnit que j'ai écrits vérifient notamment ces règles de sécurité et les cas limites d'accès.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Contrôle d'accès RBAC & sécurité du compte (SAÉ Alumni)", url: "", image: "assets/images/alumni-proof-2.png", note: "Espace Mon compte Alumni : données certifiées verrouillées, sécurité et RGPD" },
              { label: "40 tests unitaires PHPUnit sur la sécurité des comptes", url: "", image: "", note: "Vérification automatisée des cas d'accès et validations" },
            ],
          },
        ],
      },

      {
        id: "gerer",
        code: "Compétence 4 · Niveau 2",
        name: "Gérer",
        levelTitle: "Optimiser une base de données, interagir avec une application et mettre en œuvre la sécurité",
        summaryReflection:
          "La compétence Gérer a été fortement mobilisée sur la SAÉ 3A Alumni (MariaDB, PDO, patrons Repository et Singleton, RGPD, annuaire multicritère et export CSV) ainsi que sur le volet mathématique et statistique du projet Blackjack. La manipulation de formats de données non relationnels et l'analyse environnementale des infrastructures de stockage restent mes axes de progression pour le S4.",
        composantesEssentielles: [
          {
            code: "CE4.01",
            label: "en respectant les réglementations sur le respect de la vie privée et la protection des données personnelles",
            status: "acquis",
            analysis:
              "Sur la SAÉ 3A Alumni, la conformité RGPD était une contrainte centrale qui relevait directement de mon périmètre. J'ai conçu le verrouillage obligatoire à la première connexion afin de recueillir le consentement explicite de chaque ancien étudiant, l'interface permettant de modifier ses choix depuis son espace personnel, ainsi que le masquage dynamique des données personnelles selon les consentements et les rôles.\n\nCe travail m'a appris à traduire une obligation réglementaire concrète en règles métier testables et vérifiées automatiquement.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Espace Mon compte & accords de communication RGPD (SAÉ Alumni)", url: "", image: "assets/images/alumni-proof-2.png", note: "Gestion transparente des consentements RGPD et données verrouillées" },
              { label: "Annuaire & édition administrateur des profils", url: "", image: "assets/images/alumni-proof-1.png", note: "Affichage et modification contrôlés selon le rôle RBAC" },
            ],
          },
          {
            code: "CE4.02",
            label: "en respectant les enjeux économiques, sociétaux et écologiques de l'utilisation du stockage de données, ainsi que les différentes infrastructures (data centers, cloud, etc.)",
            status: "en-cours",
            analysis:
              "Dans la SAÉ Alumni, nous avons appliqué un principe de sobriété en limitant les données stockées et affichées au besoin réel de l'IUT (minimisation RGPD), et nous avons exécuté les tests PHPUnit sur une base SQLite légère en CI plutôt que de provisionner un serveur MariaDB complet à chaque commit. Mon stage chez Dell Technologies m'a également sensibilisé à la gestion matérielle des infrastructures.\n\nEn revanche, l'évaluation chiffrée de l'impact écologique et financier des architectures cloud ou data centers reste un sujet que je dois encore approfondir au semestre 4.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Tests CI sur SQLite léger vs MariaDB (SAÉ Alumni)", url: "", image: "", note: "Limitation des ressources consommées en intégration continue" },
              { label: "Minimisation des données personnelles (RGPD)", url: "", image: "", note: "Stockage et exposition limités au strict nécessaire" },
            ],
          },
          {
            code: "CE4.03",
            label: "en s'appuyant sur des bases mathématiques",
            status: "acquis",
            analysis:
              "Issu d'un Baccalauréat Général spécialités Mathématiques, NSI et option Maths Expertes, j'ai mobilisé ces bases dans le projet Blackjack pour travailler autour d'une IA probabiliste reposant sur des simulations de Monte-Carlo et des matrices d'espérance de gain, ainsi que sur un mode de simulation statistique permettant d'évaluer une stratégie.\n\nCôté bases de données (SAÉ Alumni), les fondements mathématiques de l'algèbre relationnelle servent directement à structurer des requêtes SQL propres pour l'annuaire multicritère.",
            relatedProjects: ["projet-2", "projet-1"],
            traces: [
              { label: "Projet Blackjack — Simulations de Monte-Carlo & espérance de gain", url: "", image: "", note: "Vérification des interactions entre modèle de cartes et IA probabiliste" },
              { label: "Requêtes multicritères SQL (SAÉ Alumni)", url: "", image: "", note: "Filtrage relationnel sur les 8 départements et le PREA" },
            ],
          },
          {
            code: "CE4.04",
            label: "en assurant la cohérence et la qualité",
            status: "acquis",
            analysis:
              "Sur la SAÉ Alumni, la cohérence des données est assurée à plusieurs niveaux : validation des saisies par expressions régulières côté serveur, centralisation des échanges base de données via les patrons DataObject / Repository et couverture par 40 tests unitaires PHPUnit vérifiant l'intégrité des opérations sur les comptes et profils.\n\nSur le projet Blackjack, j'ai aussi assuré la vérification transversale de la cohérence des attributs entre les classes socles (Card, CardSequence, Shoe), le moteur de jeu et l'IA.",
            relatedProjects: ["projet-1", "projet-2"],
            traces: [
              { label: "Validation regex, DataObject/Repository & PHPUnit (SAÉ Alumni)", url: "", image: "", note: "Contrôle d'intégrité avant persistance MariaDB" },
              { label: "Vérification transversale des classes POO (Blackjack)", url: "", image: "", note: "Cohérence des états entre sabot, scores et IA" },
            ],
          },
        ],
        apprentissagesCritiques: [
          {
            code: "AC 1",
            label: "Optimiser les modèles de données de l'entreprise",
            status: "acquis",
            analysis:
              "Pour la plateforme Alumni de l'IUT de Montpellier-Sète, nous avons conçu et exploité un modèle relationnel MariaDB capable de fédérer les anciens étudiants des huit départements et du PREA. L'intégration du design pattern Singleton pour la connexion PDO et la séparation DataObject / Repository permettent d'éviter la duplication des requêtes et de garder des accès maîtrisés et évolutifs.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Modèle MariaDB multi-départements & patron Singleton / Repository", url: "", image: "", note: "Structuration et factorisation des accès PDO" },
            ],
          },
          {
            code: "AC 2",
            label: "Assurer la confidentialité des données (intégrité et sécurité)",
            status: "acquis",
            analysis:
              "Sur la SAÉ Alumni, j'ai directement implémenté la confidentialité des données personnelles : authentification, séparation stricte des permissions via RBAC (utilisateur, administrateur), verrouillage de première connexion avec recueil du consentement RGPD, masquage dynamique des informations sensibles, protection XSS et requêtes préparées PDO pour préserver l'intégrité de la base.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "RBAC, consentement RGPD & masquage dynamique (SAÉ Alumni)", url: "", image: "", note: "Protection de la confidentialité de bout en bout" },
            ],
          },
          {
            code: "AC 3",
            label: "Organiser la restitution de données à travers la programmation et la visualisation",
            status: "acquis",
            analysis:
              "Dans la SAÉ Alumni, les données stockées sous MariaDB sont restituées de manière structurée côté serveur en PHP MVC : annuaire multicritère filtrable, fil d'événements, espace personnel éditable, tableau d'administration des profils et export CSV.\n\nDans un registre différent, le projet Blackjack restitue l'état des parties et les résultats statistiques des simulations en terminal, tandis que mon projet JavaFX met en forme des données dans une interface graphique événementielle.",
            relatedProjects: ["projet-1", "projet-2", "projet-3"],
            traces: [
              { label: "Annuaire multicritère & filtres Administrateur (SAÉ Alumni)", url: "", image: "assets/images/alumni-proof-1.png", note: "Restitution serveur filtrée sur 8 critères avec tri et pagination" },
              { label: "9 vues réactives JavaFX (Dominion) & restitution statistique (Blackjack)", url: "", image: "assets/images/dominion-cover.png", note: "Plateau GameView synchronisé par bindings/listeners, réserves et thème parchemin" },
            ],
          },
          {
            code: "AC 4",
            label: "Manipuler des données hétérogènes",
            status: "en-cours",
            analysis:
              "J'ai manipulé plusieurs sources et formats au sein de la SAÉ Alumni : base relationnelle MariaDB pour l'application, base SQLite dédiée aux tests automatisés en CI, ainsi que génération d'exports plats au format CSV depuis l'annuaire.\n\nJe classe néanmoins cet apprentissage « en cours d'acquisition » car je souhaite encore pratiquer la manipulation de données réellement non relationnelles (NoSQL, flux JSON/XML issus d'API externes) au semestre 4 et en stage.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Interopérabilité MariaDB / SQLite & export CSV (SAÉ Alumni)", url: "", image: "", note: "Passage d'un SGBD à un autre et sérialisation CSV" },
            ],
          },
        ],
      },

      {
        id: "conduire",
        code: "Compétence 5 · Niveau 2",
        name: "Conduire",
        levelTitle: "Appliquer une démarche de suivi de projet en fonction des besoins métiers des clients et des utilisateurs",
        summaryReflection:
          "La conduite de projet a pris tout son sens durant les 3 mois de la SAÉ 3A Alumni en équipe agile de 6 étudiants (réponse à un besoin réel de l'IUT, dossier d'analyse, Trello, GitLab) et en binôme sur le projet Blackjack (jalons progressifs et pair programming). Mon stage du printemps 2027 sera l'occasion d'ancrer encore davantage l'analyse des processus métier en entreprise.",
        composantesEssentielles: [
          {
            code: "CE5.01",
            label: "en communiquant efficacement avec les différents acteurs d'un projet",
            status: "acquis",
            analysis:
              "Au sein de l'équipe de six développeurs de la SAÉ Alumni, la coordination reposait sur une communication claire et régulière : suivi des tâches sur Trello, discussions techniques sur les Merge Requests GitLab et rédaction de documentation PHPDoc afin que mes modules (RBAC, RGPD, administration) soient facilement compréhensibles et réutilisables par mes coéquipiers.\n\nSur Blackjack, les séances de pair programming ont renforcé ma capacité à expliquer mes choix de conception en direct, et mon immersion chez Dell Technologies m'a familiarisé avec les échanges en environnement professionnel.",
            relatedProjects: ["projet-1", "projet-2"],
            traces: [
              { label: "Trello, Merge Requests & PHPDoc (SAÉ Alumni)", url: "", image: "", note: "Coordination fluide dans une équipe de 6 personnes" },
              { label: "Séances de pair programming (Blackjack)", url: "", image: "", note: "Co-conception et synchronisation en binôme" },
            ],
          },
          {
            code: "CE5.02",
            label: "en respectant les règles juridiques et les normes en vigueur",
            status: "acquis",
            analysis:
              "Sur la SAÉ 3A Alumni, j'ai directement pris en charge le respect du cadre juridique RGPD (consentement explicite à la première connexion, droit de modification des préférences dans l'espace personnel et masquage des données personnelles), tout en appliquant les normes techniques de l'équipe (PSR-4, PHPDoc, sécurité XSS).",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Conformité RGPD & standards PSR-4 / PHPDoc (SAÉ Alumni)", url: "", image: "", note: "Intégration native des obligations légales dans le produit" },
            ],
          },
          {
            code: "CE5.03",
            label: "en sensibilisant à une gestion éthique, responsable, durable et interculturelle",
            status: "en-cours",
            analysis:
              "Dans la SAÉ Alumni, j'ai veillé à placer le respect des utilisateurs au centre de la conception, en leur laissant un contrôle clair et transparent sur la visibilité de leurs données personnelles dès la première connexion, et en privilégiant une architecture sobre en PHP natif sans dépendances superflues.\n\nLa dimension durable (écoconception logicielle mesurée) et interculturelle en entreprise reste un axe que je compte développer davantage lors de mon stage au printemps 2027.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Conception respectueuse de la vie privée (SAÉ Alumni)", url: "", image: "", note: "Transparence du consentement et sobriété technique" },
            ],
          },
          {
            code: "CE5.04",
            label: "en adoptant une démarche proactive, créative et critique",
            status: "acquis",
            analysis:
              "Sur la SAÉ Alumni, j'ai adopté une démarche proactive sur la qualité logicielle en rédigeant 40 tests unitaires PHPUnit et leur documentation PHPDoc pour sécuriser durablement les fonctionnalités critiques de gestion de comptes.\n\nSur Blackjack, j'ai pris l'initiative d'une vérification transversale de la cohérence entre mes classes de cartes et l'IA Monte-Carlo ; en C sous Linux, j'ai structuré une méthode rigoureuse de débogage pour isoler les anomalies plutôt que de corriger par essais-erreurs.",
            relatedProjects: ["projet-1", "projet-2"],
            traces: [
              { label: "40 tests PHPUnit + PHPDoc (SAÉ Alumni)", url: "", image: "", note: "Anticipation des régressions sur le module sécurité" },
              { label: "Relecture transversale POO / IA (Blackjack) & débogage C", url: "", image: "", note: "Regard critique sur la fiabilité globale" },
            ],
          },
        ],
        apprentissagesCritiques: [
          {
            code: "AC 1",
            label: "Identifier les processus présents dans une organisation en vue d'améliorer les systèmes d'information",
            status: "en-cours",
            analysis:
              "La SAÉ 3A Alumni répondait à un besoin organisationnel concret de l'IUT de Montpellier-Sète : remplacer un suivi dispersé par une plateforme centralisée commune aux huit départements et au PREA. Mon stage d'immersion chez Dell Technologies m'avait également donné un premier aperçu des processus de support technique et de gestion de parcs informatiques.\n\nJe considère cet apprentissage en voie d'acquisition : mon stage du 5 avril au 11 juin 2027 sera déterminant pour analyser un système d'information existant en conditions réelles d'entreprise.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Centralisation du suivi Alumni — 8 départements & PREA (IUT)", url: "", image: "", note: "Réponse à un besoin réel d'unification des processus" },
              { label: "Immersion Dell Technologies", url: "", image: "", note: "Observation des procédures de support et gestion de parc" },
            ],
          },
          {
            code: "AC 2",
            label: "Formaliser les besoins du client et de l'utilisateur",
            status: "acquis",
            analysis:
              "Lors de la SAÉ Alumni, nous avons formalisé les attentes de l'IUT et les différents parcours utilisateurs (première connexion avec consentement RGPD, édition d'espace personnel, recherche dans l'annuaire, administration des profils) au sein d'un dossier d'analyse avant d'implémenter les fonctionnalités.\n\nJ'ai également pratiqué cette formalisation par la modélisation UML complète lors du développement de mon application interactive JavaFX.",
            relatedProjects: ["projet-1"],
            traces: [
              { label: "Dossier d'analyse & spécification des rôles (SAÉ Alumni)", url: "", image: "", note: "Traduction des besoins IUT en fonctionnalités et droits RBAC" },
              { label: "Modélisation UML complète (Projet JavaFX)", url: "", image: "", note: "Formalisation en amont du développement" },
            ],
          },
          {
            code: "AC 3",
            label: "Identifier les critères de faisabilité d'un projet informatique",
            status: "acquis",
            analysis:
              "Sur la SAÉ Alumni (3 mois à six étudiants), il a fallu composer dès le départ avec des contraintes techniques fortes : PHP 8.4/8.5 natif sans framework, absence de JavaScript métier, persistance MariaDB/PDO et conformité RGPD. L'identification claire de ces limites a guidé nos choix d'architecture et la priorisation des fonctionnalités livrées.\n\nSur le projet Blackjack, le découpage en trois jalons (procédural, règles étendues, refonte POO) sous contraintes de signatures imposées a permis d'évaluer l'effort à chaque étape et de tenir les délais.",
            relatedProjects: ["projet-1", "projet-2"],
            traces: [
              { label: "Cadrage des contraintes techniques & délais (SAÉ Alumni)", url: "", image: "", note: "Priorisation sur 3 mois avec PHP natif et RGPD" },
              { label: "Découpage incrémental en 3 étapes (Blackjack)", url: "", image: "", note: "Maîtrise de la complexité jusqu'à la refonte POO" },
            ],
          },
          {
            code: "AC 4",
            label: "Définir et mettre en œuvre une démarche de suivi de projet",
            status: "acquis",
            analysis:
              "Sur la SAÉ 3A Alumni, nous avons appliqué une démarche agile complète sur trois mois : découpage et suivi des tâches sur Trello, dossier d'analyse, gestion de versions sur GitLab avec branches par fonctionnalité, Merge Requests et validation continue via GitLab CI.\n\nSur Blackjack et sur le projet JavaFX, le suivi collaboratif sur GitLab (couplé au pair programming sur Blackjack et aux tests JUnit 5 en CI sur JavaFX) a assuré une progression régulière et traçable.",
            relatedProjects: ["projet-1", "projet-2", "projet-3"],
            traces: [
              { label: "Pilotage agile Trello + workflow GitLab CI (SAÉ Alumni)", url: "", image: "", note: "Suivi itératif sur 3 mois en équipe de 6" },
              { label: "Suivi collaboratif GitLab (Blackjack & Dominion-Seaside)", url: "", image: "", note: "Traçabilité de l'avancement en binôme sur 9 vues JavaFX et 10 classes POO" },
            ],
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------
     6. CONTACT & RÉSEAUX PROFESSIONNELS (Slide 7 + Grille "Profil LinkedIn")
     ------------------------------------------------------------------------ */
  contact: {
    email: "oyann.mayet@etu.umontpellier.fr",
    phone: "06 14 74 73 70",
    intro:
      "Étudiant en 2e année de BUT Informatique (parcours RACDV) à Montpellier, je reste disponible pour échanger autour de mes projets, d'un stage ou d'une opportunité en développement applicatif.",
    formEndpoint: "https://formspree.io/f/xgayrbwk",

    socials: [
      {
        name: "LinkedIn",
        handle: "in/oyann-mayet",
        url: "https://www.linkedin.com/in/oyann-mayet",
        note: "Profil professionnel complet + activités du semestre",
        primary: true,
      },
    ],
  },
};
