import type { Dict } from './en.ts';

export const fr: Dict = {
  "meta": {
    "title": "DataTug.ai : donnez aux agents IA l'accès aux données. Pas les pleins pouvoirs.",
    "description": {
      "live": "Donnez aux agents IA l'accès à vos données sans les pleins pouvoirs : DataTug Perimeter est en cours de construction pour un accès délimité, des champs sensibles masqués et des modifications approuvées. Les réponses multi-sources, avec leurs preuves, fonctionnent aujourd'hui.",
      "preview": "Donnez aux agents IA l'accès à vos données sans les pleins pouvoirs : DataTug Perimeter est en cours de construction pour un accès délimité, des champs sensibles masqués et des modifications approuvées. Les réponses multi-sources fonctionnent aujourd'hui en CLI."
    },
    "siteDescription": {
      "live": "DataTug.ai : enquêtez sur des données connectées avec l'IA, avec les preuves derrière la réponse.",
      "preview": "DataTug.ai : enquêtez sur des données connectées avec l'IA. Les réponses multi-sources fonctionnent aujourd'hui en CLI."
    },
    "notFoundTitle": "Page introuvable | DataTug.ai",
    "notFoundHeading": "Cette page n'est pas ici.",
    "notFoundText": "Le lien est peut-être ancien, ou la page a peut-être été déplacée. Tout commence sur la page d'accueil.",
    "notFoundCta": "Retour à DataTug.ai"
  },
  "og": {
    "lines": [
      "Donnez aux agents IA l'accès aux données.",
      "Pas les pleins pouvoirs."
    ],
    "sub": "DataTug Perimeter est en cours de développement pour un accès limité, des champs sensibles masqués et des modifications que vous approuvez.",
    "alt": "DataTug.ai : un remorqueur guidant un navire porte-conteneurs, avec le titre « Donnez aux agents IA l'accès aux données. Pas les pleins pouvoirs. »"
  },
  "hero": {
    "title": "Donnez aux agents IA l'accès aux données.",
    "accent": "Pas les pleins pouvoirs.",
    "sub": "Avec DataTug Perimeter, vos agents auront un accès délimité à vos bases de données, ne verront les champs sensibles que masqués et ne modifieront des données qu'après votre approbation. Commencez dès aujourd'hui avec les compétences DataTug et les politiques d'accès dans la CLI.",
    "perimeterCta": "Définir le périmètre de vos agents",
    "askLabel": "Interrogez vos données en langage naturel",
    "lede": {
      "live": "DataTug est un espace de travail où vous et l'IA enquêtez sur des données connectées : dans l'application web, dans le terminal, ou au sein de votre propre agent de codage avec les {skills}. Les réponses multi-sources, avec leurs preuves, fonctionnent aujourd'hui. Un sens partagé et une mémoire sont ce que nous construisons ensuite.",
      "preview": "DataTug est un espace de travail où vous et l'IA enquêtez sur des données connectées : dans l'application web, dans le terminal, ou au sein de votre propre agent de codage avec les {skills}. Les réponses multi-sources fonctionnent aujourd'hui en CLI. La traçabilité des preuves, le sens partagé et la mémoire sont ce que nous construisons ensuite."
    },
    "skillsLink": "Compétences IA de DataTug",
    "proof": {
      "freeCli": "CLI gratuit",
      "freeCliScope": "usage personnel et professionnel",
      "version": "CLI {v}"
    },
    "noteAsk": "Demandez en langage naturel",
    "artAlt": "Un remorqueur guidant DATA, un navire porte-conteneurs de centre de données sans équipage, avec des flancs de baies de serveurs visibles entre ses conteneurs.",
    "statsLabel": "La démo réelle en chiffres",
    "stats": {
      "countries": "{n, plural, one {pays} many {pays} other {pays}}",
      "sources": "{n, plural, one {source jointe} many {sources jointes} other {sources jointes}}",
      "tokens": "{n, plural, one {jeton IA} many {jetons IA} other {jetons IA}}",
      "time": "temps d'exécution"
    },
    "timeValue": "{s} s",
    "statsCaption": "D'après la démo réelle : une requête enregistrée, aucun modèle.",
    "flowLabel": "Une valeur, suivie à travers trois sources, jusqu'à la réponse",
    "answerStop": {
      "kind": "Réponse",
      "value": "{value} par million"
    },
    "views": {
      "label": "Une réponse, trois vues",
      "note": "une réponse, trois vues",
      "hint": "Balayez pour les autres vues",
      "show": "Afficher : {name}",
      "chart": {
        "name": "Graphique",
        "next": "Poser une question de suivi"
      },
      "grid": {
        "name": "Grille de résultats",
        "title": "Résultat : ventes par million d'habitants",
        "next": "Trier et filtrer"
      },
      "trace": {
        "name": "Enquête",
        "title": "Enquête",
        "next": "Inspecter n'importe quelle étape"
      },
      "steps": {
        "understand": "Détermine ce dont la question a besoin",
        "country": "BillingCountry signifie un pays",
        "sources": "Trouve des données de population ailleurs",
        "mapping": "{total, plural, =1 {{n} nom de pays sur {total} mappé} one {{n} nom de pays sur {total} mappé} many {{n} noms de pays sur {total} mappés} other {{n} noms de pays sur {total} mappés}}",
        "join": "Trois sources jointes, métrique calculée"
      },
      "real": "Exécution réelle"
    }
  },
  "trace": {
    "id": "trace",
    "title": "Comment DataTug assemble une réponse.",
    "accent": "Ouvrez n'importe quelle étape.",
    "lede": {
      "live": "Pas une chaîne de pensée : un enregistrement d'actions, de décisions et de preuves. D'abord, exactement ce que l'exécution réelle a fait. Ensuite, l'investigation telle que DataTug la présente, avec les étapes qui dépendent encore de fonctionnalités à venir signalées comme telles.",
      "preview": "Pas une chaîne de pensée : un enregistrement d'actions, de décisions et de preuves. D'abord, exactement ce que l'exécution réelle a fait. Ensuite, l'investigation que DataTug est conçu pour présenter."
    },
    "asked": "Vous avez demandé : « {q} ». Ce prototype montre l'investigation pour la question préparée ci-dessous. Il n'exécute pas votre question.",
    "real": {
      "title": "Ce que l'exécution réelle a fait",
      "badge": "Exécution de démonstration réelle",
      "intro": "La CLI DataTug a exécuté une requête TugQL enregistrée. Elle joint trois sources et n'appelle aucun modèle.",
      "facts": {
        "invoices": "{n, plural, one {facture Chinook lue} many {factures Chinook lues} other {factures Chinook lues}}",
        "aliases": "{n, plural, one {nom de pays dans la table d'alias} many {noms de pays dans la table d'alias} other {noms de pays dans la table d'alias}}",
        "exact": "{n, plural, one {égal au nom ISO} many {égaux au nom ISO} other {égaux au nom ISO}}",
        "manual": "{n, plural, one {correspondance manuelle} many {correspondances manuelles} other {correspondances manuelles}}",
        "population": "{n, plural, one {enregistrement de population de la Banque mondiale dans l'instantané} many {enregistrements de population de la Banque mondiale dans l'instantané} other {enregistrements de population de la Banque mondiale dans l'instantané}}",
        "rows": "{n, plural, one {ligne de résultat, une par pays} many {lignes de résultat, une par pays} other {lignes de résultat, une par pays}}",
        "tokens": "{n, plural, one {jeton d'IA} many {jetons d'IA} other {jetons d'IA}}"
      },
      "commandLabel": "Commande",
      "logLabel": "Ce qu'elle a affiché",
      "reproduce": "Reproduisez-le : {repo}, commit {commit}, CLI DataTug {version}."
    },
    "target": {
      "title": {
        "live": "Ce que montre l'investigation",
        "preview": "Ce que le produit montrera"
      },
      "badge": {
        "live": "Étapes réelles et planifiées",
        "preview": "Prototype"
      },
      "intro": {
        "live": "La même question sous forme d'investigation dans DataTug.app. Chaque étape est marquée : soit elle a eu lieu dans l'exécution réelle, soit elle dépend d'une fonctionnalité encore à venir, affichée avec son statut.",
        "preview": "La même question sous forme d'investigation dans DataTug.app. Chaque étape est marquée : soit elle a eu lieu dans l'exécution réelle, soit il s'agit d'un comportement que nous développons, avec son statut."
      },
      "frameTitle": "Investigation : ventes de musique rapportées à la population",
      "question": "Quels pays achètent le plus de musique par rapport à leur population ?",
      "summary": "Étapes : {n}. Dans l'exécution réelle : {real}. Comportement cible : {target}.",
      "realTag": "Dans l'exécution réelle",
      "targetTag": "Comportement cible",
      "expandAll": "Tout développer",
      "collapseAll": "Tout réduire",
      "openMeaning": "Inspecter cette valeur",
      "openResult": "Voir le résultat",
      "noModel": "Aucun modèle",
      "stateAttention": "À réconcilier",
      "legendLabel": "D'où vient la connaissance",
      "note": {
        "live": "Les étapes marquées « Dans l'exécution réelle » ont eu lieu. Les étapes marquées « Comportement cible » dépendent de fonctionnalités encore à venir, et chacune porte son statut.",
        "preview": "La vue de trace est un prototype de la façon dont DataTug.app présentera une investigation. Elle n'est pas encore dans le produit."
      }
    },
    "facts": {
      "table": "Table",
      "measure": "Mesure",
      "dimension": "Regroupé par",
      "field": "Champ",
      "meaning": "Signification",
      "values": "Valeurs distinctes",
      "source": "Source",
      "dataset": "Jeu de données",
      "chinook": "Chinook indique",
      "isoKey": "Clé de pays ISO",
      "isoName": "Nom ISO",
      "mapping": "Données de référence",
      "resolved": "Résolu",
      "exact": "Égal au nom ISO",
      "manual": "Correspondance manuelle",
      "path": "Chemin de jointure",
      "mechanism": "Comment c'est décidé",
      "rows": "Lignes",
      "formula": "Formule",
      "tokens": "Jetons d'IA utilisés"
    },
    "sources": {
      "worldBank": "Banque mondiale",
      "chinookAndWorldBank": "Chinook + Banque mondiale"
    },
    "mechanisms": {
      "jev": "Proposé par Jev, un modèle de décision de TypeSafe AI, puis vérifié contre le schéma",
      "meaninggraph": "Recherché dans MeaningGraph",
      "directory": "Trouvé via OVDB Directory",
      "compare": "Une différence dans les données lues par l'exécution. L'exécution elle-même n'a rien comparé : la table d'alias fait le lien entre les noms",
      "reference": "Recherché dans les données de référence conservées sous forme de fichiers dans le projet",
      "tugql": "Une requête TugQL déterministe",
      "arithmetic": "Arithmétique à l'intérieur de la requête, aucun modèle"
    },
    "steps": {
      "understand": {
        "title": "Détermine ce dont la question a besoin.",
        "summary": "Ventes de musique regroupées par pays : la table Invoice, son champ Total et son champ BillingCountry. Dans l'exécution réelle, une personne les a choisis en écrivant la requête. Dans le produit, Jev, un modèle de décision de TypeSafe AI, les proposera et le schéma les vérifiera."
      },
      "country": {
        "title": "Reconnaît BillingCountry comme un pays.",
        "summary": "MeaningGraph indiquera que ce champ signifie Geo.Country, afin que personne n'ait à le deviner à partir du nom de colonne."
      },
      "sources": {
        "title": "Trouve des données de population hors de Chinook.",
        "summary": "Chinook ne contient pas de population. La découverte automatique par DataTug via l'OVDB Directory existant est prévue. Dans l'exécution réelle, l'instantané de la Banque mondiale était déjà dans le projet."
      },
      "mismatch": {
        "title": "Les sources épellent les pays différemment.",
        "summary": "Chinook stocke des noms comme « USA ». Les données de population sont indexées par pays ISO. Elles ne peuvent pas être jointes telles quelles."
      },
      "mapping": {
        "title": "Une table de noms de pays fait le lien entre elles.",
        "summary": "{total, plural, =1 {Le nom Chinook correspond} one {Le nom Chinook correspond} many {Les {total} noms Chinook correspondent} other {Les {total} noms Chinook correspondent}} à un pays ISO. Égaux au nom ISO : {exact}. Correspondances manuelles : {manual}."
      },
      "join": {
        "title": "Joint les trois sources.",
        "summary": "Factures vers alias vers population, en une seule requête TugQL. Aucun modèle n'intervient.",
        "snippetLabel": "Extrait de la requête enregistrée (TugQL)"
      },
      "metric": {
        "title": "Calcule les ventes par million d'habitants.",
        "summary": "Une ligne par pays, prête à être triée, filtrée et représentée graphiquement. Zéro jeton d'IA."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "La réponse, c'est les données",
    "accent": "avec lesquelles vous pouvez continuer à travailler.",
    "lede": "Triez, filtrez, redimensionnez, sélectionnez une barre pour trouver la ligne. La grille et le graphique sont deux vues du même résultat.",
    "frameTitle": "Résultat : ventes par million d'habitants",
    "badge": "Exécution de démo réelle",
    "note": "La réponse, ce sont de vraies données",
    "columns": {
      "country": "Pays",
      "sales": "Ventes, USD",
      "population": "Population ({year})",
      "perMillion": "Ventes par million d'habitants"
    },
    "chart": {
      "title": "Ventes par million d'habitants",
      "empty": "Aucune ligne ne correspond au filtre.",
      "axis": "USD par million d'habitants",
      "showing": "{total, plural, one {Affichage du premier {n} sur {total} ligne dans l'ordre actuel} many {Affichage des {n} premiers sur {total} lignes dans l'ordre actuel} other {Affichage des {n} premiers sur {total} lignes dans l'ordre actuel}}",
      "selectRow": "Sélectionner {name} dans la grille"
    },
    "follow": {
      "label": "Une question de suivi",
      "badge": "Prototype",
      "question": "Que pouvez-vous dire de ces données ?",
      "intro": "Trois choses ressortent. Chacune est calculée à partir des lignes qu'elle cible.",
      "hint": "Survolez ou sélectionnez une observation pour mettre en évidence ses lignes dans la grille et le graphique.",
      "rows": "Lignes : {n}",
      "items": {
        "usa": "Les États-Unis ont le total le plus élevé (${sales}) mais se classent numéro {rank} sur {total} par habitant : {pm} par million.",
        "leaders": "{first} et {second} mènent par habitant avec {a} et {b}, presque à égalité.",
        "small": "{n, plural, one {{n} des dix premiers a} many {{n} des dix premiers ont} other {{n} des dix premiers ont}} moins de {limit} millions d'habitants. {exception} est l'exception, avec {pop} millions.}"
      }
    },
    "gridLabel": "Ventes et population par pays",
    "skipGrid": "Passer le tableau",
    "afterGrid": "Fin du tableau",
    "loading": "Chargement de la grille interactive…",
    "hint": "Essayez de trier par Ventes : les États-Unis achètent le plus, mais se classent numéro {rank} par habitant.",
    "source": "D'après l'exécution de démo réelle : ventes Chinook jointes à la population de la Banque mondiale (SP.POP.TOTL, {year}). Un résultat enregistré, pas une requête en direct.",
    "rowCount": "{total, plural, one {{n} sur {total} pays} many {{n} sur {total} pays} other {{n} sur {total} pays}}",
    "embedNote": {
      "live": "La grille utilise le thème AG Grid de DataTug du kit du site. La démo exécute cette requête multi-sources dans le navigateur, et la CLI l'exécute aussi.",
      "preview": "La grille utilise le thème AG Grid de DataTug du kit du site. La CLI exécute cette requête multi-sources dès aujourd'hui ; l'exécution de la même requête dans le navigateur est en développement."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "Trois façons de travailler avec DataTug",
    "accent": "L'IA peut vous aider dans chacune d'elles.",
    "lede": "Utilisez l'espace de travail dans le navigateur, l'interface terminal et la CLI, ou intégrez DataTug dans un agent IA. Le chat IA fait partie des deux premières ; les statuts clarifient chaque intégration.",
    "label": "Trois façons",
    "illustrative": "Illustratif",
    "concept": "Concept",
    "startWith": "Commencez par",
    "untilThen": "En attendant",
    "statusLabel": "Statut",
    "browser": {
      "title": "Dans votre navigateur",
      "text": "Explorez des projets, inspectez les schémas et discutez de vos données dans DataTug.app. Utilisez une clé de modèle que vous fournissez, et poursuivez la même investigation dans le terminal.",
      "surface": "DataTug.app · Chat IA",
      "session": "Session",
      "answer": "Ventes Chinook jointes à la population de la Banque mondiale.",
      "both": "Poursuivre cette investigation dans le terminal",
      "more": "Ouvrir DataTug.app"
    },
    "terminal": {
      "title": "Dans votre terminal",
      "text": "Explorez avec l'application terminal pilotée au clavier, discutez avec l'IA, ou exécutez des commandes répétables dans des scripts et des pipelines.",
      "surface": "Interface terminal",
      "command": "datatug chat",
      "question": "Quels pays achètent le plus de musique par habitant ?",
      "answer": "Ventes Chinook jointes à la population de la Banque mondiale.",
      "result": "{countries, plural, one {{countries} pays} many {{countries} de pays} other {{countries} pays}} · {sources, plural, one {{sources} source} many {{sources} de sources} other {{sources} sources}}",
      "more": "Lire le guide de l'application terminal"
    },
    "agent": {
      "title": "Intégré à votre agent IA",
      "text": "Les skills de Claude Code prennent en charge la configuration de projet, la découverte, les analyses de schéma et la validation. Connectez les outils MCP pour les schémas et les requêtes enregistrées. L'aperçu développeur de l'explorateur MCP Apps ajoute des vues tables et enregistrements, le tri, la pagination et la réexécution avec paramètres pour les requêtes SQLite enregistrées. Testé avec l'hôte de référence des contributeurs ; suivez le guide de configuration MCP pour le périmètre pris en charge.",
      "surface": "Votre agent",
      "installed": "Les skills pour la CLI datatug sont installés.",
      "running": "En cours d'exécution",
      "done": "Terminé. Le résultat est de retour dans la conversation.",
      "more": "Voir les skills et comment les installer",
      "commands": "Commandes qu'un agent peut exécuter"
    },
    "build": {
      "title": "Un assistant dans lequel vous construisez",
      "text": "Des jointures suggérées, une explication simple d'une table et une requête proposée, au sein du constructeur de requêtes et de la découverte de schéma. C'est prévu, pas encore développé ; en attendant, le chat peut déjà proposer des jointures selon les clés étrangères de votre schéma.",
      "surface": "Constructeur de requêtes",
      "from": "Depuis",
      "join": "Joindre",
      "suggested": "Jointure suggérée, par clé étrangère",
      "add": "Ajouter",
      "explainTitle": "À propos de cette table",
      "explain": "Une ligne par vente, liée à un client.",
      "propose": "Proposer une requête",
      "askPlaceholder": "Posez une question sur ces tables"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "Plugin Skills pour agents de codage | DataTug.ai",
      "description": "Installez le plugin Skills DataTug dans Claude Code pour que votre agent puisse utiliser la CLI datatug. Ce que fait chaque skill, et lesquelles ne sont pas encore prêtes."
    },
    "back": "Les trois façons d'utiliser DataTug avec l'IA",
    "eyebrow": "Plugin Skills",
    "title": "Donnez à votre agent de codage",
    "accent": "les skills DataTug.",
    "lede": "Le plugin apprend à un agent de codage à utiliser la CLI datatug. Ajoutez le marketplace une fois, installez le plugin, puis demandez en langage naturel.",
    "commandsLink": "Commandes que votre agent peut exécuter sans skill",
    "cli": {
      "id": "skills-cli",
      "title": "D'abord, la CLI.",
      "accent": "Les skills l'exécutent.",
      "lede": "Chaque skill appelle la CLI datatug, elle doit donc être installée et présente dans votre PATH avant que les skills puissent faire quoi que ce soit.",
      "link": "Comment installer la CLI",
      "check": "Vérifiez qu'elle est là :"
    },
    "install": {
      "id": "skills-install",
      "title": "Installez le plugin",
      "accent": "dans Claude Code.",
      "lede": "Exécutez ces deux commandes dans Claude Code. Rien d'autre à configurer.",
      "steps": {
        "marketplace": {
          "title": "Ajouter le marketplace",
          "text": "Une fois par machine. Cela indique à Claude Code où se trouve le plugin DataTug."
        },
        "plugin": {
          "title": "Installer le plugin",
          "text": "Les skills DataTug sont alors disponibles dans toute session Claude Code."
        },
        "verify": {
          "title": "Vérifier que cela fonctionne",
          "text": "Demandez à votre agent :",
          "prompt": "Liste mes projets DataTug.",
          "expect": "Il utilise le skill projects pour lister les projets DataTug enregistrés sur cette machine. Une liste vide signifie simplement qu'aucun n'est encore enregistré."
        }
      },
      "noCliBefore": "Pas encore de CLI ? Exécutez",
      "noCliAfter": "dans Claude Code. Il montre comment installer la CLI pour votre système et n'exécute jamais l'installateur lui-même."
    },
    "agents": {
      "id": "skills-agents",
      "title": "Avec quels agents",
      "accent": "cela fonctionne.",
      "lede": "Aujourd'hui Claude Code et DeepSeek Harness. Les autres ne sont pas prêts.",
      "linkLabel": "Guide d'installation",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "Installez-le avec les deux commandes ci-dessus."
        },
        "harness": { "name": "DeepSeek Harness", "text": "Installez le plugin DataTug dans DeepSeek Harness : un onglet DataTug dans la barre latérale droite et un outil `datatug` pour l'agent." },
        "codex": {
          "name": "Codex",
          "text": "Listé dans le catalogue Codex du marketplace, mais pas encore testé dans Codex. Le dépôt du plugin a un manifeste Codex."
        },
        "cursor": {
          "name": "Cursor",
          "text": "Pas encore installable depuis ce marketplace. Le dépôt du plugin a un manifeste que Cursor peut lire, qui n'a pas été testé dans Cursor."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "Ce que votre agent peut faire",
      "accent": "avec.",
      "lede": "Un skill pour chaque partie de la CLI couverte par le plugin. Chacun indique s'il fonctionne aujourd'hui : les skills ne sont prêts que dans la mesure des commandes CLI qui les sous-tendent.",
      "label": "Skills dans le plugin",
      "dependsOn": "Dépend de",
      "items": {
        "install": {
          "text": "Montre comment installer la CLI datatug lorsqu'elle est absente. Il n'exécute jamais l'installateur."
        },
        "init": {
          "text": "Crée un nouveau projet DataTug dans un dossier de votre choix."
        },
        "projects": {
          "text": "Liste les projets DataTug enregistrés sur cette machine, et en enregistre un que vous avez déjà."
        },
        "scan": {
          "text": "Lit la structure d'une base de données (tables, colonnes, clés) dans un projet, afin que le schéma puisse être versionné."
        },
        "validate": {
          "text": "Vérifie qu'un projet est bien formé, avant de commit ou en CI."
        },
        "serve": {
          "text": "Démarre le serveur DataTug local auquel l'application web se connecte."
        },
        "datasets": {
          "text": "Liste les datasets d'un projet, affiche la définition d'un dataset et imprime ses lignes.",
          "note": "Les commandes CLI sous-jacentes ne peuvent pas encore recevoir le projet à utiliser, elles s'arrêtent donc avec une erreur. Ne vous y fiez pas."
        },
        "queries": {
          "text": "Liste et exécute les requêtes sauvegardées d'un projet.",
          "note": "`datatug queries` liste désormais les requêtes sauvegardées d'un projet, mais les étapes du skill pour en exécuter une nomment une sous-commande qui n'existe pas. Les requêtes sauvegardées s'exécutent aujourd'hui avec `datatug query run`, ce qu'aucun skill ne couvre."
        },
        "builder": {
          "text": "Construit une requête en lecture seule avec vous en conversation, tandis que la requête s'affiche en direct dans l'application web DataTug.",
          "note": "Il nécessite des onglets de constructeur de requêtes et des outils d'édition interactive. Le serveur MCP local expose la découverte de schéma et les requêtes SQL sauvegardées ; il n'implémente pas ce contrat UI."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "Lire la source",
      "plugin": "Le plugin sur GitHub",
      "marketplace": "Le marketplace sur GitHub"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "Commandes CLI que votre agent peut exécuter | DataTug.ai",
      "description": "Comparez deux bases de données, sauvegardez et déplacez des tables sans colonnes de date (aujourd'hui), exécutez une requête et lisez un schéma : commandes CLI DataTug qu'un agent IA peut exécuter aujourd'hui, avec sortie JSON lorsqu'elle existe et une note honnête sur celles qui ont un skill."
    },
    "back": "Les trois façons d'utiliser DataTug avec l'IA",
    "eyebrow": "Commandes CLI",
    "title": "Commandes que votre agent peut exécuter",
    "accent": "avec ou sans skill.",
    "lede": "Un agent de codage IA peut exécuter n'importe quelle commande datatug dans un shell. Voici celles qui valent la peine d'être connues : chacune a été exécutée sur des données d'exemple publiques, et chacune a une sortie réelle sur datatug.io.",
    "list": {
      "id": "commands-list",
      "title": "Quatre choses",
      "accent": "que les agents demandent.",
      "lede": "Ce que fait chaque commande, comment un agent lit le résultat, et si le plugin a un skill pour elle aujourd'hui.",
      "label": "Commandes",
      "skillYes": "A un skill",
      "skillNo": "Pas encore de skill",
      "skillPart": "Scan a un skill ; show n'en a pas",
      "read": "Lire la page avec la sortie réelle",
      "items": {
        "compare": {
          "title": "Comparer deux bases de données",
          "text": "Lit le schéma et chaque ligne de deux copies d'une base de données et signale ce qui a été ajouté, supprimé ou modifié.",
          "agent": "Ajoutez `--json` : un document avec un résumé, les changements de schéma et un enregistrement de chaque différence. Le code de sortie est 0 même lorsque les bases de données diffèrent, l'agent lit donc le résumé pour décider."
        },
        "copy": {
          "title": "Sauvegarder, restaurer et déplacer des tables sans colonnes de date",
          "text": "Copie des tables entre bases de données, ou exporte une base de données vers des fichiers simples qui ont leur place dans Git. Comparez le résultat avec la source pour le prouver.",
          "agent": "Ces commandes affichent la progression et les erreurs sur stderr et n'ont pas de `--json` aujourd'hui. Terminez avec `datatug compare --json` pour un verdict que l'agent peut lire. Les dates et les clés étrangères ont des limites connues, listées sur la page."
        },
        "queryRun": {
          "title": "Exécuter une requête, récupérer les lignes",
          "text": "Exécute une requête contre une URL de base de données et imprime les lignes en JSON, JSONL, CSV ou YAML sur stdout. Les politiques d'accès s'appliquent sauf si elles sont désactivées.",
          "agent": "Utilisez `--format json` et lisez stdout. Les politiques appliquées sont signalées sur stderr, l'agent voit donc ce qui a été retenu."
        },
        "scanShow": {
          "title": "Lire la structure d'une base de données",
          "text": "Scanne une base de données dans un projet DataTug, puis imprime ses schémas, tables, colonnes et clés primaires.",
          "agent": "`datatug show --format json` imprime la même liste sous forme d'un document JSON ; la forme texte est stable, deux exécutions peuvent donc être comparées."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "Ce qu'un agent lit",
      "accent": "depuis compare.",
      "lede": "Le JSON de l'exécution de compare sur datatug.io : deux copies de Northwind, et dans celle de droite deux prix ont changé, une catégorie ajoutée, un transporteur supprimé et une colonne ajoutée. Un transporteur est montré ci-dessous.",
      "command": "La commande",
      "output": "La sortie"
    },
    "gap": {
      "id": "commands-gap",
      "title": "Où le plugin s'arrête.",
      "accent": "Pour l'instant.",
      "lede": "Le plugin a des skills pour install, init, projects, scan, validate et serve. Compare, copy et export, query run et show n'ont pas de skill, un agent les exécute donc dans un shell. Un skill pour chacun est une suite, pas quelque chose sur quoi compter aujourd'hui.",
      "link": "Voir tous les skills et leur statut"
    },
    "checked": "Exécuté avec datatug {version} le {date}, sur des données d'exemple publiques uniquement. Aucune affirmation sur d'autres bases de données, la vitesse et l'échelle n'est faite ici."
  },
  "meaning": {
    "id": "meaning",
    "title": "Donnez du sens à l'IA,",
    "accent": "pas seulement un schéma.",
    "lede": "Un schéma indique que BillingCountry est du texte. Une signification indique qu'il s'agit d'un pays, que d'autres systèmes connaissent sous IE ou IRL, et à quel point nous sommes sûrs de chaque fait. C'est le rôle de MeaningGraph. Sa connexion à DataTug est prévue.",
    "points": [
      {
        "title": "Le savoir a une source",
        "text": "Chaque fait précise s'il provient du schéma, d'une personne, des données ou d'un modèle."
      },
      {
        "title": "Cela fonctionne dans les deux sens",
        "text": "DataTug lira MeaningGraph avant d'interroger un modèle, et écrira ce que vous confirmez."
      },
      {
        "title": "La signification traverse les systèmes",
        "text": "Un même pays peut être un nom, un alias, un code ISO. La signification est ce qui les relie."
      }
    ],
    "frameTitle": "Une valeur, suivie à travers trois sources",
    "badge": "Valeurs réelles, vue conceptuelle",
    "pickLabel": "Suivre cette valeur",
    "pickHelp": "Choisissez un pays tel que Chinook le stocke.",
    "graphLabel": "Comment une valeur se connecte entre les sources",
    "nodeHint": "Sélectionnez un nœud pour voir ses preuves.",
    "evidenceTitle": "Preuves",
    "conceptTag": "Concept",
    "note": "une valeur, trois sources",
    "nodes": {
      "source": {
        "kind": "Valeur Chinook",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "Signification",
        "sub": "ce que cette valeur est"
      },
      "alias": {
        "kind": "Ligne d'alias",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "Codes ISO 3166",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "Banque mondiale",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "signifie",
      "resolvesVia": "via",
      "hasCodes": "codes",
      "joinsOn": "jointure sur"
    },
    "evidence": {
      "storedAsText": "Stocké en texte dans Chinook : la valeur est le nom \"{name}\", pas un code.",
      "distinct": "Pays de facturation distincts dans Chinook : {total, plural, one {#} many {#} other {#}}. Chacun a une ligne d'alias.",
      "conceptMeaning": "Dans MeaningGraph, ce champ serait déclaré comme Geo.Country. Aucun enregistrement de ce type n'existe encore : ce nœud est un concept.",
      "aliasExact": "L'alias \"{name}\" est identique au nom de pays ISO et correspond à la clé {key}. Alias de ce type : {exact} sur {total, plural, one {#} many {#} other {#}}.",
      "aliasManual": "L'alias \"{name}\" a été associé manuellement à \"{iso}\" (clé {key}), car les noms diffèrent. Alias ayant nécessité cela : {manual} sur {total, plural, one {#} many {#} other {#}}.",
      "isoStandard": "Codes {iso2} et {iso3}, issus de l'enregistrement ISO 3166 avec la clé {key}.",
      "seriesDeclared": "Série de la Banque mondiale SP.POP.TOTL, population totale, {year}.",
      "joinedOnKey": "Jointure sur la clé de pays {key}, ce qui donne une population de {pop} millions."
    },
    "populationLine": "Population {pop} millions",
    "status": "Les valeurs, la table d'alias et les chiffres de population proviennent de l'exécution réelle. Le nœud de signification Geo.Country est un concept : l'intégration à MeaningGraph est prévue."
  },
  "learn": {
    "id": "learn",
    "title": "Il apprend pendant que vous travaillez,",
    "accent": "et vérifie avant de croire.",
    "lede": "Les requêtes, les jointures et votre façon de naviguer laissent des traces. L'idée : DataTug transforme les preuves répétées en connaissances que vous pouvez confirmer, puis les réutilise sans redemander à un modèle.",
    "frameTitle": "Une relation que DataTug a remarquée",
    "badge": "Concept",
    "evidence": [
      "Utilisé comme pays dans chaque requête enregistrée qui le concerne",
      "Valeurs vérifiées par rapport à la liste de référence. Correspondances : {n} sur {n}",
      "Pas encore confirmé par quiconque"
    ],
    "confirm": "Confirmer pour l'équipe",
    "reset": "Annuler",
    "confirmedLine": "Confirmé par vous. La prochaine investigation consultera cette information au lieu d'interroger un modèle.",
    "cycleTitle": "Inférer une fois. Vérifier. Mémoriser. Réutiliser.",
    "cycle": [
      {
        "name": "Inférer",
        "text": "Un motif ou un modèle propose ce que quelque chose signifie."
      },
      {
        "name": "Vérifier",
        "text": "DataTug vérifie la proposition par rapport aux données réelles."
      },
      {
        "name": "Mémoriser",
        "text": "Ce qui tient est enregistré, avec ses preuves, dans le projet."
      },
      {
        "name": "Réutiliser",
        "text": "La prochaine investigation part de ce qui est connu."
      }
    ],
    "compoundTitle": "Chaque investigation rend la suivante plus intelligente.",
    "compoundLede": "L'objectif de conception pour une question posée encore et encore :",
    "compound": [
      {
        "when": "Première fois",
        "text": "Un modèle aide à planifier. Une personne confirme le mappage.",
        "cost": "Appels au modèle : plusieurs"
      },
      {
        "when": "Deuxième fois",
        "text": "Le mappage est consulté. Pas de modèle pour cette étape.",
        "cost": "Appels au modèle : moins"
      },
      {
        "when": "Chemin connu",
        "text": "Chaque étape est connue. C'est ce qu'est déjà la démo réelle.",
        "cost": "Appels au modèle : aucun"
      }
    ],
    "status": "L'apprentissage à partir de votre travail est une idée que nous testons. La boucle est l'objectif de conception, pas un comportement déjà livré."
  },
  "decide": {
    "id": "decide",
    "title": "Chaque étape n'a pas",
    "accent": "besoin d'un grand modèle.",
    "lede": "DataTug est conçu pour faire appel d'abord au mécanisme fiable le plus léger, et pour indiquer lequel il a utilisé : ce qui est déjà connu, puis un petit modèle de décision, puis un grand modèle, puis vous.",
    "rungs": [
      {
        "name": "Connaissance déterministe",
        "when": "quand nous savons",
        "text": "Schéma, significations confirmées, données de référence, requêtes enregistrées. Gratuit, instantané, reproductible."
      },
      {
        "name": "Un modèle de décision léger",
        "when": "quand nous pouvons",
        "text": "Jev, un modèle de décision de TypeSafe AI, classe les tables, champs et chemins de jointure candidats. Le schéma vérifie ensuite le choix."
      },
      {
        "name": "IA générative",
        "when": "quand nous en avons besoin",
        "text": "Nouvelles questions, plans jamais vus, explications en langage naturel."
      },
      {
        "name": "Une personne",
        "when": "quand la confirmation compte",
        "text": "Vous confirmez ce qui sera digne de confiance à partir de ce moment."
      }
    ],
    "exampleTitle": "Quelles tables sont pertinentes pour cette question ?",
    "exampleBadge": "Concept",
    "exampleNote": "Classé par Jev, un modèle de décision de TypeSafe AI. La table choisie est ensuite validée contre le schéma.",
    "exampleChosen": "Choisi"
  },
  "provenance": {
    "id": "provenance",
    "title": "Humains et IA",
    "accent": "construisent ensemble la compréhension.",
    "lede": "Toutes les connaissances ne méritent pas la même confiance. DataTug est conçu pour garder la différence visible sur chaque affirmation, afin que vous puissiez distinguer ce qui a été déclaré de ce qui a été deviné.",
    "legendLabel": "Classes de provenance",
    "exampleBadge": "Exemple",
    "exampleLines": [
      "Vu dans des requêtes répétées",
      "Valeurs vérifiées par rapport aux données",
      "Confirmé par l'équipe"
    ],
    "exampleCaption": "La réutilisation ne nécessite alors aucun appel de modèle."
  },
  "investigate": {
    "id": "investigate",
    "title": "Enquêtez,",
    "accent": "ne vous contentez pas de générer du SQL.",
    "lede": "Une requête n'est qu'un coup dans une enquête. DataTug est construit autour de l'ensemble : la question, le chemin parcouru, les preuves et ce que vous avez appris en cours de route.",
    "lanesLabel": "Trois façons de travailler avec les données",
    "lanes": [
      {
        "name": "Un client de base de données",
        "flow": [
          "Vous",
          "SQL",
          "Base de données"
        ]
      },
      {
        "name": "Un client de base de données IA",
        "flow": [
          "Vous ou un agent",
          "SQL généré",
          "Base de données"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "Vous + IA",
          "Enquête",
          "Signification",
          "Données connectées",
          "Preuves",
          "Connaissances réutilisables"
        ]
      }
    ],
    "waysTitle": "Moyens d'accès",
    "ways": [
      "Langage naturel",
      "SQL",
      "TugQL",
      "Navigation",
      "Grilles",
      "Graphiques",
      "CLI",
      "TUI",
      "Agents"
    ],
    "waysText": "Ils se complètent. Utilisez celui qui est le plus rapide pour l'étape suivante, que vous écriviez du SQL ou non.",
    "differsTitle": "Ce qui est différent",
    "differs": {
      "meaning": {
        "title": "L'agent voit la signification",
        "text": "Pas seulement les noms de tables et de colonnes, mais ce qu'ils représentent."
      },
      "sources": {
        "title": "Il fonctionne sur plusieurs sources",
        "text": "Joignez une base de données avec un jeu de données externe en une seule requête."
      },
      "memory": {
        "title": "Il se souvient entre les sessions",
        "text": "Ce que vous avez confirmé est là la fois suivante, avec ses preuves."
      },
      "session": {
        "title": "Une session, trois interfaces",
        "text": "Le web, l'interface terminal et la CLI fonctionnent sur la même session."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "Ne faites pas deviner à l'IA",
    "accent": "ce qu'elle peut rechercher.",
    "lede": "Chinook dit « USA », les données de population disent « us », et l'ISO appelle le même pays USA et « United States ». C'est un fait à rechercher, pas quelque chose qu'un modèle doit redécouvrir à chaque question. Alors conservez-le sous forme de table : stocké une fois, versionné, révisé comme du code.",
    "mapTitle": "Données de référence : country_aliases",
    "mapBadge": "Données de démo réelles",
    "mapColumns": [
      "alias",
      "pays",
      "mode de correspondance"
    ],
    "matchExact": "correspond au nom ISO",
    "matchManual": "correspondance manuelle",
    "mapCaption": "Les trois noms qui ont nécessité une personne, et un qui n'en a pas eu besoin. Le mappage est une donnée de premier ordre, pas quelque chose qu'un modèle réinfère à chaque question.",
    "fileTitle": "La même ligne, sous forme de fichier dans Git",
    "fileBadge": "Fichier réel",
    "note": "révisable dans une pull request",
    "kindsTitle": "Quatre types de données d'enquête durables",
    "kinds": [
      {
        "name": "Données de référence",
        "text": "Pays, devises, identifiants internes et normes, mappages de statut, tables de correspondance."
      },
      {
        "name": "Instantanés",
        "text": "Copies ponctuelles pour les incidents, les échecs de tests, les répétitions de migration et les fixtures de régression."
      },
      {
        "name": "Données mises en cache",
        "text": "Données externes ou coûteuses conservées pour être récupérées une fois, et non à chaque exécution."
      },
      {
        "name": "Données de session",
        "text": "Enregistrements sélectionnés, transactions suspectes, jointures intermédiaires et mappages temporaires."
      }
    ],
    "homesTitle": "Où elles résident",
    "homes": {
      "ingitdb": {
        "text": "inGitDB est disponible aujourd'hui : des fichiers lisibles par l'homme dans Git, pouvant être branchés, révisés dans une pull request et reproduits en CI. La gestion des données de projet de cette manière depuis DataTug est prévue."
      },
      "ovdb": {
        "text": "OVDB et son Directory public sont disponibles aujourd'hui, offrant un moyen commun de découvrir et de décrire des sources de bases de données très différentes. La découverte automatique de sources dans DataTug via le Directory est prévue."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "Une intelligence,",
    "accent": "de nombreuses interfaces.",
    "lede": "La session appartient à DataTug, pas à l'interface. Commencez dans le terminal, ouvrez la grille dans le navigateur et revenez avec le même contexte. Ou l'inverse.",
    "termTitle": "Terminal",
    "webTitle": "DataTug.app",
    "illustrative": "Illustratif",
    "term": {
      "session": "Session",
      "synced": "synchronisée",
      "done": "Chinook joint avec la population de la Banque mondiale.",
      "open": "o  ouvrir la grille dans le navigateur"
    },
    "web": {
      "session": "Session",
      "resumed": "Suite de votre terminal",
      "back": "Revenez au terminal à tout moment ; c'est la même session."
    },
    "note": "même session, aux deux endroits",
    "channelsTitle": "Scripts et vues intégrées",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "Commandes ponctuelles pour les pipelines et les scripts, avec IA gérée intégrée."
      },
      "embeds": {
        "name": "Intégrations",
        "text": "Placez une grille ou un graphique en direct sur n'importe quelle page."
      }
    },
    "modelsTitle": "Votre modèle, ou le nôtre.",
    "modelsText": "DataTug AI n'est pas lié à un seul fournisseur.",
    "models": {
      "byok": {
        "name": "Apportez votre propre clé",
        "text": "Utilisez votre propre clé API avec le fournisseur auquel vous faites déjà confiance, dans le navigateur ou la CLI."
      },
      "managed": {
        "name": "IA gérée",
        "text": "IA gérée par DataTug sans clé à configurer : dans la CLI et l'application web. Vos prompts, le schéma et le texte de la requête sont envoyés au cloud. Les valeurs des lignes ne le sont pas."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "Quand une réponse a besoin de plus que du texte,",
    "accent": "faites éclore une Bulle.",
    "lede": "Une Bulle est une petite surface interactive, comme une grille, un graphique ou un inspecteur, qui apparaît dans la conversation et se compose avec d'autres pour former des outils plus riches. UIBubbles est le standard ouvert qui les définit.",
    "frameTitle": "Discuter avec des Bulles",
    "badge": "Concept",
    "user1": "Affiche les principaux pays sous forme de grille.",
    "user2": "Transforme ça en graphique.",
    "user3": "Pourquoi {name} correspond-il à {iso3} ?",
    "ai1": "Voici les pays, triés par ventes par million d'habitants.",
    "ai2": "Graphique créé et lié à la grille.",
    "ai3": "Voici les éléments de preuve pour cette correspondance.",
    "pop": "Faites éclore une Bulle",
    "bubbleNames": {
      "grid": "Grille",
      "chart": "Graphique",
      "inspector": "Inspecteur"
    },
    "gridHead": [
      "Pays",
      "Par million"
    ],
    "inspectorLines": [
      "Correspondance établie à partir de « {name} » via les données de référence du projet",
      "Noms vérifiés : {n}. Résolus : {n}."
    ],
    "note": "Ceci est un concept construit à la main de l'expérience. Le runtime des Bulles est prévu.",
    "link": "À propos d'UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "La connaissance ne devrait pas se réinitialiser",
    "accent": "à chaque étape du développement.",
    "lede": "Ce qu'une étape apprend sur les données devrait être disponible pour la suivante. L'objectif de DataTug et de MeaningGraph est de le transporter de la première idée jusqu'au support au quotidien.",
    "stagesLabel": "Étapes du développement logiciel",
    "stages": [
      {
        "name": "Imaginer",
        "text": "Explorez les données et la connaissance du domaine qui existent déjà."
      },
      {
        "name": "Concevoir",
        "text": "Définissez les entités, les significations, les identifiants, les relations et les correspondances."
      },
      {
        "name": "Développer",
        "text": "Les développeurs et les agents utilisent ce qui est connu et réinjectent leurs découvertes."
      },
      {
        "name": "Tester",
        "text": "Analysez les échecs, comparez les environnements, conservez les cas limites que vous découvrez."
      },
      {
        "name": "Exploiter",
        "text": "Le support et les agents enquêtent sur le comportement réel avec tout ce qui a été appris jusque-là."
      }
    ],
    "incidentTitle": "L'incident est un état, pas une sixième étape.",
    "incidentText": "Il peut survenir pendant le développement, en test, en staging ou en production. Un incident précoce est un cadeau : il révèle un problème avant les clients, alors qu'il est encore peu coûteux à corriger.",
    "incidentMark": "Incident possible",
    "incidentFlow": "Chacun déclenche une investigation ciblée, et ce qu'il enseigne se réinjecte dans le travail à venir.",
    "saying": "Le meilleur incident de production est celui déjà détecté en test."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "La pression révèle la vérité.",
    "accent": "Préservez-la.",
    "quote": "Les incidents sont des moments de forte pression où des vérités importantes sur les systèmes et les données refont surface. Préservez ces vérités au lieu de les perdre une fois l'incident terminé.",
    "roles": [
      {
        "name": "DataTug",
        "text": "Vous aide à enquêter pendant que cela se produit."
      },
      {
        "name": "MeaningGraph",
        "text": "Préserve ce qui a été établi : les significations, les relations et les connaissances de diagnostic."
      },
      {
        "name": "Incidentius",
        "text": "Conserve l'incident lui-même : l'événement, le contexte et la réponse."
      }
    ],
    "reuse": "L'idée : les découvertes gardent un lien vers l'incident qui les a enseignées, et reviennent dans les incidents futurs, en développement, dans les tests de régression et en prévention.",
    "cta": "Visitez Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "Le contrôle",
    "accent": "avant tout.",
    "lede": "Pointer l'IA vers des données de production doit être sûr par conception. Voici exactement ce qui est vrai aujourd'hui et ce qui reste à venir, affirmation par affirmation.",
    "listLabel": "Capacités de sécurité et leur statut",
    "items": {
      "local-execution": "Exécutez DataTug sur votre propre machine, à côté de vos données : les requêtes s'exécutent localement. Avec l'IA gérée, vos prompts, le schéma et le texte des requêtes partent vers le cloud. Les valeurs des lignes, non.",
      "access-policies": "Délimitez ce qu'un rôle peut lire via des requêtes enregistrées appliquées par des politiques, sur les sources SQLite et inGitDB aujourd'hui. Sans politique définie, l'accès est illimité, et la visionneuse de base de données du terminal n'applique pas encore les politiques.",
      "readonly-connections": "Connectez-vous à une source en lecture seule, afin qu'une investigation ne puisse pas la modifier.",
      "approval-gates": "Approuvez une étape d'investigation avant son exécution, au lieu de faire confiance à un plan entier d'un coup.",
      "meaning-masking": "Masquez les valeurs sensibles sur le serveur, selon ce que signifie un champ plutôt que selon son nom.",
      "model-data-controls": "Décidez ce qui parvient à un modèle externe, jusqu'au niveau du champ.",
      "audit-trail": "Une piste d'audit qui constitue le même enregistrement que la provenance : qui ou quoi a fait cela, à partir de quelle preuve."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "Comment les pièces",
    "accent": "s'emboîtent.",
    "lede": "Vous les avez rencontrées une par une ci-dessus. Chacune a un rôle, et aucune n'est obligatoire pour commencer.",
    "youAreHere": "L'espace de travail",
    "visit": "Visiter {name}"
  },
  "fit": {
    "id": "fit",
    "title": "À qui s'adresse-t-il aujourd'hui,",
    "accent": "et qui devrait attendre.",
    "lede": "DataTug est jeune. Voici à qui il rend déjà service, et qui devrait attendre.",
    "bestTitle": "Le meilleur choix aujourd'hui",
    "best": [
      "Vous enquêtez sur des données qui vivent à plusieurs endroits.",
      "Vous passez du terminal au navigateur et voulez la même session dans les deux.",
      "Vous voulez apporter votre propre clé de modèle, ou utiliser l'IA gérée dans le CLI ou le navigateur.",
      "Vous aimez les outils que vous pouvez inspecter, scripter et exécuter vous-même.",
      "Vous préférez façonner le sens et la provenance avec nous plutôt que d'attendre qu'ils arrivent."
    ],
    "notDemo": {
      "live": "Vous avez besoin de conserver et partager une enquête dans l'application dès aujourd'hui. La conservation d'une enquête et le clonage du projet de démonstration sont prévus.",
      "preview": "Vous avez besoin d'une trace de preuves étape par étape dans l'application dès aujourd'hui. C'est en développement ; cette page montre le prototype."
    },
    "notTitle": "Pas encore le meilleur choix",
    "not": [
      "Vous avez besoin d'une IA qui sait déjà ce que signifient vos champs. L'intégration de MeaningGraph est prévue.",
      "Vous avez besoin d'un générateur de tableaux de bord pour de nombreuses équipes. DataTug enquête ; ce n'est pas une suite BI.",
      "Vous voulez une configuration en un clic pour chaque agent. Le serveur MCP local nécessite un démon DataTug en cours d'exécution et une configuration de client stdio.",
      "Vous avez besoin de masquage côté serveur et de portes d'approbation pour les données de production. Les deux sont prévus."
    ]
  },
  "status": {
    "id": "status",
    "title": "Ce qui fonctionne aujourd'hui,",
    "accent": "et ce qui reste à venir.",
    "lede": "Cette liste suit l'état des capacités de DataTug. La disponibilité des projets de l'écosystème est décrite séparément.",
    "legendTitle": "Signification des étiquettes",
    "legend": {
      "available": "Livré. Vous pouvez l'utiliser dès aujourd'hui.",
      "preview": "Fonctionne de bout en bout, mais pas encore partout.",
      "in-development": "En cours de construction. Ne comptez pas dessus pour l'instant.",
      "planned": "Conçu et planifié, pas encore commencé.",
      "exploring": "Une idée que nous testons. Elle peut changer ou être abandonnée."
    }
  },
  "install": {
    "copy": "Copier les instructions d'installation",
    "copiedButton": "Copié",
    "copied": "Copié. Collez-les dans votre agent IA.",
    "failed": "Votre navigateur n'a pas autorisé la copie. La phrase ci-dessous est sélectionnée : copiez-la avec Ctrl+C ou Cmd+C.",
    "fallback": "Collez ceci dans votre agent IA :",
    "copiesHint": "Copie les instructions pour votre agent IA.",
    "prompt": {
      "skills": "Lis {url} et suis-le pour configurer DataTug à ma place. Demande-moi avant d'installer quoi que ce soit ou de modifier un réglage.",
      "perimeter": "Lis {url} et suis-le pour configurer DataTug Perimeter à ma place. Demande-moi avant d'installer quoi que ce soit ou de modifier un réglage."
    },
    "read": "Lire le guide que reçoit votre agent",
    "works": "Testé avec Claude Code et DeepSeek Harness ; fonctionne avec tout agent capable de lire une page web. Le guide indique à votre agent de demander avant chaque modification et de ne jamais réclamer de mots de passe de base de données."
  },

  "problems": {
    "id": "ai-problems",
    "title": "Trois problèmes",
    "accent": "que rencontre toute équipe qui utilise des agents IA.",
    "lede": "DataTug répond à chacun avec une partie de la même plateforme. Ensemble, elles sont plus fortes.",
    "label": "Trois problèmes entre agents IA et données",
    "items": {
      "access": {
        "kicker": "Accès non maîtrisé",
        "title": "Un agent qui a le mot de passe de votre base peut tout faire.",
        "text": "Perimeter est en cours de construction pour poser une limite entre l'agent et les données : un accès réduit à ce dont la tâche a besoin, des champs sensibles masqués et des modifications seulement après votre approbation.",
        "link": "Comment fonctionne Perimeter",
        "artAlt": "Une digue de port peinte : le remorqueur franchit l'unique porte ouverte tandis que les autres chenaux sont fermés par des bouées."
      },
      "meaning": {
        "kicker": "Aucune compréhension",
        "title": "Les agents ne savent pas ce que signifient vos données.",
        "text": "MeaningGraph est en cours de construction pour consigner ce que signifient les tables et les colonnes et comment elles sont liées. Les compétences DataTug apprennent déjà à votre agent les commandes qui lisent vos données.",
        "link": "Comment fonctionne le sens",
        "artAlt": "Un navigateur étudie une carte marine dont les îles sont reliées par de fins fils bleus."
      },
      "investigate": {
        "kicker": "Enquêtes perdues",
        "title": "Les agents peinent à suivre un problème à travers plusieurs systèmes.",
        "text": "Detective est en cours de construction pour garder le dossier : les enregistrements suivis, les requêtes exécutées et ce qui a été trouvé, pour que vous et l'agent travailliez sur les mêmes preuves. Les compétences donnent à l'agent les commandes.",
        "link": "Comment fonctionnent les enquêtes",
        "artAlt": "Au crépuscule, le projecteur du remorqueur éclaire une pile de conteneurs parmi beaucoup d'autres sur le quai."
      }
    },
    "meetTitle": "Là où elles se rejoignent",
    "meet": [
      "Perimeter décide ce que chaque compétence et chaque étape d'enquête peuvent lire.",
      "MeaningGraph indique à Detective comment les enregistrements de systèmes différents sont liés.",
      "Les compétences sont la voie par laquelle votre agent atteint les trois."
    ]
  },

  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter : un accès contrôlé aux données pour les agents IA | DataTug.ai",
      "description": "DataTug Perimeter est en cours de construction pour donner aux agents IA un accès délimité à vos données, masquer les champs sensibles avant qu'ils n'atteignent l'agent et n'exécuter des modifications qu'après votre approbation. Ce qui fonctionne aujourd'hui et comment démarrer."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "Définissez un périmètre",
    "accent": "pour vos agents IA.",
    "lede": "Laissez un agent travailler avec vos bases de données sans lui confier les clés. Perimeter est en cours de construction pour décider ce qu'il peut lire, cacher ce qu'il ne doit pas voir et vous demander avant que quoi que ce soit change.",
    "cta": "Définir le périmètre de vos agents",
    "skillsLink": "Seulement les compétences ? Voir la page des compétences",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "Trois contrôles",
      "accent": "entre un agent et vos données.",
      "lede": "Chacun dit ce qui fonctionne aujourd'hui et ce qui reste à venir.",
      "items": {
        "access": {
          "title": "Contrôler l'accès",
          "text": "Décidez quelles bases, tables, lignes et champs un agent peut lire. Aujourd'hui : lecture seule par défaut, et des politiques d'accès dans des fichiers locaux que `datatug query run` applique avant de lire une ligne ; une politique peut refuser tout ce que ses règles n'autorisent pas.",
          "artAlt": "Une digue de port peinte : le remorqueur franchit l'unique porte ouverte tandis que les autres chenaux sont fermés par des bouées."
        },
        "mask": {
          "title": "Masquer les champs sensibles",
          "text": "Les e-mails, numéros de téléphone, jetons et autres valeurs sensibles doivent être masqués avant d'atteindre l'agent, afin de ne jamais entrer dans son contexte ni chez le fournisseur de son modèle. Aujourd'hui, une politique locale peut exclure des champs avec une liste de champs autorisés.",
          "artAlt": "Le porte-conteneurs DATA est remorqué à travers la porte du port, certains de ses conteneurs recouverts de bâches."
        },
        "approve": {
          "title": "Approuver les modifications",
          "text": "Un agent demandera une modification précise, avec son motif et une durée limitée. Vous l'approuvez, et seule cette opération s'exécute. Aujourd'hui, les agents ne peuvent rien écrire via DataTug.",
          "artAlt": "Une tour de signalisation du port affiche un seul feu vert tandis que le remorqueur franchit la ligne de bouées."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "Scénario illustratif",
      "title": "Un client ne peut pas se connecter.",
      "accent": "Comment un agent le réglera dans le périmètre.",
      "lede": "Un exemple de la direction que prend Perimeter, pas l'enregistrement d'une exécution réelle. Le masquage, l'approbation ciblée et la trace d'audit sont prévus.",
      "stepsLabel": "Le scénario, étape par étape",
      "artAlt": "La nuit, le remorqueur est amarré près d'un petit bureau sur la jetée, avec une fenêtre éclairée et un journal de bord ouvert sur son bastingage.",
      "steps": {
        "ask": {
          "title": "Vous demandez à l'agent",
          "text": "Le client 4182 dit ne pas réussir à se connecter. Trouve pourquoi."
        },
        "read": {
          "title": "Il lit dans son périmètre",
          "text": "Il peut lire la table des comptes, et seulement la ligne de ce client."
        },
        "mask": {
          "title": "Les valeurs sensibles arrivent masquées",
          "text": "Il voit que le compte a été verrouillé après cinq tentatives échouées. L'e-mail et le téléphone lui parviennent masqués."
        },
        "request": {
          "title": "Il demande une seule modification",
          "text": "Déverrouiller le compte 4182 : une ligne, un champ, pendant 15 minutes, avec son motif."
        },
        "approve": {
          "title": "Vous approuvez",
          "text": "Vous voyez exactement ce qui va changer et pourquoi, et vous approuvez."
        },
        "run": {
          "title": "Seule cette opération s'exécute",
          "text": "Le déverrouillage s'exécute. Tout le reste que tente l'agent est refusé."
        },
        "audit": {
          "title": "C'est consigné",
          "text": "Qui a demandé, qui a approuvé, ce qui s'est exécuté et quand, dans une seule trace d'audit."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Ce que Perimeter peut promettre,",
      "accent": "et ce qu'il ne peut pas.",
      "items": {
        "local": {
          "title": "DataTug en local n'est pas de l'IA hors ligne",
          "text": "DataTug s'exécute sur votre machine, à côté de vos données. Le modèle de votre agent, pas forcément : ce que l'agent lit part chez le fournisseur de son modèle, sauf si vous utilisez un modèle local."
        },
        "before": {
          "title": "Le masquage doit avoir lieu avant l'agent",
          "text": "Une fois qu'une valeur est dans le contexte d'un agent, rien ne peut la reprendre. C'est pourquoi Perimeter est conçu pour masquer en chemin vers l'agent, pas après."
        },
        "bypass": {
          "title": "Cela ne tient que si l'agent ne peut pas le contourner",
          "text": "Si l'agent a aussi le mot de passe de la base, une chaîne de connexion dans son environnement ou une autre voie vers les données, Perimeter ne peut pas l'arrêter. Donnez DataTug à votre agent, pas vos identifiants."
        },
        "today": {
          "title": "Ce qui fonctionne aujourd'hui",
          "text": "Un accès en lecture seule par défaut, une liste de tables lisibles exactes et des politiques d'accès locales que la CLI applique elle-même. Ces politiques maintiennent un agent honnête dans ses limites ; elles ne sont pas une barrière contre un agent capable d'exécuter d'autres commandes."
        }
      },
      "docs": "Politiques d'accès dans la documentation",
      "mcpDocs": "MCP local : configuration et confidentialité"
    },
    "closing": {
      "title": "Commencez avec une base.",
      "accent": "Gardez les clés.",
      "text": "Votre agent configure la CLI et les compétences DataTug, explique ce que Perimeter peut faire dès aujourd'hui sur votre machine et demande avant chaque modification.",
      "pricing": "Voir les offres et les tarifs"
    }
  },

  "start": {
    "id": "start",
    "title": "Voyez-le d'abord.",
    "accent": "Installez quand vous êtes convaincu.",
    "live": {
      "lede": "La démo ne nécessite ni compte ni installation. Posez une question, voyez la réponse sous forme de grille et de graphique, et ouvrez les étapes qui la sous-tendent.",
      "ask": {
        "name": "Demander",
        "text": "Lancez une question dans la démo en direct, sans inscription."
      }
    },
    "preview": {
      "lede": "La démo en direct est en développement. Aujourd'hui, vous pouvez parcourir le prototype sur cette page, ou installer le CLI et exécuter la vraie requête vous-même.",
      "ask": {
        "name": "Demander",
        "text": "Bientôt : lancez une question dans la démo en direct, sans inscription. Aujourd'hui : le prototype sur cette page."
      }
    },
    "install": "Installer le CLI",
    "docs": "Lire la documentation",
    "journeyTitle": "Et ensuite",
    "journey": {
      "inspect": {
        "name": "Inspecter",
        "text": "Ouvrez n'importe quelle étape de l'enquête et voyez le résultat sous forme de grille et de graphique."
      },
      "keep": {
        "name": "Conserver",
        "text": "La conservation d'une enquête, le clonage du projet de démonstration et la connexion de vos propres données sont prévus."
      }
    },
    "free": "Le CLI est gratuit pour un usage personnel et professionnel dans les limites du plan Free.",
    "freeLink": "Voir les tarifs",
    "skills": "Les compétences IA sont open source (MIT).",
    "skillsLink": "Compétences sur GitHub"
  }
};
