# draft-welegato-muse

찰떡이 버전. 컨셉 1(무대/Programmheft, 검은 바탕·금색 세리프·번호 카드)로 다시 만든
웹 마켓플레이스다. 랜딩페이지(welegato.com)와 Flutter 웹앱(app.welegato.com)을
하나로 합치는 방향이며, 실제 welegato 서버 함수에 연결돼 있다.

이 폴더만 지우면 끝난다. 다른 파일은 건드리지 않았다. 모든 페이지에 noindex가 들어 있다.

## 실제 서버 연결 (app.js)

기존 welegato 저장소(vicino-labs/welegato)를 읽고 파악만 했고, 저장소와 서버에는
아무것도 쓰지 않았다. 스키마 변경, 데이터 수정, 함수 배포도 하지 않았다.
클라이언트용 publishable/anon 키만 썼고(RLS가 접근을 통제한다), 비밀키는 넣지 않았다.

Flutter 앱이 쓰는 것과 같은 엔드포인트를 호출한다.

- 검색/프로필: 비로그인 `rpc public_pros`, `rpc public_pro(p_id)`,
  `rpc members_only_pro_count` / 로그인 시 `expert_profiles` 테이블
  (`listed_in_search=true`)
- 로그인: Supabase Auth 이메일·비밀번호(기존 welegato ID), 세션은 브라우저에만 저장
- 상담: `rpc request_consultation(recipient, message, as_pro)`,
  `respond_consultation`, `cancel_consultation`, `consultations` 테이블 목록
- 채팅: `conversations`/`messages` 테이블, 메시지 전송(insert),
  `rpc mark_conversation_read`, 상대 이름 `get_conversation_counterpart_names`,
  번역 Edge Function `translate-message`
- 포인트: `rpc get_my_point_balance`, `point_transactions`, `point_packages`

학생 상담은 무료, 선생님은 수락 시 20포인트, 거절·48시간 무응답이면 반환되는
기존 규칙은 서버 함수가 그대로 처리한다.

## 페이지

- `index.html` 독일어 홈. 검색(악기·도시·수준), 실제 선생님 카드, 채팅 자동번역,
  이용 순서, 학생 무료 / 선생님 20포인트, 도시·악기 링크, 채용·오디션·콩쿠르, FAQ,
  로그인하면 내 페이지(포인트·상담·채팅)
- `ko/index.html` 한국어 홈
- `klavier/dortmund/index.html`, `gesang/berlin/index.html`
  도시·악기별 랜딩. Google에 색인되는 개별 페이지의 본보기
- `lehrer/beispiel-profil/index.html?id=<프로필 id>` 공개 프로필 + 상담 신청
- `style.css` 공통 스타일, `app.js` 서버 연결

## 미확인

- 작업 환경에서 Supabase로 직접 호출했을 때 응답이 시간 초과돼, 실서버 응답은
  이 환경에서 확인하지 못했다(미확인). 브라우저에서 열면 같은 엔드포인트를 호출한다.
  불러오지 못하면 예시 프로필로 대체하고 그 사실을 화면에 표시한다.
- 채팅 실시간 수신은 앱의 Realtime 구독 대신 6초 간격 새로고침으로 붙였다.
  실제 서비스로 갈 때 Realtime 채널로 바꾸면 된다.
- 프로필 사진 경로는 공개 스토리지 URL로 조립한다. 버킷이 비공개면 사진이
  안 보일 수 있다(미확인). 그 경우 이니셜 아바타로 보인다.
- 포인트 구매(결제)는 붙이지 않았다. 잔액·내역 조회까지만 연결했다.
- 프로필별 정적 주소(`/lehrer/<이름>-<도시>/`)와 sitemap/hreflang은
  실제 도메인으로 옮길 때 서버 데이터로 생성한다.
