import type { Dict } from './en.ts';

const zhTw: Dict = {
  "meta": {
    "title": "DataTug.ai：讓 AI 代理存取資料，但不給予無限權力。",
    "description": {
      "live": "讓 AI 代理取得限定範圍的資料存取，而不是無限權力。DataTug Perimeter 正在打造：對敏感欄位遮罩，並只在你核准後執行變更。跨來源的答案連同其證據今天即可運作。可從瀏覽器、終端或你自己的程式代理開始。技能外掛是代理入口，說明在本站。",
      "preview": "讓 AI 代理取得限定範圍的資料存取，而不是無限權力。DataTug Perimeter 正在打造：對敏感欄位遮罩，並只在你核准後執行變更。跨來源的答案目前可在 CLI 中運作。可從瀏覽器、終端或你自己的程式代理開始。技能外掛是代理入口，說明在本站。"
    },
    "siteDescription": {
      "live": "DataTug.ai：用 AI 调查关联数据，并呈现答案背后的证据。",
      "preview": "DataTug.ai：用 AI 调查关联数据。跨来源的答案目前可在 CLI 中运行。"
    },
    "notFoundTitle": "页面未找到 | DataTug.ai",
    "notFoundHeading": "此页面不存在。",
    "notFoundText": "链接可能已过期，或页面已被移动。一切从首页开始。",
    "notFoundCta": "返回 DataTug.ai"
  },
  "og": {
    "lines": [
      "讓 AI 代理存取資料，",
      "但不給予無限權力。"
    ],
    "sub": "DataTug Perimeter 正在開發中，用於限定範圍的存取、遮罩敏感欄位，以及由您核准的變更。",
    "alt": "DataTug.ai：一艘拖船引導一艘貨櫃船，標題為「讓 AI 代理存取資料，但不給予無限權力。」"
  },
  "hero": {
    "title": "讓 AI 代理存取資料，",
    "accent": "但不給予無限權力。",
    "sub": "有了 DataTug Perimeter，你的代理將只能在限定範圍內存取資料庫，看到的敏感欄位都經過遮罩，並且只有在你核准後才能變更資料。今天即可從 DataTug skills 和 CLI 中的存取原則開始。",
    "perimeterCta": "為你的代理設定邊界",
    "askLabel": "用日常語言向資料提問",
    "lede": {
      "live": "DataTug 是一个让你和 AI 共同调查关联数据的工作空间：在网页应用中、在终端中，或在你自己的编程代理中透过 {skills} 使用。跨来源的答案连同其证据，今天即可运行。共享意义与记忆是我们接下来要构建的内容。",
      "preview": "DataTug 是一个让你和 AI 共同调查关联数据的工作空间：在网页应用中、在终端中，或在你自己的编程代理中透过 {skills} 使用。跨来源的答案目前可在 CLI 中运行。证据链、共享意义与记忆是我们接下来要构建的内容。"
    },
    "skillsLink": "DataTug AI skills",
    "proof": {
      "freeCli": "免费 CLI",
      "freeCliScope": "个人与商业用途",
      "version": "CLI {v}"
    },
    "noteAsk": "用平实的语言提问",
    "artAlt": "一艘拖船引导着 DATA，一艘无人数据中心集装箱船，集装箱之间可见服务器机柜的侧面。",
    "statsLabel": "真实演示运行的数据",
    "stats": {
      "countries": "{n, plural, other {个国家}}",
      "sources": "{n, plural, other {个来源已连接}}",
      "tokens": "{n, plural, other {个 AI token}}",
      "time": "运行时间"
    },
    "timeValue": "{s} 秒",
    "statsCaption": "来自真实演示运行：一个已保存的查询，未使用模型。",
    "flowLabel": "一个值，跨越三个来源，进入答案",
    "answerStop": {
      "kind": "答案",
      "value": "{value} 每百万"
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
        "title": "结果：每百万人口的销售额",
        "next": "排序并筛选"
      },
      "trace": {
        "name": "调查过程",
        "title": "调查过程",
        "next": "检查任一步骤"
      },
      "steps": {
        "understand": "弄清问题需要什么",
        "country": "BillingCountry 指的是一个国家",
        "sources": "在其他地方找到人口数据",
        "mapping": "{total, plural, =1 {{total} 个国家名称中已映射 {n} 个} one {{total} 个国家名称中已映射 {n} 个} other {{total} 个国家名称中已映射 {n} 个}}",
        "join": "三个来源已连接，指标已计算"
      },
      "real": "真实运行"
    }
  },
  "trace": {
    "id": "trace",
    "title": "DataTug 如何組裝出答案。",
    "accent": "開啟任一�驟。",
    "lede": {
      "live": "這不是思維鏈：而是一份關於動作、決策與證據的紀錄。首先，是真實執行所做的事情，分毫不差。接著，是 DataTug 所呈現的調查過程，並標示出仍依賴尚未推出功能的步驟。",
      "preview": "這不是思維鏈：而是一份關於動作、決策與證據的紀錄。首先，是真實執行所做的事情，分毫不差。接著，是 DataTug 正著手打造、即將呈現的調查過程。"
    },
    "asked": "你的提問：「{q}」。此原型展示的是針對下方預先準備問題的調查。它不會執行你的問題。",
    "real": {
      "title": "真實執行所做的事情",
      "badge": "真實示範執行",
      "intro": "DataTug CLI 執行了一個已儲存的 TugQL 查詢。它聯結了三個來源，且未呼叫任何模型。",
      "facts": {
        "invoices": "{n, plural, other {讀取了 # 筆 Chinook 發票}}",
        "aliases": "{n, plural, other {別名表中的 # 個國家名稱}}",
        "exact": "{n, plural, other {與 ISO 名稱相同的有 # 個}}",
        "manual": "{n, plural, other {以人工比對的有 # 個}}",
        "population": "{n, plural, other {快照中 # 筆世界銀行人口紀錄}}",
        "rows": "{n, plural, other {結果列，每個國家一列，共 # 列}}",
        "tokens": "{n, plural, other {AI token，共 # 個}}"
      },
      "commandLabel": "指令",
      "logLabel": "它印出的內容",
      "reproduce": "重現方式：{repo}，提交 {commit}，DataTug CLI {version}。"
    },
    "target": {
      "title": {
        "live": "調查所呈現的內容",
        "preview": "產品將呈現的內容"
      },
      "badge": {
        "live": "真實與規劃中的步驟",
        "preview": "原型"
      },
      "intro": {
        "live": "這是同一個問題在 DataTug.app 中呈現為調查的樣子。每個步驟都有標記：它不是在真實執行中實際發生，就是依賴仍未推出的功能，並顯示其狀態。",
        "preview": "這是同一個問題在 DataTug.app 中呈現為調查的樣子。每個步驟都有標記：它不是在真實執行中實際發生，就是我們正在打造的行為，並顯示其狀態。"
      },
      "frameTitle": "調查：相對於人口的音樂銷售",
      "question": "哪些國家相對於其人口購買了最多音樂？",
      "summary": "步驟：{n}。真實執行中：{real}。目標行為：{target}。",
      "realTag": "真實執行中",
      "targetTag": "目標行為",
      "expandAll": "全部展開",
      "collapseAll": "全部收合",
      "openMeaning": "檢視此值",
      "openResult": "查看結果",
      "noModel": "未使用模型",
      "stateAttention": "需要調和",
      "legendLabel": "知識的來源",
      "note": {
        "live": "標記為「真實執行中」的步驟確實發生了。標記為「目標行為」的步驟依賴仍未推出的功能，且各自附有其狀態。",
        "preview": "軌跡檢視是原型，展示 DataTug.app 未來將如何呈現調查。它尚未進入產品。"
      }
    },
    "facts": {
      "table": "資料表",
      "measure": "量值",
      "dimension": "分組依據",
      "field": "欄位",
      "meaning": "意義",
      "values": "相異值",
      "source": "來源",
      "dataset": "資料集",
      "chinook": "Chinook 顯示",
      "isoKey": "ISO 國家鍵",
      "isoName": "ISO 名稱",
      "mapping": "參照資料",
      "resolved": "已解析",
      "exact": "與 ISO 名稱相同",
      "manual": "以人工比對",
      "path": "聯結路徑",
      "mechanism": "如何判定",
      "rows": "列數",
      "formula": "公式",
      "tokens": "使用的 AI token"
    },
    "sources": {
      "worldBank": "世界銀行",
      "chinookAndWorldBank": "Chinook + 世界銀行"
    },
    "mechanisms": {
      "jev": "由 Jev（TypeSafe AI 的決策模型）提出，再對照結構定義檢查",
      "meaninggraph": "在 MeaningGraph 中查詢",
      "directory": "透過 OVDB Directory 找到",
      "compare": "執行所讀取資料中的差異。執行本身並未進行任何比對：是由別名表橋接這些名稱",
      "reference": "查詢保存在專案中作為檔案的參照資料",
      "tugql": "一個確定性的 TugQL 查詢",
      "arithmetic": "查詢內的算術運算，未使用模型"
    },
    "steps": {
      "understand": {
        "title": "釐清問題需要什麼。",
        "summary": "依國家分組的音樂銷售：Invoice 資料表、其 Total 與其 BillingCountry。在真實執行中，這些是由人在撰寫查詢時所選定。在產品中，將由 Jev（TypeSafe AI 的決策模型）提出，並由結構定義進行檢查。"
      },
      "country": {
        "title": "辨識 BillingCountry 為一個國家。",
        "summary": "MeaningGraph 將指出此欄位代表 Geo.Country，因此沒有人需要從欄位名稱去猜測。"
      },
      "sources": {
        "title": "在 Chinook 之外尋找人口資料。",
        "summary": "Chinook 沒有人口資料。DataTug 透過現有 OVDB Directory 進行的自動探索已列入規劃。在真實執行中，世界銀行快照早已存在於專案中。"
      },
      "mismatch": {
        "title": "各來源對國家的拼寫方式不同。",
        "summary": "Chinook 儲存的名稱如「USA」。人口資料以 ISO 國家為鍵。它們無法直接聯結。"
      },
      "mapping": {
        "title": "以一張國家名稱對照表橋接兩者。",
        "summary": "{total, plural, =1 {該 Chinook 名稱對應} other {全部 {total} 個 Chinook 名稱皆對應}}到一個 ISO 國家。與 ISO 名稱相同：{exact}。以人工比對：{manual}。"
      },
      "join": {
        "title": "聯結三個來源。",
        "summary": "發票對別名，別名對人口，全都在一個 TugQL 查詢中完成。未涉及任何模型。",
        "snippetLabel": "取自已儲存的查詢（TugQL）"
      },
      "metric": {
        "title": "計算每百萬人的銷售額。",
        "summary": "每個國家一列，可直接排序、篩選與繪圖。零 AI token。"
      }
    }
  },
  "result": {
    "id": "result",
    "title": "答案就是資料",
    "accent": "讓你可以繼續處理。",
    "lede": "排序、篩選、調整大小，選取長條即可找到對應的資料列。表格與圖表是同一份結果的兩種檢視。",
    "frameTitle": "結果：每百萬人銷售額",
    "badge": "真實示範執行",
    "note": "答案是真實資料",
    "columns": {
      "country": "國家",
      "sales": "銷售額（美元）",
      "population": "人口（{year}）",
      "perMillion": "每百萬人銷售額"
    },
    "chart": {
      "title": "每百萬人銷售額",
      "empty": "沒有資料列符合篩選條件。",
      "axis": "每百萬人美元",
      "showing": "{total, plural, other {依目前排序顯示 {total} 列中的前 {n} 列}}",
      "selectRow": "在表格中選取 {name}"
    },
    "follow": {
      "label": "後續問題",
      "badge": "原型",
      "question": "關於這份資料，你能說些什麼？",
      "intro": "有三點特別突出。每一點都是根據它所指向的資料列計算得出。",
      "hint": "將游標懸停或選取某個觀察，即可在表格與圖表中醒目顯示對應的資料列。",
      "rows": "資料列：{n}",
      "items": {
        "usa": "美國的總額最高（${sales}），但人均排名為 {total} 名中的第 {rank} 名：每百萬人 {pm}。",
        "leaders": "{first} 與 {second} 的人均銷售額分別以 {a} 與 {b} 領先，幾乎並列。",
        "small": "{n, plural, other {前十名中有 {n} 個}}人口少於 {limit} 百萬。{exception} 是例外，人口為 {pop} 百萬。"
      }
    },
    "gridLabel": "各國銷售額與人口",
    "skipGrid": "略過表格",
    "afterGrid": "表格結束",
    "loading": "正在載入互動式表格…",
    "hint": "試著依銷售額排序：美國購買最多，但人均排名為第 {rank} 名。",
    "source": "來自真實示範執行：Chinook 銷售額與世界銀行人口資料（SP.POP.TOTL，{year}）連結。這是記錄下來的結果，不是即時查詢。",
    "rowCount": "{total, plural, other {{total} 個國家中的 {n} 個}}",
    "embedNote": {
      "live": "表格使用網站套件中的 DataTug AG Grid 主題。示範在瀏覽器中執行此跨來源查詢，CLI 也會執行。",
      "preview": "表格使用網站套件中的 DataTug AG Grid 主題。CLI 目前即可執行此跨來源查詢；在瀏覽器中執行相同查詢仍在開發中。"
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "使用 DataTug 的三種方式",
    "accent": "AI 能在每個環節提供協助。",
    "lede": "使用瀏覽器工作區、終端機介面與 CLI，或將 DataTug 整合進 AI 代理。AI 對話是前兩種方式的一部分；狀態標示讓每個整合一目了然。",
    "label": "三種方式",
    "illustrative": "示意",
    "concept": "概念",
    "startWith": "從這裡開始",
    "untilThen": "在此之前",
    "statusLabel": "狀態",
    "browser": {
      "title": "在你的瀏覽器中",
      "text": "在 DataTug.app 中探索專案、檢視結構描述，並與你的資料對話。使用你提供的模型金鑰，並將同一項調查延續到終端機。",
      "surface": "DataTug.app · AI 對話",
      "session": "工作階段",
      "answer": "將 Chinook 銷售資料與世界銀行人口資料合併。",
      "both": "在終端機中延續這項調查",
      "more": "開啟 DataTug.app"
    },
    "terminal": {
      "title": "在你的終端機中",
      "text": "使用鍵盤驅動的終端機應用程式探索、與 AI 對話，或在指令碼與管線中執行可重複的命令。",
      "surface": "終端機介面",
      "command": "datatug chat",
      "question": "哪些國家的人均音樂購買量最高？",
      "answer": "將 Chinook 銷售資料與世界銀行人口資料合併。",
      "result": "{countries, plural, other {{countries} 個國家}} · {sources, plural, other {{sources} 個來源}}",
      "more": "閱讀終端機應用程式指南"
    },
    "agent": {
      "title": "整合進你的 AI 代理",
      "text": "Claude Code 技能支援專案設定、探索、結構描述掃描與驗證。連接 MCP 工具以取得結構描述與已儲存的查詢。MCP Apps 探索器開發人員預覽新增了資料表與記錄檢視、排序、分頁，以及已儲存 SQLite 查詢的參數重新執行功能。已使用貢獻者參考主機測試；請參閱 MCP 設定指南以了解支援範圍。",
      "surface": "你的代理",
      "installed": "已安裝 datatug CLI 的技能。",
      "running": "執行中",
      "done": "完成。結果已回到對話中。",
      "more": "查看技能與安裝方式",
      "commands": "代理可執行的命令"
    },
    "build": {
      "title": "在你進行建置的地方提供助理",
      "text": "在查詢建置工具與結構描述探索中，提供建議的合併、資料表的白話說明與建議的查詢。此功能尚在規劃中，尚未建置；在此之前，對話已能沿著你結構描述的外鍵提出合併建議。",
      "surface": "查詢建置工具",
      "from": "來源",
      "join": "合併",
      "suggested": "依外鍵建議的合併",
      "add": "新增",
      "explainTitle": "關於此資料表",
      "explain": "每列代表一筆銷售，並連結至一位客戶。",
      "propose": "建議查詢",
      "askPlaceholder": "詢問這些資料表的相關問題"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "適用於程式碼代理的技能外掛 | DataTug.ai",
      "description": "將 DataTug 技能外掛安裝到 Claude Code，讓代理可以使用 datatug CLI。頁面說明每個技能的功能，以及哪些尚未就緒。請先新增 marketplace，再安裝外掛，然後用平常的話提問。這是程式代理的入口，不是無限權限。"
    },
    "back": "使用 DataTug 與 AI 的三種方式",
    "eyebrow": "技能外掛",
    "title": "讓你的程式碼代理獲得",
    "accent": "DataTug 技能。",
    "lede": "此外掛教導程式碼代理如何使用 datatug CLI。只需新增一次市集、安裝外掛，然後用自然語言提問即可。",
    "commandsLink": "你的代理無需技能即可執行的命令",
    "cli": {
      "id": "skills-cli",
      "title": "首先，CLI。",
      "accent": "技能會執行它。",
      "lede": "每個技能都會呼叫 datatug CLI，因此必須先安裝 CLI 並將其加入 PATH，技能才能執行任何操作。",
      "link": "如何安裝 CLI",
      "check": "確認它是否存在："
    },
    "install": {
      "id": "skills-install",
      "title": "安裝外掛",
      "accent": "在 Claude Code 中。",
      "lede": "在 Claude Code 中執行以下兩個命令。無需其他設定。",
      "steps": {
        "marketplace": {
          "title": "新增市集",
          "text": "每台機器只需執行一次。它會告訴 Claude Code DataTug 外掛的位置。"
        },
        "plugin": {
          "title": "安裝外掛",
          "text": "之後，DataTug 技能即可在任何 Claude Code 工作階段中使用。"
        },
        "verify": {
          "title": "確認運作正常",
          "text": "向你的代理提問：",
          "prompt": "列出我的 DataTug 專案。",
          "expect": "它會使用 projects 技能列出此機器上註冊的 DataTug 專案。空的列表僅表示尚未註冊任何專案。"
        }
      },
      "noCliBefore": "還沒有 CLI？請在 Claude Code 中執行",
      "noCliAfter": "。它會顯示如何為你的系統安裝 CLI，且絕不會自行執行安裝程式。"
    },
    "agents": {
      "id": "skills-agents",
      "title": "它可與哪些代理",
      "accent": "搭配使用。",
      "lede": "目前支援 Claude Code 與 DeepSeek Harness，其他尚未就緒。",
      "linkLabel": "安裝指南",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "使用上述兩個命令安裝。"
        },
        "harness": { "name": "DeepSeek Harness", "text": "在 DeepSeek Harness 中安裝 DataTug 外掛：右側邊欄的 DataTug 分頁，以及供代理使用的 `datatug` 工具。" },
        "codex": {
          "name": "Codex",
          "text": "已列入市集的 Codex 目錄，但尚未在 Codex 中測試。此外掛儲存庫有一個 Codex 清單。"
        },
        "cursor": {
          "name": "Cursor",
          "text": "目前尚無法從此市集安裝。此外掛儲存庫有一個 Cursor 可讀取但未在 Cursor 中測試過的清單。"
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "你的代理可以",
      "accent": "用它做什麼。",
      "lede": "外掛所涵蓋的每個 CLI 部分都有一個對應的技能。每個技能都會說明其目前是否可用：技能的就緒程度取決於其背後的 CLI 命令。",
      "label": "外掛中的技能",
      "dependsOn": "依賴於",
      "items": {
        "install": {
          "text": "在缺少 datatug CLI 時顯示如何安裝。它絕不會執行安裝程式。"
        },
        "init": {
          "text": "在你選擇的資料夾中建立新的 DataTug 專案。"
        },
        "projects": {
          "text": "列出此機器上註冊的 DataTug 專案，並註冊你已有的專案。"
        },
        "scan": {
          "text": "將資料庫的結構（資料表、欄位、鍵）讀取到專案中，以便對結構描述進行版本控制。"
        },
        "validate": {
          "text": "在你提交之前或在 CI 中檢查專案是否格式正確。"
        },
        "serve": {
          "text": "啟動本機 DataTug 伺服器，供 Web 應用程式連線。"
        },
        "datasets": {
          "text": "列出專案的資料集，顯示資料集的定義並列印其資料列。",
          "note": "背後的 CLI 命令目前無法指定要使用哪個專案，因此會因錯誤而停止。請勿依賴此技能。"
        },
        "queries": {
          "text": "列出並執行專案中儲存的查詢。",
          "note": "`datatug queries` 現在會列出專案中儲存的查詢，但該技能中執行查詢的步驟指定了一個不存在的子命令。儲存的查詢目前可使用 `datatug query run` 執行，但沒有技能涵蓋此命令。"
        },
        "builder": {
          "text": "在對話中與你一起建立唯讀查詢，同時查詢會即時顯示在 DataTug Web 應用程式中。",
          "note": "它需要查詢建構器分頁和互動式編輯工具。本機 MCP 伺服器公開了結構描述探索和已儲存的 SQL 查詢；它並未實作此 UI 契約。"
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "閱讀原始碼",
      "plugin": "GitHub 上的外掛",
      "marketplace": "GitHub 上的市集"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "你的代理可以執行的 CLI 命令 | DataTug.ai",
      "description": "比較兩個資料庫，備份並移動沒有日期欄位的資料表，執行查詢並讀取結構描述。這些是 AI 代理今天可以執行的 DataTug CLI 命令。有 JSON 輸出時會提供 JSON，並說明哪些已有技能。說明在 datatug.io 與本站命令頁上。"
    },
    "back": "使用 DataTug 與 AI 的三種方式",
    "eyebrow": "CLI 命令",
    "title": "你的代理可以執行的命令",
    "accent": "無論有無技能。",
    "lede": "AI 程式碼代理可以在 shell 中執行任何 datatug 命令。這些是值得了解的：每個命令都在公開範例資料上執行過，且每個在 datatug.io 上都有真實輸出。",
    "list": {
      "id": "commands-list",
      "title": "代理常問的四件事",
      "accent": "。",
      "lede": "每個命令的功能、代理如何讀取結果，以及此外掛目前是否有對應的技能。",
      "label": "命令",
      "skillYes": "有技能",
      "skillNo": "尚無技能",
      "skillPart": "scan 有技能；show 沒有",
      "read": "閱讀包含真實輸出的頁面",
      "items": {
        "compare": {
          "title": "比較兩個資料庫",
          "text": "讀取兩個資料庫副本的結構描述和每一行，並報告新增、移除或變更的內容。",
          "agent": "加上 `--json`：一個包含摘要、結構描述變更和每個差異記錄的文件。即使資料庫不同，結束狀態也是 0，因此代理會讀取摘要來判斷。"
        },
        "copy": {
          "title": "備份、還原和移動沒有日期欄位的資料表",
          "text": "在資料庫之間複製資料表，或將資料庫匯出為適合納入 Git 的純文字檔案。將結果與來源比較以證明。",
          "agent": "這些命令在 stderr 上列印進度和錯誤，目前沒有 `--json`。最後使用 `datatug compare --json` 獲得代理可以讀取的判定結果。日期和外部鍵有已知限制，列在頁面上。"
        },
        "queryRun": {
          "title": "執行查詢，取回資料列",
          "text": "針對資料庫 URL 執行查詢，並在 stdout 上將資料列列印為 JSON、JSONL、CSV 或 YAML。除非關閉，否則會套用存取原則。",
          "agent": "使用 `--format json` 並讀取 stdout。套用的原則會報告在 stderr 上，因此代理可以看到哪些內容被保留。"
        },
        "scanShow": {
          "title": "讀取資料庫的結構",
          "text": "將資料庫掃描到 DataTug 專案中，然後列印其結構描述、資料表、欄位和主鍵。",
          "agent": "`datatug show --format json` 會將相同的清單列印為單一 JSON 文件；文字格式是穩定的，因此可以比較兩次執行。"
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "代理從 compare",
      "accent": "讀取什麼。",
      "lede": "在 datatug.io 上執行 compare 所產生的 JSON：兩個 Northwind 副本，右邊的副本中有兩個價格變更、新增了一個類別、刪除了一個貨運商並新增了一個欄位。下方顯示一個貨運商。",
      "command": "命令",
      "output": "輸出"
    },
    "gap": {
      "id": "commands-gap",
      "title": "外掛的不足之處。",
      "accent": "目前。",
      "lede": "此外掛具有 install、init、projects、scan、validate 和 serve 的技能。compare、copy 和 export、query run 以及 show 沒有技能，因此代理會在 shell 中執行它們。為每個命令提供技能是後續工作，目前不應依賴。",
      "link": "查看每個技能及其狀態"
    },
    "checked": "使用 datatug {version} 於 {date} 執行，僅限公開範例資料。此處不針對其他資料庫、速度和規模做出陳述。"
  },
  "meaning": {
    "id": "meaning",
    "title": "賦予 AI 意義，",
    "accent": "而不只是結構描述。",
    "lede": "結構描述說 BillingCountry 是文字。意義說它是一個國家，其他系統稱之為 IE 或 IRL，以及我們對每個事實有多確定。這就是 MeaningGraph 的職責。將其連接到 DataTug 的計劃已列入規劃。",
    "points": [
      {
        "title": "知識有來源",
        "text": "每個事實都說明它來自結構描述、人員、資料還是模型。"
      },
      {
        "title": "雙向流動",
        "text": "DataTug 會在詢問模型之前讀取 MeaningGraph，並寫回你確認的內容。"
      },
      {
        "title": "意義跨越系統",
        "text": "同一個國家可以是名稱、別名、ISO 代碼。意義就是將它們連接起來的東西。"
      }
    ],
    "frameTitle": "一個值，跨三個來源追蹤",
    "badge": "真實值，概念視圖",
    "pickLabel": "追蹤這個值",
    "pickHelp": "選擇一個 Chinook 儲存的國家。",
    "graphLabel": "一個值如何跨來源連接",
    "nodeHint": "選擇一個節點以查看其證據。",
    "evidenceTitle": "證據",
    "conceptTag": "概念",
    "note": "一個值，三個來源",
    "nodes": {
      "source": {
        "kind": "Chinook 值",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "意義",
        "sub": "這個值是什麼"
      },
      "alias": {
        "kind": "別名行",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "ISO 3166 代碼",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "世界銀行",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "表示",
      "resolvesVia": "經由",
      "hasCodes": "代碼",
      "joinsOn": "聯結於"
    },
    "evidence": {
      "storedAsText": "在 Chinook 中以文字儲存：值是名稱「{name}」，而不是代碼。",
      "distinct": "Chinook 中不同的帳單國家：{total}。每個都有一個別名行。",
      "conceptMeaning": "在 MeaningGraph 中，此欄位會被宣告為 Geo.Country。此類記錄尚不存在：此節點是一個概念。",
      "aliasExact": "別名「{name}」等於 ISO 國家名稱，並對應到鍵 {key}。像這樣的別名：{exact} / {total}。",
      "aliasManual": "別名「{name}」被手動匹配到「{iso}」（鍵 {key}），因為名稱不同。需要這樣做的別名：{manual} / {total}。",
      "isoStandard": "代碼 {iso2} 和 {iso3}，來自鍵為 {key} 的 ISO 3166 記錄。",
      "seriesDeclared": "世界銀行系列 SP.POP.TOTL，總人口，{year}。",
      "joinedOnKey": "在國家鍵 {key} 上聯結，得到人口 {pop} 百萬。"
    },
    "populationLine": "人口 {pop} 百萬",
    "status": "值、別名表和人口數字來自真實執行。Geo.Country 意義節點是一個概念：MeaningGraph 整合已列入規劃。"
  },
  "learn": {
    "id": "learn",
    "title": "它在你工作時學習，",
    "accent": "並在相信之前進行檢查。",
    "lede": "查詢、聯結以及你的導航方式都會留下證據。這個想法是：DataTug 將重複的證據轉化為你可以確認的知識，然後重複使用它，而無需再次詢問模型。",
    "frameTitle": "DataTug 注意到的一種關係",
    "badge": "概念",
    "evidence": [
      "在每個涉及它的已儲存查詢中都被用作國家",
      "值已與參考清單核對。匹配：{n} / {n}",
      "尚未被任何人確認"
    ],
    "confirm": "為團隊確認",
    "reset": "復原",
    "confirmedLine": "由你確認。下一次調查會查閱此內容，而不是詢問模型。",
    "cycleTitle": "推斷一次。驗證。記住。重複使用。",
    "cycle": [
      {
        "name": "推斷",
        "text": "模式或模型提出某事物的含義。"
      },
      {
        "name": "驗證",
        "text": "DataTug 根據真實資料檢查提案。"
      },
      {
        "name": "記住",
        "text": "成立的內容會連同其證據保存在專案中。"
      },
      {
        "name": "重複使用",
        "text": "下一次調查從已知的內容開始。"
      }
    ],
    "compoundTitle": "每一次調查都讓下一次更聰明。",
    "compoundLede": "對於反覆提出的問題的設計目標：",
    "compound": [
      {
        "when": "第一次",
        "text": "模型協助規劃。人員確認對應關係。",
        "cost": "模型呼叫：數次"
      },
      {
        "when": "第二次",
        "text": "查閱對應關係。該步驟不使用模型。",
        "cost": "模型呼叫：較少"
      },
      {
        "when": "已知路徑",
        "text": "每個步驟都是已知的。這就是真實演示執行已經做到的。",
        "cost": "模型呼叫：無"
      }
    ],
    "status": "從你的工作中學習是我們正在測試的想法。這個循環是設計目標，而非已交付的行為。"
  },
  "decide": {
    "id": "decide",
    "title": "並非每一步",
    "accent": "都需要大型模型。",
    "lede": "DataTug 的設計原則是先採用最輕量且可靠的機制，並說明使用了哪一種：先利用已知資訊，接著是小型的決策模型，然後是大型模型，最後才由您決定。",
    "rungs": [
      {
        "name": "確定性知識",
        "when": "當我們已知時",
        "text": "結構描述、已確認的含義、參考資料、已儲存的查詢。免費、即時、可重複。"
      },
      {
        "name": "輕量型決策模型",
        "when": "當我們可以時",
        "text": "由 TypeSafe AI 開發的決策模型 Jev 會對候選的資料表、欄位和聯結路徑進行排序。接著由結構描述檢查所選的項目。"
      },
      {
        "name": "生成式 AI",
        "when": "當我們需要時",
        "text": "新的問題、前所未見的計畫、以自然語言提供的解釋。"
      },
      {
        "name": "人員",
        "when": "當確認很重要時",
        "text": "您確認從那時起將被信任的內容。"
      }
    ],
    "exampleTitle": "哪些資料表與這個問題相關？",
    "exampleBadge": "概念",
    "exampleNote": "由 TypeSafe AI 開發的決策模型 Jev 排序。所選的資料表接著會根據結構描述進行驗證。",
    "exampleChosen": "已選擇"
  },
  "provenance": {
    "id": "provenance",
    "title": "人類與 AI",
    "accent": "共同建立理解。",
    "lede": "並非所有知識都值得同等的信任。DataTug 的設計會讓每一項聲明的差異保持可見，以便您區分哪些是已宣告的、哪些是猜測的。",
    "legendLabel": "來源類別",
    "exampleBadge": "範例",
    "exampleLines": [
      "在重複的查詢中出現",
      "數值已根據資料驗證",
      "由團隊確認"
    ],
    "exampleCaption": "重複使用時便無需呼叫模型。"
  },
  "investigate": {
    "id": "investigate",
    "title": "調查，",
    "accent": "不只是生成 SQL。",
    "lede": "查詢只是調查中的一個步驟。DataTug 圍繞整個過程構建：問題、你走過的路徑、證據，以及你沿途學到的東西。",
    "lanesLabel": "三種處理數據的方式",
    "lanes": [
      {
        "name": "資料庫客戶端",
        "flow": [
          "你",
          "SQL",
          "資料庫"
        ]
      },
      {
        "name": "AI 資料庫客戶端",
        "flow": [
          "你或代理",
          "生成的 SQL",
          "資料庫"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "你 + AI",
          "調查",
          "含義",
          "連接的數據",
          "證據",
          "可重複使用的知識"
        ]
      }
    ],
    "waysTitle": "進入方式",
    "ways": [
      "自然語言",
      "SQL",
      "TugQL",
      "導航",
      "表格",
      "圖表",
      "CLI",
      "TUI",
      "代理"
    ],
    "waysText": "它們相輔相成。無論你是否編寫 SQL，都使用對下一步最快的方式。",
    "differsTitle": "不同之處",
    "differs": {
      "meaning": {
        "title": "代理能理解含義",
        "text": "不僅是表和列名，還有它們代表的意義。"
      },
      "sources": {
        "title": "跨來源工作",
        "text": "在一個查詢中將資料庫與外部數據集連接。"
      },
      "memory": {
        "title": "跨會話記憶",
        "text": "你確認過的內容下次還在，並附帶證據。"
      },
      "session": {
        "title": "一個會話，三個介面",
        "text": "Web、終端 UI 和 CLI 在同一個會話上工作。"
      }
    }
  },
  "data": {
    "id": "data",
    "title": "不要讓 AI 猜測",
    "accent": "它可以查閱的內容。",
    "lede": "Chinook 說「USA」，人口數據說「us」，ISO 稱同一個國家為 USA 和「United States」。這是一個需要查閱的事實，而不是讓模型在每個問題上重新推斷的事情。因此，將其作為表格保留：存儲一次，版本化，像代碼一樣審查。",
    "mapTitle": "參考數據：country_aliases",
    "mapBadge": "真實演示數據",
    "mapColumns": [
      "別名",
      "國家",
      "匹配方式"
    ],
    "matchExact": "等於 ISO 名稱",
    "matchManual": "手動匹配",
    "mapCaption": "三個名稱需要人工處理，一個不需要。映射是一等數據，不是模型在每個問題上重新推斷的東西。",
    "fileTitle": "同一行，作為 Git 中的文件",
    "fileBadge": "真實文件",
    "note": "可在拉取請求中審查",
    "kindsTitle": "四種持久調查數據",
    "kinds": [
      {
        "name": "參考數據",
        "text": "國家、貨幣、內部 ID 和標準、狀態映射、查找表。"
      },
      {
        "name": "快照",
        "text": "用於事故、測試失敗、遷移演練和回歸測試的某個時間點的副本。"
      },
      {
        "name": "緩存數據",
        "text": "外部或昂貴的數據保留，以便只獲取一次，而不是每次運行都獲取。"
      },
      {
        "name": "會話數據",
        "text": "選定的記錄、可疑交易、中間連接和臨時映射。"
      }
    ],
    "homesTitle": "存放位置",
    "homes": {
      "ingitdb": {
        "text": "inGitDB 現已上線：Git 中的人類可讀文件，可分支、可在拉取請求中審查，並在 CI 中可重現。從 DataTug 內部以這種方式管理項目數據的計劃已列入規劃。"
      },
      "ovdb": {
        "text": "OVDB 及其公共 Directory 現已上線，提供了一種發現和描述各種資料庫來源的通用方式。在 DataTug 內部通過 Directory 自動發現來源的計劃已列入規劃。"
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "一個智能，",
    "accent": "多個介面。",
    "lede": "會話屬於 DataTug，而不是介面。在終端中開始，在瀏覽器中打開表格，然後帶著相同的上下文回來。或者反過來。",
    "termTitle": "終端",
    "webTitle": "DataTug.app",
    "illustrative": "示意",
    "term": {
      "session": "會話",
      "synced": "已同步",
      "done": "已連接 Chinook 與世界銀行人口數據。",
      "open": "o  在瀏覽器中打開表格"
    },
    "web": {
      "session": "會話",
      "resumed": "從你的終端繼續",
      "back": "隨時返回終端；這是同一個會話。"
    },
    "note": "同一個會話，兩個地方",
    "channelsTitle": "腳本和嵌入視圖",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "用於管道和腳本的一次性命令，內置託管 AI。"
      },
      "embeds": {
        "name": "嵌入",
        "text": "將實時表格或圖表放到任何頁面上。"
      }
    },
    "modelsTitle": "你的模型，或我們的。",
    "modelsText": "DataTug AI 不綁定於一個提供商。",
    "models": {
      "byok": {
        "name": "自帶密鑰",
        "text": "在瀏覽器或 CLI 中，使用你自己的 API 密鑰和你已經信任的提供商。"
      },
      "managed": {
        "name": "託管 AI",
        "text": "DataTug 託管的 AI，無需設置密鑰：在 CLI 和 Web 應用中。你的提示、模式和查詢文本會發送到雲端。行值不會。"
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "當答案需要的比純文字更多時，",
    "accent": "彈出一個 Bubble。",
    "lede": "Bubble 是一種小型互動介面，例如網格、圖表或檢視器，它會出現在對話之中，並能與其他 Bubble 組合為更豐富的工具。UIBubbles 是它們的開放標準。",
    "frameTitle": "與 Bubbles 對話",
    "badge": "概念",
    "user1": "用網格顯示銷售額最高的國家。",
    "user2": "把那個畫成圖表。",
    "user3": "為什麼 {name} 會映射到 {iso3}？",
    "ai1": "以下是各國資料，依每百萬人的銷售額排序。",
    "ai2": "已繪製成圖表，並與網格連動。",
    "ai3": "以下是該映射的佐證。",
    "pop": "彈出一個 Bubble",
    "bubbleNames": {
      "grid": "網格",
      "chart": "圖表",
      "inspector": "檢視器"
    },
    "gridHead": [
      "國家",
      "每百萬人"
    ],
    "inspectorLines": [
      "由「{name}」經專案參考資料映射而來",
      "已檢查名稱：{n}。已解析：{n}。"
    ],
    "note": "這是手工製作的體驗概念。Bubble 執行環境尚在規劃中。",
    "link": "關於 UIBubbles"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "知識不應在",
    "accent": "開發的每個階段重新歸零。",
    "lede": "某個階段對資料所學到的內容，應該能供下一個階段使用。DataTug 與 MeaningGraph 的目標，就是把它從最初的想法一路帶到日常支援。",
    "stagesLabel": "軟體開發階段",
    "stages": [
      {
        "name": "構想",
        "text": "探索既有的資料與領域知識。"
      },
      {
        "name": "設計",
        "text": "定義實體、語義、識別碼、關聯與映射。"
      },
      {
        "name": "開發",
        "text": "開發者與代理運用已知的內容，並將新發現回饋進來。"
      },
      {
        "name": "測試",
        "text": "調查失敗、比較環境，並保留你發現的邊界案例。"
      },
      {
        "name": "營運",
        "text": "支援人員與代理運用目前所學的一切，調查真實行為。"
      }
    ],
    "incidentTitle": "事故是一種狀態，而不是第六個階段。",
    "incidentText": "它可能發生在你開發、測試、預備或正式環境之中。早期事故是一份禮物：它在客戶發現之前就揭露問題，而此時修復的成本仍然低廉。",
    "incidentMark": "可能發生事故",
    "incidentFlow": "每一次事故都會啟動一次聚焦調查，而它帶來的經驗會回流到後續的工作中。",
    "saying": "最好的正式環境事故，是那一個早在測試中就被攔下的事故。"
  },
  "incidentius": {
    "id": "incidentius",
    "title": "壓力揭示真相。",
    "accent": "保留它。",
    "quote": "事件是高压力的时刻，此时关于系统和数据的重要真相会浮现出来。保留这些真相，而不是在事件结束时失去它们。",
    "roles": [
      {
        "name": "DataTug",
        "text": "帮助你在事情发生时进行调查。"
      },
      {
        "name": "MeaningGraph",
        "text": "保留已建立的内容：含义、关系和诊断知识。"
      },
      {
        "name": "Incidentius",
        "text": "承载事件本身：事件、上下文和响应。"
      }
    ],
    "reuse": "这个想法是：发现保留它们与教会它们的事件的链接，并在未来的事件、开发、回归测试和预防中回归。",
    "cta": "访问 Incidentius.com"
  },
  "safety": {
    "id": "safety",
    "title": "控制",
    "accent": "优先。",
    "lede": "将 AI 指向生产数据应该设计为安全。这正是今天所坚持的，以及仍然领先的，逐项声明。",
    "listLabel": "安全能力及其状态",
    "items": {
      "local-execution": "在你的机器上运行 DataTug，紧邻你的数据：查询在本地运行。使用托管 AI 时，你的提示、模式和查询文本会发送到云端。行值不会。",
      "access-policies": "通过策略强制保存的查询，在 SQLite 和 inGitDB 源上今天限定角色可以读取的范围。没有设置策略时，访问不受限制，终端数据库查看器尚未应用策略。",
      "readonly-connections": "以只读方式连接到源，这样调查无法更改它。",
      "approval-gates": "在调查步骤运行之前批准它，而不是一次性信任整个计划。",
      "meaning-masking": "在服务器上掩码敏感值，由字段的含义而不是名称驱动。",
      "model-data-controls": "决定什么到达外部模型，直到字段级别。",
      "audit-trail": "审计追踪与溯源是同一记录：谁或什么做了这件事，来自哪些证据。"
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "各部分如何",
    "accent": "组合。",
    "lede": "您在上文已逐一认识它们。每个部分各司其职，且都不是入门所必需的。",
    "youAreHere": "工作区",
    "visit": "造访 {name}"
  },
  "fit": {
    "id": "fit",
    "title": "今天适合谁，",
    "accent": "谁该再等等。",
    "lede": "DataTug 尚在早期阶段。以下是它目前已经能很好地服务的对象，以及应该再等等的人。",
    "bestTitle": "目前最适合",
    "best": [
      "您调查的数据分散在多个地方。",
      "您在终端和浏览器之间切换，并希望两者共享同一个会话。",
      "您想使用自己的模型密钥，或在 CLI 或浏览器中使用托管 AI。",
      "您喜欢可以检视、编写脚本并自行运行的工具。",
      "您更愿意与我们一起塑造语义和来源，而不是等待它们。"
    ],
    "notDemo": {
      "live": "您今天就需要在应用中保留并分享调查。保留调查和克隆演示项目已在计划中。",
      "preview": "您今天就需要在应用中看到逐步的证据追踪。该功能正在开发中；本页展示的是原型。"
    },
    "notTitle": "目前还不太适合",
    "not": [
      "您需要已经知道您的字段含义的 AI。MeaningGraph 集成已在计划中。",
      "您需要为多个团队提供仪表板构建器。DataTug 用于调查，不是 BI 套件。",
      "您想要为每个代理一键设置。本地 MCP 服务器需要运行中的 DataTug 守护进程和 stdio 客户端配置。",
      "您需要针对生产数据的服务器端遮蔽和审批门控。两者都已在计划中。"
    ]
  },
  "status": {
    "id": "status",
    "title": "今天可用的功能，",
    "accent": "以及仍在前方的功能。",
    "lede": "此列表跟踪 DataTug 的功能状态。生态系统项目的可用性另行说明。",
    "legendTitle": "标签含义",
    "legend": {
      "available": "已发布。您今天就可以使用。",
      "preview": "可从头到尾运行，但尚未在所有地方可用。",
      "in-development": "正在构建中。暂时不要依赖它。",
      "planned": "已设计并排期，尚未开始。",
      "exploring": "我们正在测试的想法。它可能会改变或被放弃。"
    }
  },
  "install": {
    "copy": "複製安裝說明",
    "copiedButton": "已複製",
    "copied": "已複製。請貼給你的 AI 代理。",
    "failed": "瀏覽器不允許複製。下方的句子已選取：請按 Ctrl+C 或 Cmd+C 複製。",
    "fallback": "請把這句話貼給你的 AI 代理：",
    "copiesHint": "複製給你的 AI 代理的說明。",
    "prompt": {
      "skills": "閱讀 {url} 並依其說明為我設定 DataTug。安裝任何東西或變更任何設定之前先問我。",
      "perimeter": "閱讀 {url} 並依其說明為我設定 DataTug Perimeter。安裝任何東西或變更任何設定之前先問我。"
    },
    "read": "閱讀你的代理會拿到的指南",
    "works": "已用 Claude Code 測試；適用於任何能讀取網頁的代理。指南會告訴你的代理：每次變更前先詢問，並且永遠不要索取資料庫密碼。"
  },

  "problems": {
    "id": "ai-problems",
    "title": "三個問題，",
    "accent": "每個使用 AI 代理的團隊都會遇到。",
    "lede": "DataTug 以同一平台的不同部分分別回應每個問題。合在一起更強大。",
    "label": "AI 代理與資料的三個問題",
    "items": {
      "access": {
        "kicker": "存取失控",
        "title": "拿到資料庫密碼的代理什麼都能做。",
        "text": "Perimeter 正在打造，目的是在代理與資料之間設立邊界：存取範圍限於任務所需，敏感欄位遮罩，變更只有經你核准後才會執行。",
        "link": "Perimeter 如何運作",
        "artAlt": "一幅畫出的港口防波堤：拖船從唯一敞開的閘門通過，其他航道都用浮標封了起來。"
      },
      "meaning": {
        "kicker": "缺乏理解",
        "title": "代理不知道你的資料代表什麼。",
        "text": "MeaningGraph 正在建置中，用於記錄資料表和欄位的含義以及它們之間的關聯。DataTug skills 今天已能教會你的代理讀取資料的指令。",
        "link": "意義如何運作",
        "artAlt": "一位領航員正在研究一張海圖，圖上的島嶼由細細的藍線相連。"
      },
      "investigate": {
        "kicker": "調查遺失",
        "title": "代理難以跨系統追蹤一個問題。",
        "text": "Detective 正在建置中，用於保存案件：追蹤過的記錄、執行過的查詢以及發現的內容，讓你和代理依據同一份證據工作。skills 為代理提供指令。",
        "link": "調查如何運作",
        "artAlt": "黃昏時，拖船的探照燈照亮了碼頭上眾多貨櫃堆中的一堆。"
      }
    },
    "meetTitle": "它們的交會處",
    "meet": [
      "Perimeter 決定每項 skill 和每個調查步驟可以讀取什麼。",
      "MeaningGraph 告訴 Detective 不同系統中的記錄如何關聯。",
      "skills 是你的代理觸及這三者的途徑。"
    ]
  },

  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter：AI 代理的受控資料存取 | DataTug.ai",
      "description": "DataTug Perimeter 正在打造，讓 AI 代理在限定範圍內存取資料，在敏感欄位到達代理之前遮罩，並且只有經你核准後才執行變更。頁面說明今天哪些已可運作，以及如何開始。入口是瀏覽器、終端和程式代理。遮罩與核准仍在打造，不是已上線的開關。"
    },
    "eyebrow": "DataTug Perimeter",
    "title": "為你的 AI 代理",
    "accent": "設定邊界。",
    "lede": "讓代理使用你的資料庫，而無需把鑰匙交給它。Perimeter 正在打造，目的是決定它可以讀取什麼、隱藏它不該看到的內容，並在任何變更之前徵求你的同意。",
    "cta": "為你的代理設定邊界",
    "skillsLink": "只想要 skills？查看 skills 頁面",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "三項控制，",
      "accent": "位於代理與你的資料之間。",
      "lede": "每一項都說明了今天已可運作的部分和仍在前方的部分。",
      "items": {
        "access": {
          "title": "控制存取",
          "text": "決定代理可以讀取哪些資料庫、資料表、資料列和欄位。今天：預設唯讀，以及本機檔案中的存取原則，由 `datatug query run` 在讀取任何一列之前套用；原則可以拒絕其規則未允許的一切。",
          "artAlt": "一幅畫出的港口防波堤：拖船從唯一敞開的閘門通過，其他航道都用浮標封了起來。"
        },
        "mask": {
          "title": "對敏感欄位遮罩",
          "text": "電子郵件、電話號碼、權杖和其他敏感值將在到達代理之前被遮罩，因此不會進入它的上下文，也不會進入它的模型供應商。今天，本機原則可以透過欄位允許清單排除欄位。",
          "artAlt": "貨櫃船 DATA 被拖過港口閘門，部分貨櫃蓋著防水布。"
        },
        "approve": {
          "title": "核准變更",
          "text": "代理將請求一項具體的變更，並附上原因和時限。你核准後，只會執行那一項操作。今天，代理無法透過 DataTug 寫入資料。",
          "artAlt": "拖船越過浮標線時，港口訊號塔只亮著一盞綠燈。"
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "示意情境",
      "title": "一位客戶無法登入。",
      "accent": "代理將如何在邊界內解決。",
      "lede": "這是 Perimeter 發展方向的範例，不是真實執行的紀錄。遮罩、限定範圍的核准以及稽核紀錄均在規劃中。",
      "stepsLabel": "情境逐步說明",
      "artAlt": "夜晚，拖船停靠在一間小碼頭辦公室旁，辦公室亮著一扇窗，船欄上攤著一本打開的航海日誌。",
      "steps": {
        "ask": {
          "title": "你向代理提問",
          "text": "客戶 4182 說無法登入。找出原因。"
        },
        "read": {
          "title": "它在自己的範圍內讀取",
          "text": "它可以讀取帳戶資料表，而且只能讀取該客戶對應的那一列。"
        },
        "mask": {
          "title": "敏感值以遮罩形式到達",
          "text": "它看到帳戶在五次失敗嘗試後被鎖定。電子郵件和電話號碼以遮罩形式到達它這裡。"
        },
        "request": {
          "title": "它請求一項變更",
          "text": "解鎖帳戶 4182：一列、一個欄位、15 分鐘，並附上原因。"
        },
        "approve": {
          "title": "你核准",
          "text": "你會看到究竟要變更什麼以及原因，然後核准。"
        },
        "run": {
          "title": "只執行那一項操作",
          "text": "解鎖被執行。代理嘗試的其他任何操作都會被拒絕。"
        },
        "audit": {
          "title": "有紀錄可查",
          "text": "誰提出、誰核准、執行了什麼、何時執行，都在一筆稽核紀錄中。"
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Perimeter 能承諾什麼，",
      "accent": "又不能承諾什麼。",
      "items": {
        "local": {
          "title": "本機 DataTug 不等於離線 AI",
          "text": "DataTug 在你的機器上執行，緊鄰你的資料。但你的代理所用的模型未必如此：除非你執行本機模型，否則代理讀取的內容會傳送給它的模型供應商。"
        },
        "before": {
          "title": "遮罩必須發生在代理之前",
          "text": "一旦某個值進入代理的上下文，就無法收回。這就是為什麼 Perimeter 被設計為在傳往代理的途中遮罩，而不是之後。"
        },
        "bypass": {
          "title": "只有代理無法繞開它時才有效",
          "text": "如果代理同時擁有資料庫密碼、環境中的連線字串或通往資料的其他途徑，Perimeter 就無法阻止它。請把 DataTug 交給你的代理，而不是你的憑證。"
        },
        "today": {
          "title": "今天已可運作的部分",
          "text": "預設唯讀存取、精確到資料表的讀取允許清單，以及由 CLI 自身套用的本機存取原則。這些原則能讓誠實的代理保持在範圍之內，但不能抵禦可以執行其他指令的代理。"
        }
      },
      "docs": "文件中的存取原則",
      "mcpDocs": "本機 MCP 設定與隱私"
    },
    "closing": {
      "title": "從一個資料庫開始。",
      "accent": "鑰匙留在自己手中。",
      "text": "你的代理會設定 DataTug CLI 和 skills，說明 Perimeter 今天能在你的機器上做什麼，並在每次變更前徵求你的同意。",
      "pricing": "查看方案與定價"
    }
  },

  "start": {
    "id": "start",
    "title": "先看一看。",
    "accent": "确信后再安装。",
    "live": {
      "lede": "演示无需账户，也无需安装。提出问题，以网格和图表查看答案，并打开其背后的步骤。",
      "ask": {
        "name": "提问",
        "text": "在实时演示中运行问题，无需注册。"
      }
    },
    "preview": {
      "lede": "实时演示正在开发中。今天您可以在本页浏览原型，或安装 CLI 并自行运行真实查询。",
      "ask": {
        "name": "提问",
        "text": "即将推出：在实时演示中运行问题，无需注册。今天：本页上的原型。"
      }
    },
    "install": "安装 CLI",
    "docs": "阅读文档",
    "journeyTitle": "接下来会发生什么",
    "journey": {
      "inspect": {
        "name": "检视",
        "text": "打开调查的任一步骤，以网格和图表查看结果。"
      },
      "keep": {
        "name": "保留",
        "text": "保留调查、克隆演示项目以及连接您自己的数据都已在计划中。"
      }
    },
    "free": "在 Free 计划限制内，CLI 可免费用于个人和商业用途。",
    "freeLink": "查看定价",
    "skills": "AI 技能是开源的（MIT）。",
    "skillsLink": "GitHub 上的技能"
  }
};

export { zhTw as 'zh-tw', zhTw };
