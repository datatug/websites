import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "DataTug コマンドラインアプリケーション — 人向けの TUI、パイプラインと AI エージェント向けの CLI。",
  "eyebrow": "アプリ / CLI",
  "headline": "1つのバイナリ。2つのモード。",
  "lede": "datatug は単一のバイナリとして提供され、人向けの全画面 TUI と、シェルパイプラインや AI エージェント向けのワンショット CLI コマンドを備えています。",
  "tuiTitle": "モード 1 — TUI (インタラクティブ)",
  "tui": "人向けの全画面テキスト UI。プロジェクトピッカー、スキーマツリー、クエリエディタ、結果ペイン、履歴。開発者ワークステーションでのアドホックな探索に最適です。",
  "tty": "TTY が必要です。対応ターミナル: iTerm2、Alacritty、kitty、Terminal.app、Windows Terminal。",
  "cliTitle": "モード 2 — パラメータ付き CLI (stdin / stdout)",
  "cli": "ワンショットコマンド。フラグおよび (該当する場合) stdin からパラメータを読み取ります。結果は stdout に、診断情報は stderr に書き込みます。`query run` などのコマンドは `--format` でフォーマットを選択し (デフォルトはグリッド、または json、jsonl、csv、yaml)、`compare` には `--json` があります。シェルパイプライン、CI ジョブ、Makefile、AI エージェント向けです。",
  "query": "データベース URL またはプロジェクトの保存済みクエリに対してクエリを実行し、JSON、CSV、またはグリッドとして出力します。",
  "snapshot": "プロジェクト / データベースのスナップショットを作成、一覧表示、復元します。",
  "diff": "データベースの2つのコピーを比較します: まずスキーマの変更、次にすべての行。",
  "schema": "スキャンされたプロジェクトのスキーマ、テーブル、列をテキストまたは JSON で出力します。",
  "reference": "すべてのコマンドとフラグ: `datatug -h` と `datatug <command> -h`、およびドキュメントの CLI リファレンス。"
};

