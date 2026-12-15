# 위레가토 welegato — 스토어 문구 현황과 수정안 (2026-12-15, 직접 수정 안 함)

클로드 인수인계용 파일이에요. 스토어를 직접 고친 것은 없어요. 현재 문구는 있는 그대로 옮겼고, 수정안은 제안이에요.

## 상태 요약

- Google Play 패키지: `app.welegato.welegato`, 기본 언어 de-DE, 등록 언어 de-DE, en-US, ko-KR (3개). 아래 1장의 Play 문구는 2026-12-15에 읽은 현재값이에요.
- Apple 앱 ID: 6832262905. 공개 자료(de·kr·gb)에서 확인한 것은 버전과 릴리스 노트, 이름 변경 기록뿐이에요.
- Apple 현재값 확정: 2026-12-15 ASC 재조회로 이름, 부제, 키워드, 홍보 문구, 설명 전문을 확인했습니다. 현지화 칸은 3개(de-DE, en-US, ko)이고 en-GB 칸은 없습니다. 확정값과 2026-12-13 기록과 다른 곳은 아래 「Apple 현재값 확정」 절이 기준입니다.
- 서비스 지역: 유럽과 한국에서만 서비스해요. 미국·중국·러시아에서는 서비스하지 않으므로, 영어 문구는 유럽에 사는 영어 사용자와 영국 가게를 위한 것이고 미국 가게를 겨냥한 말이 아니에요. 러시아어·중국어 스토어 칸은 새로 만들지 않는 쪽으로 제안해요. 앱 안 언어 지원과 스토어 칸은 다른 문제예요.
- 글자수 제한: 이름·부제·Play 제목 30자, 키워드 100자, Play 짧은 설명 80자. 수정안 글자수는 모두 Python으로 셌어요.
- 수정안 규칙: 언어마다 현지에서 쓴 글처럼 쓰고, 번역투와 줄표 남발, 부풀린 형용사, 대칭 슬로건, 세 개 나열을 피했어요. 한국어는 해요체에 이름에서 띄어쓰기(악보 앱, 악보 편집), 붙인 형태는 키워드에서만 써요. 독일어는 Sie, Lee를 가리킬 때 Opernsänger, Studierende, Südkorea를 쓰고 습관적인 콜론을 피했어요. 이탈리아어는 tu, 프랑스어는 vous, 스페인어는 tú(스페인 기준, 미국용 es-MX는 따로), 러시아어는 вы, 중국어는 중립 말투예요. 키워드는 쉼표만 쓰고 공백이 없으며 이름·부제 낱말을 되풀이하지 않았어요.
- 이전 수정안(`답-뮤즈-현지말투-2차수정본.md`, 설명문 첫부분 수정본 두 파일, 모두 2026-12-13)에서 아직 유효한 안은 그대로 가져왔고, 2026-12-15 포지셔닝에 맞춰 바꾼 곳은 4장에 표시했어요.

## 1. 현재 문구 — Google Play (2026-12-15 현재값)

| 언어 | 제목 | 제목 글자수 | 짧은 설명 | 짧은 설명 글자수 | 전체 설명 글자수 |
|---|---|---|---|---|---|
| de-DE | welegato: Musiklehrer finden | 28 | Musiklehrkräfte & Korrepetition finden – Beratung kostenlos, Chat übersetzt | 75 | 2193 |
| en-US | welegato: Find music teachers | 29 | Find music teachers & music coaches – free consultations, chat translated | 73 | 1952 |
| ko-KR | 위레가토: 음악 레슨·선생님·연주자 찾기 | 22 | 유럽·한국에서 음악 선생님·반주자·연주자를 찾고 무료로 상담해 보세요. 채팅은 자동 번역돼요. | 52 | 1273 |

### Play de-DE 전체 설명 전문

```text
welegato verbindet Musiklehrkräfte, Musikerinnen und Musiker mit allen, die Musik lernen möchten – Kinder, Jugendliche und Erwachsene, vor Ort oder online.

SO FINDEN SIE DIE PASSENDE LEHRKRAFT
• Suche nach Bereich, Stadt oder Hauptfach: Gesang, Instrument, Musiktheorie, Korrepetition & Begleitung, Musiker & Ensembles sowie Sprachunterricht
• Online-Unterricht: auch Lehrkräfte aus anderen Ländern finden
• Profile mit Ausbildung, Erfahrung und Unterrichtssprachen
• Verifizierungsabzeichen: Ausbildung und Werdegang wurden von uns geprüft
• Gesuche: Beschreiben Sie, welchen Unterricht Sie suchen – Lehrkräfte melden sich bei Ihnen

BERATUNG UND CHAT
• Beratungsanfragen sind für Lernende und Eltern kostenlos
• Sobald die Lehrkraft zusagt, öffnet sich der Chat
• Automatische Übersetzung: Nachrichten und Profiltexte in anderen Sprachen lesen Sie in Ihrer Sprache (8 Sprachen)

MUSIKKALENDER
• Wettbewerbe, Aufnahmeprüfungen und Konzerte im Überblick
• Stellenangebote und Vorsingen für Musikerinnen und Musiker
• Wöchentliche Klassik-News

FÜR LEHRKRÄFTE, MUSIKERINNEN UND MUSIKER
• Kostenlos als Profi registrieren und Lernende vor Ort und online erreichen
• Öffentliches Profil: Ihren Profil-Link in sozialen Medien teilen
• Unterrichtsinhalte, Zeiten und Preise vereinbaren Sie direkt mit Ihren Schülerinnen und Schülern

PUNKTE UND PRO+ (FÜR LEHRKRÄFTE)
• Mit Punkten nehmen Sie Beratungsanfragen an oder kontaktieren Lernende zuerst. Für Lernende bleibt alles kostenlos.
• Pro+ (monatlich oder jährlich): jeden Monat 150 Punkte und 20 % Bonus bei jedem Kauf
• Pro+ ist ein Abo mit automatischer Verlängerung. Die Zahlung erfolgt über Ihr Google Play-Konto. Das Abo verlängert sich automatisch, wenn es nicht mindestens 24 Stunden vor Ablauf gekündigt wird. Kündigen können Sie in Google Play unter Zahlungen & Abos > Abos.

SICHERHEIT
• Profile von Lehrkräften sind nur für Mitglieder sichtbar, außer die Lehrkraft macht ihr Profil öffentlich
• Melden- und Blockieren-Funktion in Chat und Profil
• Telefonnummer-Bestätigung für alle Mitglieder

welegato ist ein Dienst von Vicino Labs.
Nutzungsbedingungen: https://welegato.com/legal/terms/ · Datenschutz: https://welegato.com/legal/
```

### Play en-US 전체 설명 전문

