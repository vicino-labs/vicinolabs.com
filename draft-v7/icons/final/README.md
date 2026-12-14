# 확정 아이콘 자산

방향 A 확정안입니다. 기존 앱 아이콘 바탕색 계열을 평면으로 정리했고, 심볼 색은 홈페이지 바탕과 같은 아이보리 #f7f5f0입니다. Nomio만 밝은 바탕이라 먹색 심볼 예외입니다.

## 폴더

- svg/ 앱별 SVG. 둥근 타일입니다. welegato는 Lee가 준 벡터 경로를 썼고, 나머지는 원본 심볼 PNG의 알파 윤곽을 마스크로 넣었습니다. Nomio는 벡터 그림입니다.
- png-1024/, png-512/, png-192/ 둥근 타일 PNG입니다. 모서리는 투명합니다.
- appstore-1024/ App Store 제출용입니다. 1024x1024, sRGB, 투명 없음, 모서리는 각진 정사각형이고 바탕색이 끝까지 찹니다. 둥근 모서리는 Apple이 적용합니다.
- play-512/ Google Play 제출용입니다. 512x512, 32비트 PNG, 바탕색이 끝까지 찬 타일입니다.
- favicon/ welegato와 회사 로고 64px, 32px입니다.
- logo/ 회사 로고 V6입니다. 버건디 #6d1f2c에서 금빛 #d9b36a로 가는 그라데이션 VL이고, 배경은 투명합니다.

## 색상

| 앱 | 바탕 | 심볼 |
|---|---|---|
| welegato | #6d1f2c | #f7f5f0 |
| welegato 랜딩용 | #6d1f2c | #d9b36a |
| Leggii | #2f5d43 | #f7f5f0 |
| Chiave | #4a2a6e | #f7f5f0 |
| Prova | #24457e | #f7f5f0 |
| Squillo | #7c5a52 | #f7f5f0 |
| Appoggio | #1b2a52 | #f7f5f0 |
| Pianino | #232120 | #f7f5f0 |
| Nomio | #f3ead8 | #241d14 |
| Pausa | #7a5540 | #f7f5f0 |

## 배치 규칙

- 심볼은 타일 안쪽 78% 상자에 비율을 지켜 넣었습니다.
- welegato 심볼은 왼쪽 꼬리가 길어 오른쪽으로 치우쳐 보입니다. W 가운데 줄기가 타일 중심에 오도록 심볼 상자를 왼쪽으로 8.8% 옮겼습니다. 형태는 바꾸지 않았습니다.
- Leggii 심볼은 오선이 수평이 되도록 시계 방향으로 4.7도 돌렸습니다.
- Pausa 바탕은 원래 어두운 갈색에서 커피 갈색 #7a5540으로 밝혔습니다.
- 앱 아이콘은 통일안(welegato 아이보리 심볼)을 씁니다. 홈페이지 랜딩에서는 welegato만 버건디 타일에 금빛 심볼인 welegato-landing 파일을 씁니다.

## 남은 것

- Nomio 심볼 파일이 아직 없습니다. 지금 파일은 가계부 그림으로 임시로 만든 것이고, 원본 심볼을 받으면 교체해야 합니다.
- 작은 크기용 단순화는 하지 않았습니다. Leggii와 Pianino는 29px에서 세부선이 뭉개지므로, 단순화 여부는 Lee 결정이 필요합니다. 형태 변경이라 임의로 하지 않았습니다.
- Squillo와 Pausa는 출시 전이라 파일만 미리 만들어 둔 것입니다.
- icon-composer/ Apple Icon Composer용 .icon 번들 9개입니다. 각 번들은 icon.json과 Assets/symbol.svg로 이뤄져 있습니다. 배경색은 icon.json의 fill에, 심볼은 유리 레이어로 분리했습니다. Xcode 프로젝트에 .icon 폴더를 끌어다 넣고 App Icon 이름을 파일 이름과 맞추면 됩니다. Nomio는 어두운 화면에서 배경과 심볼 색이 바뀌도록 했습니다. 이 파일들은 Linux에서 만들었고 Xcode나 ictool로 검증하지 못했으므로, Icon Composer나 Xcode 26에서 한 번 열어 확인이 필요합니다.
