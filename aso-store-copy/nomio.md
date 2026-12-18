# 노미오 Nomio 스토어 글 인계

작성일 2026-12-15. 이 파일은 클로드 인계용 초안입니다. 스토어 글은 아무것도 바꾸지 않았고, 적용은 리 님 승인 뒤에만 합니다. 글자수는 공백 포함으로 파이썬 `len()`으로 셌습니다.

## 상태 요약과 미확인

- Google Play 패키지 `app.nomio.finance`, 기본 언어 en-US, 현재 언어 3개(en-US, de-DE, ko-KR)입니다. 원자료는 `/tmp/aso/play-nomio.json`입니다.
- Apple 앱 ID 6834145069, 번들 `com.nomio.nomio`, 버전 1.6.1입니다. 원자료는 `/tmp/aso/apple-nomio.json`(de), `apple-nomio-kr.json`, `apple-nomio-gb.json`입니다. 앱이 표기하는 지원 언어는 26개입니다.
- Apple 현재값 확정: 2026-12-15 ASC 재조회로 이름, 부제, 키워드, 홍보 문구, 설명 전문을 확인했습니다. 현지화 칸은 3개(de-DE, en-US, ko)이고 en-GB 칸은 없습니다. 확정값과 2026-12-13 기록과 다른 곳은 아래 「Apple 현재값 확정」 절이 기준입니다.
- 노미오는 리 님이 회사 등록 전에 시작한 첫 앱입니다. 독일 계좌와 한국 계좌처럼 여러 나라 통화를 한 화면에서 합쳐 보는 것이 핵심입니다.
- 현재 Play 영어와 독일어 제목 `Nomio - Global Finance`, `Nomio - Globale Finanzen`에는 budget, Haushaltsbuch, 가계부 같은 핵심 말이 없습니다. 수정 방향은 다통화 예산과 가계부를 제목 영역으로 올리는 것입니다.
- 가격과 프리미엄 구성의 현재값은 미확인입니다. 현재 설명에는 프리미엄이 일회성 구매이고 광고 제거와 무제한 계좌 등을 푼다고 적혀 있지만, 금액은 적지 않았습니다. 수정안에도 금액을 넣지 않았습니다.
- 이전 자료는 2026-12-13자 `~/workspace/user/files/3-__-___-_-.md`, `~/workspace/your_files/aso/답-뮤즈-현지말투-2차수정본.md`, 설명문 첫부분 파일 두 개입니다. 이전 설명 초안에는 오프라인 환율, 영수증 사진, Face ID, 백업 같은 내용이 있었으나 현재 Play 설명에서 확인되지 않아 수정안에서는 뺐습니다. 실제 기능인지 확인이 필요합니다.

## 1. 현재 Google Play

패키지 `app.nomio.finance`, 기본 언어 en-US, 언어 3개. 글자수는 공백 포함입니다.

| 언어 | 제목 | 짧은 설명 | 긴 설명 글자수 |
|---|---|---|---|
| en-US | Nomio - Global Finance (22) | Multi-currency budgeting with trends, recurring transactions & budgets. (71) | 1072 |
| de-DE | Nomio - Globale Finanzen (24) | Mehrwährungs-Budgetplaner mit Trends, wiederkehrenden Buchungen & Budgets (73) | 1056 |
| ko-KR | 노미오 - 글로벌 가계부 (13) | 다양한 통화를 한 곳에서. 트렌드 분석, 반복거래, 예산관리까지 지원하는 글로벌 가계부 (48) | 603 |

#### 긴 설명 전문

##### en-US

Nomio is a global personal finance tracker built for anyone juggling more than one currency.

💰 All your currency accounts in one place
Track balances across 36 currencies with live exchange rates automatically converted to your base currency.

📊 Trends & insights
See monthly income/expense trends on a chart and spending by category on a donut chart.

🔁 Recurring transactions
Set up rent, subscriptions, or salary once — Nomio logs them automatically every cycle.

🎯 Budgets & savings goals
Set category budgets and track progress, or set savings goals and watch them grow.

🌐 26 languages supported
Use Nomio comfortably in English, Korean, German, Japanese, Chinese, and 22 more languages.

📄 PDF reports & home screen widget
Export a monthly report as PDF, or check your balance at a glance from a home screen widget.

