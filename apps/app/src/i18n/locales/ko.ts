import type { Dict } from './en';

export const ko: Dict = {
  "meta": {
    "title": "여러 데이터베이스를 한 번에 조회 — DataTug",
    "description": "여러 데이터베이스를 한 번에 조회하고 데이터베이스 사이의 데이터를 결합하세요. DataTug는 SQL, 파일, API를 위한 데이터 탐색 도구입니다. 브라우저와 터미널에서 같은 프로젝트에 질문을 남깁니다. 개인 프로젝트와 공개 프로젝트는 무료이며 데모는 가입이 필요 없습니다.",
    "notFoundTitle": "페이지를 찾을 수 없음",
    "notFoundHeading": "요청하신 페이지가 존재하지 않습니다.",
    "notFoundText": "링크가 만료되었거나 페이지가 이동되었을 수 있습니다. 모든 탐색은 홈 페이지에서 시작됩니다.",
    "notFoundHome": "DataTug 홈으로 돌아가기",
    "notFoundApp": "앱 열기"
  },
  "chrome": {
    "homeLabel": "DataTug 홈",
    "tagline": "데이터에서 더 많은 가치를 이끌어내세요",
    "nav": {
      "features": "기능",
      "waysToUse": "활용 방법",
      "knowledgeGraph": "지식 그래프",
      "pricing": "요금제",
      "docs": "문서",
      "github": "GitHub ↗"
    },
    "mainNav": "기본 탐색",
    "mobileNav": "모바일 탐색",
    "openMenu": "메뉴 열기",
    "signIn": "로그인",
    "getStarted": "시작하기",
    "language": "언어 변경",
    "homeInRussian": "러시아어 (홈)",
    "englishOnly": "(영어)",
    "englishOnlyCompact": "EN",
    "englishOnlyLabel": "(영어 페이지)"
  },
  "footer": {
    "datatug": {
      "title": "DataTug",
      "features": "기능",
      "waysToUse": "활용 방법",
      "knowledgeGraph": "지식 그래프",
      "ai": "AI 및 DataTug ↗",
      "github": "GitHub ↗"
    },
    "resources": {
      "title": "리소스",
      "docs": "문서",
      "painPoints": "문제점",
      "underTheHood": "내부 아키텍처",
      "install": "CLI 설치",
      "compare": "비교",
      "pricing": "요금제"
    },
    "ecosystem": {
      "title": "에코시스템",
      "builtWith": "기술 기반",
      "dalgo": "DALgo ↗",
      "app": "앱 열기 ↗",
      "github": "GitHub ↗"
    },
    "legal": {
      "title": "법적 고지",
      "privacy": "개인정보 처리방침",
      "terms": "이용약관"
    },
    "copyright": "© {year} DataTug. 세심하게 제작되었습니다.",
    "poweredBy": {
      "prefix": "기술 제공:",
      "name": "DALgo",
      "label": "Go 언어 데이터베이스 추상화 계층인 DALgo 기반으로 구동"
    }
  },
  "home": {
    "hero": {
      "title": [
        "여러 DB를",
        "한 번에",
        "조회한다."
      ],
      "intro": "DataTug는 데이터 탐색 도구입니다. 여러 데이터베이스를 한 번에 조회하고 데이터베이스 사이의 데이터를 결합합니다. SQL, 파일, API를 한 프로젝트에 두고 브라우저나 명령줄에서 다룹니다.",
      "benefits": [
        "어떤 소스든 연결",
        "단 몇 초 만에 데이터 결합",
        "AI 기반 인사이트",
        "클라우드 또는 자체 호스팅 지원"
      ],
      "tryDemo": "데모 프로젝트 살펴보기",
      "openApp": "DataTug 열기", "openWebUi": "DataTug Web UI 열기", "subtitle": "클릭 한 번으로 자동 조인 — 의미로, ON 절 없이.", "vision": "AI와 함께 의미 그래프를 키우세요.",
      "fine": [
        "가입 없이 데모 체험 가능",
        "개인 및 공개 프로젝트 무료"
      ],
      "installCli": "또는 CLI 설치",
      "scribble": [
        "모든 데이터.",
        "당신의 여정. ↙"
      ],
      "illustrationNote": "제품 화면 예시",
      "illustrationLink": "실제 데모 프로젝트 열기"
    },
    "window": {
      "label": "데이터 소스, 쿼리 에디터, 결과 창, AI 어시스턴트 및 차트가 포함된 DataTug 화면 예시",
      "workspace": "내 워크스페이스",
      "sources": {
        "title": "데이터 소스",
        "connect": "연결",
        "search": "소스 검색...",
        "local": "로컬",
        "cloud": "클라우드",
        "apis": "API",
        "files": "CSV / 파일"
      },
      "tabs": [
        "쿼리",
        "결과",
        "차트",
        "AI 채팅",
        "스키마"
      ],
      "run": "실행",
      "queryComment": "국가별 총 지출 상위 고객 분석",
      "resultTabs": [
        "테이블",
        "차트",
        "요약",
        "인사이트"
      ],
      "columns": [
        "#",
        "국가",
        "청구서 수",
        "총 지출액"
      ],
      "foot": "{n, plural, other {{n}개 행}} ({s}초)",
      "openTab": "↗ 새 탭에서 열기",
      "ai": {
        "title": "✦ AI 어시스턴트",
        "question": "국가별 총 지출액 기준 상위 고객 목록을 보여줘",
        "found": "10개 국가를 찾았습니다. 다음과 같은 작업도 가능합니다:",
        "actions": [
          "도시별 세부 분석",
          "월별 추이 확인",
          "차트 생성"
        ],
        "followUp": "추가 질문하기...",
        "chartTabs": [
          "막대",
          "파이",
          "지도"
        ]
      }
    },
    "sources": {
      "title": "이미 사용 중인 데이터 소스에 연결하세요",
      "worksToday": "지금 바로 사용 가능",
      "comingSoon": "곧 지원 예정",
      "details": "소스별 지원 내용 보기",
      "http": "REST API"
    },
    "pricingActions": "요금제 옵션",
    "pricing": {
      "title": "무료로 시작하세요. 필요에 따라 클라우드 요금제를 선택하세요.",
      "body": "로컬 CLI로 무료 체험을 시작하세요. 개인 및 팀을 위한 클라우드 플랜을 비교해보세요. 자체 AI 공급자를 연결하거나 관리형 AI를 선택할 수 있습니다.",
      "month": " / 월",
      "priceFormat": "{currency}{amount}",
      "businessFormat": "{price}{month} {usage}"
    },
    "ask": {
      "title": "자연스러운 대화체로 질문하세요.",
      "text": "Chinook 음반 매장에 대한 질문을 선택하거나 직접 입력해보세요. DataTug가 쿼리를 설계하고 여러 소스에서 실행한 후 답변의 근거 데이터를 보여줍니다.",
      "scribble": "질문 선택하기 ↝",
      "previewNote": "DataTug.app에서 라이브 데모가 실행 중입니다. 버튼을 클릭하면 가입 없이 데모 프로젝트를 바로 둘러볼 수 있습니다."
    },
    "explore": {
      "title": "탐색. 결합. 발견.",
      "text": "직관적인 시각 도구, 스마트 추천 및 강력한 쿼리 언어(TugQL)를 통해 서로 다른 시스템에 분산된 데이터라도 관계를 파악하고 연결하여 인사이트를 쉽게 발굴할 수 있습니다.",
      "seeHow": "작동 원리 보기",
      "joinScribble": [
        "드래그하여 조인",
        "또는 DataTug에",
        "추천 맡기기 ↝"
      ],
      "diagramLabel": "Country, Track, Genre 테이블에 연결된 Customer, Invoice, InvoiceLine 테이블 관계도",
      "rows": "{n, plural, other {{shown}개 행}}",
      "lift": {
        "title": "복잡한 데이터 작업은 DataTug에 맡기세요",
        "items": [
          "조인 및 조회 자동 추천",
          "데이터 및 관계 사전 미리보기",
          "테이블, 차트, 상세 뷰 간 빠른 전환",
          "AI 기반 핵심 인사이트 및 다음 조치 안내",
          "쿼리 저장, 공유 및 재사용"
        ]
      },
      "decisionScribble": [
        "데이터에서",
        "현명한 결정으로. ↶"
      ]
    },
    "features": [
      {
        "title": "연결",
        "body": "데이터베이스, 파일, API 및 클라우드 서비스."
      },
      {
        "title": "탐색",
        "body": "데이터 열람, 스키마 검토 및 숨겨진 관계 파악."
      },
      {
        "title": "쿼리",
        "body": "비주얼 빌더 또는 TugQL. 필터링, 조인, 집계."
      },
      {
        "title": "분석",
        "body": "차트 시각화, 통계 요약 및 이상치 탐지."
      },
      {
        "title": "AI 채팅",
        "body": "자유로운 질문, 심층 인사이트 확보 및 쿼리 생성."
      },
      {
        "title": "공유",
        "body": "쿼리 저장, 태그 관리 및 팀원 간 협업."
      }
    ],
    "featuresLink": "모든 기능 살펴보기",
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
      "label": "데이터 탐색기, 조인된 Customer 및 Invoice 테이블, 결과창, Context Bag이 포함된 DataTug 비주얼 쿼리 빌더 예시",
      "explorer": {
        "title": "데이터 탐색기",
        "search": "테이블 검색...",
        "tables": "테이블"
      },
      "builder": {
        "title": "쿼리 빌더",
        "joinType": "조인 유형",
        "innerJoin": "내부 조인 (Inner join)",
        "on": "기준 필드",
        "addCondition": "＋ 조건 추가",
        "scribble": "시각적으로 쿼리 만들기... ↘",
        "options": [
          {
            "label": "선택 열",
            "value": "4개 선택됨"
          },
          {
            "label": "필터",
            "value": "0개 조건"
          },
          {
            "label": "그룹화",
            "value": "1개 열"
          },
          {
            "label": "정렬",
            "value": "합계 내림차순"
          }
        ],
        "preview": "결과 미리보기",
        "runQuery": "쿼리 실행",
        "save": "저장"
      },
      "output": {
        "tabs": [
          "결과",
          "차트",
          "인사이트"
        ],
        "columns": [
          "#",
          "고객",
          "국가",
          "합계"
        ],
        "foot": "{n, plural, other {{n}개 행}} ({s}초)"
      },
      "context": {
        "title": "Context Bag",
        "items": [
          "Chinook (SQLite)",
          "Customer (필터됨)",
          "최근 30일 청구서",
          "우수 고객군",
          "조인 추천: Country"
        ],
        "scribble": [
          "중요한 정보를",
          "간직하세요 ↶"
        ]
      }
    },
    "introVideo": {
      "title": "1분 소개 영상 시청",
      "close": "동영상 닫기",
      "play": "DataTug 소개 동영상 재생",
      "player": "DataTug 소개 영상",
      "all": "모든 동영상",
      "short": "시간이 없다면 30초 버전으로 보세요"
    },
    "exploreVideo": {
      "title": "영상 보기: 우리는 어디서 덜 팔고 있을까?",
      "play": "1인당 매출 설명 영상 재생",
      "player": "우리는 어디서 덜 팔고 있을까? — DataTug 설명 영상"
    },
    "sourcesVideo": {
      "title": "영상 보기: 어떤 스택이든, 하나의 항구",
      "play": "영상 재생: DataTug는 이미 사용 중인 데이터베이스와 함께 작동합니다",
      "player": "어떤 스택이든, 하나의 항구 — DataTug 영상"
    },
    "meaningGraph": {
      "eyebrow": "의미를 MeaningGraph.I/O와 함께",
      "title": [
        "데이터에,",
        "의미를 더하세요."
      ],
      "text": "MeaningGraph.I/O는 Country, Order, Customer처럼 공유된 의미를 담은 오픈 레지스트리로, 사람과 도구, AI 에이전트 모두가 읽을 수 있습니다. DataTug도 같은 생각에서 출발합니다. 열에 의미를 한 번만 부여하면, 열 이름이 어떻게 붙어 있든 상관없이 의미를 기준으로 여러 데이터베이스에 걸친 관련 레코드를 따라갈 수 있습니다. DataTug와 MeaningGraph 레지스트리를 연결하는 일이 다음 단계입니다.",
      "points": [
        "결과 그리드에서 바로 열에 의미를 연결",
        "의미를 기준으로 여러 소스에 걸친 관련 레코드 추적",
        "다음 단계: DataTug에서 MeaningGraph 레지스트리의 의미를 검색하고 공유"
      ],
      "link": "MeaningGraph.I/O 알아보기",
      "film": {
        "title": "숫자가 말하는 의미",
        "play": "MeaningGraph.I/O 소개 영상 재생",
        "player": "MeaningGraph.I/O 소개 영상"
      }
    },
    "aiInvite": {
      "eyebrow": "AI 및 DataTug",
      "title": [
        "데이터와 함께 작동하는 AI.",
        "AI와 완벽히 호환되는 DataTug."
      ],
      "text": "DataTug의 AI 채팅을 바로 활용하거나 Claude Code 스킬을 통해 코딩 에이전트에 DataTug를 연결하세요. 의미론적 통합 기능도 준비 중입니다.",
      "link": "이 여정만을 위한 공간이 마련되어 있습니다. 자세히 알아보기:",
      "destination": "DataTug.ai ↗",
      "seeAi": "DataTug의 AI 협업 기능 보기",
      "integrations": "에이전트 연동",
      "art": [
        "사람 ＋ AI",
        "↗ 하나의 공통 지도"
      ]
    },
    "incidentius": {
      "title": "인시던트는 시스템의 진실을 드러냅니다. 이를 영구히 보존하세요.",
      "text": "장애 상황은 시스템과 데이터에 대한 중요한 진실이 드러나는 결정적 순간입니다. DataTug는 조사 과정을 지원하며, Incidentius는 상황, 증거 및 해결책을 기록하여 교훈을 이어갑니다.",
      "visit": "Incidentius.com 방문하기",
      "status": "진행 현황",
      "rows": [
        {
          "what": "Incidentius 웹사이트",
          "state": "운영 중"
        },
        {
          "what": "인시던트 작업 공간",
          "state": "개발 중"
        },
        {
          "what": "DataTug 통합",
          "state": "계획 중"
        }
      ]
    },
    "proof": {
      "sources": {
        "label": "현재 CLI가 읽을 수 있는 데이터 소스 종류"
      },
      "tugql": {
        "value": "1",
        "label": "가볍고 이식성 높은 쿼리 언어 TugQL"
      },
      "licence": {
        "value": "무료 CLI",
        "label": "무료 한도 내에서 개인 및 상업적 목적 모두 사용 가능"
      },
      "quote": "흩어진 데이터를 한곳으로 모아 불확실한 질문을 명확한 다음 단계로 전환하세요."
    },
    "underTheHood": {
      "eyebrow": "DataTug의 작동 방식",
      "title": "내부 아키텍처",
      "text": "DataTug의 신뢰성을 뒷받침하는 도구, 오픈 표준 및 엔지니어링 의사결정.",
      "all": "모든 기술 아티클 읽기",
      "read": "아티클 읽기",
      "tools": {
        "kicker": "개발 프로세스 · 오픈 소스",
        "title": "DataTug를 구축하기 위해 직접 제작한 도구들",
        "text": "기능 기획부터 검증된 코드까지: 오픈 소스를 기반으로 도구를 개발하고 커뮤니티와 공유하는 방법."
      },
      "storage": {
        "kicker": "스토리지 · 진화 중인 아키텍처",
        "title": "DataTug가 작업 컨텍스트 관리에 OVDB를 사용하는 이유",
        "text": "로컬 SQLite와 클라우드 호스팅 Firestore를 조합하여 세션, Context Bag 및 실행 입력을 보존하는 방식."
      }
    },
    "etl": {
      "kicker": "ETL 파이프라인",
      "title": "파이프라인을 만들고, 내 데이터베이스에서 실행하세요.",
      "text": "고객은 PostgreSQL에, 주문은 CSV 내보내기에 있습니다. 정제하고, 조인하고, 합계를 내고, 결과를 데이터세트로 보관하세요. 연결용 코드는 필요 없습니다. 파이프라인은 개방형 OpenFlange 블록으로 구성됩니다. DataTug CLI는 v0.162.0부터 파이프라인을 실행합니다. 시각적 디자이너는 개발 중입니다.",
      "steps": [
        {
          "title": "추출",
          "text": "내 데이터베이스를 소스로"
        },
        {
          "title": "변환",
          "text": "SQL, R, Python 또는 Starlark 블록"
        },
        {
          "title": "적재",
          "text": "결과를 DuckDB의 데이터세트로"
        }
      ],
      "link": "DataTug의 ETL 알아보기"
    },
    "closing": {
      "title": "데이터에서 더 많은 인사이트를 얻을 준비가 되셨나요?",
      "text": "DataTug와 함께 데이터를 탐색, 분석 및 개발하는 전문가들과 함께하세요.",
      "getStarted": "무료로 시작하기",
      "docs": "문서 살펴보기",
      "local": "로컬 환경이 편하신가요? CLI 설치 →",
      "search": {
        "label": "공개 DataTug 프로젝트 찾기",
        "badge": "준비 중",
        "placeholder": "공개 프로젝트 검색",
        "button": "검색 →"
      }
    }
  }
};
