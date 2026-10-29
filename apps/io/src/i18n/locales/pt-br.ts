import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "O aplicativo de linha de comando do DataTug — TUI para pessoas, CLI para pipelines e agentes de IA.",
  "eyebrow": "Aplicativos / CLI",
  "headline": "Um binário. Dois modos.",
  "lede": "O datatug é distribuído como um único binário com uma TUI em tela cheia para pessoas e comandos CLI de execução única para pipelines de shell e agentes de IA.",
  "tuiTitle": "Modo 1 — TUI (interativo)",
  "tui": "Interface de texto em tela cheia para pessoas. Seletor de projetos, árvore de esquema, editor de consultas, painel de resultados, histórico. Ideal para exploração ad-hoc na estação de trabalho do desenvolvedor.",
  "tty": "Requer um TTY. Terminais suportados: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Modo 2 — CLI com parâmetros (stdin / stdout)",
  "cli": "Comandos de execução única. Lê parâmetros de flags e (quando aplicável) stdin. Grava resultados em stdout e diagnósticos em stderr; comandos como `query run` escolhem o formato com `--format` (grid por padrão, ou json, jsonl, csv, yaml), e `compare` tem `--json`. Destinado a pipelines de shell, jobs de CI, Makefiles e agentes de IA.",
  "query": "Executa uma consulta em uma URL de banco de dados ou uma consulta salva de um projeto, como JSON, CSV ou grid.",
  "snapshot": "Cria, lista e restaura snapshots de projeto / banco de dados.",
  "diff": "Compara duas cópias de um banco de dados: alterações de esquema e, em seguida, cada linha.",
  "schema": "Imprime os esquemas, tabelas e colunas de um projeto escaneado como texto ou JSON.",
  "reference": "Todos os comandos e flags: `datatug -h` e `datatug <command> -h`, e a referência da CLI na documentação."
};

export const aiCopy = {
  "title": "IA",
  "description": "DataTug para agentes de IA e assistentes de codificação com IA — execução determinística sob intenção inteligente.",
  "eyebrow": "IA",
  "headline": "Deixe a IA trabalhar com seus dados, com segurança.",
  "lede": "A IA decide a intenção; o DataTug executa deterministicamente. Feito para agentes autônomos e assistentes de codificação com IA, com contratos estáveis nos quais o modelo pode confiar.",
  "whyTitle": "Por que uma superfície de IA, especificamente?",
  "why": "LLMs são excelentes em escolher o que deve acontecer. Eles não são confiáveis para produzir SQL livre que seja executado com segurança contra dados de produção. O DataTug preenche essa lacuna com uma camada de comandos estruturados que o modelo chama.",
  "waysTitle": "Três formas de trabalhar com o DataTug e IA",
  "waysAria": "Três formas de trabalhar com o DataTug e IA",
  "statusesLabel": "Status do recurso",
  "ways": [
    {
      "title": "No seu navegador",
      "text": "Explore projetos, inspecione dados, construa consultas e converse com a IA no aplicativo DataTug hospedado. O chat no navegador pode usar sua própria chave de provedor ou IA gerenciada, dependendo do caminho configurado.",
      "first": "Open DataTug.app",
      "label": "Comece com"
    },
    {
      "title": "No seu terminal",
      "text": "Use a TUI interativa, converse sobre seus dados em linguagem natural ou execute comandos repetíveis em scripts e pipelines. Os caminhos de chat no navegador e no terminal podem transferir uma sessão entre superfícies.",
      "first": "datatug chat",
      "label": "Comece com"
    },
    {
      "title": "Integrado ao seu agente de IA",
      "text": "As skills do Claude Code suportam configuração de projeto, descoberta, varreduras de esquema e validação. O servidor MCP local expõe descoberta de projetos, esquemas e consultas SQL salvas. Explore resultados SQLite salvos como tabelas e registros, ordene e pagine linhas, e reexecute consultas com parâmetros no explorador do MCP Apps (prévia para desenvolvedores). Testado com o host de referência para contribuidores; consulte o guia MCP para o escopo suportado.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Comece com"
    }
  ],
  "openApp": "Abrir DataTug.app ↗",
  "terminalGuide": "Leia o guia do aplicativo de terminal →",
  "skillsGuide": "Guia de integração com Claude Code →",
  "mcpGuide": "Guia de configuração do MCP →",
  "seeAi": "Veja as três formas em ação no DataTug.ai →",
  "installSkills": "Instale o plugin de skills",
  "integrations": "Integrações",
  "featuresTitle": "Recursos de IA dentro desses caminhos",
  "features": "O chat do DataTug está disponível no navegador e no terminal. O construtor de consultas e a descoberta de esquema podem evoluir para incluir junções sugeridas por IA, explicações de tabelas e consultas propostas; esses recursos estão planejados.",
  "plannedLabel": "Status de recurso de IA planejado",
  "sessionHandoff": "Leve uma sessão de chat de IA entre navegador e terminal",
  "compareTitle": "vs assistentes SQL e ferramentas de chat de IA para bancos de dados",
  "comparisons": [
    "Sem execução de SQL livre. Comandos estruturados com parâmetros tipados.",
    "Determinístico: mesma chamada, mesmo resultado. Sem temperatura do modelo no caminho de execução.",
    "Seguro por construção: snapshots, dry-runs e diffs entre bancos como primitivas.",
    "Observável: saída interpretável por máquina, códigos de saída estáveis, erros explícitos."
  ],
  "compare": "Comparação completa →"
};

