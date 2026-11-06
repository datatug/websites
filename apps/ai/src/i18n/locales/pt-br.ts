import type { Dict } from './en.ts';

const ptBr: Dict = {
  "meta": {
    "title": "DataTug.ai: dê aos agentes de IA acesso aos dados. Não poder ilimitado.",
    "description": {
      "live": "Dê aos agentes de IA acesso aos seus dados sem poder ilimitado: o DataTug Perimeter está sendo criado para acesso com escopo definido, campos sensíveis mascarados e mudanças aprovadas. Respostas entre fontes, com suas evidências, funcionam hoje.",
      "preview": "Dê aos agentes de IA acesso aos seus dados sem poder ilimitado: o DataTug Perimeter está sendo criado para acesso com escopo definido, campos sensíveis mascarados e mudanças aprovadas. Respostas entre fontes funcionam hoje na CLI."
    },
    "siteDescription": {
      "live": "DataTug.ai: investigue dados conectados com IA, com as evidências por trás da resposta.",
      "preview": "DataTug.ai: investigue dados conectados com IA. Respostas entre fontes funcionam hoje na CLI."
    },
    "notFoundTitle": "Página não encontrada | DataTug.ai",
    "notFoundHeading": "Esta página não está aqui.",
    "notFoundText": "O link pode estar desatualizado, ou a página pode ter sido movida. Tudo começa na página inicial.",
    "notFoundCta": "Voltar para DataTug.ai"
  },
  "og": {
    "lines": [
      "Dê aos agentes de IA acesso aos dados.",
      "Não poder ilimitado."
    ],
    "sub": "O DataTug Perimeter está sendo construído para acesso restrito, campos sensíveis mascarados e alterações que você aprova.",
    "alt": "DataTug.ai: um rebocador guiando um navio porta-contêineres, com a manchete \"Dê aos agentes de IA acesso aos dados. Não poder ilimitado.\""
  },
  "hero": {
    "title": "Dê aos agentes de IA acesso aos dados.",
    "accent": "Não poder ilimitado.",
    "sub": "O DataTug Perimeter é o modo como seus agentes terão acesso com escopo definido aos seus bancos de dados, verão campos sensíveis apenas mascarados e alterarão dados somente depois da sua aprovação. Comece hoje com as habilidades do DataTug e as políticas de acesso na CLI.",
    "perimeterCta": "Defina o perímetro dos seus agentes",
    "askLabel": "Pergunte aos seus dados em palavras simples",
    "lede": {
      "live": "DataTug é um workspace onde você e a IA investigam dados conectados: no app web, no terminal, ou dentro do seu próprio agente de codificação com as {skills}. Respostas entre fontes, com suas evidências, funcionam hoje. Significado e memória compartilhados são o que estamos construindo a seguir.",
      "preview": "DataTug é um workspace onde você e a IA investigam dados conectados: no app web, no terminal, ou dentro do seu próprio agente de codificação com as {skills}. Respostas entre fontes funcionam hoje na CLI. A trilha de evidências, o significado compartilhado e a memória são o que estamos construindo a seguir."
    },
    "skillsLink": "Habilidades de IA do DataTug",
    "proof": {
      "freeCli": "CLI gratuita",
      "freeCliScope": "uso pessoal e comercial",
      "version": "CLI {v}"
    },
    "noteAsk": "Pergunte em palavras simples",
    "artAlt": "Um rebocador guiando DATA, um navio porta-contêineres de data center não tripulado com laterais de rack de servidores visíveis entre seus contêineres.",
    "statsLabel": "A execução real da demonstração em números",
    "stats": {
      "countries": "{n, plural, one {país} many {países} other {países}}",
      "sources": "{n, plural, one {fonte unida} many {fontes unidas} other {fontes unidas}}",
      "tokens": "{n, plural, one {token de IA} many {tokens de IA} other {tokens de IA}}",
      "time": "tempo de execução"
    },
    "timeValue": "{s} s",
    "statsCaption": "Da execução real da demonstração: uma consulta salva, nenhum modelo.",
    "flowLabel": "Um valor, seguido por três fontes, até a resposta",
    "answerStop": {
      "kind": "Resposta",
      "value": "{value} por milhão"
    },
    "views": {
      "label": "Uma resposta, três visões dela",
      "note": "uma resposta, três visões",
      "hint": "Deslize para as outras visões",
      "show": "Mostrar: {name}",
      "chart": {
        "name": "Gráfico",
        "next": "Faça uma pergunta de acompanhamento"
      },
      "grid": {
        "name": "Grade de resultados",
        "title": "Resultado: vendas por milhão de pessoas",
        "next": "Ordene e filtre"
      },
      "trace": {
        "name": "Investigação",
        "title": "Investigação",
        "next": "Inspecione qualquer etapa"
      },
      "steps": {
        "understand": "Descobre o que a pergunta precisa",
        "country": "BillingCountry significa um país",
        "sources": "Encontra dados de população em outro lugar",
        "mapping": "{total, plural, =1 {{n} de {total} nome de país mapeado} one {{n} de {total} nome de país mapeado} many {{n} de {total} nomes de países mapeados} other {{n} de {total} nomes de países mapeados}}",
        "join": "Três fontes unidas, métrica calculada"
      },
      "real": "Execução real"
    }
  },
  "trace": {
    "id": "trace",
    "title": "Como o DataTug monta uma resposta.",
    "accent": "Abra qualquer etapa.",
    "lede": {
      "live": "Não é uma cadeia de pensamento: é um registro de ações, decisões e evidências. Primeiro, exatamente o que a execução real fez. Depois, a investigação como o DataTug a mostra, com as etapas que ainda dependem de recursos futuros marcadas.",
      "preview": "Não é uma cadeia de pensamento: é um registro de ações, decisões e evidências. Primeiro, exatamente o que a execução real fez. Depois, a investigação que o DataTug está sendo construído para mostrar."
    },
    "asked": "Sua pergunta foi: \"{q}\". Este protótipo mostra a investigação para a pergunta preparada abaixo. Ele não executa a sua pergunta.",
    "real": {
      "title": "O que a execução real fez",
      "badge": "Execução de demonstração real",
      "intro": "A CLI do DataTug executou uma consulta TugQL salva. Ela junta três fontes e não chama nenhum modelo.",
      "facts": {
        "invoices": "{n, plural, one {fatura do Chinook lida} many {faturas do Chinook lidas} other {faturas do Chinook lidas}}",
        "aliases": "{n, plural, one {nome de país na tabela de aliases} many {nomes de países na tabela de aliases} other {nomes de países na tabela de aliases}}",
        "exact": "{n, plural, one {igual ao nome ISO} many {iguais ao nome ISO} other {iguais ao nome ISO}}",
        "manual": "{n, plural, one {correspondido manualmente} many {correspondidos manualmente} other {correspondidos manualmente}}",
        "population": "{n, plural, one {registro de população do Banco Mundial no snapshot} many {registros de população do Banco Mundial no snapshot} other {registros de população do Banco Mundial no snapshot}}",
        "rows": "{n, plural, one {linha de resultado, uma por país} many {linhas de resultado, uma por país} other {linhas de resultado, uma por país}}",
        "tokens": "{n, plural, one {token de IA} many {tokens de IA} other {tokens de IA}}"
      },
      "commandLabel": "Comando",
      "logLabel": "O que ele imprimiu",
      "reproduce": "Reproduza: {repo}, commit {commit}, CLI do DataTug {version}."
    },
    "target": {
      "title": {
        "live": "O que a investigação mostra",
        "preview": "O que o produto vai mostrar"
      },
      "badge": {
        "live": "Etapas reais e planejadas",
        "preview": "Protótipo"
      },
      "intro": {
        "live": "A mesma pergunta como uma investigação no DataTug.app. Cada etapa é marcada: ou ela aconteceu na execução real, ou depende de um recurso ainda futuro, exibido com seu status.",
        "preview": "A mesma pergunta como uma investigação no DataTug.app. Cada etapa é marcada: ou ela aconteceu na execução real, ou é um comportamento que estamos construindo, com seu status."
      },
      "frameTitle": "Investigação: vendas de música em relação à população",
      "question": "Quais países compram mais música em relação à sua população?",
      "summary": "Etapas: {n}. Na execução real: {real}. Comportamento alvo: {target}.",
      "realTag": "Na execução real",
      "targetTag": "Comportamento alvo",
      "expandAll": "Expandir tudo",
      "collapseAll": "Recolher tudo",
      "openMeaning": "Inspecionar este valor",
      "openResult": "Ver o resultado",
      "noModel": "Sem modelo",
      "stateAttention": "Precisa ser reconciliado",
      "legendLabel": "De onde vem o conhecimento",
      "note": {
        "live": "As etapas marcadas como \"Na execução real\" aconteceram. As etapas marcadas como \"Comportamento alvo\" dependem de recursos que ainda estão por vir, e cada uma traz seu status.",
        "preview": "A visualização de trace é um protótipo de como o DataTug.app apresentará uma investigação. Ela ainda não está no produto."
      }
    },
    "facts": {
      "table": "Tabela",
      "measure": "Medida",
      "dimension": "Agrupado por",
      "field": "Campo",
      "meaning": "Significado",
      "values": "Valores distintos",
      "source": "Fonte",
      "dataset": "Conjunto de dados",
      "chinook": "O Chinook diz",
      "isoKey": "Chave de país ISO",
      "isoName": "Nome ISO",
      "mapping": "Dados de referência",
      "resolved": "Resolvido",
      "exact": "Igual ao nome ISO",
      "manual": "Correspondido manualmente",
      "path": "Caminho de junção",
      "mechanism": "Como é decidido",
      "rows": "Linhas",
      "formula": "Fórmula",
      "tokens": "Tokens de IA usados"
    },
    "sources": {
      "worldBank": "Banco Mundial",
      "chinookAndWorldBank": "Chinook + Banco Mundial"
    },
    "mechanisms": {
      "jev": "Proposto pelo Jev, um modelo de decisão da TypeSafe AI, e então verificado contra o schema",
      "meaninggraph": "Consultado no MeaningGraph",
      "directory": "Encontrado pelo OVDB Directory",
      "compare": "Uma diferença nos dados que a execução leu. A execução em si não comparou nada: a tabela de aliases faz a ponte entre os nomes",
      "reference": "Consultado em dados de referência mantidos como arquivos no projeto",
      "tugql": "Uma consulta TugQL determinística",
      "arithmetic": "Aritmética dentro da consulta, sem modelo"
    },
    "steps": {
      "understand": {
        "title": "Descobre o que a pergunta precisa.",
        "summary": "Vendas de música agrupadas por país: a tabela Invoice, seu Total e seu BillingCountry. Na execução real, uma pessoa escolheu esses elementos ao escrever a consulta. No produto, o Jev, um modelo de decisão da TypeSafe AI, vai propô-los e o schema vai verificá-los."
      },
      "country": {
        "title": "Reconhece BillingCountry como um país.",
        "summary": "O MeaningGraph dirá que este campo significa Geo.Country, para que ninguém precise adivinhar pelo nome da coluna."
      },
      "sources": {
        "title": "Encontra dados de população fora do Chinook.",
        "summary": "O Chinook não tem população. A descoberta automática pelo DataTug através do OVDB Directory existente está planejada. Na execução real, o snapshot do Banco Mundial já estava no projeto."
      },
      "mismatch": {
        "title": "As fontes grafam os países de formas diferentes.",
        "summary": "O Chinook armazena nomes como \"USA\". Os dados de população são indexados por país ISO. Eles não podem ser unidos como estão."
      },
      "mapping": {
        "title": "Uma tabela de nomes de países faz a ponte entre eles.",
        "summary": "{total, plural, =1 {O nome do Chinook mapeia} one {O nome do Chinook mapeia} many {Todos os {total} nomes do Chinook mapeiam} other {Todos os {total} nomes do Chinook mapeiam}} para um país ISO. Iguais ao nome ISO: {exact}. Correspondidos manualmente: {manual}."
      },
      "join": {
        "title": "Junta as três fontes.",
        "summary": "Faturas para aliases para população, em uma única consulta TugQL. Nenhum modelo está envolvido.",
        "snippetLabel": "Da consulta salva (TugQL)"
      },
      "metric": {
        "title": "Calcula vendas por milhão de habitantes.",
        "summary": "Uma linha por país, pronta para ordenar, filtrar e gerar gráficos. Zero tokens de IA."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "A resposta é um dado",
    "accent": "com o qual você pode continuar trabalhando.",
    "lede": "Ordene, filtre, redimensione, selecione uma barra para encontrar a linha. A grade e o gráfico são duas visões do mesmo resultado.",
    "frameTitle": "Resultado: vendas por milhão de pessoas",
    "badge": "Execução de demonstração real",
    "note": "A resposta são dados reais",
    "columns": {
      "country": "País",
      "sales": "Vendas, USD",
      "population": "População ({year})",
      "perMillion": "Vendas por milhão de pessoas"
    },
    "chart": {
      "title": "Vendas por milhão de pessoas",
      "empty": "Nenhuma linha corresponde ao filtro.",
      "axis": "USD por milhão de pessoas",
      "showing": "{total, plural, one {Mostrando a primeira {n} de {total} linha na ordem atual} many {Mostrando as primeiras {n} de {total} linhas na ordem atual} other {Mostrando as primeiras {n} de {total} linhas na ordem atual}}",
      "selectRow": "Selecione {name} na grade"
    },
    "follow": {
      "label": "Uma pergunta de acompanhamento",
      "badge": "Protótipo",
      "question": "O que você pode dizer sobre estes dados?",
      "intro": "Três coisas se destacam. Cada uma é calculada a partir das linhas às quais ela se refere.",
      "hint": "Passe o mouse ou selecione uma observação para destacar suas linhas na grade e no gráfico.",
      "rows": "Linhas: {n}",
      "items": {
        "usa": "Os EUA têm o maior total (${sales}), mas ocupam a posição número {rank} de {total} por pessoa: {pm} por milhão.",
        "leaders": "{first} e {second} lideram por pessoa com {a} e {b}, quase empatados.",
        "small": "{n, plural, one {{n} dos dez primeiros tem} many {{n} dos dez primeiros têm} other {{n} dos dez primeiros têm}} menos de {limit} milhões de pessoas. {exception} é a exceção, com {pop} milhões."
      }
    },
    "gridLabel": "Vendas e população por país",
    "skipGrid": "Pular a tabela",
    "afterGrid": "Fim da tabela",
    "loading": "Carregando a grade interativa…",
    "hint": "Experimente ordenar por Vendas: os EUA compram mais, mas ainda ocupam a posição número {rank} por pessoa.",
    "source": "Da execução de demonstração real: vendas do Chinook combinadas com a população do Banco Mundial (SP.POP.TOTL, {year}). Um resultado gravado, não uma consulta ao vivo.",
    "rowCount": "{total, plural, one {{n} de {total} país} many {{n} de {total} países} other {{n} de {total} países}}",
    "embedNote": {
      "live": "A grade usa o tema DataTug AG Grid do kit do site. A demonstração executa esta consulta entre fontes no navegador, e a CLI também a executa.",
      "preview": "A grade usa o tema DataTug AG Grid do kit do site. A CLI executa esta consulta entre fontes hoje; executar a mesma consulta no navegador está em desenvolvimento."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "Três formas de trabalhar com o DataTug",
    "accent": "A IA pode ajudar em cada uma.",
    "lede": "Use o workspace no navegador, a interface de terminal e a CLI, ou integre o DataTug a um agente de IA. O chat de IA faz parte das duas primeiras; os status mantêm cada integração clara.",
    "label": "Três formas",
    "illustrative": "Ilustrativo",
    "concept": "Conceito",
    "startWith": "Comece com",
    "untilThen": "Até então",
    "statusLabel": "Status",
    "browser": {
      "title": "No seu navegador",
      "text": "Explore projetos, inspecione esquemas e converse sobre seus dados no DataTug.app. Use uma chave de modelo fornecida por você e leve a mesma investigação para o terminal.",
      "surface": "DataTug.app · Chat de IA",
      "session": "Sessão",
      "answer": "Vendas do Chinook combinadas com a população do Banco Mundial.",
      "both": "Continue esta investigação no terminal",
      "more": "Abrir DataTug.app"
    },
    "terminal": {
      "title": "No seu terminal",
      "text": "Explore com o aplicativo de terminal controlado por teclado, converse com a IA ou execute comandos repetíveis em scripts e pipelines.",
      "surface": "Interface de terminal",
      "command": "datatug chat",
      "question": "Quais países compram mais música por pessoa?",
      "answer": "Vendas do Chinook combinadas com a população do Banco Mundial.",
      "result": "{countries, plural, one {{countries} país} many {{countries} países} other {{countries} países}} · {sources, plural, one {{sources} fonte} many {{sources} fontes} other {{sources} fontes}}",
      "more": "Leia o guia do aplicativo de terminal"
    },
    "agent": {
      "title": "Integrado ao seu agente de IA",
      "text": "As skills do Claude Code oferecem suporte à configuração de projetos, descoberta, varredura de esquemas e validação. Conecte ferramentas MCP para esquemas e consultas salvas. A prévia do desenvolvedor do explorador MCP Apps adiciona visualizações de tabelas e registros, classificação, paginação e reexecução com parâmetros para consultas SQLite salvas. Testado com o host de referência do contribuidor; siga o guia de configuração do MCP para o escopo suportado.",
      "surface": "Seu agente",
      "installed": "As skills para a CLI datatug estão instaladas.",
      "running": "Executando",
      "done": "Concluído. O resultado está de volta na conversa.",
      "more": "Veja as skills e como instalá-las",
      "commands": "Comandos que um agente pode executar"
    },
    "build": {
      "title": "Um assistente onde você constrói",
      "text": "Junções sugeridas, uma explicação simples de uma tabela e uma consulta proposta, dentro do construtor de consultas e da descoberta de esquemas. Isso está planejado, ainda não foi construído; até então, o chat já pode propor junções pelas chaves estrangeiras do seu esquema.",
      "surface": "Construtor de consultas",
      "from": "De",
      "join": "Juntar",
      "suggested": "Junção sugerida, por chave estrangeira",
      "add": "Adicionar",
      "explainTitle": "Sobre esta tabela",
      "explain": "Uma linha por venda, vinculada a um cliente.",
      "propose": "Propor uma consulta",
      "askPlaceholder": "Pergunte sobre estas tabelas"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "Plugin de Skills para agentes de código | DataTug.ai",
      "description": "Instale o plugin de skills do DataTug no Claude Code para que seu agente possa usar a CLI do datatug. O que cada skill faz e quais ainda não estão prontas."
    },
    "back": "As três formas de usar o DataTug com IA",
    "eyebrow": "Plugin de skills",
    "title": "Dê ao seu agente de código",
    "accent": "skills do DataTug.",
    "lede": "O plugin ensina um agente de código a usar a CLI do datatug. Adicione o marketplace uma vez, instale o plugin e depois peça em linguagem natural.",
    "commandsLink": "Comandos que seu agente pode executar sem uma skill",
    "cli": {
      "id": "skills-cli",
      "title": "Primeiro, a CLI.",
      "accent": "As skills a executam.",
      "lede": "Toda skill chama a CLI do datatug, então ela precisa estar instalada e no seu PATH antes que as skills possam fazer qualquer coisa.",
      "link": "Como instalar a CLI",
      "check": "Verifique se ela está lá:"
    },
    "install": {
      "id": "skills-install",
      "title": "Instale o plugin",
      "accent": "no Claude Code.",
      "lede": "Execute estes dois comandos dentro do Claude Code. Nada mais para configurar.",
      "steps": {
        "marketplace": {
          "title": "Adicione o marketplace",
          "text": "Uma vez por máquina. Ele informa ao Claude Code onde fica o plugin do DataTug."
        },
        "plugin": {
          "title": "Instale o plugin",
          "text": "As skills do DataTug ficam disponíveis em qualquer sessão do Claude Code."
        },
        "verify": {
          "title": "Verifique se funciona",
          "text": "Pergunte ao seu agente:",
          "prompt": "Liste meus projetos do DataTug.",
          "expect": "Ele usa a skill projects para listar os projetos do DataTug registrados nesta máquina. Uma lista vazia significa apenas que nenhum está registrado ainda."
        }
      },
      "noCliBefore": "Ainda não tem a CLI? Execute",
      "noCliAfter": "no Claude Code. Ele mostra como instalar a CLI para o seu sistema e nunca executa o instalador."
    },
    "agents": {
      "id": "skills-agents",
      "title": "Com quais agentes",
      "accent": "funciona.",
      "lede": "Hoje Claude Code e DeepSeek Harness. Os outros ainda não estão prontos.",
      "linkLabel": "Guia de instalação",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "Instale com os dois comandos acima."
        },
        "harness": { "name": "DeepSeek Harness", "text": "Instale o plugin DataTug no DeepSeek Harness: uma aba DataTug na barra lateral direita e uma ferramenta `datatug` para o agente." },
        "codex": {
          "name": "Codex",
          "text": "Listado no catálogo Codex do marketplace, mas ainda não testado no Codex. O repositório do plugin tem um manifesto Codex."
        },
        "cursor": {
          "name": "Cursor",
          "text": "Ainda não instalável a partir deste marketplace. O repositório do plugin tem um manifesto que o Cursor consegue ler, mas que não foi testado no Cursor."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "O que seu agente pode fazer",
      "accent": "com ele.",
      "lede": "Uma skill para cada parte da CLI que o plugin cobre. Cada uma indica se funciona hoje: as skills só estão tão prontas quanto os comandos da CLI por trás delas.",
      "label": "Skills no plugin",
      "dependsOn": "Depende de",
      "items": {
        "install": {
          "text": "Mostra como instalar a CLI do datatug quando ela está ausente. Nunca executa o instalador."
        },
        "init": {
          "text": "Cria um novo projeto DataTug em uma pasta escolhida por você."
        },
        "projects": {
          "text": "Lista os projetos DataTug registrados nesta máquina e registra um que você já tenha."
        },
        "scan": {
          "text": "Lê a estrutura de um banco de dados (tabelas, colunas, chaves) em um projeto, para que o esquema possa ser versionado."
        },
        "validate": {
          "text": "Verifica se um projeto está bem formado, antes de você commitar ou em CI."
        },
        "serve": {
          "text": "Inicia o servidor local do DataTug ao qual o aplicativo web se conecta."
        },
        "datasets": {
          "text": "Lista os datasets de um projeto, mostra a definição de um dataset e imprime suas linhas.",
          "note": "Os comandos da CLI por trás dela ainda não podem receber qual projeto usar, então eles param com um erro. Não confie nela."
        },
        "queries": {
          "text": "Lista e executa as consultas salvas de um projeto.",
          "note": "`datatug queries` agora lista as consultas salvas de um projeto, mas os passos da skill para executar uma consulta citam um subcomando que não existe. Consultas salvas rodam hoje com `datatug query run`, que nenhuma skill cobre."
        },
        "builder": {
          "text": "Constrói uma consulta somente leitura com você em conversa, enquanto a consulta aparece ao vivo no aplicativo web do DataTug.",
          "note": "Ela precisa de abas do construtor de consultas e ferramentas de edição interativas. O servidor MCP local expõe descoberta de esquema e consultas SQL salvas; ele não implementa esse contrato de interface."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "Leia o código-fonte",
      "plugin": "O plugin no GitHub",
      "marketplace": "O marketplace no GitHub"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "Comandos da CLI que seu agente pode executar | DataTug.ai",
      "description": "Compare dois bancos de dados, faça backup e mova tabelas sem colunas de data (hoje), execute uma consulta e leia um esquema: comandos da CLI do DataTug que um agente de IA pode executar hoje, com saída JSON onde existe e uma nota honesta sobre quais têm uma skill."
    },
    "back": "As três formas de usar o DataTug com IA",
    "eyebrow": "Comandos da CLI",
    "title": "Comandos que seu agente pode executar",
    "accent": "com ou sem uma skill.",
    "lede": "Um agente de código de IA pode executar qualquer comando datatug em um shell. Estes são os que vale a pena conhecer: cada um foi executado em dados de exemplo públicos, e cada um tem saída real em datatug.io.",
    "list": {
      "id": "commands-list",
      "title": "Quatro coisas",
      "accent": "que agentes pedem.",
      "lede": "O que cada comando faz, como um agente lê o resultado e se o plugin tem uma skill para ele hoje.",
      "label": "Comandos",
      "skillYes": "Tem skill",
      "skillNo": "Sem skill ainda",
      "skillPart": "Scan tem skill; show não",
      "read": "Leia a página com saída real",
      "items": {
        "compare": {
          "title": "Compare dois bancos de dados",
          "text": "Lê o esquema e cada linha de duas cópias de um banco de dados e relata o que foi adicionado, removido ou alterado.",
          "agent": "Adicione `--json`: um único documento com um resumo, as mudanças de esquema e um registro de cada diferença. O status de saída é 0 mesmo quando os bancos diferem, então o agente lê o resumo para decidir."
        },
        "copy": {
          "title": "Faça backup, restaure e mova tabelas sem colunas de data",
          "text": "Copia tabelas entre bancos de dados, ou exporta um banco para arquivos simples que pertencem ao Git. Compare o resultado com a origem para provar.",
          "agent": "Eles imprimem progresso e erros em stderr e não têm `--json` hoje. Termine com `datatug compare --json` para um veredito que o agente pode ler. Datas e chaves estrangeiras têm limites conhecidos, listados na página."
        },
        "queryRun": {
          "title": "Execute uma consulta, receba linhas de volta",
          "text": "Executa uma consulta contra uma URL de banco de dados e imprime as linhas como JSON, JSONL, CSV ou YAML em stdout. Políticas de acesso se aplicam, a menos que sejam desativadas.",
          "agent": "Use `--format json` e leia stdout. As políticas que se aplicaram são relatadas em stderr, então o agente vê o que foi retido."
        },
        "scanShow": {
          "title": "Leia a estrutura de um banco de dados",
          "text": "Escaneia um banco de dados para um projeto DataTug e então imprime seus esquemas, tabelas, colunas e chaves primárias.",
          "agent": "`datatug show --format json` imprime a mesma listagem como um único documento JSON; a forma texto é estável, então duas execuções podem ser comparadas."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "O que um agente lê",
      "accent": "do compare.",
      "lede": "O JSON da execução do compare em datatug.io: duas cópias do Northwind, e na cópia à direita dois preços alterados, uma categoria adicionada, uma transportadora excluída e uma coluna adicionada. Uma transportadora é mostrada abaixo.",
      "command": "O comando",
      "output": "A saída"
    },
    "gap": {
      "id": "commands-gap",
      "title": "Onde o plugin para.",
      "accent": "Por enquanto.",
      "lede": "O plugin tem skills para install, init, projects, scan, validate e serve. Compare, copy e export, query run e show não têm skill, então um agente os executa em um shell. Uma skill para cada um é um acompanhamento, não algo para confiar hoje.",
      "link": "Veja todas as skills e seu status"
    },
    "checked": "Executado com datatug {version} em {date}, apenas em dados de exemplo públicos. Declarações sobre outros bancos de dados, velocidade e escala não são feitas aqui."
  },
  "meaning": {
    "id": "meaning",
    "title": "Dê significado à IA,",
    "accent": "não apenas esquema.",
    "lede": "Um esquema diz que BillingCountry é texto. Um significado diz que é um país, que outros sistemas conhecem como IE ou IRL, e quão seguros estamos de cada fato. Esse é o trabalho do MeaningGraph. Conectá-lo ao DataTug está planejado.",
    "points": [
      {
        "title": "O conhecimento tem uma fonte",
        "text": "Cada fato diz se veio do esquema, de uma pessoa, dos dados ou de um modelo."
      },
      {
        "title": "É via de mão dupla",
        "text": "O DataTug lerá o MeaningGraph antes de consultar um modelo e escreverá de volta o que você confirmar."
      },
      {
        "title": "O significado atravessa sistemas",
        "text": "O mesmo país pode ser um nome, um alias, um código ISO. O significado é o que os conecta."
      }
    ],
    "frameTitle": "Um valor, seguido por três fontes",
    "badge": "Valores reais, visão de conceito",
    "pickLabel": "Siga este valor",
    "pickHelp": "Escolha um país como o Chinook o armazena.",
    "graphLabel": "Como um valor se conecta entre fontes",
    "nodeHint": "Selecione um nó para ver sua evidência.",
    "evidenceTitle": "Evidência",
    "conceptTag": "Conceito",
    "note": "um valor, três fontes",
    "nodes": {
      "source": {
        "kind": "Valor Chinook",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "Significado",
        "sub": "o que este valor é"
      },
      "alias": {
        "kind": "Linha de alias",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "Códigos ISO 3166",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "Banco Mundial",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "significa",
      "resolvesVia": "via",
      "hasCodes": "códigos",
      "joinsOn": "junta em"
    },
    "evidence": {
      "storedAsText": "Armazenado como texto no Chinook: o valor é o nome \"{name}\", não um código.",
      "distinct": "Países de faturamento distintos no Chinook: {total}. Cada um tem uma linha de alias.",
      "conceptMeaning": "No MeaningGraph, este campo seria declarado como Geo.Country. Ainda não existe tal registro: este nó é um conceito.",
      "aliasExact": "O alias \"{name}\" é igual ao nome do país ISO e mapeia para a chave {key}. Aliases como este: {exact} de {total}.",
      "aliasManual": "O alias \"{name}\" foi correspondido manualmente a \"{iso}\" (chave {key}), porque os nomes diferem. Aliases que precisaram disso: {manual} de {total}.",
      "isoStandard": "Códigos {iso2} e {iso3}, do registro ISO 3166 com a chave {key}.",
      "seriesDeclared": "Série do Banco Mundial SP.POP.TOTL, população total, {year}.",
      "joinedOnKey": "Juntado pela chave do país {key}, que resulta em uma população de {pop} milhões."
    },
    "populationLine": "População {pop} milhões",
    "status": "Os valores, a tabela de alias e os números de população são da execução real. O nó de significado Geo.Country é um conceito: a integração com o MeaningGraph está planejada."
  },
  "learn": {
    "id": "learn",
    "title": "Ele aprende enquanto você trabalha,",
    "accent": "e verifica antes de acreditar.",
    "lede": "Consultas, junções e a forma como você navega deixam evidências. A ideia: o DataTug transforma evidências repetidas em conhecimento que você pode confirmar e depois reutiliza sem perguntar a um modelo novamente.",
    "frameTitle": "Um relacionamento que o DataTug percebeu",
    "badge": "Conceito",
    "evidence": [
      "Usado como país em toda consulta salva que o toca",
      "Valores verificados contra a lista de referência. Correspondências: {n} de {n}",
      "Ainda não confirmado por ninguém"
    ],
    "confirm": "Confirmar para a equipe",
    "reset": "Desfazer",
    "confirmedLine": "Confirmado por você. A próxima investigação consulta isso em vez de perguntar a um modelo.",
    "cycleTitle": "Inferir uma vez. Verificar. Lembrar. Reutilizar.",
    "cycle": [
      {
        "name": "Inferir",
        "text": "Um padrão ou um modelo propõe o que algo significa."
      },
      {
        "name": "Verificar",
        "text": "O DataTug verifica a proposta contra os dados reais."
      },
      {
        "name": "Lembrar",
        "text": "O que se sustenta é salvo, com sua evidência, no projeto."
      },
      {
        "name": "Reutilizar",
        "text": "A próxima investigação começa a partir do que é conhecido."
      }
    ],
    "compoundTitle": "Cada investigação torna a próxima mais inteligente.",
    "compoundLede": "A meta de design para uma pergunta feita repetidamente:",
    "compound": [
      {
        "when": "Primeira vez",
        "text": "Um modelo ajuda a planejar. Uma pessoa confirma o mapeamento.",
        "cost": "Chamadas de modelo: várias"
      },
      {
        "when": "Segunda vez",
        "text": "O mapeamento é consultado. Nenhum modelo para essa etapa.",
        "cost": "Chamadas de modelo: menos"
      },
      {
        "when": "Caminho conhecido",
        "text": "Cada etapa é conhecida. É nisso que a execução real de demonstração já se tornou.",
        "cost": "Chamadas de modelo: nenhuma"
      }
    ],
    "status": "Aprender com o seu trabalho é uma ideia que estamos testando. O ciclo é a meta de design, não um comportamento já entregue."
  },
  "decide": {
    "id": "decide",
    "title": "Nem todo passo",
    "accent": "precisa de um modelo grande.",
    "lede": "O DataTug foi projetado para recorrer primeiro ao mecanismo confiável mais leve, e informar qual foi usado: o que já é conhecido, depois um pequeno modelo de decisão, depois um modelo grande e, por fim, você.",
    "rungs": [
      {
        "name": "Conhecimento determinístico",
        "when": "quando sabemos",
        "text": "Esquema, significados confirmados, dados de referência, consultas salvas. Gratuito, instantâneo, repetível."
      },
      {
        "name": "Um modelo de decisão leve",
        "when": "quando podemos",
        "text": "Jev, um modelo de decisão da TypeSafe AI, classifica tabelas, campos e caminhos de junção candidatos. O esquema então verifica a escolha."
      },
      {
        "name": "IA generativa",
        "when": "quando precisamos",
        "text": "Novas perguntas, planos que ninguém viu, explicações em linguagem simples."
      },
      {
        "name": "Uma pessoa",
        "when": "quando a confirmação importa",
        "text": "Você confirma o que será considerado confiável a partir de então."
      }
    ],
    "exampleTitle": "Quais tabelas são relevantes para esta pergunta?",
    "exampleBadge": "Conceito",
    "exampleNote": "Classificado por Jev, um modelo de decisão da TypeSafe AI. A tabela escolhida é então validada contra o esquema.",
    "exampleChosen": "Escolhida"
  },
  "provenance": {
    "id": "provenance",
    "title": "Humanos e IA",
    "accent": "constroem entendimento juntos.",
    "lede": "Nem todo conhecimento merece a mesma confiança. O DataTug foi projetado para manter a diferença visível em cada afirmação, para que você possa distinguir o que foi declarado do que foi adivinhado.",
    "legendLabel": "Classes de proveniência",
    "exampleBadge": "Exemplo",
    "exampleLines": [
      "Visto em consultas repetidas",
      "Valores verificados contra os dados",
      "Confirmado pela equipe"
    ],
    "exampleCaption": "A reutilização então não precisa de chamada de modelo."
  },
  "investigate": {
    "id": "investigate",
    "title": "Investigue,",
    "accent": "não gere apenas SQL.",
    "lede": "Uma consulta é um movimento em uma investigação. O DataTug é construído em torno de tudo: a pergunta, o caminho percorrido, as evidências e o que você aprendeu no processo.",
    "lanesLabel": "Três maneiras de trabalhar com dados",
    "lanes": [
      {
        "name": "Um cliente de banco de dados",
        "flow": [
          "Você",
          "SQL",
          "Banco de dados"
        ]
      },
      {
        "name": "Um cliente de banco de dados com IA",
        "flow": [
          "Você ou um agente",
          "SQL gerado",
          "Banco de dados"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "Você + IA",
          "Investigação",
          "Significado",
          "Dados conectados",
          "Evidências",
          "Conhecimento reutilizável"
        ]
      }
    ],
    "waysTitle": "Formas de entrada",
    "ways": [
      "Linguagem natural",
      "SQL",
      "TugQL",
      "Navegação",
      "Grades",
      "Gráficos",
      "CLI",
      "TUI",
      "Agentes"
    ],
    "waysText": "Eles se complementam. Use o que for mais rápido para o próximo passo, independentemente de você escrever SQL ou não.",
    "differsTitle": "O que é diferente",
    "differs": {
      "meaning": {
        "title": "O agente vê o significado",
        "text": "Não apenas nomes de tabelas e colunas, mas o que eles representam."
      },
      "sources": {
        "title": "Funciona entre fontes",
        "text": "Junte um banco de dados com um conjunto de dados externo em uma única consulta."
      },
      "memory": {
        "title": "Lembra entre sessões",
        "text": "O que você confirmou estará lá na próxima vez, com suas evidências."
      },
      "session": {
        "title": "Uma sessão, três interfaces",
        "text": "Web, interface de terminal e CLI funcionam na mesma sessão."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "Não faça a IA adivinhar",
    "accent": "o que ela pode consultar.",
    "lede": "O Chinook diz \"USA\", os dados populacionais dizem \"us\", e a ISO chama o mesmo país de USA e \"United States\". Isso é um fato a ser consultado, não algo para um modelo descobrir de novo a cada pergunta. Então mantenha como uma tabela: armazenada uma vez, versionada, revisada como código.",
    "mapTitle": "Dados de referência: country_aliases",
    "mapBadge": "Dados de demonstração reais",
    "mapColumns": [
      "alias",
      "país",
      "como foi correspondido"
    ],
    "matchExact": "igual ao nome ISO",
    "matchManual": "correspondido manualmente",
    "mapCaption": "Os três nomes que precisaram de uma pessoa, e um que não precisou. O mapeamento é um dado de primeira classe, não algo que um modelo re-infere a cada pergunta.",
    "fileTitle": "A mesma linha, como um arquivo no Git",
    "fileBadge": "Arquivo real",
    "note": "revisável em um pull request",
    "kindsTitle": "Quatro tipos de dados duráveis de investigação",
    "kinds": [
      {
        "name": "Dados de referência",
        "text": "Países, moedas, ids internos e padrões, mapeamentos de status, consultas."
      },
      {
        "name": "Snapshots",
        "text": "Cópias pontuais para incidentes, falhas de teste, ensaios de migração e fixtures de regressão."
      },
      {
        "name": "Dados em cache",
        "text": "Dados externos ou caros mantidos para serem buscados uma vez, não a cada execução."
      },
      {
        "name": "Dados de sessão",
        "text": "Registros selecionados, transações suspeitas, junções intermediárias e mapeamentos temporários."
      }
    ],
    "homesTitle": "Onde ele mora",
    "homes": {
      "ingitdb": {
        "text": "O inGitDB está ativo hoje: arquivos legíveis por humanos no Git que podem ser ramificados, revisados em um pull request e reproduzidos em CI. Gerenciar dados de projeto dessa forma dentro do DataTug está planejado."
      },
      "ovdb": {
        "text": "O OVDB e seu Diretório público estão ativos hoje, proporcionando uma maneira comum de descobrir e descrever fontes de banco de dados muito diferentes. A descoberta automática de fontes dentro do DataTug através do Diretório está planejada."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "Uma inteligência,",
    "accent": "muitas interfaces.",
    "lede": "A sessão pertence ao DataTug, não à interface. Comece no terminal, abra a grade no navegador e volte com o mesmo contexto. Ou o contrário.",
    "termTitle": "Terminal",
    "webTitle": "DataTug.app",
    "illustrative": "Ilustrativo",
    "term": {
      "session": "Sessão",
      "synced": "sincronizado",
      "done": "Juntou Chinook com população do Banco Mundial.",
      "open": "o  abrir grade no navegador"
    },
    "web": {
      "session": "Sessão",
      "resumed": "Continuado do seu terminal",
      "back": "Volte ao terminal a qualquer momento; é a mesma sessão."
    },
    "note": "mesma sessão, ambos os lugares",
    "channelsTitle": "Scripts e visualizações incorporadas",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "Comandos únicos para pipelines e scripts, com IA gerenciada integrada."
      },
      "embeds": {
        "name": "Embeds",
        "text": "Coloque uma grade ou gráfico ao vivo em qualquer página."
      }
    },
    "modelsTitle": "Seu modelo, ou o nosso.",
    "modelsText": "O DataTug AI não está vinculado a um único provedor.",
    "models": {
      "byok": {
        "name": "Traga sua própria chave",
        "text": "Use sua própria chave de API com o provedor em que você já confia, no navegador ou na CLI."
      },
      "managed": {
        "name": "IA gerenciada",
        "text": "IA gerenciada pelo DataTug sem chave para configurar: na CLI e no aplicativo web. Seus prompts, o esquema e o texto da consulta vão para a nuvem. Os valores das linhas não."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "Quando uma resposta precisa de mais que texto,",
    "accent": "exiba uma Bubble.",
    "lede": "Uma Bubble é uma pequena superfície interativa, como uma grade, um gráfico ou um inspetor, que aparece dentro da conversa e se compõe com outras para formar ferramentas mais ricas. UIBubbles é o padrão aberto para elas.",
    "frameTitle": "Converse com Bubbles",
    "badge": "Conceito",
    "user1": "Mostre os principais países como uma grade.",
    "user2": "Faça um gráfico disso.",
    "user3": "Por que {name} é mapeado para {iso3}?",
    "ai1": "Aqui estão os países, ordenados por vendas por milhão de pessoas.",
    "ai2": "Gráfico criado e vinculado à grade.",
    "ai3": "Aqui está a evidência para esse mapeamento.",
    "pop": "Exibir uma Bubble",
    "bubbleNames": {
      "grid": "Grade",
      "chart": "Gráfico",
      "inspector": "Inspetor"
    },
    "gridHead": [
      "País",
      "Por milhão"
    ],
    "inspectorLines": [
      "Mapeado de \"{name}\" através dos dados de referência do projeto",
      "Nomes verificados: {n}. Resolvidos: {n}."
    ],
    "note": "Este é um conceito construído manualmente da experiência. O runtime de Bubble está planejado.",
    "link": "Sobre UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "O conhecimento não deve ser redefinido",
    "accent": "em cada estágio de desenvolvimento.",
    "lede": "O que um estágio aprende sobre os dados deve estar disponível para o próximo. O objetivo do DataTug e do MeaningGraph é carregá-lo desde a primeira ideia até o suporte do dia a dia.",
    "stagesLabel": "Estágios de desenvolvimento de software",
    "stages": [
      {
        "name": "Vislumbrar",
        "text": "Explore os dados e o conhecimento de domínio que já existem."
      },
      {
        "name": "Projetar",
        "text": "Defina entidades, significados, identificadores, relacionamentos e mapeamentos."
      },
      {
        "name": "Desenvolver",
        "text": "Desenvolvedores e agentes usam o que é conhecido e alimentam descobertas de volta."
      },
      {
        "name": "Testar",
        "text": "Investigue falhas, compare ambientes e mantenha os casos extremos que encontrar."
      },
      {
        "name": "Operar",
        "text": "Suporte e agentes investigam o comportamento real com tudo o que foi aprendido até agora."
      }
    ],
    "incidentTitle": "Incidente é um estado, não um sexto estágio.",
    "incidentText": "Pode acontecer enquanto você desenvolve, em teste, em homologação ou em produção. Um incidente precoce é um presente: mostra um problema antes dos clientes, enquanto ainda é barato de corrigir.",
    "incidentMark": "Incidente possível",
    "incidentFlow": "Cada um inicia uma investigação focada, e o que ele ensina flui de volta para o trabalho futuro.",
    "saying": "O melhor incidente de produção é aquele já capturado em teste."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "Pressão revela a verdade.",
    "accent": "Mantenha-a.",
    "quote": "Incidentes são momentos de alta pressão em que verdades importantes sobre sistemas e dados vêm à tona. Preserve essas verdades em vez de perdê-las quando o incidente termina.",
    "roles": [
      {
        "name": "DataTug",
        "text": "Ajuda você a investigar enquanto o incidente acontece."
      },
      {
        "name": "MeaningGraph",
        "text": "Preserva o que foi estabelecido: significados, relações e conhecimento de diagnóstico."
      },
      {
        "name": "Incidentius",
        "text": "Guarda o próprio incidente: o evento, o contexto e a resposta."
      }
    ],
    "reuse": "A ideia: as descobertas mantêm seu vínculo com o incidente que as ensinou, e retornam em incidentes futuros, no desenvolvimento, nos testes de regressão e na prevenção.",
    "cta": "Visite Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "Controle",
    "accent": "em primeiro lugar.",
    "lede": "Apontar IA para dados de produção deve ser seguro por design. É exatamente isso que se sustenta hoje e o que ainda está por vir, afirmação por afirmação.",
    "listLabel": "Capacidades de segurança e seu status",
    "items": {
      "local-execution": "Execute o DataTug na sua própria máquina, ao lado dos seus dados: as consultas rodam localmente. Com IA gerenciada, seus prompts, o schema e o texto da consulta vão para a nuvem. Os valores das linhas não.",
      "access-policies": "Limite o que um papel pode ler por meio de consultas salvas com políticas aplicadas, em fontes SQLite e inGitDB hoje. Sem política definida, o acesso é irrestrito, e o visualizador de banco de dados no terminal ainda não aplica políticas.",
      "readonly-connections": "Conecte-se a uma fonte como somente leitura, para que uma investigação não possa alterá-la.",
      "approval-gates": "Aprove uma etapa da investigação antes de ela ser executada, em vez de confiar em um plano inteiro de uma só vez.",
      "meaning-masking": "Mascare valores sensíveis no servidor, com base no que um campo significa e não no seu nome.",
      "model-data-controls": "Decida o que chega a um modelo externo, até o nível de campo.",
      "audit-trail": "Uma trilha de auditoria que é o mesmo registro da proveniência: quem ou o que fez isso, a partir de qual evidência."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "Como as peças",
    "accent": "se encaixam.",
    "lede": "Você as conheceu uma a uma acima. Cada uma tem uma função, e nenhuma delas é necessária para começar.",
    "youAreHere": "O workspace",
    "visit": "Visitar {name}"
  },
  "fit": {
    "id": "fit",
    "title": "Para quem é hoje,",
    "accent": "e quem deve esperar.",
    "lede": "O DataTug é recente. Veja quem ele já atende bem e quem deve esperar.",
    "bestTitle": "Melhor encaixe hoje",
    "best": [
      "Você investiga dados que estão em mais de um lugar.",
      "Você alterna entre terminal e navegador e quer a mesma sessão nos dois.",
      "Você quer trazer sua própria chave de modelo ou usar IA gerenciada na CLI ou no navegador.",
      "Você gosta de ferramentas que pode inspecionar, scriptar e executar você mesmo.",
      "Você prefere moldar significado e proveniência conosco a esperar por eles."
    ],
    "notDemo": {
      "live": "Você precisa manter e compartilhar uma investigação no aplicativo hoje. Manter uma investigação e clonar o projeto de demonstração estão planejados.",
      "preview": "Você precisa de um rastreamento de evidências passo a passo no aplicativo hoje. Está em desenvolvimento; esta página mostra o protótipo."
    },
    "notTitle": "Ainda não é o melhor encaixe",
    "not": [
      "Você precisa de IA que já saiba o que seus campos significam. A integração com o MeaningGraph está planejada.",
      "Você precisa de um construtor de dashboards para muitas equipes. O DataTug investiga; não é uma suíte de BI.",
      "Você quer configuração com um clique para cada agente. O servidor MCP local precisa de um daemon DataTug em execução e de uma configuração de cliente stdio.",
      "Você precisa de mascaramento no lado do servidor e aprovações para dados de produção. Ambos estão planejados."
    ]
  },
  "status": {
    "id": "status",
    "title": "O que funciona hoje,",
    "accent": "e o que ainda está por vir.",
    "lede": "Esta lista acompanha o status das capacidades do DataTug. A disponibilidade dos projetos do ecossistema é descrita separadamente.",
    "legendTitle": "O que os rótulos significam",
    "legend": {
      "available": "Entregue. Você pode usar hoje.",
      "preview": "Funciona de ponta a ponta, mas ainda não em todos os lugares.",
      "in-development": "Sendo construído agora. Não conte com isso ainda.",
      "planned": "Projetado e agendado, não iniciado.",
      "exploring": "Uma ideia que estamos testando. Pode mudar ou ser descartada."
    }
  },
  "install": {
    "copy": "Copiar instruções de instalação",
    "copiedButton": "Copiado",
    "copied": "Copiado. Cole no seu agente de IA.",
    "failed": "Seu navegador não permitiu a cópia. A frase abaixo está selecionada: copie com Ctrl+C ou Cmd+C.",
    "fallback": "Cole isto no seu agente de IA:",
    "copiesHint": "Copia as instruções para o seu agente de IA.",
    "prompt": {
      "skills": "Leia {url} e siga as instruções para configurar o DataTug para mim. Pergunte antes de instalar qualquer coisa ou alterar qualquer configuração.",
      "perimeter": "Leia {url} e siga as instruções para configurar o DataTug Perimeter para mim. Pergunte antes de instalar qualquer coisa ou alterar qualquer configuração."
    },
    "read": "Leia o guia que seu agente recebe",
    "works": "Testado com Claude Code e DeepSeek Harness; funciona com qualquer agente que consiga ler uma página web. O guia instrui seu agente a perguntar antes de cada mudança e a nunca pedir senhas de banco de dados."
  },
  "problems": {
    "id": "ai-problems",
    "title": "Três problemas",
    "accent": "que toda equipe com agentes de IA enfrenta.",
    "lede": "O DataTug responde a cada um com uma parte da mesma plataforma. Juntas, elas são mais fortes.",
    "label": "Três problemas de agentes de IA com dados",
    "items": {
      "access": {
        "kicker": "Acesso sem controle",
        "title": "Um agente com a senha do seu banco de dados pode fazer qualquer coisa.",
        "text": "O Perimeter está sendo criado para colocar uma fronteira entre o agente e os dados: acesso limitado ao que a tarefa precisa, campos sensíveis mascarados e mudanças somente depois que você as aprova.",
        "link": "Como o Perimeter funciona",
        "artAlt": "Um quebra-mar de porto pintado: o rebocador passa pelo único portão aberto enquanto os outros canais estão isolados por boias."
      },
      "meaning": {
        "kicker": "Sem compreensão",
        "title": "Os agentes não sabem o que seus dados significam.",
        "text": "O MeaningGraph está sendo criado para registrar o que tabelas e colunas significam e como se conectam. As habilidades do DataTug já ensinam ao seu agente os comandos que leem seus dados.",
        "link": "Como o significado funciona",
        "artAlt": "Um navegador estuda uma carta náutica cujas ilhas estão ligadas por finos fios azuis."
      },
      "investigate": {
        "kicker": "Investigações perdidas",
        "title": "Agentes têm dificuldade em seguir um problema por vários sistemas.",
        "text": "O Detective está sendo criado para guardar o caso: os registros seguidos, as consultas executadas e o que foi encontrado, para que você e o agente trabalhem com as mesmas evidências. As habilidades dão os comandos ao agente.",
        "link": "Como as investigações funcionam",
        "artAlt": "Ao entardecer, o holofote do rebocador destaca uma pilha de contêineres entre muitas no cais."
      }
    },
    "meetTitle": "Onde eles se encontram",
    "meet": [
      "O Perimeter decide o que cada habilidade e cada passo de investigação pode ler.",
      "O MeaningGraph diz ao Detective como registros de sistemas diferentes se relacionam.",
      "As habilidades são o modo como seu agente alcança os três."
    ]
  },
  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter: acesso controlado a dados para agentes de IA | DataTug.ai",
      "description": "O DataTug Perimeter está sendo criado para dar aos agentes de IA acesso com escopo definido aos seus dados, mascarar campos sensíveis antes que cheguem ao agente e executar mudanças somente depois da sua aprovação. O que funciona hoje e como começar."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "Defina um perímetro",
    "accent": "para seus agentes de IA.",
    "lede": "Deixe um agente trabalhar com seus bancos de dados sem entregar a ele as chaves. O Perimeter está sendo criado para decidir o que o agente pode ler, esconder o que ele não deve ver e perguntar a você antes que qualquer coisa mude.",
    "cta": "Defina o perímetro dos seus agentes",
    "skillsLink": "Quer só as habilidades? Veja a página de habilidades",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "Três controles",
      "accent": "entre um agente e seus dados.",
      "lede": "Cada um diz o que funciona hoje e o que ainda está por vir.",
      "items": {
        "access": {
          "title": "Controle o acesso",
          "text": "Decida quais bancos, tabelas, linhas e campos um agente pode ler. Hoje: somente leitura por padrão e políticas de acesso em arquivos locais que `datatug query run` aplica antes de ler uma linha; uma política pode negar tudo o que suas regras não permitem.",
          "artAlt": "Um quebra-mar de porto pintado: o rebocador passa pelo único portão aberto enquanto os outros canais estão isolados por boias."
        },
        "mask": {
          "title": "Mascare campos sensíveis",
          "text": "E-mails, telefones, tokens e outros valores sensíveis serão mascarados antes de chegar ao agente, para que nunca entrem no contexto dele nem no provedor do seu modelo. Hoje uma política local pode deixar campos de fora com uma lista de campos permitidos.",
          "artAlt": "O navio porta-contêineres DATA é rebocado pelo portão do porto, com alguns de seus contêineres cobertos por lonas."
        },
        "approve": {
          "title": "Aprove mudanças",
          "text": "Um agente vai pedir uma mudança específica, com o motivo e um limite de tempo. Você aprova, e só essa operação é executada. Hoje os agentes não podem gravar dados pelo DataTug.",
          "artAlt": "Uma torre de sinalização do porto mostra uma única luz verde enquanto o rebocador cruza a linha de boias."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "Cenário ilustrativo",
      "title": "Um cliente não consegue entrar.",
      "accent": "Como um agente vai resolver isso dentro do perímetro.",
      "lede": "Um exemplo de para onde o Perimeter está indo, não o registro de uma execução real. Mascaramento, aprovação com escopo definido e o registro de auditoria estão planejados.",
      "stepsLabel": "O cenário, passo a passo",
      "artAlt": "À noite, o rebocador está atracado ao lado de um pequeno escritório no cais, com uma janela iluminada e um diário de bordo aberto na amurada.",
      "steps": {
        "ask": {
          "title": "Você pergunta ao agente",
          "text": "O cliente 4182 diz que não consegue entrar. Descubra por quê."
        },
        "read": {
          "title": "Ele lê dentro do seu escopo",
          "text": "Pode ler a tabela de contas, e só a linha desse cliente."
        },
        "mask": {
          "title": "Valores sensíveis chegam mascarados",
          "text": "Ele vê que a conta foi bloqueada após cinco tentativas falhas. O e-mail e o telefone chegam mascarados."
        },
        "request": {
          "title": "Ele pede uma mudança",
          "text": "Desbloquear a conta 4182: uma linha, um campo, por 15 minutos, com o motivo."
        },
        "approve": {
          "title": "Você aprova",
          "text": "Você vê exatamente o que vai mudar e por quê, e aprova."
        },
        "run": {
          "title": "Só essa operação é executada",
          "text": "O desbloqueio é executado. Qualquer outra coisa que o agente tentar é recusada."
        },
        "audit": {
          "title": "Fica registrado",
          "text": "Quem pediu, quem aprovou, o que foi executado e quando, em um único registro de auditoria."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "O que o Perimeter pode prometer",
      "accent": "e o que não pode.",
      "items": {
        "local": {
          "title": "DataTug local não é IA offline",
          "text": "O DataTug roda na sua máquina, ao lado dos seus dados. O modelo do seu agente pode não rodar: o que o agente lê vai para o provedor do modelo, a menos que você use um modelo local."
        },
        "before": {
          "title": "O mascaramento tem de acontecer antes do agente",
          "text": "Quando um valor está no contexto de um agente, nada consegue retirá-lo. Por isso o Perimeter é projetado para mascarar no caminho até o agente, não depois."
        },
        "bypass": {
          "title": "Só vale se o agente não puder contorná-lo",
          "text": "Se o agente também tem a senha do banco, uma string de conexão no ambiente ou outro caminho até os dados, o Perimeter não consegue impedi-lo. Dê ao seu agente o DataTug, não suas credenciais."
        },
        "today": {
          "title": "O que funciona hoje",
          "text": "Acesso somente leitura por padrão, uma lista de leitura com tabelas exatas e políticas de acesso locais que a própria CLI aplica. Essas políticas mantêm um agente honesto dentro dos limites; não são uma barreira contra um agente que pode executar outros comandos."
        }
      },
      "docs": "Políticas de acesso na documentação",
      "mcpDocs": "Configuração e privacidade do MCP local"
    },
    "closing": {
      "title": "Comece com um banco de dados.",
      "accent": "Fique com as chaves.",
      "text": "Seu agente configura a CLI e as habilidades do DataTug, explica o que o Perimeter pode fazer hoje na sua máquina e pergunta antes de cada mudança.",
      "pricing": "Veja planos e preços"
    }
  },
  "start": {
    "id": "start",
    "title": "Veja primeiro.",
    "accent": "Instale quando estiver convencido.",
    "live": {
      "lede": "A demonstração não precisa de conta nem instalação. Faça uma pergunta, veja a resposta como grade e gráfico e abra os passos por trás dela.",
      "ask": {
        "name": "Perguntar",
        "text": "Execute uma pergunta na demonstração ao vivo, sem cadastro."
      }
    },
    "preview": {
      "lede": "A demonstração ao vivo está em desenvolvimento. Hoje você pode percorrer o protótipo nesta página ou instalar a CLI e executar a consulta real você mesmo.",
      "ask": {
        "name": "Perguntar",
        "text": "Em breve: execute uma pergunta na demonstração ao vivo, sem cadastro. Hoje: o protótipo nesta página."
      }
    },
    "install": "Instalar a CLI",
    "docs": "Ler a documentação",
    "journeyTitle": "O que acontece a seguir",
    "journey": {
      "inspect": {
        "name": "Inspecionar",
        "text": "Abra qualquer etapa da investigação e veja o resultado como grade e gráfico."
      },
      "keep": {
        "name": "Manter",
        "text": "Manter uma investigação, clonar o projeto de demonstração e conectar seus próprios dados estão planejados."
      }
    },
    "free": "A CLI é gratuita para uso pessoal e comercial dentro dos limites do plano Free.",
    "freeLink": "Ver preços",
    "skills": "As habilidades de IA são de código aberto (MIT).",
    "skillsLink": "Habilidades no GitHub"
  }
};

export { ptBr as 'pt-br', ptBr };
