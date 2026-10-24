import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "L'application en ligne de commande DataTug — TUI pour les humains, CLI pour les pipelines et les agents IA.",
  "eyebrow": "Applications / CLI",
  "headline": "Un seul binaire. Deux modes.",
  "lede": "datatug est livré sous forme d'un binaire unique avec une TUI plein écran pour les humains et des commandes CLI ponctuelles pour les pipelines shell et les agents IA.",
  "tuiTitle": "Mode 1 — TUI (interactif)",
  "tui": "Interface texte plein écran pour les humains. Sélecteur de projet, arborescence de schéma, éditeur de requêtes, volet de résultats, historique. Idéal pour l'exploration ad hoc sur un poste de développeur.",
  "tty": "Nécessite un TTY. Terminaux pris en charge : iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Mode 2 — CLI avec paramètres (stdin / stdout)",
  "cli": "Commandes ponctuelles. Lit les paramètres depuis les flags et (le cas échéant) stdin. Écrit les résultats sur stdout et les diagnostics sur stderr ; des commandes telles que `query run` choisissent le format avec `--format` (grid par défaut, ou json, jsonl, csv, yaml), et `compare` dispose de `--json`. Destiné aux pipelines shell, aux jobs CI, aux Makefiles et aux agents IA.",
  "query": "Exécute une requête sur une URL de base de données ou une requête enregistrée d'un projet, en JSON, CSV ou grid.",
  "snapshot": "Crée, liste et restaure des snapshots de projet / base de données.",
  "diff": "Compare deux copies d'une base de données : changements de schéma, puis chaque ligne.",
  "schema": "Affiche les schémas, tables et colonnes d'un projet scanné en texte ou JSON.",
  "reference": "Chaque commande et flag : `datatug -h` et `datatug <command> -h`, ainsi que la référence CLI dans la documentation."
};

export const aiCopy = {
  "title": "IA",
  "description": "DataTug pour les agents IA et les assistants de codage IA — exécution déterministe sous une intention intelligente.",
  "eyebrow": "IA",
  "headline": "Laissez l'IA travailler avec vos données, en toute sécurité.",
  "lede": "L'IA décide de l'intention ; DataTug exécute de manière déterministe. Conçu pour les agents autonomes et les assistants de codage IA, avec des contrats stables sur lesquels le modèle peut compter.",
  "whyTitle": "Pourquoi une surface IA, spécifiquement ?",
  "why": "Les LLM excellent à choisir ce qui doit se produire. Ils ne sont pas fiables pour produire du SQL libre qui s'exécute en toute sécurité sur des données de production. DataTug comble cet écart avec une couche de commandes structurées que le modèle appelle à la place.",
  "waysTitle": "Trois façons de travailler avec DataTug et l'IA",
  "waysAria": "Trois façons de travailler avec DataTug et l'IA",
  "statusesLabel": "Statut des fonctionnalités",
  "ways": [
    {
      "title": "Dans votre navigateur",
      "text": "Explorez des projets, inspectez des données, construisez des requêtes et discutez avec l'IA dans l'application DataTug hébergée. Le chat du navigateur peut utiliser votre propre clé de fournisseur ou l'IA gérée, selon le chemin configuré.",
      "first": "Ouvrir DataTug.app",
      "label": "Commencer avec"
    },
    {
      "title": "Dans votre terminal",
      "text": "Utilisez l'interface TUI interactive, discutez de vos données en langage naturel ou exécutez des commandes répétables dans des scripts et des pipelines. Les chemins de chat du navigateur et du terminal peuvent transférer une session entre les surfaces.",
      "first": "datatug chat",
      "label": "Commencer avec"
    },
    {
      "title": "Intégré à votre agent IA",
      "text": "Les compétences Claude Code prennent en charge la configuration de projet, la découverte, les analyses de schéma et la validation. Le serveur MCP local expose la découverte de projets, les schémas et les requêtes SQL enregistrées. Explorez les résultats SQLite enregistrés sous forme de tables et d'enregistrements, triez et paginez les lignes, et réexécutez des requêtes avec des paramètres dans l'aperçu développeur de l'explorateur MCP Apps. Testé avec l'hôte de référence des contributeurs ; consultez le guide MCP pour la portée prise en charge.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Commencer avec"
    }
  ],
  "openApp": "Ouvrir DataTug.app ↗",
  "terminalGuide": "Lire le guide de l'application terminal →",
  "skillsGuide": "Guide d'intégration Claude Code →",
  "mcpGuide": "Guide de configuration MCP →",
  "seeAi": "Voir les trois façons en action sur DataTug.ai →",
  "installSkills": "Installer le plugin de compétences",
  "integrations": "Intégrations",
  "featuresTitle": "Fonctionnalités IA dans ces chemins",
  "features": "Le chat DataTug est disponible dans le navigateur et le terminal. Le constructeur de requêtes et la découverte de schéma peuvent s'enrichir de jointures suggérées par l'IA, d'explications de tables et de requêtes proposées ; ces capacités sont prévues.",
  "plannedLabel": "Statut des fonctionnalités IA prévues",
  "sessionHandoff": "Transférer une session de chat IA entre le navigateur et le terminal",
  "compareTitle": "vs assistants SQL et outils de chat IA pour bases de données",
  "comparisons": [
    "Pas d'exécution de SQL libre. Des commandes structurées avec des paramètres typés.",
    "Déterministe : même appel, même résultat. Pas de température de modèle dans le chemin d'exécution.",
    "Sûr par construction : instantanés, exécutions à blanc et différences inter-bases de données comme primitives.",
    "Observable : sortie analysable par machine, codes de sortie stables, erreurs explicites."
  ],
  "compare": "Comparaison complète →"
};

