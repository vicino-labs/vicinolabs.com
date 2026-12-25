# Vicino Labs 자체 블로그 초안 (`draft-blog/`)

기존 라이브 페이지를 전혀 건드리지 않고 임시 폴더로 만든 **한국어·독일어·영어(ko/de/en)** 자체 매거진 초안입니다.

## 구성
- `/draft-blog/` — 브라우저 언어 자동 이동 및 언어 선택 화면
- `/draft-blog/ko/`, `/de/`, `/en/` — 저널 홈 (카테고리 필터 + 위레가토·앱 확장 주제 매트릭스)
- `/draft-blog/{lang}/finding-teacher-accompanist/` — 지역·전공별 음악 선생님·반주자 찾기
- `/draft-blog/{lang}/sheet-music-workflow/` — 렛지·끼아베·스퀼로 디지털 악보 워크플로우

## 정식 공개 전 체크
1. 현재 모든 페이지에 `<meta name="robots" content="noindex, nofollow">`가 들어 있습니다. 정식 공개 시 제거하세요.
2. 정식 경로(`/blog/`)로 옮길 때 `canonical`·`hreflang`·내부 `/draft-blog/` 경로를 `/blog/`로 바꾸고 `sitemap.xml`에 추가하세요.
3. 파우자(Pausa)·비르투오소(Virtuoso)는 공개 전이므로 본문에 넣지 않았습니다.

## 삭제 방법
마음에 들지 않으면 `draft-blog/` 폴더 하나만 삭제하면 됩니다.
