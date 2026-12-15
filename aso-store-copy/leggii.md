# 렛지 Leggii — 스토어 문구 현황과 수정안 (2026-12-15, 직접 수정 안 함)

클로드 인수인계용 파일이에요. 스토어를 직접 고친 것은 없어요. 현재 문구는 있는 그대로 옮겼고, 수정안은 제안이에요.

## 상태 요약

- Google Play 패키지: `com.vicinolabs.leggii`, 기본 언어 en-US, 등록 언어 en-US, de-DE, ko-KR (3개). 아래 1장의 Play 문구는 2026-12-15에 읽은 현재값이에요.
- Apple 앱 ID: 6832925566. 공개 자료(de·kr·gb)에서 확인한 것은 버전과 릴리스 노트, 이름 변경 기록뿐이에요.
- Apple 현재값 확정: 2026-12-15 ASC 재조회로 이름, 부제, 키워드, 홍보 문구, 설명 전문을 확인했습니다. 현지화 칸은 3개(de-DE, en-US, ko)이고 en-GB 칸은 없습니다. 확정값과 2026-12-13 기록과 다른 곳은 아래 「Apple 현재값 확정」 절이 기준입니다.
- 서비스 지역: 중국을 빼고 전 세계에서 팔려요. 중국어 간체 칸은 중국 가게용이 아니라 미국 등 다른 가게가 함께 읽는 칸과 중국 밖 중국어 사용자를 위한 것이에요.
- 글자수 제한: 이름·부제·Play 제목 30자, 키워드 100자, Play 짧은 설명 80자. 수정안 글자수는 모두 Python으로 셌어요.
- 수정안 규칙: 언어마다 현지에서 쓴 글처럼 쓰고, 번역투와 줄표 남발, 부풀린 형용사, 대칭 슬로건, 세 개 나열을 피했어요. 한국어는 해요체에 이름에서 띄어쓰기(악보 앱, 악보 편집), 붙인 형태는 키워드에서만 써요. 독일어는 Sie, Lee를 가리킬 때 Opernsänger, Studierende, Südkorea를 쓰고 습관적인 콜론을 피했어요. 이탈리아어는 tu, 프랑스어는 vous, 스페인어는 tú(스페인 기준, 미국용 es-MX는 따로), 러시아어는 вы, 중국어는 중립 말투예요. 키워드는 쉼표만 쓰고 공백이 없으며 이름·부제 낱말을 되풀이하지 않았어요.
- 이전 수정안(`답-뮤즈-현지말투-2차수정본.md`, 설명문 첫부분 수정본 두 파일, 모두 2026-12-13)에서 아직 유효한 안은 그대로 가져왔고, 2026-12-15 포지셔닝에 맞춰 바꾼 곳은 4장에 표시했어요.

## 1. 현재 문구 — Google Play (2026-12-15 현재값)

| 언어 | 제목 | 제목 글자수 | 짧은 설명 | 짧은 설명 글자수 | 전체 설명 글자수 |
|---|---|---|---|---|---|
| en-US | Sheet Music Reader: Leggii | 26 | Scanner, page turner, pen notes. Free scores, IMSLP and AI lesson notes. | 72 | 2958 |
| de-DE | Musiknoten + Scanner: Leggii | 28 | Musiknoten scannen, umblättern, annotieren. Gratis-Noten, IMSLP und KI-Notizen. | 79 | 3192 |
| ko-KR | 악보앱 + 레슨·리허설 녹음, AI 분석 – 렛지악보 | 29 | 악보 스캔, 필기, 녹음 따라 자동 페이지 넘김. 무료 악보 3천 곡과 IMSLP, AI 레슨 분석까지. | 58 | 1651 |

### Play en-US 전체 설명 전문

```text
Leggii is a sheet music app for performers, teachers and students. Turn pages like paper, write like with a pencil, and record your lessons and rehearsals. AI sorts out what was said, with times and pages.

■ All your scores in one place
• Import PDF scores or scan paper music with the camera (tilted photos are straightened)
• Browse all, recently opened or by composer; favourites and folders
• Setlists for concerts and lessons
• Title and composer recognised automatically

■ Mark up scores like with a pencil
• Pen, highlighter, eraser, lasso to select and move; stylus support
• Stamps for dynamics, accidentals, articulation, fingering, repeats and D.C.

■ Record lessons and rehearsals
• One tap records while the score is open, and keeps going with the screen off
• Page turns are saved, so the score follows when you listen back
• Playback continues on other screens and in the background

■ AI lesson analysis
• Lesson notes: corrections, key points and homework, with times and pages
• Transcript: word for word, with translation
• Save the result as a PDF in My notes and write on it
• Runs only when you ask, and shows the AI analysis time it will use before it starts

■ Leggii cloud (Leggii Plus)
• Scores, ink, folders, setlists, My notes and recordings the same on your phone and tablet
• 10 GB, or the 50 GB plan
• Keep files you rarely open in the cloud only to free space on the device

■ IMSLP editions, by language
• Search a work and choose by publisher, text language, arranger and preview

■ Practice tools
• A metronome and a piano keyboard right on the score
• Two pages side by side on a tablet in landscape
• Night, sepia and dim reading looks
• Page turns by tap, and by Bluetooth pedal with Pro

■ Ask Leggii
• Ask "Where is my Tosca score?" or "Analyse today's recording" and get the answer with a button to do it

■ Plans
• Free: 5 scores, recordings up to 3 minutes, 5 photos per scan, 3 setlists, a small mark on new photo scans
• During the free trial: every Pro feature and 30 AI minutes
• Leggii Pro (one-time purchase, yours for life): all Pro features, no welegato banner
• Leggii Plus (auto-renewing, monthly or yearly): all Pro features, 5 hours of AI a month and the Leggii cloud
• AI analysis time top-ups of 5 or 15 hours (valid 12 months)
Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Payment is charged to your Google Play account. Manage or cancel them in Google Play > Payments & subscriptions > Subscriptions.

■ welegato ID (optional)
One ID shared with welegato. Signed in, your Pro, Plus and AI analysis time follow you to every device. Without signing in, all of Leggii's basic features still work.

Without the cloud, your scores, notes and recordings stay on your device.
Looking for a teacher or musicians to play with? Visit welegato.com.

Terms of use: https://vicinolabs.com/leggii/terms/
Privacy policy: https://vicinolabs.com/leggii/privacy/
```

### Play de-DE 전체 설명 전문

```text
Leggii ist eine Noten-App für Musikerinnen und Musiker, Lehrkräfte und Schüler. Blättern Sie wie auf Papier, schreiben Sie wie mit dem Bleistift und nehmen Sie Unterricht und Proben auf. Die KI fasst das Gesagte zusammen, mit Zeit und Seite.

■ Alle Noten an einem Ort
• PDF-Noten importieren oder Papiernoten mit der Kamera scannen (schiefe Fotos werden gerade gerichtet)
• Alle, zuletzt geöffnet oder nach Komponist; Favoriten und Ordner
• Setlists für Konzert und Unterricht
• Titel und Komponist werden automatisch erkannt

■ Notizen wie mit dem Bleistift
• Stift, Textmarker, Radierer, Lasso zum Auswählen und Verschieben; Eingabestift wird unterstützt
• Stempel für Dynamik, Vorzeichen, Artikulation, Fingersatz, Wiederholungen und D.C.

■ Unterricht und Proben aufnehmen
• Ein Tipp nimmt bei geöffneten Noten auf, auch bei ausgeschaltetem Bildschirm
• Das Umblättern wird mitgespeichert, beim Anhören blättern die Noten mit
• Die Wiedergabe läuft auf anderen Seiten und im Hintergrund weiter

■ KI-Unterrichtsanalyse
• Unterrichtsnotizen: Korrekturen, Kernpunkte und Hausaufgaben mit Zeit und Seite
• Mitschrift: Wort für Wort, mit Übersetzung
• Ergebnis als PDF in „Meine Notizen“ speichern und darauf schreiben
• Nur auf Ihren Wunsch; vor dem Start sehen Sie, wie viel KI-Analysezeit es braucht

■ Leggii Cloud (Leggii Plus)
• Noten, Notizen, Ordner, Setlists, Meine Notizen und Aufnahmen auf Smartphone und Tablet gleich
• 10 GB oder der 50-GB-Tarif
• Selten genutzte Dateien nur in der Cloud behalten und Platz sparen

■ IMSLP-Ausgaben nach Sprache
• Werk suchen und nach Verlag, Textsprache, Bearbeiter und Vorschau wählen

■ Hilfen beim Üben
• Metronom und Klaviertastatur direkt auf den Noten
• Zwei Seiten nebeneinander auf dem Tablet im Querformat
• Nacht-, Sepia- und gedimmte Ansicht
• Umblättern per Tippen, mit Pro auch per Bluetooth-Pedal

■ Leggii fragen
• Fragen Sie „Wo sind meine Tosca-Noten?“ oder „Analysiere die Aufnahme von heute“ und erhalten Sie die Antwort mit passender Schaltfläche

■ Tarife
• Kostenlos: 5 Noten, Aufnahmen bis 3 Minuten, 5 Fotos pro Scan, 3 Setlists, ein kleines Zeichen auf neuen Foto-Scans
• Während der Gratis-Testphase: alle Pro-Funktionen und 30 KI-Minuten
• Leggii Pro (einmaliger Kauf, dauerhaft): alle Pro-Funktionen, kein welegato-Banner
• Leggii Plus (automatisch verlängertes Abo, monatlich oder jährlich): alle Pro-Funktionen, 5 Std. KI im Monat und die Leggii Cloud
• KI-Analysezeit zum Aufladen: 5 oder 15 Stunden (12 Monate gültig)
Abos verlängern sich automatisch, wenn sie nicht spätestens 24 Stunden vor Ablauf gekündigt werden. Die Zahlung erfolgt über Ihr Google Play-Konto. Verwalten und kündigen können Sie sie in Google Play unter Zahlungen & Abos > Abos.

■ welegato-ID (freiwillig)
Eine ID, die Sie auch bei welegato nutzen. Angemeldet begleiten Sie Pro, Plus und KI-Analysezeit auf jedes Gerät. Ohne Anmeldung funktionieren alle Grundfunktionen von Leggii.

Ohne Cloud bleiben Noten, Notizen und Aufnahmen auf Ihrem Gerät.
Sie suchen eine Lehrkraft oder Mitspielende? Besuchen Sie welegato.com.

Nutzungsbedingungen: https://vicinolabs.com/leggii/terms/
Datenschutzerklärung: https://vicinolabs.com/leggii/privacy/
```

### Play ko-KR 전체 설명 전문