🔒 Premium (one-time purchase, no subscription)
Unlock everything — no ads, unlimited accounts/categories/recurring rules, and extra theme colors — with a single purchase.

Bring your scattered currencies and scattered spending together with Nomio.

##### de-DE

Nomio ist ein globales Haushaltsbuch für alle, die mit mehreren Währungen jonglieren.

💰 Alle Währungskonten an einem Ort
36 Währungen mit automatischer Umrechnung zum aktuellen Wechselkurs in Ihre Basiswährung.

📊 Trends & Auswertungen
Monatliche Einnahmen/Ausgaben als Diagramm, Ausgaben nach Kategorie als Donut-Chart.

🔁 Wiederkehrende Buchungen
Miete, Abos oder Gehalt einmal einrichten — Nomio bucht sie automatisch jeden Zyklus.

🎯 Budgets & Sparziele
Kategorien-Budgets festlegen und verfolgen, oder Sparziele setzen und wachsen sehen.

🌐 26 Sprachen
Nutzen Sie Nomio in Deutsch, Englisch, Koreanisch, Japanisch, Chinesisch und 22 weiteren Sprachen.

📄 PDF-Berichte & Homescreen-Widget
Monatsbericht als PDF exportieren oder den Kontostand direkt vom Homescreen-Widget ablesen.

🔒 Premium (einmaliger Kauf, kein Abo)
Alles freischalten — keine Werbung, unbegrenzte Konten/Kategorien/wiederkehrende Buchungen und zusätzliche Themenfarben — mit einem einzigen Kauf.

Führen Sie Ihre verstreuten Währungen und Ausgaben mit Nomio an einem Ort zusammen.

##### ko-KR

Nomio는 여러 나라 통화를 오가며 생활하는 사람을 위한 글로벌 가계부입니다.
해외 계좌, 여행 경비, 다국적 프리랜스 수입까지 — 통화가 달라도 하나의 앱에서 한눈에 관리하세요.

💰 다양한 통화 계좌를 한 곳에서
36개 통화를 지원하며, 실시간 환율로 자동 환산해 기준 통화로 순자산을 계산합니다.

📊 트렌드 분석
월별 수입·지출 추이를 그래프로, 카테고리별 지출을 도넛 차트로 한눈에 확인하세요.

🔁 반복거래 자동 등록
월세, 구독료처럼 매달 반복되는 거래를 한 번만 설정하면 자동으로 기록됩니다.

🎯 예산 관리 & 저축 목표
카테고리별 예산을 설정하고 진행 상황을 추적하며, 저축 목표를 세우고 달성률을 확인하세요.

🌐 26개 언어 지원
한국어, 영어, 독일어, 일본어, 중국어 등 26개 언어로 어디서나 편하게 사용하세요.

📄 PDF 리포트 & 홈 화면 위젯
월간 리포트를 PDF로 내보내고, 홈 화면 위젯으로 잔액을 바로 확인하세요.

🔒 프리미엄 (일회성 구매, 구독 없음)
광고 제거, 계좌·카테고리·반복거래 무제한, 테마 컬러 등 모든 기능을 한 번의 구매로 잠금 해제하세요.

지금 Nomio와 함께 흩어진 통화, 흩어진 지출을 한 곳에 모아보세요.


## 2. 현재 Apple

> 2026-12-15 ASC 재조회로 확정된 현재값은 아래 「Apple 현재값 확정」 절이 기준입니다. 이 절에 남은 미확인 표시는 재조회 전 기록입니다.

공개 목록에서 확인한 것만 적습니다. 이름은 목록 주소와 검색 자료에서 확인했습니다.

| 가게 | 이름 | 버전 | 확인한 것 | 미확인 |
|---|---|---|---|---|
| de | Nomio - Haushaltsbuch Global (28) | 1.6.1 | 검색 자료에서 평점 0개. 지원 언어 26개 표기 | 부제, 키워드, 설명 전문 |
| kr | 노미오 - 글로벌 가계부 (13) | 1.6.1 | 지원 언어 26개 표기 | 부제, 키워드, 설명 전문 |
| gb | Nomio - Global Finance (22) | 1.6.1 | 영국 가게에 영어 이름으로 노출됨. ASC 확인 결과 en-GB 현지화 칸은 없습니다 | 없음. 확정값은 아래 절 참조 |

독일 Apple 이름에는 Haushaltsbuch가 있지만 Play 독일어 제목에는 없습니다. 두 가게의 이름이 서로 다른 상태입니다.