export const aiCopy = {
  "title": "AI",
  "description": "AIエージェントとAIコーディングアシスタントのためのDataTug — インテリジェントな意図の下での決定論的な実行。",
  "eyebrow": "AI",
  "headline": "AIにデータを安全に扱わせる。",
  "lede": "AIが意図を決定し、DataTugが決定論的に実行します。自律型エージェントとAIコーディングアシスタントの両方向けに、モデルが信頼できる安定した契約を備えて構築されています。",
  "whyTitle": "なぜAI向けのサーフェスが必要なのか?",
  "why": "LLMは何をすべきかを選択することに優れています。しかし、本番データに対して安全に実行される自由形式のSQLを生成することは信頼できません。DataTugは、モデルが代わりに呼び出す構造化コマンドレイヤーでそのギャップを埋めます。",
  "whyAria": "AIインターフェースが必要な理由",
  "waysTitle": "DataTugとAIで連携する3つの方法",
  "waysAria": "DataTugとAIで連携する3つの方法",
  "statusesLabel": "機能ステータス",
  "ways": [
    {
      "title": "ブラウザ内で",
      "text": "ホストされたDataTugアプリでプロジェクトを探索し、データを検査し、クエリを構築し、AIとチャットできます。ブラウザチャットは、設定されたパスに応じて、独自のプロバイダキーまたはマネージドAIを使用できます。",
      "first": "DataTug.appを開く",
      "label": "開始方法"
    },
    {
      "title": "ターミナルで",
      "text": "インタラクティブなTUIを使用し、データについて平易な言葉でチャットしたり、スクリプトやパイプラインで繰り返し可能なコマンドを実行したりできます。ブラウザとターミナルのチャットパスは、サーフェス間でセッションを引き渡すことができます。",
      "first": "datatug chat",
      "label": "開始方法"
    },
    {
      "title": "AIエージェントに統合",
      "text": "Claude Codeスキルは、プロジェクトのセットアップ、検出、スキーマスキャン、検証をサポートします。ローカルMCPサーバーは、プロジェクト検出、スキーマ、保存されたSQLクエリを公開します。MCP Appsエクスプローラーの開発者プレビューで、保存されたSQLiteの結果をテーブルとレコードとして探索し、行を並べ替えたりページングしたり、パラメータ付きでクエリを再実行したりできます。コントリビューター向けリファレンスホストでテスト済みです。サポート範囲についてはMCPガイドを参照してください。",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "開始方法"
    }
  ],
  "openApp": "DataTug.appを開く ↗",
  "terminalGuide": "ターミナルアプリガイドを読む →",
  "skillsGuide": "Claude Code統合ガイド →",
  "mcpGuide": "MCPセットアップガイド →",
  "seeAi": "DataTug.aiで3つの方法を実際に確認 →",
  "installSkills": "スキルプラグインをインストール",
  "integrations": "統合",
  "featuresTitle": "これらのパス内のAI機能",
  "features": "DataTugチャットはブラウザとターミナルで利用できます。クエリビルダーとスキーマ検出は、AIによる結合提案、テーブル説明、クエリ提案を含むように拡張される可能性があります。これらの機能は計画中です。",
  "plannedLabel": "計画中のAI機能ステータス",
  "sessionHandoff": "ブラウザとターミナル間でAIチャットセッションを引き継ぐ",
  "compareTitle": "SQLアシスタントやAIチャットDBツールとの比較",
  "comparisons": [
    "自由形式のSQL実行はありません。型付きパラメータを持つ構造化コマンドです。",
    "決定論的:同じ呼び出し、同じ結果。実行パスにモデルの温度はありません。",
    "構造的に安全:スナップショット、ドライラン、クロスDB差分をプリミティブとして提供。",
    "観測可能:機械解析可能な出力、安定した終了コード、明示的なエラー。"
  ],
  "compare": "完全比較 →"
};