```text
welegato connects music teachers and musicians with people who want to learn – children, teenagers and adults, in person or online.

FIND THE RIGHT TEACHER
• Search by field, city or major: voice, instruments, music theory, music coaching & accompaniment, musicians & ensembles, plus language tutoring
• Online lessons: find teachers from other countries too
• Profiles with education, experience and teaching languages
• Verified badge: education and career checked by us
• Requests: describe the lessons you are looking for and let teachers contact you

CONSULTATIONS AND CHAT
• Consultation requests are free for students and parents
• Once the teacher accepts, the chat opens
• Automatic translation: read messages and profiles written in other languages in your own (8 languages)

MUSIC CALENDAR
• Competitions, entrance exams and concerts at a glance
• Job openings and auditions for musicians
• Weekly classical music news

FOR TEACHERS AND MUSICIANS
• Register as a pro for free and reach students near you and online
• Public profile: share your profile link on social media
• Agree on content, times and prices directly with your students

POINTS AND PRO+ (FOR TEACHERS)
• Teachers use points to accept consultation requests or to contact students first. Everything stays free for students.
• Pro+ (monthly or yearly): 150 points every month and a 20% bonus on every top-up
• Pro+ is an auto-renewing subscription. Payment is charged to your Google Play account, and it renews automatically unless cancelled at least 24 hours before the end of the current period. Cancel in Google Play > Payments & subscriptions > Subscriptions.

SAFETY
• Teacher profiles are visible only to members unless the teacher makes them public
• Report and block in chat and on profiles
• Phone number verification for every member

welegato is a service by Vicino Labs.
Terms of Use: https://welegato.com/legal/terms/ · Privacy Policy: https://welegato.com/legal/
```

### Play ko-KR 전체 설명 전문

```text
위레가토(welegato)는 한국과 유럽의 음악 선생님·연주자와 배우고 싶은 분을 이어 주는 서비스예요. 직접 만나서도, 온라인으로도 레슨할 수 있어요.

이런 분께 좋아요
• 한국에서 음대 입시를 준비하는 학생: 우리 동네에서 입시 레슨 선생님과 반주자를 찾아요
• 한국에서 유럽 음대 유학을 준비하는 분: 유럽에서 공부하고 활동한 선생님께 입시곡·딕션·어학을 미리 배워요
• 유럽에서 공부하는 유학생: 가까운 곳에서 레슨 선생님·반주자·연습실을 찾아요
• 아이 레슨을 찾는 부모님, 취미로 음악을 다시 시작하는 어른
• 학생을 만나고 싶은 선생님·연주자

딱 맞는 선생님 찾기
• 한국 도시와 유럽 도시별로 찾기
• 분야: 성악, 악기, 음악이론, 반주·음악 코칭, 연주자·앙상블, 독일어·이탈리아어·영어 과외, 연습실, 통역·유럽 정착 도움
• 온라인 레슨: 한국에서도 유럽에 있는 선생님께 배울 수 있어요
• 학력·경력·레슨 가능한 언어가 나온 프로필
• 인증 배지: 학력과 경력을 저희가 확인했어요
• 찾아요 글: 원하는 레슨을 올려 두면 선생님이 먼저 연락해요

상담과 채팅
• 학생의 상담 요청은 무료예요
• 선생님이 수락하면 바로 채팅이 열려요
• 자동 번역: 독일어·이탈리아어 등 다른 언어로 쓴 메시지와 소개도 한국어로 읽을 수 있어요(8개 언어)

음악 일정과 소식
• 국내·유럽 음대 입시 마감·콩쿠르·공연 일정
• 극장·오케스트라·합창단 채용·오디션 공고
• 매주 나오는 클래식 소식

선생님·연주자라면
• 누구나 무료로 프로 사용자로 등록하고 한국과 유럽, 온라인에서 학생을 만나요
• 공개 프로필: 내 프로필 링크를 SNS에 공유
• 레슨 내용·시간·요금은 학생과 직접 정해요

포인트와 Pro+ (선생님용)
• 포인트로 상담 요청을 수락하거나 학생에게 먼저 연락해요. 학생은 계속 무료예요.
• Pro+ (월간·연간): 매달 150포인트, 충전할 때마다 20% 보너스
• Pro+는 자동 갱신 구독이에요. 결제는 Google Play 계정으로 되고, 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 가격으로 자동 갱신돼요. 해지는 Google Play > 결제 및 정기 결제 > 정기 결제에서 할 수 있어요.

안전
• 선생님 프로필은 회원에게만 보여요(선생님이 공개를 선택한 경우 제외)
• 채팅·프로필에서 신고·차단
• 모든 회원 휴대폰 인증

welegato는 Vicino Labs가 운영해요.
이용약관: https://welegato.com/legal/terms/ · 개인정보처리방침: https://welegato.com/legal/
```

## 2. 현재 문구 — Apple

> 2026-12-15 ASC 재조회로 확정된 현재값은 아래 「Apple 현재값 확정」 절이 기준입니다. 이 절에 남은 미확인 표시는 재조회 전 기록입니다.

아래는 2026-12-13 기록입니다. ASC 재조회로 확정한 현재값과 대조 결과는 「Apple 현재값 확정」 절에 있습니다.

- Apple de 가게: 버전 1.0.27, 이름(변경 기록) welegato: Musiklehrer finden, 릴리스 노트 첫 줄: - Benachrichtigungen lassen sich bei der Anmeldung mit einem Tippen einschalten – so erfahren Sie sofort, wenn eine Lehrkraft schreibt
- Apple kr 가게: 버전 1.0.27, 이름(변경 기록) 위레가토: 음악 레슨·선생님·연주자 찾기, 릴리스 노트 첫 줄: - 가입할 때 알림을 한 번에 켤 수 있어요. 선생님이 연락하면 바로 알려 드려요
- Apple gb 가게: 버전 1.0.27, 이름은 확정 절 참조, 릴리스 노트 첫 줄: - Turn on notifications in one tap when you sign up, so you hear right away when a teacher writes

### Apple de-DE (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: welegato: Musiklehrer finden (28자)
- 부제: Lehrkräfte & Korrepetition (26자)
- 키워드: Musikunterricht,Gesangsunterricht,Musikschule,Musiktheorie,Gesangslehrer,Klavier,Geige,Oper (91자)

설명 전문:

```text
welegato verbindet Musiklehrkräfte, Musikerinnen und Musiker mit allen, die Musik lernen möchten – Kinder, Jugendliche und Erwachsene, vor Ort oder online.

SO FINDEN SIE DIE PASSENDE LEHRKRAFT
• Suche nach Bereich, Stadt oder Hauptfach: Gesang, Instrument, Musiktheorie, Korrepetition & Begleitung, Musiker & Ensembles sowie Sprachunterricht
• Online-Unterricht: auch Lehrkräfte aus anderen Ländern finden
• Profile mit Ausbildung, Erfahrung und Unterrichtssprachen
• Verifizierungsabzeichen: Ausbildung und Werdegang wurden von uns geprüft
• Gesuche: Beschreiben Sie, welchen Unterricht Sie suchen – Lehrkräfte melden sich bei Ihnen

BERATUNG UND CHAT
• Beratungsanfragen sind für Lernende und Eltern kostenlos
• Sobald die Lehrkraft zusagt, öffnet sich der Chat
• Automatische Übersetzung: Nachrichten und Profiltexte in anderen Sprachen lesen Sie in Ihrer Sprache (8 Sprachen)

MUSIKKALENDER
• Wettbewerbe, Aufnahmeprüfungen und Konzerte im Überblick
• Stellenangebote und Vorsingen für Musikerinnen und Musiker
• Wöchentliche Klassik-News

FÜR LEHRKRÄFTE, MUSIKERINNEN UND MUSIKER
• Kostenlos als Profi registrieren und Lernende vor Ort und online erreichen
• Öffentliches Profil: Ihren Profil-Link in sozialen Medien teilen
• Unterrichtsinhalte, Zeiten und Preise vereinbaren Sie direkt mit Ihren Schülerinnen und Schülern

PUNKTE UND PRO+ (FÜR LEHRKRÄFTE)
• Mit Punkten nehmen Sie Beratungsanfragen an oder kontaktieren Lernende zuerst. Für Lernende bleibt alles kostenlos.
• Pro+ (monatlich oder jährlich): jeden Monat 150 Punkte und 20 % Bonus bei jedem Kauf
• Pro+ ist ein Abo mit automatischer Verlängerung. Die Zahlung erfolgt über Ihren Apple Account. Das Abo verlängert sich automatisch, wenn es nicht mindestens 24 Stunden vor Ablauf gekündigt wird. Kündigen können Sie in den Einstellungen > Apple Account > Abonnements.

SICHERHEIT
• Profile von Lehrkräften sind nur für Mitglieder sichtbar, außer die Lehrkraft macht ihr Profil öffentlich
• Melden- und Blockieren-Funktion in Chat und Profil
• Telefonnummer-Bestätigung für alle Mitglieder

welegato ist ein Dienst von Vicino Labs.
Nutzungsbedingungen: https://welegato.com/legal/terms/ · Datenschutz: https://welegato.com/legal/
```