export const platformHomeCopy = {
  "title": "Plateforme DataTug",
  "description": "Une plateforme ouverte pour explorer et comprendre les données dans un navigateur, depuis un terminal ou avec un agent IA.",
  "brand": "LA PLATEFORME DATATUG",
  "lighthouseAlt": "Un phare brillant au-dessus du port",
  "headline": "Une plateforme.",
  "headlineAccent": "Plus de vos données.",
  "lede": "Explorez, connectez et automatisez vos données avec des outils ouverts qui s'adaptent à votre façon de travailler. Posez une question dans un navigateur, un terminal ou à un agent IA, puis gardez le contexte utile à portée de main.",
  "choose": "Choisissez votre mode d'accès",
  "docs": "Lire la documentation",
  "proof": [
    "Formats ouverts",
    "Flux de travail locaux et hébergés",
    "Conçu pour les humains et l'IA"
  ],
  "heroAlt": "Illustration de remorqueurs travaillant ensemble pour guider des navires dans un port à l'heure bleue",
  "heroCaption": "Le port DataTug · Illustration",
  "jumpLabel": "Explorer la plateforme",
  "jump": [
    "Trois modes d'accès",
    "Formats ouverts",
    "Basé sur DataTug",
    "Écosystème"
  ],
  "waysKicker": "TROIS FAÇONS D'ACCÉDER À VOS DONNÉES",
  "waysTitle": "Une plateforme. Choisissez votre espace de travail.",
  "waysLede": "Le chat IA fait partie de l'espace de travail navigateur et de l'application terminal. Les compétences d'agent, MCP et les vues intégrées au chat sont des capacités du parcours agent IA, avec leur statut affiché pour chacune.",
  "showcase": {
    "kicker": "EXPLOREZ L'ESPACE DE TRAVAIL NAVIGATEUR",
    "title": "Un tableau de bord que vous pouvez finaliser vous-même.",
    "body": "Commencez avec un tableau de bord Northwind complet, ou suivez un parcours guidé qui ajoute ses cartes une par une. Les deux parcours mènent au même tableau enregistré ; les modifications du tutoriel restent dans votre session navigateur.",
    "link": "Explorer la vitrine du tableau de bord",
    "pending": "En préparation"
  },
  "preview": {
    "browserCaption": "Aperçu de l'interface navigateur",
    "terminalCaption": "Aperçu de l'interface terminal",
    "agentCaption": "Aperçu de l'interface agent",
    "browser": "Aperçu de l'espace de travail navigateur",
    "terminal": "Aperçu de l'espace de travail terminal",
    "agent": "Aperçu de l'outil agent IA",
    "workspace": "Espace de travail",
    "source": "Chinook · SQLite",
    "tables": "Tables",
    "customer": "Client",
    "invoice": "Facture",
    "queryName": "Dépenses totales par pays",
    "question": "Quels pays ont les dépenses totales les plus élevées ?",
    "run": "Exécuter",
    "results": "Résultats",
    "country": "Pays",
    "invoices": "Factures",
    "totalSpend": "Total",
    "aiChat": "Chat IA",
    "assistant": "DataTug",
    "answer": "Voici les pays avec les dépenses totales les plus élevées.",
    "command": "datatug",
    "agentTitle": "Agent de codage",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Résultat illustratif",
    "toolSummary": "Chinook · Totaux des factures · 3 pays",
    "askFollowUp": "Poser une question de suivi…",
    "countries": [
      "USA",
      "Canada",
      "France"
    ],
    "invoicesList": [
      "91",
      "56",
      "35"
    ],
    "totals": [
      "$523.06",
      "$303.96",
      "$195.10"
    ]
  },
  "interfaces": [
    {
      "title": "Dans votre navigateur",
      "eyebrow": "DataTug.app",
      "alt": "Illustration de l'exploration d'un schéma de données connecté",
      "body": "Explorez des projets, inspectez des schémas, utilisez le constructeur de requêtes visuel pour joindre des relations par glisser-déposer, affichez des graphiques interactifs, collaborez avec une équipe et discutez avec l'IA. Choisissez l'application hébergée ou explorez les options auto-hébergées.",
      "links": [
        "Ouvrir DataTug.app ↗",
        "Façons d'utiliser DataTug"
      ]
    },
    {
      "title": "Dans votre terminal",
      "eyebrow": "Interface terminal et CLI",
      "alt": "Illustration d'une requête et d'un flux de travail terminal",
      "body": "Utilisez le binaire Go autonome pour une interface TUI pilotée au clavier, le chat IA, les requêtes TugQL, l'exploration et la validation de schémas, ou des commandes scriptables et dbcopy dans des flux de travail reproductibles.",
      "links": [
        "Guide de l'application terminal →",
        "Référence CLI →"
      ]
    },
    {
      "title": "Intégré à votre agent IA",
      "eyebrow": "Compétences, MCP et explorateur de résultats",
      "alt": "Illustration des intégrations d'agent IA",
      "body": "Utilisez les compétences Claude Code pour la configuration, la découverte, l'analyse de schémas et la validation. Connectez le serveur MCP local pour les projets, les schémas et les requêtes SQL enregistrées. L'aperçu développeur de l'explorateur MCP Apps ajoute des vues tableau et enregistrement, le tri, la pagination et la réexécution de paramètres pour les requêtes SQLite enregistrées. Testé avec l'hôte de référence des contributeurs ; consultez le guide de configuration pour la portée prise en charge.",
      "links": [
        "Explorer les compétences sur DataTug.ai ↗",
        "Guide d'intégration Claude Code →",
        "Guide de configuration MCP →",
        "Référence de l'API agent →"
      ]
    }
  ],
  "statusesLabel": "État des fonctionnalités",
  "foundationKicker": "UNE BASE PARTAGÉE",
  "foundationTitle": "De la source au contexte partagé.",
  "foundationLede": "DataTug intègre le travail sur les données dans un projet auquel les personnes et les outils peuvent revenir. Chaque couche se connecte à la suivante ; la prise en charge exacte des sources et des fonctionnalités dépend du parcours produit actuel.",
  "foundationLink": "Voir comment la plateforme s'articule",
  "layers": [
    {
      "title": "Vos sources de données",
      "text": "Bases de données, API, fichiers et services cloud. L'ensemble pris en charge dépend du pilote et du flux de travail."
    },
    {
      "title": "Contexte de projet réutilisable",
      "text": "Les projets, schémas, requêtes TugQL et la signification métier offrent aux personnes et aux outils un espace de travail partagé."
    },
    {
      "title": "Trois façons de travailler",
      "text": "Utilisez l'espace de travail navigateur, l'interface terminal et la CLI, ou intégrez DataTug dans un agent IA."
    }
  ],
  "formatsKicker": "FORMATS OUVERTS",
  "formatsTitle": "Gardez votre travail sur les données compréhensible.",
  "formatsIntro": "Vos définitions de données, requêtes et métadonnées sémantiques vous appartiennent. DataTug utilise des formats lisibles par l'homme, versionnés avec Git, que les équipes peuvent inspecter, réviser et réutiliser.",
  "formats": [
    {
      "title": "Projets natifs Git",
      "code": ".datatug/",
      "body": "Les définitions de projet, environnements et requêtes enregistrées peuvent être conservés en JSON ou YAML lisible dans votre dépôt Git. Créez des branches, révisez les modifications dans des pull requests et inspectez leur historique avec des outils familiers.",
      "link": "En savoir plus sur les projets natifs Git"
    },
    {
      "title": "Langage de requête TugQL",
      "code": "Tug Query Language · anciennement DTQL",
      "body": "Un langage de définition de requêtes portable pour travailler sur des sources SQL, NoSQL et de fichiers. Il prend en charge les paramètres, les politiques d'accès et la composition de requêtes ; la prise en charge des sources et les chemins d'exécution varient selon la version.",
      "link": "En savoir plus sur le langage de requête TugQL"
    },
    {
      "title": "Registre MeaningGraph",
      "code": "Structure, signification, ou les deux",
      "body": "MeaningGraph est un registre ouvert pour les modèles de données et les définitions sémantiques. Publiez un DataModel, une signification, ou les deux. ModelSpec reste le format de modèle logique pris en charge ; les liens sémantiques sont facultatifs. L'intégration à DataTug est prévue.",
      "link": "Explorer le registre MeaningGraph"
    }
  ],
  "incident": {
    "kicker": "UN PRODUIT DE LA PLATEFORME DATATUG",
    "title": "Les incidents révèlent la vérité. Incidentius la préserve.",
    "body": "Incidentius est un produit à venir de la plateforme DataTug, imaginé comme un lieu pour préserver un incident, ses preuves et sa résolution afin que les enseignements opérationnels durement acquis puissent éclairer la suite. Il s'appuiera sur la base d'investigation de DataTug.app pour aider les ingénieurs à préserver le contexte au fil des incidents.",
    "alt": "Illustration d'un journal de bord ouvert pour consigner ce qu'un incident enseigne",
    "caption": "Apprentissage des incidents · illustration",
    "statusTitle": "Où en est Incidentius",
    "status": [
      "Page d'accueil Incidentius",
      "Espace de travail Incident",
      "Intégration au moteur DataTug"
    ],
    "state": [
      "En ligne",
      "En développement",
      "Prévu"
    ],
    "explore": "Explorer Incidentius",
    "docs": "Explorer la documentation DataTug"
  },
  "ecosystemKicker": "L'ÉCOSYSTÈME DATATUG",
  "ecosystemTitle": "Projets connectés, rôles distincts.",
  "ecosystemIntro": "Ces projets forment un écosystème plus large autour de DataTug. Chacun a sa propre portée, sa version et son niveau d'intégration.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "Écosystème DataTug",
      "role": "Une base de données versionnée qui stocke des données structurées dans des fichiers texte sous Git, conçue pour prendre en charge les projets DataTug basés sur Git et les flux de travail pull-request ou CI.",
      "link": "Visiter inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "Écosystème DataTug",
      "role": "Une couche d'abstraction de base de données pour Go. DataTug utilise DALgo pour travailler avec des bases de données hétérogènes via une interface partagée ; le comportement d'accès dépend de la source et de la politique configurées.",
      "link": "Visiter DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "Écosystème DataTug",
      "role": "Une méthodologie de spécification et de linting utilisée dans l'écosystème d'ingénierie au sens large pour rendre les exigences et l'implémentation traçables.",
      "link": "Visiter SpecScore"
    }
  ],
  "ecosystemAlt": "Illustration de chemins de données connectés à travers un port",
  "ecosystemCaption": "Chemins de données connectés · Illustration",
  "dependencies": "Voir la liste des dépendances open source",
  "wider": "Également dans l'écosystème au sens large : MeaningGraph (y compris le format ModelSpec), OpenVaultDB, UIBubbles et Incidentius.",
  "ctaKicker": "COMMENCEZ OÙ VOUS ÊTES",
  "ctaTitle": "Apportez une question de données.",
  "ctaLede": "Installez la CLI, explorez la documentation ou ouvrez l'espace de travail navigateur. Choisissez un parcours et consultez l'état actuel des fonctionnalités au fur et à mesure.",
  "openApp": "Ouvrir DataTug.app",
  "exploreDocs": "Explorer la documentation",
  "cliOptions": "Options d'installation de la CLI",
  "quickInstall": "INSTALLATION RAPIDE · macOS et Linux",
  "copy": "Copier",
  "copyLabel": "Copier la commande d'installation de la CLI pour macOS et Linux",
  "windows": "Windows PowerShell :",
  "copied": "Copié",
  "copyFeedback": "Commande d'installation copiée.",
  "copyFailed": "Échec de la copie",
  "clipboardFailed": "L'accès au presse-papiers a été bloqué. Sélectionnez et copiez la commande ci-dessus."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Commandes puissantes",
  "title": "Cinq commandes à connaître",
  "lede": "Elles sont déjà dans le binaire. Chacune ci-dessous a été exécutée sur des données d'exemple publiques, et la sortie affichée est ce que la commande a imprimé.",
  "more": "Lire la page",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Compare deux copies d'une base de données : d'abord les changements de schéma, puis chaque ligne, table par table. Affiche les comptes et les champs exacts qui diffèrent, ou la même chose en JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Copie des tables entre bases de données, ou exporte une base de données vers des fichiers plats que vous pouvez committer dans Git. Aujourd'hui, ils sauvegardent, restaurent et déplacent des tables sans colonnes de date, et la page liste ce qu'il faut savoir d'autre au préalable."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Exécute une requête sur une URL de base de données et récupère les lignes en JSON, JSONL, CSV ou YAML sur stdout. Les politiques d'accès s'appliquent sauf si vous les désactivez."
    },
    "scanShow": {
      "title": "datatug scan and show",
      "text": "Scanne une base de données dans un projet DataTug, puis affiche ses schémas, tables et colonnes sous forme de texte stable ou de JSON qu'un agent peut lire."
    },
    "skills": {
      "title": "Compétences d'agent",
      "text": "Le plugin DataTug fournit à un agent de codage IA des compétences pour la CLI. Six fonctionnent aujourd'hui (install, init, projects, scan, validate, serve) ; datasets, queries et le constructeur de requêtes sont dans le plugin mais pas encore utilisables. Compare, copy, export, query run et show n'ont pas de compétence.",
      "link": "Voir les compétences"
    }
  },
  "queryRunLabel": "Exemple : les lignes d'une table en JSON (le champ $key est un identifiant d'enregistrement interne que la commande imprime sur chaque ligne)",
  "checked": "Vérifié avec datatug {version} le {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Comparez deux bases de données au niveau du schéma et de chaque ligne avec datatug compare : comptages, champs exacts qui diffèrent, et JSON pour les agents. Sortie réelle sur des données d'exemple.",
  "eyebrow": "Apps / CLI / compare",
  "headline": "Découvrez exactement ce qui diffère entre deux bases de données.",
  "lede": "datatug compare lit le schéma et chaque ligne de deux copies d'une base de données et vous indique ce qui a été ajouté, supprimé ou modifié. Les humains lisent le texte. Les agents et les scripts lisent le JSON.",
  "problemTitle": "Le problème qu'il résout",
  "problem": [
    "Vous avez restauré une sauvegarde, exécuté une migration ou copié des données entre environnements, et vous avez besoin de la preuve que la copie correspond, pas d'un simple comptage de lignes.",
    "Une base de données de test ou de staging a dérivé par rapport à la référence, et vous devez savoir quelles tables et quels champs, pas seulement que quelque chose est différent.",
    "Vous voulez qu'un agent réponde à « qu'est-ce qui a changé ? » à partir de faits. La comparaison lit chaque ligne de chaque table et signale d'abord les changements de schéma, afin que la réponse ne dépende pas d'un échantillon."
  ],
  "exampleTitle": "Une exécution réelle",
  "exampleIntro": "Deux copies SQLite de la base d'exemple publique Northwind. La copie de droite contient quatre différences injectées : deux prix modifiés, une catégorie ajoutée, un expéditeur supprimé et une colonne ajoutée à Regions.",
  "steps": {
    "setup": {
      "label": "1. Créez deux copies et injectez les différences",
      "text": "Nécessite git, curl, sqlite3 et la CLI datatug. Le projet de démonstration fournit l'environnement et le nom de base de données dont la commande a besoin."
    },
    "run": {
      "label": "2. Comparez-les",
      "text": "L'environnement est dev des deux côtés ; --left-source et --right-source lient chaque côté à une URL de base de données contenue dans une variable d'environnement, afin qu'aucune chaîne de connexion n'apparaisse sur la ligne de commande.",
      "outputLabel": "Sortie, complète"
    }
  },
  "agentsTitle": "Pour les agents et les scripts",
  "agentsText": "Ajoutez --json et la même comparaison revient sous forme d'un document JSON : un résumé, les changements de schéma, et une entrée par table avec ses comptages et, avec --details, les enregistrements qui diffèrent.",
  "agentSteps": {
    "json": {
      "label": "Demandez du JSON et lisez ce dont vous avez besoin",
      "outputLabel": "Sortie, complète"
    }
  },
  "agentNotes": [
    "Le code de sortie est 0 que les bases de données diffèrent ou non (vérifié avec cette exécution et avec une paire identique). Pour bloquer un pipeline, lisez summary depuis le JSON et échouez vous-même lorsque added, removed ou changed n'est pas zéro.",
    "--details limite seulement le nombre d'enregistrements d'exemple imprimés ou renvoyés (--limit, par défaut 100). Chaque ligne est toujours comparée.",
    "Il n'existe pas encore de skill DataTug pour compare, donc un agent de codage IA exécute la commande dans un shell. Un skill est prévu."
  ],
  "limitsTitle": "Ce que cette page ne prétend pas",
  "limitsIntro": "L'exemple est SQLite contre SQLite, et c'est tout ce que cette page a exécuté.",
  "limits": [
    "La commande lit deux bases de données qu'un projet DataTug déclare pour ses environnements, et vous liez chaque côté avec --left-source et --right-source. Elle ne prend pas deux URL de base de données brutes.",
    "Les dates sont strictes. Northwind stocke des dates telles que 1968-12-08 (Employees.BirthDate), et compare les lit. L'échantillon Chinook stocke 1962-02-18 00:00:00 dans ses colonnes DATETIME, et compare s'arrête avec « unsupported temporal value string » sur Employee.BirthDate (datatug 0.78.0).",
    "Une vérification séparée de SQLite contre des copies PostgreSQL des bases de démonstration (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) ne fait pas partie de cette page et a trouvé, comme limitations actuelles : compare a refusé les copies Chinook, Northwind et AdventureWorks telles que fournies avec « shared columns have incompatible DALgo types » (date ou datetime contre text, DECIMAL_TEXT contre numeric) ; il a signalé « foreign keys differ » sur des tables dont les clés correspondent (d'après cette vérification séparée ; comparer des copies Chinook identiques PostgreSQL contre PostgreSQL n'a montré aucune différence de clé étrangère) ; il est sorti avec 0 sur des différences ; et, contre les copies PostgreSQL hébergées, il a pris environ 9 à 20 secondes sur les petites bases de données et environ 65 à 96 secondes sur AdventureWorks.",
    "L'aide liste aussi les sources BigQuery, les mappages de tables et de clés pour les tables renommées, et les tables sans clé. Rien de tout cela n'a été exécuté pour cette page, donc rien n'est promis ici.",
    "Ces durées concernent des copies PostgreSQL hébergées, donc elles sont principalement du temps réseau, pas la vitesse de compare (un refus prend environ 0,1 s localement). Rien n'est affirmé sur la vitesse ou l'échelle.",
    "Une colonne qui n'existe que d'un côté est signalée une fois comme changement de schéma, puis aussi comme valeur modifiée sur chaque ligne, comme le montrent les lignes Regions ci-dessus (null à null)."
  ],
  "startTitle": "Essayez",
  "startText": "Installez la CLI, puis exécutez les commandes ci-dessus. Pour chaque option, exécutez datatug compare -h ; la référence CLI contient la même liste.",
  "docsLabel": "Référence CLI : datatug compare",
  "back": "Retour à la page CLI",
  "skillsNote": "Vous utilisez un agent de codage IA ? La page des skills liste ce que couvre le plugin DataTug.",
  "skillsLink": "Skills",
  "checked": "Exécuté avec datatug {version} le {date}, sur des données d'exemple publiques uniquement.",
  "pathNote": "Les chemins dans la sortie enregistrée sont affichés comme /work, le dossier dans lequel l'exécution a été faite. Rien d'autre n'a été modifié.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Copier et exporter des bases de données",
  "description": "Copiez des tables entre bases de données avec datatug db copy, exportez une base de données vers des fichiers compatibles Git avec datatug db export, et prouvez la copie avec datatug compare. Fonctionne aujourd'hui pour les tables sans colonnes de date. Sortie réelle sur des données d'exemple.",
  "eyebrow": "Apps / CLI / copie de base de données et export de base de données",
  "headline": "Sauvegardez, restaurez et déplacez des tables sans colonnes de date, puis prouvez la copie.",
  "lede": "datatug db copy copie des tables d'une base de données vers une autre. datatug db export écrit une base de données sous forme de fichiers texte que vous pouvez conserver dans Git. Lancez datatug compare ensuite et la vérification ne dépend pas de la confiance. Aujourd'hui, c'est fiable pour les tables sans colonnes de date ; les limites sont listées sous l'exemple.",
  "problemTitle": "Le problème qu'ils résolvent",
  "problem": [
    "Sauvegarde et restauration : conservez une copie d'une base de données sous forme de fichiers lisibles dans Git, et rechargez-la dans une base de données quand vous en avez besoin.",
    "Migration ou déploiement : déplacez des tables d'un environnement à un autre, toutes ou une partie choisie, sans écrire de script pour chaque table.",
    "Confiance : après toute copie, comparez le résultat avec la source ligne par ligne au lieu de compter les lignes."
  ],
  "exampleTitle": "Un aller-retour réel",
  "exampleIntro": "Partez de la base de données d'exemple publique Northwind, copiez-la dans un second fichier SQLite, exportez-la vers des fichiers inGitDB, restaurez depuis ces fichiers dans un troisième fichier, et comparez chaque résultat avec la source.",
  "steps": {
    "setup": {
      "label": "1. Une copie de travail de l'exemple",
      "text": "Cela supprime les vues et les quatre tables qui ont des colonnes de date ou qui y font référence. Les dates sont la première limite listée ci-dessous."
    },
    "backup": {
      "label": "2. La copier vers une autre base de données",
      "text": "Le fichier SQLite cible doit exister avant l'exécution de db copy ; un fichier vide créé par sqlite3 suffit.",
      "outputLabel": "Sortie"
    },
    "verify": {
      "label": "3. Vérifier la copie avec compare",
      "text": "Chaque ligne correspond. Les trois lignes de schéma sont réelles : la copie ne transporte pas les clés étrangères, et compare le signale exactement.",
      "outputLabel": "Sortie, complète"
    },
    "export": {
      "label": "4. Exporter vers des fichiers que vous pouvez committer",
      "text": "Un fichier records par table, dans un dossier qui n'existe pas encore ; le dossier n'apparaît qu'une fois toutes les tables écrites.",
      "outputLabel": "Sortie (les {n} lignes de log horodatées que l'export affiche en premier sont omises)"
    },
    "restore": {
      "label": "5. Restaurer depuis ces fichiers et comparer à nouveau",
      "text": "Le fichier restauré se compare comme la copie à l'étape 3 : 267 inchangées, rien d'ajouté, de supprimé ou de modifié.",
      "outputLabel": "Sortie, complète"
    },
    "partial": {
      "label": "6. Copier une partie d'une base de données",
      "text": "Choisissez les tables avec --include ou --exclude et les lignes avec --where. La première exécution réussit.",
      "outputLabel": "Sortie"
    },
    "again": {
      "label": "7. Relancer la même copie",
      "text": "La table cible contient déjà ces lignes, donc la commande refuse et se termine avec le code 1, sauf si vous passez --overwrite=recreate ou --overwrite=reload.",
      "outputLabel": "Sortie (statut de sortie 1)"
    }
  },
  "agentsTitle": "Pour les agents et les scripts",
  "agentsText": "Les deux commandes prennent des flags simples et affichent la progression et les erreurs sur stderr ; il n'y a pas de --json dessus aujourd'hui. Pour un verdict exploitable par une machine, terminez avec datatug compare --json et lisez son résumé, comme le montre la page compare.",
  "agentSteps": {},
  "agentNotes": [
    "Les erreurs se terminent avec un code non nul : 1 dans le refus ci-dessus, et 4 dans les cas de dates et de fichier manquant listés sous les limites ci-dessous ; une copie réussie se termine avec le code 0.",
    "--progress affiche une ligne par table sur stderr pendant la copie.",
    "Il n'existe pas encore de skill DataTug pour db copy ou db export."
  ],
  "limitsTitle": "Connaissez d'abord ces limites",
  "limitsIntro": "Vérifié avec datatug 0.78.0. Ce sont de vrais constats issus des exécutions de cette page, pas des suppositions.",
  "limits": [
    "Tables uniquement. Les vues ne sont pas copiées, et les clés étrangères ne sont pas transportées vers la copie (compare les signale comme différences de schéma).",
    "Les dates ne sont pas encore sûres. Copier SQLite vers SQLite a réécrit le texte de date comme 1968-12-08 en \"1968-12-08 00:00:00 +0000 UTC\" et s'est terminé avec le code 0, puis compare a refusé de lire la copie (\"unsupported temporal value string\"). C'est pourquoi l'exemple supprime Employees et Orders.",
    "Le fichier SQLite cible doit déjà exister. S'il n'existe pas, l'erreur indique \"source file does not exist\" et suggère d'exécuter datatug demo, ce qui n'est pas la solution ; créez un fichier vide, comme le fait l'étape 2.",
    "db export vérifie les clés étrangères et s'arrête, sans rien écrire, lorsqu'une table vers laquelle elles pointent est manquante.",
    "L'exemple déplace des données SQLite et inGitDB. L'aide liste des cibles PostgreSQL et BigQuery ; aucune n'a été exécutée pour cette page, donc aucune n'est promise.",
    "Aucun chiffre de vitesse ou de taille n'est donné ; aucun n'a été mesuré pour publication."
  ],
  "startTitle": "Essayez-le",
  "startText": "Installez la CLI, puis exécutez les commandes ci-dessus dans un dossier vide. Pour chaque flag, lancez datatug db copy -h et datatug db export -h.",
  "docsLabel": "Référence CLI : datatug db",
  "back": "Retour à la page CLI",
  "skillsNote": "Vous utilisez un agent de codage IA ? La page skills liste ce que couvre le plugin DataTug.",
  "skillsLink": "Skills",
  "checked": "Exécuté avec datatug {version} le {date}, sur des données d'exemple publiques uniquement.",
  "pathNote": "Les chemins dans la sortie enregistrée sont affichés comme /work, le dossier dans lequel l'exécution a été faite. La seule autre modification est celle indiquée à l'étape 4.",
  "helpHint": "datatug db copy -h"
};
