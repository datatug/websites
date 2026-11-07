import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const ja: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "コンテンツへスキップ",
    "primaryNav": "メインナビゲーション",
    "menuOpen": "メニューを開く",
    "menuClose": "メニューを閉じる",
    "themeToDark": "ダークテーマに切り替え",
    "themeToLight": "ライトテーマに切り替え",
    "language": "言語を変更",
    "doors": {
      "io": "プラットフォーム",
      "ai": "AI",
      "app": "アプリ",
      "docs": "ドキュメント",
      "pricing": "料金"
    },
    "skills": "スキル",
    "perimeter": "Perimeter",
    "getStarted": "はじめる"
  },
  "github": {
    "star": "GitHubでスター",
    "stars": "スター",
    "dismiss": "閉じる"
  },
  "footer": {
    "tagline": "複雑なデータを、明快なインターフェースで。",
    "product": "DataTug",
    "ecosystem": "エコシステム",
    "resources": "リソース",
    "legal": "法的情報",
    "install": "CLIをインストール",
    "docs": "ドキュメント",
    "skills": "スキルプラグイン",
    "github": "GitHub",
    "privacy": "プライバシー",
    "terms": "利用規約",
    "note": "丁寧に構築されています。",
    "languages": "言語"
  },
  "analytics": {
    "label": "分析の選択",
    "text": "訪問者数を計測し、どのページが役立っているかを把握するためにGoogle Analyticsを使用しています。Cookieはお客様が同意した場合にのみ設定されます。",
    "accept": "分析を許可",
    "reject": "拒否",
    "privacy": "プライバシーポリシー",
    "choices": "分析設定"
  },
  "status": {
    "available": "利用可能",
    "preview": "プレビュー",
    "in-development": "開発中",
    "planned": "予定",
    "exploring": "検討中",
    "concept": "コンセプト"
  },
  "statusTitle": "ステータス",
  "platform": {
    "id": "platform",
    "title": "1つのプラットフォーム、",
    "accent": "3つのアプローチ。",
    "lede": "ブラウザで探索・対話し、ターミナルで作業を進め、AIエージェントと接続。各機能の対応状況は以下で確認できます。",
    "label": "DataTugの構成要素",
    "statusLabel": "ステータス",
    "mcpGuide": "MCPとエクスプローラーの設定 →",
    "whole": {
      "label": "プラットフォーム全体：",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "ブラウザ上でデータを探索、クエリ実行、AIと対話。",
        "chips": [
          "Webアプリ",
          "AIチャット",
          "マネージドAI"
        ]
      },
      "terminal": {
        "name": "ターミナルUI & CLI",
        "line": "プロジェクト探索、TugQL実行、AIチャット、自動化スクリプトを実行。",
        "chips": [
          "ターミナルアプリ",
          "AIチャット",
          "マネージドAI"
        ]
      },
      "agent": {
        "name": "AIエージェントに統合",
        "line": "Claude Codeでスキルを活用し、MCPツールを連携し、MCP Appsエクスプローラーで結果を検証。",
        "chips": [
          "スキルプラグイン",
          "MCPサーバー",
          "MCP Appsエクスプローラー"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "スキーマから判明",
      "blurb": "データベース自体によって宣言された型、キー、制約。"
    },
    "declared": {
      "name": "明示的に宣言",
      "blurb": "担当者またはAPI定義によって記述されたもの。"
    },
    "confirmed": {
      "name": "人間が確認済み",
      "blurb": "チームメンバーが確認し承認したもの。"
    },
    "verified": {
      "name": "検証済み",
      "blurb": "実際のデータに対して決定論的に検証されたもの。"
    },
    "observed": {
      "name": "観測済み",
      "blurb": "クエリやナビゲーションで繰り返し確認されたもの。"
    },
    "inferred": {
      "name": "データから推測",
      "blurb": "値のパターンから導かれたもの。"
    },
    "ai": {
      "name": "AIの提案",
      "blurb": "モデルによって提案されたもの。確認が必要です。"
    },
    "hypothesis": {
      "name": "仮説",
      "blurb": "検証する価値のある推測。勝手に再利用されることはありません。"
    }
  },
  "tiers": {
    "authoritative": {
      "name": "信頼できる",
      "blurb": "確認なしで再利用されます。"
    },
    "corroborated": {
      "name": "裏付けあり",
      "blurb": "根拠を明示した上で再利用されます。"
    },
    "suggested": {
      "name": "提案",
      "blurb": "表示されますが、暗黙的に信頼されることはありません。"
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "調査と学習",
      "blurb": "あなたとAIが連携して関連データを調査するワークスペース。"
    },
    "meaninggraph": {
      "job": "理解する",
      "blurb": "フィールド、値、関係性の意味とその根拠。"
    },
    "ovdb": {
      "job": "アクセスと共有",
      "blurb": "多様なデータソースにアクセスし公開するための統合手法。"
    },
    "ingitdb": {
      "job": "データの永続化とバージョン管理",
      "blurb": "Git内で可読性のあるファイルとして参照データやスナップショットを管理。"
    },
    "uibubbles": {
      "job": "対話と拡張",
      "blurb": "回答内に直接表示されるグリッド、グラフ、インスペクター。"
    },
    "incidentius": {
      "job": "インシデントの学びを蓄積",
      "blurb": "インシデントのコンテキストと対応履歴を保存し、知見を未来に活かします。"
    }
  },
  "ask": {
    "label": "Chinook音楽ストアについて質問する",
    "placeholder": "このデータについて質問を入力してください",
    "suggestions": "または以下の質問から選択してください",
    "empty": "まず質問を入力してください。",
    "live": {
      "cta": "DataTugに質問する",
      "note": "入力済みの質問とともにDataTug.appのライブデモを開きます。アカウント登録は不要です。",
      "bar": "ライブデモ、登録不要"
    },
    "preview": {
      "cta": "DataTugの回答例を見る",
      "note": "DataTug.appのライブデモは開発中です。現在は調査のプロトタイプを表示します。",
      "bar": "開発中のライブデモ"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "人口1人あたりの売上",
        "q": "人口比で最も音楽を購入している国はどこですか？",
        "shows": "国名テーブルを介してChinookの売上と世界銀行の人口データを結合します。"
      },
      "jazz-artists": {
        "label": "ジャズのリスナー",
        "q": "ジャズを購入する顧客に最も人気のあるアーティストは誰ですか？",
        "shows": "関連するテーブルと結合パスを選択し、不明な点があれば確認します。"
      },
      "customer-artist-path": {
        "label": "データのつながり",
        "q": "このデータにおいて、顧客とアーティストはどのように結びついていますか？",
        "shows": "Customer、Invoice、InvoiceLine、Track、Album、Artistの経路と各リレーションの意味を説明します。"
      }
    },
    "answer": {
      "label": "回答プレビュー",
      "title": "100万人あたりの売上",
      "unit": "USD（100万人あたり）",
      "realBadge": "実際のデモ実行",
      "preparedBadge": "準備された図解",
      "insight": "アメリカは総売上では最大ですが、1人あたりでは第{rank}位です。",
      "jazzTitle": "ジャズ購入者に人気のアーティスト",
      "jazzUnit": "人",
      "pathTitle": "顧客からアーティストへの経路",
      "pathLinks": [
        "発行する",
        "含む",
        "対象とする",
        "属する",
        "作："
      ]
    }
  },
  "countries": {
    "IRL": "アイルランド",
    "CZE": "チェコ",
    "FIN": "フィンランド",
    "CAN": "カナダ",
    "PRT": "ポルトガル",
    "NOR": "ノルウェー",
    "DNK": "デンマーク",
    "HUN": "ハンガリー",
    "AUT": "オーストリア",
    "SWE": "スウェーデン",
    "BEL": "ベルギー",
    "FRA": "フランス",
    "CHL": "チリ",
    "NLD": "オランダ",
    "DEU": "ドイツ",
    "GBR": "イギリス",
    "USA": "アメリカ",
    "AUS": "オーストラリア",
    "POL": "ポーランド",
    "BRA": "ブラジル",
    "ARG": "アルゼンチン",
    "ESP": "スペイン",
    "ITA": "イタリア",
    "IND": "インド"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "急速に進化中",
    "title": "あなたのデータに誰がアクセスできるのか、",
    "accent": "そしてなぜか。",
    "lede": {
      "app": "データへのアクセス権は、データベースの権限、グループ、ロールに分散していて、全体像を把握している人はいません。Perimeter は、DataTug で探索するデータのすぐ隣で、それを一か所にまとめます。",
      "ai": "より多くの人や AI エージェントがデータに問い合わせる前に、誰がそのデータにアクセスできるのかを知る必要があります。Perimeter は全体像を示し、アクセスを推測ではなく判断と監査で扱えるようにします。",
      "io": "Perimeter は、すべてのデータベースにわたるアクセスを一つのビューで示します。直接の権限、グループ、データベース固有のロールから組み立て、一時的なアクセス付与とすべての操作を記録します。"
    },
    "pointsLabel": "Perimeter の役割",
    "points": [
      "誰がどのデータにアクセスできるのか、その理由とともに確認：直接の権限、グループ、データベース固有のロール。",
      "承認を経て一時的なアクセスを付与。",
      "誰がいつ何をしたかを監査。"
    ],
    "film": {
      "title": "Perimeter の動画を見る",
      "play": "DataTug Perimeter の動画を再生",
      "player": "DataTug Perimeter の動画",
      "close": "動画を閉じる"
    },
    "shortFilm": {
      "title": "短縮版を見る",
      "play": "DataTug Perimeter の短い動画を再生",
      "player": "DataTug Perimeter 短編動画"
    },
    "agentsFilm": {
      "title": "AI エージェントの動画を見る",
      "play": "AI エージェントとデータベースについての DataTug の動画を再生",
      "player": "AI エージェントについての DataTug の動画"
    },
    "status": "Perimeter は急速に進化しています。すべての機能はまもなく利用可能になります。",
    "inEnglish": "動画は英語です。",
    "englishOnly": "(英語)",
    "videos": "DataTug の動画一覧"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "マルチテナント照合",
    "title": "ひとつのアプリケーション、多数のデータベース。",
    "accent": "まだ一致していますか？",
    "lede": "多くの企業は、ひとつのアプリケーションを多数のデータベースで運用しています。工場、地域、テナントごとにひとつずつ、それぞれに本番とテストのコピーがあります。DataTug はそれらが同じデータモデルを共有していることを認識し、データセットを全データベースにわたって一度に照合して、想定内の差異と想定外の差異を切り分けます。",
    "caption": "5つの工場、本番データベース",
    "datasetHeader": "データ",
    "instance": "工場 {name}",
    "rows": [
      {
        "name": "国",
        "rule": "一致が必要"
      },
      {
        "name": "通貨",
        "rule": "一致が必要"
      },
      {
        "name": "現地価格",
        "rule": "差異あり可"
      }
    ],
    "cells": {
      "same": "一致",
      "unexpected": "想定外の差異",
      "expected": "想定内の差異",
      "inconclusive": "判定不能"
    },
    "finding": "工場 C だけが異なります。C の国の一覧ではフランスの通貨が FRF ですが、A・B・D では EUR です。工場 E は読み取れなかったため「判定不能」であり、決して「一致」とはしません。",
    "pointsLabel": "照合でできること",
    "points": [
      "ルールで一致すべきものを定めます。国や通貨などの参照データはどこでも一致が必要ですが、現地価格は意図的に異なってもかまいません。AI はルールを提案できますが、適用されるのはあなたが確認してからです。",
      "どのインスタンスが外れ値かを確認し、レコードとフィールドまで掘り下げられます。基準として指定したインスタンスと比較することも、多数派が正しいと決めつけずにインスタンスの分かれ方を見ることもできます。",
      "各データベースは DataTug Perimeter を通じて、あなた自身のアクセス権で読み取られます。読み取れないデータベースは「判定不能」と報告され、決して「一致」とはなりません。",
      "読み取り専用：DataTug は差異を見つけて説明し、データを変更することはありません。ルールはスケジュール実行される Check として保存できます。"
    ],
    "cliLabel": "CLI に近日対応"
  }
};