### Apple en-US (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: welegato: Find music teachers (29자)
- 부제: Music teachers & coaches (24자)
- 키워드: singing lessons,piano teacher,voice coach,accompanist,violin,cello,flute,music theory,opera,tutor (97자)

설명 전문:

```text
welegato connects music teachers and musicians with people who want to learn – children, teenagers and adults, in person or online.

FIND THE RIGHT TEACHER
• Search by field, city or major: voice, instruments, music theory, music coaching & accompaniment, musicians & ensembles, plus language tutoring
• Online lessons: find teachers from other countries too
• Profiles with education, experience and teaching languages
• Verified badge: education and career checked by us
• Requests: describe the lessons you are looking for and let teachers contact you

CONSULTATIONS AND CHAT
• Consultation requests are free for students and parents
• Once the teacher accepts, the chat opens
• Automatic translation: read messages and profiles written in other languages in your own (8 languages)

MUSIC CALENDAR
• Competitions, entrance exams and concerts at a glance
• Job openings and auditions for musicians
• Weekly classical music news

FOR TEACHERS AND MUSICIANS
• Register as a pro for free and reach students near you and online
• Public profile: share your profile link on social media
• Agree on content, times and prices directly with your students

POINTS AND PRO+ (FOR TEACHERS)
• Teachers use points to accept consultation requests or to contact students first. Everything stays free for students.
• Pro+ (monthly or yearly): 150 points every month and a 20% bonus on every top-up
• Pro+ is an auto-renewing subscription. Payment is charged to your Apple Account, and it renews automatically unless cancelled at least 24 hours before the end of the current period. Cancel in Settings > Apple Account > Subscriptions.

SAFETY
• Teacher profiles are visible only to members unless the teacher makes them public
• Report and block in chat and on profiles
• Phone number verification for every member

welegato is a service by Vicino Labs.
Terms of Use: https://welegato.com/legal/terms/ · Privacy Policy: https://welegato.com/legal/
```

### Apple ko (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: 위레가토: 음악 레슨·선생님·연주자 찾기 (22자)
- 부제: 한국·유럽 음악 레슨·선생님·연주자 찾기 유학 준비 (28자)
- 키워드: 성악레슨,피아노레슨,과외,음악학원,음악유학,독일유학,입시,바이올린,첼로,플루트,음악이론,레슨,유럽,성악,피아노,반주,오페라,음대,콩쿠르 (75자)

설명 전문:

```text
위레가토(welegato)는 한국과 유럽의 음악 선생님·연주자와 배우고 싶은 분을 이어 주는 서비스예요. 직접 만나서도, 온라인으로도 레슨할 수 있어요.

이런 분께 좋아요
• 한국에서 음대 입시를 준비하는 학생: 우리 동네에서 입시 레슨 선생님과 반주자를 찾아요
• 한국에서 유럽 음대 유학을 준비하는 분: 유럽에서 공부하고 활동한 선생님께 입시곡·딕션·어학을 미리 배워요
• 유럽에서 공부하는 유학생: 가까운 곳에서 레슨 선생님·반주자·연습실을 찾아요
• 아이 레슨을 찾는 부모님, 취미로 음악을 다시 시작하는 어른
• 학생을 만나고 싶은 선생님·연주자

딱 맞는 선생님 찾기
• 한국 도시와 유럽 도시별로 찾기
• 분야: 성악, 악기, 음악이론, 반주·음악 코칭, 연주자·앙상블, 독일어·이탈리아어·영어 과외, 연습실, 통역·유럽 정착 도움
• 온라인 레슨: 한국에서도 유럽에 있는 선생님께 배울 수 있어요
• 학력·경력·레슨 가능한 언어가 나온 프로필
• 인증 배지: 학력과 경력을 저희가 확인했어요
• 찾아요 글: 원하는 레슨을 올려 두면 선생님이 먼저 연락해요

상담과 채팅
• 학생의 상담 요청은 무료예요
• 선생님이 수락하면 바로 채팅이 열려요
• 자동 번역: 독일어·이탈리아어 등 다른 언어로 쓴 메시지와 소개도 한국어로 읽을 수 있어요(8개 언어)

음악 일정과 소식
• 국내·유럽 음대 입시 마감·콩쿠르·공연 일정
• 극장·오케스트라·합창단 채용·오디션 공고
• 매주 나오는 클래식 소식

선생님·연주자라면
• 누구나 무료로 프로 사용자로 등록하고 한국과 유럽, 온라인에서 학생을 만나요
• 공개 프로필: 내 프로필 링크를 SNS에 공유
• 레슨 내용·시간·요금은 학생과 직접 정해요

포인트와 Pro+ (선생님용)
• 포인트로 상담 요청을 수락하거나 학생에게 먼저 연락해요. 학생은 계속 무료예요.
• Pro+ (월간·연간): 매달 150포인트, 충전할 때마다 20% 보너스
• Pro+는 자동 갱신 구독이에요. 결제는 Apple 계정으로 되고, 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 가격으로 자동 갱신돼요. 해지는 설정 > Apple 계정 > 구독에서 할 수 있어요.

안전
• 선생님 프로필은 회원에게만 보여요(선생님이 공개를 선택한 경우 제외)
• 채팅·프로필에서 신고·차단
• 모든 회원 휴대폰 인증

welegato는 Vicino Labs가 운영해요.
이용약관: https://welegato.com/legal/terms/ · 개인정보처리방침: https://welegato.com/legal/
```

Apple 이탈리아어·프랑스어·스페인어 칸은 12-13 기록에도 없어요. en-GB 칸도 없어요.

## Apple 현재값 확정 (2026-12-15 ASC 재조회, 읽기만 함)

- App Store Connect 키를 새로 넣은 뒤 ASO Studio로 다시 읽었습니다. 스토어 글은 수정하지 않았습니다.
- Apple ID `6832262905`, 번들 `app.welegato.welegato`, appInfo 상태 `READY_FOR_SALE`, 최신 버전 `1.0.27` 상태 `READY_FOR_SALE` 플랫폼 `IOS`입니다.
- Apple 현지화 칸은 3개입니다: `de-DE`, `en-US`, `ko`. en-GB 칸은 없습니다.