## Apple 현재값 확정 (2026-12-15 ASC 재조회, 읽기만 함)

- App Store Connect 키를 새로 넣은 뒤 ASO Studio로 다시 읽었습니다. 스토어 글은 수정하지 않았습니다.
- Apple ID `6834145069`, 번들 `com.nomio.nomio`, appInfo 상태 `READY_FOR_SALE`, 최신 버전 `1.6.1` 상태 `READY_FOR_SALE` 플랫폼 `IOS`입니다.
- Apple 현지화 칸은 3개입니다: `de-DE`, `en-US`, `ko`. en-GB 칸은 없습니다.

| 언어 | 이름 (자) | 부제 (자) | 키워드 (자) | 홍보 문구 (자) | 설명 (자) |
|---|---|---|---:|---:|---:|
| de-DE | Nomio - Haushaltsbuch Global (28) | Budget in jeder Währung (23) | 92 | 121 | 1534 |
| en-US | Nomio - Global Finance (22) | Budget in every currency (24) | 96 | 119 | 1464 |
| ko | 노미오 - 글로벌 가계부 (13) | 여러 나라 돈을 한 장부에 (14) | 41 | 66 | 746 |

### 2026-12-13 기록과 다른 곳

- `de-DE`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `en-US`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `ko`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.

### 언어별 현재값 전문

#### de-DE

- 이름 (28자): Nomio - Haushaltsbuch Global
- 부제 (23자): Budget in jeder Währung
- 키워드 (92자): `Budget,Ausgaben,Finanzen,Geld,Währung,Wechselkurs,Reise,Ausland,Sparen,Konto,Kassenbuch,Euro`
- 홍보 문구 (121자): Sicherung in iCloud oder Google Drive, bis zu 36 Währungen zu aktuellen Kursen und Ihr ganzes Geld in einer Basiswährung.
- 마케팅 URL: https://vicinolabs.com/nomio/
- 지원 URL: https://vicinolabs.com/nomio/
- 설명 (1534자):

```text
Nomio ist ein Haushaltsbuch für alle, die mit mehr als einer Währung leben: Konten im Ausland, Reisekosten, Einnahmen von Kunden in anderen Ländern.

ALLE WÄHRUNGSKONTEN AN EINEM ORT
Verwalten Sie Guthaben in bis zu 36 Währungen. Aktuelle Wechselkurse rechnen alles in Ihre Basiswährung um, so sehen Sie immer Ihr echtes Vermögen. Die Kurse bleiben auch offline verfügbar.

SCHNELL EINGETRAGEN
Eine Ausgabe in wenigen Schritten erfassen, ein Belegfoto anhängen und die Buchungen nach Tagen sehen.

VERLÄUFE
Monatliche Einnahmen und Ausgaben als Diagramm und die Ausgaben nach Kategorie als Ringdiagramm.

DAUERAUFTRÄGE
Miete, Abos oder Gehalt einmal einrichten, Nomio bucht sie in jedem Zeitraum automatisch.

BUDGETS UND SPARZIELE
Budgets pro Kategorie festlegen und den Fortschritt verfolgen oder Sparziele setzen und wachsen sehen.

IHRE DATEN BLEIBEN BEI IHNEN
Ohne Konto. Ihre Einträge bleiben auf Ihrem iPhone. Sicherung in iCloud, in Ihrem eigenen Google Drive oder als Datei, und die App lässt sich mit Face ID sperren.

DESIGN
Ruhiges, klassisches Design mit Dunkelmodus und mehreren Farbthemen, in 26 Sprachen.

KOSTENLOS UND PREMIUM
Kostenlos: 3 Währungen, 3 Konten, 3 eigene Kategorien, 2 Daueraufträge und der Verlauf der letzten 6 Monate, mit Werbung. Sicherung, CSV-Export und App-Sperre sind immer kostenlos.
Premium ist ein Einmalkauf, kein Abo: alle 36 Währungen, unbegrenzt Konten, Kategorien und Daueraufträge, der gesamte Verlauf mit 12-Monats-Diagramm, PDF-Berichte, Sparziele, Budget-Übertrag und keine Werbung.
```

#### en-US

