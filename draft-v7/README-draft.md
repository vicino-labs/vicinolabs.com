# draft-v7 — 시안 7

## 기준
오늘 처음 준 렛지 홈페이지 시안(한국어 기본, 히어로+스토어 배지, 핵심 기능 셋 자세히, 기능 여덟 그리드, 요금제, FAQ, famiglia, 결제 목업)의 구조와 명료함을 기준으로 새로 만들었습니다.

## 앞 시안과 다른 점
- v3(흰 바탕+주홍 에디토리얼), v4/v5(아이보리+딥 틸), v6(오페라 어둠)과 다르게, 따뜻한 중립 바탕(#f7f5f0)에 버건디(#6d1f2c)+금빛 포인트. 위레가토 원래 색에서 가져왔습니다.
- 스크롤 길이 축소: 섹션을 조이고, 고정 장면은 Leggii·Prova 핵심 셋에만 쓰는 하이브리드. 나머지는 일반 흐름.
- 문구는 v3~v5의 장면 중심 한국어 유지·다듬음. 슬로건형 광고 문구 지양.
- 글씨체: 시스템 스택(Pretendard 우선 지정). 실제 제작 시 Pretendard 자체 호스팅 권장. 제목 자간 -0.035em, 본문 행간 1.65.

## 구성
- index.html 랜딩 (welegato 먼저, 주력 Leggii·Chiave·Prova·Squillo, 보조 Appoggio·Pianino·Nomio)
- famiglia/ 한 주의 흐름
- 제품 8개: welegato, leggii(고정 장면 3+요금제+결제 목업+FAQ), chiave, prova(고정 장면 3+요금제+결제+FAQ), squillo(출시 예정), appoggio, pianino, nomio
- icons/ 아홉 개(파우자 포함, 보드에만). 위레가토는 원본 파일 그대로. 파우자·노미오는 바탕색 계열 구분. 방향 J(추천)/K/L/M/N
- 결제 순서: 담기 → 주문 확인 → 결제 수단 → 로그인 마지막. 가격 €– 자리.

## 스크린샷 재촬영 목록
- Leggii: 히어로·녹음·AI 노트·클라우드 화면, 한국어/독일어/영어 각각, 새 팔레트와 맞는 밝은 UI
- Prova: 녹음·AI 평가·돌아보기, 언어별
- welegato·Chiave·Appoggio·Pianino·Nomio·Squillo: 저장소에 스크린샷 없음, 신규 촬영 필요
- 촬영 규칙: 상태바 정리, 같은 기기 프레임, 실제 데이터처럼 보이는 샘플

## Claude 교체 순서
1. 이 폴더를 검토 후 실제 경로로 복사 (draft-v7/leggii → leggii/ 등)
2. 가격 €– 자리에 실제 가격 입력, 결제 목업을 실제 plus 페이지와 연결하되 순서(담기→확인→결제→로그인 마지막) 유지
3. noindex 제거, 언어 페이지(ko/en/de 등) 생성, Pretendard 자체 호스팅
4. 스크린샷 재촬영본 교체, 아이콘 방향 확정 시 벡터 제작

## Lee 결정 필요
실제 가격, 아이콘 방향 J/K/L, Squillo 출시일, 파우자 공개 시점, 솔직한 현황 문구 유지 여부, 독일어·영어 문구 방식, Frankfurt–Seoul 표기(v7에는 없음).

## 링크·법적 페이지·언어 (2026-12-14 추가)
- welegato 외부 링크: 랜딩 히어로 버튼 + 전용 배너, welegato 소개 페이지 히어로 버튼, famiglia 1·5번 카드, 모든 페이지 푸터에 `https://welegato.com ↗` 명시. 내부 소개 페이지 링크와 구분됨.
- 푸터(모든 draft-v7 페이지): 회사 소개(현재 사이트 루트), Impressum(`../impressum/`), Datenschutz(`../datenschutz/`), 앱별 약관·개인정보(Leggii·Chiave·Prova·Squillo·Appoggio·Pianino·Nomio의 기존 `terms/`·`privacy/`), 제품 페이지는 자기 약관·개인정보를 따로 한 번 더 표시. welegato 약관은 저장소에 폴더가 없어 welegato.com으로만 연결.
- 언어: 한국어(기본) + 영어 `en/` + 독일어 `de/`. 우선 랜딩·Leggii·welegato 세 페이지만 EN/DE 제작, 상단 언어 전환(KO/EN/DE)으로 연결. 번역 안 된 페이지(Chiave·Prova·Squillo·Appoggio·Pianino·Nomio·Famiglia·아이콘)는 EN/DE 랜딩으로 연결됨.
- TODO: 나머지 페이지 EN/DE, 이탈리아어·프랑스어·스페인어·러시아어·중국어, 실제 가격, welegato 약관 페이지 연결(생기면), 회사 소개 전용 페이지(생기면 루트 링크 교체).

## 아이콘 추가 방향 M/N (2026-12-14)
- M · 대각선 투톤, 크게 잘린 그림: 대담하고 눈에 띄지만 잘린 그림 인식률 확인 필요.
- N · 동전 메달리온 이중 고리: 금빛 검증 배지 모티프, 가족감 강함, 29px에서 고리 뭉개짐 확인 필요.
- 위레가토는 두 방향 모두 Lee 벡터 원본 형태 그대로, 파우자·노미오는 색 계열로 구분. 의견: 실사용 안전성은 J, 주목도는 M, 격식은 N.

## 아이콘 결선 비교 (2026-12-14)
- `icons/finalists.html`: A·C·H·J를 랜딩 그리드·히어로 배너·홈 화면 맥락에서 비교. 위레가토 (a) 원본 타일 유지 vs (b) 심볼 형태 그대로 색·바탕만 통일, 그리고 위레가토 제거안(J) 포함.
- 의견 기록: 제거 비권장(가장 중요한 제품), 추천 J+원본 유지, 차선 H+통일.

## 아이콘 결선 — 실제 심볼 적용 (2026-12-14)
- Lee가 준 실제 심볼 PNG(welegato·Leggii·Chiave·Prova·Squillo·Appoggio·Pianino·Pausa)의 알파 윤곽을 CSS 마스크로 써서 형태 그대로 A·C·H·J에 색만 입혀 `icons/finalists.html`을 다시 만듦. Nomio는 심볼 파일 대기(기존 그림 유지, 표시함).
- 솔직한 관찰: Leggii(오선+음표)·Pianino(피아노+메트로놈)는 29px에서 세부선 뭉개짐. 작은 크기용 단순화 판은 형태 변경이라 Lee 결정 필요.
- 의견 갱신: 추천 J+위레가토 원본 타일 유지, 전부 통일 시 H. A는 흰색 한 색에서 촘촘한 심볼이 더 뭉개짐, C는 Leggii 오선과 겹쳐 가장 복잡.