| 언어 | 이름 (자) | 부제 (자) | 키워드 (자) | 홍보 문구 (자) | 설명 (자) |
|---|---|---|---:|---:|---:|
| de-DE | welegato: Musiklehrer finden (28) | Lehrkräfte & Korrepetition (26) | 91 | 0 | 2197 |
| en-US | welegato: Find music teachers (29) | Music teachers & coaches (24) | 97 | 0 | 1932 |
| ko | 위레가토: 음악 레슨·선생님·연주자 찾기 (22) | 한국·유럽 음악 레슨·선생님·연주자 찾기 유학 준비 (28) | 75 | 0 | 1253 |

### 2026-12-13 기록과 다른 곳

- `de-DE`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `en-US`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `ko`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.

### 언어별 현재값 전문

#### de-DE

- 이름 (28자): welegato: Musiklehrer finden
- 부제 (26자): Lehrkräfte & Korrepetition
- 키워드 (91자): `Musikunterricht,Gesangsunterricht,Musikschule,Musiktheorie,Gesangslehrer,Klavier,Geige,Oper`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (134자): - Benachrichtigungen lassen sich bei der Anmeldung mit einem Tippen einschalten – so erfahren Sie sofort, wenn eine Lehrkraft schreibt
- 마케팅 URL: https://welegato.com/
- 지원 URL: https://welegato.com/
- 설명 (2197자):

```text
welegato verbindet Musiklehrkräfte, Musikerinnen und Musiker mit allen, die Musik lernen möchten – Kinder, Jugendliche und Erwachsene, vor Ort oder online.

SO FINDEN SIE DIE PASSENDE LEHRKRAFT
• Suche nach Bereich, Stadt oder Hauptfach: Gesang, Instrument, Musiktheorie, Korrepetition & Begleitung, Musiker & Ensembles sowie Sprachunterricht
• Online-Unterricht: auch Lehrkräfte aus anderen Ländern finden
• Profile mit Ausbildung, Erfahrung und Unterrichtssprachen
• Verifizierungsabzeichen: Ausbildung und Werdegang wurden von uns geprüft
• Gesuche: Beschreiben Sie, welchen Unterricht Sie suchen – Lehrkräfte melden sich bei Ihnen

BERATUNG UND CHAT
• Beratungsanfragen sind für Lernende und Eltern kostenlos
• Sobald die Lehrkraft zusagt, öffnet sich der Chat
• Automatische Übersetzung: Nachrichten und Profiltexte in anderen Sprachen lesen Sie in Ihrer Sprache (8 Sprachen)

MUSIKKALENDER
• Wettbewerbe, Aufnahmeprüfungen und Konzerte im Überblick
• Stellenangebote und Vorsingen für Musikerinnen und Musiker
• Wöchentliche Klassik-News

FÜR LEHRKRÄFTE, MUSIKERINNEN UND MUSIKER
• Kostenlos als Profi registrieren und Lernende vor Ort und online erreichen
• Öffentliches Profil: Ihren Profil-Link in sozialen Medien teilen
• Unterrichtsinhalte, Zeiten und Preise vereinbaren Sie direkt mit Ihren Schülerinnen und Schülern

PUNKTE UND PRO+ (FÜR LEHRKRÄFTE)
• Mit Punkten nehmen Sie Beratungsanfragen an oder kontaktieren Lernende zuerst. Für Lernende bleibt alles kostenlos.
• Pro+ (monatlich oder jährlich): jeden Monat 150 Punkte und 20 % Bonus bei jedem Kauf
• Pro+ ist ein Abo mit automatischer Verlängerung. Die Zahlung erfolgt über Ihren Apple Account. Das Abo verlängert sich automatisch, wenn es nicht mindestens 24 Stunden vor Ablauf gekündigt wird. Kündigen können Sie in den Einstellungen > Apple Account > Abonnements.

SICHERHEIT
• Profile von Lehrkräften sind nur für Mitglieder sichtbar, außer die Lehrkraft macht ihr Profil öffentlich
• Melden- und Blockieren-Funktion in Chat und Profil
• Telefonnummer-Bestätigung für alle Mitglieder

welegato ist ein Dienst von Vicino Labs.
Nutzungsbedingungen: https://welegato.com/legal/terms/ · Datenschutz: https://welegato.com/legal/
```

#### en-US

- 이름 (29자): welegato: Find music teachers
- 부제 (24자): Music teachers & coaches
- 키워드 (97자): `singing lessons,piano teacher,voice coach,accompanist,violin,cello,flute,music theory,opera,tutor`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (97자): - Turn on notifications in one tap when you sign up, so you hear right away when a teacher writes
- 마케팅 URL: https://welegato.com/
- 지원 URL: https://welegato.com/
- 설명 (1932자):

```text
welegato connects music teachers and musicians with people who want to learn – children, teenagers and adults, in person or online.

FIND THE RIGHT TEACHER
• Search by field, city or major: voice, instruments, music theory, music coaching & accompaniment, musicians & ensembles, plus language tutoring
• Online lessons: find teachers from other countries too
• Profiles with education, experience and teaching languages
• Verified badge: education and career checked by us
• Requests: describe the lessons you are looking for and let teachers contact you

CONSULTATIONS AND CHAT
• Consultation requests are free for students and parents
• Once the teacher accepts, the chat opens
• Automatic translation: read messages and profiles written in other languages in your own (8 languages)

MUSIC CALENDAR
• Competitions, entrance exams and concerts at a glance
• Job openings and auditions for musicians
• Weekly classical music news

FOR TEACHERS AND MUSICIANS
• Register as a pro for free and reach students near you and online
• Public profile: share your profile link on social media
• Agree on content, times and prices directly with your students

POINTS AND PRO+ (FOR TEACHERS)
• Teachers use points to accept consultation requests or to contact students first. Everything stays free for students.
• Pro+ (monthly or yearly): 150 points every month and a 20% bonus on every top-up
• Pro+ is an auto-renewing subscription. Payment is charged to your Apple Account, and it renews automatically unless cancelled at least 24 hours before the end of the current period. Cancel in Settings > Apple Account > Subscriptions.

SAFETY
• Teacher profiles are visible only to members unless the teacher makes them public
• Report and block in chat and on profiles
• Phone number verification for every member

welegato is a service by Vicino Labs.
Terms of Use: https://welegato.com/legal/terms/ · Privacy Policy: https://welegato.com/legal/
```

#### ko

- 이름 (22자): 위레가토: 음악 레슨·선생님·연주자 찾기
- 부제 (28자): 한국·유럽 음악 레슨·선생님·연주자 찾기 유학 준비
- 키워드 (75자): `성악레슨,피아노레슨,과외,음악학원,음악유학,독일유학,입시,바이올린,첼로,플루트,음악이론,레슨,유럽,성악,피아노,반주,오페라,음대,콩쿠르`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (45자): - 가입할 때 알림을 한 번에 켤 수 있어요. 선생님이 연락하면 바로 알려 드려요
- 마케팅 URL: https://welegato.com/
- 지원 URL: https://welegato.com/
- 설명 (1253자):