- 이름 (22자): Nomio - Global Finance
- 부제 (24자): Budget in every currency
- 키워드 (96자): `budget,expense,tracker,money,currency,exchange,travel,expat,spending,savings,ledger,multi,wallet`
- 홍보 문구 (119자): Back up to iCloud or Google Drive, track up to 36 currencies at live rates and see all your money in one base currency.
- 마케팅 URL: https://vicinolabs.com/nomio/
- 지원 URL: https://vicinolabs.com/nomio/
- 설명 (1464자):

```text
Nomio is a personal finance tracker for anyone who lives with more than one currency: accounts abroad, travel costs, income from clients in other countries.

ALL YOUR CURRENCY ACCOUNTS IN ONE PLACE
Track balances in up to 36 currencies. Live exchange rates convert everything to your base currency, so you always see your real net worth. Rates are kept for offline use.

FAST ENTRY
Add an expense in a few taps, attach a receipt photo, and see your transactions grouped by day.

TRENDS
Monthly income and expense trends on a chart, and spending by category on a donut chart.

RECURRING TRANSACTIONS
Set up rent, subscriptions or salary once, and Nomio logs them every cycle.

BUDGETS AND SAVINGS GOALS
Set budgets per category and follow your progress, or set savings goals and watch them grow.

YOUR DATA STAYS YOURS
No sign-up. Your records stay on your iPhone. Back up to iCloud, to your own Google Drive or to a file, and lock the app with Face ID.

DESIGN
A calm classic design with dark mode and several colour themes, in 26 languages.

FREE AND PREMIUM
Free: 3 currencies, 3 accounts, 3 custom categories, 2 recurring transactions and the last 6 months of trends, with ads. Backups, CSV export and app lock are always free.
Premium is a one-time purchase, no subscription: all 36 currencies, unlimited accounts, categories and recurring transactions, your full history in trends with a 12-month chart, PDF reports, savings goals, budget rollover and no ads.
```

#### ko

- 이름 (13자): 노미오 - 글로벌 가계부
- 부제 (14자): 여러 나라 돈을 한 장부에
- 키워드 (41자): `가계부,지출,환율,외화,통화,해외,유학,여행경비,예산,저축,자산,Nomio`
- 홍보 문구 (66자): iCloud·Google Drive 백업, 최대 36개 통화 실시간 환율, 모든 돈을 기준 통화 하나로 한눈에 보세요.
- 마케팅 URL: https://vicinolabs.com/nomio/
- 지원 URL: https://vicinolabs.com/nomio/
- 설명 (746자):

```text
노미오는 여러 나라 돈을 오가며 사는 분을 위한 가계부입니다. 해외 계좌, 여행 경비, 외국 거래처 수입까지 통화가 달라도 한 앱에서 관리하세요.

통화가 달라도 한 곳에서
최대 36개 통화를 지원하고, 실시간 환율로 기준 통화로 바꿔 진짜 순자산을 보여 줍니다. 환율은 오프라인에서도 쓸 수 있게 저장됩니다.

빠른 입력
몇 번만 누르면 지출이 기록되고, 영수증 사진도 붙일 수 있습니다. 거래는 날짜별로 묶어 보여 줍니다.

추이 분석
월별 수입·지출 추이는 그래프로, 카테고리별 지출은 도넛 차트로 봅니다.

반복 거래 자동 기록
월세, 구독료, 월급을 한 번만 정해 두면 주기마다 알아서 기록됩니다.

예산과 저축 목표
카테고리별 예산을 정해 진행 상황을 보고, 저축 목표를 세워 쌓여 가는 걸 확인하세요.

내 기록은 내 기기에
회원가입이 없습니다. 기록은 iPhone에만 남고, iCloud, 내 Google Drive, 파일로 백업할 수 있습니다. Face ID로 앱을 잠글 수도 있습니다.

디자인
차분한 클래식 디자인, 다크 모드와 여러 색 테마, 26개 언어.

무료와 프리미엄
무료: 통화 3개, 계좌 3개, 내 카테고리 3개, 반복 거래 2개, 최근 6개월 추이, 광고 있음. 백업, CSV 내보내기, 앱 잠금은 언제나 무료입니다.
프리미엄은 한 번 구매, 구독 없음: 36개 통화 전부, 계좌·카테고리·반복 거래 무제한, 12개월 그래프와 전체 기간 추이, PDF 리포트, 저축 목표, 예산 이월, 광고 없음.
```


## 3. 진단

