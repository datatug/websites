import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "DataTug 命令列應用程式 — 給人用的 TUI，給管線和 AI 代理用的 CLI。",
  "eyebrow": "應用程式 / CLI",
  "headline": "一個二進位檔。兩種模式。",
  "lede": "datatug 以單一二進位檔形式提供，包含供人員使用的全螢幕 TUI，以及供 shell 管線和 AI 代理使用的一次性 CLI 命令。",
  "tuiTitle": "模式 1 — TUI（互動式）",
  "tui": "供人員使用的全螢幕文字介面。專案選擇器、結構樹、查詢編輯器、結果窗格、歷史記錄。最適合在開發者工作站上進行臨時探索。",
  "tty": "需要 TTY。支援的終端機：iTerm2、Alacritty、kitty、Terminal.app、Windows Terminal。",
  "cliTitle": "模式 2 — 帶參數的 CLI（stdin / stdout）",
  "cli": "一次性命令。從旗標和（在適用情況下）stdin 讀取參數。將結果寫入 stdout，診斷資訊寫入 stderr；`query run` 等命令使用 `--format` 選擇格式（預設為 grid，或 json、jsonl、csv、yaml），而 `compare` 有 `--json`。適用於 shell 管線、CI 作業、Makefile 和 AI 代理。",
  "query": "針對資料庫 URL 或專案的已儲存查詢執行查詢，輸出為 JSON、CSV 或 grid。",
  "snapshot": "建立、列出和還原專案 / 資料庫快照。",
  "diff": "比較資料庫的兩個副本：先比較結構變更，再比較每一行。",
  "schema": "將掃描專案的結構、資料表和資料行以文字或 JSON 形式輸出。",
  "reference": "所有命令和旗標：`datatug -h` 和 `datatug <command> -h`，以及文件中的 CLI 參考。"
};

export const aiCopy = {
  "title": "AI",
  "description": "DataTug 是為 AI 代理與 AI 編碼助理打造的 — 在智慧意圖下進行確定性執行。",
  "eyebrow": "AI",
  "headline": "讓 AI 安全地處理你的資料。",
  "lede": "AI 決定意圖；DataTug 確定性地執行。專為自主代理和 AI 編碼助理打造，提供模型可以依賴的穩定契約。",
  "whyTitle": "為什麼特別需要 AI 介面？",
  "why": "LLM 非常擅長決定應該發生什麼事，但對於產生能安全地對生產資料執行的自由格式 SQL 並不可靠。DataTug 透過模型改為呼叫的結構化命令層來填補這個缺口。",
  "waysTitle": "三種使用 DataTug 與 AI 的方式",
  "waysAria": "三種使用 DataTug 與 AI 的方式",
  "statusesLabel": "功能狀態",
  "ways": [
    {
      "title": "在瀏覽器中",
      "text": "在託管的 DataTug 應用中探索專案、檢查資料、建立查詢，並與 AI 聊天。瀏覽器聊天可以使用你自己的供應商金鑰或受管理的 AI，取決於設定的路徑。",
      "first": "Open DataTug.app",
      "label": "從這裡開始"
    },
    {
      "title": "在終端機中",
      "text": "使用互動式 TUI、用自然語言聊你的資料，或在腳本和管線中執行可重複的命令。瀏覽器與終端機聊天路徑可以在不同介面之間交接工作階段。",
      "first": "datatug chat",
      "label": "從這裡開始"
    },
    {
      "title": "整合到你的 AI 代理中",
      "text": "Claude Code 技能支援專案設定、探索、結構描述掃描和驗證。本機 MCP 伺服器公開專案探索、結構描述和已儲存的 SQL 查詢。在 MCP Apps 總管開發人員預覽中，將已儲存的 SQLite 結果作為資料表和記錄進行探索、排序和分頁，並使用參數重新執行查詢。已使用貢獻者參考主機進行測試；請參閱 MCP 指南了解支援範圍。",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "從這裡開始"
    }
  ],
  "openApp": "開啟 DataTug.app ↗",
  "terminalGuide": "閱讀終端機應用指南 →",
  "skillsGuide": "Claude Code 整合指南 →",
  "mcpGuide": "MCP 設定指南 →",
  "seeAi": "在 DataTug.ai 上查看這三種方式的實際運作 →",
  "installSkills": "安裝技能外掛",
  "integrations": "整合",
  "featuresTitle": "這些路徑中的 AI 功能",
  "features": "DataTug 聊天功能可在瀏覽器和終端機中使用。查詢建構器和結構描述探索可以擴展至包含 AI 建議的聯結、資料表說明和建議查詢；這些功能已列入規劃。",
  "plannedLabel": "規劃中的 AI 功能狀態",
  "sessionHandoff": "在瀏覽器和終端機之間延續 AI 聊天工作階段",
  "compareTitle": "與 SQL 助理和 AI 聊天資料庫工具比較",
  "comparisons": [
    "不執行自由格式 SQL。使用具有型別參數的結構化命令。",
    "確定性：相同的呼叫，相同的結果。執行路徑中沒有模型溫度。",
    "從建構上即安全：快照、試運行和跨資料庫差異比較作為基本要素。",
    "可觀察：機器可解析的輸出、穩定的結束代碼、明確的錯誤。"
  ],
  "compare": "完整比較 →"
};