```text
렛지 악보는 연주자와 선생님, 학생을 위한 악보 앱입니다. 종이 악보처럼 넘기고 연필처럼 적고, 레슨과 리허설을 녹음해 두세요. AI 레슨 분석: 레슨 내용을 시간과 페이지별로 정리해 드립니다.

■ 모든 악보를 한곳에
• PDF 악보 가져오기, 카메라로 종이 악보 스캔 (삐뚤게 찍혀도 반듯하게)
• 전체 · 최근 본 악보 · 작곡가별 보기, 즐겨찾기, 폴더
• 셋리스트로 연주회·레슨 순서 정리
• 제목·작곡가 자동 인식

■ 연필처럼 쓰는 악보 필기
• 펜, 형광펜, 지우개, 올가미 선택·이동, 스타일러스 펜 지원
• 셈여림, 임시표, 아티큘레이션, 운지, 반복·D.C. 등 음악 기호 스탬프

■ 레슨·리허설 녹음
• 악보를 펼친 채 녹음 버튼 하나로 녹음, 화면을 꺼도 계속 녹음
• 넘긴 페이지가 함께 기록되어 다시 들을 때 악보가 따라 넘어감
• 다른 화면이나 백그라운드에서도 계속 재생

■ AI 레슨 분석
• 레슨 노트: 지적, 핵심, 숙제를 녹음 시간·페이지와 함께 정리
• 대화 받아 적기: 말 그대로 받아 적고 번역
• 결과를 PDF로 만들어 '개인 노트'에 보관하고 그 위에 필기
• 요청할 때만 분석하며, 시작 전에 사용할 AI 분석 시간을 보여 드립니다

■ 렛지 클라우드 (Leggii Plus)
• 악보, 필기, 폴더, 셋리스트, 개인 노트, 녹음을 휴대폰과 태블릿에서 똑같이
• 10GB, 또는 50GB 요금제
• 자주 안 보는 파일은 클라우드에만 두어 기기 용량 확보

■ IMSLP 판본을 언어별로
• 곡을 검색해 출판사, 가사 언어, 편곡자, 미리보기를 보고 골라 받기

■ 연습을 돕는 도구
• 악보 위에 띄우는 메트로놈과 피아노 건반
• 태블릿 가로 화면에서 두 쪽 보기
• 야간 · 세피아 · 어둡게 읽기 모드
• 화면 탭으로 페이지 넘기기, Pro에서는 블루투스 페달로도

■ 렛지에게 물어보기
• "토스카 악보 어디 있지?", "오늘 녹음 분석해 줘"처럼 물으면 바로 찾아 주고 실행 버튼까지

■ 요금제
• 무료: 악보 5곡, 녹음 한 번에 3분, 한 곡에 사진 5장, 연주목록 3개, 새 사진 스캔에 작은 표시
• 무료 체험 기간 동안: 모든 Pro 기능과 AI 30분
• Leggii Pro (한 번 구매, 평생 사용): 모든 Pro 기능, 위레가토 배너 없음
• Leggii Plus (월간·연간 자동 갱신 구독): Pro 기능 전체, 매월 AI 5시간, 렛지 클라우드
• AI 분석 시간 충전 5시간·15시간 (12개월 사용)
구독은 기간이 끝나기 24시간 전까지 해지하지 않으면 자동으로 갱신됩니다. 결제는 Google Play 계정으로 청구되며, 해지는 Google Play > 결제 및 정기 결제 > 정기 결제에서 할 수 있습니다.

■ 위레가토 통합 아이디 (선택)
위레가토(welegato)와 함께 쓰는 아이디입니다. 로그인하면 Pro, Plus, AI 분석 시간이 모든 기기에서 이어집니다. 로그인하지 않아도 렛지의 모든 기본 기능을 쓸 수 있습니다.

클라우드를 쓰지 않으면 악보와 필기, 녹음은 기기에만 저장됩니다.
레슨 선생님이나 함께할 연주자를 찾고 있다면 위레가토(welegato.com)를 만나 보세요.

이용약관: https://vicinolabs.com/leggii/terms/
개인정보 처리방침: https://vicinolabs.com/leggii/privacy/
```

## 2. 현재 문구 — Apple

> 2026-12-15 ASC 재조회로 확정된 현재값은 아래 「Apple 현재값 확정」 절이 기준입니다. 이 절에 남은 미확인 표시는 재조회 전 기록입니다.

아래는 2026-12-13 기록입니다. ASC 재조회로 확정한 현재값과 대조 결과는 「Apple 현재값 확정」 절에 있습니다.

- Apple de 가게: 버전 1.5.5, 이름(변경 기록) Musiknoten + Scanner: Leggii, 릴리스 노트 첫 줄: - Neues App-Symbol und Startbildschirm
- Apple kr 가게: 버전 1.5.5, 이름은 확정 절 참조, 릴리스 노트 첫 줄: - 새 앱 아이콘과 시작 화면
- Apple gb 가게: 버전 1.5.5, 이름(변경 기록) Sheet Music Reader: Leggii, 릴리스 노트 첫 줄: - New app icon and launch screen

### Apple de-DE (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: Musiknoten + Scanner: Leggii (28자)
- 부제: Noten umblättern & Aufnahme (27자)
- 키워드: PDF,Notizen,Metronom,Klaviernoten,IMSLP,Chor,Verein,Notenmappe,Blättern,Partitur,gratis,Pedal (93자)
- 홍보 문구: 3.494 freie Noten öffnen sich direkt in der App. Nach Komponist blättern, beim Quartett nur die eigene Stimme. Nehmen Sie auf: die Noten blättern mit.

설명 전문:

```text
Schon mal beim Umblättern aus dem Takt gekommen?

Ich bin Opernsänger. Hinter der Bühne bin ich vom Papier aufs Tablet umgestiegen, und irgendwann hat mir einiges gefehlt. Also habe ich Leggii selbst gemacht.

■ Alle Noten an einem Ort
• PDF-Noten importieren oder Papiernoten mit der Kamera scannen (schiefe Fotos werden gerade gerichtet)
• Alle, zuletzt geöffnet oder nach Komponist; Favoriten und Ordner
• Setlists für Konzert und Unterricht
• Titel und Komponist werden automatisch erkannt

■ 3.494 freie Noten in der App
• Nach Komponist blättern und sofort öffnen (Lieder, Streichquartette, mehr)
• Beim Streichquartett die Partitur oder nur die eigene Stimme
• Suchen, wie Sie es kennen: Tosca, op1, k387
• IMSLP am selben Ort: Ausgabe, Sprache des Textes, Bearbeiter, Vorschau
• Gemeinfreie Ausgaben von OpenScore und dem Mutopia-Projekt

■ Notizen wie mit dem Bleistift
• Stift, Textmarker, Radierer, Lasso zum Auswählen und Verschieben; Apple Pencil wird unterstützt
• Stempel für Dynamik, Vorzeichen, Artikulation, Fingersatz, Wiederholungen und D.C.

■ Unterricht und Proben aufnehmen
• Ein Tipp nimmt bei geöffneten Noten auf, auch bei ausgeschaltetem Bildschirm
• Das Umblättern wird mitgespeichert, beim Anhören blättern die Noten mit
• Die Wiedergabe läuft auf anderen Seiten und im Hintergrund weiter

■ KI-Unterrichtsanalyse
• Unterrichtsnotizen: Korrekturen, Kernpunkte und Hausaufgaben mit Zeit und Seite
• Mitschrift: Wort für Wort, mit Übersetzung
• Ergebnis als PDF in „Meine Notizen“ speichern und darauf schreiben
• Nur auf Ihren Wunsch; vor dem Start sehen Sie, wie viel KI-Analysezeit es braucht

■ Mit dem Handy am Tablet umblättern
• Im selben WLAN wird das Handy zur Fernbedienung
• Gemeinsam spielen: Tablets blättern zur selben Seite mit

■ Hilfen beim Üben
• Metronom, Klaviertastatur und Stoppuhr direkt auf den Noten
• Schwere Takte so oft wiederholen, wie Sie es einstellen
• Stempel und Lineal, und eine Stiftleiste dort, wo Ihre Hand ist
• Zwei Seiten nebeneinander auf dem iPad im Querformat
• Nacht-, Sepia- und gedimmte Ansicht
• Umblättern per Tippen, mit Pro auch per Bluetooth-Pedal

■ Leggii fragen
• Fragen Sie „Wo sind meine Tosca-Noten?“ oder „Analysiere die Aufnahme von heute“ und erhalten Sie die Antwort mit passender Schaltfläche

■ Leggii Cloud (Leggii Plus)
• Noten, Notizen, Ordner, Setlists, Meine Notizen und Aufnahmen auf iPhone und iPad gleich
• 10 GB oder der 50-GB-Tarif
• Selten genutzte Dateien nur in der Cloud behalten und Platz sparen

■ Tarife
• Kostenlos: 5 Noten, Aufnahmen bis 3 Minuten, 5 Fotos pro Scan, 3 Setlists, ein kleines Zeichen auf neuen Foto-Scans
• Während der Gratis-Testphase: alle Pro-Funktionen und 30 KI-Minuten
• Leggii Pro (einmaliger Kauf, dauerhaft): alle Pro-Funktionen, kein welegato-Banner
• Leggii Plus (automatisch verlängertes Abo, monatlich oder jährlich): alle Pro-Funktionen, 5 Std. KI im Monat und die Leggii Cloud
• KI-Analysezeit zum Aufladen: 5 oder 15 Stunden (12 Monate gültig)
Abos verlängern sich automatisch, wenn sie nicht spätestens 24 Stunden vor Ablauf gekündigt werden. Verwalten und kündigen können Sie sie in den Abo-Einstellungen Ihres Apple Accounts.

■ welegato-ID (freiwillig)
Eine ID, die Sie auch bei welegato nutzen. Angemeldet begleiten Sie Pro, Plus und KI-Analysezeit auf jedes Gerät. Ohne Anmeldung funktionieren alle Grundfunktionen von Leggii.

Ohne Cloud bleiben Noten, Notizen und Aufnahmen auf Ihrem Gerät.
Sie suchen eine Lehrkraft oder Mitspielende? Besuchen Sie welegato.com.

Nutzungsbedingungen: https://vicinolabs.com/leggii/terms/
Datenschutzerklärung: https://vicinolabs.com/leggii/privacy/
Apple-Standard-Lizenzvertrag (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

### Apple en-US (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: Sheet Music Reader: Leggii (26자)
- 부제: Scanner, page turner, recorder (30자)
- 키워드: pdf,annotate,practice,metronome,piano,imslp,page,choir,opera,violin,cello,flute,quartet,free,scan (97자)
- 홍보 문구: 3,494 free scores open right in the app. Browse by composer; for a string quartet take just your part. Record a lesson and the score turns with you.

설명 전문:

```text
Ever missed a beat turning the page?

I am an opera singer. Backstage I moved from paper to a tablet, and the longer I worked with it the more I missed. So I made Leggii myself.

■ All your scores in one place
• Import PDF scores or scan paper music with the camera (tilted photos are straightened)
• Browse all, recently opened or by composer; favourites and folders
• Setlists for concerts and lessons
• Title and composer recognised automatically