- 가장 먼저 고칠 것은 Play 영어와 독일어 제목입니다. Global Finance와 Globale Finanzen은 사람이 실제로 치는 말이 아니고, 앱이 무엇인지도 알려 주지 않습니다. 수정안은 영어를 `Expense Tracker: Nomio`에 부제 `Multi-Currency Budget Planner`로, 독일어를 `Haushaltsbuch: Nomio`에 부제 `Ausgaben in 36 Währungen`으로 바꿨습니다.
- 한국어는 해외와 환율, 유학 같은 좁은 말이 이 앱의 자리입니다. 이름을 `해외·환율 가계부: 노미오`로 하고 부제에 유학과 여행을 넣었습니다. 현재 이름의 글로벌은 뜻이 넓어 검색어로 약합니다.
- 언어가 3개뿐입니다. 앱은 26개 언어를 지원한다고 표기하므로, it, fr, es, ru, zh 글만 추가해도 그 나라 검색에 처음 등장합니다. 수정안에 아홉 언어를 모두 준비했습니다.
- 현재 설명은 이모지 소제목과 대시로 이어지는 문장이 많고, 한국어에는 하세요와 합니다체가 섞여 있습니다. 수정안 첫 두 문단은 해요체로 쓰고 독일 계좌와 한국 계좌 예를 넣어, 왜 필요한 앱인지부터 설명했습니다.
- 36개 통화와 실시간 환율, 반복 거래, 예산, 저축 목표, PDF 리포트, 홈 화면 위젯은 현재 설명에서 확인한 기능만 썼습니다. 오프라인 환율과 영수증 사진, Face ID, 백업, CSV 내보내기는 미확인이라 설명에서는 뺐고 키워드에만 csv와 영수증 계열 말을 남겼습니다. 기능이 없다면 키워드에서도 빼야 합니다.
- en-GB는 부제를 `Accounts in many currencies`로 바꾸고 키워드를 en-US와 다르게 채웠습니다. organise 같은 영국 철자를 짧은 설명과 설명에 썼고, 키워드에는 Haushaltsbuch와 월세, 유학을 섞었습니다. 섞는 방식은 한 앱에서 먼저 시험하는 순서가 안전합니다.
- 키워드는 쉼표로 나누고 공백을 넣지 않았으며, 이름과 부제에 있는 말을 반복하지 않았습니다.

## 4. 수정안

Play 제목은 Apple 이름과 같게 두는 안입니다.

| 언어 | Apple 이름 (30) | Apple 부제 (30) | Apple 키워드 (100) | Play 제목 (30) | Play 짧은 설명 (80) |
|---|---|---|---|---|---|
| ko | 해외·환율 가계부: 노미오 (14) | 유학·여행 지출과 예산 관리 (15) | 외화,통화,자산,저축,수입,반복거래,영수증,계좌,프리랜서,이민,워킹홀리데이,순자산,오프라인,백업,월세,구독료,생활비,해외생활,외국계좌,송금 (77) | 해외·환율 가계부: 노미오 (14) | 36개 통화의 지출과 예산, 계좌를 실시간 환율로 한눈에 관리해요. (37) |
| en-US | Expense Tracker: Nomio (22) | Multi-Currency Budget Planner (29) | money,spending,savings,ledger,exchange,travel,expat,accounts,recurring,receipts,csv,net,worth (93) | Expense Tracker: Nomio (22) | Track expenses, budgets and accounts in 36 currencies at current exchange rates. (80) |
| en-GB | Expense Tracker: Nomio (22) | Accounts in many currencies (27) | organise,budgeting,household,abroad,euros,pounds,rent,salary,goals,widget,월세,유학,Haushaltsbuch (93) | Expense Tracker: Nomio (22) | Organise expenses and budgets in 36 currencies at current exchange rates. (73) |
| de | Haushaltsbuch: Nomio (20) | Ausgaben in 36 Währungen (24) | Finanzen,Wechselkurs,Reisekosten,Auslandskonto,Sparen,Einnahmen,Fixkosten,Belege,CSV,Offline,Expat (98) | Haushaltsbuch: Nomio (20) | Führen Sie Ausgaben, Budgets und Konten in 36 Währungen mit Wechselkursen. (74) |
| it | Budget e spese: Nomio (21) | Conti in diverse valute (23) | finanza,denaro,risparmio,cambio,viaggi,estero,entrate,ricevute,csv,patrimonio,espatriati,contabilità (100) | Budget e spese: Nomio (21) | Spese, budget e conti in 36 valute con tassi di cambio aggiornati. (66) |
| fr | Budget et dépenses: Nomio (25) | Comptes en plusieurs devises (28) | argent,épargne,change,voyage,étranger,revenus,reçus,hors,ligne,csv,patrimoine,expatrié,comptabilité (99) | Budget et dépenses: Nomio (25) | Dépenses, budget et comptes en 36 devises avec taux de change à jour. (69) |
| es | Presupuesto y gastos: Nomio (27) | Cuentas en distintas monedas (28) | dinero,ahorro,cambio,viajes,extranjero,ingresos,recibos,csv,patrimonio,expatriado,contabilidad (94) | Presupuesto y gastos: Nomio (27) | Gastos, presupuesto y cuentas en 36 monedas, con tipos de cambio al día. (72) |
| ru | Бюджет и расходы: Nomio (23) | Счета в разных валютах (22) | финансы,деньги,сбережения,курс,путешествия,заграница,доходы,чеки,csv,имущество,экспат,учёт (90) | Бюджет и расходы: Nomio (23) | Расходы, бюджет и счета в 36 валютах по актуальным курсам обмена. (65) |
| zh | 记账与预算: Nomio (12) | 多种货币账户一目了然 (10) | 财务,金钱,储蓄,汇率,旅行,海外,收入,收据,csv,资产,外派,账目,留学,房租,订阅,工资,外币 (51) | 记账与预算: Nomio (12) | 36 种货币的支出、预算与账户，按最新汇率一目了然。 (26) |

