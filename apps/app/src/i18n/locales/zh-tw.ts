import type { Dict } from './en';

export const zhTw: Dict = {
  "meta": {
    "title": "一次查詢多個資料庫 — DataTug",
    "description": "一次查詢多個資料庫，並在資料庫之間連接資料。DataTug 是面向 SQL、檔案與 API 的資料探索工具，可在瀏覽器或終端機把問題留在同一個專案中。個人專案與公開專案可以免費開始，示範無需註冊。它把分散在不同系統裡的問題收成同一次可以複查的查詢。下次調查時還可以沿用同一個問題。",
    "notFoundTitle": "找不到頁面",
    "notFoundHeading": "此頁面不存在。",
    "notFoundText": "連結可能已過期或頁面已搬遷。一切探索始於首頁。",
    "notFoundHome": "返回 DataTug 首頁",
    "notFoundApp": "開啟應用程式"
  },
  "chrome": {
    "homeLabel": "DataTug 首頁",
    "tagline": "深度釋放資料潛能",
    "nav": {
      "features": "功能特色",
      "waysToUse": "使用方式",
      "knowledgeGraph": "知識圖譜",
      "pricing": "價格方案",
      "docs": "說明文件",
      "github": "GitHub ↗"
    },
    "mainNav": "主導覽",
    "mobileNav": "行動端導覽",
    "openMenu": "開啟選單",
    "signIn": "登入",
    "getStarted": "立即開始",
    "language": "切換語言",
    "homeInRussian": "俄語 (首頁)",
    "englishOnly": "(英文)",
    "englishOnlyCompact": "EN",
    "englishOnlyLabel": "(英文頁面)"
  },
  "footer": {
    "datatug": {
      "title": "DataTug",
      "features": "功能特色",
      "waysToUse": "使用方式",
      "knowledgeGraph": "知識圖譜",
      "ai": "AI 與 DataTug ↗",
      "github": "GitHub ↗"
    },
    "resources": {
      "title": "資源",
      "docs": "說明文件",
      "painPoints": "痛點",
      "underTheHood": "技術內幕",
      "install": "安裝 CLI",
      "compare": "產品比較",
      "pricing": "價格方案"
    },
    "ecosystem": {
      "title": "生態系",
      "builtWith": "技術構建",
      "dalgo": "DALgo ↗",
      "app": "開啟應用程式 ↗",
      "github": "GitHub ↗"
    },
    "legal": {
      "title": "法律資訊",
      "privacy": "隱私權政策",
      "terms": "服務條款"
    },
    "copyright": "© {year} DataTug。用心打造。",
    "poweredBy": {
      "prefix": "技術支援：",
      "name": "DALgo",
      "label": "採用 DALgo（Go 語言資料庫抽象層）提供支援"
    }
  },
  "home": {
    "hero": {
      "title": [
        "一次查詢",
        "多個",
        "資料庫。"
      ],
      "intro": "DataTug 是資料探索工具：一次查詢多個資料庫，並在資料庫之間連接資料。SQL、檔案與 API 留在同一個專案裡，可在瀏覽器或命令列中使用。",
      "benefits": [
        "連接任意資料來源",
        "數秒內完成跨源關聯",
        "AI 驅動的精準洞察",
        "支援雲端或自建託管"
      ],
      "tryDemo": "體驗示範專案",
      "openApp": "開啟 DataTug", "openWebUi": "開啟 DataTug Web UI", "subtitle": "一鍵自動關聯——依意義，不需 ON 子句。", "vision": "借助 AI，建立你的意義圖譜。",
      "fine": [
        "示範免註冊直接體驗",
        "個人與公開開源專案完全免費"
      ],
      "installCli": "或安裝 CLI",
      "scribble": [
        "任意資料。",
        "探索旅程。 ↙"
      ],
      "illustrationNote": "產品介面示意",
      "illustrationLink": "開啟真實示範專案"
    },
    "window": {
      "label": "包含資料來源、查詢編輯器、結果集、AI 助理與圖表的 DataTug 介面展示",
      "workspace": "我的工作區",
      "sources": {
        "title": "資料來源",
        "connect": "連接",
        "search": "搜尋資料來源...",
        "local": "本機",
        "cloud": "雲端",
        "apis": "API",
        "files": "CSV / 檔案"
      },
      "tabs": [
        "查詢",
        "結果",
        "圖表",
        "AI 對話",
        "結構"
      ],
      "run": "執行",
      "queryComment": "依國家統計的客戶總消費排名",
      "resultTabs": [
        "表格",
        "圖表",
        "摘要",
        "洞察"
      ],
      "columns": [
        "#",
        "國家",
        "發票數",
        "總消費額"
      ],
      "foot": "{n, plural, other {{n} 列}} ({s}秒)",
      "openTab": "↗ 在新分頁開啟",
      "ai": {
        "title": "✦ AI 助理",
        "question": "顯示依國家統計的客戶總消費排名",
        "found": "已找到 10 個國家。你還可以：",
        "actions": [
          "依城市細分",
          "查看每月趨勢",
          "產生圖表"
        ],
        "followUp": "進一步提問...",
        "chartTabs": [
          "長條圖",
          "圓餅圖",
          "地圖"
        ]
      }
    },
    "sources": {
      "title": "連接您已在使用的資料來源",
      "worksToday": "現已支援",
      "comingSoon": "即將支援",
      "details": "查看各資料來源的支援情況",
      "http": "REST API"
    },
    "pricingActions": "方案選項",
    "pricing": {
      "title": "免費探索體驗。隨需求規模選擇雲端方案。",
      "body": "從本機 CLI 免費起步。為個人及團隊評估雲端方案。可串接自有的 AI 模型服務商，或直接採用開箱即用的代管 AI。",
      "month": " / 月",
      "priceFormat": "{currency}{amount}",
      "businessFormat": "{price}{month} {usage}"
    },
    "ask": {
      "title": "以自然語言直接發問。",
      "text": "挑選一個關於 Chinook 唱片行的問題，或輸入你自己的問題。DataTug 將自動規劃查詢、跨源執行，並清晰呈現結論背後的數據佐證。",
      "scribble": "挑選一個問題 ↝",
      "previewNote": "即時示範已在 DataTug.app 上線。點擊按鈕免註冊即可體驗示範專案。"
    },
    "explore": {
      "title": "探索。關聯。發現。",
      "text": "直覺的視覺化工具、智慧的關聯建議與強大的查詢語言 (TugQL)，讓你在面對不同系統架構時，也能輕鬆串連資料、發掘全新洞見。",
      "seeHow": "了解運作原理",
      "joinScribble": [
        "拖曳即可關聯",
        "或交由 DataTug",
        "智慧推薦 ↝"
      ],
      "diagramLabel": "Customer、Invoice、InvoiceLine 表關聯至 Country、Track 與 Genre 表的資料拓撲",
      "rows": "{n, plural, other {{shown} 列}}",
      "lift": {
        "title": "繁複的資料工程交給 DataTug",
        "items": [
          "自動推薦表連接與資料查閱",
          "即時預覽資料與關聯拓撲",
          "在表格、圖表與明細視圖間自由切換",
          "獲取 AI 整理的深度洞察與後續行動建議",
          "儲存、分享並重複利用查詢流程"
        ]
      },
      "decisionScribble": [
        "從紛雜資料",
        "到精準決策。 ↶"
      ]
    },
    "features": [
      {
        "title": "連接",
        "body": "涵蓋資料庫、檔案、API 與主流雲端服務。"
      },
      {
        "title": "探索",
        "body": "瀏覽資料結構、檢視架構定義並找出關聯性。"
      },
      {
        "title": "查詢",
        "body": "視覺化建立器或 TugQL。篩選、關聯與聚合統計。"
      },
      {
        "title": "分析",
        "body": "統計圖表、資料摘要與異常值偵測。"
      },
      {
        "title": "AI 對話",
        "body": "自由提問、萃取資料洞察並自動產生查詢。"
      },
      {
        "title": "協作",
        "body": "儲存查詢、設定標籤並與團隊即時共享。"
      }
    ],
    "featuresLink": "探索所有功能特色",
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
      "label": "DataTug 視覺化查詢建立器展示：包含資料瀏覽器、關聯的 Customer 與 Invoice 表、結果和 Context Bag",
      "explorer": {
        "title": "資料瀏覽器",
        "search": "搜尋資料表...",
        "tables": "資料表"
      },
      "builder": {
        "title": "查詢建立器",
        "joinType": "連接類型",
        "innerJoin": "內連接 (Inner join)",
        "on": "關聯依據",
        "addCondition": "＋ 新增條件",
        "scribble": "視覺化建立查詢... ↘",
        "options": [
          {
            "label": "選取欄位",
            "value": "已選 4 個欄位"
          },
          {
            "label": "篩選條件",
            "value": "0 項條件"
          },
          {
            "label": "分組欄位",
            "value": "1 個欄位"
          },
          {
            "label": "排序方式",
            "value": "總額 遞減"
          }
        ],
        "preview": "預覽結果",
        "runQuery": "執行查詢",
        "save": "儲存"
      },
      "output": {
        "tabs": [
          "結果集",
          "圖表",
          "洞察"
        ],
        "columns": [
          "#",
          "客戶",
          "國家",
          "總額"
        ],
        "foot": "{n, plural, other {{n} 列}} ({s}秒)"
      },
      "context": {
        "title": "Context Bag",
        "items": [
          "Chinook (SQLite)",
          "Customer (已篩選)",
          "近 30 天發票",
          "高價值客戶",
          "關聯建議: Country"
        ],
        "scribble": [
          "留存核心",
          "重要資訊 ↶"
        ]
      }
    },
    "introVideo": {
      "title": "觀賞 1 分鐘快速簡介",
      "close": "關閉影片",
      "play": "播放 DataTug 簡介影片",
      "player": "DataTug 影片簡介",
      "all": "所有影片",
      "short": "時間有限？30 秒看完"
    },
    "exploreVideo": {
      "title": "觀看：我們在哪裡賣得不夠？",
      "play": "播放人均銷售額說明影片",
      "player": "我們在哪裡賣得不夠？— DataTug 說明影片"
    },
    "sourcesVideo": {
      "title": "觀看：任何技術堆疊，同一個港灣",
      "play": "播放影片：DataTug 支援你已在使用的資料庫",
      "player": "任何技術堆疊，同一個港灣 — DataTug 影片"
    },
    "meaningGraph": {
      "eyebrow": "涵義，與 MeaningGraph.I/O 一起",
      "title": [
        "你的資料，",
        "自帶涵義。"
      ],
      "text": "MeaningGraph.I/O 是一個開放的共享涵義登錄庫——Country、Order、Customer——人、工具與 AI 代理都能讀取。DataTug 的出發點相同：只要為一個欄位賦予一次涵義，就能依涵義而非欄位剛好叫什麼名稱，在你的各個資料庫之間追蹤相關紀錄。將 DataTug 連接到 MeaningGraph 登錄庫是下一步。",
      "points": [
        "直接在結果表格中，將欄位對應到它的涵義",
        "依涵義跨資料來源追蹤相關紀錄",
        "下一步：在 DataTug 中查詢並分享 MeaningGraph 登錄庫中的涵義"
      ],
      "link": "認識 MeaningGraph.I/O",
      "film": {
        "title": "數字代表什麼",
        "play": "播放 MeaningGraph.I/O 介紹短片",
        "player": "MeaningGraph.I/O 介紹短片"
      }
    },
    "aiInvite": {
      "eyebrow": "AI 與 DataTug",
      "title": [
        "真正理解業務資料的 AI。",
        "為 AI 協同設計的 DataTug。"
      ],
      "text": "直接使用 DataTug 內建的 AI 對話，或透過 Claude Code 技能為你的程式碼 Agent 賦予 DataTug 操作能力。更深層的語意對齊整合正在發展中。",
      "link": "這項願景值得擁有專屬空間。前往探索",
      "destination": "DataTug.ai ↗",
      "seeAi": "探索 DataTug 的 AI 整合",
      "integrations": "Agent 技能整合",
      "art": [
        "人類 ＋ AI",
        "↗ 一張共用藍圖"
      ]
    },
    "incidentius": {
      "title": "事故揭開系統真相。將其轉化為永續資產。",
      "text": "線上故障是系統與資料展現真實瓶頸的關鍵時刻。DataTug 助你在當下快速排查，Incidentius 則妥善保存事故情境、事證與處置方案，讓經驗得以傳承。",
      "visit": "造訪 Incidentius.com",
      "status": "建置現況",
      "rows": [
        {
          "what": "Incidentius 官方首頁",
          "state": "已上線"
        },
        {
          "what": "事故處理工作區",
          "state": "開發中"
        },
        {
          "what": "DataTug 深度整合",
          "state": "規劃中"
        }
      ]
    },
    "proof": {
      "sources": {
        "label": "CLI 目前已支援連接的資料來源種類"
      },
      "tugql": {
        "value": "1",
        "label": "輕巧且具可攜性的查詢語言 TugQL"
      },
      "licence": {
        "value": "免費 CLI",
        "label": "支援個人及商務用途，提供免費額度"
      },
      "quote": "串連孤島資料，將模糊疑問轉化為具體的下一步策略。"
    },
    "underTheHood": {
      "eyebrow": "DataTug 運作架構",
      "title": "技術內幕",
      "text": "支撐 DataTug 穩定可靠的工具架構、開放標準與工程決策。",
      "all": "查閱所有技術工程文章",
      "read": "閱讀文章",
      "tools": {
        "kicker": "開發工程流程 · 開源生態",
        "title": "為打造 DataTug 所自研的工程工具矩陣",
        "text": "從功能發想到程式碼落實：我們如何善用開源資源並回饋專用工具給開發者社群。"
      },
      "storage": {
        "kicker": "儲存機制 · 持續演進的架構",
        "title": "為什麼 DataTug 選擇 OVDB 作為工作階段內容儲存",
        "text": "解析我們如何結合本機 SQLite 與雲端託管 Firestore 妥善管理作業階段、Context Bag 及執行紀錄。"
      }
    },
    "etl": {
      "kicker": "ETL 管線",
      "title": "建立管線，在你自己的資料庫上執行。",
      "text": "客戶在 PostgreSQL 中，訂單在 CSV 匯出檔中：清理、聯結、彙總，並把結果儲存為資料集，不必撰寫膠水程式碼。管線由開放的 OpenFlange 元件組成。DataTug CLI 自 v0.162.0 起即可執行這些管線；視覺化設計器正在開發中。",
      "steps": [
        {
          "title": "擷取",
          "text": "以你的資料庫作為資料來源"
        },
        {
          "title": "轉換",
          "text": "以 SQL、R、Python 或 Starlark 撰寫的元件"
        },
        {
          "title": "載入",
          "text": "結果儲存為 DuckDB 中的資料集"
        }
      ],
      "link": "了解 DataTug 中的 ETL"
    },
    "closing": {
      "title": "準備好深入挖掘你的資料價值了嗎？",
      "text": "加入眾多正在使用 DataTug 探索、分析與建置系統的專業團隊。",
      "getStarted": "免費開始使用",
      "docs": "閱讀說明文件",
      "local": "更習慣本機端？安裝 CLI →",
      "search": {
        "label": "尋找公開 DataTug 專案",
        "badge": "即將推出",
        "placeholder": "搜尋公開專案",
        "button": "搜尋 →"
      }
    }
  }
};
export { zhTw as 'zh-tw' };
