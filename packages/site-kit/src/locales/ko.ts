import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const ko: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "본문으로 건너뛰기",
    "primaryNav": "기본 탐색",
    "menuOpen": "메뉴 열기",
    "menuClose": "메뉴 닫기",
    "themeToDark": "다크 모드로 전환",
    "themeToLight": "라이트 모드로 전환",
    "language": "언어 변경",
    "doors": {
      "io": "플랫폼",
      "ai": "AI",
      "app": "앱",
      "docs": "문서",
      "pricing": "요금"
    },
    "skills": "스킬",
    "perimeter": "Perimeter",
    "getStarted": "시작하기"
  },
  "github": {
    "star": "GitHub 스타",
    "stars": "스타",
    "dismiss": "닫기"
  },
  "footer": {
    "tagline": "복잡한 데이터. 차분한 인터페이스.",
    "product": "DataTug",
    "ecosystem": "생태계",
    "resources": "리소스",
    "legal": "법적 고지",
    "install": "CLI 설치",
    "docs": "문서",
    "skills": "스킬 플러그인",
    "github": "GitHub",
    "privacy": "개인정보처리방침",
    "terms": "이용약관",
    "note": "정성을 다해 구축되었습니다.",
    "languages": "언어"
  },
  "analytics": {
    "label": "분석 환경설정",
    "text": "방문 수를 집계하고 유용한 페이지를 파악하기 위해 Google Analytics를 사용하고자 합니다. 동의하신 경우에만 쿠키가 설정됩니다.",
    "accept": "분석 허용",
    "reject": "거부",
    "privacy": "개인정보 안내",
    "choices": "분석 설정"
  },
  "status": {
    "available": "사용 가능",
    "preview": "미리보기",
    "in-development": "개발 중",
    "planned": "예정",
    "exploring": "검토 중",
    "concept": "개념"
  },
  "statusTitle": "상태",
  "platform": {
    "id": "platform",
    "title": "하나의 플랫폼,",
    "accent": "세 가지 접근 방식.",
    "lede": "브라우저에서 탐색하고 대화하며, 터미널에서 작업하거나 AI 에이전트를 연결하세요. 각 기능의 지원 상태가 아래에 표시됩니다.",
    "label": "DataTug 구성 요소",
    "statusLabel": "상태",
    "mcpGuide": "MCP 및 탐색기 설정 →",
    "whole": {
      "label": "플랫폼 전체 보기:",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "브라우저에서 데이터를 탐색하고 쿼리를 실행하며 AI와 대화하세요.",
        "chips": [
          "웹 앱",
          "AI 대화",
          "관리형 AI"
        ]
      },
      "terminal": {
        "name": "터미널 UI 및 CLI",
        "line": "프로젝트 탐색, TugQL 실행, AI 대화 및 자동화 스크립트 실행.",
        "chips": [
          "터미널 앱",
          "AI 대화",
          "관리형 AI"
        ]
      },
      "agent": {
        "name": "AI 에이전트와 통합",
        "line": "Claude Code에서 스킬을 활용하고, MCP 도구를 연결하며, MCP Apps 탐색기로 결과를 확인하세요.",
        "chips": [
          "스킬 플러그인",
          "MCP 서버",
          "MCP Apps 탐색기"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "스키마로부터 확인됨",
      "blurb": "데이터베이스 자체에서 선언된 정보: 타입, 키, 제약 조건."
    },
    "declared": {
      "name": "선언됨",
      "blurb": "사람이 직접 작성했거나 API 사양에 정의된 내용."
    },
    "confirmed": {
      "name": "사람이 확인함",
      "blurb": "팀원이 검토하고 승인한 정보."
    },
    "verified": {
      "name": "검증됨",
      "blurb": "실제 데이터를 기반으로 결정론적으로 검증됨."
    },
    "observed": {
      "name": "관찰됨",
      "blurb": "쿼리 및 탐색 과정에서 반복적으로 관찰됨."
    },
    "inferred": {
      "name": "데이터에서 유추됨",
      "blurb": "값의 패턴과 규칙에서 도출됨."
    },
    "ai": {
      "name": "AI 제안",
      "blurb": "모델이 제안한 내용으로, 추가 검증이 필요합니다."
    },
    "hypothesis": {
      "name": "가설",
      "blurb": "검증 가치가 있는 추측이며, 자동으로 재사용되지 않습니다."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "신뢰할 수 있음",
      "blurb": "별도 확인 없이 재사용됩니다."
    },
    "corroborated": {
      "name": "확인됨",
      "blurb": "근거가 표시된 상태로 재사용됩니다."
    },
    "suggested": {
      "name": "제안됨",
      "blurb": "표시되지만 맹목적으로 신뢰되지 않습니다."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "조사 및 학습",
      "blurb": "사용자와 AI가 연결된 데이터를 함께 분석하는 작업 공간."
    },
    "meaninggraph": {
      "job": "이해",
      "blurb": "필드, 값, 관계의 비즈니스적 의미와 그 근거."
    },
    "ovdb": {
      "job": "접근 및 공유",
      "blurb": "이기종 데이터 소스에 접근하고 발행하는 표준화된 방법."
    },
    "ingitdb": {
      "job": "데이터 지속성 및 버전 관리",
      "blurb": "Git에서 사람이 읽을 수 있는 파일 형태로 기준 데이터와 스냅샷 관리."
    },
    "uibubbles": {
      "job": "상호작용 및 확장",
      "blurb": "답변 내에 직접 표시되는 그리드, 차트 및 데이터 인스펙터."
    },
    "incidentius": {
      "job": "인시던트 교훈 보존",
      "blurb": "인시던트 맥락과 해결 과정을 보존하여 노하우를 지속적으로 계승."
    }
  },
  "ask": {
    "label": "Chinook 음반 매장 데이터에 질문하기",
    "placeholder": "이 데이터에 대해 질문을 입력하세요",
    "suggestions": "또는 다음 추천 질문으로 시작하세요",
    "empty": "먼저 질문을 입력해 주세요.",
    "live": {
      "cta": "DataTug에 질문하기",
      "note": "질문이 미리 입력된 상태로 DataTug.app 라이브 데모를 엽니다. 계정 필요 없음.",
      "bar": "라이브 데모, 계정 불필요"
    },
    "preview": {
      "cta": "DataTug의 답변 방식 보기",
      "note": "DataTug.app 라이브 데모는 개발 중입니다. 현재는 조사 프로토타입이 열립니다.",
      "bar": "개발 중인 라이브 데모"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "1인당 매출",
        "q": "인구 대비 음악을 가장 많이 구매하는 국가는 어디인가요?",
        "shows": "국가명 매핑 테이블을 통해 Chinook 매출과 세계은행 인구 데이터를 결합합니다."
      },
      "jazz-artists": {
        "label": "재즈 청취자",
        "q": "재즈를 구매하는 고객에게 가장 인기 있는 아티스트는 누구인가요?",
        "shows": "관련 테이블과 조인 경로를 선택하고, 확실하지 않은 경우 사용자에게 확인합니다."
      },
      "customer-artist-path": {
        "label": "데이터 연결 관계",
        "q": "이 데이터에서 고객과 아티스트는 어떻게 연결되나요?",
        "shows": "Customer, Invoice, InvoiceLine, Track, Album, Artist 경로와 각 관계의 의미를 설명합니다."
      }
    },
    "answer": {
      "label": "답변 미리보기",
      "title": "백만 명당 매출",
      "unit": "USD (백만 명당)",
      "realBadge": "실제 데모 실행",
      "preparedBadge": "준비된 시각화",
      "insight": "미국은 총 매출이 가장 높지만, 1인당 순위는 {rank}위입니다.",
      "jazzTitle": "재즈 구매자에게 인기 있는 아티스트",
      "jazzUnit": "명",
      "pathTitle": "고객에서 아티스트로 이어지는 경로",
      "pathLinks": [
        "주문함",
        "포함함",
        "해당함",
        "속함",
        "아티스트:"
      ]
    }
  },
  "countries": {
    "IRL": "아일랜드",
    "CZE": "체코",
    "FIN": "핀란드",
    "CAN": "캐나다",
    "PRT": "포르투갈",
    "NOR": "노르웨이",
    "DNK": "덴마크",
    "HUN": "헝가리",
    "AUT": "오스트리아",
    "SWE": "스웨덴",
    "BEL": "벨기에",
    "FRA": "프랑스",
    "CHL": "칠레",
    "NLD": "네덜란드",
    "DEU": "독일",
    "GBR": "영국",
    "USA": "미국",
    "AUS": "호주",
    "POL": "폴란드",
    "BRA": "브라질",
    "ARG": "아르헨티나",
    "ESP": "스페인",
    "ITA": "이탈리아",
    "IND": "인도"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "빠르게 발전 중",
    "title": "누가 당신의 데이터에 접근할 수 있을까요,",
    "accent": "그리고 왜일까요?",
    "lede": {
      "app": "데이터 접근 권한은 데이터베이스 권한, 그룹, 역할에 흩어져 있어 누구도 전체 그림을 보지 못합니다. Perimeter는 DataTug에서 탐색하는 데이터 바로 옆에 이를 한곳으로 모읍니다.",
      "ai": "더 많은 사람과 AI 에이전트가 데이터를 조회하기 전에, 누가 그 데이터에 접근할 수 있는지 알아야 합니다. Perimeter는 전체 그림을 보여 주어 접근을 추측이 아닌 결정과 감사로 다루게 합니다.",
      "io": "Perimeter는 모든 데이터베이스의 접근을 하나의 화면으로 보여 줍니다. 직접 권한, 그룹, 데이터베이스 고유 역할로 구성하고, 모든 임시 접근 부여와 모든 작업을 기록합니다."
    },
    "pointsLabel": "Perimeter의 용도",
    "points": [
      "누가 어떤 데이터에 접근할 수 있는지와 그 이유 확인: 직접 권한, 그룹, 데이터베이스 고유 역할.",
      "승인을 거쳐 임시 접근 권한 부여.",
      "누가 언제 무엇을 했는지 감사."
    ],
    "film": {
      "title": "Perimeter 영상 보기",
      "play": "DataTug Perimeter 영상 재생",
      "player": "DataTug Perimeter 영상",
      "close": "동영상 닫기"
    },
    "shortFilm": {
      "title": "짧은 버전 보기",
      "play": "DataTug Perimeter 짧은 영상 재생",
      "player": "DataTug Perimeter 짧은 영상"
    },
    "agentsFilm": {
      "title": "AI 에이전트 영상 보기",
      "play": "AI 에이전트와 데이터베이스에 관한 DataTug 영상 재생",
      "player": "AI 에이전트에 관한 DataTug 영상"
    },
    "status": "Perimeter는 빠르게 발전하고 있습니다. 전체 기능이 곧 제공됩니다.",
    "inEnglish": "영상은 영어로 되어 있습니다.",
    "englishOnly": "(영어)",
    "videos": "DataTug 영상 모두 보기"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "멀티테넌트 대조",
    "title": "하나의 애플리케이션, 여러 데이터베이스.",
    "accent": "아직 일치할까요?",
    "lede": "많은 기업이 하나의 애플리케이션을 여러 데이터베이스로 운영합니다. 공장, 지역, 테넌트마다 하나씩 두고, 각각 운영용과 테스트용 사본이 있습니다. DataTug는 이들이 같은 데이터 모델을 공유한다는 것을 인식하고, 하나의 데이터셋을 모든 데이터베이스에 걸쳐 한 번에 대조하여 예상된 차이와 예상치 못한 차이를 구분합니다.",
    "caption": "공장 다섯 곳의 운영 데이터베이스",
    "datasetHeader": "데이터",
    "instance": "공장 {name}",
    "rows": [
      {
        "name": "국가",
        "rule": "일치해야 함"
      },
      {
        "name": "통화",
        "rule": "일치해야 함"
      },
      {
        "name": "현지 가격",
        "rule": "달라도 됨"
      }
    ],
    "cells": {
      "same": "일치",
      "unexpected": "예상치 못한 차이",
      "expected": "예상된 차이",
      "inconclusive": "판단 불가"
    },
    "finding": "공장 C만 다릅니다. C의 국가 목록은 프랑스의 통화를 FRF로 적고 있고, A, B, D는 EUR로 적고 있습니다. 공장 E는 읽을 수 없었으므로 '판단 불가'이며, 결코 '일치'로 처리되지 않습니다.",
    "pointsLabel": "대조로 할 수 있는 일",
    "points": [
      "규칙으로 무엇이 일치해야 하는지 정합니다. 국가와 통화 같은 참조 데이터는 어디서나 일치해야 하지만, 현지 가격은 의도적으로 다를 수 있습니다. AI가 규칙을 제안할 수 있지만, 규칙은 사용자가 확인한 뒤에만 적용됩니다.",
      "어느 인스턴스가 이상값인지 확인하고 레코드와 필드까지 파고들 수 있습니다. 기준으로 지정한 인스턴스와 비교하거나, 다수가 옳다고 가정하지 않고 인스턴스가 어떻게 나뉘는지 볼 수 있습니다.",
      "모든 데이터베이스는 DataTug Perimeter를 통해 사용자 자신의 권한으로 읽힙니다. 읽을 수 없는 데이터베이스는 '판단 불가'로 보고되며, 결코 '일치'로 처리되지 않습니다.",
      "읽기 전용: DataTug는 차이를 찾아 설명할 뿐 데이터를 변경하지 않습니다. 규칙을 일정에 따라 실행되는 Check로 저장하세요."
    ],
    "cliLabel": "CLI에 곧 추가"
  }
};