```text
위레가토(welegato)는 한국과 유럽의 음악 선생님·연주자와 배우고 싶은 분을 이어 주는 서비스예요. 직접 만나서도, 온라인으로도 레슨할 수 있어요.

이런 분께 좋아요
• 한국에서 음대 입시를 준비하는 학생: 우리 동네에서 입시 레슨 선생님과 반주자를 찾아요
• 한국에서 유럽 음대 유학을 준비하는 분: 유럽에서 공부하고 활동한 선생님께 입시곡·딕션·어학을 미리 배워요
• 유럽에서 공부하는 유학생: 가까운 곳에서 레슨 선생님·반주자·연습실을 찾아요
• 아이 레슨을 찾는 부모님, 취미로 음악을 다시 시작하는 어른
• 학생을 만나고 싶은 선생님·연주자

딱 맞는 선생님 찾기
• 한국 도시와 유럽 도시별로 찾기
• 분야: 성악, 악기, 음악이론, 반주·음악 코칭, 연주자·앙상블, 독일어·이탈리아어·영어 과외, 연습실, 통역·유럽 정착 도움
• 온라인 레슨: 한국에서도 유럽에 있는 선생님께 배울 수 있어요
• 학력·경력·레슨 가능한 언어가 나온 프로필
• 인증 배지: 학력과 경력을 저희가 확인했어요
• 찾아요 글: 원하는 레슨을 올려 두면 선생님이 먼저 연락해요

상담과 채팅
• 학생의 상담 요청은 무료예요
• 선생님이 수락하면 바로 채팅이 열려요
• 자동 번역: 독일어·이탈리아어 등 다른 언어로 쓴 메시지와 소개도 한국어로 읽을 수 있어요(8개 언어)

음악 일정과 소식
• 국내·유럽 음대 입시 마감·콩쿠르·공연 일정
• 극장·오케스트라·합창단 채용·오디션 공고
• 매주 나오는 클래식 소식

선생님·연주자라면
• 누구나 무료로 프로 사용자로 등록하고 한국과 유럽, 온라인에서 학생을 만나요
• 공개 프로필: 내 프로필 링크를 SNS에 공유
• 레슨 내용·시간·요금은 학생과 직접 정해요

포인트와 Pro+ (선생님용)
• 포인트로 상담 요청을 수락하거나 학생에게 먼저 연락해요. 학생은 계속 무료예요.
• Pro+ (월간·연간): 매달 150포인트, 충전할 때마다 20% 보너스
• Pro+는 자동 갱신 구독이에요. 결제는 Apple 계정으로 되고, 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 가격으로 자동 갱신돼요. 해지는 설정 > Apple 계정 > 구독에서 할 수 있어요.

안전
• 선생님 프로필은 회원에게만 보여요(선생님이 공개를 선택한 경우 제외)
• 채팅·프로필에서 신고·차단
• 모든 회원 휴대폰 인증

welegato는 Vicino Labs가 운영해요.
이용약관: https://welegato.com/legal/terms/ · 개인정보처리방침: https://welegato.com/legal/
```


## 3. 진단

- **빈 언어가 주시장부터 비어 있어요.** Play와 Apple 모두 독일어·영어·한국어뿐이에요. 이탈리아어·프랑스어·스페인어 칸이 없어서 그 나라 검색에 현지어로 등장하지 못해요. 이탈리아는 주시장이라 가장 먼저 채울 칸이에요.
- **en-GB 칸이 없어요.** 독일·오스트리아·이탈리아·프랑스·스페인·한국 가게가 함께 읽는 영어는 en-US가 아니라 en-GB예요. 지금은 그 두 번째 키워드 칸(100자)을 통째로 안 쓰고 있어요. 영국 가게도 en-GB만 읽어요.
- **한국어 이름이 길어요.** 「위레가토: 음악 레슨·선생님·연주자 찾기」(22자)는 핵심 말이 묻히고, 부제 「한국·유럽 음악 레슨·선생님·연주자 찾기 유학 준비」(28자)는 이름과 말이 거의 그대로 겹쳐요.
- **독일어 키워드가 악기명 단독이에요.** `Klavier,Geige`는 악기를 찾는 사람 말이고, 선생님을 찾는 사람은 `Klavierlehrer`라고 쳐요. 2차 수정본의 교체안을 유지해요.
- **한국어 키워드에 빈자리가 있어요.** 75자만 쓰고 있어요. 통역·유럽 정착처럼 한국 분들에게만 있는 분야가 빠져 있어요.
- **설명 첫 부분이 기능 나열로 시작해요.** 가까운 곳에서 선생님을 찾는다는 핵심과, 학생 상담이 무료라는 점, 매주 구인·오디션·콩쿠르 소식이 있다는 점이 첫 두 문단에 또렷하지 않아요.
- **영어 부제 `Music teachers & coaches`의 coaches**는 현지에서 성악 코치 쪽으로 읽혀 범위가 좁아 보여요. singing, piano, accompanists로 바꾸는 안을 유지해요.

## 4. 수정안

Play 제목은 Apple 이름과 같게 두는 기존 방식을 유지해요. en-GB는 en-US와 이름·부제·키워드를 다르게 잡았어요. 영국 철자(practise 동사, vocalises, bar)를 썼어요. 설명 첫 두 문단은 언어마다 쓴 글이에요. 12-13 설명문 수정본을 가져와 2026-12-15 포지셔닝 문장을 덧붙인 곳이 있어요.

| 언어 | Apple 이름 (30) | 부제 (30) | 키워드 (100) | Play 짧은 설명 (80) |
|---|---|---|---|---|
| ko | 위레가토: 음악 선생님 찾기 (15) | 성악·피아노 레슨, 반주자 (14) | 음악레슨,성악레슨,피아노레슨,과외,음악학원,음악유학,독일유학,입시,바이올린,첼로,플루트,음악이론,유럽,오페라,음대,콩쿠르,연주자,통역,유럽정착,온라인레슨 (85) | 유럽과 한국의 음악 선생님·반주자를 찾고, 자동 번역 채팅으로 상담하세요. (41) |
| en-US | welegato: Find Music Teachers (29) | Singing, piano, accompanists (28) | lessons,voice,coach,violin,cello,flute,theory,opera,tutor,online,classical,conservatory,europe,korea (100) | Find singing and piano teachers and accompanists, and chat in your language. (76) |
| en-GB | welegato: Teachers near you (27) | Voice, piano and accompanists (29) | accompanist,tuition,choir,ensemble,exam,grades,local,nearby,conservatoire,vocal,instrumental (92) | Find singing and piano teachers near you, and chat in your own language. (72) |
| de | welegato: Musiklehrer finden (28) | Lehrkräfte & Korrepetition (26) | Musikunterricht,Gesangsunterricht,Musikschule,Musiktheorie,Gesangslehrer,Klavierlehrer,Oper,Online (98) | Finden Sie die passende Lehrkraft, vor Ort oder online. Beratung kostenlos. (75) |
| it | welegato: insegnanti di musica (30) | Lezioni e accompagnatori (24) | maestro,canto,pianoforte,violino,teoria,opera,conservatorio,online,ripetizioni,coro,corea,europa (96) | Trova insegnanti di musica e accompagnatori in Europa e Corea. (62) |
| fr | welegato: cours de musique (26) | Chant, piano, accompagnateurs (29) | professeur,violon,violoncelle,flûte,solfège,opéra,conservatoire,chorale,théorie,corée,allemagne (95) | Trouvez professeurs de musique et accompagnateurs, traduction intégrée. (71) |
| es | welegato: profesores de música (30) | Canto, piano, repertoristas (27) | clases,violín,violonchelo,flauta,teoría,ópera,conservatorio,online,coro,particulares,corea (90) | Profesores y repertoristas en Europa y Corea, con chat traducido. (65) |