■ 3,494 free scores inside the app
• Browse by composer and open one straight away (lieder, string quartets, more)
• A string quartet comes as the full score, or just your part
• Search the way you know it: Tosca, op1, k387
• IMSLP in the same place: edition, language of the words, arranger, preview
• Public-domain editions from OpenScore and the Mutopia Project

■ Mark up scores like with a pencil
• Pen, highlighter, eraser, lasso to select and move; Apple Pencil support
• Stamps for dynamics, accidentals, articulation, fingering, repeats and D.C.

■ Record lessons and rehearsals
• One tap records while the score is open, and keeps going with the screen off
• Page turns are saved, so the score follows when you listen back
• Playback continues on other screens and in the background

■ AI lesson analysis
• Lesson notes: corrections, key points and homework, with times and pages
• Transcript: word for word, with translation
• Save the result as a PDF in My notes and write on it
• Runs only when you ask, and shows the AI analysis time it will use before it starts

■ Turn tablet pages from your phone
• On the same Wi-Fi your phone becomes the remote
• Play together: tablets follow each other to the same page

■ Practice tools
• A metronome, a piano keyboard and a stopwatch right on the score
• Repeat the hard bars as many times as you set
• Stamps and a ruler, and a pen bar you move where your hand is
• Two pages side by side on iPad in landscape
• Night, sepia and dim reading looks
• Page turns by tap, and by Bluetooth pedal with Pro

■ Ask Leggii
• Ask "Where is my Tosca score?" or "Analyse today's recording" and get the answer with a button to do it

■ Leggii cloud (Leggii Plus)
• Scores, ink, folders, setlists, My notes and recordings the same on your iPhone and iPad
• 10 GB, or the 50 GB plan
• Keep files you rarely open in the cloud only to free space on the device

■ Plans
• Free: 5 scores, recordings up to 3 minutes, 5 photos per scan, 3 setlists, a small mark on new photo scans
• During the free trial: every Pro feature and 30 AI minutes
• Leggii Pro (one-time purchase, yours for life): all Pro features, no welegato banner
• Leggii Plus (auto-renewing, monthly or yearly): all Pro features, 5 hours of AI a month and the Leggii cloud
• AI analysis time top-ups of 5 or 15 hours (valid 12 months)
Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Manage or cancel them in your Apple Account subscription settings.

■ welegato ID (optional)
One ID shared with welegato. Signed in, your Pro, Plus and AI analysis time follow you to every device. Without signing in, all of Leggii's basic features still work.

Without the cloud, your scores, notes and recordings stay on your device.
Looking for a teacher or musicians to play with? Visit welegato.com.