export const platformHomeCopy = {
  "title": "DataTug 平台",
  "description": "一個開放平台，可從瀏覽器、終端機或透過 AI 代理來探索與理解資料。",
  "brand": "THE DATATUG PLATFORM",
  "lighthouseAlt": "一座燈塔在港口上空閃耀",
  "headline": "一個平台。",
  "headlineAccent": "從您的資料獲得更多。",
  "lede": "使用符合您工作方式的開放工具來探索、連接並自動化資料。將一個問題帶到瀏覽器、終端機或 AI 代理，然後將有用的上下文保持在身邊。",
  "choose": "選擇您的進入方式",
  "docs": "閱讀文件",
  "proof": [
    "開放格式",
    "本地與託管工作流程",
    "為人類與 AI 打造"
  ],
  "heroAlt": "拖船在藍色時刻的港口協同引導船隻的插圖",
  "heroCaption": "DataTug 港口 · 插圖",
  "jumpLabel": "探索平台",
  "jump": [
    "三種進入方式",
    "開放格式",
    "建構於 DataTug 之上",
    "生態系統"
  ],
  "waysKicker": "進入您資料的三種方式",
  "waysTitle": "一個平台。選擇您的工作區。",
  "waysLede": "AI 聊天是瀏覽器工作區和終端機應用程式的一部分。代理技能、MCP 和聊天內檢視是 AI 代理路徑中的功能，並顯示各自狀態。",
  "showcase": {
    "kicker": "探索瀏覽器工作區",
    "title": "您可以自行完成的儀表板。",
    "body": "從完整的 Northwind 儀表板開始，或遵循引導路徑逐一新增卡片。兩條路徑都通向同一個已儲存的看板；教學變更會保留在您的瀏覽器工作階段中。",
    "link": "探索儀表板展示",
    "pending": "準備中"
  },
  "preview": {
    "browserCaption": "瀏覽器 UI 預覽",
    "terminalCaption": "終端機 UI 預覽",
    "agentCaption": "代理 UI 預覽",
    "browser": "瀏覽器工作區預覽",
    "terminal": "終端機工作區預覽",
    "agent": "AI 代理工具預覽",
    "workspace": "工作區",
    "source": "Chinook · SQLite",
    "tables": "資料表",
    "customer": "客戶",
    "invoice": "發票",
    "queryName": "各國總支出",
    "question": "哪些國家有最高的總支出？",
    "run": "執行",
    "results": "結果",
    "country": "國家",
    "invoices": "發票",
    "totalSpend": "總計",
    "aiChat": "AI 聊天",
    "assistant": "DataTug",
    "answer": "以下是總支出最高的國家。",
    "command": "datatug",
    "agentTitle": "編碼代理",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "示意結果",
    "toolSummary": "Chinook · 發票總計 · 3 個國家",
    "askFollowUp": "提出後續問題…",
    "countries": [
      "美國",
      "加拿大",
      "法國"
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
      "title": "在您的瀏覽器中",
      "eyebrow": "DataTug.app",
      "alt": "探索已連接資料結構的插圖",
      "body": "探索專案、檢查結構、使用視覺化查詢建構器拖曳以連接關聯、檢視互動式圖表、與團隊協作，並與 AI 聊天。選擇託管應用程式或探索自託管選項。",
      "links": [
        "開啟 DataTug.app ↗",
        "使用 DataTug 的方式"
      ]
    },
    {
      "title": "在您的終端機中",
      "eyebrow": "終端機 UI 與 CLI",
      "alt": "查詢與終端機工作流程的插圖",
      "body": "使用獨立的 Go 二進位檔以獲得鍵盤驅動的 TUI、AI 聊天、TugQL 查詢、結構探索與驗證，或在可重複的工作流程中使用可腳本化的命令與 dbcopy。",
      "links": [
        "終端機應用程式指南 →",
        "CLI 參考 →"
      ]
    },
    {
      "title": "整合到您的 AI 代理中",
      "eyebrow": "技能、MCP 與結果探索器",
      "alt": "AI 代理整合的插圖",
      "body": "使用 Claude Code 技能進行設定、探索、結構掃描與驗證。連接本地 MCP 伺服器以存取專案、結構和已儲存的 SQL 查詢。MCP Apps 探索器開發者預覽新增了表格和記錄檢視、排序、分頁，以及對已儲存的 SQLite 查詢重新執行參數。已與貢獻者參考主機測試；請參閱設定指南以了解支援範圍。",
      "links": [
        "在 DataTug.ai 上探索技能 ↗",
        "Claude Code 整合指南 →",
        "MCP 設定指南 →",
        "代理 API 參考 →"
      ]
    }
  ],
  "statusesLabel": "能力狀態",
  "foundationKicker": "共享基礎",
  "foundationTitle": "從來源到共享上下文。",
  "foundationLede": "DataTug 將資料工作帶入一個專案，讓人與工具都能隨時回來。每一層都與下一層相連；確切的來源與功能支援取決於目前的產品路徑。",
  "foundationLink": "了解平台如何整合",
  "layers": [
    {
      "title": "您的資料來源",
      "text": "資料庫、API、檔案與雲端服務。支援的集合取決於驅動程式與工作流程。"
    },
    {
      "title": "可重複使用的專案上下文",
      "text": "專案、結構描述、TugQL 查詢與領域語意為人與工具提供共享的工作場所。"
    },
    {
      "title": "三種工作方式",
      "text": "使用瀏覽器工作區、終端機 UI 與 CLI，或將 DataTug 整合到 AI 代理中。"
    }
  ],
  "formatsKicker": "開放格式",
  "formatsTitle": "讓您的資料工作易於理解。",
  "formatsIntro": "您的資料定義、查詢與語意中繼資料屬於您。DataTug 使用人類可讀、Git 版本化的格式，讓團隊能夠檢查、審查與重複使用。",
  "formats": [
    {
      "title": "Git 原生專案",
      "code": ".datatug/",
      "body": "專案定義、環境與已儲存的查詢可以可讀的 JSON 或 YAML 形式保存在您的 Git 儲存庫中。使用熟悉的工具進行分支、在拉取請求中審查變更，並檢視其歷史記錄。",
      "link": "了解 Git 原生專案"
    },
    {
      "title": "TugQL 查詢語言",
      "code": "Tug Query Language · 前身為 DTQL",
      "body": "一種可攜式查詢定義語言，用於跨 SQL、NoSQL 與檔案來源工作。它支援參數、存取策略與查詢組合；來源支援與執行路徑因版本而異。",
      "link": "了解 TugQL 查詢語言"
    },
    {
      "title": "MeaningGraph 註冊表",
      "code": "結構、語意或兩者兼具",
      "body": "MeaningGraph 是資料模型與語意定義的開放註冊表。發佈 DataModel、語意或兩者。ModelSpec 仍是支援的邏輯模型格式；語意連結為選用。DataTug 整合正在規劃中。",
      "link": "探索 MeaningGraph 註冊表"
    }
  ],
  "incident": {
    "kicker": "DATATUG 平台產品",
    "title": "事件揭露真相。Incidentius 保留它。",
    "body": "Incidentius 是 DataTug 平台中即將推出的產品，設想為一個保留事件、其證據與解決方案的地方，讓得來不易的營運洞察能夠為接下來的事情提供參考。它將建立在 DataTug.app 的調查基礎上，幫助工程師在事件展開時保留上下文。",
    "alt": "一本用於記錄事件教訓的開放日誌插圖",
    "caption": "事件學習 · 插圖",
    "statusTitle": "Incidentius 的現狀",
    "status": [
      "Incidentius 登陸頁面",
      "事件工作區",
      "DataTug 引擎整合"
    ],
    "state": [
      "已上線",
      "開發中",
      "規劃中"
    ],
    "explore": "探索 Incidentius",
    "docs": "探索 DataTug 文件"
  },
  "ecosystemKicker": "DATATUG 生態系統",
  "ecosystemTitle": "相連的專案，各自的角色。",
  "ecosystemIntro": "這些專案圍繞 DataTug 形成更廣泛的生態系統。每個專案都有自己的範圍、發佈版本與整合程度。",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTug 生態系統",
      "role": "一個版本化資料庫，將結構化資料以文字檔案形式儲存在 Git 下，旨在支援 Git 支援的 DataTug 專案以及拉取請求或 CI 工作流程。",
      "link": "造訪 inGitDB"
    },
    {
      "name": "DALgo",
      "badge": "DataTug 生態系統",
      "role": "一個用於 Go 的資料庫抽象層。DataTug 使用 DALgo 透過共享介面處理異質資料庫；存取行為取決於設定的來源與策略。",
      "link": "造訪 DALgo"
    },
    {
      "name": "SpecScore",
      "badge": "DataTug 生態系統",
      "role": "一種在更廣泛的工程生態系統中使用的規格與 linting 方法論，使需求與實作可追溯。",
      "link": "造訪 SpecScore"
    }
  ],
  "ecosystemAlt": "港口中相連的資料路徑插圖",
  "ecosystemCaption": "相連的資料路徑 · 插圖",
  "dependencies": "檢視開源依賴清單",
  "wider": "更廣泛生態系統中還有：MeaningGraph（包括 ModelSpec 格式）、OpenVaultDB、UIBubbles 與 Incidentius。",
  "ctaKicker": "從您所在之處開始",
  "ctaTitle": "帶來一個資料問題。",
  "ctaLede": "安裝 CLI、探索文件，或開啟瀏覽器工作區。選擇一條路徑，並隨時查看目前的能力狀態。",
  "openApp": "開啟 DataTug.app",
  "exploreDocs": "探索文件",
  "cliOptions": "CLI 安裝選項",
  "quickInstall": "快速安裝 · macOS 與 Linux",
  "copy": "複製",
  "copyLabel": "複製 macOS 與 Linux CLI 安裝命令",
  "windows": "Windows PowerShell：",
  "copied": "已複製",
  "copyFeedback": "安裝命令已複製。",
  "copyFailed": "複製失敗",
  "clipboardFailed": "剪貼簿存取被封鎖。請選取並複製上方的命令。"
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "強大指令",
  "title": "五個值得了解的指令",
  "lede": "這些指令已經內建於二進位檔中。以下每個指令都在公開範例資料上執行過，顯示的輸出就是指令實際印出的內容。",
  "more": "閱讀頁面",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "比較資料庫的兩個副本：先比較結構變更，再逐表比較每一行。印出計數和確切不同的欄位，或以 JSON 格式輸出相同內容。"
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "在資料庫之間複製資料表，或將資料庫匯出為可提交至 Git 的純文字檔案。目前這些功能支援備份、還原和移動不含日期欄位的資料表，頁面上列出了其他需要先了解的事項。"
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "對資料庫 URL 執行查詢，並以 JSON、JSONL、CSV 或 YAML 格式將資料列輸出到 stdout。除非你關閉存取原則，否則它們會生效。"
    },
    "scanShow": {
      "title": "datatug scan 和 show",
      "text": "將資料庫掃描到 DataTug 專案中，然後以穩定的文字或 JSON 格式印出其結構、資料表和資料行，供代理程式讀取。"
    },
    "skills": {
      "title": "代理技能",
      "text": "DataTug 外掛為 AI 編碼代理提供 CLI 技能。目前有六項可用（install、init、projects、scan、validate、serve）；datasets、queries 和查詢建構器已在外掛中但尚不可用。Compare、copy、export、query run 和 show 沒有對應技能。",
      "link": "查看技能"
    }
  },
  "queryRunLabel": "範例：以 JSON 格式顯示一個資料表的資料列（$key 欄位是每個資料列上印出的內部記錄 ID）",
  "checked": "已使用 datatug {version} 於 {date} 檢查。"
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "使用 datatug compare 在架构和每一行上比较两个数据库：计数、具体不同的字段，以及给代理用的 JSON。在样本数据上的真实输出。",
  "eyebrow": "应用 / CLI / 比较",
  "headline": "准确找出两个数据库之间的差异。",
  "lede": "datatug compare 读取数据库两个副本的架构和每一行，并告诉你哪些被添加、删除或更改。人们阅读文本。代理和脚本阅读 JSON。",
  "problemTitle": "它解决的问题",
  "problem": [
    "你恢复了备份、运行了迁移，或在环境之间复制了数据，你需要证明副本匹配，而不是行数。",
    "测试或暂存数据库已偏离参考，你需要知道哪些表和哪些字段，而不仅仅是某些东西不同。",
    "你希望代理从事实中回答“什么改变了？”。比较读取每个表的每一行并首先报告架构更改，因此答案不依赖于样本。"
  ],
  "exampleTitle": "一次真实运行",
  "exampleIntro": "公共 Northwind 示例数据库的两个 SQLite 副本。右侧副本有四个种子差异：两个价格更改，一个类别添加，一个发货人删除，以及 Regions 中添加了一列。",
  "steps": {
    "setup": {
      "label": "1. 制作两个副本并植入差异",
      "text": "需要 git、curl、sqlite3 和 datatug CLI。演示项目提供环境以及命令所需的数据库名称。"
    },
    "run": {
      "label": "2. 比较它们",
      "text": "两侧的环境都是 dev；--left-source 和 --right-source 将每一侧绑定到环境变量中保存的数据库 URL，因此命令行中不会出现连接字符串。",
      "outputLabel": "输出，完整"
    }
  },
  "agentsTitle": "对于代理和脚本",
  "agentsText": "添加 --json，相同的比较会作为一个 JSON 文档返回：摘要、架构更改，以及每个表的一个条目，包含其计数，并且使用 --details 时，返回不同的记录。",
  "agentSteps": {
    "json": {
      "label": "请求 JSON 并读取你需要的内容",
      "outputLabel": "输出，完整"
    }
  },
  "agentNotes": [
    "无论数据库是否不同，退出状态都是 0（用此运行和相同对检查）。要门控管道，请从 JSON 读取 summary，并在 added、removed 或 changed 不为零时自行失败。",
    "--details 仅限制打印或返回的示例记录数量（--limit，默认 100）。每一行仍然被比较。",
    "目前没有用于 compare 的 DataTug 技能，因此 AI 编码代理在 shell 中运行该命令。技能是后续工作。"
  ],
  "limitsTitle": "本页不声称的内容",
  "limitsIntro": "示例是 SQLite 对 SQLite，这就是本页运行的全部内容。",
  "limits": [
    "该命令读取 DataTug 项目为其环境声明的两个数据库，并且你用 --left-source 和 --right-source 绑定每一侧。它不接受两个裸数据库 URL。",
    "日期是严格的。Northwind 存储诸如 1968-12-08（Employees.BirthDate）的日期，compare 会读取它们。Chinook 示例在其 DATETIME 列中存储 1962-02-18 00:00:00，而 compare 在 Employee.BirthDate 上停止并显示“不支持的临时值字符串”（datatug 0.78.0）。",
    "对演示数据库的 SQLite 与 PostgreSQL 副本进行的单独检查（datatug 0.78.0，DATATUG_PREVIEW_POSTGRES=1，--right-schema）不属于本页，并发现作为当前限制：compare 拒绝 Chinook、Northwind 和 AdventureWorks 副本，因为它们发布时“共享列具有不兼容的 DALgo 类型”（日期或日期时间对文本，DECIMAL_TEXT 对数值）；它在键匹配的表上报告“外键不同”（来自该单独检查；比较相同的 Chinook 副本 PostgreSQL 对 PostgreSQL 显示没有外键差异）；它在差异上退出 0；并且，对于托管 PostgreSQL 副本，它在小型数据库上花费约 9 到 20 秒，在 AdventureWorks 上花费约 65 到 96 秒。",
    "帮助还列出了 BigQuery 源、重命名表的表和键映射，以及无键表。本页未运行任何这些内容，因此此处不承诺任何内容。",
    "这些计时是针对托管 PostgreSQL 副本的，因此它们主要是网络时间，而不是比较速度（拒绝在本地花费约 0.1 秒）。没有关于速度或规模的声称。",
    "仅存在于一侧的列会作为架构更改报告一次，然后在每一行上作为更改的值报告，如上面的 Regions 行所示（null 到 null）。"
  ],
  "startTitle": "尝试它",
  "startText": "安装 CLI，然后运行上面的命令。对于每个标志，运行 datatug compare -h；CLI 参考有相同的列表。",
  "docsLabel": "CLI 参考：datatug compare",
  "back": "返回 CLI 页面",
  "skillsNote": "使用 AI 编码代理？技能页面列出了 DataTug 插件涵盖的内容。",
  "skillsLink": "技能",
  "checked": "在 {date} 使用 datatug {version} 运行，仅限公共样本数据。",
  "pathNote": "记录输出中的路径显示为 /work，即运行所在的文件夹。其他内容未编辑。",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "複製與匯出資料庫",
  "description": "使用 datatug db copy 在資料庫之間複製資料表，使用 datatug db export 將資料庫匯出為適合 Git 的檔案，並用 datatug compare 驗證複製結果。目前適用於沒有日期欄位的資料表。在範例資料上顯示真實輸出。",
  "eyebrow": "應用程式 / CLI / db copy 與 db export",
  "headline": "備份、還原和移動沒有日期欄位的資料表，然後驗證複製。",
  "lede": "datatug db copy 將資料表從一個資料庫複製到另一個。datatug db export 將資料庫寫成純檔案，你可以保存在 Git 中。之後執行 datatug compare，檢查不依賴信任。目前這對沒有日期欄位的資料表是可靠的；限制列在範例下方。",
  "problemTitle": "它們解決的問題",
  "problem": [
    "備份與還原：將資料庫的副本保存為 Git 中的可讀檔案，並在需要時載入回資料庫。",
    "遷移或部署：將資料表從一個環境移動到另一個環境，全部或選定部分，無需為每個資料表編寫腳本。",
    "信任：在任何複製之後，逐行比較結果與來源，而不是僅計算行數。"
  ],
  "exampleTitle": "真實的往返過程",
  "exampleIntro": "從公開的 Northwind 範例資料庫開始，將其複製到第二個 SQLite 檔案，匯出到 inGitDB 檔案，從這些檔案還原到第三個檔案，並將每個結果與來源比較。",
  "steps": {
    "setup": {
      "label": "1. 範例的工作副本",
      "text": "這會刪除檢視表和四個有日期欄位或引用它們的資料表。日期是下面列出的第一個限制。"
    },
    "backup": {
      "label": "2. 複製到另一個資料庫",
      "text": "目標 SQLite 檔案必須在執行 db copy 之前存在；一個由 sqlite3 建立的空檔案即可。",
      "outputLabel": "輸出"
    },
    "verify": {
      "label": "3. 使用 compare 檢查複製",
      "text": "每一行都匹配。三行架構是真實的：複製不攜帶外鍵，而 compare 報告的正是這一點。",
      "outputLabel": "輸出，完整"
    },
    "export": {
      "label": "4. 匯出為可提交的檔案",
      "text": "每個資料表一個 records 檔案，放在一個尚不存在的資料夾中；該資料夾僅在寫入所有資料表後出現。",
      "outputLabel": "輸出（省略了匯出首先打印的 {n} 行帶時間戳的日誌）"
    },
    "restore": {
      "label": "5. 從這些檔案還原並再次比較",
      "text": "還原的檔案與步驟 3 中的副本比較相同：267 個未更改，沒有新增、移除或更改。",
      "outputLabel": "輸出，完整"
    },
    "partial": {
      "label": "6. 複製資料庫的一部分",
      "text": "使用 --include 或 --exclude 選擇資料表，使用 --where 選擇行。第一次執行成功。",
      "outputLabel": "輸出"
    },
    "again": {
      "label": "7. 再次執行相同的複製",
      "text": "目標資料表已經包含那些行，因此命令拒絕並以 1 退出，除非你傳遞 --overwrite=recreate 或 --overwrite=reload。",
      "outputLabel": "輸出（退出狀態 1）"
    }
  },
  "agentsTitle": "對於代理和腳本",
  "agentsText": "兩個命令都接受普通標誌並將進度和錯誤打印到 stderr；目前它們沒有 --json。對於機器可讀的判定，以 datatug compare --json 結束並讀取其摘要，如 compare 頁面所示。",
  "agentSteps": {},
  "agentNotes": [
    "錯誤以非零退出：上面的拒絕中為 1，下面限制中列出的日期和缺失檔案情況下為 4；成功複製退出 0。",
    "--progress 在複製時在 stderr 上為每個資料表打印一行。",
    "目前沒有用於 db copy 或 db export 的 DataTug 技能。"
  ],
  "limitsTitle": "首先了解這些限制",
  "limitsIntro": "使用 datatug 0.78.0 檢查。這些是此頁面上運行的真實發現，不是猜測。",
  "limits": [
    "僅限資料表。檢視表不會被複製，外鍵不會攜帶到副本（compare 將它們報告為架構差異）。",
    "日期尚不安全。將 SQLite 複製到 SQLite 會將日期文字（如 1968-12-08）重寫為 \"1968-12-08 00:00:00 +0000 UTC\" 並退出 0，然後 compare 拒絕讀取副本（\"unsupported temporal value string\"）。這就是範例刪除 Employees 和 Orders 的原因。",
    "目標 SQLite 檔案必須已經存在。如果不存在，錯誤會說 \"source file does not exist\" 並建議運行 datatug demo，這不是修復方法；創建一個空檔案，如步驟 2 所做。",
    "db export 檢查外鍵並在它們指向的資料表缺失時停止，不寫入任何內容。",
    "範例移動 SQLite 和 inGitDB 資料。幫助列出了 PostgreSQL 和 BigQuery 目標；此頁面沒有運行任何一個，因此沒有承諾。",
    "沒有給出速度或大小數字；沒有為發布測量任何數據。"
  ],
  "startTitle": "試一試",
  "startText": "安裝 CLI，然後在空資料夾中運行上面的命令。對於每個標誌，運行 datatug db copy -h 和 datatug db export -h。",
  "docsLabel": "CLI 參考：datatug db",
  "back": "返回 CLI 頁面",
  "skillsNote": "使用 AI 編碼代理？技能頁面列出了 DataTug 插件涵蓋的內容。",
  "skillsLink": "技能",
  "checked": "使用 datatug {version} 於 {date} 運行，僅在公開範例資料上。",
  "pathNote": "記錄輸出中的路徑顯示為 /work，即運行所在的資料夾。唯一的其他編輯是步驟 4 中指定的那個。",
  "helpHint": "datatug db copy -h"
};