### 설명 첫 두 문단

#### ko

노미오는 여러 나라 돈을 오가며 생활하는 분을 위한 가계부예요. 독일 계좌와 한국 계좌처럼 돈이 두 나라에 나뉘어 있으면 지금 모두 얼마인지 한눈에 보기 어려워요. 노미오는 36개 통화의 잔액을 실시간 환율로 기준 통화로 바꿔 보여 주기 때문에 해외 계좌와 여행 경비, 외국에서 들어오는 수입까지 한 앱에서 확인할 수 있어요.

월별 수입과 지출은 그래프로 보고 카테고리별 지출은 차트로 확인할 수 있어요. 월세와 구독료, 월급처럼 반복되는 거래는 한 번만 정해 두면 주기마다 알아서 기록돼요. 카테고리마다 예산을 정하고 저축 목표를 세워 얼마나 왔는지도 볼 수 있어요. 월간 리포트는 PDF로 내보낼 수 있고 홈 화면 위젯에서는 잔액을 바로 확인할 수 있어요.

#### en-US

Nomio is a budgeting app for people whose money lives in more than one currency. If you keep an account in Germany and another in South Korea, it is hard to say what you have altogether. Nomio tracks balances in 36 currencies and converts them at current exchange rates into your base currency, so accounts abroad, travel spending and income from clients in other countries sit in one honest total.

Monthly income and spending show up as trends, with a chart for spending by category. Rent, subscriptions and salary only need setting up once, and Nomio logs them again each cycle. You can set a budget for each category, keep an eye on savings goals, export a monthly report as a PDF and check your balance from a home screen widget.

#### en-GB

Nomio is a budgeting app for people whose money lives in more than one currency. If you keep an account in Germany and another in South Korea, it is hard to say what you have altogether. Nomio keeps balances in 36 currencies and converts them at current exchange rates into your base currency, so you can organise accounts abroad, travel spending and income from clients in other countries in one place.

Monthly income and spending show up as trends, with a chart for spending by category, whether the rent leaves in euros or the salary arrives in pounds. Recurring payments only need setting up once, and Nomio logs them again each cycle. You can set a budget for each category, follow savings goals, export a monthly report as a PDF and check your balance from a home screen widget.

#### de

Nomio ist ein Haushaltsbuch für alle, die Konten, Einnahmen oder Ausgaben in mehreren Währungen haben. Wer ein Konto in Deutschland und ein weiteres in Südkorea führt, sieht nur schwer, wie viel insgesamt da ist. Nomio führt Guthaben in 36 Währungen und zeigt alles zu aktuellen Wechselkursen in Ihrer Basiswährung, vom Konto im Ausland über Reisekosten bis zu Honoraren von Kunden in anderen Ländern.

