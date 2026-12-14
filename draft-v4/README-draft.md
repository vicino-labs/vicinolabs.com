# draft-v4 — 네 번째 홈페이지 시안

기존 파일과 draft-apple / draft-new / draft-v3는 건드리지 않았습니다. 이 폴더만 새로 추가했습니다.

## 먼저 조사한 것 (2025–2026 홈페이지 스타일)

- **글자가 주인공입니다.** 2026년 제품 홈페이지는 제목이 화면의 절반을 차지할 만큼 크고, 첫 화면 단어 수는 오히려 줄었습니다. 실측 조사에서는 현대 사이트 25곳의 제목 중앙값이 64px, 첫 화면 단어 중앙값이 93개였습니다. (https://ploy.ai/blog/modern-website-design)
- **따뜻한 미니멀리즘.** 차가운 흰색+회색 대신 부드러운 오프화이트, 모래·세이지 같은 자연색, 은은한 그림자가 늘고 있습니다. (https://www.foxnett.com/blog/minimalist-web-design-key-trends-and-inspiring-examples)
- **짧은 문구, 제품 화면이 주인공.** 긴 설명 대신 큰 제목 + 짧은 한 문장 + 실제 제품 화면으로 보여 주는 방식이 강세입니다. (https://innerwebsolutions.com/blog/web-design-trends-the-summer-of-2026)
- **참고한 사이트들** (복사하지 않고 원칙만 가져왔습니다): Linear(조용한 회색, 정확한 타이포), Raycast(짧은 제목, 유리질 내비게이션), Teenage Engineering(가는 글자, 제품이 주인공), Bang & Olufsen(전용 서체로 만드는 고급감), Aesop·Nothing(여백과 절제). (https://sampler.design/websites, https://dappasol.com/guides/luxury-website-design-examples/)
- **한글 서체.** Pretendard, Wanted Sans, SUIT 같은 고품질 무료 한글 서체가 표준이 됐고, 제목 명조+본문 고딕 조합도 흔합니다. (https://parancompany.co.kr/blog/design-trends-2026, https://we.inc/ko/blog/website-design-trends-2026)

## 그래서 고른 방향

draft-new(어두운 잉크+코랄), draft-v3(흰 바탕+주홍 에디토리얼)와 다른 **조용하고 비싼 느낌**입니다.

- 바탕: 따뜻한 아이보리 `#f4f3ef`, 글자: 먹색 `#171a1e`, 포인트: 딥 틸 `#175e63` 하나와 금빛 `#b98a4a` 소량
- 제목은 크게, 굵기는 가볍게(300) + 핵심 단어만 600. 굵게 소리치는 대신 크기와 여백으로 말합니다
- 1px 헤어라인으로 구획, 카드 그림자는 아주 은은하게, 모서리 20px
- 제품 설명은 Lee 지시대로 애플식 고정 장면(스크롤하면 설명·스크린샷만 전환) 유지. 시각 스타일은 애플을 복사하지 않았습니다
- 문구는 draft-v3의 장면 중심 한국어 유지, 어색한 표현만 다듬었습니다

## 타이포그래피 규격

- 시안은 외부 CDN 없이 시스템 스택: Pretendard → Inter → -apple-system → Apple SD Gothic Neo → Malgun Gothic → Noto Sans KR
- 제목: clamp(42–84px), weight 300/600, 자간 -0.035em, 행간 1.12
- 본문: 17px, 행간 1.65, 자간 -0.011em, 한 줄 길이 제한
- 라벨: 12px, 자간 0.22em, 대문자
- **실제 제작 권장:** Pretendard(무료, 상업 사용 가능)를 자체 호스팅하고 라틴은 Inter를 같이 쓰세요. 서체 하나가 고급감의 절반입니다. 라이선스는 배포 전에 각 서체 페이지에서 다시 확인하세요.

## 아이콘 시안 (icons/)

현재 welegato 아이콘(버건디 바탕, 금빛 W, 가운데를 가로지르는 곡선)을 확인하고, 세 방향 모두 W+가로줄을 살렸습니다.

- D · 선 하나로 꿰기: 밝은 바탕, 먹색 선, 금빛 가로선이 모든 글리프를 관통. welegato 모티프를 가족 문법으로 확장
- E · 딥 틸 타일, 금빛 선: 지금 금빛 느낌 유지, 바탕만 홈페이지 색으로. W 획을 곧게 다듬음
- F · 음표 머리 점: 글리프마다 점 하나, 바탕색은 앱마다 조금씩 다름
- 의견: D가 가장 안전하고 가족감이 분명합니다. 제작 시 벡터 원본 + 스토어 규격 내보내기 필요. 현재 아이콘은 바뀌지 않았습니다.

## 스크린샷 재촬영 목록

이 디자인으로 가면 스크린샷은 전부 다시 찍는 게 맞습니다. 시안은 기존 스크린샷을 흰 프레임에 임시로 넣고 캡션에 표시했습니다.

- Leggii: 보관함/필기/녹음/AI 노트/클라우드 5장면, ko·de·en·it
- Prova: 녹음/평가/다음 연습 3장면, ko부터 (현재 저장소에는 ko 폴더 있음)
- welegato·Chiave·Squillo·Appoggio·Pianino·Nomio: 저장소에 스크린샷이 없어 아이콘만 사용. 각 3장면씩 촬영 필요
- 촬영 규칙: 같은 기기, 같은 밝기, 상태바 정리, 실제 악보·실제 레슨 데이터 사용

## Claude 교체 순서

1. 이 폴더를 실제 경로로 복사하고 상대 경로(`../apps/`, `../../leggii/shots/`)를 실제 자산 경로로 조정
2. 가격 €– 자리에 실제 가격 입력, 결제 목업을 실제 결제 흐름으로 교체 (순서 유지: 담기 → 주문 확인 → 결제 수단 → 로그인 마지막)
3. Pretendard 자체 호스팅, noindex 제거는 배포 결정 후
4. 스크린샷 재촬영본으로 교체, 아이콘 방향 확정 후 벡터 제작

## Lee 결정 필요

- 실제 가격 (Leggii Pro/Plus, Prova Plus)
- Famiglia "Frankfurt–Seoul" 표기 유지 여부 (v4에서는 뺐습니다)
- Squillo 출시일
- 아이콘 방향 D/E/F
- 솔직한 현황 문구 유지 여부
- 독일어·영어 문구 작성 방식
