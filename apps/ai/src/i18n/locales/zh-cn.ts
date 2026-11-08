import type { Dict } from './en.ts';

const zhCn: Dict = {
  "meta": {
    "title": "DataTug.ai：让 AI 代理访问数据，但不给予无限权力。",
    "description": {
      "live": "让 AI 代理获得限定范围的数据访问，而不是无限权力。DataTug Perimeter 正在构建：对敏感字段脱敏，并只在你批准后执行变更。跨来源的答案及其证据今天即可使用。可从浏览器、终端或你自己的编程代理开始。技能插件是代理入口，说明在本站。",
      "preview": "让 AI 代理获得限定范围的数据访问，而不是无限权力。DataTug Perimeter 正在构建：对敏感字段脱敏，并只在你批准后执行变更。跨来源的答案今天可在 CLI 中使用。可从浏览器、终端或你自己的编程代理开始。技能插件是代理入口，说明在本站。"
    },
    "siteDescription": {
      "live": "DataTug.ai：用 AI 调查关联数据，并附上答案背后的证据。",
      "preview": "DataTug.ai：用 AI 调查关联数据。跨来源的答案今天可在 CLI 中使用。"
    },
    "notFoundTitle": "页面未找到 | DataTug.ai",
    "notFoundHeading": "此页面不存在。",
    "notFoundText": "链接可能已过期，或页面可能已移动。一切从主页开始。",
    "notFoundCta": "返回 DataTug.ai"
  },
  "og": {
    "lines": [
      "让 AI 代理访问数据，",
      "但不给予无限权力。"
    ],
    "sub": "DataTug Perimeter 正在开发中，用于限定范围的访问、对敏感字段脱敏，以及由您批准的更改。",
    "alt": "DataTug.ai：一艘拖船引导一艘集装箱船，标题为“让 AI 代理访问数据，但不给予无限权力。”"
  },
  "hero": {
    "title": "让 AI 代理访问数据，",
    "accent": "但不给予无限权力。",
    "sub": "有了 DataTug Perimeter，您的代理将只能在限定范围内访问数据库，看到的敏感字段都经过脱敏，并且只有在您批准后才能更改数据。今天即可从 DataTug 技能和 CLI 中的访问策略开始。",
    "perimeterCta": "为您的代理设定边界",
    "askLabel": "用日常语言向数据提问",
    "lede": {
      "live": "DataTug 是一个工作空间，您和 AI 可以在此调查关联数据：在 Web 应用、终端，或通过 {skills} 在您自己的编码代理中。跨来源的答案及其证据今天即可使用。共享的意义和记忆是我们接下来要构建的。",
      "preview": "DataTug 是一个工作空间，您和 AI 可以在此调查关联数据：在 Web 应用、终端，或通过 {skills} 在您自己的编码代理中。跨来源的答案今天可在 CLI 中使用。证据链、共享意义和记忆是我们接下来要构建的。"
    },
    "skillsLink": "DataTug AI 技能",
    "proof": {
      "freeCli": "免费 CLI",
      "freeCliScope": "个人和商业用途",
      "version": "CLI {v}"
    },
    "noteAsk": "用简单的话提问",
    "artAlt": "一艘拖船引导着 DATA，一艘无人驾驶的数据中心集装箱船，集装箱之间可见服务器机架侧面。",
    "statsLabel": "真实演示运行数据",
    "stats": {
      "countries": "{n, plural, other {国家}}",
      "sources": "{n, plural, other {个来源已连接}}",
      "tokens": "{n, plural, other {个 AI token}}",
      "time": "运行时间"
    },
    "timeValue": "{s} 秒",
    "statsCaption": "来自真实演示运行：一个保存的查询，无模型。",
    "flowLabel": "一个值，跨越三个来源，进入答案",
    "answerStop": {
      "kind": "答案",
      "value": "每百万人 {value}"
    },
    "views": {
      "label": "一个答案，三种视图",
      "note": "一个答案，三种视图",
      "hint": "滑动查看其他视图",
      "show": "显示：{name}",
      "chart": {
        "name": "图表",
        "next": "提出后续问题"
      },
      "grid": {
        "name": "结果网格",
        "title": "结果：每百万人销售额",
        "next": "排序和筛选"
      },
      "trace": {
        "name": "调查",
        "title": "调查",
        "next": "检查任何步骤"
      },
      "steps": {
        "understand": "弄清楚问题需要什么",
        "country": "BillingCountry 表示一个国家",
        "sources": "在其他地方找到人口数据",
        "mapping": "{total, plural, =1 {{n} 个 {total} 国家名称已映射} one {{n} 个 {total} 国家名称已映射} other {{n} 个 {total} 国家名称已映射}}",
        "join": "三个来源连接，指标计算完成"
      },
      "real": "真实运行"
    }
  },
  "trace": {
    "id": "trace",
    "title": "DataTug 如何组装答案。",
    "accent": "打开任意步骤。",
    "lede": {
      "live": "不是思维链：而是行动、决策和证据的记录。首先，是真实运行的具体操作。然后，是 DataTug 展示的调查过程，其中仍依赖未来功能的步骤会被标记。",
      "preview": "不是思维链：而是行动、决策和证据的记录。首先，是真实运行的具体操作。然后，是 DataTug 正在构建以展示的调查过程。"
    },
    "asked": "你问的是：“{q}”。此原型展示了下方准备问题的调查过程。它不会运行你的问题。",
    "real": {
      "title": "真实运行做了什么",
      "badge": "真实演示运行",
      "intro": "DataTug CLI 执行了一个保存的 TugQL 查询。它连接了三个来源，没有调用任何模型。",
      "facts": {
        "invoices": "{n, plural, other {已读取 Chinook 发票}}",
        "aliases": "{n, plural, other {别名表中的国家名称}}",
        "exact": "{n, plural, other {等于 ISO 名称}}",
        "manual": "{n, plural, other {手动匹配}}",
        "population": "{n, plural, other {快照中的世界银行人口记录}}",
        "rows": "{n, plural, other {结果行，每个国家一行}}",
        "tokens": "{n, plural, other {AI token}}"
      },
      "commandLabel": "命令",
      "logLabel": "打印内容",
      "reproduce": "重现它：{repo}，提交 {commit}，DataTug CLI {version}。"
    },
    "target": {
      "title": {
        "live": "调查显示的内容",
        "preview": "产品将显示的内容"
      },
      "badge": {
        "live": "真实和计划步骤",
        "preview": "原型"
      },
      "intro": {
        "live": "在 DataTug.app 中作为调查的同一问题。每个步骤都有标记：要么在真实运行中发生，要么依赖尚未实现的功能，并显示其状态。",
        "preview": "在 DataTug.app 中作为调查的同一问题。每个步骤都有标记：要么在真实运行中发生，要么是我们正在构建的行为，并显示其状态。"
      },
      "frameTitle": "调查：音乐销售相对于人口",
      "question": "哪些国家相对于其人口购买最多的音乐？",
      "summary": "步骤：{n}。真实运行中：{real}。目标行为：{target}。",
      "realTag": "真实运行中",
      "targetTag": "目标行为",
      "expandAll": "全部展开",
      "collapseAll": "全部折叠",
      "openMeaning": "检查此值",
      "openResult": "查看结果",
      "noModel": "无模型",
      "stateAttention": "需要协调",
      "legendLabel": "知识来源",
      "note": {
        "live": "标记为“真实运行中”的步骤已发生。标记为“目标行为”的步骤依赖尚未实现的功能，每个都有其状态。",
        "preview": "追踪视图是 DataTug.app 将如何呈现调查的原型。它尚未在产品中。"
      }
    },
    "facts": {
      "table": "表",
      "measure": "度量",
      "dimension": "分组依据",
      "field": "字段",
      "meaning": "含义",
      "values": "不同值",
      "source": "来源",
      "dataset": "数据集",
      "chinook": "Chinook 表示",
      "isoKey": "ISO 国家键",
      "isoName": "ISO 名称",
      "mapping": "参考数据",
      "resolved": "已解析",
      "exact": "等于 ISO 名称",
      "manual": "手动匹配",
      "path": "连接路径",
      "mechanism": "决定方式",
      "rows": "行数",
      "formula": "公式",
      "tokens": "使用的 AI token"
    },
    "sources": {
      "worldBank": "世界银行",
      "chinookAndWorldBank": "Chinook + 世界银行"
    },
    "mechanisms": {
      "jev": "由 Jev（TypeSafe AI 的决策模型）提议，然后对照模式检查",
      "meaninggraph": "在 MeaningGraph 中查找",
      "directory": "通过 OVDB Directory 找到",
      "compare": "运行读取的数据中存在差异。运行本身没有进行比较：别名表桥接了名称",
      "reference": "在项目中作为文件保存的参考数据中查找",
      "tugql": "一个确定性的 TugQL 查询",
      "arithmetic": "查询内的算术运算，无模型"
    },
    "steps": {
      "understand": {
        "title": "确定问题需要什么。",
        "summary": "按国家分组的音乐销售：Invoice 表、其 Total 和 BillingCountry。在真实运行中，是人在编写查询时选择了这些。在产品中，Jev（TypeSafe AI 的决策模型）将提议它们，并由模式进行检查。"
      },
      "country": {
        "title": "将 BillingCountry 识别为国家。",
        "summary": "MeaningGraph 将说明此字段表示 Geo.Country，因此无需从列名猜测。"
      },
      "sources": {
        "title": "在 Chinook 之外找到人口数据。",
        "summary": "Chinook 没有人口数据。计划通过现有 OVDB Directory 由 DataTug 自动发现。在真实运行中，世界银行快照已在项目中。"
      },
      "mismatch": {
        "title": "来源对国家拼写不同。",
        "summary": "Chinook 存储的名称如“USA”。人口数据以 ISO 国家为键。它们不能按原样连接。"
      },
      "mapping": {
        "title": "国家名称表桥接它们。",
        "summary": "{total, plural, =1 {Chinook 名称映射} other {所有 {total} 个 Chinook 名称映射}}到 ISO 国家。等于 ISO 名称：{exact}。手动匹配：{manual}。"
      },
      "join": {
        "title": "连接三个来源。",
        "summary": "在一个 TugQL 查询中，将发票连接到别名再连接到人口。不涉及模型。",
        "snippetLabel": "来自保存的查询（TugQL）"
      },
      "metric": {
        "title": "计算每百万人的销售额。",
        "summary": "每个国家一行，可随时排序、筛选和制图。零 AI token。"
      }
    }
  },
  "result": {
    "id": "result",
    "title": "答案就是数据",
    "accent": "你可以继续处理它。",
    "lede": "排序、筛选、调整大小，选择某个条形即可定位到对应的行。表格和图表是同一份结果的两种视图。",
    "frameTitle": "结果：每百万人销售额",
    "badge": "真实演示运行",
    "note": "答案是真实数据",
    "columns": {
      "country": "国家",
      "sales": "销售额，美元",
      "population": "人口（{year}）",
      "perMillion": "每百万人销售额"
    },
    "chart": {
      "title": "每百万人销售额",
      "empty": "没有符合筛选条件的行。",
      "axis": "美元/百万人",
      "showing": "{total, plural, other {按当前顺序显示前 {n} 行，共 {total} 行}}",
      "selectRow": "在表格中选择 {name}"
    },
    "follow": {
      "label": "一个后续问题",
      "badge": "原型",
      "question": "关于这些数据，你能说些什么？",
      "intro": "有三点很突出。每一点都根据其指向的行计算得出。",
      "hint": "悬停或选择某条观察，即可在表格和图表中高亮其对应的行。",
      "rows": "行数：{n}",
      "items": {
        "usa": "美国的总量最大（${sales}），但人均排名第 {rank}（共 {total}）：每百万人 {pm}。",
        "leaders": "{first} 和 {second} 以 {a} 和 {b} 在人均上领先，几乎持平。",
        "small": "{n, plural, other {前十名中有 {n} 个}}人口少于 {limit} 百万。{exception} 是例外，有 {pop} 百万。"
      }
    },
    "gridLabel": "按国家查看销售额和人口",
    "skipGrid": "跳过表格",
    "afterGrid": "表格结束",
    "loading": "正在加载交互式表格…",
    "hint": "试试按销售额排序：美国购买量最大，但人均排名第 {rank}。",
    "source": "来自真实演示运行：Chinook 销售额与 World Bank 人口数据（SP.POP.TOTL，{year}）关联。这是记录的结果，不是实时查询。",
    "rowCount": "{total, plural, other {{total} 个国家中的 {n} 个}}",
    "embedNote": {
      "live": "表格使用站点工具包中的 DataTug AG Grid 主题。演示在浏览器中运行此跨源查询，CLI 也会运行它。",
      "preview": "表格使用站点工具包中的 DataTug AG Grid 主题。CLI 目前可以运行此跨源查询；在浏览器中运行相同查询仍在开发中。"
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "使用 DataTug 的三种方式",
    "accent": "AI 在每种方式中都能提供帮助。",
    "lede": "使用浏览器工作区、终端 UI 和 CLI，或将 DataTug 集成到 AI 智能体中。AI 聊天是前两种方式的一部分；状态使每个集成保持清晰。",
    "label": "三种方式",
    "illustrative": "示意",
    "concept": "概念",
    "startWith": "开始于",
    "untilThen": "在此之前",
    "statusLabel": "状态",
    "browser": {
      "title": "在浏览器中",
      "text": "在 DataTug.app 中探索项目、检查模式并基于你的数据进行聊天。使用你提供的模型密钥，并将同一调查带入终端。",
      "surface": "DataTug.app · AI 聊天",
      "session": "会话",
      "answer": "将 Chinook 销售数据与 World Bank 人口数据连接。",
      "both": "在终端中继续此调查",
      "more": "打开 DataTug.app"
    },
    "terminal": {
      "title": "在终端中",
      "text": "使用键盘驱动的终端应用进行探索，与 AI 聊天，或在脚本和管道中运行可重复的命令。",
      "surface": "终端 UI",
      "command": "datatug chat",
      "question": "哪些国家人均购买音乐最多？",
      "answer": "将 Chinook 销售数据与 World Bank 人口数据连接。",
      "result": "{countries, plural, other {{countries} 个国家}} · {sources, plural, other {{sources} 个来源}}",
      "more": "阅读终端应用指南"
    },
    "agent": {
      "title": "集成到你的 AI 智能体中",
      "text": "Claude Code 技能支持项目设置、发现、模式扫描和验证。连接 MCP 工具以获取模式和保存的查询。MCP Apps 资源管理器开发者预览版新增了表格和记录视图、排序、分页以及针对已保存 SQLite 查询的参数重跑功能。已使用贡献者参考主机进行测试；请遵循 MCP 设置指南以了解支持范围。",
      "surface": "你的智能体",
      "installed": "datatug CLI 的技能已安装。",
      "running": "运行中",
      "done": "完成。结果已返回到对话中。",
      "more": "查看技能及安装方法",
      "commands": "智能体可以运行的命令"
    },
    "build": {
      "title": "在你构建时提供协助",
      "text": "在查询构建器和模式发现中，提供建议的连接、对表的简单解释和提议的查询。这是计划中的功能，尚未构建；在此之前，聊天已经可以根据模式的外键提议连接。",
      "surface": "查询构建器",
      "from": "来自",
      "join": "连接",
      "suggested": "根据外键建议的连接",
      "add": "添加",
      "explainTitle": "关于此表",
      "explain": "每行代表一笔销售，关联到一个客户。",
      "propose": "提议查询",
      "askPlaceholder": "询问关于这些表的问题"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "面向编码代理的Skills插件 | DataTug.ai",
      "description": "将 DataTug skills 插件安装到 Claude Code，让代理可以使用 datatug CLI。页面说明每个 skill 的功能，以及哪些尚未就绪。请先添加 marketplace，再安装插件，然后用普通话说出问题。说明在本站。"
    },
    "back": "使用 DataTug 与 AI 的三种方式",
    "eyebrow": "Skills 插件",
    "title": "为你的编码代理赋予",
    "accent": "DataTug 技能。",
    "lede": "该插件教会编码代理如何使用 datatug CLI。只需添加一次市场，安装插件，然后用简单的语言提出请求即可。",
    "commandsLink": "你的代理无需技能即可运行的命令",
    "cli": {
      "id": "skills-cli",
      "title": "首先，是 CLI。",
      "accent": "技能运行它。",
      "lede": "每个技能都会调用 datatug CLI，因此必须先将其安装并添加到 PATH 中，技能才能发挥作用。",
      "link": "如何安装 CLI",
      "check": "检查它是否存在："
    },
    "install": {
      "id": "skills-install",
      "title": "安装插件",
      "accent": "在 Claude Code 中。",
      "lede": "在 Claude Code 中运行以下两条命令。无需其他配置。",
      "steps": {
        "marketplace": {
          "title": "添加市场",
          "text": "每台机器只需一次。它告诉 Claude Code DataTug 插件所在的位置。"
        },
        "plugin": {
          "title": "安装插件",
          "text": "之后，DataTug 技能即可在任何 Claude Code 会话中使用。"
        },
        "verify": {
          "title": "检查是否生效",
          "text": "询问你的代理：",
          "prompt": "列出我的 DataTug 项目。",
          "expect": "它会使用 projects 技能列出本机注册的 DataTug 项目。空列表仅表示尚未注册任何项目。"
        }
      },
      "noCliBefore": "还没有 CLI？在 Claude Code 中运行",
      "noCliAfter": "。它会显示如何为你的系统安装 CLI，并且绝不会自行运行安装程序。"
    },
    "agents": {
      "id": "skills-agents",
      "title": "支持哪些代理",
      "accent": "它可与哪些代理配合使用。",
      "lede": "目前支持 Claude Code 和 DeepSeek Harness，其他尚未就绪。",
      "linkLabel": "安装指南",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "使用上述两条命令进行安装。"
        },
        "harness": { "name": "DeepSeek Harness", "text": "在 DeepSeek Harness 中安装 DataTug 插件：右侧边栏的 DataTug 标签页，以及供代理使用的 `datatug` 工具。" },
        "codex": {
          "name": "Codex",
          "text": "已列入市场的 Codex 目录，但尚未在 Codex 中测试。插件仓库中有一个 Codex 清单。"
        },
        "cursor": {
          "name": "Cursor",
          "text": "目前无法从此市场安装。插件仓库中有一个 Cursor 可读取的清单，但尚未在 Cursor 中进行测试。"
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "你的代理可以做什么",
      "accent": "用它。",
      "lede": "插件涵盖的 CLI 每个部分都有一个技能。每个技能都会说明其当前是否可用：技能的就绪程度取决于其背后的 CLI 命令。",
      "label": "插件中的技能",
      "dependsOn": "依赖于",
      "items": {
        "install": {
          "text": "当缺少 datatug CLI 时，展示如何安装。它从不运行安装程序。"
        },
        "init": {
          "text": "在你选择的文件夹中创建一个新的 DataTug 项目。"
        },
        "projects": {
          "text": "列出本机注册的 DataTug 项目，并注册你已有的项目。"
        },
        "scan": {
          "text": "将数据库的结构（表、列、键）读入项目，以便对模式进行版本控制。"
        },
        "validate": {
          "text": "在提交前或 CI 中检查项目格式是否正确。"
        },
        "serve": {
          "text": "启动 Web 应用连接的本地 DataTug 服务器。"
        },
        "datasets": {
          "text": "列出项目的数据集，显示数据集的定义并打印其行。",
          "note": "背后的 CLI 命令尚无法指定使用哪个项目，因此会因错误而停止。请勿依赖它。"
        },
        "queries": {
          "text": "列出并运行项目保存的查询。",
          "note": "`datatug queries` 现在可以列出项目保存的查询，但该技能运行查询的步骤中指定的子命令并不存在。目前保存的查询可通过 `datatug query run` 运行，但没有技能覆盖该命令。"
        },
        "builder": {
          "text": "在对话中与你一起构建只读查询，同时查询会实时显示在 DataTug Web 应用中。",
          "note": "它需要查询构建器标签页和交互式编辑工具。本地 MCP 服务器提供模式发现和已保存的 SQL 查询；它并未实现此 UI 契约。"
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "阅读源代码",
      "plugin": "GitHub 上的插件",
      "marketplace": "GitHub 上的市场"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "你的代理可以运行的 CLI 命令 | DataTug.ai",
      "description": "比较两个数据库，备份并移动没有日期列的表，运行查询并读取模式。这些是 AI 代理今天可以运行的 DataTug CLI 命令。有 JSON 输出时会给出 JSON，并说明哪些命令已有 skill。说明写在 datatug.io 与本站命令页。"
    },
    "back": "使用 DataTug 与 AI 的三种方式",
    "eyebrow": "CLI 命令",
    "title": "你的代理可以运行的命令",
    "accent": "无论是否使用技能。",
    "lede": "AI 编码代理可以在 shell 中运行任何 datatug 命令。以下是一些值得了解的命令：每个命令都在公共示例数据上运行过，并且在 datatug.io 上有真实输出。",
    "list": {
      "id": "commands-list",
      "title": "代理常问的四件事",
      "accent": "。",
      "lede": "每个命令的功能，代理如何读取结果，以及插件目前是否有对应的技能。",
      "label": "命令",
      "skillYes": "有技能",
      "skillNo": "尚无技能",
      "skillPart": "scan 有技能；show 没有",
      "read": "阅读带有真实输出的页面",
      "items": {
        "compare": {
          "title": "比较两个数据库",
          "text": "读取两个数据库副本的模式和每一行，并报告新增、删除或更改的内容。",
          "agent": "添加 `--json`：生成一个文档，包含摘要、模式更改和每个差异的记录。即使数据库不同，退出状态也为 0，因此代理通过读取摘要来做出判断。"
        },
        "copy": {
          "title": "备份、恢复和移动没有日期列的表",
          "text": "在数据库之间复制表，或将数据库导出为适合纳入 Git 的纯文件。将结果与源进行比较以验证。",
          "agent": "这些命令在 stderr 上打印进度和错误，目前没有 `--json`。最后运行 `datatug compare --json` 以获得代理可以读取的结论。日期和外键有已知限制，列在页面上。"
        },
        "queryRun": {
          "title": "运行查询，获取返回的行",
          "text": "针对数据库 URL 运行查询，并将行以 JSON、JSONL、CSV 或 YAML 格式打印到 stdout。除非关闭，否则访问策略会生效。",
          "agent": "使用 `--format json` 并读取 stdout。应用的策略在 stderr 上报告，因此代理可以看到哪些内容被阻止。"
        },
        "scanShow": {
          "title": "读取数据库的结构",
          "text": "将数据库扫描到 DataTug 项目中，然后打印其模式、表、列和主键。",
          "agent": "`datatug show --format json` 将相同的列表打印为一个 JSON 文档；文本形式是稳定的，因此可以比较两次运行的结果。"
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "代理从 compare 读取的内容",
      "accent": "。",
      "lede": "在 datatug.io 上运行 compare 得到的 JSON：两个 Northwind 副本，在右侧副本中两个价格发生变化，添加了一个类别，删除了一个托运人，并添加了一列。下面显示了一个托运人。",
      "command": "命令",
      "output": "输出"
    },
    "gap": {
      "id": "commands-gap",
      "title": "插件止步之处。",
      "accent": "目前。",
      "lede": "插件具有 install、init、projects、scan、validate 和 serve 的技能。compare、copy 和 export、query run 以及 show 没有技能，因此代理会在 shell 中运行它们。为每个命令添加技能是后续工作，而非现在可以依赖的事项。",
      "link": "查看所有技能及其状态"
    },
    "checked": "使用 datatug {version} 于 {date} 运行，仅限公共示例数据。此处不涉及其他数据库、速度和规模的声明。"
  },
  "meaning": {
    "id": "meaning",
    "title": "赋予AI意义，",
    "accent": "而不仅是模式。",
    "lede": "模式说 BillingCountry 是文本。意义说它是一个国家，其他系统将其识别为 IE 或 IRL，以及我们对每个事实的确定程度。这就是 MeaningGraph 的工作。将其连接到 DataTug 已有计划。",
    "points": [
      {
        "title": "知识有来源",
        "text": "每个事实都说明它来自模式、人员、数据还是模型。"
      },
      {
        "title": "双向流通",
        "text": "DataTug 会在询问模型之前读取 MeaningGraph，并写回你确认的内容。"
      },
      {
        "title": "意义跨系统",
        "text": "同一个国家可以是一个名称、一个别名、一个 ISO 代码。意义就是连接它们的东西。"
      }
    ],
    "frameTitle": "一个值，跨越三个来源追踪",
    "badge": "真实值，概念视图",
    "pickLabel": "追踪这个值",
    "pickHelp": "选择一个 Chinook 中存储的国家。",
    "graphLabel": "一个值如何跨来源连接",
    "nodeHint": "选择一个节点查看其证据。",
    "evidenceTitle": "证据",
    "conceptTag": "概念",
    "note": "一个值，三个来源",
    "nodes": {
      "source": {
        "kind": "Chinook 值",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "意义",
        "sub": "这个值是什么"
      },
      "alias": {
        "kind": "别名行",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "ISO 3166 代码",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "世界银行",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "表示",
      "resolvesVia": "经由",
      "hasCodes": "代码",
      "joinsOn": "连接于"
    },
    "evidence": {
      "storedAsText": "在 Chinook 中存储为文本：值是名称“{name}”，而不是代码。",
      "distinct": "Chinook 中不同的账单国家：{total}。每个都有一个别名行。",
      "conceptMeaning": "在 MeaningGraph 中，此字段将被声明为 Geo.Country。尚不存在这样的记录：此节点是一个概念。",
      "aliasExact": "别名“{name}”与 ISO 国家名称相等，并映射到键 {key}。这样的别名：{exact}/{total}。",
      "aliasManual": "别名“{name}”是手动匹配到“{iso}”（键 {key}）的，因为名称不同。需要这样处理的别名：{manual}/{total}。",
      "isoStandard": "代码 {iso2} 和 {iso3}，来自键为 {key} 的 ISO 3166 记录。",
      "seriesDeclared": "世界银行系列 SP.POP.TOTL，总人口，{year}。",
      "joinedOnKey": "通过国家键 {key} 连接，得到人口 {pop} 百万。"
    },
    "populationLine": "人口 {pop} 百万",
    "status": "这些值、别名表和人口数字来自真实运行。Geo.Country 意义节点是一个概念：MeaningGraph 集成已计划。"
  },
  "learn": {
    "id": "learn",
    "title": "它在你工作时学习，",
    "accent": "并在相信之前进行验证。",
    "lede": "查询、连接以及你导航的方式都会留下证据。思路是：DataTug 将重复的证据转化为你可以确认的知识，然后重用这些知识，而无需再次询问模型。",
    "frameTitle": "DataTug 注意到的一个关系",
    "badge": "概念",
    "evidence": [
      "在每一个涉及它的已保存查询中都被用作国家",
      "值已对照参考列表检查。匹配：{n}/{n}",
      "尚未被任何人确认"
    ],
    "confirm": "为团队确认",
    "reset": "撤销",
    "confirmedLine": "由你确认。下一次调查会查找这个，而不是询问模型。",
    "cycleTitle": "推断一次。验证。记住。重用。",
    "cycle": [
      {
        "name": "推断",
        "text": "模式或模型提出某事物的含义。"
      },
      {
        "name": "验证",
        "text": "DataTug 对照真实数据检查提议。"
      },
      {
        "name": "记住",
        "text": "成立的内容连同其证据一起保存在项目中。"
      },
      {
        "name": "重用",
        "text": "下一次调查从已知内容开始。"
      }
    ],
    "compoundTitle": "每次调查都让下一次更智能。",
    "compoundLede": "对于反复提出的问题的设计目标：",
    "compound": [
      {
        "when": "第一次",
        "text": "模型帮助规划。人员确认映射。",
        "cost": "模型调用：多次"
      },
      {
        "when": "第二次",
        "text": "查找映射。该步骤无需模型。",
        "cost": "模型调用：较少"
      },
      {
        "when": "已知路径",
        "text": "每一步都是已知的。这就是真实演示运行已经达到的状态。",
        "cost": "模型调用：无"
      }
    ],
    "status": "从你的工作中学习是我们正在测试的想法。循环是设计目标，而非已交付的行为。"
  },
  "decide": {
    "id": "decide",
    "title": "并非每一步",
    "accent": "都需要大模型。",
    "lede": "DataTug 的设计初衷是优先采用最轻量可靠的机制，并明确说明使用了哪一种：先看已知信息，再使用小型决策模型，然后是大型模型，最后才由您决定。",
    "rungs": [
      {
        "name": "确定性知识",
        "when": "当我们已知时",
        "text": "模式、已确认的含义、参考数据、保存的查询。免费、即时、可重复。"
      },
      {
        "name": "轻量级决策模型",
        "when": "当我们能时",
        "text": "Jev，由 TypeSafe AI 提供的决策模型，对候选表、字段和连接路径进行排序。然后由模式检查所选结果。"
      },
      {
        "name": "生成式 AI",
        "when": "当我们需要时",
        "text": "新问题、无人见过的计划、用自然语言解释。"
      },
      {
        "name": "人工确认",
        "when": "当确认至关重要时",
        "text": "您确认从此以后哪些内容将被信任。"
      }
    ],
    "exampleTitle": "哪些表与这个问题相关？",
    "exampleBadge": "概念",
    "exampleNote": "由 Jev（TypeSafe AI 的决策模型）排序。然后根据模式验证所选表。",
    "exampleChosen": "已选"
  },
  "provenance": {
    "id": "provenance",
    "title": "人类与 AI",
    "accent": "共同构建理解。",
    "lede": "并非所有知识都值得同等的信任。DataTug 的设计旨在让每个声明都保持差异可见，以便您区分哪些是已声明的，哪些是猜测的。",
    "legendLabel": "来源类别",
    "exampleBadge": "示例",
    "exampleLines": [
      "在重复查询中出现",
      "值已根据数据验证",
      "已由团队确认"
    ],
    "exampleCaption": "这样重用就无需调用模型。"
  },
  "investigate": {
    "id": "investigate",
    "title": "调查，",
    "accent": "不只是生成 SQL。",
    "lede": "查询只是调查中的一步。DataTug 围绕整个调查过程构建：问题、你采取的路径、证据以及你在此过程中学到的东西。",
    "lanesLabel": "三种处理数据的方式",
    "lanes": [
      {
        "name": "数据库客户端",
        "flow": [
          "你",
          "SQL",
          "数据库"
        ]
      },
      {
        "name": "AI 数据库客户端",
        "flow": [
          "你或代理",
          "生成的 SQL",
          "数据库"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "你 + AI",
          "调查",
          "含义",
          "关联数据",
          "证据",
          "可复用知识"
        ]
      }
    ],
    "waysTitle": "进入方式",
    "ways": [
      "自然语言",
      "SQL",
      "TugQL",
      "导航",
      "网格",
      "图表",
      "CLI",
      "TUI",
      "代理"
    ],
    "waysText": "它们相辅相成。无论你是否编写 SQL，都可以选择对下一步来说最快的方式。",
    "differsTitle": "不同之处",
    "differs": {
      "meaning": {
        "title": "代理理解含义",
        "text": "不仅是表和列的名称，还有它们所代表的含义。"
      },
      "sources": {
        "title": "跨数据源工作",
        "text": "在一个查询中连接数据库与外部数据集。"
      },
      "memory": {
        "title": "跨会话记忆",
        "text": "你确认过的内容及其证据，下次仍然存在。"
      },
      "session": {
        "title": "一个会话，三种界面",
        "text": "Web、终端 UI 和 CLI 在同一个会话上工作。"
      }
    }
  },
  "data": {
    "id": "data",
    "title": "不要让 AI 猜测",
    "accent": "它可以查找的内容。",
    "lede": "Chinook 说“USA”，人口数据说“us”，而 ISO 将同一个国家称为 USA 和“United States”。这是需要查找的事实，而不是让模型在每次问题时重新计算的内容。因此将其保存为表：一次存储、版本化，像代码一样审查。",
    "mapTitle": "参考数据：country_aliases",
    "mapBadge": "真实演示数据",
    "mapColumns": [
      "别名",
      "国家",
      "匹配方式"
    ],
    "matchExact": "等于 ISO 名称",
    "matchManual": "手动匹配",
    "mapCaption": "三个需要人工处理的名称，一个不需要。映射是一等数据，而不是模型在每次问题时重新推断的内容。",
    "fileTitle": "同一行，作为 Git 中的文件",
    "fileBadge": "真实文件",
    "note": "可在拉取请求中审查",
    "kindsTitle": "四种持久调查数据",
    "kinds": [
      {
        "name": "参考数据",
        "text": "国家、货币、内部 ID 和标准、状态映射、查找表。"
      },
      {
        "name": "快照",
        "text": "用于事件、测试失败、迁移演练和回归夹具的时间点副本。"
      },
      {
        "name": "缓存数据",
        "text": "保留外部或昂贵的数据，以便只获取一次，而不是每次运行都获取。"
      },
      {
        "name": "会话数据",
        "text": "选定的记录、可疑交易、中间连接和临时映射。"
      }
    ],
    "homesTitle": "存放位置",
    "homes": {
      "ingitdb": {
        "text": "inGitDB 现已上线：Git 中的人类可读文件，可分支、可在拉取请求中审查，并可在 CI 中重现。计划从 DataTug 内部以这种方式管理项目数据。"
      },
      "ovdb": {
        "text": "OVDB 及其公共目录现已上线，提供了一种发现和描述各种数据库源的通用方法。计划通过目录在 DataTug 内部自动发现源。"
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "一份智能，",
    "accent": "多种界面。",
    "lede": "会话属于 DataTug，而不属于界面。在终端中开始，在浏览器中打开网格，然后带着相同的上下文回来。或者反过来。",
    "termTitle": "终端",
    "webTitle": "DataTug.app",
    "illustrative": "示意",
    "term": {
      "session": "会话",
      "synced": "已同步",
      "done": "已将 Chinook 与世界银行人口数据连接。",
      "open": "o  在浏览器中打开网格"
    },
    "web": {
      "session": "会话",
      "resumed": "从你的终端继续",
      "back": "随时返回终端；这是同一个会话。"
    },
    "note": "同一个会话，两个地方",
    "channelsTitle": "脚本和嵌入式视图",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "用于管道和脚本的一次性命令，内置托管 AI。"
      },
      "embeds": {
        "name": "嵌入",
        "text": "将实时网格或图表放在任何页面上。"
      }
    },
    "modelsTitle": "你的模型，或我们的。",
    "modelsText": "DataTug AI 不绑定于一个提供商。",
    "models": {
      "byok": {
        "name": "自带密钥",
        "text": "在浏览器或 CLI 中，使用你自己的 API 密钥与你已经信任的提供商。"
      },
      "managed": {
        "name": "托管 AI",
        "text": "DataTug 托管的 AI，无需设置密钥：在 CLI 和 Web 应用中使用。你的提示、模式和查询文本会发送到云端。行值不会。"
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "当答案需要的不止是文字时，",
    "accent": "弹出一个 Bubble。",
    "lede": "Bubble 是一个小型交互界面，例如网格、图表或检查器，它出现在对话中，并与其他 Bubble 组合成更丰富的工具。UIBubbles 是它们的开放标准。",
    "frameTitle": "与 Bubble 聊天",
    "badge": "概念",
    "user1": "将排名靠前的国家显示为网格。",
    "user2": "将其制成图表。",
    "user3": "为什么 {name} 映射到 {iso3}？",
    "ai1": "以下是按每百万人销售额排序的国家。",
    "ai2": "已制作图表，并与网格关联。",
    "ai3": "以下是该映射的证据。",
    "pop": "弹出一个 Bubble",
    "bubbleNames": {
      "grid": "网格",
      "chart": "图表",
      "inspector": "检查器"
    },
    "gridHead": [
      "国家",
      "每百万人"
    ],
    "inspectorLines": [
      "通过项目参考数据从“{name}”映射",
      "已检查名称：{n}。已解析：{n}。"
    ],
    "note": "这是手工构建的概念体验。Bubble 运行时已列入计划。",
    "link": "关于 UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "知识不应重置",
    "accent": "在开发的每个阶段。",
    "lede": "一个阶段学到的关于数据的知识应该为下一阶段保留。DataTug 和 MeaningGraph 的目标是将其从最初的想法一直带到日常支持。",
    "stagesLabel": "软件开发阶段",
    "stages": [
      {
        "name": "构想",
        "text": "探索已存在的数据和领域知识。"
      },
      {
        "name": "设计",
        "text": "定义实体、含义、标识符、关系和映射。"
      },
      {
        "name": "开发",
        "text": "开发人员和代理使用已知信息，并将发现反馈回去。"
      },
      {
        "name": "测试",
        "text": "调查故障，比较环境，保留你发现的边缘情况。"
      },
      {
        "name": "运维",
        "text": "支持和代理利用迄今为止学到的一切来调查真实行为。"
      }
    ],
    "incidentTitle": "事故是一种状态，而不是第六个阶段。",
    "incidentText": "它可能发生在你开发、测试、预发布或生产时。早期事故是一份礼物：它在客户发现之前就暴露了问题，而此时修复成本还很低。",
    "incidentMark": "可能发生事故",
    "incidentFlow": "每一次都会启动一次聚焦调查，而它所带来的经验会回流到未来的工作中。",
    "saying": "最好的生产事故是已经在测试中捕获的那一个。"
  },
  "incidentius": {
    "id": "incidentius",
    "title": "压力揭示真相。",
    "accent": "留住它。",
    "quote": "事故是高压时刻，系统和数据的重要真相会在此浮现。留住这些真相，而不是在事故结束后将其丢失。",
    "roles": [
      {
        "name": "DataTug",
        "text": "在事故发生过程中帮助你开展调查。"
      },
      {
        "name": "MeaningGraph",
        "text": "保留已经确立的内容：含义、关系和诊断知识。"
      },
      {
        "name": "Incidentius",
        "text": "承载事故本身：事件、背景和响应。"
      }
    ],
    "reuse": "理念在于：发现成果始终保留着回到教会它的那起事故的关联，并会在未来事故、开发、回归测试和预防中再次出现。",
    "cta": "访问 Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "控制",
    "accent": "为先。",
    "lede": "让 AI 访问生产数据应当从设计上就是安全的。以下是逐项声明，说明今天已经成立的事实，以及仍待实现的部分。",
    "listLabel": "安全能力及其状态",
    "items": {
      "local-execution": "在你自己的机器上、紧邻你的数据运行 DataTug：查询在本地执行。使用托管 AI 时，你的提示、模式（schema）和查询文本会发送到云端。行数据值不会。",
      "access-policies": "通过由策略强制执行的已保存查询，限定某个角色可以读取的数据范围，目前适用于 SQLite 和 inGitDB 数据源。未设置策略时，访问不受限制，且终端数据库查看器尚未应用策略。",
      "readonly-connections": "以只读方式连接数据源，确保调查过程无法更改数据源。",
      "approval-gates": "在调查步骤运行前对其进行批准，而不是一次性信任整个计划。",
      "meaning-masking": "在服务端对敏感值进行掩码处理，依据字段的含义而非字段名称来驱动。",
      "model-data-controls": "决定哪些内容可以到达外部模型，精细到字段级别。",
      "audit-trail": "审计轨迹与来源记录是同一份记录：是谁或什么执行了该操作，依据了哪些证据。"
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "各个组件如何",
    "accent": "协同配合。",
    "lede": "你在上文已逐一了解了它们。每个组件都只承担一项职责，并且都不必作为起始前提。",
    "youAreHere": "工作区",
    "visit": "访问 {name}"
  },
  "fit": {
    "id": "fit",
    "title": "如今适合谁，",
    "accent": "以及谁应当再等等。",
    "lede": "DataTug 尚处于早期阶段。以下是它目前已经能很好地服务的对象，以及应当再等等的对象。",
    "bestTitle": "目前最适合",
    "best": [
      "你调查的数据分布在多个位置。",
      "你在终端与浏览器之间切换，并希望两者共享同一个会话。",
      "你想自带模型密钥，或在 CLI 或浏览器中使用托管 AI。",
      "你喜欢可以自行检查、编写脚本并运行的工具。",
      "你更愿意与我们一同塑造语义和溯源，而不是被动等待它们出现。"
    ],
    "notDemo": {
      "live": "你需要在应用内保存并分享一次调查。保存调查和克隆演示项目已在计划中。",
      "preview": "你需要在应用内获得逐步的证据追踪。该功能正在开发中；本页面展示的是原型。"
    },
    "notTitle": "目前还不是最适合",
    "not": [
      "你需要已经理解你的字段含义的 AI。MeaningGraph 集成已在计划中。",
      "你需要面向多团队的仪表盘构建器。DataTug 用于调查；它不是 BI 套件。",
      "你想要为每个 agent 提供一键式设置。本地 MCP 服务器需要运行中的 DataTug 守护进程，以及 stdio 客户端配置。",
      "你需要针对生产数据的服务端脱敏与审批门禁。两者都已在计划中。"
    ]
  },
  "status": {
    "id": "status",
    "title": "目前已可用的功能，",
    "accent": "以及仍待实现的功能。",
    "lede": "本列表跟踪 DataTug 的能力状态。生态项目的可用性另行说明。",
    "legendTitle": "标签的含义",
    "legend": {
      "available": "已发布。你今天即可使用。",
      "preview": "从开始到结束全程可用，但尚未在所有场景可用。",
      "in-development": "正在构建中。暂请勿依赖。",
      "planned": "已设计并排期，尚未开始。",
      "exploring": "我们正在验证的想法。它可能会改变或被放弃。"
    }
  },
  "install": {
    "copy": "复制安装说明",
    "copiedButton": "已复制",
    "copied": "已复制。请粘贴给您的 AI 代理。",
    "failed": "浏览器不允许复制。下面的句子已选中：请按 Ctrl+C 或 Cmd+C 复制。",
    "fallback": "请把这句话粘贴给您的 AI 代理：",
    "copiesHint": "复制给您的 AI 代理的说明。",
    "prompt": {
      "skills": "阅读 {url} 并按其说明为我设置 DataTug。安装任何内容或更改任何设置之前先问我。",
      "perimeter": "阅读 {url} 并按其说明为我设置 DataTug Perimeter。安装任何内容或更改任何设置之前先问我。"
    },
    "read": "阅读您的代理会拿到的指南",
    "works": "已用 Claude Code 测试；适用于任何能读取网页的代理。指南会告诉你的代理：每次更改前先询问，并且永远不要索要数据库密码。"
  },

  "problems": {
    "id": "ai-problems",
    "title": "三个问题，",
    "accent": "每个使用 AI 代理的团队都会遇到。",
    "lede": "DataTug 用同一平台的不同部分分别回应每个问题。合在一起更强大。",
    "label": "AI 代理与数据的三个问题",
    "items": {
      "access": {
        "kicker": "访问失控",
        "title": "拿到数据库密码的代理什么都能做。",
        "text": "Perimeter 正在构建，目的是在代理与数据之间设立边界：访问范围限于任务所需，敏感字段脱敏，更改只有经你批准后才会执行。",
        "link": "Perimeter 如何运作",
        "artAlt": "一幅画出的港口防波堤：拖船从唯一敞开的闸门通过，其他航道都用浮标封了起来。"
      },
      "meaning": {
        "kicker": "缺乏理解",
        "title": "代理不知道你的数据意味着什么。",
        "text": "MeaningGraph 正在构建中，用于记录表和列的含义以及它们之间的关联。DataTug 技能今天已能教会你的代理读取数据的命令。",
        "link": "意义如何运作",
        "artAlt": "一位领航员正在研究一张海图，图上的岛屿由细细的蓝线相连。"
      },
      "investigate": {
        "kicker": "调查丢失",
        "title": "代理难以跨系统追踪一个问题。",
        "text": "Detective 正在构建中，用于保存案件：追踪过的记录、运行过的查询以及发现的内容，让你和代理基于同一份证据工作。技能为代理提供命令。",
        "link": "调查如何运作",
        "artAlt": "黄昏时，拖船的探照灯照亮了码头上众多集装箱堆中的一堆。"
      }
    },
    "meetTitle": "它们的交汇处",
    "meet": [
      "Perimeter 决定每项技能和每个调查步骤可以读取什么。",
      "MeaningGraph 告诉 Detective 不同系统中的记录如何关联。",
      "技能是你的代理触达这三者的途径。"
    ]
  },

  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter：AI 代理的受控数据访问 | DataTug.ai",
      "description": "DataTug Perimeter 正在构建，让 AI 代理在限定范围内访问数据，在敏感字段到达代理之前脱敏，并且只有经你批准后才执行更改。页面说明今天哪些已可用，以及如何开始。入口是浏览器、终端和编程代理。脱敏与批准仍在构建，不是已上线的开关。"
    },
    "eyebrow": "DataTug Perimeter",
    "title": "为你的 AI 代理",
    "accent": "设定边界。",
    "lede": "让代理使用你的数据库，而无需把钥匙交给它。Perimeter 正在构建，目的是决定它可以读取什么、隐藏它不该看到的内容，并在任何更改之前征求你的同意。",
    "cta": "为你的代理设定边界",
    "skillsLink": "只想要技能？查看技能页面",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "三项控制，",
      "accent": "位于代理与你的数据之间。",
      "lede": "每一项都说明了今天已可用的部分和仍在前方的部分。",
      "items": {
        "access": {
          "title": "控制访问",
          "text": "决定代理可以读取哪些数据库、表、行和字段。今天：默认只读，以及本地文件中的访问策略，由 `datatug query run` 在读取任何一行之前应用；策略可以拒绝其规则未允许的一切。",
          "artAlt": "一幅画出的港口防波堤：拖船从唯一敞开的闸门通过，其他航道都用浮标封了起来。"
        },
        "mask": {
          "title": "对敏感字段脱敏",
          "text": "电子邮件、电话号码、令牌和其他敏感值将在到达代理之前被脱敏，因此不会进入它的上下文，也不会进入它的模型提供方。今天，本地策略可以通过字段允许列表排除字段。",
          "artAlt": "集装箱船 DATA 被拖过港口闸门，部分集装箱盖着防水布。"
        },
        "approve": {
          "title": "批准更改",
          "text": "代理将请求一项具体的更改，并附上原因和时限。你批准后，只会执行那一项操作。今天，代理无法通过 DataTug 写入数据。",
          "artAlt": "拖船越过浮标线时，港口信号塔只亮着一盏绿灯。"
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "示意场景",
      "title": "一位客户无法登录。",
      "accent": "代理将如何在边界内解决。",
      "lede": "这是 Perimeter 发展方向的示例，不是真实运行的记录。脱敏、限定范围的批准以及审计记录均在计划中。",
      "stepsLabel": "场景分步说明",
      "artAlt": "夜晚，拖船停靠在一间小码头办公室旁，办公室亮着一扇窗，船栏上摊着一本打开的航海日志。",
      "steps": {
        "ask": {
          "title": "你向代理提问",
          "text": "客户 4182 说无法登录。找出原因。"
        },
        "read": {
          "title": "它在自己的范围内读取",
          "text": "它可以读取账户表，并且只能读取该客户对应的那一行。"
        },
        "mask": {
          "title": "敏感值以脱敏形式到达",
          "text": "它看到账户在五次失败尝试后被锁定。电子邮件和电话号码以脱敏形式到达它这里。"
        },
        "request": {
          "title": "它请求一项更改",
          "text": "解锁账户 4182：一行、一个字段、15 分钟，并附上原因。"
        },
        "approve": {
          "title": "你批准",
          "text": "你会看到究竟要更改什么以及原因，然后批准。"
        },
        "run": {
          "title": "只执行那一项操作",
          "text": "解锁被执行。代理尝试的其他任何操作都会被拒绝。"
        },
        "audit": {
          "title": "有据可查",
          "text": "谁提出、谁批准、执行了什么、何时执行，都在一条审计记录中。"
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Perimeter 能承诺什么，",
      "accent": "又不能承诺什么。",
      "items": {
        "local": {
          "title": "本地 DataTug 不等于离线 AI",
          "text": "DataTug 在你的机器上运行，紧挨着你的数据。但你的代理所用的模型未必如此：除非你运行本地模型，否则代理读取的内容会发送给它的模型提供方。"
        },
        "before": {
          "title": "脱敏必须发生在代理之前",
          "text": "一旦某个值进入代理的上下文，就无法收回。这就是为什么 Perimeter 被设计为在发往代理的途中脱敏，而不是之后。"
        },
        "bypass": {
          "title": "只有代理无法绕开它时才有效",
          "text": "如果代理同时拥有数据库密码、环境中的连接字符串或通往数据的其他途径，Perimeter 就无法阻止它。请把 DataTug 交给你的代理，而不是你的凭据。"
        },
        "today": {
          "title": "今天已可用的部分",
          "text": "默认只读访问、精确到表的读取允许列表，以及由 CLI 自身应用的本地访问策略。这些策略能让诚实的代理保持在范围之内，但不能抵御可以运行其他命令的代理。"
        }
      },
      "docs": "文档中的访问策略",
      "mcpDocs": "本地 MCP 设置与隐私"
    },
    "closing": {
      "title": "从一个数据库开始。",
      "accent": "钥匙留在自己手中。",
      "text": "你的代理会设置 DataTug CLI 和技能，说明 Perimeter 今天能在你的机器上做什么，并在每次更改前征求你的同意。",
      "pricing": "查看方案与定价"
    }
  },

  "start": {
    "id": "start",
    "title": "先体验一下。",
    "accent": "确信之后再安装。",
    "live": {
      "lede": "演示无需账户，也无需安装。提出一个问题，以表格和图表查看答案，并打开其背后的步骤。",
      "ask": {
        "name": "提问",
        "text": "在实时演示中运行一个问题，无需注册。"
      }
    },
    "preview": {
      "lede": "实时演示正在开发中。今天你可以在此页面走一遍原型，或安装 CLI 自行运行真实查询。",
      "ask": {
        "name": "提问",
        "text": "即将推出：在实时演示中运行一个问题，无需注册。今天：本页面上的原型。"
      }
    },
    "install": "安装 CLI",
    "docs": "阅读文档",
    "journeyTitle": "接下来会发生什么",
    "journey": {
      "inspect": {
        "name": "检查",
        "text": "打开调查的任一步骤，以表格和图表查看结果。"
      },
      "keep": {
        "name": "保留",
        "text": "保留调查、克隆演示项目以及连接你自己的数据都已在计划中。"
      }
    },
    "free": "CLI 在 Free 计划限额内可免费用于个人和商业用途。",
    "freeLink": "查看定价",
    "skills": "AI 技能是开源的（MIT）。",
    "skillsLink": "GitHub 上的技能"
  }
};

export { zhCn as 'zh-cn', zhCn };