Monatliche Einnahmen und Ausgaben sehen Sie als Verlauf, die Ausgaben nach Kategorie als Diagramm. Miete, Abos oder Gehalt richten Sie einmal ein, und Nomio bucht sie in jedem Zeitraum automatisch. Für jede Kategorie können Sie ein Budget festlegen und Sparziele verfolgen. Den Monatsbericht exportieren Sie als PDF, und den Kontostand lesen Sie direkt vom Homescreen-Widget ab.

#### it

Nomio è il registro delle spese per chi si muove tra più valute. Se hai un conto in Germania e un altro in Corea del Sud, è difficile dire quanto hai in tutto. Nomio segue i saldi in 36 valute e li converte nella tua valuta di base con cambi aggiornati, così conti all'estero, costi di viaggio e compensi da clienti in altri paesi stanno in un unico totale.

Entrate e uscite mese per mese si vedono come andamento, con un grafico per categoria. Affitto, abbonamenti e stipendio si impostano una volta e vengono registrati da soli a ogni scadenza. Puoi fissare un budget per categoria, seguire obiettivi di risparmio, esportare il rapporto mensile in PDF e controllare il saldo dal widget sulla schermata principale.

#### fr

Nomio est le carnet de dépenses de ceux qui vivent entre plusieurs devises. Avec un compte en Allemagne et un autre en Corée du Sud, difficile de dire ce que vous avez au total. Nomio suit vos soldes dans 36 devises et convertit tout dans votre devise de base à des taux à jour, des comptes à l'étranger aux frais de voyage et aux honoraires venus d'autres pays.

Vos entrées et sorties mois par mois se lisent en courbe, avec un graphique par catégorie. Loyer, abonnements et salaire se règlent une fois et s'inscrivent tout seuls à chaque échéance. Vous pouvez fixer un budget par catégorie, suivre des objectifs d'épargne, exporter le rapport mensuel en PDF et voir votre solde depuis le widget de l'écran d'accueil.

#### es

Nomio es el cuaderno de gastos de quienes viven entre varias divisas. Si tienes una cuenta en Alemania y otra en Corea del Sur, cuesta decir cuánto tienes en total. Nomio lleva tus saldos en 36 divisas y lo convierte todo a tu divisa base con tipos de cambio actualizados, desde cuentas en el extranjero hasta gastos de viaje y honorarios de otros países.

Ingresos y gastos mes a mes se ven como tendencia, con un gráfico por categoría. El alquiler, las suscripciones y el sueldo se configuran una vez y se apuntan solos en cada vencimiento. Puedes fijar un presupuesto por categoría, seguir objetivos de ahorro, exportar el informe mensual en PDF y ver tu saldo desde el widget de la pantalla de inicio.

#### ru

Nomio — книга расходов для тех, кто живёт между несколькими валютами. Если у вас счёт в Германии и ещё один в Южной Корее, трудно сказать, сколько у вас всего. Nomio ведёт остатки в 36 валютах и пересчитывает всё в вашу базовую валюту по актуальным курсам, от счетов за границей до дорожных расходов и гонораров из других стран.

Доходы и расходы по месяцам видны как динамика, с диаграммой по категориям. Аренда, подписки и зарплата настраиваются один раз и вносятся сами в каждый срок. Можно задать бюджет по категориям, следить за целями сбережений, выгрузить месячный отчёт в PDF и смотреть остаток с виджета на главном экране.

#### zh

Nomio 是为在多种货币之间生活的人准备的记账本。如果你在德国有一个账户，在韩国也有一个账户，很难说清自己一共有多少钱。Nomio 管理 36 种货币的余额，全部按最新汇率换算成你的基准货币显示，海外账户、旅行开支和来自其他国家的收入都汇总在一个总数里。

按月查看收入和支出的变化，还有分类支出图表。房租、订阅和工资只需设置一次，到期会自动记账。可以为每个分类设定预算，跟进储蓄目标，把月度报告导出为 PDF，也能在主屏幕小组件上直接查看余额。


## 5. 클로드와 정할 것