바꾼 곳: 한국어 부제에서 이름과 겹치던 말을 빼고, 키워드에 통역·유럽정착을 넣었어요. 영어 부제를 coaches에서 singing, piano, accompanists로 바꿨어요. 독일어 짧은 설명에 passende Lehrkraft, vor Ort oder online 표현을 넣고 학생 상담 무료를 남겼어요. en-GB를 새로 만들었고, 러시아어·중국어 칸은 서비스 지역 때문에 만들지 않는 안이에요.

### 설명문 첫 두 문단 수정안

#### ko

위레가토는 한국과 유럽의 음악 선생님, 반주자, 연주자와 배우고 싶은 분을 이어 주는 서비스예요. 한국에서 음대 입시를 준비하는 학생은 가까운 곳에서 입시 레슨 선생님과 반주자를 찾을 수 있고, 유럽 유학을 준비하는 분은 유럽에서 공부하고 활동한 선생님께 입시곡과 딕션을 미리 배울 수 있어요. 유럽에서 공부하는 유학생도 가까운 곳에서 레슨 선생님과 반주자, 연습실을 찾을 수 있어요. 직접 만나서 배우는 레슨과 온라인 레슨 모두 가능해요.

선생님은 한국 도시와 유럽 도시별로 찾을 수 있고, 성악과 악기, 음악이론, 반주, 독일어·이탈리아어·영어 과외까지 분야가 나눠져 있어요. 프로필에는 학력과 경력, 레슨 가능한 언어가 나오고, 확인을 마친 분께는 인증 배지가 붙어요. 학생의 상담 요청은 무료이고, 선생님이 수락하면 바로 채팅이 열려요. 다른 언어로 쓴 메시지도 자동으로 번역돼서 한국어로 읽을 수 있어, 말이 달라서 상담을 망설일 일이 줄어요. 매주 올라오는 구인·오디션·콩쿠르 소식도 앱에서 볼 수 있고, 한국 분들을 위한 통역과 유럽 정착 도움, 독일어·영어·이탈리아어 수업 분야도 있어요.

#### en-US

welegato helps you find music teachers, accompanists, and fellow musicians across Europe and Korea. Search by field, city, or major — voice, instruments, music theory, coaching and accompaniment — and browse profiles with education, experience, and teaching languages. Verified badges mean we've checked a teacher's background, and you can post a request and let teachers come to you.

Consultations are free for students and parents. Once a teacher accepts, chat opens with automatic translation in eight languages, so a Korean student can message a German teacher in Korean and be understood. A built-in music calendar tracks competitions, entrance exams, concerts, auditions, and job openings, so you never miss a deadline that matters. Weekly job, audition and competition listings are in the app too, and for Korean members there are interpretation and help settling in Europe, plus German, English and Italian language lessons.

#### en-GB

welegato helps you find music teachers, accompanists, and fellow musicians across Europe and Korea. Search by field, city, or major — voice, instruments, music theory, coaching and accompaniment — and browse profiles with education, experience, and teaching languages. Verified badges mean we've checked a teacher's background, and you can post a request and let teachers come to you.

Consultations are free for students and parents. Once a teacher accepts, chat opens with automatic translation in eight languages, so a Korean student can message a German teacher in Korean and be understood. A built-in music calendar tracks competitions, entrance exams, concerts, auditions, and job openings, so you never miss a deadline that matters. Weekly job, audition and competition listings are in the app too, and for Korean members there are interpretation and help settling in Europe, plus German, English and Italian language lessons.

#### de

welegato bringt Sie mit Musiklehrkräften, Korrepetitorinnen und Korrepetitoren sowie Musikerinnen und Musikern in Europa und Korea zusammen – vor Ort oder online, für Kinder, Jugendliche und Erwachsene. Suchen Sie nach Bereich, Stadt oder Hauptfach, von Gesang und Instrument über Musiktheorie bis zu Korrepetition und Begleitung.

In den Profilen sehen Sie Ausbildung, Erfahrung und Unterrichtssprachen; ein Verifizierungsabzeichen zeigt, was wir geprüft haben. Beratungsanfragen sind für Lernende und Eltern kostenlos, und sobald die Lehrkraft zusagt, öffnet sich der Chat – mit automatischer Übersetzung in acht Sprachen, damit Sie auch mit Lehrkräften aus anderen Ländern schreiben können. Dazu kommen wöchentliche Hinweise auf Stellen, Vorsingen und Wettbewerbe. Für Lernende aus Südkorea gibt es außerdem Dolmetschen und Hilfe beim Ankommen in Europa.

#### it

welegato ti aiuta a trovare insegnanti di musica e musicisti in Europa e in Corea, per lezioni in presenza o online. Cerchi per materia, città o strumento — canto, pianoforte, teoria, pianisti accompagnatori — e nei profili trovi formazione, esperienza e lingue di insegnamento, con un segno di verifica per chi è stato controllato.

La richiesta di consulenza è gratuita: quando l'insegnante accetta, si apre la chat e i messaggi vengono tradotti automaticamente, così puoi scrivere nella tua lingua. Se preferisci, descrivi la lezione che cerchi e lascia che siano gli insegnanti a contattarti. Nel calendario trovi anche concorsi, ammissioni e audizioni. Ogni settimana trovi anche annunci di lavoro, audizioni e concorsi. Per chi viene dalla Corea del Sud ci sono interpreti e aiuto per stabilirsi in Europa.

#### fr

welegato vous aide à trouver des professeurs de musique et des musiciens en Europe et en Corée, en présentiel ou en ligne. Cherchez par discipline, ville ou instrument — chant, piano, théorie, chefs de chant et pianistes accompagnateurs — et consultez les profils : formation, expérience et langues d'enseignement, avec un badge de vérification pour les profils contrôlés.

La demande de consultation est gratuite : quand le professeur accepte, la messagerie s'ouvre et les messages sont traduits automatiquement, vous écrivez donc dans votre langue. Vous pouvez aussi décrire le cours que vous cherchez et laisser les professeurs vous contacter. Un calendrier rassemble concours, admissions et auditions. Chaque semaine, vous y trouvez aussi des offres d'emploi, des auditions et des concours. Pour les membres coréens, il y a l'interprétation et l'aide à l'installation en Europe.

#### es

welegato te ayuda a encontrar profesores de música y músicos en Europa y Corea, presencial u online. Busca por especialidad, ciudad o instrumento —canto, piano, teoría, repertoristas y pianistas acompañantes— y consulta los perfiles: formación, experiencia e idiomas de clase, con distintivo de verificación en los perfiles comprobados.

La solicitud de consulta es gratuita: cuando el profesor acepta, se abre el chat y los mensajes se traducen automáticamente, así escribes en tu idioma. También puedes describir la clase que buscas y dejar que los profesores te contacten. Un calendario reúne concursos, pruebas de acceso y audiciones. Cada semana también hay ofertas de trabajo, audiciones y concursos. Para los miembros coreanos hay interpretación y ayuda para establecerse en Europa.

### 전체 설명 방향