export const platformHomeCopy = {
  "title": "DataTug Platform",
  "description": "ブラウザ、ターミナル、またはAIエージェントからデータを探索・理解するためのオープンプラットフォームです。",
  "brand": "THE DATATUG PLATFORM",
  "lighthouseAlt": "港を照らす灯台",
  "headline": "ひとつのプラットフォーム。",
  "headlineAccent": "データをもっと活用。",
  "lede": "あなたの働き方に合ったオープンツールで、データを探索・接続・自動化しましょう。ひとつの質問をブラウザ、ターミナル、またはAIエージェントに持ち込み、有用なコンテキストを手元に保てます。",
  "choose": "利用方法を選択",
  "docs": "ドキュメントを読む",
  "proof": [
    "オープンフォーマット",
    "ローカルおよびホスト型ワークフロー",
    "人とAIのために構築"
  ],
  "heroAlt": "ブルーアワーの港で船を導くために協力するタグボートのイラスト",
  "heroCaption": "DataTugの港 · イラスト",
  "jumpLabel": "プラットフォームを探索",
  "jump": [
    "3つの利用方法",
    "オープンフォーマット",
    "DataTugで構築",
    "エコシステム"
  ],
  "waysKicker": "データへの3つの入口",
  "waysTitle": "ひとつのプラットフォーム。ワークスペースを選択。",
  "waysLede": "AIチャットはブラウザワークスペースとターミナルアプリの両方に組み込まれています。エージェントスキル、MCP、チャット内ビューはAIエージェントの経路内の機能であり、それぞれのステータスが表示されます。",
  "showcase": {
    "kicker": "ブラウザワークスペースを探索",
    "title": "自分で完成できるダッシュボード。",
    "body": "完成済みのNorthwindダッシュボードから始めるか、カードを1枚ずつ追加するガイド付きパスに従います。どちらのパスも同じ保存済みボードに到達します。チュートリアルの変更はブラウザセッション内に保持されます。",
    "link": "ダッシュボードショーケースを探索",
    "pending": "準備中"
  },
  "preview": {
    "browserCaption": "ブラウザUIプレビュー",
    "terminalCaption": "ターミナルUIプレビュー",
    "agentCaption": "エージェントUIプレビュー",
    "browser": "ブラウザワークスペースプレビュー",
    "terminal": "ターミナルワークスペースプレビュー",
    "agent": "AIエージェントツールプレビュー",
    "workspace": "ワークスペース",
    "source": "Chinook · SQLite",
    "tables": "テーブル",
    "customer": "Customer",
    "invoice": "Invoice",
    "queryName": "国別の合計支出",
    "question": "合計支出が最も高い国はどこですか？",
    "run": "実行",
    "results": "結果",
    "country": "国",
    "invoices": "請求書",
    "totalSpend": "合計",
    "aiChat": "AIチャット",
    "assistant": "DataTug",
    "answer": "合計支出が最も高い国は次のとおりです。",
    "command": "datatug",
    "agentTitle": "コーディングエージェント",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "例示的な結果",
    "toolSummary": "Chinook · 請求書合計 · 3か国",
    "askFollowUp": "フォローアップを質問…",
    "countries": [
      "USA",
      "Canada",
      "France"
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
      "title": "ブラウザで",
      "eyebrow": "DataTug.app",
      "alt": "接続されたデータスキーマを探索するイラスト",
      "body": "プロジェクトを探索し、スキーマを検査し、ビジュアルクエリビルダーでリレーションシップをドラッグして結合し、インタラクティブなチャートを表示し、チームで共同作業し、AIとチャットできます。ホスト型アプリを選択するか、セルフホスト型のオプションを探索してください。",
      "links": [
        "DataTug.appを開く ↗",
        "DataTugの利用方法"
      ]
    },
    {
      "title": "ターミナルで",
      "eyebrow": "Terminal UI & CLI",
      "alt": "クエリとターミナルのワークフローのイラスト",
      "body": "スタンドアロンのGoバイナリを使用して、キーボード駆動のTUI、AIチャット、TugQLクエリ、スキーマの探索と検証、または繰り返し可能なワークフローでのスクリプト可能なコマンドとdbcopyを利用できます。",
      "links": [
        "ターミナルアプリガイド →",
        "CLIリファレンス →"
      ]
    },
    {
      "title": "AIエージェントに統合",
      "eyebrow": "Skills、MCP & 結果エクスプローラー",
      "alt": "AIエージェント統合のイラスト",
      "body": "Claude Codeスキルを使用して、セットアップ、検出、スキーマスキャン、検証を行います。ローカルMCPサーバーに接続して、プロジェクト、スキーマ、保存済みSQLクエリを利用します。MCP Appsエクスプローラーの開発者プレビューでは、保存済みSQLiteクエリのテーブルビューとレコードビュー、並べ替え、ページング、パラメータの再実行が追加されます。コントリビューター向けリファレンスホストでテスト済みです。サポート範囲についてはセットアップガイドを参照してください。",
      "links": [
        "DataTug.aiでスキルを探索 ↗",
        "Claude Code統合ガイド →",
        "MCPセットアップガイド →",
        "エージェントAPIリファレンス →"
      ]
    }
  ],
  "statusesLabel": "機能ステータス",
  "foundationKicker": "共通の基盤",
  "foundationTitle": "ソースから共有コンテキストへ。",
  "foundationLede": "DataTugは、人とツールが立ち戻れるプロジェクトへデータ作業をもたらします。各レイヤーは次のレイヤーへとつながり、対応するソースと機能の正確な範囲は現在の製品パスによって異なります。",
  "foundationLink": "プラットフォームの構成を見る",
  "layers": [
    {
      "title": "あなたのデータソース",
      "text": "データベース、API、ファイル、クラウドサービス。対応する範囲はドライバーとワークフローによって異なります。"
    },
    {
      "title": "再利用可能なプロジェクトコンテキスト",
      "text": "プロジェクト、スキーマ、TugQLクエリ、ドメインの意味づけが、人とツールに共有の作業場所を提供します。"
    },
    {
      "title": "3つの作業方法",
      "text": "ブラウザワークスペース、ターミナルUIとCLI、またはDataTugをAIエージェントに統合して利用できます。"
    }
  ],
  "formatsKicker": "オープンフォーマット",
  "formatsTitle": "データ作業を理解可能なままに。",
  "formatsIntro": "データ定義、クエリ、セマンティックメタデータはあなたのものです。DataTugは、チームが検査・レビュー・再利用できる、人間が読めるGitバージョン管理されたフォーマットを使用します。",
  "formats": [
    {
      "title": "Gitネイティブなプロジェクト",
      "code": ".datatug/",
      "body": "プロジェクト定義、環境、保存済みクエリは、読みやすいJSONまたはYAMLとしてGitリポジトリに保持できます。ブランチを切り、プルリクエストで変更をレビューし、使い慣れたツールで履歴を確認できます。",
      "link": "Gitネイティブなプロジェクトについて学ぶ"
    },
    {
      "title": "TugQLクエリ言語",
      "code": "Tug Query Language · 旧DTQL",
      "body": "SQL、NoSQL、ファイルソースをまたいで作業するためのポータブルなクエリ定義言語です。パラメータ、アクセスポリシー、クエリの合成をサポートします。ソース対応と実行パスはリリースによって異なります。",
      "link": "TugQLクエリ言語について学ぶ"
    },
    {
      "title": "MeaningGraphレジストリ",
      "code": "構造、意味、またはその両方",
      "body": "MeaningGraphはデータモデルとセマンティック定義のためのオープンレジストリです。DataModel、意味、またはその両方を公開できます。ModelSpecは引き続きサポートされる論理モデル形式であり、セマンティックリンクは任意です。DataTugとの統合は計画中です。",
      "link": "MeaningGraphレジストリを見る"
    }
  ],
  "incident": {
    "kicker": "DATATUGプラットフォーム製品",
    "title": "インシデントは真実を浮き彫りにする。Incidentiusはそれを保存する。",
    "body": "IncidentiusはDataTugプラットフォームにおける今後の製品であり、インシデント、その証拠、解決策を保存し、苦労して得た運用上の洞察を次の対応に活かせる場として構想されています。DataTug.appの調査基盤の上に構築され、インシデントの進行中にエンジニアがコンテキストを保持できるよう支援する予定です。",
    "alt": "インシデントから得た教訓を記録する開かれたログブックのイラスト",
    "caption": "インシデント学習 · イラスト",
    "statusTitle": "Incidentiusの現状",
    "status": [
      "Incidentiusランディングページ",
      "インシデントワークスペース",
      "DataTugエンジン統合"
    ],
    "state": [
      "公開中",
      "開発中",
      "計画中"
    ],
    "explore": "Incidentiusを見る",
    "docs": "DataTugドキュメントを見る"
  },
  "ecosystemKicker": "DATATUGエコシステム",
  "ecosystemTitle": "つながるプロジェクト、それぞれの役割。",
  "ecosystemIntro": "これらのプロジェクトはDataTugを中心としたより広いエコシステムを形成しています。それぞれに独自のスコープ、リリース、統合レベルがあります。",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTugエコシステム",
      "role": "Git配下のテキストファイルに構造化データを保存するバージョン管理されたデータベース。GitベースのDataTugプロジェクトやプルリクエスト・CIワークフローを支えるよう設計されています。",
      "link": "inGitDBを見る"
    },
    {
      "name": "DALgo",
      "badge": "DataTugエコシステム",
      "role": "Go向けのデータベース抽象化レイヤー。DataTugはDALgoを通じて共通インターフェースで異種データベースを扱います。アクセス動作は設定されたソースとポリシーによって異なります。",
      "link": "DALgoを見る"
    },
    {
      "name": "SpecScore",
      "badge": "DataTugエコシステム",
      "role": "要件と実装を追跡可能にするために、より広いエンジニアリングエコシステムで使用される仕様策定とリンティングの方法論です。",
      "link": "SpecScoreを見る"
    }
  ],
  "ecosystemAlt": "港をまたいでつながるデータパスのイラスト",
  "ecosystemCaption": "つながるデータパス · イラスト",
  "dependencies": "オープンソース依存関係一覧を見る",
  "wider": "より広いエコシステムには、MeaningGraph（ModelSpec形式を含む）、OpenVaultDB、UIBubbles、Incidentiusもあります。",
  "ctaKicker": "今いる場所から始める",
  "ctaTitle": "データの問いをひとつ持ってきてください。",
  "ctaLede": "CLIをインストールするか、ドキュメントを閲覧するか、ブラウザワークスペースを開いてください。パスを選び、現在の機能ステータスを確認しながら進められます。",
  "openApp": "DataTug.appを開く",
  "exploreDocs": "ドキュメントを見る",
  "cliOptions": "CLIインストールオプション",
  "quickInstall": "クイックインストール · macOS & Linux",
  "copy": "コピー",
  "copyLabel": "macOSおよびLinux向けCLIインストールコマンドをコピー",
  "windows": "Windows PowerShell:",
  "copied": "コピーしました",
  "copyFeedback": "インストールコマンドをコピーしました。",
  "copyFailed": "コピーに失敗しました",
  "clipboardFailed": "クリップボードへのアクセスがブロックされました。上記のコマンドを選択してコピーしてください。"
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "強力なコマンド",
  "title": "知っておくべき5つのコマンド",
  "lede": "これらは現在バイナリに含まれています。以下の各コマンドは公開サンプルデータで実行され、表示されている出力はコマンドが出力したものです。",
  "more": "ページを読む",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "データベースの2つのコピーを比較します。まずスキーマの変更、次にすべての行をテーブルごとに比較します。件数と異なる正確なフィールドを出力するか、JSONとして同じものを出力します。"
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "データベース間でテーブルをコピーするか、データベースをGitにコミットできるプレーンファイルにエクスポートします。現在、日付列のないテーブルのバックアップ、復元、移動が可能で、ページには他に最初に知っておくべきことが記載されています。"
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "データベースURLに対してクエリを実行し、行をJSON、JSONL、CSV、またはYAMLとして標準出力に出力します。アクセスポリシーは無効にしない限り適用されます。"
    },
    "scanShow": {
      "title": "datatug scan and show",
      "text": "データベースをスキャンしてDataTugプロジェクトに取り込み、そのスキーマ、テーブル、列をエージェントが読める安定したテキストまたはJSONとして出力します。"
    },
    "skills": {
      "title": "エージェントスキル",
      "text": "DataTugプラグインは、AIコーディングエージェントにCLIのスキルを提供します。現在6つが動作します（install、init、projects、scan、validate、serve）。datasets、queries、query builderはプラグインに含まれていますが、まだ使用できません。Compare、copy、export、query run、showにはスキルがありません。",
      "link": "スキルを見る"
    }
  },
  "queryRunLabel": "例: 1つのテーブルの行をJSONで表示（$keyフィールドはコマンドがすべての行に出力する内部レコードIDです）",
  "checked": "datatug {version} で {date} に確認済み。"
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "datatug compare でスキーマと全行を比較: 件数、異なるフィールド、エージェント向け JSON。サンプルデータでの実際の出力。",
  "eyebrow": "アプリ / CLI / 比較",
  "headline": "2つのデータベースの違いを正確に把握。",
  "lede": "datatug compare はデータベースの2つのコピーのスキーマと全行を読み取り、追加・削除・変更された内容を通知します。人間はテキストを読み、エージェントやスクリプトは JSON を読みます。",
  "problemTitle": "解決する問題",
  "problem": [
    "バックアップを復元したり、マイグレーションを実行したり、環境間でデータをコピーした後、行数ではなくコピーが一致している証拠が必要です。",
    "テストまたはステージングデータベースが参照からずれており、何かが違うというだけでなく、どのテーブルとどのフィールドが違うのかを知る必要があります。",
    "エージェントに「何が変わったか？」を事実から答えさせたい。比較は全テーブルの全行を読み取り、最初にスキーマ変更を報告するので、答えはサンプルに依存しません。"
  ],
  "exampleTitle": "実際の実行",
  "exampleIntro": "公開 Northwind サンプルデータベースの2つの SQLite コピー。右側のコピーには4つの seeded 差分があります: 2つの価格が変更され、1つのカテゴリが追加され、1つの shipper が削除され、Regions に1つの列が追加されています。",
  "steps": {
    "setup": {
      "label": "1. 2つのコピーを作成し、差分をシードする",
      "text": "git、curl、sqlite3、および datatug CLI が必要です。デモプロジェクトはコマンドが必要とする環境とデータベース名を提供します。"
    },
    "run": {
      "label": "2. それらを比較する",
      "text": "環境は両側とも dev です。--left-source と --right-source は、各側を環境変数に保持されたデータベース URL にバインドするので、コマンドラインに接続文字列は現れません。",
      "outputLabel": "出力、完全"
    }
  },
  "agentsTitle": "エージェントとスクリプト向け",
  "agentsText": "--json を追加すると、同じ比較が1つの JSON ドキュメントとして返されます: サマリ、スキーマ変更、および各テーブルごとのエントリ（その件数と、--details 指定時は異なるレコード）。",
  "agentSteps": {
    "json": {
      "label": "JSON を要求し、必要なものを読む",
      "outputLabel": "出力、完全"
    }
  },
  "agentNotes": [
    "終了ステータスはデータベースが異なるかどうかに関わらず 0 です（この実行と同一ペアで確認済み）。パイプラインをゲートするには、JSON から summary を読み、added、removed、changed がゼロでない場合に自分で失敗させてください。",
    "--details は出力または返される例レコードの数を制限するだけです（--limit、デフォルト100）。すべての行は依然として比較されます。",
    "compare 用の DataTug スキルはまだないため、AI コーディングエージェントはシェルでコマンドを実行します。スキルはフォローアップです。"
  ],
  "limitsTitle": "このページが主張しないこと",
  "limitsIntro": "例は SQLite 対 SQLite であり、このページで実行したのはそれだけです。",
  "limits": [
    "コマンドは DataTug プロジェクトが環境用に宣言した2つのデータベースを読み取り、各側を --left-source と --right-source でバインドします。2つの裸のデータベース URL を受け取るわけではありません。",
    "日付は厳密です。Northwind は 1968-12-08（Employees.BirthDate）のような日付を保存し、compare はそれらを読み取ります。Chinook サンプルは DATETIME 列に 1962-02-18 00:00:00 を保存し、compare は Employee.BirthDate で「unsupported temporal value string」で停止します（datatug 0.78.0）。",
    "デモデータベースの SQLite 対 PostgreSQL コピーの別チェック（datatug 0.78.0、DATATUG_PREVIEW_POSTGRES=1、--right-schema）はこのページの一部ではなく、現在の制限として次を発見しました: compare は Chinook、Northwind、AdventureWorks のコピーを出荷時のまま「shared columns have incompatible DALgo types」（date または datetime 対 text、DECIMAL_TEXT 対 numeric）で拒否しました。キーが一致するテーブルで「foreign keys differ」を報告しました（その別チェックから; 同一の Chinook コピーを PostgreSQL 対 PostgreSQL で比較すると外部キーの違いは示されませんでした）。差異があっても終了コード 0 でした。そして、ホストされた PostgreSQL コピーに対して、小さいデータベースでは約9～20秒、AdventureWorks では約65～96秒かかりました。",
    "ヘルプには BigQuery ソース、名前変更されたテーブルのテーブルとキーのマッピング、キーレステーブルもリストされています。このページではそれらのいずれも実行されていないため、ここでは何も約束されません。",
    "これらのタイミングはホストされた PostgreSQL コピーに対するもので、ほとんどがネットワーク時間であり、比較速度ではありません（拒否はローカルで約0.1秒）。速度やスケールについての主張はありません。",
    "片側にのみ存在する列は、スキーマ変更として一度報告され、その後すべての行で変更された値としても報告されます（上記の Regions 行が示すように、null から null）。"
  ],
  "startTitle": "試してみる",
  "startText": "CLI をインストールし、上記のコマンドを実行します。すべてのフラグについては datatug compare -h を実行してください。CLI リファレンスにも同じリストがあります。",
  "docsLabel": "CLI リファレンス: datatug compare",
  "back": "CLI ページに戻る",
  "skillsNote": "AI コーディングエージェントを使用していますか？スキルページに DataTug プラグインがカバーする内容がリストされています。",
  "skillsLink": "スキル",
  "checked": "{date} に datatug {version} で実行、公開サンプルデータのみ。",
  "pathNote": "記録された出力のパスは /work（実行が行われたフォルダ）として表示されています。他は何も編集されていません。",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "データベースのコピーとエクスポート",
  "description": "datatug db copy でデータベース間のテーブルをコピーし、datatug db export でデータベースを Git フレンドリーなファイルにエクスポートし、datatug compare でコピーを検証します。現在は日付列のないテーブルで動作します。サンプルデータでの実際の出力です。",
  "eyebrow": "アプリ / CLI / db copy と db export",
  "headline": "日付列のないテーブルをバックアップ、復元、移動し、コピーを検証する。",
  "lede": "datatug db copy はあるデータベースから別のデータベースへテーブルをコピーします。datatug db export はデータベースを Git に保存できるプレーンファイルとして書き出します。その後 datatug compare を実行すれば、検証は信頼に依存しません。現在、日付列のないテーブルでは信頼できます。制限は例の下に記載しています。",
  "problemTitle": "解決する問題",
  "problem": [
    "バックアップと復元: データベースのコピーを Git 内の読み取り可能なファイルとして保持し、必要に応じてデータベースに戻します。",
    "移行またはデプロイ: テーブルごとにスクリプトを書かずに、テーブルをある環境から別の環境へ移動します（すべて、または選択した部分）。",
    "信頼性: コピー後、行数を数えるのではなく、結果をソースと行ごとに比較します。"
  ],
  "exampleTitle": "実際のラウンドトリップ",
  "exampleIntro": "公開 Northwind サンプルデータベースから開始し、2 つ目の SQLite ファイルにコピーし、inGitDB ファイルにエクスポートし、それらのファイルから 3 つ目のファイルに復元し、各結果をソースと比較します。",
  "steps": {
    "setup": {
      "label": "1. サンプルの作業コピー",
      "text": "これによりビューと、日付列を持つまたはそれらを参照する 4 つのテーブルが削除されます。日付は以下に記載する最初の制限です。"
    },
    "backup": {
      "label": "2. 別のデータベースにコピー",
      "text": "db copy を実行する前にターゲット SQLite ファイルが存在している必要があります。sqlite3 で作成した空のファイルで十分です。",
      "outputLabel": "出力"
    },
    "verify": {
      "label": "3. compare でコピーを確認",
      "text": "すべての行が一致します。3 つのスキーマ行は実際のものです。コピーは外部キーを引き継がず、compare はまさにそれを報告します。",
      "outputLabel": "出力（完全）"
    },
    "export": {
      "label": "4. コミット可能なファイルにエクスポート",
      "text": "テーブルごとに 1 つのレコードファイルを、まだ存在しないフォルダに作成します。フォルダはすべてのテーブルが書き込まれた後にのみ表示されます。",
      "outputLabel": "出力（最初に出力される {n} 行のタイムスタンプ付きログ行は省略）"
    },
    "restore": {
      "label": "5. それらのファイルから復元し、再度比較",
      "text": "復元されたファイルはステップ 3 のコピーと同じ比較結果になります: 267 件変更なし、追加、削除、変更なし。",
      "outputLabel": "出力（完全）"
    },
    "partial": {
      "label": "6. データベースの一部をコピー",
      "text": "--include または --exclude でテーブルを、--where で行を選択します。最初の実行は成功します。",
      "outputLabel": "出力"
    },
    "again": {
      "label": "7. 同じコピーを再度実行",
      "text": "ターゲットテーブルには既にそれらの行が含まれているため、--overwrite=recreate または --overwrite=reload を渡さない限りコマンドは拒否し、終了コード 1 で終了します。",
      "outputLabel": "出力（終了ステータス 1）"
    }
  },
  "agentsTitle": "エージェントとスクリプト向け",
  "agentsText": "どちらのコマンドもプレーンなフラグを受け取り、進捗とエラーを stderr に出力します。現在、これらに --json はありません。機械可読な判定を得るには、compare ページに示されているように datatug compare --json で終了し、その summary を読み取ります。",
  "agentSteps": {},
  "agentNotes": [
    "エラーは非ゼロで終了します: 上記の拒否では 1、以下の制限に記載されている日付とファイル欠落のケースでは 4。成功したコピーは 0 で終了します。",
    "--progress はコピー中に stderr にテーブルごとに 1 行出力します。",
    "db copy または db export 用の DataTug スキルはまだありません。"
  ],
  "limitsTitle": "まずこれらの制限を理解してください",
  "limitsIntro": "datatug 0.78.0 で確認済み。これらはこのページの実行からの実際の結果であり、推測ではありません。",
  "limits": [
    "テーブルのみ。ビューはコピーされず、外部キーはコピーに引き継がれません（compare はスキーマの差異として報告します）。",
    "日付はまだ安全ではありません。SQLite から SQLite へのコピーでは、1968-12-08 のような日付テキストが \"1968-12-08 00:00:00 +0000 UTC\" に書き換えられ、終了コード 0 で終了し、compare はコピーの読み取りを拒否しました（\"unsupported temporal value string\"）。これが例で Employees と Orders を削除した理由です。",
    "ターゲット SQLite ファイルは既に存在している必要があります。存在しない場合、エラーは \"source file does not exist\" と表示し、datatug demo の実行を提案しますが、それは修正方法ではありません。ステップ 2 のように空のファイルを作成してください。",
    "db export は外部キーをチェックし、指し示すテーブルが見つからない場合は何も書き込まずに停止します。",
    "例では SQLite と inGitDB のデータを移動します。ヘルプには PostgreSQL と BigQuery のターゲットが記載されていますが、このページでは実行されていないため、保証されません。",
    "速度やサイズの数値は示されていません。公開用に測定されたものはありません。"
  ],
  "startTitle": "試してみる",
  "startText": "CLI をインストールし、空のフォルダで上記のコマンドを実行します。すべてのフラグについては datatug db copy -h と datatug db export -h を実行してください。",
  "docsLabel": "CLI リファレンス: datatug db",
  "back": "CLI ページに戻る",
  "skillsNote": "AI コーディングエージェントを使用していますか？スキルページに DataTug プラグインがカバーする内容が記載されています。",
  "skillsLink": "スキル",
  "checked": "datatug {version} を {date} に実行、公開サンプルデータのみ。",
  "pathNote": "記録された出力のパスは /work として表示され、実行が行われたフォルダです。他の唯一の編集はステップ 4 で示されたものです。",
  "helpHint": "datatug db copy -h"
};
