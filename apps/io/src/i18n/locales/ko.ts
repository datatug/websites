import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "DataTug 명령줄 애플리케이션 — 사람을 위한 TUI, 파이프라인과 AI 에이전트를 위한 CLI.",
  "eyebrow": "앱 / CLI",
  "headline": "하나의 바이너리. 두 가지 모드.",
  "lede": "datatug는 단일 바이너리로 제공되며, 사람을 위한 전체 화면 TUI와 셸 파이프라인 및 AI 에이전트를 위한 일회성 CLI 명령을 포함합니다.",
  "tuiTitle": "모드 1 — TUI (대화형)",
  "tui": "사람을 위한 전체 화면 텍스트 UI. 프로젝트 선택기, 스키마 트리, 쿼리 편집기, 결과 창, 기록. 개발자 워크스테이션에서 임시 탐색에 적합합니다.",
  "tty": "TTY가 필요합니다. 지원 터미널: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "모드 2 — 매개변수가 있는 CLI (stdin / stdout)",
  "cli": "일회성 명령. 플래그와 (해당되는 경우) stdin에서 매개변수를 읽습니다. 결과는 stdout에, 진단은 stderr에 씁니다. `query run` 같은 명령은 `--format`으로 형식을 선택하며(기본값은 grid, 또는 json, jsonl, csv, yaml), `compare`에는 `--json`이 있습니다. 셸 파이프라인, CI 작업, Makefile, AI 에이전트를 위한 것입니다.",
  "query": "데이터베이스 URL 또는 프로젝트의 저장된 쿼리에 대해 JSON, CSV 또는 그리드로 쿼리를 실행합니다.",
  "snapshot": "프로젝트 / 데이터베이스 스냅샷을 생성, 나열 및 복원합니다.",
  "diff": "데이터베이스의 두 복사본을 비교합니다: 스키마 변경 사항, 그 다음 모든 행.",
  "schema": "스캔한 프로젝트의 스키마, 테이블, 열을 텍스트 또는 JSON으로 출력합니다.",
  "reference": "모든 명령과 플래그: `datatug -h` 및 `datatug <command> -h`, 그리고 문서의 CLI 참조."
};

export const aiCopy = {
  "title": "AI",
  "description": "AI 에이전트 및 AI 코딩 어시스턴트를 위한 DataTug — 지능적인 의도 아래 결정론적 실행.",
  "eyebrow": "AI",
  "headline": "AI가 데이터와 안전하게 작업하도록 하세요.",
  "lede": "AI는 의도를 결정하고, DataTug는 결정론적으로 실행합니다. 모델이 신뢰할 수 있는 안정적인 계약을 갖춘 자율 에이전트와 AI 코딩 어시스턴트 모두를 위해 설계되었습니다.",
  "whyTitle": "왜 AI 인터페이스가 특별히 필요한가요?",
  "why": "LLM은 무엇이 일어나야 하는지 선택하는 데 탁월합니다. 하지만 프로덕션 데이터에 대해 안전하게 실행되는 자유 형식 SQL을 생성하는 데는 신뢰할 수 없습니다. DataTug는 모델이 호출하는 구조화된 명령 레이어로 이 격차를 해소합니다.",
  "waysTitle": "DataTug와 AI로 작업하는 세 가지 방법",
  "waysAria": "DataTug와 AI로 작업하는 세 가지 방법",
  "statusesLabel": "기능 상태",
  "ways": [
    {
      "title": "브라우저에서",
      "text": "호스팅되는 DataTug 앱에서 프로젝트를 탐색하고, 데이터를 검사하고, 쿼리를 작성하고, AI와 채팅하세요. 브라우저 채팅은 구성된 경로에 따라 자체 제공자 키 또는 관리형 AI를 사용할 수 있습니다.",
      "first": "DataTug.app 열기",
      "label": "시작하기"
    },
    {
      "title": "터미널에서",
      "text": "대화형 TUI를 사용하고, 데이터에 대해 평범한 말로 채팅하거나, 스크립트와 파이프라인에서 반복 가능한 명령을 실행하세요. 브라우저와 터미널 채팅 경로는 세션을 표면 간에 전달할 수 있습니다.",
      "first": "datatug chat",
      "label": "시작하기"
    },
    {
      "title": "AI 에이전트에 통합",
      "text": "Claude Code 스킬은 프로젝트 설정, 검색, 스키마 스캔, 유효성 검사를 지원합니다. 로컬 MCP 서버는 프로젝트 검색, 스키마, 저장된 SQL 쿼리를 노출합니다. MCP Apps 탐색기 개발자 프리뷰에서 저장된 SQLite 결과를 테이블과 레코드로 탐색하고, 행을 정렬 및 페이지 전환하고, 매개변수와 함께 쿼리를 다시 실행하세요. 기여자 참조 호스트로 테스트되었습니다. 지원 범위는 MCP 가이드를 참조하세요.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "시작하기"
    }
  ],
  "openApp": "DataTug.app 열기 ↗",
  "terminalGuide": "터미널 앱 가이드 읽기 →",
  "skillsGuide": "Claude Code 통합 가이드 →",
  "mcpGuide": "MCP 설정 가이드 →",
  "seeAi": "DataTug.ai에서 세 가지 방법 실제로 보기 →",
  "installSkills": "스킬 플러그인 설치",
  "integrations": "통합",
  "featuresTitle": "해당 경로 내 AI 기능",
  "features": "DataTug 채팅은 브라우저와 터미널에서 사용할 수 있습니다. 쿼리 빌더와 스키마 검색은 AI 제안 조인, 테이블 설명, 제안 쿼리를 포함하도록 확장될 수 있으며, 이러한 기능은 계획 중입니다.",
  "plannedLabel": "계획된 AI 기능 상태",
  "sessionHandoff": "브라우저와 터미널 간에 AI 채팅 세션 전달",
  "compareTitle": "SQL 어시스턴트 및 AI 채팅 DB 도구와 비교",
  "comparisons": [
    "자유 형식 SQL 실행 없음. 형식화된 매개변수를 사용하는 구조화된 명령.",
    "결정론적: 동일 호출, 동일 결과. 실행 경로에 모델 온도 없음.",
    "구조적으로 안전: 스냅샷, 드라이런, 교차 DB 차이를 기본 요소로 제공.",
    "관찰 가능: 기계 파싱 가능한 출력, 안정적인 종료 코드, 명시적 오류."
  ],
  "compare": "전체 비교 →"
};