첫 두 문단(아래 수정안) 다음에는 분야와 도시로 찾는 법, 프로필에서 보는 것(학력·경력·레슨 언어·인증 배지), 상담 요청부터 채팅이 열리기까지의 순서, 자동 번역이 되는 범위, 매주 구인·오디션·콩쿠르 소식을 어디서 보는지, 선생님·연주자로 등록하는 법, 포인트와 Pro+ 조건, 안전 기능(회원 전용 프로필, 신고·차단, 전화번호 확인) 순서로 이어 가면 돼요. 학생 상담이 무료라는 말은 첫 문단과 포인트 설명 두 곳에 자연스럽게 들어가게 해요. 한국 분들을 위한 통역·유럽 정착 도움과 외국어 수업 분야는 한국어 설명에 따로 문단을 두고, 다른 언어 설명에서는 한 문장만 언급해요. 가격과 포인트 수치는 현재 설명에 있는 것만 쓰고, 바뀌면 설명도 같이 바꿔야 해요.

## 5. 클로드와 정할 것

- en-GB 키워드에 독일어·한국어 좁은 말을 섞을지. 이 파일은 순수 영어안으로 뒀고, 섞는 실험은 렛지 한 앱에서 먼저 하는 안을 렛지 파일에 적어 뒀어요.
- 이탈리아어·프랑스어·스페인어 칸을 한 번에 열지, 이탈리아어부터 열지. 스크린샷 현지화까지 같이 할지도 정해야 해요.
- 영어 이름을 en-US와 en-GB에서 다르게 가져갈지. 이 안은 en-GB를 `Teachers near you`로 바꿔 가까운 선생님 찾기를 앞세웠어요. 브랜드 일관성을 택하면 en-US와 같은 이름으로 되돌리고 키워드만 다르게 하면 돼요.
- 러시아어·중국어 스토어 칸을 만들지 않을지 확정. 서비스 지역이 유럽·한국이라 만들지 않는 쪽을 제안해요.
- Apple 현재값은 「Apple 현재값 확정」 절 기준입니다. 수정안과 겹치는 말을 적용 전에 다시 정리할 것.
- 적용 순서와 재측정 시점. Play부터 바꾸고, Apple 이름·부제·키워드는 새 판 제출에 묶는 기존 제안이 있어요. 바꾼 뒤 7일·28일에 같은 검색어로 다시 재는 안도 있었어요.


## 부록. Apple 공개 스토어 현재값 대조 (2026-12-15 ASO Studio 공개 자료)
ASC 재조회로 부제와 키워드까지 확정했습니다. 확정값은 「Apple 현재값 확정」 절을 보십시오. 아래는 공개 스토어 이름과 설명 대조 기록입니다.
### de — welegato: Musiklehrer finden (설명 2197자)

```text
welegato verbindet Musiklehrkräfte, Musikerinnen und Musiker mit allen, die Musik lernen möchten – Kinder, Jugendliche und Erwachsene, vor Ort oder online.

SO FINDEN SIE DIE PASSENDE LEHRKRAFT
• Suche nach Bereich, Stadt oder Hauptfach: Gesang, Instrument, Musiktheorie, Korrepetition & Begleitung, Musiker & Ensembles sowie Sprachunterricht
• Online-Unterricht: auch Lehrkräfte aus anderen Ländern finden
• Profile mit Ausbildung, Erfahrung und Unterrichtssprachen
• Verifizierungsabzeichen: Ausbildung und Werdegang wurden von uns geprüft
• Gesuche: Beschreiben Sie, welchen Unterricht Sie suchen – Lehrkräfte melden sich bei Ihnen

BERATUNG UND CHAT
• Beratungsanfragen sind für Lernende und Eltern kostenlos
• Sobald die Lehrkraft zusagt, öffnet sich der Chat
• Automatische Übersetzung: Nachrichten und Profiltexte in anderen Sprachen lesen Sie in Ihrer Sprache (8 Sprachen)

MUSIKKALENDER
• Wettbewerbe, Aufnahmeprüfungen und Konzerte im Überblick
• Stellenangebote und Vorsingen für Musikerinnen und Musiker
• Wöchentliche Klassik-News

FÜR LEHRKRÄFTE, MUSIKERINNEN UND MUSIKER
• Kostenlos als Profi registrieren und Lernende vor Ort und online erreichen
• Öffentliches Profil: Ihren Profil-Link in sozialen Medien teilen
• Unterrichtsinhalte, Zeiten und Preise vereinbaren Sie direkt mit Ihren Schülerinnen und Schülern

PUNKTE UND PRO+ (FÜR LEHRKRÄFTE)
• Mit Punkten nehmen Sie Beratungsanfragen an oder kontaktieren Lernende zuerst. Für Lernende bleibt alles kostenlos.
• Pro+ (monatlich oder jährlich): jeden Monat 150 Punkte und 20 % Bonus bei jedem Kauf
• Pro+ ist ein Abo mit automatischer Verlängerung. Die Zahlung erfolgt über Ihren Apple Account. Das Abo verlängert sich automatisch, wenn es nicht mindestens 24 Stunden vor Ablauf gekündigt wird. Kündigen können Sie in den Einstellungen > Apple Account > Abonnements.

SICHERHEIT
• Profile von Lehrkräften sind nur für Mitglieder sichtbar, außer die Lehrkraft macht ihr Profil öffentlich
• Melden- und Blockieren-Funktion in Chat und Profil
• Telefonnummer-Bestätigung für alle Mitglieder

welegato ist ein Dienst von Vicino Labs.
Nutzungsbedingungen: https://welegato.com/legal/terms/ · Datenschutz: https://welegato.com/legal/
```
### kr — 위레가토: 음악 레슨·선생님·연주자 찾기 (설명 1253자)

```text
위레가토(welegato)는 한국과 유럽의 음악 선생님·연주자와 배우고 싶은 분을 이어 주는 서비스예요. 직접 만나서도, 온라인으로도 레슨할 수 있어요.

이런 분께 좋아요
• 한국에서 음대 입시를 준비하는 학생: 우리 동네에서 입시 레슨 선생님과 반주자를 찾아요
• 한국에서 유럽 음대 유학을 준비하는 분: 유럽에서 공부하고 활동한 선생님께 입시곡·딕션·어학을 미리 배워요
• 유럽에서 공부하는 유학생: 가까운 곳에서 레슨 선생님·반주자·연습실을 찾아요
• 아이 레슨을 찾는 부모님, 취미로 음악을 다시 시작하는 어른
• 학생을 만나고 싶은 선생님·연주자

딱 맞는 선생님 찾기
• 한국 도시와 유럽 도시별로 찾기
• 분야: 성악, 악기, 음악이론, 반주·음악 코칭, 연주자·앙상블, 독일어·이탈리아어·영어 과외, 연습실, 통역·유럽 정착 도움
• 온라인 레슨: 한국에서도 유럽에 있는 선생님께 배울 수 있어요
• 학력·경력·레슨 가능한 언어가 나온 프로필
• 인증 배지: 학력과 경력을 저희가 확인했어요
• 찾아요 글: 원하는 레슨을 올려 두면 선생님이 먼저 연락해요

상담과 채팅
• 학생의 상담 요청은 무료예요
• 선생님이 수락하면 바로 채팅이 열려요
• 자동 번역: 독일어·이탈리아어 등 다른 언어로 쓴 메시지와 소개도 한국어로 읽을 수 있어요(8개 언어)

음악 일정과 소식
• 국내·유럽 음대 입시 마감·콩쿠르·공연 일정
• 극장·오케스트라·합창단 채용·오디션 공고
• 매주 나오는 클래식 소식

선생님·연주자라면
• 누구나 무료로 프로 사용자로 등록하고 한국과 유럽, 온라인에서 학생을 만나요
• 공개 프로필: 내 프로필 링크를 SNS에 공유
• 레슨 내용·시간·요금은 학생과 직접 정해요

포인트와 Pro+ (선생님용)
• 포인트로 상담 요청을 수락하거나 학생에게 먼저 연락해요. 학생은 계속 무료예요.
• Pro+ (월간·연간): 매달 150포인트, 충전할 때마다 20% 보너스
• Pro+는 자동 갱신 구독이에요. 결제는 Apple 계정으로 되고, 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 가격으로 자동 갱신돼요. 해지는 설정 > Apple 계정 > 구독에서 할 수 있어요.

안전
• 선생님 프로필은 회원에게만 보여요(선생님이 공개를 선택한 경우 제외)
• 채팅·프로필에서 신고·차단
• 모든 회원 휴대폰 인증

welegato는 Vicino Labs가 운영해요.
이용약관: https://welegato.com/legal/terms/ · 개인정보처리방침: https://welegato.com/legal/
```
### gb — welegato: Find music teachers (설명 1932자)

