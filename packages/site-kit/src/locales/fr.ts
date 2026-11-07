import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const fr: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "Passer au contenu",
    "primaryNav": "Navigation principale",
    "menuOpen": "Ouvrir le menu",
    "menuClose": "Fermer le menu",
    "themeToDark": "Passer au thème sombre",
    "themeToLight": "Passer au thème clair",
    "language": "Changer de langue",
    "doors": {
      "io": "Plateforme",
      "ai": "IA",
      "app": "App",
      "docs": "Docs",
      "pricing": "Tarifs"
    },
    "skills": "Skills",
    "perimeter": "Perimeter",
    "getStarted": "Commencer"
  },
  "github": {
    "star": "Étoile sur GitHub",
    "stars": "étoiles",
    "dismiss": "Ignorer"
  },
  "footer": {
    "tagline": "Données complexes. Interface sereine.",
    "product": "DataTug",
    "ecosystem": "Écosystème",
    "resources": "Ressources",
    "legal": "Légal",
    "install": "Installer la CLI",
    "docs": "Documentation",
    "skills": "Plugin de skills",
    "github": "GitHub",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "note": "Conçu avec soin.",
    "languages": "Langues"
  },
  "analytics": {
    "label": "Choix de mesures d’audience",
    "text": "Nous souhaitons utiliser Google Analytics pour mesurer les visites et identifier les pages utiles. Les cookies ne sont déposés qu’avec votre accord.",
    "accept": "Accepter",
    "reject": "Refuser",
    "privacy": "Politique de confidentialité",
    "choices": "Préférences analytiques"
  },
  "status": {
    "available": "Disponible",
    "preview": "Aperçu",
    "in-development": "En cours de développement",
    "planned": "Prévu",
    "exploring": "En évaluation",
    "concept": "Concept"
  },
  "statusTitle": "Statut",
  "platform": {
    "id": "platform",
    "title": "Une seule plateforme,",
    "accent": "trois façons d’y accéder.",
    "lede": "Explorez et échangez dans le navigateur, travaillez depuis le terminal ou connectez un agent d’IA. Le statut de chaque fonctionnalité est indiqué ici.",
    "label": "Les composants de DataTug",
    "statusLabel": "Statut",
    "mcpGuide": "Configurer MCP & l’explorateur →",
    "whole": {
      "label": "Toute la plateforme :",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "Explorez, interrogez et échangez sur vos données dans le navigateur.",
        "chips": [
          "Application web",
          "Chat IA",
          "IA managée"
        ]
      },
      "terminal": {
        "name": "UI de terminal et CLI",
        "line": "Explorez des projets, exécutez TugQL, utilisez le chat IA ou automatisez des flux reproductibles.",
        "chips": [
          "App de terminal",
          "Chat IA",
          "IA managée"
        ]
      },
      "agent": {
        "name": "Intégré à votre agent IA",
        "line": "Utilisez des skills dans Claude Code, connectez les outils MCP ou explorez les résultats SQLite dans l’explorateur MCP Apps.",
        "chips": [
          "Plugin de skills",
          "Serveur MCP",
          "Explorateur MCP Apps"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "Connu par le schéma",
      "blurb": "Déclaré par la base de données elle-même : types, clés, contraintes."
    },
    "declared": {
      "name": "Déclaré",
      "blurb": "Rédigé par une personne ou dans une description d’API."
    },
    "confirmed": {
      "name": "Confirmé par un humain",
      "blurb": "Vérifié et validé par un membre de l’équipe."
    },
    "verified": {
      "name": "Vérifié",
      "blurb": "Validé de manière déterministe par rapport aux données réelles."
    },
    "observed": {
      "name": "Observé",
      "blurb": "Constaté de manière récurrente dans les requêtes et la navigation."
    },
    "inferred": {
      "name": "Déduit des données",
      "blurb": "Indiqué par des motifs réguliers dans les valeurs."
    },
    "ai": {
      "name": "Suggéré par l’IA",
      "blurb": "Proposé par un modèle. Nécessite une vérification."
    },
    "hypothesis": {
      "name": "Hypothèse",
      "blurb": "Une supposition à tester, jamais réutilisée sans confirmation."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "Faisant autorité",
      "blurb": "Réutilisé sans confirmation supplémentaire."
    },
    "corroborated": {
      "name": "Corroboré",
      "blurb": "Réutilisé en affichant les preuves à l’écran."
    },
    "suggested": {
      "name": "Suggéré",
      "blurb": "Affiché, jamais adopté implicitement."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "Enquêter et apprendre",
      "blurb": "L’espace où vous et l’IA travaillez sur des données reliées."
    },
    "meaninggraph": {
      "job": "Comprendre",
      "blurb": "Le sens des champs, des valeurs et des relations avec leurs preuves."
    },
    "ovdb": {
      "job": "Accéder et partager",
      "blurb": "Un point d’accès unifié pour exploiter et publier des données de sources variées."
    },
    "ingitdb": {
      "job": "Persister et versionner les données",
      "blurb": "Données de référence et instantanés sous forme de fichiers lisibles dans Git."
    },
    "uibubbles": {
      "job": "Interagir et enrichir",
      "blurb": "Tableaux, graphiques et inspecteurs intégrés directement dans une réponse."
    },
    "incidentius": {
      "job": "Conserver les enseignements des incidents",
      "blurb": "Contexte d’incident et réponses afin que l’apprentissage survive à la crise."
    }
  },
  "ask": {
    "label": "Poser une question sur la boutique Chinook",
    "placeholder": "Posez une question sur ces données",
    "suggestions": "Ou commencez par l’une de ces suggestions",
    "empty": "Veuillez saisir une question.",
    "live": {
      "cta": "Demander à DataTug",
      "note": "Ouvre la démo en ligne sur DataTug.app avec votre question déjà renseignée. Sans inscription.",
      "bar": "Démo en ligne, sans compte"
    },
    "preview": {
      "cta": "Découvrir la réponse de DataTug",
      "note": "La démo en direct sur DataTug.app est en cours de développement. Ouvre pour l’instant un prototype.",
      "bar": "Démo en développement"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "Ventes par habitant",
        "q": "Quels pays achètent le plus de musique par rapport à leur population ?",
        "shows": "Joint les ventes de Chinook aux chiffres de population de la Banque mondiale via une table de correspondance."
      },
      "jazz-artists": {
        "label": "Amateurs de jazz",
        "q": "Quels artistes sont les plus populaires auprès des acheteurs de jazz ?",
        "shows": "Sélectionne les tables pertinentes et les chemins de jointure, en demandant confirmation en cas de doute."
      },
      "customer-artist-path": {
        "label": "Comprendre les liens",
        "q": "Comment un client et un artiste sont-ils liés dans ces données ?",
        "shows": "Explique le parcours Customer, Invoice, InvoiceLine, Track, Album, Artist et la signification de chaque lien."
      }
    },
    "answer": {
      "label": "Aperçu de la réponse",
      "title": "Ventes par million d’habitants",
      "unit": "USD par million d’habitants",
      "realBadge": "Exécution réelle de la démo",
      "preparedBadge": "Illustration préparée",
      "insight": "Les États-Unis réalisent le total le plus élevé, mais se classent au rang {rank} par habitant.",
      "jazzTitle": "Artistes préférés des amateurs de jazz",
      "jazzUnit": "clients",
      "pathTitle": "D’un client à un artiste",
      "pathLinks": [
        "passe",
        "contient",
        "correspond à",
        "appartient à",
        "est de"
      ]
    }
  },
  "countries": {
    "IRL": "Irlande",
    "CZE": "Tchéquie",
    "FIN": "Finlande",
    "CAN": "Canada",
    "PRT": "Portugal",
    "NOR": "Norvège",
    "DNK": "Danemark",
    "HUN": "Hongrie",
    "AUT": "Autriche",
    "SWE": "Suède",
    "BEL": "Belgique",
    "FRA": "France",
    "CHL": "Chili",
    "NLD": "Pays-Bas",
    "DEU": "Allemagne",
    "GBR": "Royaume-Uni",
    "USA": "États-Unis",
    "AUS": "Australie",
    "POL": "Pologne",
    "BRA": "Brésil",
    "ARG": "Argentine",
    "ESP": "Espagne",
    "ITA": "Italie",
    "IND": "Inde"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Évolue rapidement",
    "title": "Qui peut accéder à vos données,",
    "accent": "et pourquoi ?",
    "lede": {
      "app": "L’accès à vos données est réparti entre droits de base de données, groupes et rôles, et personne n’a la vue d’ensemble. Perimeter le réunit en un seul endroit, à côté des données que vous explorez dans DataTug.",
      "ai": "Avant que davantage de personnes et d’agents IA n’interrogent vos données, vous devez savoir qui peut y accéder. Perimeter montre la vue d’ensemble, afin que l’accès soit décidé et audité, pas deviné.",
      "io": "Perimeter est une vue unique des accès à toutes vos bases de données : construite à partir des droits directs, des groupes et des rôles natifs de la base, avec la trace de chaque accès temporaire et de chaque action."
    },
    "pointsLabel": "À quoi sert Perimeter",
    "points": [
      "Voir qui peut accéder à quelles données, et pourquoi : droits directs, groupes et rôles natifs de la base.",
      "Accorder un accès temporaire, avec approbation.",
      "Auditer qui a fait quoi, et quand."
    ],
    "film": {
      "title": "Voir le film Perimeter",
      "play": "Lire le film DataTug Perimeter",
      "player": "Film DataTug Perimeter",
      "close": "Fermer la vidéo"
    },
    "shortFilm": {
      "title": "Voir la version courte",
      "play": "Lire le court film sur DataTug Perimeter",
      "player": "DataTug Perimeter, le court film"
    },
    "agentsFilm": {
      "title": "Voir le film sur les agents IA",
      "play": "Lire le film DataTug sur les agents IA et votre base de données",
      "player": "Film DataTug sur les agents IA"
    },
    "status": "Perimeter évolue rapidement. Ses fonctionnalités complètes arrivent bientôt.",
    "inEnglish": "Le film est en anglais.",
    "englishOnly": "(en anglais)",
    "videos": "Tous les films DataTug"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "Rapprochement multi-tenant",
    "title": "Une application, de nombreuses bases de données.",
    "accent": "Concordent-elles encore ?",
    "lede": "Beaucoup d’entreprises exploitent une même application sous la forme de nombreuses bases de données : une par usine, région ou tenant, chacune avec des copies de production et de test. DataTug reconnaît qu’elles partagent un même modèle de données et rapproche un jeu de données sur toutes en une seule passe, en séparant les écarts attendus des écarts inattendus.",
    "caption": "Cinq usines, bases de production",
    "datasetHeader": "Données",
    "instance": "Usine {name}",
    "rows": [
      {
        "name": "Pays",
        "rule": "Doivent concorder"
      },
      {
        "name": "Devises",
        "rule": "Doivent concorder"
      },
      {
        "name": "Prix locaux",
        "rule": "Peuvent différer"
      }
    ],
    "cells": {
      "same": "Identique",
      "unexpected": "Écart inattendu",
      "expected": "Écart attendu",
      "inconclusive": "Non concluant"
    },
    "finding": "L’usine C se distingue : sa liste des pays donne à la France la devise FRF, alors que A, B et D indiquent EUR. L’usine E n’a pas pu être lue : elle est non concluante, jamais « identique ».",
    "pointsLabel": "Ce que fait le rapprochement",
    "points": [
      "Des règles disent ce qui doit concorder : les données de référence comme les pays et les devises partout, tandis qu’un prix local peut différer volontairement. L’IA peut suggérer une règle ; elle ne s’applique qu’une fois que vous l’avez confirmée.",
      "Voyez quelle instance fait exception, puis descendez jusqu’à l’enregistrement et au champ. Comparez à une instance que vous désignez comme référence, ou voyez comment les instances se répartissent, sans supposer que la majorité a raison.",
      "Chaque base est lue via DataTug Perimeter, avec vos propres droits. Une base que vous ne pouvez pas lire est signalée comme non concluante, jamais « identique ».",
      "Lecture seule : DataTug trouve et explique les écarts et ne modifie jamais vos données. Enregistrez la règle comme un Check exécuté selon un calendrier."
    ],
    "cliLabel": "Bientôt dans la CLI"
  }
};