export const platformHomeCopy = {
  "title": "DataTug 플랫폼",
  "description": "브라우저, 터미널 또는 AI 에이전트와 함께 데이터를 탐색하고 이해할 수 있는 하나의 오픈 플랫폼입니다.",
  "brand": "THE DATATUG 플랫폼",
  "lighthouseAlt": "항구 위로 빛나는 등대",
  "headline": "하나의 플랫폼.",
  "headlineAccent": "데이터에서 더 많은 가치를.",
  "lede": "당신의 방식대로 작동하는 오픈 도구로 데이터를 탐색하고, 연결하고, 자동화하세요. 하나의 질문을 브라우저, 터미널 또는 AI 에이전트로 가져가고, 유용한 컨텍스트를 가까이 유지하세요.",
  "choose": "시작 방법 선택",
  "docs": "문서 읽기",
  "proof": [
    "오픈 포맷",
    "로컬 및 호스팅 워크플로우",
    "사람과 AI를 위해 구축됨"
  ],
  "heroAlt": "푸른 시간대의 항구에서 배를 안내하기 위해 함께 일하는 예인선 일러스트",
  "heroCaption": "DataTug 항구 · 일러스트",
  "jumpLabel": "플랫폼 탐색",
  "jump": [
    "세 가지 시작 방법",
    "오픈 포맷",
    "DataTug 기반",
    "에코시스템"
  ],
  "waysKicker": "데이터로 들어가는 세 가지 방법",
  "waysTitle": "하나의 플랫폼. 원하는 워크스페이스를 선택하세요.",
  "waysLede": "AI 채팅은 브라우저 워크스페이스와 터미널 앱 모두에 포함되어 있습니다. 에이전트 스킬, MCP, 채팅 내 뷰는 AI 에이전트 경로 내의 기능이며, 각각의 상태가 표시됩니다.",
  "showcase": {
    "kicker": "브라우저 워크스페이스 탐색",
    "title": "직접 완성할 수 있는 대시보드.",
    "body": "완성된 Northwind 대시보드로 시작하거나, 카드를 하나씩 추가하는 가이드 경로를 따라가세요. 두 경로 모두 동일한 저장된 보드로 이어지며, 튜토리얼 변경 사항은 브라우저 세션에 유지됩니다.",
    "link": "대시보드 쇼케이스 탐색",
    "pending": "준비 중"
  },
  "preview": {
    "browserCaption": "브라우저 UI 미리보기",
    "terminalCaption": "터미널 UI 미리보기",
    "agentCaption": "에이전트 UI 미리보기",
    "browser": "브라우저 워크스페이스 미리보기",
    "terminal": "터미널 워크스페이스 미리보기",
    "agent": "AI 에이전트 도구 미리보기",
    "workspace": "워크스페이스",
    "source": "Chinook · SQLite",
    "tables": "테이블",
    "customer": "고객",
    "invoice": "인보이스",
    "queryName": "국가별 총 지출",
    "question": "어느 국가의 총 지출이 가장 높나요?",
    "run": "실행",
    "results": "결과",
    "country": "국가",
    "invoices": "인보이스",
    "totalSpend": "합계",
    "aiChat": "AI 채팅",
    "assistant": "DataTug",
    "answer": "총 지출이 가장 높은 국가는 다음과 같습니다.",
    "command": "datatug",
    "agentTitle": "코딩 에이전트",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "예시 결과",
    "toolSummary": "Chinook · 인보이스 합계 · 3개 국가",
    "askFollowUp": "후속 질문하기…",
    "countries": [
      "미국",
      "캐나다",
      "프랑스"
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
      "title": "브라우저에서",
      "eyebrow": "DataTug.app",
      "alt": "연결된 데이터 스키마 탐색 일러스트",
      "body": "프로젝트를 탐색하고, 스키마를 검사하고, 시각적 쿼리 빌더로 관계를 드래그하여 조인하고, 인터랙티브 차트를 보고, 팀과 협업하고, AI와 채팅하세요. 호스팅 앱을 선택하거나 자체 호스팅 옵션을 탐색하세요.",
      "links": [
        "DataTug.app 열기 ↗",
        "DataTug 사용 방법"
      ]
    },
    {
      "title": "터미널에서",
      "eyebrow": "터미널 UI 및 CLI",
      "alt": "쿼리 및 터미널 워크플로우 일러스트",
      "body": "독립형 Go 바이너리를 사용하여 키보드 중심 TUI, AI 채팅, TugQL 쿼리, 스키마 탐색 및 유효성 검사, 또는 반복 가능한 워크플로우에서 스크립트 가능한 명령과 dbcopy를 사용하세요.",
      "links": [
        "터미널 앱 가이드 →",
        "CLI 참조 →"
      ]
    },
    {
      "title": "AI 에이전트에 통합",
      "eyebrow": "스킬, MCP 및 결과 탐색기",
      "alt": "AI 에이전트 통합 일러스트",
      "body": "설정, 검색, 스키마 스캔 및 유효성 검사를 위해 Claude Code 스킬을 사용하세요. 프로젝트, 스키마 및 저장된 SQL 쿼리를 위해 로컬 MCP 서버를 연결하세요. MCP Apps 탐색기 개발자 프리뷰는 저장된 SQLite 쿼리에 대한 테이블 및 레코드 보기, 정렬, 페이지 지정, 매개변수 재실행을 추가합니다. 기여자 참조 호스트로 테스트되었으며, 지원 범위는 설정 가이드를 참조하세요.",
      "links": [
        "DataTug.ai에서 스킬 탐색 ↗",
        "Claude Code 통합 가이드 →",
        "MCP 설정 가이드 →",
        "에이전트 API 참조 →"
      ]
    }
  ],
  "statusesLabel": "기능 상태",
  "foundationKicker": "공유 기반",
  "foundationTitle": "소스에서 공유 컨텍스트까지.",
  "foundationLede": "DataTug는 데이터 작업을 사람과 도구가 다시 찾을 수 있는 프로젝트로 가져옵니다. 각 계층은 다음 계층과 연결되며, 정확한 소스 및 기능 지원은 현재 제품 경로에 따라 달라집니다.",
  "foundationLink": "플랫폼이 어떻게 연결되는지 확인하세요",
  "layers": [
    {
      "title": "데이터 소스",
      "text": "데이터베이스, API, 파일 및 클라우드 서비스. 지원되는 집합은 드라이버와 워크플로에 따라 달라집니다."
    },
    {
      "title": "재사용 가능한 프로젝트 컨텍스트",
      "text": "프로젝트, 스키마, TugQL 쿼리 및 도메인 의미는 사람과 도구에게 공유 작업 공간을 제공합니다."
    },
    {
      "title": "세 가지 작업 방식",
      "text": "브라우저 워크스페이스, 터미널 UI 및 CLI를 사용하거나 DataTug를 AI 에이전트에 통합하세요."
    }
  ],
  "formatsKicker": "오픈 포맷",
  "formatsTitle": "데이터 작업을 이해 가능하게 유지하세요.",
  "formatsIntro": "데이터 정의, 쿼리 및 의미 메타데이터는 사용자의 것입니다. DataTug는 팀이 검사, 검토 및 재사용할 수 있는 사람이 읽을 수 있는 Git 버전 관리 형식을 사용합니다.",
  "formats": [
    {
      "title": "Git 네이티브 프로젝트",
      "code": ".datatug/",
      "body": "프로젝트 정의, 환경 및 저장된 쿼리는 Git 저장소에 읽기 쉬운 JSON 또는 YAML로 보관할 수 있습니다. 브랜치를 만들고, 풀 리퀘스트에서 변경 사항을 검토하며, 익숙한 도구로 기록을 검사하세요.",
      "link": "Git 네이티브 프로젝트에 대해 알아보기"
    },
    {
      "title": "TugQL 쿼리 언어",
      "code": "Tug Query Language · formerly DTQL",
      "body": "SQL, NoSQL 및 파일 소스 전반에서 작업하기 위한 이식 가능한 쿼리 정의 언어입니다. 매개변수, 액세스 정책 및 쿼리 구성을 지원하며, 소스 지원 및 실행 경로는 릴리스에 따라 다릅니다.",
      "link": "TugQL 쿼리 언어에 대해 알아보기"
    },
    {
      "title": "MeaningGraph 레지스트리",
      "code": "Structure, meaning, or both",
      "body": "MeaningGraph는 데이터 모델 및 의미 정의를 위한 오픈 레지스트리입니다. DataModel, 의미 또는 둘 다를 게시하세요. ModelSpec은 지원되는 논리 모델 형식으로 남아 있으며, 의미 링크는 선택 사항입니다. DataTug 통합은 계획되어 있습니다.",
      "link": "MeaningGraph 레지스트리 탐색"
    }
  ],
  "incident": {
    "kicker": "DATATUG 플랫폼 제품",
    "title": "인시던트는 진실을 드러냅니다. Incidentius는 이를 보존합니다.",
    "body": "Incidentius는 DataTug 플랫폼의 예정된 제품으로, 인시던트와 그 증거 및 해결 방법을 보존하여 힘들게 얻은 운영 통찰력이 다음 단계에 정보를 제공할 수 있는 장소로 구상됩니다. DataTug.app의 조사 기반을 바탕으로 엔지니어가 인시던트가 전개되는 동안 컨텍스트를 보존할 수 있도록 도울 것입니다.",
    "alt": "인시던트가 가르쳐주는 것을 기록하는 열린 로그북의 일러스트레이션",
    "caption": "인시던트 학습 · 일러스트레이션",
    "statusTitle": "Incidentius의 현황",
    "status": [
      "Incidentius 랜딩 페이지",
      "인시던트 워크스페이스",
      "DataTug 엔진 통합"
    ],
    "state": [
      "라이브",
      "개발 중",
      "계획됨"
    ],
    "explore": "Incidentius 탐색",
    "docs": "DataTug 문서 탐색"
  },
  "ecosystemKicker": "DATATUG 생태계",
  "ecosystemTitle": "연결된 프로젝트, 뚜렷한 역할.",
  "ecosystemIntro": "이 프로젝트들은 DataTug 주변의 더 넓은 생태계를 형성합니다. 각각 고유한 범위, 릴리스 및 통합 수준을 가지고 있습니다.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTug 생태계",
      "role": "Git 아래 텍스트 파일에 구조화된 데이터를 저장하는 버전 관리 데이터베이스로, Git 기반 DataTug 프로젝트 및 풀 리퀘스트 또는 CI 워크플로를 지원하도록 설계되었습니다.",
      "link": "inGitDB 방문"
    },
    {
      "name": "DALgo",
      "badge": "DataTug 생태계",
      "role": "Go용 데이터베이스 추상화 계층입니다. DataTug는 DALgo를 사용하여 공유 인터페이스를 통해 이기종 데이터베이스와 작업하며, 액세스 동작은 구성된 소스 및 정책에 따라 달라집니다.",
      "link": "DALgo 방문"
    },
    {
      "name": "SpecScore",
      "badge": "DataTug 생태계",
      "role": "요구 사항과 구현을 추적 가능하게 만들기 위해 더 넓은 엔지니어링 생태계에서 사용되는 사양 및 린팅 방법론입니다.",
      "link": "SpecScore 방문"
    }
  ],
  "ecosystemAlt": "항구를 가로지르는 연결된 데이터 경로의 일러스트레이션",
  "ecosystemCaption": "연결된 데이터 경로 · 일러스트레이션",
  "dependencies": "오픈 소스 종속성 목록 보기",
  "wider": "더 넓은 생태계에는 MeaningGraph(ModelSpec 형식 포함), OpenVaultDB, UIBubbles 및 Incidentius도 있습니다.",
  "ctaKicker": "현재 위치에서 시작하세요",
  "ctaTitle": "하나의 데이터 질문을 가져오세요.",
  "ctaLede": "CLI를 설치하고, 문서를 탐색하거나, 브라우저 워크스페이스를 여세요. 경로를 선택하고 진행하면서 현재 기능 상태를 확인하세요.",
  "openApp": "DataTug.app 열기",
  "exploreDocs": "문서 탐색",
  "cliOptions": "CLI 설치 옵션",
  "quickInstall": "빠른 설치 · macOS & Linux",
  "copy": "복사",
  "copyLabel": "macOS 및 Linux CLI 설치 명령 복사",
  "windows": "Windows PowerShell:",
  "copied": "복사됨",
  "copyFeedback": "설치 명령이 복사되었습니다.",
  "copyFailed": "복사 실패",
  "clipboardFailed": "클립보드 액세스가 차단되었습니다. 위의 명령을 선택하여 복사하세요."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "강력한 명령들",
  "title": "알아두면 좋은 다섯 가지 명령",
  "lede": "이 명령들은 현재 바이너리에 포함되어 있습니다. 아래 각 명령은 공개 샘플 데이터에서 실행되었으며, 표시된 출력은 해당 명령이 실제로 인쇄한 결과입니다.",
  "more": "페이지 읽기",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "데이터베이스의 두 복사본을 비교합니다: 먼저 스키마 변경 사항, 그다음 테이블별로 모든 행을 비교합니다. 개수와 정확히 다른 필드를 출력하거나, 동일하면 JSON으로 출력합니다."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "데이터베이스 간에 테이블을 복사하거나, 데이터베이스를 Git에 커밋할 수 있는 일반 파일로 내보냅니다. 현재는 날짜 열이 없는 테이블의 백업, 복원, 이동을 지원하며, 페이지에 먼저 알아야 할 다른 사항들이 나열되어 있습니다."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "데이터베이스 URL에 대해 쿼리를 실행하고 행을 JSON, JSONL, CSV 또는 YAML로 stdout에 출력합니다. 접근 정책을 끄지 않는 한 적용됩니다."
    },
    "scanShow": {
      "title": "datatug scan 및 show",
      "text": "데이터베이스를 DataTug 프로젝트로 스캔한 후, 스키마, 테이블, 열을 에이전트가 읽을 수 있는 안정적인 텍스트 또는 JSON으로 출력합니다."
    },
    "skills": {
      "title": "에이전트 스킬",
      "text": "DataTug 플러그인은 AI 코딩 에이전트에게 CLI용 스킬을 제공합니다. 현재 여섯 가지가 작동합니다(install, init, projects, scan, validate, serve). datasets, queries, query builder는 플러그인에 있지만 아직 사용할 수 없습니다. compare, copy, export, query run, show에는 스킬이 없습니다.",
      "link": "스킬 보기"
    }
  },
  "queryRunLabel": "예시: 한 테이블의 행을 JSON으로 출력 ($key 필드는 명령이 모든 행에 출력하는 내부 레코드 ID입니다)",
  "checked": "datatug {version} 기준 {date}에 확인됨."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "datatug compare로 두 데이터베이스의 스키마와 모든 행을 비교합니다. 개수, 차이가 나는 정확한 필드, 에이전트용 JSON까지 확인할 수 있습니다. 샘플 데이터에서 나온 실제 출력입니다.",
  "eyebrow": "Apps / CLI / compare",
  "headline": "두 데이터베이스가 정확히 무엇이 다른지 알아보세요.",
  "lede": "datatug compare는 두 데이터베이스 복사본의 스키마와 모든 행을 읽고 무엇이 추가, 삭제, 변경되었는지 알려 줍니다. 사람은 텍스트를 읽고, 에이전트와 스크립트는 JSON을 읽습니다.",
  "problemTitle": "해결하는 문제",
  "problem": [
    "백업을 복원했거나, 마이그레이션을 실행했거나, 환경 간에 데이터를 복사했을 때, 행 개수가 아니라 복사본이 일치한다는 증거가 필요합니다.",
    "테스트 또는 스테이징 데이터베이스가 기준과 어긋났고, 무엇인가 다르다는 것뿐 아니라 어떤 테이블의 어떤 필드가 다른지 알아야 합니다.",
    "에이전트가 사실에 근거해 \"무엇이 바뀌었나?\"에 답하기를 원합니다. 비교는 모든 테이블의 모든 행을 읽고 스키마 변경을 먼저 보고하므로, 답이 샘플에 의존하지 않습니다."
  ],
  "exampleTitle": "실제 실행",
  "exampleIntro": "공개 Northwind 샘플 데이터베이스의 두 SQLite 복사본입니다. 오른쪽 복사본에는 미리 넣은 차이 네 가지가 있습니다. 가격 두 개 변경, 카테고리 하나 추가, shipper 하나 삭제, Regions에 컬럼 하나 추가입니다.",
  "steps": {
    "setup": {
      "label": "1. 복사본 두 개를 만들고 차이를 넣기",
      "text": "git, curl, sqlite3, datatug CLI가 필요합니다. 데모 프로젝트가 환경과 명령에 필요한 데이터베이스 이름을 제공합니다."
    },
    "run": {
      "label": "2. 비교하기",
      "text": "양쪽 모두 환경은 dev입니다. --left-source와 --right-source가 각 측을 환경 변수에 담긴 데이터베이스 URL에 바인딩하므로 명령줄에 연결 문자열이 나타나지 않습니다.",
      "outputLabel": "출력, 전체"
    }
  },
  "agentsTitle": "에이전트와 스크립트용",
  "agentsText": "--json을 추가하면 같은 비교가 하나의 JSON 문서로 돌아옵니다. 요약, 스키마 변경, 각 테이블별 항목(개수와, --details 사용 시 다른 레코드)으로 구성됩니다.",
  "agentSteps": {
    "json": {
      "label": "JSON을 요청하고 필요한 것을 읽기",
      "outputLabel": "출력, 전체"
    }
  },
  "agentNotes": [
    "데이터베이스가 다르든 아니든 종료 상태는 0입니다(이 실행과 동일한 쌍으로 확인). 파이프라인을 게이트로 쓰려면 JSON의 summary를 읽고 added, removed, changed가 0이 아니면 직접 실패 처리하세요.",
    "--details는 출력되거나 반환되는 예시 레코드 개수만 제한합니다(--limit, 기본값 100). 모든 행은 여전히 비교됩니다.",
    "compare용 DataTug 스킬은 아직 없으므로, AI 코딩 에이전트는 셸에서 명령을 실행합니다. 스킬은 후속 작업입니다."
  ],
  "limitsTitle": "이 페이지가 주장하지 않는 것",
  "limitsIntro": "예시는 SQLite 대 SQLite이며, 이 페이지가 실행한 것은 그것뿐입니다.",
  "limits": [
    "이 명령은 DataTug 프로젝트가 환경용으로 선언한 두 데이터베이스를 읽으며, --left-source와 --right-source로 각 측을 바인딩합니다. 두 개의 맨 데이터베이스 URL을 받지는 않습니다.",
    "날짜는 엄격하게 처리합니다. Northwind는 1968-12-08(Employees.BirthDate) 같은 날짜를 저장하고 compare는 이를 읽습니다. Chinook 샘플은 DATETIME 컬럼에 1962-02-18 00:00:00을 저장하며, compare는 Employee.BirthDate에서 \"unsupported temporal value string\"과 함께 중단됩니다(datatug 0.78.0).",
    "데모 데이터베이스의 SQLite와 PostgreSQL 복사본을 비교하는 별도 점검(datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema)은 이 페이지에 포함되지 않으며, 현재 한계로 다음이 발견되었습니다. compare는 배포된 그대로의 Chinook, Northwind, AdventureWorks 복사본을 \"shared columns have incompatible DALgo types\"(date 또는 datetime 대 text, DECIMAL_TEXT 대 numeric)로 거부했습니다. 키가 일치하는 테이블에서 \"foreign keys differ\"를 보고했습니다(해당 별도 점검에서 발생했으며, 동일한 Chinook 복사본을 PostgreSQL 대 PostgreSQL로 비교했을 때는 외래 키 차이가 나타나지 않았습니다). 차이가 있어도 종료 코드가 0이었습니다. 그리고 호스팅된 PostgreSQL 복사본에서는 소규모 데이터베이스에 약 9~20초, AdventureWorks에 약 65~96초가 걸렸습니다.",
    "도움말에는 BigQuery 소스, 이름이 바뀐 테이블용 테이블 및 키 매핑, 키 없는 테이블도 나열됩니다. 이 페이지에서는 그중 아무것도 실행하지 않았으므로 여기서 약속하지 않습니다.",
    "해당 시간은 호스팅된 PostgreSQL 복사본을 대상으로 한 것이므로 대부분 네트워크 시간이며 compare 속도가 아닙니다(거부는 로컬에서 약 0.1초 소요). 속도나 규모에 대해서는 아무것도 주장하지 않습니다.",
    "한쪽에만 존재하는 컬럼은 스키마 변경으로 한 번 보고된 뒤, 위의 Regions 줄에서 보듯 모든 행에서 변경된 값(null 대 null)으로도 보고됩니다."
  ],
  "startTitle": "사용해 보기",
  "startText": "CLI를 설치한 뒤 위 명령을 실행하세요. 모든 플래그는 datatug compare -h로 확인할 수 있으며, CLI 레퍼런스에 같은 목록이 있습니다.",
  "docsLabel": "CLI 레퍼런스: datatug compare",
  "back": "CLI 페이지로 돌아가기",
  "skillsNote": "AI 코딩 에이전트를 사용하나요? skills 페이지에 DataTug 플러그인이 다루는 범위가 나와 있습니다.",
  "skillsLink": "Skills",
  "checked": "datatug {version}으로 {date}에 실행, 공개 샘플 데이터만 사용.",
  "pathNote": "기록된 출력의 경로는 실행이 이루어진 폴더인 /work로 표시됩니다. 그 외에는 아무것도 편집하지 않았습니다.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "데이터베이스 복사 및 내보내기",
  "description": "datatug db copy로 데이터베이스 간에 테이블을 복사하고, datatug db export로 데이터베이스를 Git 친화적인 파일로 내보내며, datatug compare로 복사본을 검증합니다. 현재 날짜 열이 없는 테이블에 대해 작동합니다. 샘플 데이터에서 실제 출력입니다.",
  "eyebrow": "앱 / CLI / db copy 및 db export",
  "headline": "날짜 열이 없는 테이블을 백업, 복원, 이동한 후 복사본을 검증하세요.",
  "lede": "datatug db copy는 한 데이터베이스에서 다른 데이터베이스로 테이블을 복사합니다. datatug db export는 데이터베이스를 Git에 보관할 수 있는 일반 파일로 작성합니다. 이후 datatug compare를 실행하면 검사가 신뢰에 의존하지 않습니다. 현재 이것은 날짜 열이 없는 테이블에 대해 신뢰할 수 있습니다. 제한 사항은 예제 아래에 나열되어 있습니다.",
  "problemTitle": "해결하는 문제",
  "problem": [
    "백업 및 복원: 데이터베이스 복사본을 Git에서 읽을 수 있는 파일로 유지하고, 필요할 때 데이터베이스로 다시 로드합니다.",
    "마이그레이션 또는 배포: 각 테이블에 대한 스크립트를 작성하지 않고도 한 환경에서 다른 환경으로 테이블을 이동합니다(전체 또는 선택한 부분).",
    "신뢰: 복사 후 행 수를 세는 대신 결과를 소스와 행 단위로 비교합니다."
  ],
  "exampleTitle": "실제 왕복",
  "exampleIntro": "공개 Northwind 샘플 데이터베이스에서 시작하여 두 번째 SQLite 파일로 복사하고, inGitDB 파일로 내보내고, 해당 파일에서 세 번째 파일로 복원한 다음 각 결과를 소스와 비교합니다.",
  "steps": {
    "setup": {
      "label": "1. 샘플의 작업 복사본",
      "text": "이렇게 하면 날짜 열이 있거나 이를 참조하는 네 개의 테이블과 뷰가 삭제됩니다. 날짜는 아래에 나열된 첫 번째 제한 사항입니다."
    },
    "backup": {
      "label": "2. 다른 데이터베이스로 복사",
      "text": "db copy를 실행하기 전에 대상 SQLite 파일이 존재해야 합니다. sqlite3로 만든 빈 파일이면 충분합니다.",
      "outputLabel": "출력"
    },
    "verify": {
      "label": "3. compare로 복사본 확인",
      "text": "모든 행이 일치합니다. 세 개의 스키마 줄은 실제입니다. 복사본은 외래 키를 전달하지 않으며 compare는 정확히 그렇게 보고합니다.",
      "outputLabel": "출력, 전체"
    },
    "export": {
      "label": "4. 커밋할 수 있는 파일로 내보내기",
      "text": "테이블당 하나의 레코드 파일이 아직 존재하지 않는 폴더에 생성됩니다. 폴더는 모든 테이블이 작성된 후에만 나타납니다.",
      "outputLabel": "출력 (내보내기가 먼저 인쇄하는 {n}개의 타임스탬프 로그 줄은 생략됨)"
    },
    "restore": {
      "label": "5. 해당 파일에서 복원하고 다시 비교",
      "text": "복원된 파일은 3단계의 복사본과 동일하게 비교됩니다: 267개 변경되지 않음, 추가, 제거 또는 변경된 항목 없음.",
      "outputLabel": "출력, 전체"
    },
    "partial": {
      "label": "6. 데이터베이스의 일부 복사",
      "text": "--include 또는 --exclude로 테이블을 선택하고 --where로 행을 선택합니다. 첫 번째 실행이 성공합니다.",
      "outputLabel": "출력"
    },
    "again": {
      "label": "7. 동일한 복사 다시 실행",
      "text": "대상 테이블에 이미 해당 행이 있으므로 명령이 거부하고 --overwrite=recreate 또는 --overwrite=reload를 전달하지 않는 한 종료 코드 1로 종료됩니다.",
      "outputLabel": "출력 (종료 상태 1)"
    }
  },
  "agentsTitle": "에이전트 및 스크립트용",
  "agentsText": "두 명령 모두 일반 플래그를 사용하고 진행 상황과 오류를 stderr에 인쇄합니다. 현재 이들 명령에는 --json이 없습니다. 기계 판독 가능한 판정을 위해서는 datatug compare --json으로 마무리하고 compare 페이지에 표시된 대로 해당 요약을 읽으십시오.",
  "agentSteps": {},
  "agentNotes": [
    "오류는 0이 아닌 값으로 종료됩니다: 위의 거부에서는 1, 아래 제한 사항에 나열된 날짜 및 누락 파일 사례에서는 4입니다. 성공적인 복사는 0으로 종료됩니다.",
    "--progress는 복사하는 동안 stderr에 테이블당 한 줄을 인쇄합니다.",
    "db copy 또는 db export에 대한 DataTug 스킬은 아직 없습니다."
  ],
  "limitsTitle": "먼저 이러한 제한 사항을 알아두세요",
  "limitsIntro": "datatug 0.78.0으로 확인했습니다. 이는 이 페이지의 실행에서 얻은 실제 결과이며 추측이 아닙니다.",
  "limits": [
    "테이블 전용. 뷰는 복사되지 않으며 외래 키는 복사본으로 전달되지 않습니다(compare는 이를 스키마 차이로 보고합니다).",
    "날짜는 아직 안전하지 않습니다. SQLite에서 SQLite로 복사하면 1968-12-08과 같은 날짜 텍스트가 \"1968-12-08 00:00:00 +0000 UTC\"로 다시 작성되고 종료 코드 0으로 종료되었으며, compare는 복사본을 읽기를 거부했습니다(\"unsupported temporal value string\"). 이것이 예제에서 Employees 및 Orders를 삭제한 이유입니다.",
    "대상 SQLite 파일이 이미 존재해야 합니다. 그렇지 않으면 오류에 \"source file does not exist\"가 표시되고 datatug demo를 실행하라는 제안이 나오지만 이는 해결책이 아닙니다. 2단계에서처럼 빈 파일을 만드세요.",
    "db export는 외래 키를 확인하고 해당 테이블이 가리키는 테이블이 누락된 경우 아무 것도 쓰지 않고 중지합니다.",
    "예제는 SQLite 및 inGitDB 데이터를 이동합니다. 도움말에는 PostgreSQL 및 BigQuery 대상이 나열되어 있지만 이 페이지에서는 실행되지 않았으므로 보장되지 않습니다.",
    "속도 또는 크기 수치는 제공되지 않습니다. 게시를 위해 측정된 수치가 없습니다."
  ],
  "startTitle": "시도해 보세요",
  "startText": "CLI를 설치한 다음 빈 폴더에서 위의 명령을 실행하세요. 모든 플래그에 대해서는 datatug db copy -h 및 datatug db export -h를 실행하세요.",
  "docsLabel": "CLI 참조: datatug db",
  "back": "CLI 페이지로 돌아가기",
  "skillsNote": "AI 코딩 에이전트를 사용 중이신가요? 스킬 페이지에는 DataTug 플러그인이 다루는 내용이 나와 있습니다.",
  "skillsLink": "스킬",
  "checked": "datatug {version}을(를) {date}에 실행했으며 공개 샘플 데이터만 사용했습니다.",
  "pathNote": "기록된 출력의 경로는 실행이 이루어진 폴더인 /work로 표시됩니다. 다른 유일한 편집은 4단계에서 명명된 것입니다.",
  "helpHint": "datatug db copy -h"
};