```text
welegato connects music teachers and musicians with people who want to learn – children, teenagers and adults, in person or online.

FIND THE RIGHT TEACHER
• Search by field, city or major: voice, instruments, music theory, music coaching & accompaniment, musicians & ensembles, plus language tutoring
• Online lessons: find teachers from other countries too
• Profiles with education, experience and teaching languages
• Verified badge: education and career checked by us
• Requests: describe the lessons you are looking for and let teachers contact you

CONSULTATIONS AND CHAT
• Consultation requests are free for students and parents
• Once the teacher accepts, the chat opens
• Automatic translation: read messages and profiles written in other languages in your own (8 languages)

MUSIC CALENDAR
• Competitions, entrance exams and concerts at a glance
• Job openings and auditions for musicians
• Weekly classical music news

FOR TEACHERS AND MUSICIANS
• Register as a pro for free and reach students near you and online
• Public profile: share your profile link on social media
• Agree on content, times and prices directly with your students

POINTS AND PRO+ (FOR TEACHERS)
• Teachers use points to accept consultation requests or to contact students first. Everything stays free for students.
• Pro+ (monthly or yearly): 150 points every month and a 20% bonus on every top-up
• Pro+ is an auto-renewing subscription. Payment is charged to your Apple Account, and it renews automatically unless cancelled at least 24 hours before the end of the current period. Cancel in Settings > Apple Account > Subscriptions.

SAFETY
• Teacher profiles are visible only to members unless the teacher makes them public
• Report and block in chat and on profiles
• Phone number verification for every member

welegato is a service by Vicino Labs.
Terms of Use: https://welegato.com/legal/terms/ · Privacy Policy: https://welegato.com/legal/
```


## ASO Studio 키워드 자료 (2026-12-15 추출)
무료 체험 기간에 ASO Studio에서 읽기만 해서 뽑은 자료입니다. 스토어 글은 바꾸지 않았습니다. 수요·난이도·기회는 0부터 100까지의 상대 지수이며 월 검색수가 아닙니다. 수요가 비어 있으면 그날 읽지 못한 것이지 검색이 없다는 뜻이 아닙니다. 순위는 추출 시점 기준입니다.

### Apple 검색어 수요와 난이도

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| musiklehrer | 52 | 15 | 66 | 4 | 23 |
| gesangsunterricht | 76 | 22 | 77 | 28 | 34 |
| klavierlehrer | 13 | 49 | 26 | 0 | 179 |
| musikunterricht | 4 | 17 | 18 | 24 | 42 |
| gesangslehrer | 1 | 7 | 10 | 2 | 3 |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| 음악 레슨 | 13 | 31 | 30 | 20 | 187 |
| 성악 레슨 | 3 | 7 | 17 | 5 | 38 |
| 피아노 레슨 | 64 | 39 | 62 | 0 | 180 |
| 반주자 | 1 | 3 | 10 | 0 | 5 |
| 음악 선생님 | 6 | 18 | 22 | 5 | 79 |
| 성악 선생님 | 2 | 4 | 14 | 2 | 14 |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| lezioni di canto | 81 | 49 | 64 | 0 | 168 |
| insegnante di musica | 7 | 18 | 24 | 0 | 87 |
| lezioni di pianoforte | 12 | 45 | 26 | 0 | 175 |
| accompagnatore | 2 | 6 | 14 | 0 | 12 |
| insegnante di canto | 2 | 5 | 14 | 0 | 19 |

### Google Play 검색어 수요와 난이도, 상위 앱

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| musiklehrer | 10 | 미확인 | 미확인 | 1 | 1. welegato: Find music teachers, 2. Yousician: Learn & Play Guitar, 3. Musikschule.GES Musik erleben!, 4. tonestro - Music Lessons, 5. Rhythm Trainer |
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |
| klavierlehrer | 14 | 61 | 23 | 0 | 1. Simply Piano: Learn Piano Fast, 2. Piano Academy - Learn Piano, 3. Piano by Yousician, 4. flowkey: Learn piano, 5. Perfect Piano |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 음악 레슨 | 76 | 미확인 | 미확인 | 0 | 1. Musora: The Music Lessons App, 2. AKBONARA (Sheet Music/Score), 3. flowkey: Learn piano, 4. Suno - AI Music & Songs Maker, 5. Skoove: Learn Piano |
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |
| 피아노 레슨 | 64 | 미확인 | 미확인 | 0 | 1. Skoove: Learn Piano, 2. flowkey: Learn piano, 3. Simply Piano: Learn Piano Fast, 4. PianoKiwis: AI Piano Practice, 5. Piano Marvel |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| lezioni di canto | 19 | 미확인 | 미확인 | 0 | 1. Learn to Sing - Sing Sharp, 2. Singing Lessons: Learn to Sing, 3. Riyaz: Practice, Learn to Sing, 4. Simply Sing: My Singing App, 5. Sight Singing Pro - Solfege |
| insegnante di musica | 14 | 미확인 | 미확인 | 0 | 1. BandLab – Music Making Studio, 2. Yousician: Learn & Play Guitar, 3. Simply Read Notes, 4. Groovepad - Music Maker, 5. Stingray Music - 100s of DJs |
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |

### 지금 순위가 잡힌 검색어

#### Apple 독일 (de)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 독일 (de)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| musiklehrer | 1 | 10 | 미확인 | 미확인 |
| welegato | 1 | 미확인 | 미확인 | 미확인 |

#### Apple 한국 (kr)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| welegato | 1 | 3 | 11 | 16 |
| 연주자 찾기 | 1 | 2 | 24 | 12 |
| 레슨 선생님 | 6 | 8 | 24 | 25 |
| music teacher | 12 | 42 | 26 | 56 |
| 유럽 음악 | 17 | 10 | 39 | 25 |
| 음악 레슨 | 20 | 11 | 31 | 28 |
| 음악 찾기 | 75 | 71 | 17 | 77 |
| 음악 이론 | 78 | 62 | 27 | 67 |

수요는 있는데 순위가 없는 검색어: 선생님 (수요 49, 난이도 53, 기회 48), 독일어 이탈리아어 (수요 11, 난이도 40, 기회 26)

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
