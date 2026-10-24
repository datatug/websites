import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "DataTug 命令行应用——面向用户的 TUI，面向管线和 AI 代理的 CLI。",
  "eyebrow": "应用 / CLI",
  "headline": "一个二进制。两种模式。",
  "lede": "datatug 以单个二进制形式发布，为人类提供全屏 TUI，为 shell 管线和 AI 代理提供一次性 CLI 命令。",
  "tuiTitle": "模式 1 — TUI（交互式）",
  "tui": "面向人类的全文文本界面。项目选择器、模式树、查询编辑器、结果窗格、历史记录。最适合在开发工作站上进行临时探索。",
  "tty": "需要 TTY。支持的终端：iTerm2、Alacritty、kitty、Terminal.app、Windows Terminal。",
  "cliTitle": "模式 2 — 带参数的 CLI（stdin / stdout）",
  "cli": "一次性命令。从标志和（适用时）stdin 读取参数。将结果写入 stdout，将诊断信息写入 stderr；`query run` 等命令通过 `--format` 选择格式（默认为 grid，或 json、jsonl、csv、yaml），`compare` 有 `--json`。适用于 shell 管线、CI 作业、Makefile 和 AI 代理。",
  "query": "针对数据库 URL 或项目的已保存查询运行查询，输出为 JSON、CSV 或网格。",
  "snapshot": "创建、列出和恢复项目 / 数据库快照。",
  "diff": "比较数据库的两个副本：模式变更，然后每一行。",
  "schema": "将扫描项目的模式、表和列输出为文本或 JSON。",
  "reference": "每个命令和标志：`datatug -h` 和 `datatug <command> -h`，以及文档中的 CLI 参考。"
};

export const aiCopy = {
  "title": "AI",
  "description": "面向 AI 智能体与 AI 编码助手的 DataTug —— 在智能意图之下实现确定性执行。",
  "eyebrow": "AI",
  "headline": "让 AI 安全地处理你的数据。",
  "lede": "AI 决定意图，DataTug 确定性执行。专为自主智能体与 AI 编码助手打造，提供模型可以信赖的稳定契约。",
  "whyTitle": "为什么专门提供 AI 界面？",
  "why": "LLM 非常擅长判断应该发生什么，但在生成可安全运行于生产数据的自由形式 SQL 时并不可靠。DataTug 通过模型改为调用的结构化命令层来填补这一空白。",
  "waysTitle": "使用 DataTug 与 AI 的三种方式",
  "waysAria": "使用 DataTug 与 AI 的三种方式",
  "statusesLabel": "功能状态",
  "ways": [
    {
      "title": "在浏览器中",
      "text": "在托管的 DataTug 应用中探索项目、检查数据、构建查询并与 AI 对话。浏览器对话可根据配置路径使用你自己的服务商密钥或托管 AI。",
      "first": "打开 DataTug.app",
      "label": "从这里开始"
    },
    {
      "title": "在终端中",
      "text": "使用交互式 TUI，用自然语言谈论你的数据，或在脚本和流水线中运行可重复的命令。浏览器与终端对话路径可以在界面之间传递会话。",
      "first": "datatug chat",
      "label": "从这里开始"
    },
    {
      "title": "集成到你的 AI 智能体中",
      "text": "Claude Code 技能支持项目设置、发现、schema 扫描与验证。本地 MCP 服务器暴露项目发现、schema 和已保存的 SQL 查询。在 MCP Apps 浏览器开发者预览中，可将已保存的 SQLite 结果作为表格和记录进行探索，对行进行排序和分页，并使用参数重新运行查询。已使用贡献者参考主机进行测试；支持范围请参阅 MCP 指南。",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "从这里开始"
    }
  ],
  "openApp": "打开 DataTug.app ↗",
  "terminalGuide": "阅读终端应用指南 →",
  "skillsGuide": "Claude Code 集成指南 →",
  "mcpGuide": "MCP 设置指南 →",
  "seeAi": "在 DataTug.ai 上查看三种方式的实际应用 →",
  "installSkills": "安装技能插件",
  "integrations": "集成",
  "featuresTitle": "这些路径中的 AI 功能",
  "features": "DataTug 对话可在浏览器和终端中使用。查询构建器和 schema 发现可扩展至 AI 建议的连接、表解释和建议查询；这些能力已列入规划。",
  "plannedLabel": "计划中的 AI 功能状态",
  "sessionHandoff": "在浏览器和终端之间携带 AI 对话会话",
  "compareTitle": "对比 SQL 助手与 AI 对话数据库工具",
  "comparisons": [
    "不执行自由形式 SQL。使用带类型化参数的结构化命令。",
    "确定性：相同调用，相同结果。执行路径中不涉及模型温度。",
    "天然安全：将快照、试运行和跨数据库差异作为基础原语。",
    "可观测：机器可解析的输出、稳定的退出码、明确的错误。"
  ],
  "compare": "完整对比 →"
};

