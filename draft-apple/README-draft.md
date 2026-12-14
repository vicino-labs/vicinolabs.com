# draft-apple — 임시 시안 폴더

Vicino Labs 홈페이지 전체(랜딩 · Famiglia · 제품 8개)를 애플 제품 페이지 방식으로 다시 만든 **임시 시안**입니다.
기존 파일은 하나도 수정하지 않았습니다. Claude가 교체 작업을 할 때 이 폴더를 기준으로 삼으면 됩니다.

## 폴더 지도

- `index.html` — 랜딩. 히어로 문구 추가, 앱 순서 교정(welegato → Leggii·Chiave·Prova·Squillo → Appoggio·Pianino·Nomio), Chiave “Bald” 제거, Squillo만 출시 예정.
- `famiglia/index.html` — Famiglia Vicino. 프로그램 노트 구성 유지, Squillo 출시 예정, 통합 ID 설명 교정.
- `welegato/ leggii/ chiave/ prova/ squillo/ appoggio/ pianino/ nomio/` — 제품 페이지. Leggii·Prova는 고정 장면(스크롤 시 화면 고정, 설명·스크린샷 교차 전환), 나머지는 같은 틀의 짧은 페이지.
- 이미지는 기존 자산을 상대경로로 참조합니다(`../apps/*.png`, `../../leggii/shots/ko/*.webp`, `../../prova/shots/en/*.webp`, 배지 `../../badges/`). 교체 시 경로를 새 위치 기준으로 조정하세요.

## 교체 작업 순서 (Claude용)

1. 이 폴더 내용을 실제 위치(루트 `index.html`, `famiglia/`, 각 앱 폴더)로 옮기되, 기존 생성 스크립트(`build.py`, `leggii_site.py` 등) 구조에 맞게 이식하세요. 시안은 정적 HTML 한 파일씩이라 그대로 덮으면 생성 파이프라인과 어긋날 수 있습니다.
2. 이미지 상대경로를 새 위치에 맞게 고치세요.
3. Leggii 결제 흐름(요금제 담기 → 주문 확인 → 결제 수단 → 로그인 마지막)에 실제 결제/로그인을 연결하세요. 시안의 결제는 목업이며 실제 결제는 일어나지 않습니다.
4. `noindex` 메타를 제거하세요.
5. 언어별 페이지(ko/en/de/it 등)는 한국어 확정 후 현지 말투로 따로 쓰세요. 기계 번역으로 채우지 마세요.

## 스크린샷 색상 조정

- Leggii 스크린샷(ko)은 크림색 배경(#f2ecdf 계열)에 검은 태블릿 테두리가 있어, 페이지 팔레트를 같은 크림색으로 맞추고 CSS 프레임(둥근 모서리·그림자·살짝 확대해 테두리 축소)으로 정리했습니다. 원본 파일은 수정하지 않았습니다.
- 바이너리 이미지 커밋은 현재 커넥터(push_files)가 UTF-8 파일만 지원해, 조정본 파일을 따로 만들지 않고 CSS 프레이밍으로 처리했습니다.
- Prova 스크린샷은 영어(en) 원본뿐입니다. 한국어 스크린샷이 필요하면 새로 찍어야 합니다.
- welegato·Chiave·Squillo·Appoggio·Pianino·Nomio는 저장소에 스크린샷이 없어 아이콘만 썼습니다.

## Lee 결정 필요

- [ ] 가격: Leggii Pro/Plus, Prova Plus/Plus 50GB 실제 가격 (€– 자리). Chiave·Squillo·Nomio·welegato 가격 표시 여부.
- [ ] Famiglia “Frankfurt–Seoul” 표기 유지 여부 (Lee는 도르트문트 거주).
- [ ] Squillo 출시일과 “출시 예정” 해제 시점.
- [ ] 스크린샷 언어: Leggii de/en 페이지용, Prova ko 스크린샷 제작 여부.
- [ ] 히어로 문구 확정, 독일어·영어 문구 작성 방식.
- [ ] welegato 가격 정책(학생 무료 등) 홈페이지 표시 여부.