Terms of use: https://vicinolabs.com/leggii/terms/
Privacy policy: https://vicinolabs.com/leggii/privacy/
Apple standard licence agreement (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

### Apple ko (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: 악보앱 + 레슨·리허설 녹음, AI 분석 – 렛지악보 (29자)
- 부제: 악보 스캔, 필기, 녹음 따라 자동 페이지 넘김 (26자)
- 키워드: PDF,연습,노트,메트로놈,피아노,건반,클라우드,성악,반주,바이올린,합창,성가대,오페라,선생님,입시,음대,발페달,뷰어,무료악보,IMSLP,스캐너 (80자)
- 홍보 문구: 무료 악보 3,494곡이 앱 안에서 바로 열려요. 작곡가별로 펼쳐 보고, 현악 4중주는 내 파트만 받으세요. 레슨을 녹음하면 악보가 따라 넘어가고 AI가 정리해 줍니다.

설명 전문:

```text
연주하다가 악보 넘기느라 한 박자 놓친 적 있으세요?

저는 성악가예요. 무대 뒤에서 종이 악보를 넘기다가 태블릿으로 옮겨 봤는데, 아쉬운 데가 자꾸 보여서 이런 게 있으면 좋겠다 싶어 만들었습니다.

■ 모든 악보를 한곳에
• PDF 악보 가져오기, 카메라로 종이 악보 스캔 (삐뚤게 찍혀도 반듯하게)
• 전체 · 최근 본 악보 · 작곡가별 보기, 즐겨찾기, 폴더
• 셋리스트로 연주회·레슨 순서 정리
• 제목·작곡가 자동 인식

■ 무료 악보 3,494곡을 앱 안에서
• 작곡가별로 펼쳐 보고 바로 받기 (가곡 · 현악 4중주 · 그 밖에)
• 현악 4중주는 총보로, 또는 내 파트만
• 토스카, op1, k387처럼 아는 대로 찾기
• IMSLP도 같은 화면에서: 출판사, 가사 언어, 편곡자, 미리보기를 보고 고르기
• OpenScore와 무토피아의 저작권이 풀린 판본

■ 연필처럼 쓰는 악보 필기
• 펜, 형광펜, 지우개, 올가미 선택·이동, Apple Pencil 지원
• 셈여림, 임시표, 아티큘레이션, 운지, 반복·D.C. 등 음악 기호 스탬프

■ 레슨·리허설 녹음
• 악보를 펼친 채 녹음 버튼 하나로 녹음, 화면을 꺼도 계속 녹음
• 넘긴 페이지가 함께 기록되어 다시 들을 때 악보가 따라 넘어감
• 다른 화면이나 백그라운드에서도 계속 재생

■ AI 레슨 분석
• 레슨 노트: 지적, 핵심, 숙제를 녹음 시간·페이지와 함께 정리
• 대화 받아 적기: 말 그대로 받아 적고 번역
• 결과를 PDF로 만들어 '개인 노트'에 보관하고 그 위에 필기
• 요청할 때만 분석하며, 시작 전에 사용할 AI 분석 시간을 보여 드립니다

■ 폰으로 태블릿 악보 넘기기
• 같은 Wi-Fi에 있으면 폰이 리모컨이 됩니다
• 함께 넘기기: 태블릿끼리 같은 페이지로 따라 넘어갑니다

■ 연습을 돕는 도구
• 악보 위에 띄우는 메트로놈과 피아노 건반, 스톱워치
• 어려운 자리를 정해 둔 횟수만큼 되풀이
• 도장과 자, 손에 맞게 옮기는 펜 막대
• iPad 가로 화면에서 두 쪽 보기
• 야간 · 세피아 · 어둡게 읽기 모드
• 화면 탭으로 페이지 넘기기, Pro에서는 블루투스 페달로도

■ 렛지에게 물어보기
• "토스카 악보 어디 있지?", "오늘 녹음 분석해 줘"처럼 물으면 바로 찾아 주고 실행 버튼까지

■ 렛지 클라우드 (Leggii Plus)
• 악보, 필기, 폴더, 셋리스트, 개인 노트, 녹음을 iPhone과 iPad에서 똑같이
• 10GB, 또는 50GB 요금제
• 자주 안 보는 파일은 클라우드에만 두어 기기 용량 확보

■ 요금제
• 무료: 악보 5곡, 녹음 한 번에 3분, 한 곡에 사진 5장, 연주목록 3개, 새 사진 스캔에 작은 표시
• 무료 체험 기간 동안: 모든 Pro 기능과 AI 30분
• Leggii Pro (한 번 구매, 평생 사용): 모든 Pro 기능, 위레가토 배너 없음
• Leggii Plus (월간·연간 자동 갱신 구독): Pro 기능 전체, 매월 AI 5시간, 렛지 클라우드
• AI 분석 시간 충전 5시간·15시간 (12개월 사용)
구독은 기간이 끝나기 24시간 전까지 해지하지 않으면 자동으로 갱신됩니다. 결제와 해지는 Apple 계정의 구독 설정에서 할 수 있습니다.

■ 위레가토 통합 아이디 (선택)
위레가토(welegato)와 함께 쓰는 아이디입니다. 로그인하면 Pro, Plus, AI 분석 시간이 모든 기기에서 이어집니다. 로그인하지 않아도 렛지의 모든 기본 기능을 쓸 수 있습니다.

클라우드를 쓰지 않으면 악보와 필기, 녹음은 기기에만 저장됩니다.
레슨 선생님이나 함께할 연주자를 찾고 있다면 위레가토(welegato.com)를 만나 보세요.

이용약관: https://vicinolabs.com/leggii/terms/
개인정보 처리방침: https://vicinolabs.com/leggii/privacy/
Apple 표준 사용권 계약(EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

Apple 이탈리아어·프랑스어·스페인어·러시아어·중국어 칸은 12-13 기록에도 없어요. en-GB 칸도 없어요.

## Apple 현재값 확정 (2026-12-15 ASC 재조회, 읽기만 함)

- App Store Connect 키를 새로 넣은 뒤 ASO Studio로 다시 읽었습니다. 스토어 글은 수정하지 않았습니다.
- Apple ID `6832925566`, 번들 `com.vicinolabs.leggii`, appInfo 상태 `READY_FOR_SALE`, 최신 버전 `1.5.5` 상태 `READY_FOR_SALE` 플랫폼 `IOS`입니다.
- Apple 현지화 칸은 3개입니다: `de-DE`, `en-US`, `ko`. en-GB 칸은 없습니다.

| 언어 | 이름 (자) | 부제 (자) | 키워드 (자) | 홍보 문구 (자) | 설명 (자) |
|---|---|---|---:|---:|---:|
| de-DE | Musiknoten + Scanner: Leggii (28) | Noten umblättern & Aufnahme (27) | 93 | 150 | 3734 |
| en-US | Sheet Music Reader: Leggii (26) | Scanner, page turner, recorder (30) | 97 | 148 | 3506 |
| ko | 악보앱 + 레슨·리허설 녹음, AI 분석 – 렛지악보 (29) | 악보 스캔, 필기, 녹음 따라 자동 페이지 넘김 (26) | 80 | 94 | 1981 |

### 2026-12-13 기록과 다른 곳

- `de-DE`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `en-US`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `ko`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.

### 언어별 현재값 전문

#### de-DE

- 이름 (28자): Musiknoten + Scanner: Leggii
- 부제 (27자): Noten umblättern & Aufnahme
- 키워드 (93자): `PDF,Notizen,Metronom,Klaviernoten,IMSLP,Chor,Verein,Notenmappe,Blättern,Partitur,gratis,Pedal`
- 홍보 문구 (150자): 3.494 freie Noten öffnen sich direkt in der App. Nach Komponist blättern, beim Quartett nur die eigene Stimme. Nehmen Sie auf: die Noten blättern mit.
- 릴리스 노트 (1007자): - Neues App-Symbol und Startbildschirm
- Bibliothek: Regal mit Covern, Ordner in Ordnern
- Tablets: Seitenleiste mit Komponisten, Aufnahmen, Pedal und Gemeinsam spielen
- Kostenlose Noten: OpenScore, Mutopia und IMSLP in einer Suche
- Suche auch mit anderen Schreibweisen: Tosca, Zauberflöte, Erlkönig
- Streichquartette: nur die eigene Stimme laden
- Handy-Fernbedienung zum Umblättern am Tablet
- Gemeinsam spielen: Tablets blättern zusammen um
- Seiten wiederholen, Formen glätten, Lineal, Stiftleiste
- Zeichen neben der Seite, Textgröße, Stoppuhr
- Handy-Startseite: Regal mit Suche, Kamera und Plus, ⋯ für Liste oder Regal
- Bibliothekssuche: ein X löscht die Eingabe, und ohne Treffer steht es da
- Tablets: jede Gruppe der Seitenleiste in eigener Karte, Nach Komponist direkt unter Bibliothek
- Auftrittsmodus heißt jetzt einschalten, Exportieren heißt Teilen
- Die Testphase dauert 3 Tage
- Kostenlos nach der Testphase: 5 Noten, Aufnahmen bis 3 Minuten, 5 Fotos pro Scan (vorhandene Noten bleiben)
- 마케팅 URL: https://vicinolabs.com/leggii/
- 지원 URL: https://vicinolabs.com/leggii/
- 설명 (3734자):

```text
Schon mal beim Umblättern aus dem Takt gekommen?

Ich bin Opernsänger. Hinter der Bühne bin ich vom Papier aufs Tablet umgestiegen, und irgendwann hat mir einiges gefehlt. Also habe ich Leggii selbst gemacht.

■ Alle Noten an einem Ort
• PDF-Noten importieren oder Papiernoten mit der Kamera scannen (schiefe Fotos werden gerade gerichtet)
• Alle, zuletzt geöffnet oder nach Komponist; Favoriten und Ordner
• Setlists für Konzert und Unterricht
• Titel und Komponist werden automatisch erkannt

■ 3.494 freie Noten in der App
• Nach Komponist blättern und sofort öffnen (Lieder, Streichquartette, mehr)
• Beim Streichquartett die Partitur oder nur die eigene Stimme
• Suchen, wie Sie es kennen: Tosca, op1, k387
• IMSLP am selben Ort: Ausgabe, Sprache des Textes, Bearbeiter, Vorschau
• Gemeinfreie Ausgaben von OpenScore und dem Mutopia-Projekt

■ Notizen wie mit dem Bleistift
• Stift, Textmarker, Radierer, Lasso zum Auswählen und Verschieben; Apple Pencil wird unterstützt
• Stempel für Dynamik, Vorzeichen, Artikulation, Fingersatz, Wiederholungen und D.C.

■ Unterricht und Proben aufnehmen
• Ein Tipp nimmt bei geöffneten Noten auf, auch bei ausgeschaltetem Bildschirm
• Das Umblättern wird mitgespeichert, beim Anhören blättern die Noten mit
• Die Wiedergabe läuft auf anderen Seiten und im Hintergrund weiter

■ KI-Unterrichtsanalyse
• Unterrichtsnotizen: Korrekturen, Kernpunkte und Hausaufgaben mit Zeit und Seite
• Mitschrift: Wort für Wort, mit Übersetzung
• Ergebnis als PDF in „Meine Notizen“ speichern und darauf schreiben
• Nur auf Ihren Wunsch; vor dem Start sehen Sie, wie viel KI-Analysezeit es braucht

■ Mit dem Handy am Tablet umblättern
• Im selben WLAN wird das Handy zur Fernbedienung
• Gemeinsam spielen: Tablets blättern zur selben Seite mit

■ Hilfen beim Üben
• Metronom, Klaviertastatur und Stoppuhr direkt auf den Noten
• Schwere Takte so oft wiederholen, wie Sie es einstellen
• Stempel und Lineal, und eine Stiftleiste dort, wo Ihre Hand ist
• Zwei Seiten nebeneinander auf dem iPad im Querformat
• Nacht-, Sepia- und gedimmte Ansicht
• Umblättern per Tippen, mit Pro auch per Bluetooth-Pedal

■ Leggii fragen
• Fragen Sie „Wo sind meine Tosca-Noten?“ oder „Analysiere die Aufnahme von heute“ und erhalten Sie die Antwort mit passender Schaltfläche

■ Leggii Cloud (Leggii Plus)
• Noten, Notizen, Ordner, Setlists, Meine Notizen und Aufnahmen auf iPhone und iPad gleich
• 10 GB oder der 50-GB-Tarif
• Selten genutzte Dateien nur in der Cloud behalten und Platz sparen

■ Tarife
• Kostenlos: 5 Noten, Aufnahmen bis 3 Minuten, 5 Fotos pro Scan, 3 Setlists, ein kleines Zeichen auf neuen Foto-Scans
• Während der Gratis-Testphase: alle Pro-Funktionen und 30 KI-Minuten
• Leggii Pro (einmaliger Kauf, dauerhaft): alle Pro-Funktionen, kein welegato-Banner
• Leggii Plus (automatisch verlängertes Abo, monatlich oder jährlich): alle Pro-Funktionen, 5 Std. KI im Monat und die Leggii Cloud
• KI-Analysezeit zum Aufladen: 5 oder 15 Stunden (12 Monate gültig)
Abos verlängern sich automatisch, wenn sie nicht spätestens 24 Stunden vor Ablauf gekündigt werden. Verwalten und kündigen können Sie sie in den Abo-Einstellungen Ihres Apple Accounts.

■ welegato-ID (freiwillig)
Eine ID, die Sie auch bei welegato nutzen. Angemeldet begleiten Sie Pro, Plus und KI-Analysezeit auf jedes Gerät. Ohne Anmeldung funktionieren alle Grundfunktionen von Leggii.

Ohne Cloud bleiben Noten, Notizen und Aufnahmen auf Ihrem Gerät.
Sie suchen eine Lehrkraft oder Mitspielende? Besuchen Sie welegato.com.

Nutzungsbedingungen: https://vicinolabs.com/leggii/terms/
Datenschutzerklärung: https://vicinolabs.com/leggii/privacy/
Apple-Standard-Lizenzvertrag (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

#### en-US

- 이름 (26자): Sheet Music Reader: Leggii
- 부제 (30자): Scanner, page turner, recorder
- 키워드 (97자): `pdf,annotate,practice,metronome,piano,imslp,page,choir,opera,violin,cello,flute,quartet,free,scan`
- 홍보 문구 (148자): 3,494 free scores open right in the app. Browse by composer; for a string quartet take just your part. Record a lesson and the score turns with you.
- 릴리스 노트 (942자): - New app icon and launch screen
- Library: bookshelf with covers, folders inside folders
- Tablets: sidebar with composers, recordings, pedal and Play Together
- Free scores: OpenScore, Mutopia and IMSLP in one search
- Search by the name you know: Tosca, Zauberflöte, Erlkönig
- String quartets: download just your part
- Phone remote: turn a tablet's pages from your phone
- Play together: tablets turn pages together
- Repeat pages, shape tidy, ruler, floating pen bar
- Symbols beside the page, text size, stopwatch
- Phone front page: the shelf with search, camera and add, and ⋯ for list or shelf
- Library search: an X clears the words, and nothing found says so
- Tablets: each sidebar group in its own card, By composer right under Library
- Performance mode says turn on, and Export is now Share
- The free trial is 3 days
- Free plan after the trial: 5 scores, 3-minute recordings, 5 photos per scan (scores you already have stay)
- 마케팅 URL: https://vicinolabs.com/leggii/
- 지원 URL: https://vicinolabs.com/leggii/
- 설명 (3506자):

```text
Ever missed a beat turning the page?

I am an opera singer. Backstage I moved from paper to a tablet, and the longer I worked with it the more I missed. So I made Leggii myself.

■ All your scores in one place
• Import PDF scores or scan paper music with the camera (tilted photos are straightened)
• Browse all, recently opened or by composer; favourites and folders
• Setlists for concerts and lessons
• Title and composer recognised automatically

■ 3,494 free scores inside the app
• Browse by composer and open one straight away (lieder, string quartets, more)
• A string quartet comes as the full score, or just your part
• Search the way you know it: Tosca, op1, k387
• IMSLP in the same place: edition, language of the words, arranger, preview
• Public-domain editions from OpenScore and the Mutopia Project

■ Mark up scores like with a pencil
• Pen, highlighter, eraser, lasso to select and move; Apple Pencil support
• Stamps for dynamics, accidentals, articulation, fingering, repeats and D.C.

■ Record lessons and rehearsals
• One tap records while the score is open, and keeps going with the screen off
• Page turns are saved, so the score follows when you listen back
• Playback continues on other screens and in the background

■ AI lesson analysis
• Lesson notes: corrections, key points and homework, with times and pages
• Transcript: word for word, with translation
• Save the result as a PDF in My notes and write on it
• Runs only when you ask, and shows the AI analysis time it will use before it starts

■ Turn tablet pages from your phone
• On the same Wi-Fi your phone becomes the remote
• Play together: tablets follow each other to the same page

■ Practice tools
• A metronome, a piano keyboard and a stopwatch right on the score
• Repeat the hard bars as many times as you set
• Stamps and a ruler, and a pen bar you move where your hand is
• Two pages side by side on iPad in landscape
• Night, sepia and dim reading looks
• Page turns by tap, and by Bluetooth pedal with Pro

■ Ask Leggii
• Ask "Where is my Tosca score?" or "Analyse today's recording" and get the answer with a button to do it

■ Leggii cloud (Leggii Plus)
• Scores, ink, folders, setlists, My notes and recordings the same on your iPhone and iPad
• 10 GB, or the 50 GB plan
• Keep files you rarely open in the cloud only to free space on the device

■ Plans
• Free: 5 scores, recordings up to 3 minutes, 5 photos per scan, 3 setlists, a small mark on new photo scans
• During the free trial: every Pro feature and 30 AI minutes
• Leggii Pro (one-time purchase, yours for life): all Pro features, no welegato banner
• Leggii Plus (auto-renewing, monthly or yearly): all Pro features, 5 hours of AI a month and the Leggii cloud
• AI analysis time top-ups of 5 or 15 hours (valid 12 months)
Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Manage or cancel them in your Apple Account subscription settings.

■ welegato ID (optional)
One ID shared with welegato. Signed in, your Pro, Plus and AI analysis time follow you to every device. Without signing in, all of Leggii's basic features still work.

Without the cloud, your scores, notes and recordings stay on your device.
Looking for a teacher or musicians to play with? Visit welegato.com.

Terms of use: https://vicinolabs.com/leggii/terms/
Privacy policy: https://vicinolabs.com/leggii/privacy/
Apple standard licence agreement (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

#### ko

- 이름 (29자): 악보앱 + 레슨·리허설 녹음, AI 분석 – 렛지악보
- 부제 (26자): 악보 스캔, 필기, 녹음 따라 자동 페이지 넘김
- 키워드 (80자): `PDF,연습,노트,메트로놈,피아노,건반,클라우드,성악,반주,바이올린,합창,성가대,오페라,선생님,입시,음대,발페달,뷰어,무료악보,IMSLP,스캐너`
- 홍보 문구 (94자): 무료 악보 3,494곡이 앱 안에서 바로 열려요. 작곡가별로 펼쳐 보고, 현악 4중주는 내 파트만 받으세요. 레슨을 녹음하면 악보가 따라 넘어가고 AI가 정리해 줍니다.
- 릴리스 노트 (503자): - 새 앱 아이콘과 시작 화면
- 라이브러리: 표지가 보이는 책장, 폴더 안의 폴더
- 태블릿: 왼쪽 메뉴에 작곡가별·녹음·페달·함께 넘기기
- 무료 악보: OpenScore·Mutopia·IMSLP 한 번에 검색
- 한글로 찾기: 토스카, 마술피리, 마왕도 원래 제목으로 찾아요
- 현악 4중주: 내 파트만 받기
- 폰 리모컨: 폰으로 태블릿 악보 넘기기
- 함께 넘기기: 태블릿끼리 같이 넘어감
- 페이지 반복, 도형 바로잡기, 자, 떠 있는 펜 막대
- 악보 옆 기호 칸, 글자 크기, 스톱워치
- 휴대폰 첫 화면: 책장에서 바로 찾기·사진기·추가, ⋯ 로 목록과 책장 바꾸기
- 라이브러리 찾기: X로 한 번에 지우기, 결과가 없으면 알려 줘요
- 태블릿 옆칸: 묶음마다 카드로, 작곡가별은 라이브러리 바로 아래
- 공연 모드는 「켜기」로, 「내보내기」는 「공유」로
- 무료 체험은 3일이에요
- 무료는 체험이 끝난 뒤 악보 5곡, 녹음 3분, 스캔 사진 5장까지 (이미 넣은 악보는 그대로)
- 마케팅 URL: https://vicinolabs.com/leggii/
- 지원 URL: https://vicinolabs.com/leggii/
- 설명 (1981자):

```text
연주하다가 악보 넘기느라 한 박자 놓친 적 있으세요?

저는 성악가예요. 무대 뒤에서 종이 악보를 넘기다가 태블릿으로 옮겨 봤는데, 아쉬운 데가 자꾸 보여서 이런 게 있으면 좋겠다 싶어 만들었습니다.

■ 모든 악보를 한곳에
• PDF 악보 가져오기, 카메라로 종이 악보 스캔 (삐뚤게 찍혀도 반듯하게)
• 전체 · 최근 본 악보 · 작곡가별 보기, 즐겨찾기, 폴더
• 셋리스트로 연주회·레슨 순서 정리
• 제목·작곡가 자동 인식

■ 무료 악보 3,494곡을 앱 안에서
• 작곡가별로 펼쳐 보고 바로 받기 (가곡 · 현악 4중주 · 그 밖에)
• 현악 4중주는 총보로, 또는 내 파트만
• 토스카, op1, k387처럼 아는 대로 찾기
• IMSLP도 같은 화면에서: 출판사, 가사 언어, 편곡자, 미리보기를 보고 고르기
• OpenScore와 무토피아의 저작권이 풀린 판본

■ 연필처럼 쓰는 악보 필기
• 펜, 형광펜, 지우개, 올가미 선택·이동, Apple Pencil 지원
• 셈여림, 임시표, 아티큘레이션, 운지, 반복·D.C. 등 음악 기호 스탬프

■ 레슨·리허설 녹음
• 악보를 펼친 채 녹음 버튼 하나로 녹음, 화면을 꺼도 계속 녹음
• 넘긴 페이지가 함께 기록되어 다시 들을 때 악보가 따라 넘어감
• 다른 화면이나 백그라운드에서도 계속 재생

■ AI 레슨 분석
• 레슨 노트: 지적, 핵심, 숙제를 녹음 시간·페이지와 함께 정리
• 대화 받아 적기: 말 그대로 받아 적고 번역
• 결과를 PDF로 만들어 '개인 노트'에 보관하고 그 위에 필기
• 요청할 때만 분석하며, 시작 전에 사용할 AI 분석 시간을 보여 드립니다

■ 폰으로 태블릿 악보 넘기기
• 같은 Wi-Fi에 있으면 폰이 리모컨이 됩니다
• 함께 넘기기: 태블릿끼리 같은 페이지로 따라 넘어갑니다

■ 연습을 돕는 도구
• 악보 위에 띄우는 메트로놈과 피아노 건반, 스톱워치
• 어려운 자리를 정해 둔 횟수만큼 되풀이
• 도장과 자, 손에 맞게 옮기는 펜 막대
• iPad 가로 화면에서 두 쪽 보기
• 야간 · 세피아 · 어둡게 읽기 모드
• 화면 탭으로 페이지 넘기기, Pro에서는 블루투스 페달로도

■ 렛지에게 물어보기
• "토스카 악보 어디 있지?", "오늘 녹음 분석해 줘"처럼 물으면 바로 찾아 주고 실행 버튼까지

■ 렛지 클라우드 (Leggii Plus)
• 악보, 필기, 폴더, 셋리스트, 개인 노트, 녹음을 iPhone과 iPad에서 똑같이
• 10GB, 또는 50GB 요금제
• 자주 안 보는 파일은 클라우드에만 두어 기기 용량 확보

■ 요금제
• 무료: 악보 5곡, 녹음 한 번에 3분, 한 곡에 사진 5장, 연주목록 3개, 새 사진 스캔에 작은 표시
• 무료 체험 기간 동안: 모든 Pro 기능과 AI 30분
• Leggii Pro (한 번 구매, 평생 사용): 모든 Pro 기능, 위레가토 배너 없음
• Leggii Plus (월간·연간 자동 갱신 구독): Pro 기능 전체, 매월 AI 5시간, 렛지 클라우드
• AI 분석 시간 충전 5시간·15시간 (12개월 사용)
구독은 기간이 끝나기 24시간 전까지 해지하지 않으면 자동으로 갱신됩니다. 결제와 해지는 Apple 계정의 구독 설정에서 할 수 있습니다.

■ 위레가토 통합 아이디 (선택)
위레가토(welegato)와 함께 쓰는 아이디입니다. 로그인하면 Pro, Plus, AI 분석 시간이 모든 기기에서 이어집니다. 로그인하지 않아도 렛지의 모든 기본 기능을 쓸 수 있습니다.

클라우드를 쓰지 않으면 악보와 필기, 녹음은 기기에만 저장됩니다.
레슨 선생님이나 함께할 연주자를 찾고 있다면 위레가토(welegato.com)를 만나 보세요.

이용약관: https://vicinolabs.com/leggii/terms/
개인정보 처리방침: https://vicinolabs.com/leggii/privacy/
Apple 표준 사용권 계약(EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```


## 3. 진단

- **언어가 한·영·독 세 개뿐이에요.** 이탈리아어·프랑스어·스페인어·러시아어·중국어 칸이 없어요. 앱은 이미 그 언어를 지원하므로 글만 추가하면 그 나라 검색에 처음 등장해요.
- **en-GB 칸이 없어요.** 독일·오스트리아·이탈리아·프랑스·스페인·한국 가게가 함께 읽는 영어는 en-GB예요. 두 번째 키워드 칸 100자를 안 쓰고 있는 상태예요.
- **한국어 붙여쓰기.** 이름의 「악보앱」「렛지악보」는 애플이 쪼개 준다고 믿기 어려워요. 12-13 측정에서 「악보」는 200위 밖, 「악보 앱」은 15위였어요. 이름·부제는 띄어 쓰고, 붙인 형태는 키워드에서만 보완해요.
- **키워드에 무료 표현이 들어 있어요.** 독일어 `gratis`, 영어 `free`, 한국어 `무료악보`는 메타데이터에서 빼는 2차 수정본 판단을 유지해요. 무료 악보 이야기는 설명 본문에 있어요.
- **숫자가 서로 달라요.** 한국어 Play 짧은 설명은 「무료 악보 3천 곡」, 설명과 홍보 문구는 3,494곡이에요. 어느 쪽이 지금 수치인지 미확인이에요. 확정하고 모든 언어에서 같은 숫자로 맞춰야 해요.
- **독일어 이름 `Musiknoten + Scanner`**는 사람들이 치는 `Noten` 계열 말과 어긋나요. `Noten-App & Scanner`로 바꾸는 안을 유지해요.
- **설명 첫 문단이 장면 묘사로 시작해요.** 악보를 모아 보고, 무료 악보와 IMSLP를 바로 열고, 녹음하면 페이지가 따라 넘어간다는 핵심이 첫 문장에 와야 해요. 앙상블·오케스트라 리허설에서 누가 무슨 말을 했는지, 지휘자 말씀을 자리별로 남기는 쓰임이 현재 설명에 또렷하지 않아요.

## 4. 수정안

Play 제목은 Apple 이름과 같게 두는 기존 방식을 유지해요. en-GB는 en-US와 이름·부제·키워드를 다르게 잡았어요. 영국 철자(practise 동사, vocalises, bar)를 썼어요. 설명 첫 두 문단은 언어마다 쓴 글이에요. 12-13 설명문 수정본을 가져와 2026-12-15 포지셔닝 문장을 덧붙인 곳이 있어요.

| 언어 | Apple 이름 (30) | 부제 (30) | 키워드 (100) | Play 짧은 설명 (80) |
|---|---|---|---|---|
| ko | 악보 앱·리더: 렛지 (11) | 스캔·필기·자동 페이지 넘김 (15) | PDF,IMSLP,메트로놈,피아노,성악,합창,오페라,바이올린,첼로,플루트,파트보,총보,연습,레슨,리허설,페달,뷰어,노트,클라우드,반주,입시,음대,태블릿,악기,연주회 (91) | 악보 스캔·필기, 레슨 녹음까지 한 번에. IMSLP 악보도 바로 열어요. (41) |
| en-US | Sheet Music Reader: Leggii (26) | Scanner & Page-Turner (21) | pdf,imslp,annotate,metronome,piano,choir,opera,violin,cello,flute,quartet,score,lesson,pedal (92) | Scan and annotate scores, record lessons, and turn pages automatically. (71) |
| en-GB | Score Reader & Scanner: Leggii (30) | Recording, notes, page turns (28) | annotate,metronome,piano,choir,opera,violin,cello,flute,quartet,lesson,pedal,Noten,Umblättern,악보스캔 (98) | Scan your scores, mark them up, record rehearsals and practise with IMSLP. (74) |
| de | Noten-App & Scanner: Leggii (27) | Automatisches Umblättern (24) | PDF,IMSLP,Partitur,Chor,Klavier,Violine,Cello,Flöte,Gesang,Oper,Pedal,Metronom,Unterricht,Probe (95) | Scannen Sie Noten, markieren Sie Stellen und nehmen Sie Stunden auf. (68) |
| it | Lettore di spartiti: Leggii (27) | Scansiona, annota, registra (27) | pdf,imslp,partitura,coro,pianoforte,violino,violoncello,flauto,canto,opera,pedale,metronomo (91) | Scansiona e annota spartiti, registra lezioni: gira le pagine da sola. (70) |
| fr | Lecteur de partitions: Leggii (29) | Scanner, annoter, enregistrer (29) | pdf,imslp,chorale,piano,violon,violoncelle,flûte,chant,opéra,pédale,métronome,cours (83) | Scannez et annotez vos partitions : les pages tournent toutes seules. (69) |
| es | Lector de partituras: Leggii (28) | Escanea, anota y graba (22) | pdf,imslp,coro,piano,violín,violonchelo,flauta,canto,ópera,pedal,metrónomo,clases (81) | Escanea y anota partituras, graba tus clases y pasa página automáticamente. (75) |
| ru | Ноты и сканер: Leggii (21) | Листайте и записывайте уроки (28) | pdf,imslp,партитура,хор,фортепиано,скрипка,виолончель,флейта,вокал,опера,педаль,метроном (88) | Сканируйте ноты, делайте пометки и записывайте уроки и репетиции. (65) |
| zh | 乐谱阅读与扫描: Leggii (15) | 自动翻页,批注与录音 (10) | pdf,imslp,总谱,合唱,钢琴,小提琴,大提琴,长笛,声乐,歌剧,踏板,节拍器,分谱 (45) | 扫描乐谱并批注,录下课程和排练,回放时自动翻页。 (24) |

바꾼 곳: en-GB·러시아어·중국어를 새로 만들었어요. en-GB 키워드에는 독일·한국 가게에서 함께 읽히는 점을 시험하려고 독일어·한국어 좁은 말을 세 개 섞었어요. 설명 첫 두 문단 끝에 Edition welegato 유료 악보 한 문장을 언어마다 덧붙였어요.

### 설명문 첫 두 문단 수정안

#### ko

렛지는 PDF 악보와 종이 악보를 한곳에 모아 보고, 필기하고, 레슨까지 녹음하는 악보 앱이에요. PDF를 가져오거나 카메라로 종이 악보를 찍어 넣으면 되고, 비뚤게 찍힌 사진도 반듯하게 펴서 보여 줘요. 악보는 전체 목록, 최근 본 악보, 작곡가별로 나눠 볼 수 있고, 즐겨찾기와 폴더, 연주회나 레슨 순서대로 묶는 셋리스트로 정리할 수 있어요. 제목과 작곡가도 자동으로 알아봐서 악보가 많아져도 찾기 편해요.

앱 안에는 바로 열어 볼 수 있는 악보 3,494곡이 들어 있고, 현악 4중주는 총보로 보거나 내 파트만 받아 볼 수 있어요. IMSLP 악보도 같은 화면에서 출판사와 가사 언어, 미리보기를 보고 고를 수 있어요. 연주할 때는 펜과 형광펜으로 악보에 바로 쓰고, 셈여림이나 운지 같은 음악 기호도 눌러서 넣을 수 있어요. 레슨을 녹음하면 넘긴 페이지가 함께 기록돼서, 다시 들을 때 악보가 녹음에 맞춰 따라 넘어가요. 독일 가곡과 이탈리아 가곡은 제가 직접 편집한 Edition welegato 악보로도 볼 수 있어요. 유료 악보예요.

#### en-US

Leggii is a sheet music reader for performers, students, and teachers. Import your PDF scores, scan printed music with your camera, or open one of 3,494 public-domain scores built into the app — songs, string quartets, and more, browsable by composer. IMSLP is built in too, so you can check the edition, text language, and arranger before you download.

Mark up your scores with pen, highlighter, and stamps for dynamics, fingerings, and repeats, just like you would with a pencil. Record a lesson or rehearsal without leaving the score, and when you play it back, the pages turn where they turned in the room. AI lesson notes pull out your teacher's corrections and homework with timestamps, so nothing from the lesson gets lost. German and Italian songs are also there as Edition welegato, edited by me and sold separately.

#### en-GB

Leggii is a sheet music reader for performers, students, and teachers. Import your PDF scores, scan printed music with your camera, or open one of 3,494 public-domain scores built into the app — songs, string quartets, and more, browsable by composer. IMSLP is built in too, so you can check the edition, text language, and arranger before you download.

Mark up your scores with pen, highlighter, and stamps for dynamics, fingerings, and repeats, just like you would with a pencil. Record a lesson or rehearsal without leaving the score, and when you play it back, the pages turn where they turned in the room. AI lesson notes pull out your teacher's corrections and homework with timestamps, so nothing from the lesson gets lost. German and Italian songs are also there as Edition welegato, edited by me and sold separately.

#### de

Leggii ist Ihr Notenpult auf dem Tablet: Importieren Sie PDF-Noten oder scannen Sie Papiernoten mit der Kamera, schreiben Sie mit dem Stift hinein und lassen Sie die Seiten bei Aufnahmen von Unterricht und Proben automatisch mitblättern. Dazu kommen 3.494 freie Noten und IMSLP in der App – vom Lied bis zum Streichquartett, auf Wunsch nur mit Ihrer Stimme.

Entwickelt wurde Leggii von einem Opernsänger, der hinter der Bühne vom Papier aufs Tablet umgestiegen ist und dort einiges vermisst hat. Setlists für Konzert und Unterricht, Stempel für Dynamik und Fingersatz, Metronom auf den Noten – und eine KI-Analyse, die aus Aufnahmen Unterrichtsnotizen mit Korrekturen und Hausaufgaben macht. Deutsche und italienische Lieder gibt es außerdem als Edition welegato, von mir selbst herausgegeben und kostenpflichtig.

#### it

Leggii riunisce i tuoi spartiti in un unico posto: importi i PDF, scansioni le pagine di carta con la fotocamera e le foto storte vengono raddrizzate. Puoi annotare come a matita, con penna, evidenziatore e timbri per dinamiche, alterazioni e diteggiature, e organizzare tutto in cartelle e scalette per concerti e lezioni.

Nella app trovi già 3.494 spartiti liberi da aprire subito, anche per quartetto d'archi con la sola tua parte, oltre alla ricerca su IMSLP. Registri lezioni e prove con un tocco e, quando riascolti, le pagine girano da sole; l'analisi con IA raccoglie correzioni, punti chiave e compiti con minuto e pagina. I Lieder tedeschi e le arie italiane ci sono anche come Edition welegato, curati da me e a pagamento.

#### fr

Leggii réunit toutes vos partitions au même endroit : importez vos PDF, photographiez vos partitions papier — même de travers, la page est redressée — et annotez-les au stylet, comme au crayon, avec surligneurs et tampons pour les nuances, les altérations et les doigtés. Classez tout par dossiers et par programmes, pour le concert comme pour le cours.

L'application contient déjà 3 494 partitions libres, à ouvrir tout de suite, y compris des quatuors à cordes dont vous ne gardez que votre partie, et la recherche sur IMSLP. Enregistrez cours et répétitions d'un geste : à la réécoute, les pages tournent toutes seules, et l'analyse par IA rassemble corrections, points à travailler et devoirs, avec le minutage et la page. Les Lieder allemands et les airs italiens existent aussi en Edition welegato, édités par mes soins et payants.

#### es

Leggii reúne todas tus partituras en un solo sitio: importa tus PDF, fotografía las partituras en papel —aunque salgan torcidas, la página se endereza— y anótalas con el lápiz digital, como a lápiz, con rotuladores y sellos para matices, alteraciones y digitaciones. Ordénalo todo en carpetas y programas, para el concierto y para la clase.

La aplicación ya trae 3.494 partituras libres para abrir al momento, también cuartetos de cuerda quedándote solo con tu parte, y búsqueda en IMSLP. Graba clases y ensayos con un toque: al volver a escuchar, las páginas pasan solas, y el análisis con IA recoge correcciones, puntos a trabajar y deberes, con el minuto y la página. Los Lieder alemanes y las canciones italianas también están como Edition welegato, editados por mí y de pago.

#### ru

Leggii собирает все ваши ноты в одном месте: импортируйте PDF, фотографируйте бумажные ноты — даже снятые под углом, страницы выпрямляются — и делайте пометки стилусом, как карандашом, с маркерами и штампами для нюансов, знаков альтерации и аппликатуры. Раскладывайте всё по папкам и программам — для концерта и для урока.

В приложении уже есть 3 494 нот в свободном доступе: открывайте сразу, в том числе струнные квартеты, оставляя только свою партию, а ещё есть поиск по IMSLP. Записывайте уроки и репетиции одним касанием: при прослушивании страницы листаются сами, а ИИ-анализ собирает исправления, места для работы и домашнее задание — с минутой и страницей. Немецкие и итальянские песни есть и как Edition welegato в моей редакции, за отдельную плату.

#### zh

Leggii 把你的乐谱都放在一个地方：导入 PDF 乐谱，用相机拍下纸质乐谱——拍歪了也能自动摆正——再用触控笔像铅笔一样批注，高亮、力度记号、变音记号和指法印章都有。按文件夹和曲目单整理，音乐会和上课各一份。

应用里已有 3,494 首可直接打开的免费乐谱，弦乐四重奏还能只留自己的分谱，并可搜索 IMSLP。轻点即可录下课程和排练：回放时乐谱自动翻页，AI 分析会把老师的纠正、要点和作业按时间和页码整理好。 德语和意大利语歌曲还有我亲自编辑的 Edition welegato 版本，需付费购买。

### 전체 설명 방향

첫 두 문단 다음에는 악보 가져오기(PDF·카메라 스캔), 무료 악보와 IMSLP에서 고르는 법, 필기와 스탬프, 페이지 넘김(탭·페달·녹음 따라 넘김), 레슨과 리허설 녹음, AI 분석이 정리하는 것(지적·핵심·숙제, 시간과 페이지), 앙상블·오케스트라 리허설에서 누가 무슨 말을 했는지와 지휘자 말씀을 자리별로 남기는 쓰임, Edition welegato 유료 악보(PDF로 봄), 클라우드와 요금제 순서로 이어 가면 돼요. 요금제와 무료 범위는 현재 설명에 적힌 것만 쓰고, 숫자가 바뀌면 같이 고쳐야 해요. 무료 악보 곡수는 확정된 숫자 하나로 모든 언어를 맞춰요.

## 5. 클로드와 정할 것

- 무료 악보 곡수 확정. 3,494곡인지, 한국어 짧은 설명의 3천 곡인지, 지금은 몇 곡인지 확인이 필요해요.
- en-GB 키워드에 독일어·한국어 말을 섞는 실험을 렛지에서 먼저 할지. 이 파일의 en-GB 키워드에 `Noten,Umblättern,악보스캔`을 넣어 뒀어요. 심사 지적 가능성을 감수하고 한 앱에서만 시험해 순위를 재는 순서예요. 하지 않기로 하면 그 세 말을 빼고 영어 좁은 말로 채우면 돼요.
- 이탈리아어부터 열지, 프랑스어·스페인어까지 한 번에 열지. 러시아어·중국어는 그다음 순서로 뒀어요.
- 독일어 이름 교체(`Musiknoten`에서 `Noten-App`)를 다음 판 제출에 묶을지. 이름·부제·키워드는 새 판 제출 때만 바뀌어요.
- Edition welegato를 설명 어디까지 앞세울지. 이 안은 첫 두 문단 끝에 한 문장만 넣었어요.
- Apple 현재값은 「Apple 현재값 확정」 절 기준입니다. 수정안과 겹치는 말을 적용 전에 다시 정리할 것.
- 적용 순서와 재측정 시점. Play부터 바꾸고, Apple 이름·부제·키워드는 새 판 제출에 묶는 기존 제안이 있어요. 바꾼 뒤 7일·28일에 같은 검색어로 다시 재는 안도 있었어요.


## 부록. Apple 공개 스토어 현재값 대조 (2026-12-15 ASO Studio 공개 자료)
ASC 재조회로 부제와 키워드까지 확정했습니다. 확정값은 「Apple 현재값 확정」 절을 보십시오. 아래는 공개 스토어 이름과 설명 대조 기록입니다.
### de — Musiknoten + Scanner: Leggii (설명 3734자)

```text
Schon mal beim Umblättern aus dem Takt gekommen?

Ich bin Opernsänger. Hinter der Bühne bin ich vom Papier aufs Tablet umgestiegen, und irgendwann hat mir einiges gefehlt. Also habe ich Leggii selbst gemacht.

■ Alle Noten an einem Ort
• PDF-Noten importieren oder Papiernoten mit der Kamera scannen (schiefe Fotos werden gerade gerichtet)
• Alle, zuletzt geöffnet oder nach Komponist; Favoriten und Ordner
• Setlists für Konzert und Unterricht
• Titel und Komponist werden automatisch erkannt

■ 3.494 freie Noten in der App
• Nach Komponist blättern und sofort öffnen (Lieder, Streichquartette, mehr)
• Beim Streichquartett die Partitur oder nur die eigene Stimme
• Suchen, wie Sie es kennen: Tosca, op1, k387
• IMSLP am selben Ort: Ausgabe, Sprache des Textes, Bearbeiter, Vorschau
• Gemeinfreie Ausgaben von OpenScore und dem Mutopia-Projekt

■ Notizen wie mit dem Bleistift
• Stift, Textmarker, Radierer, Lasso zum Auswählen und Verschieben; Apple Pencil wird unterstützt
• Stempel für Dynamik, Vorzeichen, Artikulation, Fingersatz, Wiederholungen und D.C.

■ Unterricht und Proben aufnehmen
• Ein Tipp nimmt bei geöffneten Noten auf, auch bei ausgeschaltetem Bildschirm
• Das Umblättern wird mitgespeichert, beim Anhören blättern die Noten mit
• Die Wiedergabe läuft auf anderen Seiten und im Hintergrund weiter

■ KI-Unterrichtsanalyse
• Unterrichtsnotizen: Korrekturen, Kernpunkte und Hausaufgaben mit Zeit und Seite
• Mitschrift: Wort für Wort, mit Übersetzung
• Ergebnis als PDF in „Meine Notizen“ speichern und darauf schreiben
• Nur auf Ihren Wunsch; vor dem Start sehen Sie, wie viel KI-Analysezeit es braucht

■ Mit dem Handy am Tablet umblättern
• Im selben WLAN wird das Handy zur Fernbedienung
• Gemeinsam spielen: Tablets blättern zur selben Seite mit

■ Hilfen beim Üben
• Metronom, Klaviertastatur und Stoppuhr direkt auf den Noten
• Schwere Takte so oft wiederholen, wie Sie es einstellen
• Stempel und Lineal, und eine Stiftleiste dort, wo Ihre Hand ist
• Zwei Seiten nebeneinander auf dem iPad im Querformat
• Nacht-, Sepia- und gedimmte Ansicht
• Umblättern per Tippen, mit Pro auch per Bluetooth-Pedal

■ Leggii fragen
• Fragen Sie „Wo sind meine Tosca-Noten?“ oder „Analysiere die Aufnahme von heute“ und erhalten Sie die Antwort mit passender Schaltfläche

■ Leggii Cloud (Leggii Plus)
• Noten, Notizen, Ordner, Setlists, Meine Notizen und Aufnahmen auf iPhone und iPad gleich
• 10 GB oder der 50-GB-Tarif
• Selten genutzte Dateien nur in der Cloud behalten und Platz sparen

■ Tarife
• Kostenlos: 5 Noten, Aufnahmen bis 3 Minuten, 5 Fotos pro Scan, 3 Setlists, ein kleines Zeichen auf neuen Foto-Scans
• Während der Gratis-Testphase: alle Pro-Funktionen und 30 KI-Minuten
• Leggii Pro (einmaliger Kauf, dauerhaft): alle Pro-Funktionen, kein welegato-Banner
• Leggii Plus (automatisch verlängertes Abo, monatlich oder jährlich): alle Pro-Funktionen, 5 Std. KI im Monat und die Leggii Cloud
• KI-Analysezeit zum Aufladen: 5 oder 15 Stunden (12 Monate gültig)
Abos verlängern sich automatisch, wenn sie nicht spätestens 24 Stunden vor Ablauf gekündigt werden. Verwalten und kündigen können Sie sie in den Abo-Einstellungen Ihres Apple Accounts.

■ welegato-ID (freiwillig)
Eine ID, die Sie auch bei welegato nutzen. Angemeldet begleiten Sie Pro, Plus und KI-Analysezeit auf jedes Gerät. Ohne Anmeldung funktionieren alle Grundfunktionen von Leggii.

Ohne Cloud bleiben Noten, Notizen und Aufnahmen auf Ihrem Gerät.
Sie suchen eine Lehrkraft oder Mitspielende? Besuchen Sie welegato.com.

Nutzungsbedingungen: https://vicinolabs.com/leggii/terms/
Datenschutzerklärung: https://vicinolabs.com/leggii/privacy/
Apple-Standard-Lizenzvertrag (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```
### kr — 악보앱 + 레슨·리허설 녹음, AI 분석 – 렛지악보 (설명 1981자)

```text
연주하다가 악보 넘기느라 한 박자 놓친 적 있으세요?

저는 성악가예요. 무대 뒤에서 종이 악보를 넘기다가 태블릿으로 옮겨 봤는데, 아쉬운 데가 자꾸 보여서 이런 게 있으면 좋겠다 싶어 만들었습니다.

■ 모든 악보를 한곳에
• PDF 악보 가져오기, 카메라로 종이 악보 스캔 (삐뚤게 찍혀도 반듯하게)
• 전체 · 최근 본 악보 · 작곡가별 보기, 즐겨찾기, 폴더
• 셋리스트로 연주회·레슨 순서 정리
• 제목·작곡가 자동 인식

■ 무료 악보 3,494곡을 앱 안에서
• 작곡가별로 펼쳐 보고 바로 받기 (가곡 · 현악 4중주 · 그 밖에)
• 현악 4중주는 총보로, 또는 내 파트만
• 토스카, op1, k387처럼 아는 대로 찾기
• IMSLP도 같은 화면에서: 출판사, 가사 언어, 편곡자, 미리보기를 보고 고르기
• OpenScore와 무토피아의 저작권이 풀린 판본

■ 연필처럼 쓰는 악보 필기
• 펜, 형광펜, 지우개, 올가미 선택·이동, Apple Pencil 지원
• 셈여림, 임시표, 아티큘레이션, 운지, 반복·D.C. 등 음악 기호 스탬프

■ 레슨·리허설 녹음
• 악보를 펼친 채 녹음 버튼 하나로 녹음, 화면을 꺼도 계속 녹음
• 넘긴 페이지가 함께 기록되어 다시 들을 때 악보가 따라 넘어감
• 다른 화면이나 백그라운드에서도 계속 재생

■ AI 레슨 분석
• 레슨 노트: 지적, 핵심, 숙제를 녹음 시간·페이지와 함께 정리
• 대화 받아 적기: 말 그대로 받아 적고 번역
• 결과를 PDF로 만들어 '개인 노트'에 보관하고 그 위에 필기
• 요청할 때만 분석하며, 시작 전에 사용할 AI 분석 시간을 보여 드립니다

■ 폰으로 태블릿 악보 넘기기
• 같은 Wi-Fi에 있으면 폰이 리모컨이 됩니다
• 함께 넘기기: 태블릿끼리 같은 페이지로 따라 넘어갑니다

■ 연습을 돕는 도구
• 악보 위에 띄우는 메트로놈과 피아노 건반, 스톱워치
• 어려운 자리를 정해 둔 횟수만큼 되풀이
• 도장과 자, 손에 맞게 옮기는 펜 막대
• iPad 가로 화면에서 두 쪽 보기
• 야간 · 세피아 · 어둡게 읽기 모드
• 화면 탭으로 페이지 넘기기, Pro에서는 블루투스 페달로도

■ 렛지에게 물어보기
• "토스카 악보 어디 있지?", "오늘 녹음 분석해 줘"처럼 물으면 바로 찾아 주고 실행 버튼까지

■ 렛지 클라우드 (Leggii Plus)
• 악보, 필기, 폴더, 셋리스트, 개인 노트, 녹음을 iPhone과 iPad에서 똑같이
• 10GB, 또는 50GB 요금제
• 자주 안 보는 파일은 클라우드에만 두어 기기 용량 확보

■ 요금제
• 무료: 악보 5곡, 녹음 한 번에 3분, 한 곡에 사진 5장, 연주목록 3개, 새 사진 스캔에 작은 표시
• 무료 체험 기간 동안: 모든 Pro 기능과 AI 30분
• Leggii Pro (한 번 구매, 평생 사용): 모든 Pro 기능, 위레가토 배너 없음
• Leggii Plus (월간·연간 자동 갱신 구독): Pro 기능 전체, 매월 AI 5시간, 렛지 클라우드
• AI 분석 시간 충전 5시간·15시간 (12개월 사용)
구독은 기간이 끝나기 24시간 전까지 해지하지 않으면 자동으로 갱신됩니다. 결제와 해지는 Apple 계정의 구독 설정에서 할 수 있습니다.

■ 위레가토 통합 아이디 (선택)
위레가토(welegato)와 함께 쓰는 아이디입니다. 로그인하면 Pro, Plus, AI 분석 시간이 모든 기기에서 이어집니다. 로그인하지 않아도 렛지의 모든 기본 기능을 쓸 수 있습니다.

클라우드를 쓰지 않으면 악보와 필기, 녹음은 기기에만 저장됩니다.
레슨 선생님이나 함께할 연주자를 찾고 있다면 위레가토(welegato.com)를 만나 보세요.

이용약관: https://vicinolabs.com/leggii/terms/
개인정보 처리방침: https://vicinolabs.com/leggii/privacy/
Apple 표준 사용권 계약(EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```
### gb — Sheet Music Reader: Leggii (설명 3506자)

```text
Ever missed a beat turning the page?

I am an opera singer. Backstage I moved from paper to a tablet, and the longer I worked with it the more I missed. So I made Leggii myself.

■ All your scores in one place
• Import PDF scores or scan paper music with the camera (tilted photos are straightened)
• Browse all, recently opened or by composer; favourites and folders
• Setlists for concerts and lessons
• Title and composer recognised automatically

■ 3,494 free scores inside the app
• Browse by composer and open one straight away (lieder, string quartets, more)
• A string quartet comes as the full score, or just your part
• Search the way you know it: Tosca, op1, k387
• IMSLP in the same place: edition, language of the words, arranger, preview
• Public-domain editions from OpenScore and the Mutopia Project

■ Mark up scores like with a pencil
• Pen, highlighter, eraser, lasso to select and move; Apple Pencil support
• Stamps for dynamics, accidentals, articulation, fingering, repeats and D.C.

■ Record lessons and rehearsals
• One tap records while the score is open, and keeps going with the screen off
• Page turns are saved, so the score follows when you listen back
• Playback continues on other screens and in the background

■ AI lesson analysis
• Lesson notes: corrections, key points and homework, with times and pages
• Transcript: word for word, with translation
• Save the result as a PDF in My notes and write on it
• Runs only when you ask, and shows the AI analysis time it will use before it starts

■ Turn tablet pages from your phone
• On the same Wi-Fi your phone becomes the remote
• Play together: tablets follow each other to the same page

■ Practice tools
• A metronome, a piano keyboard and a stopwatch right on the score
• Repeat the hard bars as many times as you set
• Stamps and a ruler, and a pen bar you move where your hand is
• Two pages side by side on iPad in landscape
• Night, sepia and dim reading looks
• Page turns by tap, and by Bluetooth pedal with Pro

■ Ask Leggii
• Ask "Where is my Tosca score?" or "Analyse today's recording" and get the answer with a button to do it

■ Leggii cloud (Leggii Plus)
• Scores, ink, folders, setlists, My notes and recordings the same on your iPhone and iPad
• 10 GB, or the 50 GB plan
• Keep files you rarely open in the cloud only to free space on the device

■ Plans
• Free: 5 scores, recordings up to 3 minutes, 5 photos per scan, 3 setlists, a small mark on new photo scans
• During the free trial: every Pro feature and 30 AI minutes
• Leggii Pro (one-time purchase, yours for life): all Pro features, no welegato banner
• Leggii Plus (auto-renewing, monthly or yearly): all Pro features, 5 hours of AI a month and the Leggii cloud
• AI analysis time top-ups of 5 or 15 hours (valid 12 months)
Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period. Manage or cancel them in your Apple Account subscription settings.

■ welegato ID (optional)
One ID shared with welegato. Signed in, your Pro, Plus and AI analysis time follow you to every device. Without signing in, all of Leggii's basic features still work.

Without the cloud, your scores, notes and recordings stay on your device.
Looking for a teacher or musicians to play with? Visit welegato.com.

Terms of use: https://vicinolabs.com/leggii/terms/
Privacy policy: https://vicinolabs.com/leggii/privacy/
Apple standard licence agreement (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```


## ASO Studio 키워드 자료 (2026-12-15 추출)
무료 체험 기간에 ASO Studio에서 읽기만 해서 뽑은 자료입니다. 스토어 글은 바꾸지 않았습니다. 수요·난이도·기회는 0부터 100까지의 상대 지수이며 월 검색수가 아닙니다. 수요가 비어 있으면 그날 읽지 못한 것이지 검색이 없다는 뜻이 아닙니다. 순위는 추출 시점 기준입니다.

### Apple 검색어 수요와 난이도

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| noten app | 28 | 34 | 43 | 0 | 176 |
| noten lesen | 25 | 44 | 37 | 0 | 179 |
| partitur | 11 | 46 | 24 | 133 | 160 |
| imslp | 84 | 26 | 79 | 32 | 34 |
| noten scanner | 27 | 39 | 41 | 0 | 179 |
| noten blättern | 2 | 3 | 14 | 2 | 8 |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| 악보 앱 | 76 | 37 | 69 | 21 | 183 |
| 악보 | 84 | 58 | 59 | 0 | 177 |
| 악보 뷰어 | 5 | 24 | 19 | 23 | 59 |
| 무료 악보 | 76 | 40 | 68 | 25 | 198 |
| imslp | 88 | 22 | 83 | 27 | 33 |
| 악보 스캔 | 73 | 15 | 79 | 6 | 61 |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| spartiti | 59 | 56 | 51 | 0 | 183 |
| lettore spartiti | 16 | 22 | 35 | 0 | 42 |
| partiture | 12 | 27 | 30 | 0 | 168 |
| imslp | 77 | 23 | 77 | 29 | 38 |
| scanner spartiti | 4 | 12 | 19 | 0 | 39 |
| leggere spartiti | 7 | 11 | 25 | 0 | 96 |

### Google Play 검색어 수요와 난이도, 상위 앱

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| noten app | 52 | 56 | 48 | 0 | 1. Notan: Grade Calculator, 2. Notenapp - digital school tool, 3. NotenTracker - Abitur & Noten, 4. MuseScore: Music Chords & Tabs, 5. Notein：Handwriting Notes & PDF |
| noten lesen | 26 | 미확인 | 미확인 | 0 | 1. Learn Music Notes, 2. Simply Read Notes, 3. Read Notes: Sight Reading, 4. Note Names: Read Sheet Music, 5. NoteRider – Sight Reading |
| partitur | 24 | 50 | 35 | 0 | 1. MuseScore: Music Chords & Tabs, 2. Flat: Music Score & Tab Editor, 3. Tomplay Sheet Music, 4. Score Creator: Sheet Music, 5. Music Writer - Music Composer |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 악보 앱 | 76 | 미확인 | 미확인 | 0 | 1. MuseScore: Music Chords & Tabs, 2. mymusic5: Sheet Music & Piano, 3. Tomplay Sheet Music, 4. AKBONARA (Sheet Music/Score), 5. IMSLP |
| 악보 | 92 | 미확인 | 미확인 | 0 | 1. MuseScore: Music Chords & Tabs, 2. Tomplay Sheet Music, 3. 악보바다, 4. mymusic5: Sheet Music & Piano, 5. AKBONARA (Sheet Music/Score) |
| 악보 뷰어 | 76 | 미확인 | 미확인 | 0 | 1. ScorePDF: Sheet Music Viewer, 2. Tomplay Sheet Music, 3. Sheet Music Pro - Page Turner, 4. MuseScore: Music Chords & Tabs, 5. MobileSheets Trial |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| spartiti | 28 | 미확인 | 미확인 | 0 | 1. MuseScore: Music Chords & Tabs, 2. Tomplay Sheet Music, 3. MobileSheets, 4. Flat: Music Score & Tab Editor, 5. Sheet Music Pro - Page Turner |
| lettore spartiti | 16 | 미확인 | 미확인 | 0 | 1. Tomplay Sheet Music, 2. ScorePDF: Sheet Music Viewer, 3. MuseScore: Music Chords & Tabs, 4. IMSLP, 5. MobileSheets |
| partiture | 14 | 미확인 | 미확인 | 0 | 1. Tomplay Sheet Music, 2. IMSLP, 3. MuseScore: Music Chords & Tabs, 4. Flat: Music Score & Tab Editor, 5. MobileSheets |

### 지금 순위가 잡힌 검색어

#### Apple 독일 (de)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| leggii | 1 | 3 | 34 | 14 |
| scanner leggii | 1 | 3 | 4 | 17 |
| musiknoten scanner leggii | 1 | 2 | 4 | 14 |
| musik noten scanner | 22 | 32 | 32 | 47 |
| imslp | 32 | 76 | 26 | 75 |
| musiknoten scanner | 37 | 70 | 27 | 71 |
| musiknoten | 67 | 73 | 50 | 60 |
| quartet | 82 | 45 | 33 | 55 |
| partitur | 133 | 10 | 46 | 23 |

수요는 있는데 순위가 없는 검색어: music player (수요 90, 난이도 51, 기회 66), sheet music (수요 72, 난이도 46, 기회 62), record scanner (수요 53, 난이도 29, 기회 61), scorecloud express (수요 45, 난이도 22, 기회 59), musik (수요 97, 난이도 69, 기회 55), musik noten (수요 11, 난이도 47, 기회 24), ki analysezeit (수요 0, 난이도 0, 기회 0), leggii cloud (수요 0, 난이도 0, 기회 0), music (수요 80, 난이도 75, 기회 45), noten scanner (수요 46, 난이도 39, 기회 53), scoresheet (수요 91, 난이도 36, 기회 76), score sheet (수요 71, 난이도 29, 기회 71), cloud ai (수요 96, 난이도 60, 기회 62), meine notizen (수요 43, 난이도 44, 기회 49), scannen (수요 63, 난이도 69, 기회 44)

#### Google Play 독일 (de)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| leggii | 1 | 미확인 | 미확인 | 미확인 |

#### Apple 한국 (kr)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| 레슨 리허설 | 1 | 3 | 3 | 17 |
| 리허설 녹음 | 1 | 3 | 3 | 17 |
| 레슨 선생님 | 19 | 8 | 24 | 25 |
| ai 분석 | 42 | 10 | 42 | 24 |
| 녹음 ai | 45 | 12 | 48 | 25 |
| 음악 레슨 | 49 | 11 | 31 | 28 |

수요는 있는데 순위가 없는 검색어: notes (수요 74, 난이도 58, 기회 56), ai analysis (수요 33, 난이도 21, 기회 51)

#### Google Play 한국 (kr)
순위가 잡힌 검색어 자료가 없습니다. 미확인입니다.

#### Apple 이탈리아 (it)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| leggii | 1 | 3 | 30 | 14 |
| reader leggii | 1 | 2 | 0 | 14 |
| music reader leggii | 1 | 1 | 0 | 10 |
| sheet music reader | 10 | 9 | 37 | 24 |
| imslp | 29 | 64 | 23 | 70 |
| music reader | 39 | 12 | 37 | 27 |
| sheet music | 102 | 42 | 44 | 48 |

수요는 있는데 순위가 없는 검색어: music player (수요 89, 난이도 51, 기회 66), musica (수요 85, 난이도 62, 기회 57), musicali (수요 13, 난이도 54, 기회 24), musicale (수요 13, 난이도 65, 기회 21), folders setlists (수요 3, 난이도 0, 기회 17), leggii cloud (수요 0, 난이도 0, 기회 0), notes and recordings (수요 0, 난이도 0, 기회 0), accidentals articulation fingering (수요 0, 난이도 0, 기회 0), music (수요 67, 난이도 78, 기회 38), ai analysis (수요 39, 난이도 26, 기회 54), page turns (수요 12, 난이도 12, 기회 32), live scores (수요 11, 난이도 50, 기회 23), reader (수요 12, 난이도 63, 기회 21), tempo reale (수요 9, 난이도 55, 기회 20), accidentals articulation (수요 2, 난이도 3, 기회 14)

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