export const platformHomeCopy = {
  "title": "Plataforma DataTug",
  "description": "Uma plataforma aberta para explorar e entender dados no navegador, no terminal ou com um agente de IA.",
  "brand": "A PLATAFORMA DATATUG",
  "lighthouseAlt": "Um farol brilhando sobre o porto",
  "headline": "Uma plataforma.",
  "headlineAccent": "Mais dos seus dados.",
  "lede": "Explore, conecte e automatize dados com ferramentas abertas que funcionam do seu jeito. Leve uma pergunta ao navegador, ao terminal ou a um agente de IA e mantenha o contexto útil por perto.",
  "choose": "Escolha seu caminho",
  "docs": "Leia a documentação",
  "proof": [
    "Formatos abertos",
    "Fluxos locais e hospedados",
    "Feito para pessoas e IA"
  ],
  "heroAlt": "Ilustração de rebocadores trabalhando juntos para guiar navios por um porto na hora azul",
  "heroCaption": "O porto DataTug · Ilustração",
  "jumpLabel": "Explore a plataforma",
  "jump": [
    "Três caminhos",
    "Formatos abertos",
    "Construído sobre DataTug",
    "Ecossistema"
  ],
  "waysKicker": "TRÊS CAMINHOS PARA SEUS DADOS",
  "waysTitle": "Uma plataforma. Escolha seu espaço de trabalho.",
  "waysLede": "O chat com IA faz parte tanto do espaço de trabalho no navegador quanto do aplicativo de terminal. Skills de agente, MCP e visualizações no chat são recursos do caminho do agente de IA, com status exibido para cada um.",
  "showcase": {
    "kicker": "EXPLORE O ESPAÇO DE TRABALHO NO NAVEGADOR",
    "title": "Um dashboard que você mesmo finaliza.",
    "body": "Comece com um dashboard Northwind completo ou siga um caminho guiado que adiciona os cards um a um. Ambos os caminhos levam ao mesmo quadro salvo; alterações do tutorial ficam na sessão do navegador.",
    "link": "Explore a vitrine do dashboard",
    "pending": "Em preparação"
  },
  "preview": {
    "browserCaption": "Prévia da interface do navegador",
    "terminalCaption": "Prévia da interface do terminal",
    "agentCaption": "Prévia da interface do agente",
    "browser": "Prévia do espaço de trabalho no navegador",
    "terminal": "Prévia do espaço de trabalho no terminal",
    "agent": "Prévia da ferramenta de agente de IA",
    "workspace": "Espaço de trabalho",
    "source": "Chinook · SQLite",
    "tables": "Tabelas",
    "customer": "Cliente",
    "invoice": "Fatura",
    "queryName": "Gasto total por país",
    "question": "Quais países têm o maior gasto total?",
    "run": "Executar",
    "results": "Resultados",
    "country": "País",
    "invoices": "Faturas",
    "totalSpend": "Total",
    "aiChat": "Chat com IA",
    "assistant": "DataTug",
    "answer": "Aqui estão os países com o maior gasto total.",
    "command": "datatug",
    "agentTitle": "Agente de programação",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Resultado ilustrativo",
    "toolSummary": "Chinook · Totais de faturas · 3 países",
    "askFollowUp": "Faça uma pergunta de acompanhamento…",
    "countries": [
      "EUA",
      "Canadá",
      "França"
    ],
    "invoicesList": [
      "91",
      "56",
      "35"
    ],
    "totals": [
      "$523,06",
      "$303,96",
      "$195,10"
    ]
  },
  "interfaces": [
    {
      "title": "No seu navegador",
      "eyebrow": "DataTug.app",
      "alt": "Ilustração de exploração de um esquema de dados conectado",
      "body": "Explore projetos, inspecione esquemas, use o construtor visual de consultas para arrastar e juntar relacionamentos, veja gráficos interativos, colabore com uma equipe e converse com IA. Escolha o aplicativo hospedado ou explore opções auto-hospedadas.",
      "links": [
        "Abra DataTug.app ↗",
        "Formas de usar o DataTug"
      ]
    },
    {
      "title": "No seu terminal",
      "eyebrow": "Interface de terminal e CLI",
      "alt": "Ilustração de um fluxo de consulta e terminal",
      "body": "Use o binário Go autônomo para uma TUI controlada por teclado, chat com IA, consultas TugQL, exploração e validação de esquemas, ou comandos scriptáveis e dbcopy em fluxos de trabalho repetíveis.",
      "links": [
        "Guia do aplicativo de terminal →",
        "Referência da CLI →"
      ]
    },
    {
      "title": "Integrado ao seu agente de IA",
      "eyebrow": "Skills, MCP e explorador de resultados",
      "alt": "Ilustração de integrações com agentes de IA",
      "body": "Use skills do Claude Code para configuração, descoberta, varreduras de esquema e validação. Conecte o servidor MCP local para projetos, esquemas e consultas SQL salvas. A prévia do desenvolvedor do explorador MCP Apps adiciona visualizações de tabelas e registros, classificação, paginação e reexecução de parâmetros para consultas SQLite salvas. Testado com o host de referência do contribuidor; consulte o guia de configuração para o escopo suportado.",
      "links": [
        "Explore skills em DataTug.ai ↗",
        "Guia de integração com Claude Code →",
        "Guia de configuração do MCP →",
        "Referência da API do agente →"
      ]
    }
  ],
  "statusesLabel": "Status das capacidades",
  "foundationKicker": "UMA BASE COMPARTILHADA",
  "foundationTitle": "Da fonte ao contexto compartilhado.",
  "foundationLede": "O DataTug leva o trabalho com dados para um projeto ao qual pessoas e ferramentas podem retornar. Cada camada se conecta à seguinte; o suporte exato a fontes e recursos depende do caminho atual do produto.",
  "foundationLink": "Veja como a plataforma se integra",
  "layers": [
    {
      "title": "Suas fontes de dados",
      "text": "Bancos de dados, APIs, arquivos e serviços de nuvem. O conjunto suportado depende do driver e do fluxo de trabalho."
    },
    {
      "title": "Contexto de projeto reutilizável",
      "text": "Projetos, esquemas, consultas TugQL e significado de domínio dão a pessoas e ferramentas um lugar compartilhado para trabalhar."
    },
    {
      "title": "Três formas de trabalhar",
      "text": "Use o workspace do navegador, a interface de terminal e CLI, ou integre o DataTug a um agente de IA."
    }
  ],
  "formatsKicker": "FORMATOS ABERTOS",
  "formatsTitle": "Mantenha seu trabalho com dados compreensível.",
  "formatsIntro": "Suas definições de dados, consultas e metadados semânticos pertencem a você. O DataTug usa formatos legíveis por humanos e versionados no Git que as equipes podem inspecionar, revisar e reutilizar.",
  "formats": [
    {
      "title": "Projetos nativos do Git",
      "code": ".datatug/",
      "body": "Definições de projeto, ambientes e consultas salvas podem ser mantidas como JSON ou YAML legíveis no seu repositório Git. Crie branches, revise alterações em pull requests e inspecione o histórico com ferramentas familiares.",
      "link": "Saiba mais sobre projetos nativos do Git"
    },
    {
      "title": "Linguagem de consulta TugQL",
      "code": "Tug Query Language · anteriormente DTQL",
      "body": "Uma linguagem de definição de consultas portátil para trabalhar com fontes SQL, NoSQL e arquivos. Ela suporta parâmetros, políticas de acesso e composição de consultas; o suporte a fontes e os caminhos de execução variam conforme a versão.",
      "link": "Saiba mais sobre a linguagem de consulta TugQL"
    },
    {
      "title": "Registro MeaningGraph",
      "code": "Estrutura, significado ou ambos",
      "body": "O MeaningGraph é um registro aberto para modelos de dados e definições semânticas. Publique um DataModel, um significado ou ambos. O ModelSpec continua sendo o formato de modelo lógico suportado; os links semânticos são opcionais. A integração com o DataTug está planejada.",
      "link": "Explore o registro MeaningGraph"
    }
  ],
  "incident": {
    "kicker": "UM PRODUTO DA PLATAFORMA DATATUG",
    "title": "Incidentes revelam a verdade. O Incidentius a preserva.",
    "body": "O Incidentius é um produto futuro da plataforma DataTug, concebido como um lugar para preservar um incidente, suas evidências e sua resolução, para que insights operacionais duramente conquistados possam informar o que vem a seguir. Ele será construído sobre a base de investigação do DataTug.app para ajudar engenheiros a preservar o contexto à medida que os incidentes se desenrolam.",
    "alt": "Ilustração de um livro de registro aberto para registrar o que um incidente ensina",
    "caption": "Aprendizado com incidentes · ilustração",
    "statusTitle": "Onde está o Incidentius",
    "status": [
      "Página inicial do Incidentius",
      "Workspace de incidentes",
      "Integração com o motor DataTug"
    ],
    "state": [
      "Ativo",
      "Em desenvolvimento",
      "Planejado"
    ],
    "explore": "Explore o Incidentius",
    "docs": "Explore a documentação do DataTug"
  },
  "ecosystemKicker": "O ECOSSISTEMA DATATUG",
  "ecosystemTitle": "Projetos conectados, papéis distintos.",
  "ecosystemIntro": "Esses projetos formam um ecossistema mais amplo em torno do DataTug. Cada um tem seu próprio escopo, lançamento e nível de integração.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "Ecossistema DataTug",
      "role": "Um banco de dados versionado que armazena dados estruturados em arquivos de texto no Git, projetado para suportar projetos DataTug com base em Git e fluxos de trabalho de pull request ou CI.",
      "link": "Visite o inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "Ecossistema DataTug",
      "role": "Uma camada de abstração de banco de dados para Go. O DataTug usa o DALgo para trabalhar com bancos de dados heterogêneos por meio de uma interface compartilhada; o comportamento de acesso depende da fonte e da política configuradas.",
      "link": "Visite o DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "Ecossistema DataTug",
      "role": "Uma metodologia de especificação e linting usada no ecossistema de engenharia mais amplo para tornar requisitos e implementação rastreáveis.",
      "link": "Visite o SpecScore"
    }
  ],
  "ecosystemAlt": "Ilustração de caminhos de dados conectados em um porto",
  "ecosystemCaption": "Caminhos de dados conectados · Ilustração",
  "dependencies": "Ver a lista de dependências de código aberto",
  "wider": "Também no ecossistema mais amplo: MeaningGraph (incluindo o formato ModelSpec), OpenVaultDB, UIBubbles e Incidentius.",
  "ctaKicker": "COMECE DE ONDE ESTÁ",
  "ctaTitle": "Traga uma pergunta sobre dados.",
  "ctaLede": "Instale a CLI, explore a documentação ou abra o workspace do navegador. Escolha um caminho e veja o status atual das capacidades enquanto avança.",
  "openApp": "Abrir DataTug.app",
  "exploreDocs": "Explorar documentação",
  "cliOptions": "Opções de instalação da CLI",
  "quickInstall": "INSTALAÇÃO RÁPIDA · macOS e Linux",
  "copy": "Copiar",
  "copyLabel": "Copiar o comando de instalação da CLI para macOS e Linux",
  "windows": "Windows PowerShell:",
  "copied": "Copiado",
  "copyFeedback": "Comando de instalação copiado.",
  "copyFailed": "Falha ao copiar",
  "clipboardFailed": "O acesso à área de transferência foi bloqueado. Selecione e copie o comando acima."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Comandos poderosos",
  "title": "Cinco comandos que vale a pena conhecer",
  "lede": "Estes estão no binário hoje. Cada um abaixo foi executado em dados de exemplo públicos, e a saída mostrada é o que o comando imprimiu.",
  "more": "Leia a página",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "Compare duas cópias de um banco de dados: primeiro as alterações de esquema, depois cada linha, tabela por tabela. Imprime contagens e os campos exatos que diferem, ou o mesmo como JSON."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Copie tabelas entre bancos de dados, ou exporte um banco de dados para arquivos simples que você pode commitar no Git. Hoje eles fazem backup, restauração e movem tabelas sem colunas de data, e a página lista o que mais saber antes."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Execute uma consulta em uma URL de banco de dados e obtenha as linhas como JSON, JSONL, CSV ou YAML no stdout. Políticas de acesso se aplicam, a menos que você as desative."
    },
    "scanShow": {
      "title": "datatug scan e show",
      "text": "Escaneie um banco de dados para um projeto DataTug, então imprima seus esquemas, tabelas e colunas como texto estável ou JSON que um agente pode ler."
    },
    "skills": {
      "title": "Habilidades do agente",
      "text": "O plugin DataTug dá a um agente de codificação de IA habilidades para a CLI. Seis funcionam hoje (install, init, projects, scan, validate, serve); datasets, queries e o construtor de consultas estão no plugin mas ainda não são utilizáveis. Compare, copy, export, query run e show não têm habilidade.",
      "link": "Veja as habilidades"
    }
  },
  "queryRunLabel": "Exemplo: as linhas de uma tabela como JSON (o campo $key é um id de registro interno que o comando imprime em cada linha)",
  "checked": "Verificado com datatug {version} em {date}."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "Compare dois bancos de dados no esquema e em cada linha com datatug compare: contagens, os campos exatos que diferem e JSON para agentes. Saída real em dados de amostra.",
  "eyebrow": "Apps / CLI / compare",
  "headline": "Descubra exatamente o que difere entre dois bancos de dados.",
  "lede": "datatug compare lê o esquema e cada linha de duas cópias de um banco de dados e informa o que foi adicionado, removido ou alterado. Pessoas leem o texto. Agentes e scripts leem o JSON.",
  "problemTitle": "O problema que resolve",
  "problem": [
    "Você restaurou um backup, executou uma migração ou copiou dados entre ambientes, e precisa de prova de que a cópia corresponde, não de uma contagem de linhas.",
    "Um banco de dados de teste ou staging divergiu da referência, e você precisa saber quais tabelas e quais campos, não apenas que algo está diferente.",
    "Você quer que um agente responda \"o que mudou?\" a partir de fatos. A comparação lê cada linha de cada tabela e relata alterações de esquema primeiro, para que a resposta não dependa de uma amostra."
  ],
  "exampleTitle": "Uma execução real",
  "exampleIntro": "Duas cópias SQLite do banco de dados de amostra público Northwind. A cópia da direita tem quatro diferenças semeadas: dois preços alterados, uma categoria adicionada, um transportador excluído e uma coluna adicionada a Regions.",
  "steps": {
    "setup": {
      "label": "1. Faça duas cópias e semeie as diferenças",
      "text": "Requer git, curl, sqlite3 e a CLI datatug. O projeto de demonstração fornece o ambiente e o nome do banco de dados que o comando precisa."
    },
    "run": {
      "label": "2. Compare-as",
      "text": "O ambiente é dev em ambos os lados; --left-source e --right-source vinculam cada lado a uma URL de banco de dados mantida em uma variável de ambiente, para que nenhuma string de conexão apareça na linha de comando.",
      "outputLabel": "Saída, completa"
    }
  },
  "agentsTitle": "Para agentes e scripts",
  "agentsText": "Adicione --json e a mesma comparação retorna como um documento JSON: um resumo, as alterações de esquema e uma entrada por tabela com suas contagens e, com --details, os registros que diferem.",
  "agentSteps": {
    "json": {
      "label": "Peça JSON e leia o que precisar",
      "outputLabel": "Saída, completa"
    }
  },
  "agentNotes": [
    "O status de saída é 0 independentemente de os bancos de dados diferirem (verificado com esta execução e com um par idêntico). Para barrar um pipeline, leia summary do JSON e falhe você mesmo quando added, removed ou changed não for zero.",
    "--details apenas limita quantos registros de exemplo são impressos ou retornados (--limit, padrão 100). Cada linha ainda é comparada.",
    "Ainda não há uma skill DataTug para compare, então um agente de codificação AI executa o comando em um shell. Uma skill é um trabalho futuro."
  ],
  "limitsTitle": "O que esta página não afirma",
  "limitsIntro": "O exemplo é SQLite contra SQLite, e isso é tudo que esta página executou.",
  "limits": [
    "O comando lê dois bancos de dados que um projeto DataTug declara para seus ambientes, e você vincula cada lado com --left-source e --right-source. Ele não aceita duas URLs de banco de dados simples.",
    "Datas são estritas. Northwind armazena datas como 1968-12-08 (Employees.BirthDate), e compare as lê. A amostra Chinook armazena 1962-02-18 00:00:00 em suas colunas DATETIME, e compare para com \"unsupported temporal value string\" em Employee.BirthDate (datatug 0.78.0).",
    "Uma verificação separada de cópias SQLite contra PostgreSQL dos bancos de dados de demonstração (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) não faz parte desta página e encontrou, como limitações atuais: compare recusou as cópias Chinook, Northwind e AdventureWorks como enviadas com \"shared columns have incompatible DALgo types\" (date ou datetime contra text, DECIMAL_TEXT contra numeric); relatou \"foreign keys differ\" em tabelas cujas chaves coincidem (dessa verificação separada; comparar cópias Chinook idênticas PostgreSQL contra PostgreSQL não mostrou diferenças de chave estrangeira); saiu com 0 em diferenças; e, contra as cópias PostgreSQL hospedadas, levou cerca de 9 a 20 segundos nos bancos de dados pequenos e cerca de 65 a 96 segundos no AdventureWorks.",
    "A ajuda também lista fontes BigQuery, mapeamentos de tabela e chave para tabelas renomeadas e tabelas sem chave. Nada disso foi executado para esta página, então nada disso é prometido aqui.",
    "Esses tempos são contra cópias PostgreSQL hospedadas, então são principalmente tempo de rede, não velocidade de compare (uma recusa leva cerca de 0,1 s localmente). Nada é afirmado sobre velocidade ou escala.",
    "Uma coluna que existe apenas de um lado é relatada uma vez como alteração de esquema e depois também como valor alterado em cada linha, como as linhas de Regions acima mostram (null para null)."
  ],
  "startTitle": "Experimente",
  "startText": "Instale a CLI e execute os comandos acima. Para cada flag, execute datatug compare -h; a referência da CLI tem a mesma lista.",
  "docsLabel": "Referência da CLI: datatug compare",
  "back": "Voltar para a página da CLI",
  "skillsNote": "Usando um agente de codificação AI? A página de skills lista o que o plugin DataTug cobre.",
  "skillsLink": "Skills",
  "checked": "Executado com datatug {version} em {date}, apenas em dados de amostra públicos.",
  "pathNote": "Os caminhos na saída gravada são mostrados como /work, a pasta em que a execução foi feita. Nada mais foi editado.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Copiar e exportar bancos de dados",
  "description": "Copie tabelas entre bancos de dados com datatug db copy, exporte um banco de dados para arquivos compatíveis com Git com datatug db export e comprove a cópia com datatug compare. Funciona hoje para tabelas sem colunas de data. Saída real em dados de exemplo.",
  "eyebrow": "Apps / CLI / db copy e db export",
  "headline": "Faça backup, restaure e mova tabelas sem colunas de data e comprove a cópia.",
  "lede": "datatug db copy copia tabelas de um banco de dados para outro. datatug db export grava um banco de dados como arquivos simples que você pode manter no Git. Execute datatug compare depois e a verificação não depende de confiança. Hoje isso é confiável para tabelas sem colunas de data; os limites estão listados abaixo do exemplo.",
  "problemTitle": "O problema que eles resolvem",
  "problem": [
    "Backup e restauração: mantenha uma cópia de um banco de dados como arquivos legíveis no Git e carregue-a de volta em um banco de dados quando precisar.",
    "Migração ou implantação: mova tabelas de um ambiente para outro, todas ou uma parte escolhida, sem escrever um script para cada tabela.",
    "Confiança: após qualquer cópia, compare o resultado com a origem linha por linha em vez de contar linhas."
  ],
  "exampleTitle": "Uma ida e volta real",
  "exampleIntro": "Comece pelo banco de dados de exemplo público Northwind, copie-o para um segundo arquivo SQLite, exporte-o para arquivos inGitDB, restaure desses arquivos para um terceiro arquivo e compare cada resultado com a origem.",
  "steps": {
    "setup": {
      "label": "1. Uma cópia de trabalho do exemplo",
      "text": "Isso remove as views e as quatro tabelas que têm colunas de data ou fazem referência a elas. Datas são o primeiro limite listado abaixo."
    },
    "backup": {
      "label": "2. Copie para outro banco de dados",
      "text": "O arquivo SQLite de destino precisa existir antes de db copy ser executado; um arquivo vazio criado por sqlite3 é suficiente.",
      "outputLabel": "Saída"
    },
    "verify": {
      "label": "3. Verifique a cópia com compare",
      "text": "Todas as linhas correspondem. As três linhas de esquema são reais: a cópia não carrega chaves estrangeiras, e compare relata exatamente isso.",
      "outputLabel": "Saída, completa"
    },
    "export": {
      "label": "4. Exporte para arquivos que você pode commitar",
      "text": "Um arquivo de registros por tabela, em uma pasta que ainda não existe; a pasta aparece somente depois que todas as tabelas foram gravadas.",
      "outputLabel": "Saída (as {n} linhas de log com timestamp que a exportação imprime primeiro foram omitidas)"
    },
    "restore": {
      "label": "5. Restaure desses arquivos e compare novamente",
      "text": "O arquivo restaurado é comparado da mesma forma que a cópia no passo 3: 267 inalterados, nada adicionado, removido ou alterado.",
      "outputLabel": "Saída, completa"
    },
    "partial": {
      "label": "6. Copie parte de um banco de dados",
      "text": "Escolha tabelas com --include ou --exclude e linhas com --where. A primeira execução é bem-sucedida.",
      "outputLabel": "Saída"
    },
    "again": {
      "label": "7. Execute a mesma cópia novamente",
      "text": "A tabela de destino já contém essas linhas, então o comando se recusa e sai com código 1, a menos que você passe --overwrite=recreate ou --overwrite=reload.",
      "outputLabel": "Saída (status de saída 1)"
    }
  },
  "agentsTitle": "Para agentes e scripts",
  "agentsText": "Ambos os comandos aceitam flags simples e imprimem progresso e erros em stderr; não há --json neles hoje. Para um veredito legível por máquina, finalize com datatug compare --json e leia seu resumo, como a página de compare mostra.",
  "agentSteps": {},
  "agentNotes": [
    "Erros saem com código diferente de zero: 1 na recusa acima, e 4 nos casos de data e arquivo ausente listados nos limites abaixo; uma cópia bem-sucedida sai com 0.",
    "--progress imprime uma linha por tabela em stderr durante a cópia.",
    "Ainda não há uma skill do DataTug para db copy ou db export."
  ],
  "limitsTitle": "Conheça estes limites primeiro",
  "limitsIntro": "Verificado com datatug 0.78.0. Estas são descobertas reais das execuções nesta página, não suposições.",
  "limits": [
    "Somente tabelas. Views não são copiadas e chaves estrangeiras não são transportadas para a cópia (compare as relata como diferenças de esquema).",
    "Datas ainda não são seguras. Copiar SQLite para SQLite reescreveu texto de data como 1968-12-08 para \"1968-12-08 00:00:00 +0000 UTC\" e saiu com 0, e compare então se recusou a ler a cópia (\"unsupported temporal value string\"). É por isso que o exemplo remove Employees e Orders.",
    "O arquivo SQLite de destino já deve existir. Se não existir, o erro diz \"source file does not exist\" e sugere executar datatug demo, o que não é a solução; crie um arquivo vazio, como o passo 2 faz.",
    "db export verifica chaves estrangeiras e para, sem gravar nada, quando uma tabela para a qual elas apontam está ausente.",
    "O exemplo move dados SQLite e inGitDB. A ajuda lista destinos PostgreSQL e BigQuery; nenhum foi executado para esta página, então nenhum é prometido.",
    "Nenhuma figura de velocidade ou tamanho é fornecida; nenhuma foi medida para publicação."
  ],
  "startTitle": "Experimente",
  "startText": "Instale a CLI e execute os comandos acima em uma pasta vazia. Para cada flag, execute datatug db copy -h e datatug db export -h.",
  "docsLabel": "Referência da CLI: datatug db",
  "back": "Voltar para a página da CLI",
  "skillsNote": "Usando um agente de codificação de IA? A página de skills lista o que o plugin DataTug cobre.",
  "skillsLink": "Skills",
  "checked": "Executado com datatug {version} em {date}, somente em dados de exemplo públicos.",
  "pathNote": "Os caminhos na saída gravada são mostrados como /work, a pasta em que a execução foi feita. A única outra edição é a nomeada no passo 4.",
  "helpHint": "datatug db copy -h"
};
