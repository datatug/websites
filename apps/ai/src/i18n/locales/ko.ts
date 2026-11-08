import type { Dict } from './en.ts';

export const ko: Dict = {
  "meta": {
    "title": "DataTug.ai: AI 에이전트에게 데이터 접근 권한을 주세요. 무제한의 권한은 아닙니다.",
    "description": {
      "live": "무제한의 권한 없이 AI 에이전트에게 데이터 접근을 허용하세요. DataTug Perimeter는 범위가 제한된 접근, 민감한 필드 마스킹, 승인된 변경을 위해 만들어지고 있습니다. 소스 전반의 답변이 오늘부터 근거와 함께 작동합니다.",
      "preview": "무제한의 권한 없이 AI 에이전트에게 데이터 접근을 허용하세요. DataTug Perimeter는 범위가 제한된 접근, 민감한 필드 마스킹, 승인된 변경을 위해 만들어지고 있습니다. 소스 전반의 답변이 오늘부터 CLI에서 작동합니다."
    },
    "siteDescription": {
      "live": "DataTug.ai: AI와 함께 연결된 데이터를 조사하고, 답변 뒤의 근거를 확인하세요.",
      "preview": "DataTug.ai: AI와 함께 연결된 데이터를 조사하세요. 소스 전반의 답변이 오늘부터 CLI에서 작동합니다."
    },
    "notFoundTitle": "페이지를 찾을 수 없음 | DataTug.ai",
    "notFoundHeading": "이 페이지는 여기에 없습니다.",
    "notFoundText": "링크가 오래되었거나 페이지가 이동했을 수 있습니다. 모든 것은 홈 페이지에서 시작됩니다.",
    "notFoundCta": "DataTug.ai로 돌아가기"
  },
  "og": {
    "lines": [
      "AI 에이전트에게 데이터 접근 권한을 주세요.",
      "무제한의 권한은 아닙니다."
    ],
    "sub": "DataTug Perimeter는 범위가 제한된 접근, 마스킹된 민감 필드, 직접 승인하는 변경을 위해 개발 중입니다.",
    "alt": "DataTug.ai: 예인선이 컨테이너선을 안내하며, 헤드라인 \"AI 에이전트에게 데이터 접근 권한을 주세요. 무제한의 권한은 아닙니다.\""
  },
  "hero": {
    "title": "AI 에이전트에게 데이터 접근 권한을 주세요.",
    "accent": "무제한의 권한은 아닙니다.",
    "sub": "DataTug Perimeter는 에이전트가 데이터베이스에 범위가 제한된 접근을 얻고, 민감한 필드는 마스킹된 상태로만 보며, 여러분이 승인한 뒤에만 데이터를 변경하도록 하는 방법입니다. 오늘은 DataTug 스킬과 CLI의 접근 정책으로 시작하세요.",
    "perimeterCta": "에이전트에 Perimeter 설정하기",
    "askLabel": "평문으로 데이터에 질문하기",
    "lede": {
      "live": "DataTug는 당신과 AI가 연결된 데이터를 조사하는 워크스페이스입니다: 웹 앱, 터미널, 또는 {skills}을 사용하여 자체 코딩 에이전트 내에서. 소스 전반의 답변이 오늘부터 근거와 함께 작동합니다. 공유된 의미와 기억이 우리가 다음에 구축하는 것입니다.",
      "preview": "DataTug는 당신과 AI가 연결된 데이터를 조사하는 워크스페이스입니다: 웹 앱, 터미널, 또는 {skills}을 사용하여 자체 코딩 에이전트 내에서. 소스 전반의 답변이 오늘부터 CLI에서 작동합니다. 근거 추적, 공유된 의미 및 기억이 우리가 다음에 구축하는 것입니다."
    },
    "skillsLink": "DataTug AI 스킬",
    "proof": {
      "freeCli": "무료 CLI",
      "freeCliScope": "개인 및 비즈니스 사용",
      "version": "CLI {v}"
    },
    "noteAsk": "평문으로 질문하기",
    "artAlt": "예인선이 DATA를 안내하는 모습, 컨테이너 사이로 서버 랙 측면이 보이는 무인 데이터 센터 컨테이너선.",
    "statsLabel": "실제 데모 실행 수치",
    "stats": {
      "countries": "{n, plural, other {국가}}",
      "sources": "{n, plural, other {소스 연결됨}}",
      "tokens": "{n, plural, other {AI 토큰}}",
      "time": "실행 시간"
    },
    "timeValue": "{s}초",
    "statsCaption": "실제 데모 실행에서: 저장된 쿼리 하나, 모델 없음.",
    "flowLabel": "하나의 값이 세 소스를 거쳐 답변으로 이어짐",
    "answerStop": {
      "kind": "답변",
      "value": "백만 명당 {value}"
    },
    "views": {
      "label": "하나의 답변, 세 가지 보기",
      "note": "하나의 답변, 세 가지 보기",
      "hint": "다른 보기를 보려면 스와이프하세요",
      "show": "보기: {name}",
      "chart": {
        "name": "차트",
        "next": "후속 질문하기"
      },
      "grid": {
        "name": "결과 그리드",
        "title": "결과: 백만 명당 판매량",
        "next": "정렬 및 필터링"
      },
      "trace": {
        "name": "조사",
        "title": "조사",
        "next": "모든 단계 검사"
      },
      "steps": {
        "understand": "질문이 무엇을 필요로 하는지 파악",
        "country": "BillingCountry는 국가를 의미",
        "sources": "다른 곳에서 인구 데이터 찾기",
        "mapping": "{total, plural, =1 {{n} of {total} 국가 이름 매핑됨} one {{n} of {total} 국가 이름 매핑됨} other {{n} of {total} 국가 이름 매핑됨}}",
        "join": "세 소스 조인, 지표 계산됨"
      },
      "real": "실제 실행"
    }
  },
  "trace": {
    "id": "trace",
    "title": "DataTug가 답변을 구성하는 방식.",
    "accent": "아무 단계나 열어 보세요.",
    "lede": {
      "live": "사고의 연쇄가 아니라, 행동과 결정, 증거의 기록입니다. 먼저 실제 실행이 정확히 무엇을 했는지 보여 줍니다. 그다음 DataTug가 보여 주는 방식대로의 조사를 보여 주며, 아직 앞선 기능에 의존하는 단계는 표시해 둡니다.",
      "preview": "사고의 연쇄가 아니라, 행동과 결정, 증거의 기록입니다. 먼저 실제 실행이 정확히 무엇을 했는지 보여 줍니다. 그다음 DataTug가 보여 주도록 만들어지고 있는 조사를 보여 줍니다."
    },
    "asked": "질문하셨습니다: \"{q}\". 이 프로토타입은 아래 준비된 질문에 대한 조사를 보여 줍니다. 질문하신 내용을 실행하지는 않습니다.",
    "real": {
      "title": "실제 실행이 한 일",
      "badge": "실제 데모 실행",
      "intro": "DataTug CLI가 저장된 TugQL 쿼리 하나를 실행했습니다. 세 소스를 조인하며 모델을 호출하지 않습니다.",
      "facts": {
        "invoices": "{n, plural, one {Chinook 인보이스 읽음} other {Chinook 인보이스 읽음}}",
        "aliases": "{n, plural, one {별칭 테이블의 국가명} other {별칭 테이블의 국가명}}",
        "exact": "{n, plural, one {ISO 이름과 같음} other {ISO 이름과 같음}}",
        "manual": "{n, plural, one {수동으로 일치시킴} other {수동으로 일치시킴}}",
        "population": "{n, plural, one {스냅샷의 World Bank 인구 기록} other {스냅샷의 World Bank 인구 기록}}",
        "rows": "{n, plural, one {결과 행, 국가별 1개} other {결과 행, 국가별 1개}}",
        "tokens": "{n, plural, one {AI 토큰} other {AI 토큰}}"
      },
      "commandLabel": "명령",
      "logLabel": "출력된 내용",
      "reproduce": "재현하기: {repo}, 커밋 {commit}, DataTug CLI {version}."
    },
    "target": {
      "title": {
        "live": "조사가 보여 주는 것",
        "preview": "제품이 보여 줄 것"
      },
      "badge": {
        "live": "실제 단계와 계획 단계",
        "preview": "프로토타입"
      },
      "intro": {
        "live": "같은 질문을 DataTug.app에서의 조사로 보여 줍니다. 모든 단계는 표시되어 있습니다: 실제 실행에서 일어난 일이거나, 아직 앞선 기능에 의존하는 일이며 상태와 함께 표시됩니다.",
        "preview": "같은 질문을 DataTug.app에서의 조사로 보여 줍니다. 모든 단계는 표시되어 있습니다: 실제 실행에서 일어난 일이거나, 우리가 만들고 있는 동작이며 상태와 함께 표시됩니다."
      },
      "frameTitle": "조사: 인구 대비 음악 매출",
      "question": "인구 대비 음악을 가장 많이 구매하는 국가는 어디인가?",
      "summary": "단계: {n}. 실제 실행: {real}. 목표 동작: {target}.",
      "realTag": "실제 실행",
      "targetTag": "목표 동작",
      "expandAll": "모두 펼치기",
      "collapseAll": "모두 접기",
      "openMeaning": "이 값 검사",
      "openResult": "결과 보기",
      "noModel": "모델 없음",
      "stateAttention": "조정 필요",
      "legendLabel": "지식의 출처",
      "note": {
        "live": "\"실제 실행\"으로 표시된 단계는 일어났습니다. \"목표 동작\"으로 표시된 단계는 아직 앞선 기능에 의존하며, 각 단계에 상태가 표시됩니다.",
        "preview": "추적 뷰는 DataTug.app이 조사를 표시할 방식의 프로토타입입니다. 아직 제품에 포함되지 않았습니다."
      }
    },
    "facts": {
      "table": "테이블",
      "measure": "측정값",
      "dimension": "그룹화 기준",
      "field": "필드",
      "meaning": "의미",
      "values": "고유 값",
      "source": "소스",
      "dataset": "데이터셋",
      "chinook": "Chinook에 따르면",
      "isoKey": "ISO 국가 키",
      "isoName": "ISO 이름",
      "mapping": "참조 데이터",
      "resolved": "해결됨",
      "exact": "ISO 이름과 같음",
      "manual": "수동으로 일치시킴",
      "path": "조인 경로",
      "mechanism": "결정 방식",
      "rows": "행",
      "formula": "수식",
      "tokens": "사용된 AI 토큰"
    },
    "sources": {
      "worldBank": "World Bank",
      "chinookAndWorldBank": "Chinook + World Bank"
    },
    "mechanisms": {
      "jev": "TypeSafe AI의 결정 모델인 Jev가 제안한 뒤 스키마에 대해 검증됨",
      "meaninggraph": "MeaningGraph에서 조회함",
      "directory": "OVDB Directory를 통해 찾음",
      "compare": "실행이 읽은 데이터의 차이. 실행 자체는 아무것도 비교하지 않았고, 별칭 테이블이 이름을 연결함",
      "reference": "프로젝트에 파일로 보관된 참조 데이터에서 조회함",
      "tugql": "결정적인 TugQL 쿼리 하나",
      "arithmetic": "쿼리 내부의 산술 연산, 모델 없음"
    },
    "steps": {
      "understand": {
        "title": "질문에 무엇이 필요한지 파악합니다.",
        "summary": "국가별 음악 매출: Invoice 테이블, 그 Total과 BillingCountry. 실제 실행에서는 사람이 쿼리를 작성할 때 이를 선택했습니다. 제품에서는 TypeSafe AI의 결정 모델인 Jev가 이를 제안하고 스키마가 검증할 것입니다."
      },
      "country": {
        "title": "BillingCountry를 국가로 인식합니다.",
        "summary": "MeaningGraph가 이 필드의 의미를 Geo.Country라고 알려 주므로, 컬럼 이름만 보고 추측할 필요가 없습니다."
      },
      "sources": {
        "title": "Chinook 외부에서 인구 데이터를 찾습니다.",
        "summary": "Chinook에는 인구가 없습니다. 기존 OVDB Directory를 통한 DataTug의 자동 탐색이 계획되어 있습니다. 실제 실행에서는 World Bank 스냅샷이 이미 프로젝트에 있었습니다."
      },
      "mismatch": {
        "title": "소스마다 국가 이름 철자가 다릅니다.",
        "summary": "Chinook은 \"USA\" 같은 이름을 저장합니다. 인구 데이터는 ISO 국가를 키로 사용합니다. 이 상태로는 조인할 수 없습니다."
      },
      "mapping": {
        "title": "국가명 테이블이 이들을 연결합니다.",
        "summary": "{total, plural, =1 {Chinook 이름이} one {Chinook 이름이} other {모든 {total} Chinook 이름이}} ISO 국가에 매핑됩니다. ISO 이름과 같음: {exact}. 수동으로 일치시킴: {manual}."
      },
      "join": {
        "title": "세 소스를 조인합니다.",
        "summary": "인보이스에서 별칭으로, 다시 인구로, TugQL 쿼리 하나로. 모델은 관여하지 않습니다.",
        "snippetLabel": "저장된 쿼리에서 (TugQL)"
      },
      "metric": {
        "title": "백만 명당 매출을 계산합니다.",
        "summary": "국가별 한 행, 정렬·필터·차트로 바로 사용 가능. AI 토큰 0개."
      }
    }
  },
  "result": {
    "id": "result",
    "title": "정답은 데이터입니다",
    "accent": "계속 작업하실 수 있습니다.",
    "lede": "정렬하고, 필터링하고, 크기를 조정하고, 막대를 선택해 해당 행을 찾으세요. 그리드와 차트는 동일한 결과를 보여주는 두 가지 뷰입니다.",
    "frameTitle": "결과: 백만 명당 매출",
    "badge": "실제 데모 실행",
    "note": "정답은 실제 데이터입니다",
    "columns": {
      "country": "국가",
      "sales": "매출, USD",
      "population": "인구 ({year})",
      "perMillion": "백만 명당 매출"
    },
    "chart": {
      "title": "백만 명당 매출",
      "empty": "필터와 일치하는 행이 없습니다.",
      "axis": "백만 명당 USD",
      "showing": "{total, plural, other {현재 순서에서 {total}개 행 중 상위 {n}개를 표시 중}}",
      "selectRow": "그리드에서 {name} 선택"
    },
    "follow": {
      "label": "후속 질문",
      "badge": "프로토타입",
      "question": "이 데이터에 대해 무엇을 말할 수 있나요?",
      "intro": "세 가지가 눈에 띕니다. 각 항목은 해당 항목이 가리키는 행에서 계산됩니다.",
      "hint": "관찰 항목을 가리키거나 선택하면 그리드와 차트에서 해당 행이 강조 표시됩니다.",
      "rows": "행: {n}",
      "items": {
        "usa": "미국의 총 매출이 가장 크지만(${sales}), 1인당으로는 {total}개국 중 {rank}위입니다: 백만 명당 {pm}.",
        "leaders": "{first}와 {second}가 1인당 {a}와 {b}로 선두를 다투며 거의 동률입니다.",
        "small": "상위 10개국 중 {n, plural, other {{n}개국이}} 인구 {limit}백만 명 미만입니다. {exception}은(는) {pop}백만 명으로 예외입니다."
      }
    },
    "gridLabel": "국가별 매출 및 인구",
    "skipGrid": "표 건너뛰기",
    "afterGrid": "표 끝",
    "loading": "인터랙티브 그리드를 불러오는 중…",
    "hint": "매출 기준으로 정렬해 보세요. 미국이 가장 많이 구매하지만 1인당으로는 {rank}위입니다.",
    "source": "실제 데모 실행에서 가져옴: Chinook 매출을 World Bank 인구(SP.POP.TOTL, {year})와 조인. 실시간 쿼리가 아닌 기록된 결과입니다.",
    "rowCount": "{total, plural, other {{total}개국 중 {n}개국}}",
    "embedNote": {
      "live": "그리드는 사이트 키트의 DataTug AG Grid 테마를 사용합니다. 데모는 이 교차 소스 쿼리를 브라우저에서 실행하며, CLI도 동일하게 실행합니다.",
      "preview": "그리드는 사이트 키트의 DataTug AG Grid 테마를 사용합니다. CLI는 현재 이 교차 소스 쿼리를 실행하며, 브라우저에서 동일한 쿼리를 실행하는 기능은 개발 중입니다."
    }
  },
  "ways": {
    "id": "three-ways",
    "title": "DataTug를 활용하는 세 가지 방법",
    "accent": "AI는 각 방법에서 도움이 될 수 있습니다.",
    "lede": "브라우저 워크스페이스, 터미널 UI 및 CLI를 사용하거나 DataTug를 AI 에이전트에 통합하세요. AI 채팅은 처음 두 방법에 포함되어 있으며, 상태 표시를 통해 각 통합 방식을 명확하게 확인할 수 있습니다.",
    "label": "세 가지 방법",
    "illustrative": "예시",
    "concept": "개념",
    "startWith": "시작하기",
    "untilThen": "그 전까지는",
    "statusLabel": "상태",
    "browser": {
      "title": "브라우저에서",
      "text": "DataTug.app에서 프로젝트를 탐색하고, 스키마를 검사하고, 데이터에 대해 채팅하세요. 직접 제공한 모델 키를 사용하고, 동일한 조사를 터미널에서 이어갈 수 있습니다.",
      "surface": "DataTug.app · AI 채팅",
      "session": "세션",
      "answer": "Chinook 판매 데이터를 World Bank 인구 데이터와 조인했습니다.",
      "both": "터미널에서 이 조사 이어가기",
      "more": "DataTug.app 열기"
    },
    "terminal": {
      "title": "터미널에서",
      "text": "키보드 중심의 터미널 앱으로 탐색하거나, AI와 채팅하거나, 스크립트와 파이프라인에서 반복 가능한 명령을 실행하세요.",
      "surface": "터미널 UI",
      "command": "datatug chat",
      "question": "1인당 음악을 가장 많이 구매하는 국가는 어디인가요?",
      "answer": "Chinook 판매 데이터를 World Bank 인구 데이터와 조인했습니다.",
      "result": "{countries, plural, other {{countries}개국}} · {sources, plural, other {{sources}개 소스}}",
      "more": "터미널 앱 가이드 읽기"
    },
    "agent": {
      "title": "AI 에이전트에 통합",
      "text": "Claude Code 스킬은 프로젝트 설정, 탐색, 스키마 스캔, 유효성 검사를 지원합니다. 스키마와 저장된 쿼리를 위한 MCP 도구를 연결하세요. MCP Apps 탐색기 개발자 프리뷰는 저장된 SQLite 쿼리에 대한 테이블 및 레코드 보기, 정렬, 페이징, 매개변수 재실행 기능을 추가합니다. 기여자 참조 호스트로 테스트되었습니다. 지원되는 범위는 MCP 설정 가이드를 따르세요.",
      "surface": "사용자의 에이전트",
      "installed": "datatug CLI용 스킬이 설치되었습니다.",
      "running": "실행 중",
      "done": "완료되었습니다. 결과가 대화에 표시됩니다.",
      "more": "스킬 및 설치 방법 보기",
      "commands": "에이전트가 실행할 수 있는 명령"
    },
    "build": {
      "title": "빌드하는 곳의 어시스턴트",
      "text": "쿼리 빌더와 스키마 탐색 내에서 제안된 조인, 테이블에 대한 쉬운 설명, 제안된 쿼리를 제공합니다. 이는 계획된 기능이며 아직 구현되지 않았습니다. 그 전까지는 채팅이 스키마의 외래 키를 따라 조인을 제안할 수 있습니다.",
      "surface": "쿼리 빌더",
      "from": "From",
      "join": "Join",
      "suggested": "외래 키 기준 제안된 조인",
      "add": "추가",
      "explainTitle": "이 테이블 정보",
      "explain": "고객과 연결된 판매 건당 한 행입니다.",
      "propose": "쿼리 제안",
      "askPlaceholder": "이 테이블에 대해 질문하기"
    }
  },
  "skills": {
    "id": "skills",
    "meta": {
      "title": "코딩 에이전트를 위한 스킬 플러그인 | DataTug.ai",
      "description": "DataTug 스킬 플러그인을 Claude Code에 설치하면 에이전트가 datatug CLI를 사용할 수 있습니다. 각 스킬의 기능과 아직 준비되지 않은 스킬을 안내합니다. 마켓플레이스를 먼저 한 번 추가한 뒤 설치합니다."
    },
    "back": "AI와 함께 DataTug를 사용하는 세 가지 방법",
    "eyebrow": "스킬 플러그인",
    "title": "코딩 에이전트에게",
    "accent": "DataTug 스킬을 부여하세요.",
    "lede": "이 플러그인은 코딩 에이전트에게 datatug CLI 사용법을 가르칩니다. 마켓플레이스를 한 번 추가하고 플러그인을 설치한 다음, 평범한 말로 요청하세요.",
    "commandsLink": "에이전트가 스킬 없이 실행할 수 있는 명령어",
    "cli": {
      "id": "skills-cli",
      "title": "먼저 CLI입니다.",
      "accent": "스킬이 CLI를 실행합니다.",
      "lede": "모든 스킬은 datatug CLI를 호출하므로, 스킬이 작동하려면 CLI가 설치되어 있고 PATH에 있어야 합니다.",
      "link": "CLI 설치 방법",
      "check": "설치 여부 확인:"
    },
    "install": {
      "id": "skills-install",
      "title": "플러그인 설치",
      "accent": "Claude Code에서.",
      "lede": "Claude Code 내에서 다음 두 명령을 실행하세요. 다른 설정은 필요 없습니다.",
      "steps": {
        "marketplace": {
          "title": "마켓플레이스 추가",
          "text": "컴퓨터당 한 번만 실행합니다. Claude Code에 DataTug 플러그인의 위치를 알려줍니다."
        },
        "plugin": {
          "title": "플러그인 설치",
          "text": "이제 모든 Claude Code 세션에서 DataTug 스킬을 사용할 수 있습니다."
        },
        "verify": {
          "title": "작동 확인",
          "text": "에이전트에게 물어보세요:",
          "prompt": "내 DataTug 프로젝트를 나열해 줘.",
          "expect": "projects 스킬을 사용하여 이 컴퓨터에 등록된 DataTug 프로젝트를 나열합니다. 목록이 비어 있다면 아직 등록된 프로젝트가 없다는 뜻일 뿐입니다."
        }
      },
      "noCliBefore": "CLI가 없나요? 실행하세요:",
      "noCliAfter": "Claude Code에서. 시스템에 맞는 CLI 설치 방법을 보여주며, 설치 프로그램 자체는 실행하지 않습니다."
    },
    "agents": {
      "id": "skills-agents",
      "title": "작동하는 에이전트",
      "accent": "현재 지원.",
      "lede": "현재 Claude Code와 DeepSeek Harness를 지원합니다. 나머지는 아직 준비 중입니다.",
      "linkLabel": "설치 안내",
      "items": {
        "claude": {
          "name": "Claude Code",
          "text": "위의 두 명령으로 설치하세요."
        },
        "harness": { name: 'DeepSeek Harness', text: "DataTug 플러그인을 DeepSeek Harness에 설치하세요. 오른쪽 사이드바에 DataTug 탭과 에이전트용 `datatug` 도구가 추가됩니다." },
        "codex": {
          "name": "Codex",
          "text": "마켓플레이스의 Codex 카탈로그에 나열되어 있지만 아직 Codex에서 테스트되지 않았습니다. 플러그인 저장소에 Codex 매니페스트가 있습니다."
        },
        "cursor": {
          "name": "Cursor",
          "text": "아직 이 마켓플레이스에서 설치할 수 없습니다. 플러그인 저장소에 Cursor가 읽을 수 있는 매니페스트가 있지만 Cursor에서 테스트되지 않았습니다."
        }
      }
    },
    "list": {
      "id": "skills-list",
      "title": "에이전트가 할 수 있는 일",
      "accent": "이 플러그인으로.",
      "lede": "플러그인이 다루는 CLI 부분마다 하나의 스킬이 있습니다. 각 스킬은 오늘 작동하는지 여부를 알려줍니다. 스킬의 준비 상태는 뒤에 있는 CLI 명령의 준비 상태와 같습니다.",
      "label": "플러그인의 스킬",
      "dependsOn": "의존 대상",
      "items": {
        "install": {
          "text": "datatug CLI가 없을 때 설치 방법을 보여줍니다. 설치 프로그램은 실행하지 않습니다."
        },
        "init": {
          "text": "선택한 폴더에 새 DataTug 프로젝트를 만듭니다."
        },
        "projects": {
          "text": "이 컴퓨터에 등록된 DataTug 프로젝트를 나열하고, 이미 가진 프로젝트를 등록합니다."
        },
        "scan": {
          "text": "데이터베이스의 구조(테이블, 열, 키)를 프로젝트로 읽어와 스키마를 버전 관리할 수 있게 합니다."
        },
        "validate": {
          "text": "커밋 전이나 CI에서 프로젝트가 올바른 형식인지 확인합니다."
        },
        "serve": {
          "text": "웹 앱이 연결하는 로컬 DataTug 서버를 시작합니다."
        },
        "datasets": {
          "text": "프로젝트의 데이터셋을 나열하고, 데이터셋 정의를 보여주며, 행을 출력합니다.",
          "note": "뒤에 있는 CLI 명령은 아직 어떤 프로젝트를 사용할지 지정할 수 없어 오류와 함께 중단됩니다. 의존하지 마세요."
        },
        "queries": {
          "text": "프로젝트의 저장된 쿼리를 나열하고 실행합니다.",
          "note": "`datatug queries`는 이제 프로젝트의 저장된 쿼리를 나열하지만, 스킬의 실행 단계는 존재하지 않는 하위 명령을 지정합니다. 저장된 쿼리는 현재 `datatug query run`으로 실행할 수 있으나 어떤 스킬도 이를 다루지 않습니다."
        },
        "builder": {
          "text": "대화 중에 읽기 전용 쿼리를 함께 작성하며, 쿼리는 DataTug 웹 앱에 실시간으로 표시됩니다.",
          "note": "쿼리 빌더 탭과 대화형 편집 도구가 필요합니다. 로컬 MCP 서버는 스키마 검색과 저장된 SQL 쿼리를 제공하지만, 이 UI 계약을 구현하지 않습니다."
        }
      }
    },
    "source": {
      "id": "skills-source",
      "title": "소스 읽기",
      "plugin": "GitHub의 플러그인",
      "marketplace": "GitHub의 마켓플레이스"
    }
  },
  "commands": {
    "id": "commands",
    "meta": {
      "title": "에이전트가 실행할 수 있는 CLI 명령어 | DataTug.ai",
      "description": "두 데이터베이스 비교, 날짜 열이 없는 테이블 백업 및 이동(현재), 쿼리 실행 및 스키마 읽기: AI 에이전트가 오늘 실행할 수 있는 DataTug CLI 명령어로, JSON 출력이 있는 경우와 스킬 보유 여부에 대한 솔직한 안내를 제공합니다."
    },
    "back": "AI와 함께 DataTug를 사용하는 세 가지 방법",
    "eyebrow": "CLI 명령어",
    "title": "에이전트가 실행할 수 있는 명령어",
    "accent": "스킬 유무와 관계없이.",
    "lede": "AI 코딩 에이전트는 셸에서 모든 datatug 명령을 실행할 수 있습니다. 알아둘 만한 명령들을 소개합니다. 각 명령은 공개 샘플 데이터에서 실행되었으며, datatug.io에 실제 출력이 있습니다.",
    "list": {
      "id": "commands-list",
      "title": "에이전트가 요청하는 네 가지",
      "accent": "작업.",
      "lede": "각 명령의 기능, 에이전트가 결과를 읽는 방법, 그리고 오늘 플러그인에 해당 스킬이 있는지 여부를 설명합니다.",
      "label": "명령어",
      "skillYes": "스킬 있음",
      "skillNo": "아직 스킬 없음",
      "skillPart": "scan에는 스킬이 있지만 show에는 없음",
      "read": "실제 출력이 있는 페이지 읽기",
      "items": {
        "compare": {
          "title": "두 데이터베이스 비교",
          "text": "데이터베이스의 두 복사본에 대해 스키마와 모든 행을 읽고 추가, 제거 또는 변경된 내용을 보고합니다.",
          "agent": "`--json`을 추가하세요: 요약, 스키마 변경 사항, 각 차이점 기록이 포함된 하나의 문서입니다. 데이터베이스가 다르더라도 종료 상태는 0이므로, 에이전트는 요약을 읽고 판단합니다."
        },
        "copy": {
          "title": "날짜 열이 없는 테이블 백업, 복원 및 이동",
          "text": "데이터베이스 간에 테이블을 복사하거나, 데이터베이스를 Git에 속하는 일반 파일로 내보냅니다. 결과를 원본과 비교하여 증명하세요.",
          "agent": "이 명령들은 진행 상황과 오류를 stderr에 출력하며 현재 `--json`이 없습니다. 에이전트가 읽을 수 있는 판정을 얻으려면 `datatug compare --json`으로 마무리하세요. 날짜와 외래 키에는 알려진 제한이 있으며 페이지에 나열되어 있습니다."
        },
        "queryRun": {
          "title": "쿼리 실행, 행 반환",
          "text": "데이터베이스 URL에 대해 쿼리를 실행하고 행을 JSON, JSONL, CSV 또는 YAML로 stdout에 출력합니다. 접근 정책이 꺼지지 않는 한 적용됩니다.",
          "agent": "`--format json`을 사용하고 stdout을 읽으세요. 적용된 정책은 stderr에 보고되므로 에이전트는 무엇이 제한되었는지 알 수 있습니다."
        },
        "scanShow": {
          "title": "데이터베이스 구조 읽기",
          "text": "데이터베이스를 DataTug 프로젝트로 스캔한 다음 스키마, 테이블, 열 및 기본 키를 출력합니다.",
          "agent": "`datatug show --format json`은 동일한 목록을 하나의 JSON 문서로 출력합니다. 텍스트 형식은 안정적이므로 두 실행을 비교할 수 있습니다."
        }
      }
    },
    "json": {
      "id": "commands-json",
      "title": "에이전트가 읽는 것",
      "accent": "compare에서.",
      "lede": "datatug.io에서 compare 실행 시 나온 JSON: 두 개의 Northwind 복사본, 오른쪽 복사본에서는 두 가격이 변경되고 카테고리가 추가되고 배송업체가 삭제되고 열이 추가되었습니다. 아래에는 한 배송업체가 표시됩니다.",
      "command": "명령어",
      "output": "출력"
    },
    "gap": {
      "id": "commands-gap",
      "title": "플러그인이 멈추는 곳.",
      "accent": "현재로서는.",
      "lede": "플러그인에는 install, init, projects, scan, validate, serve에 대한 스킬이 있습니다. compare, copy 및 export, query run 및 show에는 스킬이 없으므로 에이전트는 셸에서 실행합니다. 각각에 대한 스킬은 후속 작업이며 오늘 의존할 수 있는 것이 아닙니다.",
      "link": "모든 스킬과 상태 보기"
    },
    "checked": "datatug {version}으로 {date}에 공개 샘플 데이터에서만 실행되었습니다. 다른 데이터베이스, 속도 및 규모에 대한 설명은 여기서 하지 않습니다."
  },
  "meaning": {
    "id": "meaning",
    "title": "AI에게 의미를 부여하세요,",
    "accent": "스키마만이 아니라.",
    "lede": "스키마는 BillingCountry가 텍스트라고 말합니다. 의미는 그것이 국가이며, 다른 시스템에서는 IE 또는 IRL로 알려져 있고, 각 사실에 대해 얼마나 확신하는지를 말합니다. 이것이 MeaningGraph의 역할입니다. DataTug와의 연결은 계획 중입니다.",
    "points": [
      {
        "title": "지식에는 출처가 있습니다",
        "text": "각 사실은 스키마, 사람, 데이터 또는 모델에서 왔는지를 말합니다."
      },
      {
        "title": "양방향입니다",
        "text": "DataTug는 모델에 묻기 전에 MeaningGraph를 읽고, 확인한 내용을 다시 씁니다."
      },
      {
        "title": "의미는 시스템을 가로지릅니다",
        "text": "같은 국가가 이름, 별칭, ISO 코드일 수 있습니다. 의미는 그것들을 연결합니다."
      }
    ],
    "frameTitle": "세 소스에 걸쳐 추적된 하나의 값",
    "badge": "실제 값, 개념 보기",
    "pickLabel": "이 값을 따라가기",
    "pickHelp": "Chinook이 저장하는 방식으로 국가를 선택하세요.",
    "graphLabel": "하나의 값이 소스 간에 연결되는 방식",
    "nodeHint": "노드를 선택하여 증거를 확인하세요.",
    "evidenceTitle": "증거",
    "conceptTag": "개념",
    "note": "하나의 값, 세 개의 소스",
    "nodes": {
      "source": {
        "kind": "Chinook 값",
        "sub": "Invoice.BillingCountry"
      },
      "meaning": {
        "kind": "의미",
        "sub": "이 값이 무엇인지"
      },
      "alias": {
        "kind": "별칭 행",
        "sub": "country_aliases"
      },
      "iso": {
        "kind": "ISO 3166 코드",
        "sub": "countries"
      },
      "worldbank": {
        "kind": "세계은행",
        "sub": "population_wb"
      }
    },
    "edges": {
      "means": "의미",
      "resolvesVia": "경유",
      "hasCodes": "코드",
      "joinsOn": "조인 기준"
    },
    "evidence": {
      "storedAsText": "Chinook에 텍스트로 저장됨: 값은 코드가 아닌 이름 \"{name}\"입니다.",
      "distinct": "Chinook의 고유 청구 국가: {total}. 각각 별칭 행이 있습니다.",
      "conceptMeaning": "MeaningGraph에서 이 필드는 Geo.Country로 선언됩니다. 아직 그러한 레코드가 없습니다: 이 노드는 개념입니다.",
      "aliasExact": "별칭 \"{name}\"은 ISO 국가 이름과 동일하며 키 {key}에 매핑됩니다. 이와 같은 별칭: {total} 중 {exact}.",
      "aliasManual": "별칭 \"{name}\"은 이름이 다르기 때문에 \"{iso}\"(키 {key})에 수동으로 매칭되었습니다. 이것이 필요한 별칭: {total} 중 {manual}.",
      "isoStandard": "키 {key}가 있는 ISO 3166 레코드의 코드 {iso2} 및 {iso3}.",
      "seriesDeclared": "세계은행 시리즈 SP.POP.TOTL, 총 인구, {year}.",
      "joinedOnKey": "국가 키 {key}로 조인되어 인구 {pop}백만을 제공합니다."
    },
    "populationLine": "인구 {pop}백만",
    "status": "값, 별칭 테이블 및 인구 수치는 실제 실행에서 가져왔습니다. Geo.Country 의미 노드는 개념입니다: MeaningGraph 통합은 계획 중입니다."
  },
  "learn": {
    "id": "learn",
    "title": "작업하는 동안 학습합니다,",
    "accent": "믿기 전에 확인합니다.",
    "lede": "쿼리, 조인 및 탐색 방식은 증거를 남깁니다. 아이디어: DataTug는 반복된 증거를 확인 가능한 지식으로 전환한 다음, 모델에 다시 묻지 않고 재사용합니다.",
    "frameTitle": "DataTug가 발견한 관계",
    "badge": "개념",
    "evidence": [
      "관련된 모든 저장된 쿼리에서 국가로 사용됨",
      "값을 참조 목록과 대조 확인. 일치: {n} / {n}",
      "아직 누구도 확인하지 않음"
    ],
    "confirm": "팀을 위해 확인",
    "reset": "실행 취소",
    "confirmedLine": "귀하에 의해 확인되었습니다. 다음 조사에서는 모델에 묻는 대신 이것을 조회합니다.",
    "cycleTitle": "한 번 추론하세요. 검증하세요. 기억하세요. 재사용하세요.",
    "cycle": [
      {
        "name": "추론",
        "text": "패턴이나 모델이 어떤 것의 의미를 제안합니다."
      },
      {
        "name": "검증",
        "text": "DataTug는 제안을 실제 데이터와 대조 확인합니다."
      },
      {
        "name": "기억",
        "text": "유효한 내용은 증거와 함께 프로젝트에 저장됩니다."
      },
      {
        "name": "재사용",
        "text": "다음 조사는 알려진 것에서 시작합니다."
      }
    ],
    "compoundTitle": "모든 조사가 다음 조사를 더 똑똑하게 만듭니다.",
    "compoundLede": "같은 질문이 반복될 때의 설계 목표:",
    "compound": [
      {
        "when": "처음",
        "text": "모델이 계획을 돕습니다. 사람이 매핑을 확인합니다.",
        "cost": "모델 호출: 여러 번"
      },
      {
        "when": "두 번째",
        "text": "매핑을 조회합니다. 해당 단계에 모델이 필요 없습니다.",
        "cost": "모델 호출: 더 적음"
      },
      {
        "when": "알려진 경로",
        "text": "모든 단계가 알려져 있습니다. 실제 데모 실행이 이미 이 단계입니다.",
        "cost": "모델 호출: 없음"
      }
    ],
    "status": "작업에서 학습하는 것은 테스트 중인 아이디어입니다. 루프는 설계 목표이지 출시된 동작이 아닙니다."
  },
  "decide": {
    "id": "decide",
    "title": "모든 단계에",
    "accent": "큰 모델이 필요한 것은 아닙니다.",
    "lede": "DataTug는 가장 가볍고 신뢰할 수 있는 메커니즘을 먼저 사용하고, 어떤 메커니즘을 사용했는지 알려주도록 설계되었습니다. 즉, 이미 알려진 지식, 그다음 소규모 의사결정 모델, 그다음 대규모 모델, 마지막으로 사용자입니다.",
    "rungs": [
      {
        "name": "결정론적 지식",
        "when": "알고 있을 때",
        "text": "스키마, 확인된 의미, 참조 데이터, 저장된 쿼리. 무료이고 즉각적이며 반복 가능합니다."
      },
      {
        "name": "경량 의사결정 모델",
        "when": "할 수 있을 때",
        "text": "TypeSafe AI의 의사결정 모델인 Jev가 후보 테이블, 필드, 조인 경로의 순위를 매깁니다. 그런 다음 스키마가 선택 항목을 검증합니다."
      },
      {
        "name": "생성형 AI",
        "when": "필요할 때",
        "text": "새로운 질문, 아무도 본 적 없는 계획, 자연어 설명."
      },
      {
        "name": "사람",
        "when": "확인이 중요할 때",
        "text": "사용자가 앞으로 신뢰할 내용을 확인합니다."
      }
    ],
    "exampleTitle": "이 질문과 관련된 테이블은 무엇인가요?",
    "exampleBadge": "개념",
    "exampleNote": "TypeSafe AI의 의사결정 모델인 Jev가 순위를 매겼습니다. 선택된 테이블은 스키마에 대해 검증됩니다.",
    "exampleChosen": "선택됨"
  },
  "provenance": {
    "id": "provenance",
    "title": "인간과 AI가",
    "accent": "함께 이해를 구축합니다.",
    "lede": "모든 지식이 동일한 신뢰를 받을 자격이 있는 것은 아닙니다. DataTug는 모든 주장에서 차이를 눈에 띄게 유지하도록 설계되어, 선언된 것과 추측된 것을 구분할 수 있습니다.",
    "legendLabel": "출처 클래스",
    "exampleBadge": "예시",
    "exampleLines": [
      "반복된 쿼리에서 확인됨",
      "데이터와 대조하여 검증된 값",
      "팀에 의해 확인됨"
    ],
    "exampleCaption": "재사용에는 모델 호출이 필요하지 않습니다."
  },
  "investigate": {
    "id": "investigate",
    "title": "조사하세요,",
    "accent": "SQL만 생성하지 마세요.",
    "lede": "쿼리는 조사의 한 움직임일 뿐입니다. DataTug는 질문, 당신이 걸어온 경로, 증거, 그리고 그 과정에서 배운 것을 포함한 전체를 중심으로 설계되었습니다.",
    "lanesLabel": "데이터와 함께 일하는 세 가지 방법",
    "lanes": [
      {
        "name": "데이터베이스 클라이언트",
        "flow": [
          "당신",
          "SQL",
          "데이터베이스"
        ]
      },
      {
        "name": "AI 데이터베이스 클라이언트",
        "flow": [
          "당신 또는 에이전트",
          "생성된 SQL",
          "데이터베이스"
        ]
      },
      {
        "name": "DataTug",
        "flow": [
          "당신 + AI",
          "조사",
          "의미",
          "연결된 데이터",
          "증거",
          "재사용 가능한 지식"
        ]
      }
    ],
    "waysTitle": "진입 방법",
    "ways": [
      "자연어",
      "SQL",
      "TugQL",
      "탐색",
      "그리드",
      "차트",
      "CLI",
      "TUI",
      "에이전트"
    ],
    "waysText": "이들은 서로를 보완합니다. SQL을 작성하든 하지 않든, 다음 단계에 가장 빠른 방법을 사용하세요.",
    "differsTitle": "무엇이 다른가",
    "differs": {
      "meaning": {
        "title": "에이전트가 의미를 봅니다",
        "text": "테이블과 컬럼 이름뿐 아니라 그것이 무엇을 나타내는지도 파악합니다."
      },
      "sources": {
        "title": "여러 소스에 걸쳐 작동합니다",
        "text": "하나의 쿼리에서 데이터베이스와 외부 데이터셋을 조인하세요."
      },
      "memory": {
        "title": "세션 간에 기억합니다",
        "text": "확인한 내용은 증거와 함께 다음에 그곳에 있습니다."
      },
      "session": {
        "title": "하나의 세션, 세 가지 인터페이스",
        "text": "웹, 터미널 UI, CLI가 동일한 세션에서 작동합니다."
      }
    }
  },
  "data": {
    "id": "data",
    "title": "AI가 추측하게 하지 마세요",
    "accent": "조회할 수 있는 것은 조회하세요.",
    "lede": "Chinook은 \"USA\"라고 말하고, 인구 데이터는 \"us\"라고 말하며, ISO는 같은 국가를 USA와 \"United States\"라고 부릅니다. 이는 매 질문마다 모델이 다시 알아내야 할 것이 아니라 조회해야 할 사실입니다. 따라서 테이블로 유지하세요: 한 번 저장되고, 버전이 지정되며, 코드처럼 검토됩니다.",
    "mapTitle": "참조 데이터: country_aliases",
    "mapBadge": "실제 데모 데이터",
    "mapColumns": [
      "별칭",
      "국가",
      "매칭 방법"
    ],
    "matchExact": "ISO 이름과 일치",
    "matchManual": "수동으로 매칭됨",
    "mapCaption": "사람이 필요했던 세 가지 이름과 그렇지 않은 하나. 매핑은 일급 데이터이며, 모델이 매 질문마다 다시 추론하는 것이 아닙니다.",
    "fileTitle": "동일한 행, Git의 파일로서",
    "fileBadge": "실제 파일",
    "note": "풀 리퀘스트에서 검토 가능",
    "kindsTitle": "네 가지 종류의 지속적인 조사 데이터",
    "kinds": [
      {
        "name": "참조 데이터",
        "text": "국가, 통화, 내부 ID 및 표준, 상태 매핑, 조회."
      },
      {
        "name": "스냅샷",
        "text": "인시던트, 테스트 실패, 마이그레이션 리허설 및 회귀 픽스처를 위한 특정 시점 복사본."
      },
      {
        "name": "캐시된 데이터",
        "text": "외부 또는 비용이 많이 드는 데이터를 한 번만 가져오도록 유지합니다."
      },
      {
        "name": "세션 데이터",
        "text": "선택된 레코드, 의심스러운 트랜잭션, 중간 조인 및 임시 매핑."
      }
    ],
    "homesTitle": "어디에 저장되는가",
    "homes": {
      "ingitdb": {
        "text": "inGitDB는 현재 사용 가능합니다: Git의 사람이 읽을 수 있는 파일로, 브랜치 가능하고, 풀 리퀘스트에서 검토 가능하며, CI에서 재현 가능합니다. DataTug 내부에서 이런 방식으로 프로젝트 데이터를 관리하는 것은 계획 중입니다."
      },
      "ovdb": {
        "text": "OVDB와 그 공개 Directory는 현재 사용 가능하며, 매우 다양한 데이터베이스 소스를 발견하고 설명하는 공통 방법을 제공합니다. Directory를 통한 DataTug 내부의 자동 소스 검색은 계획 중입니다."
      }
    }
  },
  "interfaces": {
    "id": "interfaces",
    "title": "하나의 지능,",
    "accent": "다양한 인터페이스.",
    "lede": "세션은 인터페이스가 아니라 DataTug에 속합니다. 터미널에서 시작하고, 브라우저에서 그리드를 열고, 동일한 컨텍스트로 돌아오세요. 또는 그 반대로도 가능합니다.",
    "termTitle": "터미널",
    "webTitle": "DataTug.app",
    "illustrative": "예시",
    "term": {
      "session": "세션",
      "synced": "동기화됨",
      "done": "Chinook을 World Bank 인구 데이터와 조인했습니다.",
      "open": "o  브라우저에서 그리드 열기"
    },
    "web": {
      "session": "세션",
      "resumed": "터미널에서 계속됨",
      "back": "언제든지 터미널로 돌아가세요; 동일한 세션입니다."
    },
    "note": "동일한 세션, 두 장소",
    "channelsTitle": "스크립트 및 임베디드 뷰",
    "channels": {
      "cli": {
        "name": "CLI",
        "text": "파이프라인과 스크립트를 위한 원샷 명령, 관리형 AI 내장."
      },
      "embeds": {
        "name": "임베드",
        "text": "어떤 페이지에도 라이브 그리드나 차트를 넣으세요."
      }
    },
    "modelsTitle": "당신의 모델, 또는 우리의 모델.",
    "modelsText": "DataTug AI는 하나의 제공자에 묶여 있지 않습니다.",
    "models": {
      "byok": {
        "name": "자체 키 가져오기",
        "text": "브라우저나 CLI에서 이미 신뢰하는 제공자와 함께 자신의 API 키를 사용하세요."
      },
      "managed": {
        "name": "관리형 AI",
        "text": "설정할 키가 없는 DataTug 관리형 AI: CLI와 웹 앱에서. 프롬프트, 스키마 및 쿼리 텍스트는 클라우드로 전송됩니다. 행 값은 전송되지 않습니다."
      }
    }
  },
  "bubbles": {
    "id": "bubbles",
    "title": "답변이 텍스트 이상을 필요로 할 때,",
    "accent": "버블을 띄우세요.",
    "lede": "버블은 그리드, 차트, 인스펙터처럼 대화 안에 나타나는 작은 인터랙티브 표면으로, 다른 버블과 결합해 더 풍부한 도구를 구성합니다. UIBubbles는 이를 위한 공개 표준입니다.",
    "frameTitle": "버블과 대화하기",
    "badge": "개념",
    "user1": "상위 국가를 그리드로 보여줘.",
    "user2": "그걸 차트로 만들어줘.",
    "user3": "{name}이(가) 왜 {iso3}에 매핑되나요?",
    "ai1": "백만 명당 매출 순으로 정렬된 국가 목록입니다.",
    "ai2": "차트로 만들었고, 그리드와 연결했습니다.",
    "ai3": "해당 매핑에 대한 근거입니다.",
    "pop": "버블 띄우기",
    "bubbleNames": {
      "grid": "그리드",
      "chart": "차트",
      "inspector": "인스펙터"
    },
    "gridHead": [
      "국가",
      "백만 명당"
    ],
    "inspectorLines": [
      "프로젝트 참조 데이터를 통해 \"{name}\"에서 매핑됨",
      "확인된 이름: {n}개. 해결됨: {n}개."
    ],
    "note": "이것은 경험을 직접 구현한 개념입니다. 버블 런타임은 계획 중입니다.",
    "link": "UIBubbles 소개"
  },
  "lifecycle": {
    "id": "lifecycle",
    "title": "지식은 개발의 모든 단계에서",
    "accent": "초기화되어서는 안 됩니다.",
    "lede": "한 단계에서 데이터에 대해 배운 내용은 다음 단계에서도 사용할 수 있어야 합니다. DataTug와 MeaningGraph의 목표는 첫 구상부터 일상 지원까지 이를 이어가는 것입니다.",
    "stagesLabel": "소프트웨어 개발 단계",
    "stages": [
      {
        "name": "구상",
        "text": "이미 존재하는 데이터와 도메인 지식을 탐색합니다."
      },
      {
        "name": "설계",
        "text": "엔티티, 의미, 식별자, 관계 및 매핑을 정의합니다."
      },
      {
        "name": "개발",
        "text": "개발자와 에이전트가 알려진 내용을 사용하고, 발견한 내용을 다시 피드백합니다."
      },
      {
        "name": "테스트",
        "text": "실패를 조사하고, 환경을 비교하며, 발견한 엣지 케이스를 유지합니다."
      },
      {
        "name": "운영",
        "text": "지원 담당자와 에이전트가 지금까지 배운 모든 것을 활용해 실제 동작을 조사합니다."
      }
    ],
    "incidentTitle": "인시던트는 상태이지, 여섯 번째 단계가 아닙니다.",
    "incidentText": "인시던트는 개발 중에, 테스트 중에, 스테이징 또는 프로덕션에서 발생할 수 있습니다. 이른 인시던트는 선물입니다. 고객이 발견하기 전에, 수정 비용이 저렴할 때 문제를 보여주기 때문입니다.",
    "incidentMark": "인시던트 발생 가능",
    "incidentFlow": "각각은 집중 조사를 시작하고, 그로부터 배운 내용은 앞으로의 작업에 다시 흘러 들어갑니다.",
    "saying": "최고의 프로덕션 인시던트는 이미 테스트에서 잡힌 인시던트입니다."
  },
  "incidentius": {
    "id": "incidentius",
    "title": "압박은 진실을 드러냅니다.",
    "accent": "간직하세요.",
    "quote": "인시던트는 시스템과 데이터에 관한 중요한 진실이 드러나는 고압박의 순간입니다. 인시던트가 끝날 때 그 진실을 잃지 말고 보존하세요.",
    "roles": [
      {
        "name": "DataTug",
        "text": "인시던트가 진행되는 동안 조사를 돕습니다."
      },
      {
        "name": "MeaningGraph",
        "text": "확립된 것, 즉 의미, 관계, 진단 지식을 보존합니다."
      },
      {
        "name": "Incidentius",
        "text": "인시던트 자체, 즉 이벤트, 컨텍스트, 대응을 담아냅니다."
      }
    ],
    "reuse": "핵심 아이디어: 발견한 내용은 그것을 가르쳐 준 인시던트로의 연결을 유지하며, 향후 인시던트와 개발, 회귀 테스트, 예방 과정에서 다시 활용됩니다.",
    "cta": "Incidentius.com 방문하기"
  },
  "safety": {
    "id": "safety",
    "title": "통제가",
    "accent": "먼저입니다.",
    "lede": "AI를 프로덕션 데이터에 연결하는 일은 설계 단계부터 안전해야 합니다. 다음은 현재 실제로 지켜지는 것과 아직 남은 과제를 항목별로 정리한 것입니다.",
    "listLabel": "안전 기능과 그 현황",
    "items": {
      "local-execution": "DataTug를 데이터가 있는你自己的 머신에서 실행하세요: 쿼리는 로컬에서 실행됩니다. 관리형 AI를 사용하면 프롬프트, 스키마, 쿼리 텍스트가 클라우드로 전송됩니다. 행 값은 전송되지 않습니다.",
      "access-policies": "정책이 적용된 저장 쿼리를 통해 역할이 읽을 수 있는 범위를 제한하세요. 현재 SQLite 및 inGitDB 소스에서 지원됩니다. 정책을 설정하지 않으면 접근이 제한 없이 허용되며, 터미널 데이터베이스 뷰어는 아직 정책을 적용하지 않습니다.",
      "readonly-connections": "소스에 읽기 전용으로 연결하여 조사 과정에서 소스가 변경되지 않도록 하세요.",
      "approval-gates": "전체 계획을 한 번에 신뢰하는 대신, 조사 단계가 실행되기 전에 승인하세요.",
      "meaning-masking": "필드 이름이 아니라 필드의 의미를 기준으로 서버에서 민감한 값을 마스킹하세요.",
      "model-data-controls": "외부 모델에 전달되는 데이터를 필드 수준까지 결정하세요.",
      "audit-trail": "출처 추적과 동일한 기록으로서의 감사 추적: 누가 또는 무엇이 어떤 증거로부터 이 작업을 수행했는지."
    }
  },
  "ecosystem": {
    "id": "ecosystem",
    "title": "조각들이 어떻게",
    "accent": "맞춰지는지.",
    "lede": "위에서 하나씩 만나보셨습니다. 각각 하나의 역할을 하며, 시작하는 데 꼭 필요한 것은 없습니다.",
    "youAreHere": "워크스페이스",
    "visit": "{name} 방문"
  },
  "fit": {
    "id": "fit",
    "title": "오늘 누구에게 맞는지,",
    "accent": "누가 기다려야 하는지.",
    "lede": "DataTug는 초기 단계입니다. 이미 잘 맞는 사용자와 기다려야 할 사용자를 정리했습니다.",
    "bestTitle": "오늘 가장 잘 맞는 경우",
    "best": [
      "여러 곳에 있는 데이터를 조사합니다.",
      "터미널과 브라우저를 오가며 동일한 세션을 원합니다.",
      "자신의 모델 키를 가져오거나 CLI 또는 브라우저에서 관리형 AI를 사용하고 싶습니다.",
      "직접 검사하고 스크립트로 작성하고 실행할 수 있는 도구를 좋아합니다.",
      "의미와 출처를 기다리기보다 우리와 함께 만들어가고 싶습니다."
    ],
    "notDemo": {
      "live": "오늘 앱에서 조사를 저장하고 공유해야 합니다. 조사 저장 및 데모 프로젝트 복제는 계획되어 있습니다.",
      "preview": "오늘 앱에서 단계별 증거 추적이 필요합니다. 개발 중이며, 이 페이지는 프로토타입을 보여줍니다."
    },
    "notTitle": "아직 가장 잘 맞지 않는 경우",
    "not": [
      "필드의 의미를 이미 아는 AI가 필요합니다. MeaningGraph 통합은 계획되어 있습니다.",
      "여러 팀을 위한 대시보드 빌더가 필요합니다. DataTug는 조사 도구이지 BI 제품군이 아닙니다.",
      "모든 에이전트에 원클릭 설정을 원합니다. 로컬 MCP 서버는 실행 중인 DataTug 데몬과 stdio 클라이언트 구성이 필요합니다.",
      "프로덕션 데이터에 서버 측 마스킹과 승인 게이트가 필요합니다. 둘 다 계획되어 있습니다."
    ]
  },
  "status": {
    "id": "status",
    "title": "오늘 작동하는 것,",
    "accent": "아직 남은 것.",
    "lede": "이 목록은 DataTug 기능 상태를 추적합니다. 생태계 프로젝트의 가용성은 별도로 설명됩니다.",
    "legendTitle": "레이블 의미",
    "legend": {
      "available": "출시됨. 오늘 사용할 수 있습니다.",
      "preview": "처음부터 끝까지 작동하지만 아직 모든 곳에서 사용할 수는 없습니다.",
      "in-development": "현재 구축 중. 아직 계획하지 마세요.",
      "planned": "설계 및 일정이 잡혔으나 시작되지 않음.",
      "exploring": "테스트 중인 아이디어. 변경되거나 삭제될 수 있습니다."
    }
  },
  "install": {
    "copy": "설치 안내 복사",
    "copiedButton": "복사됨",
    "copied": "복사했습니다. AI 에이전트에 붙여넣으세요.",
    "failed": "브라우저가 복사를 허용하지 않았습니다. 아래 문장이 선택되어 있으니 Ctrl+C 또는 Cmd+C로 복사하세요.",
    "fallback": "다음 문장을 AI 에이전트에 붙여넣으세요:",
    "copiesHint": "AI 에이전트용 안내를 복사합니다.",
    "prompt": {
      "skills": "{url}을 읽고 안내에 따라 DataTug를 설정해 줘. 무언가를 설치하거나 설정을 변경하기 전에 먼저 나에게 물어봐.",
      "perimeter": "{url}을 읽고 안내에 따라 DataTug Perimeter를 설정해 줘. 무언가를 설치하거나 설정을 변경하기 전에 먼저 나에게 물어봐."
    },
    "read": "에이전트가 받는 가이드 읽기",
    "works": "Claude Code에서 테스트했으며, 웹 페이지를 읽을 수 있는 모든 에이전트에서 사용할 수 있습니다. 가이드는 에이전트에게 모든 변경 전에 먼저 묻고 데이터베이스 비밀번호는 절대 요구하지 말라고 지시합니다."
  },
  "problems": {
    "id": "ai-problems",
    "title": "AI 에이전트를 쓰는 모든 팀이",
    "accent": "마주치는 세 가지 문제.",
    "lede": "DataTug는 같은 플랫폼의 서로 다른 부분으로 각각에 답합니다. 함께일 때 더 강력합니다.",
    "label": "AI 에이전트와 데이터에 관한 세 가지 문제",
    "items": {
      "access": {
        "kicker": "통제되지 않는 접근",
        "title": "데이터베이스 비밀번호를 가진 에이전트는 무엇이든 할 수 있습니다.",
        "text": "Perimeter는 에이전트와 데이터 사이에 경계를 두기 위해 만들어지고 있습니다. 작업에 필요한 범위로 제한된 접근, 마스킹된 민감한 필드, 여러분이 승인한 뒤에만 이루어지는 변경이 그 내용입니다.",
        "link": "Perimeter의 작동 방식",
        "artAlt": "그려진 항구 방파제: 예인선이 열려 있는 하나의 문을 통과하고, 다른 수로는 부표로 막혀 있다."
      },
      "meaning": {
        "kicker": "이해 부족",
        "title": "에이전트는 데이터가 무엇을 의미하는지 모릅니다.",
        "text": "MeaningGraph는 테이블과 컬럼이 무엇을 의미하고 어떻게 연결되는지 기록하기 위해 만들어지고 있습니다. DataTug 스킬은 이미 데이터를 읽는 명령을 에이전트에게 가르쳐 줍니다.",
        "link": "의미의 작동 방식",
        "artAlt": "항해사가 섬들이 가는 파란 실로 이어진 해도를 살펴본다."
      },
      "investigate": {
        "kicker": "사라지는 조사",
        "title": "에이전트는 여러 시스템에 걸친 문제를 추적하기 어려워합니다.",
        "text": "Detective는 사건을 보관하기 위해 만들어지고 있습니다. 추적한 레코드, 실행한 쿼리, 발견한 내용을 담아 여러분과 에이전트가 같은 근거로 작업하게 합니다. 스킬은 에이전트에게 명령을 제공합니다.",
        "link": "조사의 작동 방식",
        "artAlt": "해 질 녘 예인선의 탐조등이 부두에 늘어선 수많은 컨테이너 더미 가운데 하나를 비춘다."
      }
    },
    "meetTitle": "세 가지가 만나는 곳",
    "meet": [
      "Perimeter가 모든 스킬과 모든 조사 단계가 무엇을 읽을 수 있는지 결정합니다.",
      "MeaningGraph가 서로 다른 시스템의 레코드가 어떻게 관련되는지 Detective에게 알려 줍니다.",
      "스킬은 에이전트가 이 세 가지 모두에 닿는 방법입니다."
    ]
  },
  "perimeterPage": {
    "meta": {
      "title": "DataTug Perimeter: AI 에이전트를 위한 통제된 데이터 접근 | DataTug.ai",
      "description": "DataTug Perimeter는 AI 에이전트에게 범위가 제한된 데이터 접근을 주고, 민감한 필드가 에이전트에 닿기 전에 마스킹하며, 여러분이 승인한 뒤에만 변경을 실행하기 위해 만들어지고 있습니다. 오늘 작동하는 것과 시작하는 방법을 소개합니다."
    },
    "eyebrow": "DataTug Perimeter",
    "title": "AI 에이전트를 위한",
    "accent": "경계를 설정하세요.",
    "lede": "열쇠를 넘기지 않고 에이전트가 데이터베이스로 작업하게 하세요. Perimeter는 에이전트가 무엇을 읽을 수 있는지 결정하고, 보면 안 되는 것은 숨기며, 무언가 바뀌기 전에 여러분에게 묻기 위해 만들어지고 있습니다.",
    "cta": "에이전트에 Perimeter 설정하기",
    "skillsLink": "스킬만 필요하신가요? 스킬 페이지 보기",
    "pillars": {
      "id": "perimeter-pillars",
      "title": "에이전트와 데이터 사이의",
      "accent": "세 가지 통제.",
      "lede": "각각 오늘 작동하는 것과 앞으로 남은 것을 알려 줍니다.",
      "items": {
        "access": {
          "title": "접근 통제",
          "text": "에이전트가 읽을 수 있는 데이터베이스, 테이블, 행, 필드를 정하세요. 오늘은 기본적으로 읽기 전용이며, 로컬 파일의 접근 정책을 `datatug query run`이 행을 읽기 전에 적용합니다. 정책은 규칙이 허용하지 않는 모든 것을 거부할 수 있습니다.",
          "artAlt": "그려진 항구 방파제: 예인선이 열려 있는 하나의 문을 통과하고, 다른 수로는 부표로 막혀 있다."
        },
        "mask": {
          "title": "민감한 필드 마스킹",
          "text": "이메일, 전화번호, 토큰 같은 민감한 값은 에이전트에 닿기 전에 마스킹될 예정이므로, 에이전트의 컨텍스트에도 모델 제공업체에도 들어가지 않습니다. 현재는 로컬 정책에서 필드 허용 목록으로 필드를 제외할 수 있습니다.",
          "artAlt": "컨테이너선 DATA가 항구의 문을 지나 예인되고, 일부 컨테이너는 방수포로 덮여 있다."
        },
        "approve": {
          "title": "변경 승인",
          "text": "에이전트는 이유와 시간 제한을 붙여 특정 변경 하나를 요청하게 됩니다. 여러분이 승인하면 그 작업만 실행됩니다. 오늘은 에이전트가 DataTug를 통해 쓰기를 할 수 없습니다.",
          "artAlt": "예인선이 부표 라인을 넘어가는 동안 항구 신호탑이 초록불 하나만 켜고 있다."
        }
      }
    },
    "story": {
      "id": "perimeter-story",
      "label": "예시 시나리오",
      "title": "고객이 로그인하지 못합니다.",
      "accent": "에이전트가 경계 안에서 해결하는 방식.",
      "lede": "Perimeter가 나아가는 방향의 예시일 뿐, 실제 실행을 기록한 것이 아닙니다. 마스킹, 범위가 제한된 승인, 감사 기록은 계획 단계입니다.",
      "stepsLabel": "단계별 시나리오",
      "artAlt": "밤에 예인선이 불이 켜진 창문 하나가 있는 작은 부두 사무실 옆에 정박해 있고, 난간 위에는 펼쳐진 항해 일지가 놓여 있다.",
      "steps": {
        "ask": {
          "title": "에이전트에게 요청합니다",
          "text": "고객 4182가 로그인할 수 없다고 합니다. 이유를 알아봐 줘."
        },
        "read": {
          "title": "허용된 범위 안에서 읽습니다",
          "text": "계정 테이블을 읽을 수 있고, 그 고객의 행만 읽을 수 있습니다."
        },
        "mask": {
          "title": "민감한 값은 마스킹되어 도착합니다",
          "text": "다섯 번 로그인에 실패해 계정이 잠겼다는 것을 확인합니다. 이메일과 전화번호는 마스킹된 채로 도착합니다."
        },
        "request": {
          "title": "변경 하나를 요청합니다",
          "text": "계정 4182 잠금 해제: 한 행, 한 필드, 15분 동안, 이유 포함."
        },
        "approve": {
          "title": "여러분이 승인합니다",
          "text": "무엇이 왜 바뀌는지 정확히 확인하고 승인합니다."
        },
        "run": {
          "title": "그 작업만 실행됩니다",
          "text": "잠금 해제가 실행됩니다. 에이전트가 시도하는 그 밖의 모든 것은 거부됩니다."
        },
        "audit": {
          "title": "기록에 남습니다",
          "text": "누가 요청했고, 누가 승인했으며, 무엇이 언제 실행되었는지가 하나의 감사 기록에 남습니다."
        }
      }
    },
    "trust": {
      "id": "perimeter-trust",
      "title": "Perimeter가 약속할 수 있는 것,",
      "accent": "그리고 없는 것.",
      "items": {
        "local": {
          "title": "로컬 DataTug는 오프라인 AI가 아닙니다",
          "text": "DataTug는 데이터 옆, 여러분의 컴퓨터에서 실행됩니다. 하지만 에이전트의 모델은 그렇지 않을 수 있습니다. 로컬 모델을 쓰지 않는 한, 에이전트가 읽은 내용은 모델 제공업체로 전송됩니다."
        },
        "before": {
          "title": "마스킹은 에이전트보다 먼저 이루어져야 합니다",
          "text": "값이 일단 에이전트의 컨텍스트에 들어가면 되돌릴 방법이 없습니다. 그래서 Perimeter는 나중이 아니라 에이전트로 가는 길목에서 마스킹하도록 설계되었습니다."
        },
        "bypass": {
          "title": "에이전트가 우회할 수 없을 때만 유효합니다",
          "text": "에이전트가 데이터베이스 비밀번호, 환경에 있는 연결 문자열, 또는 데이터에 닿는 다른 경로도 가지고 있다면 Perimeter는 막을 수 없습니다. 에이전트에게는 자격 증명이 아니라 DataTug를 주세요."
        },
        "today": {
          "title": "오늘 작동하는 것",
          "text": "기본 읽기 전용 접근, 정확한 테이블 단위의 읽기 허용 목록, 그리고 CLI가 직접 적용하는 로컬 접근 정책. 이 정책은 정직한 에이전트를 범위 안에 머물게 하지만, 다른 명령을 실행할 수 있는 에이전트에 대한 경계는 아닙니다."
        }
      },
      "docs": "문서의 접근 정책",
      "mcpDocs": "로컬 MCP 설정과 개인정보 보호"
    },
    "closing": {
      "title": "데이터베이스 하나로 시작하세요.",
      "accent": "열쇠는 그대로 두고.",
      "text": "에이전트가 DataTug CLI와 스킬을 설정하고, 오늘 여러분의 컴퓨터에서 Perimeter가 할 수 있는 일을 설명하며, 모든 변경 전에 먼저 묻습니다.",
      "pricing": "요금제 및 가격 보기"
    }
  },
  "start": {
    "id": "start",
    "title": "먼저 확인하세요.",
    "accent": "확신이 들면 설치하세요.",
    "live": {
      "lede": "데모는 계정과 설치가 필요 없습니다. 질문을 하고, 답변을 그리드와 차트로 확인하고, 그 뒤의 단계를 여세요.",
      "ask": {
        "name": "질문하기",
        "text": "가입 없이 라이브 데모에서 질문을 실행하세요."
      }
    },
    "preview": {
      "lede": "라이브 데모는 개발 중입니다. 오늘은 이 페이지에서 프로토타입을 살펴보거나 CLI를 설치하여 실제 쿼리를 직접 실행할 수 있습니다.",
      "ask": {
        "name": "질문하기",
        "text": "곧: 가입 없이 라이브 데모에서 질문을 실행하세요. 오늘: 이 페이지의 프로토타입."
      }
    },
    "install": "CLI 설치",
    "docs": "문서 읽기",
    "journeyTitle": "다음에 일어나는 일",
    "journey": {
      "inspect": {
        "name": "검사",
        "text": "조사의 모든 단계를 열고 결과를 그리드와 차트로 확인하세요."
      },
      "keep": {
        "name": "보관",
        "text": "조사 저장, 데모 프로젝트 복제 및 자체 데이터 연결은 계획되어 있습니다."
      }
    },
    "free": "CLI는 무료 요금제 한도 내에서 개인 및 비즈니스 용도로 무료입니다.",
    "freeLink": "가격 보기",
    "skills": "AI 스킬은 오픈 소스(MIT)입니다.",
    "skillsLink": "GitHub의 스킬"
  }
};
