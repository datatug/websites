import type { Dict } from './en';

export const fr: Dict = {
  "meta": {
    "title": "Plusieurs bases de données à la fois — DataTug",
    "description": "Interrogez plusieurs bases de données à la fois et joignez des données entre elles. DataTug est un outil d’exploration de données pour SQL, fichiers et API.",
    "notFoundTitle": "Page non trouvée",
    "notFoundHeading": "Cette page n’existe pas.",
    "notFoundText": "Le lien est peut-être obsolète ou la page a été déplacée. Tout commence sur la page d’accueil.",
    "notFoundHome": "Retour à l’accueil DataTug",
    "notFoundApp": "Ouvrir l’application"
  },
  "chrome": {
    "homeLabel": "Accueil DataTug",
    "tagline": "Tirez le meilleur de vos données",
    "nav": {
      "features": "Fonctionnalités",
      "waysToUse": "Modes d’utilisation",
      "knowledgeGraph": "Graphe de connaissances",
      "pricing": "Tarifs",
      "docs": "Documentation",
      "github": "GitHub ↗"
    },
    "mainNav": "Navigation principale",
    "mobileNav": "Navigation mobile",
    "openMenu": "Ouvrir le menu",
    "signIn": "Connexion",
    "getStarted": "Commencer",
    "language": "Changer de langue",
    "homeInRussian": "Russe (accueil)",
    "englishOnly": "(en anglais)",
    "englishOnlyCompact": "EN",
    "englishOnlyLabel": "(page en anglais)"
  },
  "footer": {
    "datatug": {
      "title": "DataTug",
      "features": "Fonctionnalités",
      "waysToUse": "Modes d’utilisation",
      "knowledgeGraph": "Graphe de connaissances",
      "ai": "IA et DataTug ↗",
      "github": "GitHub ↗"
    },
    "resources": {
      "title": "Ressources",
      "docs": "Documentation",
      "painPoints": "Points de douleur",
      "underTheHood": "Sous le capot",
      "install": "Installer la CLI",
      "compare": "Comparer",
      "pricing": "Tarifs"
    },
    "ecosystem": {
      "title": "Écosystème",
      "builtWith": "Construit avec",
      "dalgo": "DALgo ↗",
      "app": "Ouvrir l’app ↗",
      "github": "GitHub ↗"
    },
    "legal": {
      "title": "Légal",
      "privacy": "Confidentialité",
      "terms": "Conditions"
    },
    "copyright": "© {year} DataTug. Conçu avec soin.",
    "poweredBy": {
      "prefix": "Propulsé par",
      "name": "DALgo",
      "label": "Propulsé par DALgo, la couche d’abstraction de bases de données pour Go"
    }
  },
  "home": {
    "hero": {
      "title": [
        "Plusieurs bases",
        "de données",
        "à la fois."
      ],
      "intro": "DataTug est un outil d’exploration de données : interrogez plusieurs bases à la fois et joignez des données entre elles. SQL, fichiers et API restent dans un projet, dans le navigateur ou en ligne de commande.",
      "benefits": [
        "Connexion à n’importe quelle source",
        "Joignez des données en quelques secondes",
        "Analyses enrichies par l’IA",
        "Cloud ou auto-hébergé"
      ],
      "tryDemo": "Explorer le projet de démo",
      "openApp": "Ouvrir DataTug", "openWebUi": "Ouvrir DataTug Web UI", "subtitle": "Jointure automatique en 1 clic — par le sens, sans clause ON.", "vision": "Construisez votre graphe de sens avec l’IA.",
      "fine": [
        "Sans inscription pour la démo",
        "Gratuit pour projets personnels et publics"
      ],
      "installCli": "ou installez la CLI",
      "scribble": [
        "Vos données.",
        "Votre parcours. ↙"
      ],
      "illustrationNote": "Illustration du produit",
      "illustrationLink": "Ouvrir le projet de démonstration"
    },
    "window": {
      "label": "Illustration de DataTug avec sources de données, éditeur de requêtes, résultats, assistant IA et graphique",
      "workspace": "Mon espace de travail",
      "sources": {
        "title": "Sources de données",
        "connect": "Connecter",
        "search": "Rechercher des sources...",
        "local": "Local",
        "cloud": "Cloud",
        "apis": "APIs",
        "files": "CSV / Fichiers"
      },
      "tabs": [
        "Requête",
        "Résultats",
        "Graphique",
        "Chat IA",
        "Schéma"
      ],
      "run": "Exécuter",
      "queryComment": "Meilleurs clients par pays avec dépenses totales",
      "resultTabs": [
        "Tableau",
        "Graphique",
        "Résumé",
        "Perspectives"
      ],
      "columns": [
        "#",
        "Pays",
        "Factures",
        "Dépenses totales"
      ],
      "foot": "{n, plural, one {{n} ligne} many {{n} lignes} other {{n} lignes}} en {s} s",
      "openTab": "↗ Ouvrir dans un nouvel onglet",
      "ai": {
        "title": "✦ Assistant IA",
        "question": "Affiche les meilleurs clients par pays avec leurs dépenses totales",
        "found": "J’ai trouvé 10 pays. Vous pouvez aussi :",
        "actions": [
          "Ventiler par ville",
          "Voir la tendance mensuelle",
          "Créer un graphique"
        ],
        "followUp": "Poser une question de suivi...",
        "chartTabs": [
          "Barres",
          "Secteurs",
          "Carte"
        ]
      }
    },
    "sources": {
      "title": "Connectez les sources de données que vous utilisez déjà",
      "worksToday": "Fonctionne aujourd’hui",
      "comingSoon": "Bientôt disponible",
      "details": "Ce que chaque source prend en charge",
      "http": "APIs REST"
    },
    "pricingActions": "Actions tarifaires",
    "pricing": {
      "title": "Explorez gratuitement. Choisissez un plan cloud selon vos besoins.",
      "body": "Commencez gratuitement avec la CLI locale. Comparez les plans cloud pour individuels et équipes. Utilisez votre propre fournisseur d’IA ou optez pour l’IA gérée.",
      "month": "/ mois",
      "priceFormat": "{amount} {currency}",
      "businessFormat": "{price}{month} {usage}"
    },
    "ask": {
      "title": "Posez vos questions en langage naturel.",
      "text": "Choisissez une question sur la boutique Chinook ou écrivez la vôtre. DataTug planifie la requête, l’exécute sur vos sources et montre les preuves étayant la réponse.",
      "scribble": "Choisir une question ↝",
      "previewNote": "La démo en direct est disponible sur DataTug.app. Le bouton ouvre le projet de démonstration sans inscription."
    },
    "explore": {
      "title": "Explorez. Joignez. Découvrez.",
      "text": "Des outils visuels, des suggestions intelligentes et un langage de requête performant (TugQL) simplifient la recherche de relations, la jointure de données et l’obtention d’enseignements – même entre systèmes hétérogènes.",
      "seeHow": "Voir comment ça fonctionne",
      "joinScribble": [
        "Glissez pour lier",
        "ou laissez DataTug",
        "le suggérer ↝"
      ],
      "diagramLabel": "Tables Customer, Invoice et InvoiceLine reliées aux tables Country, Track et Genre",
      "rows": "{n, plural, one {{shown} ligne} many {{shown} lignes} other {{shown} lignes}}",
      "lift": {
        "title": "Laissez DataTug faire le gros du travail",
        "items": [
          "Suggestions automatiques de jointures et recherches",
          "Aperçu des données et relations",
          "Basculez entre tableau, graphique et détails",
          "Obtenez des conseils et prochaines étapes par l’IA",
          "Enregistrez, partagez et réutilisez les requêtes"
        ]
      },
      "decisionScribble": [
        "Des données",
        "aux décisions. ↶"
      ]
    },
    "features": [
      {
        "title": "Connecter",
        "body": "Bases de données, fichiers, APIs et services cloud."
      },
      {
        "title": "Explorer",
        "body": "Parcourez les données, inspectez les schémas et découvrez les liens."
      },
      {
        "title": "Interroger",
        "body": "Constructeur visuel ou TugQL. Filtrez, joignez et agrégez."
      },
      {
        "title": "Analyser",
        "body": "Graphiques, synthèses et détection des valeurs aberrantes."
      },
      {
        "title": "Chat IA",
        "body": "Posez des questions, obtenez des analyses et générez des requêtes."
      },
      {
        "title": "Partager",
        "body": "Enregistrez, taguez et collaborez avec votre équipe."
      }
    ],
    "featuresLink": "Découvrir toutes les fonctionnalités",
    "painPoints": {
      "title": "The usual tools leave the hard part with you",
      "lead": "An export disagrees with the other export. A generated query was never checked. An agent holds a database password, or each engine opens in its own client. These are ordinary weeks, and the tool did the job it was built for.",
      "cards": [
        "An agent that can query the database can also change a row, and the password often lives in the prompt.",
        "Ask for customers and the model picks a column. The definition never appears in the answer.",
        "A generated query that returns zero can be a true zero, or a denial the chat never names.",
        "Two files, one fact, and a weekly match that breaks on a space in the name."
      ],
      "cta": "Read the eight pains"
    },
    "builder": {
      "label": "Illustration du constructeur visuel de requêtes DataTug avec explorateur, tables Customer et Invoice jointes, résultats et Context Bag",
      "explorer": {
        "title": "Explorateur de données",
        "search": "Rechercher des tables...",
        "tables": "Tables"
      },
      "builder": {
        "title": "Constructeur de requêtes",
        "joinType": "Type de jointure",
        "innerJoin": "Jointure interne",
        "on": "Sur",
        "addCondition": "＋ Ajouter une condition",
        "scribble": "Construisez des requêtes visuellement... ↘",
        "options": [
          {
            "label": "Colonnes",
            "value": "4 sélectionnées"
          },
          {
            "label": "Filtre",
            "value": "0 condition"
          },
          {
            "label": "Grouper par",
            "value": "1 colonne"
          },
          {
            "label": "Trier",
            "value": "Total décroissant"
          }
        ],
        "preview": "Aperçu des résultats",
        "runQuery": "Exécuter la requête",
        "save": "Enregistrer"
      },
      "output": {
        "tabs": [
          "Résultats",
          "Graphique",
          "Perspectives"
        ],
        "columns": [
          "#",
          "Client",
          "Pays",
          "Total"
        ],
        "foot": "{n, plural, one {{n} ligne} many {{n} lignes} other {{n} lignes}} ({s} s)"
      },
      "context": {
        "title": "Context Bag",
        "items": [
          "Chinook (SQLite)",
          "Customer (filtré)",
          "Factures des 30 derniers jours",
          "Clients à forte valeur",
          "Suggestion de jointure : Country"
        ],
        "scribble": [
          "Gardez ce qui",
          "compte ↶"
        ]
      }
    },
    "introVideo": {
      "title": "Voir l’introduction en 1 minute",
      "close": "Fermer la vidéo",
      "play": "Lire la vidéo de présentation de DataTug",
      "player": "Introduction à DataTug",
      "all": "Toutes les vidéos",
      "short": "Pressé ? Regardez-le en 30 secondes"
    },
    "exploreVideo": {
      "title": "À voir : où vendons-nous trop peu ?",
      "play": "Lire la vidéo explicative sur les ventes par habitant",
      "player": "Où vendons-nous trop peu ? — vidéo explicative DataTug"
    },
    "sourcesVideo": {
      "title": "À voir : chaque stack, un seul port",
      "play": "Lire le film : DataTug fonctionne avec les bases de données que vous utilisez déjà",
      "player": "Chaque stack, un seul port — film DataTug"
    },
    "meaningGraph": {
      "eyebrow": "Le sens, avec MeaningGraph.I/O",
      "title": [
        "Vos données,",
        "avec leur sens attaché."
      ],
      "text": "MeaningGraph.I/O est un registre ouvert de significations partagées — Country, Order, Customer — que les personnes, les outils et les agents IA peuvent tous lire. DataTug part de la même idée : donnez une fois son sens à une colonne, puis suivez les enregistrements liés d’une base à l’autre selon ce qu’ils signifient, et non selon le nom que portent leurs colonnes. Connecter DataTug au registre MeaningGraph est la prochaine étape.",
      "points": [
        "Associez une colonne à son sens, directement dans la grille de résultats",
        "Suivez les enregistrements liés d’une source à l’autre, selon leur sens",
        "Prochaine étape : rechercher et partager des significations dans le registre MeaningGraph, depuis DataTug"
      ],
      "link": "Découvrir MeaningGraph.I/O",
      "film": {
        "title": "Ce que signifie un chiffre",
        "play": "Lire le film de présentation de MeaningGraph.I/O",
        "player": "Film de présentation de MeaningGraph.I/O"
      }
    },
    "aiInvite": {
      "eyebrow": "L’IA et DataTug",
      "title": [
        "Une IA capable de travailler avec vos données.",
        "DataTug conçu pour interagir avec l’IA."
      ],
      "text": "Utilisez le chat IA intégré dans DataTug ou dotez votre agent de développement de DataTug via les skills de Claude Code. Une intégration sémantique plus poussée est prévue.",
      "link": "Cette approche mérite son propre espace. Explorez",
      "destination": "DataTug.ai ↗",
      "seeAi": "Découvrir l’IA avec DataTug",
      "integrations": "Intégrations pour agents",
      "art": [
        "HUMAINS + IA",
        "↗ une carte partagée"
      ]
    },
    "incidentius": {
      "title": "Les incidents révèlent la vérité. Préservez-la.",
      "text": "Les incidents sont des moments sous haute tension où se révèlent des vérités essentielles sur les systèmes et les données. DataTug vous aide à enquêter pendant la crise. Incidentius conserve le contexte, les preuves et la résolution pour que l’apprentissage reste intact.",
      "visit": "Visiter Incidentius.com",
      "status": "État d’avancement",
      "rows": [
        {
          "what": "Page d’accueil Incidentius",
          "state": "Disponible"
        },
        {
          "what": "Espace de gestion d’incident",
          "state": "En cours de développement"
        },
        {
          "what": "Intégration DataTug",
          "state": "Prévue"
        }
      ]
    },
    "proof": {
      "sources": {
        "label": "Types de sources lus par la CLI aujourd’hui"
      },
      "tugql": {
        "value": "1",
        "label": "Langage de requête portable TugQL"
      },
      "licence": {
        "value": "CLI gratuite",
        "label": "Pour usage personnel et professionnel, dans les limites gratuites"
      },
      "quote": "Rassemblez des données dispersées et transformez vos questions en prochaines étapes limpides."
    },
    "underTheHood": {
      "eyebrow": "Comment fonctionne DataTug",
      "title": "Sous le capot",
      "text": "Les outils, standards ouverts et choix d’ingénierie qui rendent DataTug digne de confiance.",
      "all": "Consulter tous les articles d’ingénierie",
      "read": "Lire l’article",
      "tools": {
        "kicker": "Processus d’ingénierie · Open source",
        "title": "Les outils créés pour concevoir DataTug",
        "text": "De l’idée de fonctionnalité au code validé : comment nous nous appuyons sur l’open source et partageons nos réalisations."
      },
      "storage": {
        "kicker": "Stockage · Architecture en cours",
        "title": "Pourquoi DataTug s’appuie sur OVDB pour le contexte de travail",
        "text": "Comment nous combinons sessions, Context Bags et données d’exécution entre SQLite local et profils Firestore hébergés."
      }
    },
    "etl": {
      "kicker": "Pipelines ETL",
      "title": "Construisez le pipeline. Exécutez-le sur vos propres bases de données.",
      "text": "Des clients dans PostgreSQL, des commandes dans un export CSV : nettoyez, joignez, totalisez et conservez le résultat comme jeu de données, sans code de liaison. Les pipelines sont construits à partir de blocs ouverts OpenFlange. La CLI DataTug les exécute déjà, depuis la v0.162.0 ; le concepteur visuel est en développement.",
      "steps": [
        {
          "title": "Extraire",
          "text": "Vos bases de données comme sources"
        },
        {
          "title": "Transformer",
          "text": "Des blocs en SQL, R, Python ou Starlark"
        },
        {
          "title": "Charger",
          "text": "Le résultat comme jeu de données dans DuckDB"
        }
      ],
      "link": "Comment l’ETL s’intègre à DataTug"
    },
    "closing": {
      "title": "Prêt à tirer le meilleur de vos données ?",
      "text": "Rejoignez ceux qui explorent, analysent et construisent avec DataTug.",
      "getStarted": "Commencer gratuitement",
      "docs": "Consulter la documentation",
      "local": "Vous préférez le local ? Installez la CLI →",
      "search": {
        "label": "Trouver des projets publics DataTug",
        "badge": "Pas encore disponible",
        "placeholder": "Rechercher des projets publics",
        "button": "Rechercher →"
      }
    }
  }
};