1. 오프라인 환율, 영수증 사진, Face ID, iCloud와 Google Drive 백업, CSV 내보내기가 실제 기능인지. 아니라면 키워드의 csv, receipts, 영수증, 백업, 오프라인도 빼야 합니다.
2. 프리미엄 일회성 구매의 금액과 무료 범위. 확인되기 전에는 설명에 금액을 넣지 않습니다.
3. Play 제목 교체를 영어와 독일어, 한국어만 먼저 할지, it, fr, es, ru, zh 추가까지 한 번에 묶을지.
4. en-GB 키워드에 독일어와 한국어 말을 섞는 시험을 노미오에서 할지.
- Apple 현재값은 「Apple 현재값 확정」 절 기준입니다. 수정안과 겹치는 말을 적용 전에 다시 정리할 것.
6. 적용 뒤 재측정 시점. 7일과 28일 안과 이전의 2주와 4주 안 중 하나로 정해야 합니다.


## ASO Studio 키워드 자료 (2026-12-15 추출)
무료 체험 기간에 ASO Studio에서 읽기만 해서 뽑은 자료입니다. 스토어 글은 바꾸지 않았습니다. 수요·난이도·기회는 0부터 100까지의 상대 지수이며 월 검색수가 아닙니다. 수요가 비어 있으면 그날 읽지 못한 것이지 검색이 없다는 뜻이 아닙니다. 순위는 추출 시점 기준입니다.

### Apple 검색어 수요와 난이도

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| haushaltsbuch | 84 | 67 | 53 | 0 | 190 |
| ausgaben | 70 | 67 | 48 | 0 | 181 |
| budget | 56 | 61 | 47 | 0 | 185 |
| finanzen | 61 | 62 | 48 | 0 | 168 |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| 가계부 | 100 | 70 | 55 | 0 | 193 |
| 지출 관리 | 67 | 49 | 58 | 0 | 191 |
| 예산 | 84 | 58 | 59 | 0 | 190 |
| 환율 | 80 | 61 | 56 | 0 | 183 |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| bilancio familiare | 58 | 47 | 55 | 0 | 176 |
| spese | 55 | 70 | 41 | 0 | 191 |
| budget | 67 | 67 | 47 | 0 | 189 |
| finanze | 13 | 55 | 24 | 0 | 190 |

### Google Play 검색어 수요와 난이도, 상위 앱

아래 네 묶음은 2026-12-15 일일 한도로 빠졌다가 2026-12-18에 추출했습니다. 현재 순위 0은 Google Play 목록 밖에 있다는 뜻입니다.

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| haushaltsbuch | 64 | 51 | 56 | 0 | 1. Budget & Expense Tracker Monee, 2. Money manager & expenses, 3. Budgeting App OnePeek, 4. My Budget Book, 5. Money Manager Expense & Budget |
| ausgaben | 64 | 49 | 57 | 0 | 1. Budget & Expense Tracker Monee, 2. Money Tracker-Expense & Budget, 3. Expense Tracker Money Manager, 4. My Expenses, 5. Money manager & expenses |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 가계부 | 100 | 56 | 66 | 0 | 1. Money Manager Expense & Budget, 2. Money Tracker-Expense & Budget, 3. Green Ledger: Household Budget, 4. 꿀 가계부 - 자동 가계부, 카드 알림 지출관리, 5. 머니차곡 - 똑똑한 공유 가계부 |
| 지출 관리 | 74 | 57 | 56 | 0 | 1. Money Manager Expense & Budget, 2. MoneyNote: Expense & Budget, 3. Money Tracker-Expense & Budget, 4. Money manager & expenses, 5. Wallet: Budget Expense Tracker |

### 지금 순위가 잡힌 검색어

#### Apple 독일 (de)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 독일 (de)
순위가 잡힌 검색어 자료가 없습니다. 미확인입니다.

#### Apple 한국 (kr)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 한국 (kr)
순위가 잡힌 검색어 자료가 없습니다. 미확인입니다.

#### Apple 이탈리아 (it)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 이탈리아 (it)
순위가 잡힌 검색어 자료가 없습니다. 미확인입니다.

### 경쟁 앱 (독일 기준)

#### Apple
경쟁 앱 자료가 없습니다. 추적 중인 검색어가 없어 스윕이 돌지 않았을 수 있습니다. 미확인입니다.

#### Google Play
경쟁 앱 자료가 없습니다. 위 Google Play 검색어 표의 상위 앱이 경쟁 앱 자료를 대신합니다.

### 추적 중인 검색어
- Apple: []
- Google Play: No Google Play terms are tracked for this app yet. Add some with play_track_keywords.