export const platformHomeCopy = {
  "title": "DataTug 平台",
  "description": "一个开放平台，可在浏览器、终端或通过 AI agent 探索和理解数据。",
  "brand": "DATATUG 平台",
  "lighthouseAlt": "灯塔照耀着港口",
  "headline": "一个平台。",
  "headlineAccent": "让数据发挥更大价值。",
  "lede": "用符合你工作方式的开放工具来探索、连接和自动化数据。无论是在浏览器、终端还是 AI agent 中提出一个问题，都能让有用的上下文保持随手可及。",
  "choose": "选择你的入口",
  "docs": "阅读文档",
  "proof": [
    "开放格式",
    "本地与托管工作流",
    "为人与 AI 打造"
  ],
  "heroAlt": "拖船在蓝调时刻协同引导船只穿过港口的插画",
  "heroCaption": "DataTug 港口 · 插画",
  "jumpLabel": "探索平台",
  "jump": [
    "三种入口",
    "开放格式",
    "基于 DataTug 构建",
    "生态系统"
  ],
  "waysKicker": "进入数据的三种方式",
  "waysTitle": "一个平台。选择你的工作空间。",
  "waysLede": "AI 聊天已融入浏览器工作空间和终端应用。Agent 技能、MCP 和聊天内视图是 AI-agent 路径中的能力，每项均显示其状态。",
  "showcase": {
    "kicker": "探索浏览器工作空间",
    "title": "一个你可以亲手完成的仪表板。",
    "body": "从完整的 Northwind 仪表板开始，或沿着引导路径逐张添加卡片。两条路径都通向同一个已保存的面板；教程中的更改仅保留在你的浏览器会话中。",
    "link": "探索仪表板展示",
    "pending": "准备中"
  },
  "preview": {
    "browserCaption": "浏览器 UI 预览",
    "terminalCaption": "终端 UI 预览",
    "agentCaption": "Agent UI 预览",
    "browser": "浏览器工作空间预览",
    "terminal": "终端工作空间预览",
    "agent": "AI-agent 工具预览",
    "workspace": "工作空间",
    "source": "Chinook · SQLite",
    "tables": "数据表",
    "customer": "客户",
    "invoice": "发票",
    "queryName": "按国家划分的总支出",
    "question": "哪些国家的总支出最高？",
    "run": "运行",
    "results": "结果",
    "country": "国家",
    "invoices": "发票数",
    "totalSpend": "总计",
    "aiChat": "AI 聊天",
    "assistant": "DataTug",
    "answer": "以下是总支出最高的国家。",
    "command": "datatug",
    "agentTitle": "编码 agent",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "示例结果",
    "toolSummary": "Chinook · 发票总计 · 3 个国家",
    "askFollowUp": "继续追问…",
    "countries": [
      "美国",
      "加拿大",
      "法国"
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
      "title": "在浏览器中",
      "eyebrow": "DataTug.app",
      "alt": "探索已连接数据模式的插画",
      "body": "探索项目、检查模式、使用可视化查询构建器拖拽连接关系、查看交互式图表、与团队协作，并与 AI 聊天。选择托管应用或探索自托管选项。",
      "links": [
        "打开 DataTug.app ↗",
        "DataTug 的使用方式"
      ]
    },
    {
      "title": "在终端中",
      "eyebrow": "终端 UI 与 CLI",
      "alt": "查询与终端工作流的插画",
      "body": "使用独立的 Go 二进制文件，获得键盘驱动的 TUI、AI 聊天、TugQL 查询、模式探索与验证，或在可重复的工作流中使用可脚本化命令和 dbcopy。",
      "links": [
        "终端应用指南 →",
        "CLI 参考 →"
      ]
    },
    {
      "title": "集成到你的 AI agent 中",
      "eyebrow": "技能、MCP 与结果浏览器",
      "alt": "AI agent 集成的插画",
      "body": "使用 Claude Code 技能进行设置、发现、模式扫描和验证。连接本地 MCP 服务器以使用项目、模式和已保存的 SQL 查询。MCP Apps 浏览器开发者预览为已保存的 SQLite 查询添加表格与记录视图、排序、分页和参数重跑。已在贡献者参考主机上测试；支持范围请参阅设置指南。",
      "links": [
        "在 DataTug.ai 上探索技能 ↗",
        "Claude Code 集成指南 →",
        "MCP 设置指南 →",
        "Agent API 参考 →"
      ]
    }
  ],
  "statusesLabel": "能力状态",
  "foundationKicker": "共享基础",
  "foundationTitle": "从数据源到共享上下文。",
  "foundationLede": "DataTug 将数据工作带入一个人们和工具都能反复回归的项目中。每一层都与下一层相连；确切的源和功能支持取决于当前产品路径。",
  "foundationLink": "了解平台如何协同工作",
  "layers": [
    {
      "title": "你的数据源",
      "text": "数据库、API、文件和云服务。支持的集合取决于驱动和工作流。"
    },
    {
      "title": "可复用的项目上下文",
      "text": "项目、模式、TugQL 查询和领域含义为人们和工具提供了一个共享的工作场所。"
    },
    {
      "title": "三种工作方式",
      "text": "使用浏览器工作区、终端 UI 和 CLI，或将 DataTug 集成到 AI 代理中。"
    }
  ],
  "formatsKicker": "开放格式",
  "formatsTitle": "让你的数据工作易于理解。",
  "formatsIntro": "你的数据定义、查询和语义元数据属于你。DataTug 使用人类可读、Git 版本化的格式，团队可以检查、审查和复用。",
  "formats": [
    {
      "title": "Git 原生项目",
      "code": ".datatug/",
      "body": "项目定义、环境和保存的查询可以作为可读的 JSON 或 YAML 保存在你的 Git 仓库中。分支、在拉取请求中审查更改，并使用熟悉的工具检查其历史记录。",
      "link": "了解 Git 原生项目"
    },
    {
      "title": "TugQL 查询语言",
      "code": "Tug Query Language · 原名 DTQL",
      "body": "一种可移植的查询定义语言，用于跨 SQL、NoSQL 和文件源工作。它支持参数、访问策略和查询组合；源支持和执行路径因版本而异。",
      "link": "了解 TugQL 查询语言"
    },
    {
      "title": "MeaningGraph 注册表",
      "code": "结构、含义或两者兼有",
      "body": "MeaningGraph 是一个用于数据模型和语义定义的开放注册表。发布 DataModel、含义或两者兼有。ModelSpec 仍然是支持的逻辑模型格式；语义链接是可选的。DataTug 集成已计划。",
      "link": "探索 MeaningGraph 注册表"
    }
  ],
  "incident": {
    "kicker": "DATATUG 平台产品",
    "title": "事件揭示真相。Incidentius 保存真相。",
    "body": "Incidentius 是 DataTug 平台中即将推出的产品，旨在成为一个保存事件、证据及其解决方案的地方，以便来之不易的运营洞察能够为后续工作提供参考。它将基于 DataTug.app 的调查基础构建，帮助工程师在事件展开时保留上下文。",
    "alt": "用于记录事件教训的开放式日志本插图",
    "caption": "事件学习 · 插图",
    "statusTitle": "Incidentius 的现状",
    "status": [
      "Incidentius 落地页",
      "事件工作区",
      "DataTug 引擎集成"
    ],
    "state": [
      "已上线",
      "开发中",
      "计划中"
    ],
    "explore": "探索 Incidentius",
    "docs": "探索 DataTug 文档"
  },
  "ecosystemKicker": "DATATUG 生态系统",
  "ecosystemTitle": "互联项目，各司其职。",
  "ecosystemIntro": "这些项目围绕 DataTug 形成了一个更广泛的生态系统。每个项目都有自己的范围、发布版本和集成程度。",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTug 生态系统",
      "role": "一个版本化数据库，在 Git 下将结构化数据存储在文本文件中，旨在支持 Git 支持的 DataTug 项目以及拉取请求或 CI 工作流。",
      "link": "访问 inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "DataTug 生态系统",
      "role": "一个用于 Go 的数据库抽象层。DataTug 使用 DALgo 通过共享接口处理异构数据库；访问行为取决于配置的源和策略。",
      "link": "访问 DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "DataTug 生态系统",
      "role": "一种在更广泛的工程生态系统中使用的规范和 linting 方法，使需求和实现可追溯。",
      "link": "访问 SpecScore"
    }
  ],
  "ecosystemAlt": "港口互联数据路径插图",
  "ecosystemCaption": "互联数据路径 · 插图",
  "dependencies": "查看开源依赖列表",
  "wider": "更广泛生态系统中还包括：MeaningGraph（包括 ModelSpec 格式）、OpenVaultDB、UIBubbles 和 Incidentius。",
  "ctaKicker": "从你的现状开始",
  "ctaTitle": "带来一个数据问题。",
  "ctaLede": "安装 CLI、探索文档或打开浏览器工作区。选择一条路径，并随时查看当前能力状态。",
  "openApp": "打开 DataTug.app",
  "exploreDocs": "探索文档",
  "cliOptions": "CLI 安装选项",
  "quickInstall": "快速安装 · macOS 和 Linux",
  "copy": "复制",
  "copyLabel": "复制 macOS 和 Linux CLI 安装命令",
  "windows": "Windows PowerShell：",
  "copied": "已复制",
  "copyFeedback": "安装命令已复制。",
  "copyFailed": "复制失败",
  "clipboardFailed": "剪贴板访问被阻止。请选择并复制上面的命令。"
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "强大的命令",
  "title": "五个值得了解的命令",
  "lede": "这些命令目前都在二进制文件中。以下每条命令都在公开示例数据上运行过，展示的输出即为该命令打印的内容。",
  "more": "阅读页面",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "比较数据库的两个副本：先比较 schema 变更，再逐表比较每一行。打印计数和存在差异的确切字段，或输出相同的 JSON。"
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "在数据库之间复制表，或将数据库导出为可提交到 Git 的纯文本文件。目前它们可以备份、恢复和移动不含日期列的表，页面还列出了其他需要先了解的内容。"
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "针对数据库 URL 运行查询，并以 JSON、JSONL、CSV 或 YAML 格式将行输出到 stdout。除非关闭访问策略，否则访问策略会生效。"
    },
    "scanShow": {
      "title": "datatug scan 和 show",
      "text": "将数据库扫描到 DataTug 项目中，然后以稳定的文本或 JSON 格式打印其 schema、表和列，供 agent 读取。"
    },
    "skills": {
      "title": "Agent 技能",
      "text": "DataTug 插件为 AI 编码 agent 提供 CLI 技能。目前有六项可用（install、init、projects、scan、validate、serve）；datasets、queries 和 query builder 已在插件中但尚不可用。compare、copy、export、query run 和 show 没有对应技能。",
      "link": "查看技能"
    }
  },
  "queryRunLabel": "示例：某张表的行以 JSON 格式输出（$key 字段是命令在每一行上打印的内部记录 ID）",
  "checked": "已使用 datatug {version} 于 {date} 验证。"
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "使用 datatug compare 在模式层面和每一行上比较两个数据库：计数、具体不同的字段，以及供代理使用的 JSON。基于样本数据的真实输出。",
  "eyebrow": "应用 / CLI / compare",
  "headline": "准确找出两个数据库之间的差异。",
  "lede": "datatug compare 读取数据库的两个副本的模式和每一行，并告诉你哪些被添加、删除或更改。人类阅读文本，代理和脚本阅读 JSON。",
  "problemTitle": "它解决的问题",
  "problem": [
    "你恢复了备份、运行了迁移，或在环境之间复制了数据，你需要证明副本匹配，而不是仅仅行数相同。",
    "测试或暂存数据库已与参考数据库偏离，你需要知道哪些表和哪些字段不同，而不仅仅是某些地方不同。",
    "你希望代理根据事实回答“发生了什么变化？”。比较会读取每个表的每一行，并首先报告模式变更，因此答案不依赖于样本。"
  ],
  "exampleTitle": "一次真实运行",
  "exampleIntro": "公共 Northwind 示例数据库的两个 SQLite 副本。右侧副本有四个植入的差异：两个价格更改，一个类别添加，一个发货人删除，以及 Regions 表中添加了一列。",
  "steps": {
    "setup": {
      "label": "1. 制作两个副本并植入差异",
      "text": "需要 git、curl、sqlite3 和 datatug CLI。演示项目提供了命令所需的环境和数据库名称。"
    },
    "run": {
      "label": "2. 比较它们",
      "text": "两侧的环境都是 dev；--left-source 和 --right-source 将每一侧绑定到环境变量中保存的数据库 URL，因此命令行中不会出现连接字符串。",
      "outputLabel": "输出，完整"
    }
  },
  "agentsTitle": "供代理和脚本使用",
  "agentsText": "添加 --json，相同的比较将作为一个 JSON 文档返回：摘要、模式变更，以及每个表的一个条目，包含其计数，使用 --details 时还包含不同的记录。",
  "agentSteps": {
    "json": {
      "label": "请求 JSON 并读取所需内容",
      "outputLabel": "输出，完整"
    }
  },
  "agentNotes": [
    "无论数据库是否不同，退出状态都是 0（通过本次运行和一对相同数据库进行验证）。要控制流水线，请从 JSON 中读取 summary，并在 added、removed 或 changed 不为零时自行失败。",
    "--details 仅限制打印或返回的示例记录数量（--limit，默认 100）。每一行仍会被比较。",
    "目前还没有用于 compare 的 DataTug 技能，因此 AI 编码代理会在 shell 中运行命令。技能是后续工作。"
  ],
  "limitsTitle": "本页不声称的内容",
  "limitsIntro": "示例是 SQLite 对 SQLite，本页仅运行了这些。",
  "limits": [
    "该命令读取 DataTug 项目为其环境声明的两个数据库，并使用 --left-source 和 --right-source 绑定每一侧。它不接受两个裸数据库 URL。",
    "日期是严格的。Northwind 存储的日期如 1968-12-08（Employees.BirthDate），compare 会读取它们。Chinook 示例在其 DATETIME 列中存储 1962-02-18 00:00:00，而 compare 在 Employee.BirthDate 上停止并显示“不支持的时态值字符串”（datatug 0.78.0）。",
    "对演示数据库的 SQLite 与 PostgreSQL 副本进行的单独检查（datatug 0.78.0，DATATUG_PREVIEW_POSTGRES=1，--right-schema）不属于本页，并发现当前限制：compare 以“共享列具有不兼容的 DALgo 类型”拒绝了随附的 Chinook、Northwind 和 AdventureWorks 副本（日期或日期时间与文本，DECIMAL_TEXT 与数值）；在键匹配的表上报告“外键不同”（来自该单独检查；比较相同的 Chinook 副本 PostgreSQL 对 PostgreSQL 未显示外键差异）；在差异时退出 0；并且，对于托管的 PostgreSQL 副本，在小型数据库上耗时约 9 到 20 秒，在 AdventureWorks 上耗时约 65 到 96 秒。",
    "帮助还列出了 BigQuery 源、重命名表的表和键映射以及无键表。本页未运行任何这些内容，因此此处不作任何承诺。",
    "这些计时是针对托管的 PostgreSQL 副本，因此主要是网络时间，而不是比较速度（本地拒绝约需 0.1 秒）。关于速度或规模没有任何声明。",
    "仅存在于一侧的列会作为模式变更报告一次，然后作为每一行的更改值报告，如上面的 Regions 行所示（null 到 null）。"
  ],
  "startTitle": "尝试一下",
  "startText": "安装 CLI，然后运行上述命令。对于每个标志，运行 datatug compare -h；CLI 参考中有相同的列表。",
  "docsLabel": "CLI 参考：datatug compare",
  "back": "返回 CLI 页面",
  "skillsNote": "使用 AI 编码代理？技能页面列出了 DataTug 插件涵盖的内容。",
  "skillsLink": "技能",
  "checked": "使用 datatug {version} 在 {date} 运行，仅基于公共样本数据。",
  "pathNote": "记录输出中的路径显示为 /work，即运行所在的文件夹。其他内容未编辑。",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "复制和导出数据库",
  "description": "使用 datatug db copy 在数据库之间复制表，使用 datatug db export 将数据库导出为适合 Git 的文件，并通过 datatug compare 验证复制结果。目前适用于不含日期列的表。基于示例数据的真实输出。",
  "eyebrow": "应用 / CLI / db copy 和 db export",
  "headline": "备份、恢复和移动不含日期列的表，然后验证复制结果。",
  "lede": "datatug db copy 将表从一个数据库复制到另一个数据库。datatug db export 将数据库写为纯文本文件，您可以将其保存在 Git 中。之后运行 datatug compare，验证不依赖于信任。目前，这对于不含日期列的表是可靠的；限制列在示例下方。",
  "problemTitle": "它们解决的问题",
  "problem": [
    "备份和恢复：将数据库的副本保存为 Git 中的可读文件，并在需要时将其加载回数据库。",
    "迁移或部署：将表从一个环境移动到另一个环境，可以是全部表或选定部分，而无需为每个表编写脚本。",
    "信任：在任何复制之后，逐行比较结果与源，而不是仅仅计数行数。"
  ],
  "exampleTitle": "真实的往返流程",
  "exampleIntro": "从公共 Northwind 示例数据库开始，将其复制到第二个 SQLite 文件，导出为 inGitDB 文件，从这些文件恢复到第三个文件，并将每个结果与源进行比较。",
  "steps": {
    "setup": {
      "label": "1. 示例的工作副本",
      "text": "这会删除视图以及四个包含日期列或引用它们的表。日期是下面列出的第一个限制。"
    },
    "backup": {
      "label": "2. 复制到另一个数据库",
      "text": "目标 SQLite 文件必须在运行 db copy 之前存在；由 sqlite3 创建的空文件就足够了。",
      "outputLabel": "输出"
    },
    "verify": {
      "label": "3. 使用 compare 检查复制",
      "text": "每一行都匹配。三行模式信息是真实的：复制不携带外键，compare 准确报告了这一点。",
      "outputLabel": "输出，完整"
    },
    "export": {
      "label": "4. 导出为可提交的文件",
      "text": "每个表一个记录文件，放在一个尚不存在的文件夹中；只有在所有表都写入后，文件夹才会出现。",
      "outputLabel": "输出（省略了导出首先打印的 {n} 行带时间戳的日志行）"
    },
    "restore": {
      "label": "5. 从这些文件恢复并再次比较",
      "text": "恢复的文件与步骤 3 中的副本比较结果相同：267 个未更改，没有添加、删除或更改。",
      "outputLabel": "输出，完整"
    },
    "partial": {
      "label": "6. 复制数据库的一部分",
      "text": "使用 --include 或 --exclude 选择表，使用 --where 选择行。第一次运行成功。",
      "outputLabel": "输出"
    },
    "again": {
      "label": "7. 再次运行相同的复制",
      "text": "目标表已经包含这些行，因此命令会拒绝并退出码为 1，除非您传递 --overwrite=recreate 或 --overwrite=reload。",
      "outputLabel": "输出（退出状态 1）"
    }
  },
  "agentsTitle": "面向代理和脚本",
  "agentsText": "两个命令都接受普通标志，并将进度和错误打印到 stderr；目前它们没有 --json 选项。要获得机器可读的判定，请以 datatug compare --json 结束并读取其摘要，如 compare 页面所示。",
  "agentSteps": {},
  "agentNotes": [
    "错误以非零退出：上述拒绝中为 1，下面限制中列出的日期和文件缺失情况为 4；成功复制退出 0。",
    "--progress 在复制时在 stderr 上为每个表打印一行。",
    "目前没有用于 db copy 或 db export 的 DataTug 技能。"
  ],
  "limitsTitle": "首先了解这些限制",
  "limitsIntro": "使用 datatug 0.78.0 检查。这些是本页运行中的真实发现，不是猜测。",
  "limits": [
    "仅限表。视图不会被复制，外键不会带到副本中（compare 将它们报告为模式差异）。",
    "日期尚不安全。将 SQLite 复制到 SQLite 会将日期文本（如 1968-12-08）重写为 \"1968-12-08 00:00:00 +0000 UTC\" 并以 0 退出，然后 compare 拒绝读取副本（\"unsupported temporal value string\"）。这就是示例删除 Employees 和 Orders 的原因。",
    "目标 SQLite 文件必须已经存在。如果不存在，错误会说 \"source file does not exist\" 并建议运行 datatug demo，但这不是解决办法；请创建一个空文件，如步骤 2 所做。",
    "db export 检查外键，当它们指向的表缺失时停止，不写入任何内容。",
    "示例移动 SQLite 和 inGitDB 数据。帮助列出了 PostgreSQL 和 BigQuery 目标；本页未运行任何这些目标，因此不作承诺。",
    "未提供速度或大小数据；没有为发布测量任何数据。"
  ],
  "startTitle": "尝试一下",
  "startText": "安装 CLI，然后在空文件夹中运行上述命令。对于每个标志，运行 datatug db copy -h 和 datatug db export -h。",
  "docsLabel": "CLI 参考：datatug db",
  "back": "返回 CLI 页面",
  "skillsNote": "使用 AI 编码代理？技能页面列出了 DataTug 插件涵盖的内容。",
  "skillsLink": "技能",
  "checked": "使用 datatug {version} 在 {date} 运行，仅基于公共示例数据。",
  "pathNote": "记录输出中的路径显示为 /work，即运行所在的文件夹。唯一的其他编辑是步骤 4 中提到的。",
  "helpHint": "datatug db copy -h"
};
