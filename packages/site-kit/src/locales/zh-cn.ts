import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const zhcn: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "跳至主要内容",
    "primaryNav": "主导航",
    "menuOpen": "打开菜单",
    "menuClose": "关闭菜单",
    "themeToDark": "切换至深色模式",
    "themeToLight": "切换至浅色模式",
    "language": "切换语言",
    "doors": {
      "io": "平台",
      "ai": "AI",
      "app": "应用",
      "docs": "文档",
      "pricing": "价格"
    },
    "skills": "技能",
    "perimeter": "Perimeter",
    "getStarted": "开始使用"
  },
  "github": {
    "star": "在 GitHub 上点星",
    "stars": "星标",
    "dismiss": "关闭"
  },
  "footer": {
    "tagline": "复杂数据，从容交互。",
    "product": "DataTug",
    "ecosystem": "生态系统",
    "resources": "资源",
    "legal": "法律条款",
    "install": "安装 CLI",
    "docs": "文档",
    "skills": "技能插件",
    "github": "GitHub",
    "privacy": "隐私政策",
    "terms": "服务条款",
    "note": "精心打造。",
    "languages": "语言"
  },
  "analytics": {
    "label": "分析设置",
    "text": "我们希望使用 Google Analytics 统计访问量并了解哪些页面更有帮助。仅在您同意后才会设置 Cookie。",
    "accept": "同意分析",
    "reject": "拒绝",
    "privacy": "隐私声明",
    "choices": "分析选项"
  },
  "status": {
    "available": "可用",
    "preview": "预览",
    "in-development": "开发中",
    "planned": "计划中",
    "exploring": "评估中",
    "concept": "概念"
  },
  "statusTitle": "状态",
  "platform": {
    "id": "platform",
    "title": "统一平台，",
    "accent": "三种使用方式。",
    "lede": "在浏览器中浏览与对话，在终端中高效操作，或连接 AI 智能体。各项功能的当前状态如下所示。",
    "label": "DataTug 核心组成",
    "statusLabel": "状态",
    "mcpGuide": "配置 MCP 与资源浏览器 →",
    "whole": {
      "label": "完整平台：",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "在浏览器中探索、查询数据并与 AI 展开对话。",
        "chips": [
          "Web 应用",
          "AI 对话",
          "托管 AI"
        ]
      },
      "terminal": {
        "name": "终端 UI 与 CLI",
        "line": "浏览项目、执行 TugQL、使用 AI 对话或编写自动化脚本。",
        "chips": [
          "终端应用",
          "AI 对话",
          "托管 AI"
        ]
      },
      "agent": {
        "name": "集成到 AI 智能体",
        "line": "在 Claude Code 中使用技能、接入 MCP 工具或在 MCP Apps 浏览器中检查结果。",
        "chips": [
          "技能插件",
          "MCP 服务端",
          "MCP Apps 浏览器"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "来自结构定义",
      "blurb": "由数据库本身声明：字段类型、主外键、约束。"
    },
    "declared": {
      "name": "显式声明",
      "blurb": "由人工定义或来源于 API 接口文档。"
    },
    "confirmed": {
      "name": "人工确认",
      "blurb": "经过团队成员核对与批准。"
    },
    "verified": {
      "name": "已验证",
      "blurb": "通过真实数据进行确定性核验。"
    },
    "observed": {
      "name": "运行中观测",
      "blurb": "在实际查询和数据浏览中反复出现。"
    },
    "inferred": {
      "name": "数据推断",
      "blurb": "根据数据分布与模式推断得出。"
    },
    "ai": {
      "name": "AI 建议",
      "blurb": "由模型推导建议，仍需核实。"
    },
    "hypothesis": {
      "name": "假设",
      "blurb": "有待测试的推测，绝不静默复用。"
    }
  },
  "tiers": {
    "authoritative": {
      "name": "权威",
      "blurb": "无需再次确认即可直接复用。"
    },
    "corroborated": {
      "name": "确证",
      "blurb": "复用时附带相关事实依据。"
    },
    "suggested": {
      "name": "建议",
      "blurb": "仅作参考展示，绝不盲目信任。"
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "调查与认知",
      "blurb": "您与 AI 协同分析关联数据的工作空间。"
    },
    "meaninggraph": {
      "job": "理解语义",
      "blurb": "字段、取值与关联关系的真实业务含义及其依据。"
    },
    "ovdb": {
      "job": "访问与共享",
      "blurb": "跨异构数据源统一访问与发布数据的标准化方式。"
    },
    "ingitdb": {
      "job": "数据版本化与持久化",
      "blurb": "以 Git 可读文件管理参考数据与快照。"
    },
    "uibubbles": {
      "job": "交互与扩展",
      "blurb": "直接嵌入问答中的表格、图表与数据探查器。"
    },
    "incidentius": {
      "job": "沉淀故障认知",
      "blurb": "保存故障现场与处置过程，使实战经验长期留存。"
    }
  },
  "ask": {
    "label": "提问 Chinook 音乐商店数据",
    "placeholder": "提出关于该数据的问题",
    "suggestions": "或从这些推荐问题开始",
    "empty": "请先输入问题。",
    "live": {
      "cta": "向 DataTug 提问",
      "note": "直接在 DataTug.app 中打开带有您问题的在线演示。无需注册。",
      "bar": "在线演示，无需账号"
    },
    "preview": {
      "cta": "查看 DataTug 如何回答",
      "note": "DataTug.app 在线演示正在开发中。当前打开调查原型。",
      "bar": "演示开发中"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "人均消费",
        "q": "按人口比例计算，哪些国家/地区的音乐消费最高？",
        "shows": "通过国家名称映射表，将 Chinook 销售数据与世界银行人口数据连接。"
      },
      "jazz-artists": {
        "label": "爵士乐受众",
        "q": "购买爵士乐的顾客中最喜欢哪些艺术家？",
        "shows": "精准选择相关表和关联路径，在遇到不确定项时向您询问确认。"
      },
      "customer-artist-path": {
        "label": "数据关联探查",
        "q": "在这份数据中，顾客与艺术家之间是如何关联的？",
        "shows": "解析 Customer、Invoice、InvoiceLine、Track、Album、Artist 路径及每层关系的含义。"
      }
    },
    "answer": {
      "label": "回答预览",
      "title": "每百万人消费额",
      "unit": "美元 / 每百万人",
      "realBadge": "真实演示运行",
      "preparedBadge": "预备图解",
      "insight": "美国总消费最高，但人均消费排在第 {rank} 位。",
      "jazzTitle": "最受爵士乐买家喜爱的艺术家",
      "jazzUnit": "位顾客",
      "pathTitle": "从顾客到艺术家的路径",
      "pathLinks": [
        "创建",
        "包含",
        "对应",
        "归属于",
        "创作者为"
      ]
    }
  },
  "countries": {
    "IRL": "爱尔兰",
    "CZE": "捷克",
    "FIN": "芬兰",
    "CAN": "加拿大",
    "PRT": "葡萄牙",
    "NOR": "挪威",
    "DNK": "丹麦",
    "HUN": "匈牙利",
    "AUT": "奥地利",
    "SWE": "瑞典",
    "BEL": "比利时",
    "FRA": "法国",
    "CHL": "智利",
    "NLD": "荷兰",
    "DEU": "德国",
    "GBR": "英国",
    "USA": "美国",
    "AUS": "澳大利亚",
    "POL": "波兰",
    "BRA": "巴西",
    "ARG": "阿根廷",
    "ESP": "西班牙",
    "ITA": "意大利",
    "IND": "印度"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "快速演进中",
    "title": "谁能访问你的数据，",
    "accent": "又是为什么？",
    "lede": {
      "app": "数据访问权限分散在数据库授权、组和角色之中，没有人能看到全貌。Perimeter 把这些集中到一处，就在你用 DataTug 探索的数据旁边。",
      "ai": "在更多人和 AI 智能体查询你的数据之前，你需要知道谁能访问它。Perimeter 呈现全貌，让访问权限经过决策和审计，而不是靠猜。",
      "io": "Perimeter 是覆盖你所有数据库的统一访问视图：基于直接授权、组和数据库原生角色构建，并记录每一次临时授权和每一个操作。"
    },
    "pointsLabel": "Perimeter 的用途",
    "points": [
      "查看谁能访问哪些数据以及原因：直接授权、组和数据库原生角色。",
      "经审批授予临时访问权限。",
      "审计谁在何时做了什么。"
    ],
    "film": {
      "title": "观看 Perimeter 视频",
      "play": "播放 DataTug Perimeter 视频",
      "player": "DataTug Perimeter 视频",
      "close": "关闭视频"
    },
    "shortFilm": {
      "title": "观看简短版",
      "play": "播放 DataTug Perimeter 短片",
      "player": "DataTug Perimeter 短片"
    },
    "agentsFilm": {
      "title": "观看关于 AI 智能体的视频",
      "play": "播放关于 AI 智能体与你的数据库的 DataTug 视频",
      "player": "关于 AI 智能体的 DataTug 视频"
    },
    "status": "Perimeter 正在快速演进，完整功能即将推出。",
    "inEnglish": "视频为英文。",
    "englishOnly": "(英文)",
    "videos": "所有 DataTug 视频"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "多租户数据核对",
    "title": "一个应用，多个数据库。",
    "accent": "它们还一致吗？",
    "lede": "许多公司把一个应用部署成多个数据库：每个工厂、地区或租户一个，并且各有生产和测试副本。DataTug 能识别出它们共享同一个数据模型，一次遍历即可在所有数据库之间核对同一个数据集，并把预期内的差异与意外差异区分开来。",
    "caption": "五家工厂的生产数据库",
    "datasetHeader": "数据",
    "instance": "工厂 {name}",
    "rows": [
      {
        "name": "国家",
        "rule": "必须一致"
      },
      {
        "name": "货币",
        "rule": "必须一致"
      },
      {
        "name": "本地价格",
        "rule": "允许不同"
      }
    ],
    "cells": {
      "same": "一致",
      "unexpected": "意外差异",
      "expected": "预期差异",
      "inconclusive": "无法判定"
    },
    "finding": "工厂 C 与众不同：它的国家列表里法国的货币是 FRF，而 A、B、D 写的是 EUR。工厂 E 无法读取，因此结果是“无法判定”，绝不会算作“一致”。",
    "pointsLabel": "数据核对能做什么",
    "points": [
      "用规则说明哪些数据必须一致：国家、货币等参考数据在所有地方都必须一致，而本地价格可以有意不同。AI 可以建议规则，但只有在你确认后才会生效。",
      "看出哪个实例是离群者，再深入到具体记录和字段。可以与你指定为权威的实例比较，也可以查看各实例如何分组，而不默认多数就是正确的。",
      "每个数据库都在 DataTug Perimeter、以你自己的权限读取。你无法读取的数据库会被报告为“无法判定”，绝不会算作“一致”。",
      "只读：DataTug 发现并解释差异，从不修改你的数据。可将规则保存为按计划运行的 Check。"
    ],
    "cliLabel": "即将登陆 CLI"
  }
};
