import type { Dict } from './en';

export const zhCn: Dict = {
  "meta": {
    "title": "一次查询多个数据库 — DataTug",
    "description": "一次查询多个数据库，并在数据库之间连接数据。DataTug 是面向 SQL、文件和 API 的数据探索工具，可在浏览器或终端里把问题留在同一个项目中。个人项目和公开项目可以免费开始，演示无需注册。它把分散在不同系统里的问题收成同一次可以复查的查询。下次调查时还可以沿用同一个问题。",
    "notFoundTitle": "页面未找到",
    "notFoundHeading": "该页面不存在。",
    "notFoundText": "链接可能已失效或页面已被移动。一切始于首页。",
    "notFoundHome": "返回 DataTug 首页",
    "notFoundApp": "打开应用"
  },
  "chrome": {
    "homeLabel": "DataTug 首页",
    "tagline": "深度发掘数据潜能",
    "nav": {
      "features": "功能特性",
      "waysToUse": "使用方式",
      "knowledgeGraph": "知识图谱",
      "pricing": "价格方案",
      "docs": "文档",
      "github": "GitHub ↗"
    },
    "mainNav": "主导航",
    "mobileNav": "移动端导航",
    "openMenu": "打开菜单",
    "signIn": "登录",
    "getStarted": "立即开始",
    "language": "切换语言",
    "homeInRussian": "俄语 (首页)",
    "englishOnly": "(英文)",
    "englishOnlyCompact": "EN",
    "englishOnlyLabel": "(英文页面)"
  },
  "footer": {
    "datatug": {
      "title": "DataTug",
      "features": "功能特性",
      "waysToUse": "使用方式",
      "knowledgeGraph": "知识图谱",
      "ai": "AI 与 DataTug ↗",
      "github": "GitHub ↗"
    },
    "resources": {
      "title": "资源",
      "docs": "文档",
      "painPoints": "痛点",
      "underTheHood": "技术内幕",
      "install": "安装 CLI",
      "compare": "产品对比",
      "pricing": "价格方案"
    },
    "ecosystem": {
      "title": "生态系统",
      "builtWith": "技术构建",
      "dalgo": "DALgo ↗",
      "app": "打开应用 ↗",
      "github": "GitHub ↗"
    },
    "legal": {
      "title": "法律信息",
      "privacy": "隐私政策",
      "terms": "服务条款"
    },
    "copyright": "© {year} DataTug。倾心构建。",
    "poweredBy": {
      "prefix": "技术支持：",
      "name": "DALgo",
      "label": "采用 DALgo（Go 语言数据库抽象层）提供支持"
    }
  },
  "home": {
    "hero": {
      "title": [
        "一次查询",
        "多个",
        "数据库。"
      ],
      "intro": "DataTug 是数据探索工具：一次查询多个数据库，并在数据库之间连接数据。SQL、文件和 API 留在同一个项目里，可在浏览器或命令行中使用。",
      "benefits": [
        "连接任意数据源",
        "秒级完成数据关联",
        "AI 驱动的深度洞察",
        "支持云端或私有部署"
      ],
      "tryDemo": "探索演示项目",
      "openApp": "打开 DataTug", "openWebUi": "打开 DataTug Web UI", "subtitle": "一键自动关联——按含义，无需 ON 子句。", "vision": "借助 AI，构建你的含义图谱。",
      "fine": [
        "演示免注册体验",
        "个人与开源公开项目完全免费"
      ],
      "installCli": "或安装 CLI",
      "scribble": [
        "任意数据。",
        "探索之旅。 ↙"
      ],
      "illustrationNote": "产品界面示意",
      "illustrationLink": "进入真实演示项目"
    },
    "window": {
      "label": "包含数据源、查询编辑器、结果集、AI 助手和图表的 DataTug 界面展示",
      "workspace": "我的工作区",
      "sources": {
        "title": "数据源",
        "connect": "连接",
        "search": "搜索数据源...",
        "local": "本地",
        "cloud": "云端",
        "apis": "API",
        "files": "CSV / 文件"
      },
      "tabs": [
        "查询",
        "结果",
        "图表",
        "AI 对话",
        "架构"
      ],
      "run": "运行",
      "queryComment": "按国家统计的客户总消费排行",
      "resultTabs": [
        "表格",
        "图表",
        "摘要",
        "洞察"
      ],
      "columns": [
        "#",
        "国家",
        "发票数",
        "总消费额"
      ],
      "foot": "{n, plural, other {{n} 行}} ({s}秒)",
      "openTab": "↗ 在新标签页中打开",
      "ai": {
        "title": "✦ AI 助手",
        "question": "展示按国家统计的客户总消费排行",
        "found": "已找到 10 个国家。你还可以：",
        "actions": [
          "按城市细分",
          "查看月度趋势",
          "生成可视化图表"
        ],
        "followUp": "继续提问...",
        "chartTabs": [
          "柱状图",
          "饼图",
          "地图"
        ]
      }
    },
    "sources": {
      "title": "连接您已在使用的数据源",
      "worksToday": "现已支持",
      "comingSoon": "即将支持",
      "details": "查看各数据源的支持情况",
      "http": "REST API"
    },
    "pricingActions": "方案操作",
    "pricing": {
      "title": "免费探索体验。随业务增长选用云端方案。",
      "body": "通过本地 CLI 免费上手。为个人及团队对比云端方案。可接入你自有的 AI 服务商，或直接选用开箱即用的托管 AI。",
      "month": " / 月",
      "priceFormat": "{currency}{amount}",
      "businessFormat": "{price}{month} {usage}"
    },
    "ask": {
      "title": "用日常语言自然提问。",
      "text": "挑选一个关于 Chinook 唱片店的问题，或输入你自己的问题。DataTug 会自动规划查询、跨源执行，并展现回答背后的完整数据依据。",
      "scribble": "选择一个问题 ↝",
      "previewNote": "实时演示已在 DataTug.app 上线。点击按钮免注册直接体验演示项目。"
    },
    "explore": {
      "title": "探索。关联。发现。",
      "text": "直观的可视化工具、智能的关联建议与强大的查询语言 (TugQL)，让你即使面对结构迥异的不同系统，也能轻松建立数据连接、挖掘全新洞察。",
      "seeHow": "查看工作原理",
      "joinScribble": [
        "拖拽即可关联",
        "或由 DataTug",
        "智能建议 ↝"
      ],
      "diagramLabel": "Customer、Invoice、InvoiceLine 表连接至 Country、Track 与 Genre 表的数据拓扑",
      "rows": "{n, plural, other {{shown} 行}}",
      "lift": {
        "title": "繁重的数据工作交由 DataTug 处理",
        "items": [
          "自动推荐表连接与关联查找",
          "实时预览数据与关系拓扑",
          "在表格、图表与明细间自如切换",
          "获取 AI 提取的关键洞察与操作建议",
          "保存、分享并重复利用查询资产"
        ]
      },
      "decisionScribble": [
        "从纷繁数据",
        "到清晰决策。 ↶"
      ]
    },
    "features": [
      {
        "title": "连接",
        "body": "涵盖数据库、文件、API 以及主流云服务。"
      },
      {
        "title": "探索",
        "body": "浏览数据、查看架构定义并挖掘潜在关联。"
      },
      {
        "title": "查询",
        "body": "支持可视化构建器或 TugQL。筛选、关联与聚合。"
      },
      {
        "title": "分析",
        "body": "统计图表、汇总视图与异常值自动识别。"
      },
      {
        "title": "AI 对话",
        "body": "自由提问、获取数据洞察并自动生成查询。"
      },
      {
        "title": "协作",
        "body": "保存查询、打标签并与团队成员共享协同。"
      }
    ],
    "featuresLink": "探索全部功能特性",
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
      "label": "DataTug 可视化查询构建器展示：包含数据浏览器、关联的 Customer 与 Invoice 表、结果和 Context Bag",
      "explorer": {
        "title": "数据浏览器",
        "search": "搜索数据表...",
        "tables": "数据表"
      },
      "builder": {
        "title": "查询构建器",
        "joinType": "连接类型",
        "innerJoin": "内连接 (Inner join)",
        "on": "关联字段",
        "addCondition": "＋ 添加过滤条件",
        "scribble": "可视化构建查询... ↘",
        "options": [
          {
            "label": "选择列",
            "value": "已选 4 列"
          },
          {
            "label": "过滤条件",
            "value": "0 项条件"
          },
          {
            "label": "分组依据",
            "value": "1 个字段"
          },
          {
            "label": "排序方式",
            "value": "总额 降序"
          }
        ],
        "preview": "预览结果",
        "runQuery": "执行查询",
        "save": "保存"
      },
      "output": {
        "tabs": [
          "结果集",
          "图表",
          "洞察"
        ],
        "columns": [
          "#",
          "客户",
          "国家",
          "总额"
        ],
        "foot": "{n, plural, other {{n} 行}} ({s}秒)"
      },
      "context": {
        "title": "Context Bag",
        "items": [
          "Chinook (SQLite)",
          "Customer (已过滤)",
          "近 30 天发票",
          "高价值客户",
          "关联建议: Country"
        ],
        "scribble": [
          "留存核心",
          "关键信息 ↶"
        ]
      }
    },
    "introVideo": {
      "title": "观看 1 分钟快速介绍",
      "close": "关闭视频",
      "play": "播放 DataTug 简介视频",
      "player": "DataTug 视频介绍",
      "all": "全部视频",
      "short": "时间紧？30 秒看完"
    },
    "exploreVideo": {
      "title": "观看：我们在哪里卖得不够？",
      "play": "播放人均销售额讲解视频",
      "player": "我们在哪里卖得不够？— DataTug 讲解视频"
    },
    "sourcesVideo": {
      "title": "观看：任何技术栈，同一个港湾",
      "play": "播放视频：DataTug 支持你已在使用的数据库",
      "player": "任何技术栈，同一个港湾 — DataTug 视频"
    },
    "meaningGraph": {
      "eyebrow": "含义，与 MeaningGraph.I/O 一起",
      "title": [
        "你的数据，",
        "自带含义。"
      ],
      "text": "MeaningGraph.I/O 是一个开放的共享含义注册表——Country、Order、Customer——人、工具和 AI 智能体都能读取。DataTug 出发点相同：只需为一列赋予一次含义，就能按含义而不是列名恰好叫什么，在你的各个数据库之间追踪相关记录。把 DataTug 连接到 MeaningGraph 注册表是下一步。",
      "points": [
        "直接在结果表格中，把一列映射到它的含义",
        "按含义跨数据源追踪相关记录",
        "下一步：在 DataTug 中查找并共享 MeaningGraph 注册表里的含义"
      ],
      "link": "了解 MeaningGraph.I/O",
      "film": {
        "title": "数字意味着什么",
        "play": "播放 MeaningGraph.I/O 介绍短片",
        "player": "MeaningGraph.I/O 介绍短片"
      }
    },
    "aiInvite": {
      "eyebrow": "AI 与 DataTug",
      "title": [
        "能真正理解业务数据的 AI。",
        "专为 AI 时代打造的 DataTug。"
      ],
      "text": "直接使用 DataTug 内置的 AI 对话，或通过 Claude Code 技能为你的代码 Agent 赋予 DataTug 能力。更深层的语义图谱融合正在推进中。",
      "link": "这项探索值得拥有专属空间。前往探索",
      "destination": "DataTug.ai ↗",
      "seeAi": "体验 DataTug 与 AI 的融合",
      "integrations": "Agent 技能集成",
      "art": [
        "人类 ＋ AI",
        "↗ 一张共享地图"
      ]
    },
    "incidentius": {
      "title": "故障揭示系统真相。将其沉淀为经验。",
      "text": "线上事故是系统与数据暴露出真实问题的关键时刻。DataTug 助你在排障中快速探查，Incidentius 则保存故障全貌、排查证据与最终方案，让每一次教训都转化为长期资产。",
      "visit": "访问 Incidentius.com",
      "status": "建设进度",
      "rows": [
        {
          "what": "Incidentius 官方网站",
          "state": "已上线"
        },
        {
          "what": "事故排查工作区",
          "state": "开发中"
        },
        {
          "what": "DataTug 深度集成",
          "state": "规划中"
        }
      ]
    },
    "proof": {
      "sources": {
        "label": "CLI 当前已支持接入的数据源类型"
      },
      "tugql": {
        "value": "1",
        "label": "轻量且可移植的查询语言 TugQL"
      },
      "licence": {
        "value": "免费 CLI",
        "label": "支持个人及商业使用，尊享免费额度"
      },
      "quote": "汇聚孤岛数据，将模糊疑问转化为清晰有力的下一步决策。"
    },
    "underTheHood": {
      "eyebrow": "DataTug 运行架构",
      "title": "技术内幕",
      "text": "支撑 DataTug 稳定可靠的工程架构、开源标准与技术抉择。",
      "all": "查阅所有技术工程文章",
      "read": "阅读文章",
      "tools": {
        "kicker": "研发工程流程 · 开源生态",
        "title": "打造 DataTug 过程中所自研的工具矩阵",
        "text": "从需求提出到代码落地：我们如何拥抱开源生态并向开发者社区反哺工程工具。"
      },
      "storage": {
        "kicker": "存储机制 · 持续演进的架构",
        "title": "为何 DataTug 选择 OVDB 作为运行时工作上下文",
        "text": "解析我们如何结合本地 SQLite 与托管 Firestore 妥善管理会话、Context Bag 及执行记录。"
      }
    },
    "etl": {
      "kicker": "ETL 管道",
      "title": "构建管道，在你自己的数据库上运行。",
      "text": "客户在 PostgreSQL 中，订单在 CSV 导出文件中：清洗、连接、汇总，并把结果保存为数据集，无需编写胶水代码。管道由开放的 OpenFlange 构件组成。DataTug CLI 自 v0.162.0 起即可运行这些管道；可视化设计器正在开发中。",
      "steps": [
        {
          "title": "提取",
          "text": "以你的数据库作为数据源"
        },
        {
          "title": "转换",
          "text": "用 SQL、R、Python 或 Starlark 编写的构件"
        },
        {
          "title": "加载",
          "text": "结果保存为 DuckDB 中的数据集"
        }
      ],
      "link": "了解 DataTug 中的 ETL"
    },
    "closing": {
      "title": "准备好深度发掘你的数据价值了吗？",
      "text": "加入众多正在使用 DataTug 探索、分析与构建系统的专业团队。",
      "getStarted": "免费体验",
      "docs": "查阅文档",
      "local": "更喜欢本地运行？安装 CLI →",
      "search": {
        "label": "发现公开 DataTug 项目",
        "badge": "即将开放",
        "placeholder": "搜索公开项目",
        "button": "搜索 →"
      }
    }
  }
};
export { zhCn as 'zh-cn' };
