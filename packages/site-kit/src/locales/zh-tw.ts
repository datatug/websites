import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const zhtw: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "跳至主要內容",
    "primaryNav": "主導航",
    "menuOpen": "打開選單",
    "menuClose": "關閉選單",
    "themeToDark": "切換至深色模式",
    "themeToLight": "切換至淺色模式",
    "language": "切換語言",
    "doors": {
      "io": "平台",
      "ai": "AI",
      "app": "應用",
      "docs": "文件",
      "pricing": "價格"
    },
    "skills": "技能",
    "perimeter": "Perimeter",
    "getStarted": "開始使用"
  },
  "github": {
    "star": "在 GitHub 上加星",
    "stars": "星標",
    "dismiss": "關閉"
  },
  "footer": {
    "tagline": "複雜數據，從容互動。",
    "product": "DataTug",
    "ecosystem": "生態系統",
    "resources": "資源",
    "legal": "法律條款",
    "install": "安裝 CLI",
    "docs": "文件",
    "skills": "技能外掛",
    "github": "GitHub",
    "privacy": "隱私權政策",
    "terms": "服務條款",
    "note": "精心打造。",
    "languages": "語言"
  },
  "analytics": {
    "label": "數據分析設定",
    "text": "我們希望使用 Google Analytics 計算造訪次數並瞭解哪些頁面有所幫助。僅在您同意後才會設置 Cookie。",
    "accept": "同意分析",
    "reject": "拒絕",
    "privacy": "隱私權聲明",
    "choices": "分析偏好設定"
  },
  "status": {
    "available": "可用",
    "preview": "預覽",
    "in-development": "開發中",
    "planned": "規劃中",
    "exploring": "評估中",
    "concept": "概念"
  },
  "statusTitle": "狀態",
  "platform": {
    "id": "platform",
    "title": "統一平台，",
    "accent": "三種使用方式。",
    "lede": "在瀏覽器中瀏覽與對話，在終端機中高效操作，或連接 AI 代理。各項功能的當前狀態如下所示。",
    "label": "DataTug 核心組成",
    "statusLabel": "狀態",
    "mcpGuide": "設定 MCP 與資源瀏覽器 →",
    "whole": {
      "label": "完整平台：",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "在瀏覽器中探索、查詢資料並與 AI 展開對話。",
        "chips": [
          "Web 應用",
          "AI 對話",
          "代管 AI"
        ]
      },
      "terminal": {
        "name": "終端機 UI 與 CLI",
        "line": "瀏覽專案、執行 TugQL、使用 AI 對話或編寫自動化腳本。",
        "chips": [
          "終端機應用",
          "AI 對話",
          "代管 AI"
        ]
      },
      "agent": {
        "name": "整合至 AI 代理",
        "line": "在 Claude Code 中使用技能、串接 MCP 工具或在 MCP Apps 瀏覽器中檢視結果。",
        "chips": [
          "技能外掛",
          "MCP 伺服器",
          "MCP Apps 瀏覽器"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "來自結構定義",
      "blurb": "由資料庫本身宣告：欄位型別、主外鍵、條件約束。"
    },
    "declared": {
      "name": "顯式宣告",
      "blurb": "由人工定義或來源於 API 介面文件。"
    },
    "confirmed": {
      "name": "人工確認",
      "blurb": "經過團隊成員核對與核准。"
    },
    "verified": {
      "name": "已驗證",
      "blurb": "透過真實資料進行確定性核驗。"
    },
    "observed": {
      "name": "運行中觀測",
      "blurb": "在實際查詢和資料瀏覽中反覆出現。"
    },
    "inferred": {
      "name": "資料推斷",
      "blurb": "根據資料分佈與模式推斷得出。"
    },
    "ai": {
      "name": "AI 建議",
      "blurb": "由模型推導建議，仍需核實。"
    },
    "hypothesis": {
      "name": "假設",
      "blurb": "有待測試的推測，絕不默認複用。"
    }
  },
  "tiers": {
    "authoritative": {
      "name": "權威",
      "blurb": "無需再次確認即可直接複用。"
    },
    "corroborated": {
      "name": "確證",
      "blurb": "複用時附帶相關事實依據。"
    },
    "suggested": {
      "name": "建議",
      "blurb": "僅作參考展示，絕不盲目信任。"
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "調查與認知",
      "blurb": "您與 AI 協同分析關聯資料的工作空間。"
    },
    "meaninggraph": {
      "job": "理解語意",
      "blurb": "欄位、取值與關聯關係的真實業務含義及其依據。"
    },
    "ovdb": {
      "job": "存取與共享",
      "blurb": "跨異質資料來源統一存取與發布資料的標準化方式。"
    },
    "ingitdb": {
      "job": "資料版本化與持久化",
      "blurb": "以 Git 可讀檔案管理參考資料與快照。"
    },
    "uibubbles": {
      "job": "互動與擴充",
      "blurb": "直接嵌入回答中的表格、圖表與資料探查器。"
    },
    "incidentius": {
      "job": "沉澱故障認知",
      "blurb": "保存故障現場與處置過程，使實戰經驗長期留存。"
    }
  },
  "ask": {
    "label": "提問 Chinook 音樂商店資料",
    "placeholder": "提出關於該資料的問題",
    "suggestions": "或從這些推薦問題開始",
    "empty": "請先輸入問題。",
    "live": {
      "cta": "向 DataTug 提問",
      "note": "直接在 DataTug.app 中打開帶有您問題的線上展示。無需註冊。",
      "bar": "線上展示，無需帳號"
    },
    "preview": {
      "cta": "查看 DataTug 如何回答",
      "note": "DataTug.app 線上展示正在開發中。目前打開調查原型。",
      "bar": "展示開發中"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "人均消費",
        "q": "按人口比例計算，哪些國家/地區的音樂消費最高？",
        "shows": "透過國家名稱對應表，將 Chinook 銷售資料與世界銀行人口資料連接。"
      },
      "jazz-artists": {
        "label": "爵士樂受眾",
        "q": "購買爵士樂的顧客中最喜歡哪些藝術家？",
        "shows": "精準選擇相關資料表和關聯路徑，在遇到不確定項時向您詢問確認。"
      },
      "customer-artist-path": {
        "label": "資料關聯探查",
        "q": "在這份資料中，顧客與藝術家之間是如何關聯的？",
        "shows": "解析 Customer、Invoice、InvoiceLine、Track、Album、Artist 路徑及每層關係的含義。"
      }
    },
    "answer": {
      "label": "回答預覽",
      "title": "每百萬人消費額",
      "unit": "美元 / 每百萬人",
      "realBadge": "真實展示運行",
      "preparedBadge": "預備圖解",
      "insight": "美國總消費最高，但人均消費排在第 {rank} 位。",
      "jazzTitle": "最受爵士樂買家喜愛的藝術家",
      "jazzUnit": "位顧客",
      "pathTitle": "從顧客到藝術家的路徑",
      "pathLinks": [
        "建立",
        "包含",
        "對應",
        "歸屬於",
        "創作者為"
      ]
    }
  },
  "countries": {
    "IRL": "愛爾蘭",
    "CZE": "捷克",
    "FIN": "芬蘭",
    "CAN": "加拿大",
    "PRT": "葡萄牙",
    "NOR": "挪威",
    "DNK": "丹麥",
    "HUN": "匈牙利",
    "AUT": "奧地利",
    "SWE": "瑞典",
    "BEL": "比利時",
    "FRA": "法國",
    "CHL": "智利",
    "NLD": "荷蘭",
    "DEU": "德國",
    "GBR": "英國",
    "USA": "美國",
    "AUS": "澳大利亞",
    "POL": "波蘭",
    "BRA": "巴西",
    "ARG": "阿根廷",
    "ESP": "西班牙",
    "ITA": "義大利",
    "IND": "印度"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "快速演進中",
    "title": "誰能存取你的資料，",
    "accent": "又是為什麼？",
    "lede": {
      "app": "資料存取權限分散在資料庫授權、群組和角色之中，沒有人能看到全貌。Perimeter 把這些集中到一處，就在你用 DataTug 探索的資料旁邊。",
      "ai": "在更多人和 AI 代理查詢你的資料之前，你需要知道誰能存取它。Perimeter 呈現全貌，讓存取權限經過決策與稽核，而不是靠猜。",
      "io": "Perimeter 是涵蓋你所有資料庫的統一存取視圖：以直接授權、群組和資料庫原生角色建構，並記錄每一次臨時授權與每一個操作。"
    },
    "pointsLabel": "Perimeter 的用途",
    "points": [
      "查看誰能存取哪些資料以及原因：直接授權、群組和資料庫原生角色。",
      "經核准授予臨時存取權限。",
      "稽核誰在何時做了什麼。"
    ],
    "film": {
      "title": "觀看 Perimeter 影片",
      "play": "播放 DataTug Perimeter 影片",
      "player": "DataTug Perimeter 影片",
      "close": "關閉影片"
    },
    "shortFilm": {
      "title": "觀看精簡版",
      "play": "播放 DataTug Perimeter 短片",
      "player": "DataTug Perimeter 短片"
    },
    "agentsFilm": {
      "title": "觀看關於 AI 代理的影片",
      "play": "播放關於 AI 代理與你的資料庫的 DataTug 影片",
      "player": "關於 AI 代理的 DataTug 影片"
    },
    "status": "Perimeter 正在快速演進，完整功能即將推出。",
    "inEnglish": "影片為英文。",
    "englishOnly": "(英文)",
    "videos": "所有 DataTug 影片"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "多租戶資料核對",
    "title": "一個應用，多個資料庫。",
    "accent": "它們還一致嗎？",
    "lede": "許多公司把一個應用部署成多個資料庫：每個工廠、地區或租戶一個，並且各有正式與測試副本。DataTug 能辨識出它們共用同一個資料模型，一次掃描即可在所有資料庫之間核對同一個資料集，並把預期內的差異與意外差異區分開來。",
    "caption": "五座工廠的正式資料庫",
    "datasetHeader": "資料",
    "instance": "工廠 {name}",
    "rows": [
      {
        "name": "國家",
        "rule": "必須一致"
      },
      {
        "name": "貨幣",
        "rule": "必須一致"
      },
      {
        "name": "本地價格",
        "rule": "允許不同"
      }
    ],
    "cells": {
      "same": "一致",
      "unexpected": "意外差異",
      "expected": "預期差異",
      "inconclusive": "無法判定"
    },
    "finding": "工廠 C 與眾不同：它的國家清單裡法國的貨幣是 FRF，而 A、B、D 寫的是 EUR。工廠 E 無法讀取，因此結果是「無法判定」，絕不會算作「一致」。",
    "pointsLabel": "資料核對能做什麼",
    "points": [
      "用規則說明哪些資料必須一致：國家、貨幣等參考資料在所有地方都必須一致，而本地價格可以刻意不同。AI 可以建議規則，但只有在你確認後才會生效。",
      "看出哪個實例是離群者，再深入到具體記錄與欄位。可以與你指定為權威的實例比較，也可以查看各實例如何分組，而不預設多數就是正確的。",
      "每個資料庫都在 DataTug Perimeter、以你自己的權限讀取。你無法讀取的資料庫會被回報為「無法判定」，絕不會算作「一致」。",
      "唯讀：DataTug 找出並解釋差異，從不修改你的資料。可將規則儲存為依排程執行的 Check。"
    ],
    "cliLabel": "即將登陸 CLI"
  }
};
