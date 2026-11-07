import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const ptbr: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "Pular para o conteúdo",
    "primaryNav": "Navegação principal",
    "menuOpen": "Abrir menu",
    "menuClose": "Fechar menu",
    "themeToDark": "Mudar para tema escuro",
    "themeToLight": "Mudar para tema claro",
    "language": "Alterar idioma",
    "doors": {
      "io": "Plataforma",
      "ai": "IA",
      "app": "App",
      "docs": "Docs",
      "pricing": "Preços"
    },
    "skills": "Skills",
    "perimeter": "Perimeter",
    "getStarted": "Começar"
  },
  "github": {
    "star": "Dar estrela no GitHub",
    "stars": "estrelas",
    "dismiss": "Dispensar"
  },
  "footer": {
    "tagline": "Dados complexos. Interface tranquila.",
    "product": "DataTug",
    "ecosystem": "Ecossistema",
    "resources": "Recursos",
    "legal": "Legal",
    "install": "Instalar CLI",
    "docs": "Documentação",
    "skills": "Plugin de skills",
    "github": "GitHub",
    "privacy": "Privacidade",
    "terms": "Termos",
    "note": "Construído com cuidado.",
    "languages": "Idiomas"
  },
  "analytics": {
    "label": "Opções de analítica",
    "text": "Gostaríamos de usar o Google Analytics para contar visitas e ver quais páginas ajudam. Ele define cookies apenas se você aceitar.",
    "accept": "Aceitar analítica",
    "reject": "Rejeitar",
    "privacy": "Aviso de privacidade",
    "choices": "Opções de analítica"
  },
  "status": {
    "available": "Disponível",
    "preview": "Prévia",
    "in-development": "Em desenvolvimento",
    "planned": "Planejado",
    "exploring": "Explorando",
    "concept": "Conceito"
  },
  "statusTitle": "Status",
  "platform": {
    "id": "platform",
    "title": "Uma plataforma,",
    "accent": "três formas de entrada.",
    "lede": "Explore e converse no navegador, trabalhe no terminal ou conecte um agente de IA. O status de cada recurso é mostrado aqui.",
    "label": "As partes do DataTug",
    "statusLabel": "Status",
    "mcpGuide": "Configurar MCP e o explorer →",
    "whole": {
      "label": "Toda a plataforma:",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "Explore, consulte e converse sobre seus dados no navegador.",
        "chips": [
          "App web",
          "Chat com IA",
          "IA gerenciada"
        ]
      },
      "terminal": {
        "name": "UI de terminal e CLI",
        "line": "Explore projetos, execute TugQL, use chat com IA ou automatize tarefas.",
        "chips": [
          "App de terminal",
          "Chat com IA",
          "IA gerenciada"
        ]
      },
      "agent": {
        "name": "Integrado ao seu agente de IA",
        "line": "Use skills no Claude Code, conecte ferramentas MCP ou explore resultados SQLite salvos no MCP Apps explorer.",
        "chips": [
          "Plugin de skills",
          "Servidor MCP",
          "MCP Apps explorer"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "Conhecido pelo esquema",
      "blurb": "Declarado diretamente pelo banco de dados: tipos, chaves, restrições."
    },
    "declared": {
      "name": "Declarado",
      "blurb": "Registrado por um desenvolvedor ou descrição de API."
    },
    "confirmed": {
      "name": "Confirmado por humano",
      "blurb": "Revisado e confirmado por alguém da equipe."
    },
    "verified": {
      "name": "Verificado",
      "blurb": "Validado deterministicamente contra dados reais."
    },
    "observed": {
      "name": "Observado",
      "blurb": "Visto repetidamente em consultas e navegação."
    },
    "inferred": {
      "name": "Inferido dos dados",
      "blurb": "Padrões nos valores indicam essa relação."
    },
    "ai": {
      "name": "Sugerido por IA",
      "blurb": "Proposto por um modelo. Necessita de validação."
    },
    "hypothesis": {
      "name": "Hipótese",
      "blurb": "Uma suposição que vale a pena testar, nunca reutilizada sem aviso."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "Autoritativo",
      "blurb": "Reutilizado sem questionar."
    },
    "corroborated": {
      "name": "Corroborado",
      "blurb": "Reutilizado, com evidências à vista."
    },
    "suggested": {
      "name": "Sugerido",
      "blurb": "Exibido, nunca aceito tacitamente."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "Investigar e aprender",
      "blurb": "O espaço de trabalho onde você e a IA interagem com dados conectados."
    },
    "meaninggraph": {
      "job": "Compreender",
      "blurb": "O que campos, valores e relacionamentos significam, com as evidências de cada um."
    },
    "ovdb": {
      "job": "Acessar e compartilhar",
      "blurb": "Uma forma unificada de alcançar e publicar dados de fontes diversas."
    },
    "ingitdb": {
      "job": "Persistir e versionar dados",
      "blurb": "Dados de referência e snapshots como arquivos legíveis no Git."
    },
    "uibubbles": {
      "job": "Interagir e estender",
      "blurb": "Grades, gráficos e inspetores exibidos diretamente em uma resposta."
    },
    "incidentius": {
      "job": "Reter lições de incidentes",
      "blurb": "Contexto e resolução de incidentes para que o aprendizado dure mais que o evento."
    }
  },
  "ask": {
    "label": "Pergunte sobre a loja de música Chinook",
    "placeholder": "Faça uma pergunta sobre estes dados",
    "suggestions": "Ou comece por uma destas perguntas",
    "empty": "Digite uma pergunta primeiro.",
    "live": {
      "cta": "Perguntar ao DataTug",
      "note": "Abre a demonstração ao vivo no DataTug.app com a sua pergunta. Sem necessidade de conta.",
      "bar": "Demo ao vivo, sem conta"
    },
    "preview": {
      "cta": "Veja como o DataTug responde",
      "note": "A demo ao vivo no DataTug.app está em desenvolvimento. Por enquanto, abre um protótipo da investigação.",
      "bar": "Demo em desenvolvimento"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "Vendas per capita",
        "q": "Quais países compram mais música em relação à sua população?",
        "shows": "Une vendas da Chinook com população do Banco Mundial através de uma tabela de nomes de países."
      },
      "jazz-artists": {
        "label": "Ouvintes de jazz",
        "q": "Quais artistas são mais populares entre os clientes que compram jazz?",
        "shows": "Seleciona as tabelas e caminhos de junção adequados, perguntando quando houver incerteza."
      },
      "customer-artist-path": {
        "label": "Como tudo se conecta",
        "q": "Como cliente e artista se conectam nestes dados?",
        "shows": "Explica o caminho Customer, Invoice, InvoiceLine, Track, Album, Artist e o significado de cada conexão."
      }
    },
    "answer": {
      "label": "Prévia da resposta",
      "title": "Vendas por milhão de habitantes",
      "unit": "USD por milhão de pessoas",
      "realBadge": "Execução real da demo",
      "preparedBadge": "Ilustração preparada",
      "insight": "Os EUA compram mais no total, mas ocupam o {rank}º lugar por habitante.",
      "jazzTitle": "Artistas populares entre compradores de jazz",
      "jazzUnit": "clientes",
      "pathTitle": "De um cliente a um artista",
      "pathLinks": [
        "faz",
        "contém",
        "refere-se a",
        "pertence a",
        "é de"
      ]
    }
  },
  "countries": {
    "IRL": "Irlanda",
    "CZE": "Tchéquia",
    "FIN": "Finlândia",
    "CAN": "Canadá",
    "PRT": "Portugal",
    "NOR": "Noruega",
    "DNK": "Dinamarca",
    "HUN": "Hungria",
    "AUT": "Áustria",
    "SWE": "Suécia",
    "BEL": "Bélgica",
    "FRA": "França",
    "CHL": "Chile",
    "NLD": "Países Baixos",
    "DEU": "Alemanha",
    "GBR": "Reino Unido",
    "USA": "EUA",
    "AUS": "Austrália",
    "POL": "Polônia",
    "BRA": "Brasil",
    "ARG": "Argentina",
    "ESP": "Espanha",
    "ITA": "Itália",
    "IND": "Índia"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Evoluindo rápido",
    "title": "Quem pode acessar seus dados",
    "accent": "e por quê?",
    "lede": {
      "app": "O acesso aos seus dados está espalhado entre permissões de banco de dados, grupos e papéis, e ninguém vê o quadro completo. O Perimeter reúne tudo em um só lugar, ao lado dos dados que você explora no DataTug.",
      "ai": "Antes que mais pessoas e agentes de IA consultem seus dados, você precisa saber quem pode acessá-los. O Perimeter mostra o quadro completo, para que o acesso seja decidido e auditado, não adivinhado.",
      "io": "O Perimeter é uma visão única do acesso a todos os seus bancos de dados: montada a partir de permissões diretas, grupos e papéis nativos do banco, com o registro de cada acesso temporário e de cada ação."
    },
    "pointsLabel": "Para que serve o Perimeter",
    "points": [
      "Veja quem pode acessar quais dados e por quê: permissões diretas, grupos e papéis nativos do banco de dados.",
      "Conceda acesso temporário, com aprovação.",
      "Audite quem fez o quê, e quando."
    ],
    "film": {
      "title": "Assista ao vídeo do Perimeter",
      "play": "Reproduzir o vídeo do DataTug Perimeter",
      "player": "Vídeo do DataTug Perimeter",
      "close": "Fechar vídeo"
    },
    "shortFilm": {
      "title": "Assistir à versão curta",
      "play": "Reproduzir o vídeo curto do DataTug Perimeter",
      "player": "DataTug Perimeter, o vídeo curto"
    },
    "agentsFilm": {
      "title": "Assista ao vídeo sobre agentes de IA",
      "play": "Reproduzir o vídeo do DataTug sobre agentes de IA e o seu banco de dados",
      "player": "Vídeo do DataTug sobre agentes de IA"
    },
    "status": "O Perimeter está evoluindo rápido. Os recursos completos chegam em breve.",
    "inEnglish": "O vídeo está em inglês.",
    "englishOnly": "(em inglês)",
    "videos": "Todos os vídeos do DataTug"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "Reconciliação multi-tenant",
    "title": "Uma aplicação, muitos bancos de dados.",
    "accent": "Eles ainda batem?",
    "lede": "Muitas empresas rodam uma aplicação como muitos bancos de dados: um por fábrica, região ou tenant, cada um com cópias de produção e de teste. O DataTug reconhece que eles compartilham o mesmo modelo de dados e reconcilia um conjunto de dados em todos de uma só vez, separando as diferenças esperadas das inesperadas.",
    "caption": "Cinco fábricas, bancos de dados de produção",
    "datasetHeader": "Dados",
    "instance": "Fábrica {name}",
    "rows": [
      {
        "name": "Países",
        "rule": "Devem bater"
      },
      {
        "name": "Moedas",
        "rule": "Devem bater"
      },
      {
        "name": "Preços locais",
        "rule": "Podem variar"
      }
    ],
    "cells": {
      "same": "Igual",
      "unexpected": "Diferença inesperada",
      "expected": "Diferença esperada",
      "inconclusive": "Inconclusivo"
    },
    "finding": "A fábrica C destoa: a lista de países dela dá à França a moeda FRF, enquanto A, B e D dizem EUR. A fábrica E não pôde ser lida, então é inconclusiva, nunca “igual”.",
    "pointsLabel": "O que a reconciliação faz",
    "points": [
      "Regras dizem o que deve bater: dados de referência, como países e moedas, em todos os lugares, enquanto um preço local pode variar de propósito. A IA pode sugerir uma regra; ela só vale depois que você a confirma.",
      "Veja qual instância destoa e desça até o registro e o campo. Compare com uma instância que você define como referência ou veja como as instâncias se dividem, sem presumir que a maioria está certa.",
      "Cada banco de dados é lido por meio do DataTug Perimeter, com o seu próprio acesso. Um banco que você não consegue ler é reportado como inconclusivo, nunca “igual”.",
      "Somente leitura: o DataTug encontra e explica as diferenças e nunca altera seus dados. Salve a regra como um Check que roda em uma agenda."
    ],
    "cliLabel": "Em breve na CLI"
  }
};
