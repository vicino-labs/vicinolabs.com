# 피아니노 Pianino 스토어 글 인계

작성일 2026-12-15. 이 파일은 클로드 인계용 초안입니다. 스토어 글은 아무것도 바꾸지 않았고, 적용은 리 님 승인 뒤에만 합니다. 글자수는 공백 포함으로 파이썬 `len()`으로 셌습니다.

## 상태 요약과 미확인

- Google Play 패키지 `com.vicinolabs.pianino`, 기본 언어 en-US, 현재 언어 5개(en-US, de-DE, fr-FR, it-IT, ko-KR)입니다. 원자료는 `/tmp/aso/play-pianino.json`입니다.
- Apple 앱 ID 6832363954, 버전 1.0.2, 지원 언어 표기 EN, FR, DE, IT, KO, RU, ZH, ES입니다. 원자료는 `/tmp/aso/apple-pianino.json`(de), `apple-pianino-kr.json`, `apple-pianino-gb.json`입니다.
- Apple 현재값 확정: 2026-12-15 ASC 재조회로 이름, 부제, 키워드, 홍보 문구, 설명 전문을 확인했습니다. 현지화 칸은 5개(de-DE, en-US, fr-FR, it, ko)이고 en-GB 칸은 없습니다. 확정값과 2026-12-13 기록과 다른 곳은 아래 「Apple 현재값 확정」 절이 기준입니다.
- Play에 es, ru, zh, en-GB 글이 없습니다. 앱 자체는 8개 언어를 지원한다고 현재 설명에 적혀 있습니다.
- 핵심은 단순한 피아노와 메트로놈, 튜너입니다. 기준음 A4를 415부터 466 Hz까지 바꿀 수 있고, 광고나 게임 같은 복잡함이 없이 대기실과 연습실에서 바로 쓰는 도구라는 점을 앞세웠습니다.
- 이전 자료는 2026-12-13자 `~/workspace/user/files/3-__-___-_-.md`, `~/workspace/your_files/aso/답-뮤즈-현지말투-2차수정본.md`, 설명문 첫부분 파일 두 개입니다. 아래 수정안은 그 2차수정본을 이어받되 글자수를 다시 셌고, en-GB를 새로 나눴습니다.

## 1. 현재 Google Play

패키지 `com.vicinolabs.pianino`, 기본 언어 en-US, 언어 5개. 글자수는 공백 포함입니다.

| 언어 | 제목 | 짧은 설명 | 긴 설명 글자수 |
|---|---|---|---|
| en-US | Piano Metronome Tuner: Pianino (30) | Piano, metronome and tuner in one app, all sharing your concert pitch A4. (73) | 1990 |
| de-DE | Metronom Stimmgerät: Pianino (28) | Klavier, Metronom und Stimmgerät in einer App – alle mit Ihrem Kammerton A4. (76) | 2117 |
| fr-FR | Métronome Accordeur: Pianino (28) | Piano, métronome et accordeur dans une appli, tous réglés sur votre La 4. (73) | 2164 |
| it-IT | Metronomo Accordatore: Pianino (30) | Pianoforte, metronomo e accordatore in un'app, tutti con il tuo La4 di sala. (76) | 2152 |
| ko-KR | 피아노·메트로놈·튜너: Pianino (20) | 피아노·메트로놈·튜너를 한 앱에서. 세 가지가 같은 기준음(A4)을 함께 씁니다. (45) | 1080 |

#### 긴 설명 전문

##### en-US

Pianino puts three everyday practice tools in one small app: a piano, a metronome and a tuner. All three share one concert pitch, so if your orchestra tunes to 442 or 443 Hz, the piano keys and the tuner follow the same A.

ONE CONCERT PITCH FOR EVERYTHING
Set A4 anywhere from 415 to 466 Hz (quick buttons for 438, 440, 442, 443 and 444). Baroque at 415, the opera house at 443, Bayreuth at 444: an ordinary upright piano can rarely be tuned that high, but Pianino plays at exactly the pitch you sing and play at.

PIANO
• Play in landscape, on one row of keys or two, with a sustain pedal
• Slide along all six octaves with the range strip or the octave buttons
• 6 sounds: two concert grands, an upright, a vintage electric piano, an electric grand and a harpsichord
• Every sample is measured and corrected to equal temperament, within a cent
• Note names on the keys: C D E, Do Re Mi (Fa Sol or Fa So La Ti), German (H), Korean
• On a tablet the keys sit under a polished black grand piano lid

METRONOME
• Tempo, time signature and tap tempo
• Accents for every beat: strong, normal or silent
• Subdivisions and 4 click sounds
• Keeps ticking while you play the piano, and you can set it right from the piano

TUNER
• For voice and every instrument, from a five-string bass to the piccolo
• Note and cents on a needle, plus a pitch graph that shows your intonation and vibrato over the last seconds
• Reference tone to sing or tune against, picked on a small keyboard
• Transposing instruments: Bb, Eb and F
• Listens only on your device; nothing is recorded or sent

DISPLAY
3 colour themes (emerald, wine, midnight blue), dark mode, and 8 languages: English, Korean, German, Italian, French, Spanish, Chinese and Russian.

No sign-up and no purchases: every feature is free. Your settings stay on your device.

Looking for a singing or piano teacher? welegato, the music-lesson platform by Vicino Labs (the makers of Pianino), connects you with teachers and musicians across Europe.

##### de-DE

Pianino vereint drei Werkzeuge für das tägliche Üben in einer kleinen App: Klavier, Metronom und Stimmgerät. Alle drei teilen sich einen Kammerton – stimmt Ihr Orchester auf 442 oder 443 Hz, folgen Klaviertasten und Stimmgerät demselben A.

EIN KAMMERTON FÜR ALLES
A4 frei von 415 bis 466 Hz (Schnellwahl 438, 440, 442, 443 und 444). Barock auf 415, das Opernhaus auf 443, Bayreuth auf 444: Ein gewöhnliches Klavier lässt sich kaum so hoch stimmen – Pianino klingt genau in der Tonhöhe, in der Sie singen und spielen.

KLAVIER
• Spielen im Querformat, auf einer oder zwei Tastenreihen, mit Haltepedal
• Mit der Übersichtsleiste oder den Oktavtasten durch alle sechs Oktaven gleiten
• 6 Klänge: zwei Konzertflügel, ein Klavier, ein Vintage-E-Piano, ein E-Flügel und ein Cembalo
• Jedes Sample gemessen und auf gleichstufige Stimmung korrigiert, auf ein Cent genau
• Tastenbeschriftung: C D E, Do Re Mi (Fa Sol oder Fa So La Ti), deutsch (H), koreanisch
• Auf dem Tablet liegen die Tasten unter einem glänzend schwarzen Flügeldeckel

METRONOM
• Tempo, Taktart und Tipp-Tempo
• Betonung für jeden Schlag: stark, normal oder stumm
• Unterteilungen und 4 Klickklänge
• Tickt weiter, während Sie Klavier spielen, und lässt sich direkt am Klavier einstellen

STIMMGERÄT
• Für Stimme und alle Instrumente, vom fünfsaitigen Bass bis zur Piccoloflöte
• Ton und Cent auf der Nadel, dazu ein Tonhöhenverlauf, der Intonation und Vibrato der letzten Sekunden zeigt
• Referenzton zum Mitsingen und Stimmen, auf einer kleinen Tastatur gewählt
• Transponierende Instrumente: B, Es und F
• Hört nur auf Ihrem Gerät zu; nichts wird aufgenommen oder gesendet

ANZEIGE
3 Farbthemen (Smaragd, Wein, Mitternachtsblau), Dunkelmodus und 8 Sprachen: Deutsch, Englisch, Koreanisch, Italienisch, Französisch, Spanisch, Chinesisch und Russisch.

Ohne Konto und ohne Käufe: Alle Funktionen sind kostenlos. Ihre Einstellungen bleiben auf Ihrem Gerät.

Sie suchen eine Gesangs- oder Klavierlehrkraft? welegato, die Musikunterrichts-Plattform von Vicino Labs (den Machern von Pianino), bringt Sie mit Lehrkräften und Musikern in ganz Europa zusammen.

##### fr-FR

Pianino réunit dans une petite appli trois outils pour le travail de tous les jours : un piano, un métronome et un accordeur. Les trois partagent le même diapason : si votre orchestre s'accorde à 442 ou 443 Hz, les touches du piano et l'accordeur suivent le même La.

UN SEUL DIAPASON POUR TOUT
Réglez le La 4 de 415 à 466 Hz (choix rapide 438, 440, 442, 443 et 444). Le baroque à 415, l'opéra à 443, Bayreuth à 444 : un piano droit s'accorde rarement aussi haut, mais Pianino joue exactement à la hauteur où vous chantez et jouez.

PIANO
• Jeu à l'horizontale, sur une ou deux rangées de touches, avec pédale de sustain
• Parcourez les six octaves avec la bande du clavier ou les boutons d'octave
• 6 sons : deux pianos à queue de concert, un piano droit, un piano électrique vintage, un piano à queue électrique et un clavecin
• Chaque échantillon mesuré et corrigé au tempérament égal, à un cent près
• Noms des notes sur les touches : Do Ré Mi, C D E, allemand (H), coréen
• Sur tablette, les touches se trouvent sous le couvercle noir laqué d'un piano à queue

MÉTRONOME
• Tempo, mesure et tap tempo
• Accent pour chaque temps : fort, normal ou muet
• Subdivisions et 4 sons de clic
• Continue de battre pendant que vous jouez du piano, et se règle directement depuis le piano

ACCORDEUR
• Pour la voix et tous les instruments, de la basse à cinq cordes au piccolo
• Note et cents sur l'aiguille, plus une courbe de hauteur qui montre justesse et vibrato des dernières secondes
• Note de référence pour chanter ou s'accorder, choisie sur un petit clavier
• Instruments transpositeurs : Sib, Mib et Fa
• N'écoute que sur votre appareil ; rien n'est enregistré ni envoyé

AFFICHAGE
3 thèmes de couleur (émeraude, bordeaux, bleu nuit), mode sombre et 8 langues : français, anglais, allemand, coréen, italien, espagnol, chinois et russe.

Sans compte et sans achat : toutes les fonctions sont gratuites. Vos réglages restent sur votre appareil.

Vous cherchez un professeur de chant ou de piano ? welegato, la plateforme de cours de musique de Vicino Labs (les créateurs de Pianino), vous met en relation avec des professeurs et des musiciens dans toute l'Europe.

##### it-IT

Pianino riunisce in una piccola app tre strumenti per lo studio di ogni giorno: un pianoforte, un metronomo e un accordatore. Tutti e tre condividono lo stesso diapason: se la tua orchestra accorda a 442 o 443 Hz, i tasti del pianoforte e l'accordatore seguono lo stesso La.

UN SOLO DIAPASON PER TUTTO
Imposta il La4 da 415 a 466 Hz (scelta rapida 438, 440, 442, 443 e 444). Il barocco a 415, il teatro d'opera a 443, Bayreuth a 444: un pianoforte verticale difficilmente si accorda così in alto, Pianino invece suona esattamente all'altezza in cui canti e suoni.

PIANOFORTE
• Si suona in orizzontale, su una o due file di tasti, con il pedale di risonanza
• Scorri tutte e sei le ottave con la barra della tastiera o i tasti d'ottava
• 6 suoni: due gran coda da concerto, un verticale, un piano elettrico vintage, un gran coda elettrico e un clavicembalo
• Ogni campione misurato e corretto sul temperamento equabile, entro un centesimo
• Nomi delle note sui tasti: Do Re Mi, C D E, tedesco (H), coreano
• Su tablet i tasti stanno sotto il coperchio nero lucido di un pianoforte a coda

METRONOMO
• Tempo, metro e tap tempo
• Accento per ogni battito: forte, normale o muto
• Suddivisioni e 4 suoni di click
• Continua a battere mentre suoni il pianoforte, e si regola direttamente dal pianoforte

ACCORDATORE
• Per la voce e ogni strumento, dal basso a cinque corde all'ottavino
• Nota e centesimi sull'ago, più un grafico dell'altezza che mostra intonazione e vibrato degli ultimi secondi
• Nota di riferimento da cantare o su cui accordare, scelta su una piccola tastiera
• Strumenti traspositori: Sib, Mib e Fa
• Ascolta solo sul tuo dispositivo; nulla viene registrato o inviato

ASPETTO
3 temi di colore (smeraldo, vino, blu notte), modalità scura e 8 lingue: italiano, inglese, tedesco, coreano, francese, spagnolo, cinese e russo.

Niente registrazione e niente acquisti: ogni funzione è gratuita. Le impostazioni restano sul tuo dispositivo.

Cerchi un insegnante di canto o di pianoforte? welegato, la piattaforma di lezioni di musica di Vicino Labs (chi ha creato Pianino), ti mette in contatto con insegnanti e musicisti in tutta Europa.

##### ko-KR

Pianino(피아니노)는 매일 연습에 필요한 피아노, 메트로놈, 튜너를 하나로 담은 앱입니다. 세 가지가 하나의 기준음을 함께 쓰기 때문에, 오케스트라가 442나 443 Hz로 맞춘다면 피아노 건반과 튜너도 같은 A로 맞춰집니다.

기준음 하나로 모두
A4를 415부터 466 Hz까지 정할 수 있습니다(438·440·442·443·444 바로 고르기). 바로크는 415, 오페라 극장은 443, 바이로이트는 444. 보통 업라이트 피아노는 그렇게 높게 조율하기 어렵지만, Pianino는 노래하고 연주하는 바로 그 음높이로 소리를 냅니다.

피아노
• 가로 화면으로 연주, 건반 한 줄 또는 두 줄, 서스테인 페달
• 음역 띠나 옥타브 버튼으로 6옥타브를 부드럽게 이동
• 소리 6가지: 그랜드 피아노 2종, 업라이트 피아노, 빈티지 전자 피아노, 일렉트릭 그랜드, 하프시코드
• 모든 음원을 하나하나 재서 평균율에 1센트 안으로 맞췄습니다
• 건반 음이름: 도레미(기본), C D E, Do Re Mi, 독일식(H), 한국식(다라마)
• 태블릿에서는 광택 나는 검은 그랜드 피아노 뚜껑 아래에 건반이 놓입니다

메트로놈
• 템포, 박자, 탭 템포
• 박마다 강세 선택: 강하게·보통·소리 없음
• 분할 박자와 클릭 소리 4가지
• 피아노를 치는 동안에도 계속 울리고, 피아노 화면에서 바로 설정할 수 있습니다

튜너
• 노래와 모든 악기용, 5현 베이스부터 피콜로까지
• 바늘로 음이름과 센트를 보여 주고, 음높이 그래프로 최근 몇 초의 음정과 비브라토를 보여 줍니다
• 작은 건반에서 골라 듣는 기준음, 따라 부르거나 맞출 때
• 이조 악기: Bb, Eb, F
• 소리는 기기 안에서만 듣고, 녹음하거나 보내지 않습니다

화면
테마 색 3가지(에메랄드·와인·미드나이트 블루), 다크 모드, 8개 언어(한국어·영어·독일어·이탈리아어·프랑스어·스페인어·중국어·러시아어).

회원가입도, 결제도 없이 모든 기능이 무료입니다. 설정은 기기 안에만 저장됩니다.

성악·피아노 선생님을 찾고 계신가요? Pianino를 만든 Vicino Labs의 음악 레슨 플랫폼 welegato(위레가토)에서 유럽의 선생님과 연주자를 만나 보세요.


## 2. 현재 Apple

> 2026-12-15 ASC 재조회로 확정된 현재값은 아래 「Apple 현재값 확정」 절이 기준입니다. 이 절에 남은 미확인 표시는 재조회 전 기록입니다.

공개 목록에서 확인한 것만 적습니다. 이름은 목록 주소와 변경 이력에서 확인했습니다.

| 가게 | 이름 | 버전 | 확인한 것 | 미확인 |
|---|---|---|---|---|
| de | Metronom Stimmgerät: Pianino (28) | 1.0.2 | 지원 언어 EN, FR, DE, IT, KO, RU, ZH, ES. 새 소식은 Leggii가 건반 위 앱 목록에서 App Store로 열린다는 내용 | 부제, 키워드, 설명 전문 |
| kr | 피아노·메트로놈·튜너: Pianino (20) | 1.0.2 | 검색 자료에서 평점 1개, 5점 | 부제, 키워드, 설명 전문 |
| gb | Piano Metronome Tuner: Pianino (30) | 1.0.2 | 영국 가게에 영어 이름으로 노출됨. ASC 확인 결과 en-GB 현지화 칸은 없습니다 | 없음. 확정값은 아래 절 참조 |

## Apple 현재값 확정 (2026-12-15 ASC 재조회, 읽기만 함)

- App Store Connect 키를 새로 넣은 뒤 ASO Studio로 다시 읽었습니다. 스토어 글은 수정하지 않았습니다.
- Apple ID `6832363954`, 번들 `com.vicinolabs.pianino`, appInfo 상태 `READY_FOR_SALE`, 최신 버전 `1.0.2` 상태 `READY_FOR_SALE` 플랫폼 `IOS`입니다.
- Apple 현지화 칸은 5개입니다: `de-DE`, `en-US`, `fr-FR`, `it`, `ko`. en-GB 칸은 없습니다.

| 언어 | 이름 (자) | 부제 (자) | 키워드 (자) | 홍보 문구 (자) | 설명 (자) |
|---|---|---|---:|---:|---:|
| de-DE | Metronom Stimmgerät: Pianino (28) | Klavier im eigenen Kammerton (28) | 95 | 0 | 2115 |
| en-US | Piano Metronome Tuner: Pianino (30) | Practice at your concert pitch (30) | 95 | 0 | 1986 |
| fr-FR | Métronome Accordeur: Pianino (28) | Le piano à votre diapason (25) | 93 | 0 | 2160 |
| it | Metronomo Accordatore: Pianino (30) | Pianoforte al tuo diapason (26) | 95 | 0 | 2150 |
| ko | 피아노·메트로놈·튜너: Pianino (20) | 내 기준음으로 연습하는 피아노 (16) | 57 | 0 | 1081 |

### 2026-12-13 기록과 다른 곳

- `de-DE`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `en-US`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `fr-FR`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `it`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `ko`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.

### 언어별 현재값 전문

#### de-DE

- 이름 (28자): Metronom Stimmgerät: Pianino
- 부제 (28자): Klavier im eigenen Kammerton
- 키워드 (95자): `Klavier,Piano,Tuner,stimmen,A4,442,443,Gesang,chromatisch,Takt,Tempo,Vibrato,Intonation,Cembalo`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (68자): Leggii öffnet sich jetzt über die Apps über den Tasten im App Store.
- 마케팅 URL: https://vicinolabs.com/pianino/
- 지원 URL: https://vicinolabs.com/pianino/
- 설명 (2115자):

```text
Pianino vereint drei Werkzeuge für das tägliche Üben in einer kleinen App: Klavier, Metronom und Stimmgerät. Alle drei teilen sich einen Kammerton – stimmt Ihr Orchester auf 442 oder 443 Hz, folgen Klaviertasten und Stimmgerät demselben A.

EIN KAMMERTON FÜR ALLES
A4 frei von 415 bis 466 Hz (Schnellwahl 438, 440, 442, 443 und 444). Barock auf 415, das Opernhaus auf 443, Bayreuth auf 444: Ein gewöhnliches Klavier lässt sich kaum so hoch stimmen – Pianino klingt genau in der Tonhöhe, in der Sie singen und spielen.

KLAVIER
• Spielen im Querformat, auf einer oder zwei Tastenreihen, mit Haltepedal
• Mit der Übersichtsleiste oder den Oktavtasten durch alle sechs Oktaven gleiten
• 6 Klänge: zwei Konzertflügel, ein Klavier, ein Vintage-E-Piano, ein E-Flügel und ein Cembalo
• Jedes Sample gemessen und auf gleichstufige Stimmung korrigiert, auf ein Cent genau
• Tastenbeschriftung: C D E, Do Re Mi (Fa Sol oder Fa So La Ti), deutsch (H), koreanisch
• Auf dem iPad liegen die Tasten unter einem glänzend schwarzen Flügeldeckel

METRONOM
• Tempo, Taktart und Tipp-Tempo
• Betonung für jeden Schlag: stark, normal oder stumm
• Unterteilungen und 4 Klickklänge
• Tickt weiter, während Sie Klavier spielen, und lässt sich direkt am Klavier einstellen

STIMMGERÄT
• Für Stimme und alle Instrumente, vom fünfsaitigen Bass bis zur Piccoloflöte
• Ton und Cent auf der Nadel, dazu ein Tonhöhenverlauf, der Intonation und Vibrato der letzten Sekunden zeigt
• Referenzton zum Mitsingen und Stimmen, auf einer kleinen Tastatur gewählt
• Transponierende Instrumente: B, Es und F
• Hört nur auf Ihrem Gerät zu; nichts wird aufgenommen oder gesendet

ANZEIGE
3 Farbthemen (Smaragd, Wein, Mitternachtsblau), Dunkelmodus und 8 Sprachen: Deutsch, Englisch, Koreanisch, Italienisch, Französisch, Spanisch, Chinesisch und Russisch.

Ohne Konto und ohne Käufe: Alle Funktionen sind kostenlos. Ihre Einstellungen bleiben auf Ihrem Gerät.

Sie suchen eine Gesangs- oder Klavierlehrkraft? welegato, die Musikunterrichts-Plattform von Vicino Labs (den Machern von Pianino), bringt Sie mit Lehrkräften und Musikern in ganz Europa zusammen.
```

#### en-US

- 이름 (30자): Piano Metronome Tuner: Pianino
- 부제 (30자): Practice at your concert pitch
- 키워드 (95자): `keyboard,pitch,A4,442,443,singing,vocal,chromatic,bpm,tempo,vibrato,intonation,harpsichord,beat`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (63자): Leggii now opens in the App Store from the apps above the keys.
- 마케팅 URL: https://vicinolabs.com/pianino/
- 지원 URL: https://vicinolabs.com/pianino/
- 설명 (1986자):

```text
Pianino puts three everyday practice tools in one small app: a piano, a metronome and a tuner. All three share one concert pitch, so if your orchestra tunes to 442 or 443 Hz, the piano keys and the tuner follow the same A.

ONE CONCERT PITCH FOR EVERYTHING
Set A4 anywhere from 415 to 466 Hz (quick buttons for 438, 440, 442, 443 and 444). Baroque at 415, the opera house at 443, Bayreuth at 444: an ordinary upright piano can rarely be tuned that high, but Pianino plays at exactly the pitch you sing and play at.

PIANO
• Play in landscape, on one row of keys or two, with a sustain pedal
• Slide along all six octaves with the range strip or the octave buttons
• 6 sounds: two concert grands, an upright, a vintage electric piano, an electric grand and a harpsichord
• Every sample is measured and corrected to equal temperament, within a cent
• Note names on the keys: C D E, Do Re Mi (Fa Sol or Fa So La Ti), German (H), Korean
• On iPad the keys sit under a polished black grand piano lid

METRONOME
• Tempo, time signature and tap tempo
• Accents for every beat: strong, normal or silent
• Subdivisions and 4 click sounds
• Keeps ticking while you play the piano, and you can set it right from the piano

TUNER
• For voice and every instrument, from a five-string bass to the piccolo
• Note and cents on a needle, plus a pitch graph that shows your intonation and vibrato over the last seconds
• Reference tone to sing or tune against, picked on a small keyboard
• Transposing instruments: Bb, Eb and F
• Listens only on your device; nothing is recorded or sent

DISPLAY
3 colour themes (emerald, wine, midnight blue), dark mode, and 8 languages: English, Korean, German, Italian, French, Spanish, Chinese and Russian.

No sign-up and no purchases: every feature is free. Your settings stay on your device.

Looking for a singing or piano teacher? welegato, the music-lesson platform by Vicino Labs (the makers of Pianino), connects you with teachers and musicians across Europe.
```

#### fr-FR

- 이름 (28자): Métronome Accordeur: Pianino
- 부제 (25자): Le piano à votre diapason
- 키워드 (93자): `piano,clavier,diapason,La4,442,443,chant,justesse,vibrato,tempo,bpm,clavecin,chromatique,voix`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (80자): Leggii s'ouvre désormais dans l'App Store depuis les apps au-dessus des touches.
- 마케팅 URL: https://vicinolabs.com/pianino/
- 지원 URL: https://vicinolabs.com/pianino/
- 설명 (2160자):

```text
Pianino réunit dans une petite appli trois outils pour le travail de tous les jours : un piano, un métronome et un accordeur. Les trois partagent le même diapason : si votre orchestre s'accorde à 442 ou 443 Hz, les touches du piano et l'accordeur suivent le même La.

UN SEUL DIAPASON POUR TOUT
Réglez le La 4 de 415 à 466 Hz (choix rapide 438, 440, 442, 443 et 444). Le baroque à 415, l'opéra à 443, Bayreuth à 444 : un piano droit s'accorde rarement aussi haut, mais Pianino joue exactement à la hauteur où vous chantez et jouez.

PIANO
• Jeu à l'horizontale, sur une ou deux rangées de touches, avec pédale de sustain
• Parcourez les six octaves avec la bande du clavier ou les boutons d'octave
• 6 sons : deux pianos à queue de concert, un piano droit, un piano électrique vintage, un piano à queue électrique et un clavecin
• Chaque échantillon mesuré et corrigé au tempérament égal, à un cent près
• Noms des notes sur les touches : Do Ré Mi, C D E, allemand (H), coréen
• Sur iPad, les touches se trouvent sous le couvercle noir laqué d'un piano à queue

MÉTRONOME
• Tempo, mesure et tap tempo
• Accent pour chaque temps : fort, normal ou muet
• Subdivisions et 4 sons de clic
• Continue de battre pendant que vous jouez du piano, et se règle directement depuis le piano

ACCORDEUR
• Pour la voix et tous les instruments, de la basse à cinq cordes au piccolo
• Note et cents sur l'aiguille, plus une courbe de hauteur qui montre justesse et vibrato des dernières secondes
• Note de référence pour chanter ou s'accorder, choisie sur un petit clavier
• Instruments transpositeurs : Sib, Mib et Fa
• N'écoute que sur votre appareil ; rien n'est enregistré ni envoyé

AFFICHAGE
3 thèmes de couleur (émeraude, bordeaux, bleu nuit), mode sombre et 8 langues : français, anglais, allemand, coréen, italien, espagnol, chinois et russe.

Sans compte et sans achat : toutes les fonctions sont gratuites. Vos réglages restent sur votre appareil.

Vous cherchez un professeur de chant ou de piano ? welegato, la plateforme de cours de musique de Vicino Labs (les créateurs de Pianino), vous met en relation avec des professeurs et des musiciens dans toute l'Europe.
```

#### it

- 이름 (30자): Metronomo Accordatore: Pianino
- 부제 (26자): Pianoforte al tuo diapason
- 키워드 (95자): `pianoforte,tastiera,piano,diapason,La4,442,443,canto,intonazione,vibrato,tempo,bpm,clavicembalo`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (58자): Leggii ora si apre nell'App Store dalle app sopra i tasti.
- 마케팅 URL: https://vicinolabs.com/pianino/
- 지원 URL: https://vicinolabs.com/pianino/
- 설명 (2150자):

```text
Pianino riunisce in una piccola app tre strumenti per lo studio di ogni giorno: un pianoforte, un metronomo e un accordatore. Tutti e tre condividono lo stesso diapason: se la tua orchestra accorda a 442 o 443 Hz, i tasti del pianoforte e l'accordatore seguono lo stesso La.

UN SOLO DIAPASON PER TUTTO
Imposta il La4 da 415 a 466 Hz (scelta rapida 438, 440, 442, 443 e 444). Il barocco a 415, il teatro d'opera a 443, Bayreuth a 444: un pianoforte verticale difficilmente si accorda così in alto, Pianino invece suona esattamente all'altezza in cui canti e suoni.

PIANOFORTE
• Si suona in orizzontale, su una o due file di tasti, con il pedale di risonanza
• Scorri tutte e sei le ottave con la barra della tastiera o i tasti d'ottava
• 6 suoni: due gran coda da concerto, un verticale, un piano elettrico vintage, un gran coda elettrico e un clavicembalo
• Ogni campione misurato e corretto sul temperamento equabile, entro un centesimo
• Nomi delle note sui tasti: Do Re Mi, C D E, tedesco (H), coreano
• Su iPad i tasti stanno sotto il coperchio nero lucido di un pianoforte a coda

METRONOMO
• Tempo, metro e tap tempo
• Accento per ogni battito: forte, normale o muto
• Suddivisioni e 4 suoni di click
• Continua a battere mentre suoni il pianoforte, e si regola direttamente dal pianoforte

ACCORDATORE
• Per la voce e ogni strumento, dal basso a cinque corde all'ottavino
• Nota e centesimi sull'ago, più un grafico dell'altezza che mostra intonazione e vibrato degli ultimi secondi
• Nota di riferimento da cantare o su cui accordare, scelta su una piccola tastiera
• Strumenti traspositori: Sib, Mib e Fa
• Ascolta solo sul tuo dispositivo; nulla viene registrato o inviato

ASPETTO
3 temi di colore (smeraldo, vino, blu notte), modalità scura e 8 lingue: italiano, inglese, tedesco, coreano, francese, spagnolo, cinese e russo.

Niente registrazione e niente acquisti: ogni funzione è gratuita. Le impostazioni restano sul tuo dispositivo.

Cerchi un insegnante di canto o di pianoforte? welegato, la piattaforma di lezioni di musica di Vicino Labs (chi ha creato Pianino), ti mette in contatto con insegnanti e musicisti in tutta Europa.
```

#### ko

- 이름 (20자): 피아노·메트로놈·튜너: Pianino
- 부제 (16자): 내 기준음으로 연습하는 피아노
- 키워드 (57자): `피아노건반,조율,음정,기준음,442,443,성악,노래,박자,템포,비브라토,크로마틱,하프시코드,연습,건반`
- 홍보 문구 (0자): (비어 있음)
- 릴리스 노트 (32자): 건반 위 앱 목록에서 렛지가 App Store로 열립니다.
- 마케팅 URL: https://vicinolabs.com/pianino/
- 지원 URL: https://vicinolabs.com/pianino/
- 설명 (1081자):

```text
Pianino(피아니노)는 매일 연습에 필요한 피아노, 메트로놈, 튜너를 하나로 담은 앱입니다. 세 가지가 하나의 기준음을 함께 쓰기 때문에, 오케스트라가 442나 443 Hz로 맞춘다면 피아노 건반과 튜너도 같은 A로 맞춰집니다.

기준음 하나로 모두
A4를 415부터 466 Hz까지 정할 수 있습니다(438·440·442·443·444 바로 고르기). 바로크는 415, 오페라 극장은 443, 바이로이트는 444. 보통 업라이트 피아노는 그렇게 높게 조율하기 어렵지만, Pianino는 노래하고 연주하는 바로 그 음높이로 소리를 냅니다.

피아노
• 가로 화면으로 연주, 건반 한 줄 또는 두 줄, 서스테인 페달
• 음역 띠나 옥타브 버튼으로 6옥타브를 부드럽게 이동
• 소리 6가지: 그랜드 피아노 2종, 업라이트 피아노, 빈티지 전자 피아노, 일렉트릭 그랜드, 하프시코드
• 모든 음원을 하나하나 재서 평균율에 1센트 안으로 맞췄습니다
• 건반 음이름: 도레미(기본), C D E, Do Re Mi, 독일식(H), 한국식(다라마)
• iPad에서는 광택 나는 검은 그랜드 피아노 뚜껑 아래에 건반이 놓입니다

메트로놈
• 템포, 박자, 탭 템포
• 박마다 강세 선택: 강하게·보통·소리 없음
• 분할 박자와 클릭 소리 4가지
• 피아노를 치는 동안에도 계속 울리고, 피아노 화면에서 바로 설정할 수 있습니다

튜너
• 노래와 모든 악기용, 5현 베이스부터 피콜로까지
• 바늘로 음이름과 센트를 보여 주고, 음높이 그래프로 최근 몇 초의 음정과 비브라토를 보여 줍니다
• 작은 건반에서 골라 듣는 기준음, 따라 부르거나 맞출 때
• 이조 악기: Bb, Eb, F
• 소리는 기기 안에서만 듣고, 녹음하거나 보내지 않습니다

화면
테마 색 3가지(에메랄드·와인·미드나이트 블루), 다크 모드, 8개 언어(한국어·영어·독일어·이탈리아어·프랑스어·스페인어·중국어·러시아어).

회원가입도, 결제도 없이 모든 기능이 무료입니다. 설정은 기기 안에만 저장됩니다.

성악·피아노 선생님을 찾고 계신가요? Pianino를 만든 Vicino Labs의 음악 레슨 플랫폼 welegato(위레가토)에서 유럽의 선생님과 연주자를 만나 보세요.
```


## 3. 진단

- 큰 검색어는 이미 제목에 들어 있습니다. 제목을 또 바꾸기보다 442와 443 기준음, 성악가와 오케스트라용 피아노 같은 좁은 말로 먼저 자리 잡는 편이 현실적이라는 12월 13일 판단을 유지했습니다.
- 독일어와 프랑스어, 이탈리아어 제목에는 Klavier, piano, pianoforte가 없습니다. 메트로놈과 튜너만으로는 피아노를 찾는 사람에게 닿지 않으므로, 부제에 피아노 말을 넣었습니다. 독일어 이름은 `Metronom & Stimmgerät: Pianino`로 30자를 채우는 안입니다.
- 한국어 현재 설명은 합니다체입니다. 규칙인 해요체로 바꾸고 `442 Hz`처럼 숫자와 단위를 띄웠습니다. 이름과 부제에서는 붙여 쓴 말에 기대지 않았습니다.
- 현재 설명 마지막의 welegato 안내는 유럽만 적고 있습니다. welegato는 유럽과 한국에서 서비스하므로, 이 문장을 유지한다면 한국을 넣을지 정해야 합니다.
- 무료이고 광고가 없다는 점이 짧은 설명에 없습니다. 수정안 첫 두 문단에는 넣었지만, 짧은 설명은 기준음이라는 차별점을 우선했습니다.
- en-GB 칸이 없으면 독일과 오스트리아, 이탈리아, 프랑스, 스페인, 한국 가게가 함께 읽는 영어 키워드 100자 칸을 쓰지 못하고, 영국 가게에는 미국식 글이 그대로 보입니다. en-GB는 이름은 같게 두고 부제와 키워드, 설명 철자를 영국식으로 나눴습니다. 키워드에는 독일어와 한국어 좁은 말(Kammerton, 기준음, 성악)을 섞었는데, 이는 한 앱에서 먼저 시험하고 순위를 재는 순서가 안전합니다.
- 키워드는 쉼표로 나누고 공백을 넣지 않았으며, 이름과 부제에 있는 말을 반복하지 않았습니다. 한국어 키워드는 이전 자료의 57자에서 88자로 채웠습니다. 오케스트라가 부제에 있어 키워드에서는 뺐습니다.

## 4. 수정안

Play 제목은 Apple 이름과 같게 두는 안입니다. en-GB는 Play에서도 같은 제목을 쓰고 짧은 설명과 설명만 영국식으로 나눴습니다.

| 언어 | Apple 이름 (30) | Apple 부제 (30) | Apple 키워드 (100) | Play 제목 (30) | Play 짧은 설명 (80) |
|---|---|---|---|---|---|
| ko | 피아노·메트로놈·튜너: Pianino (20) | 오케스트라 기준음에 맞춘 피아노 (17) | 조율,음정,442,443,성악,노래,박자,템포,비브라토,크로마틱,하프시코드,건반,합창,오페라,성악가,반주,레슨,440,444,415,바로크,조율기,발성,연습실 (88) | 피아노·메트로놈·튜너: Pianino (20) | 피아노와 메트로놈, 튜너가 같은 기준음 A4로 맞춰져 있어요. (34) |
| en-US | Piano Metronome Tuner: Pianino (30) | Set to your concert pitch (25) | keyboard,A4,442,443,singing,vocal,chromatic,bpm,tempo,vibrato,intonation,singers,choir,415,444,opera (100) | Piano Metronome Tuner: Pianino (30) | Piano, metronome and tuner in one app, all set to the same A4. (62) |
| en-GB | Piano Metronome Tuner: Pianino (30) | Practise at your concert pitch (30) | vocalise,accompaniment,rehearsal,Kammerton,기준음,성악,442,443,415,444,harpsichord,opera (83) | Piano Metronome Tuner: Pianino (30) | Piano, metronome and tuner in one app, all set to the same A4. (62) |
| de | Metronom & Stimmgerät: Pianino (30) | Auf Ihren Kammerton gestimmt (28) | A4,442,443,Gesang,chromatisch,Takt,Tempo,Vibrato,Intonation,Cembalo,Orchester,Chor,415,444,Stimmton (99) | Metronom & Stimmgerät: Pianino (30) | Klavier, Metronom und Stimmgerät, alle auf denselben Kammerton gestimmt. (72) |
| it | Metronomo Accordatore: Pianino (30) | Pianoforte sul La che vuoi (26) | tastiera,La4,442,443,canto,intonazione,vibrato,tempo,bpm,clavicembalo,cantanti,coro,415,444,opera (97) | Metronomo Accordatore: Pianino (30) | Pianoforte, metronomo e accordatore in un'app, tutti sullo stesso La. (69) |
| fr | Métronome Accordeur: Pianino (28) | Piano accordé sur votre la (26) | clavier,La4,442,443,chant,justesse,vibrato,tempo,bpm,clavecin,chanteurs,choeur,415,444,440,opéra (96) | Métronome Accordeur: Pianino (28) | Piano, métronome et accordeur dans une appli, tous sur le même la. (66) |
| es | Metrónomo y afinador: Pianino (29) | Piano en tu tono de referencia (30) | teclado,La4,442,443,canto,entonación,vibrato,tempo,bpm,clave,cantantes,coro,415,444,ópera,práctica (98) | Metrónomo y afinador: Pianino (29) | Piano, metrónomo y afinador en una sola app, con el mismo la de referencia. (75) |
| ru | Метроном и тюнер: Pianino (25) | Пианино в нужном строе (22) | клавиатура,442,443,пение,вокал,темп,вибрато,интонация,клавесин,певцы,хор,415,444,440,опера,уроки (96) | Метроном и тюнер: Pianino (25) | Пианино, метроном и тюнер в одном приложении, с общим ля для настройки. (71) |
| zh | 节拍器·调音器: Pianino (16) | 按你设定的标准音练琴 (10) | 键盘,A4,442,443,声乐,歌唱,半音,节拍,速度,颤音,音准,羽管键琴,歌手,乐团,合唱,嗓音,巴洛克,415,444,440,课程,伴奏,歌剧,练声,音高,琴键,发声,调音 (91) | 节拍器·调音器: Pianino (16) | 钢琴、节拍器、调音器三合一，统一使用你设定的标准音 A4。 (29) |

### 설명 첫 두 문단

#### ko

피아니노는 피아노와 메트로놈, 튜너를 한 앱에 담은 연습 도구예요. 세 기능이 같은 기준음을 쓰기 때문에 오케스트라가 442 Hz나 443 Hz로 조율하는 날에는 건반과 튜너도 그 음높이에 맞춰져요. 기준음은 A4 415 Hz부터 466 Hz까지 정할 수 있고, 자주 쓰는 438, 440, 442, 443, 444 Hz는 바로 골라 쓸 수 있어요. 대기실이나 연습실에서 보통 피아노로는 맞추기 어려운 높은 기준음도 노래하고 연주하는 바로 그 음높이로 들을 수 있어요.

피아노는 가로 화면에서 건반 한 줄이나 두 줄로 칠 수 있고 서스테인 페달과 여섯 가지 소리를 골라 쓸 수 있어요. 메트로놈은 템포와 박자, 박마다 강세를 정할 수 있고 피아노를 치는 동안에도 계속 울려요. 튜너는 음이름과 센트를 바늘로 보여 주고 최근 몇 초의 음정과 비브라토를 그래프로 확인할 수 있어요. 광고도 게임 같은 복잡함도 없이 필요한 것만 담았고, 회원가입이나 결제 없이 모든 기능을 쓸 수 있어요.

#### en-US

Pianino keeps the three tools you reach for in the practice room in one small app: a piano, a metronome and a tuner. All three share one concert pitch. Set A4 anywhere from 415 to 466 Hz, with quick buttons for 438, 440, 442, 443 and 444, and the keys and the tuner follow the same A your orchestra tunes to.

The piano spans six octaves with six sounds, from concert grands to harpsichord, and the metronome keeps ticking while you play. The tuner works for voice and instruments from five-string bass to piccolo, showing the note and cents on a needle and a graph of your intonation and vibrato. There are no ads and nothing game-like to get past. No account and no purchases either: every feature is free.

#### en-GB

Pianino keeps the three tools you reach for in the practice room in one small app: a piano, a metronome and a tuner. All three share one concert pitch, so you practise at the height you will actually perform at. Set A4 anywhere from 415 to 466 Hz, with quick buttons for 438, 440, 442, 443 and 444, and the keys and the tuner follow the same A your orchestra tunes to.

The piano spans six octaves with six sounds, from concert grands to harpsichord, and the metronome keeps ticking while you play, in bars you set yourself. The tuner works for voice and instruments from five-string bass to piccolo, showing the note and cents on a needle and a graph of your intonation and vibrato. There are no adverts and nothing game-like to get past, and the colour themes stay out of the way. No account and no purchases: every feature is free.

#### de

Pianino vereint Klavier, Metronom und Stimmgerät in einer kleinen App. Alle drei teilen sich einen Kammerton. Stellen Sie A4 frei von 415 bis 466 Hz ein, mit Schnellwahl für 438, 440, 442, 443 und 444 Hz. Singt Ihr Haus auf 443 oder stimmt Ihr Orchester auf 442, klingen die Tasten und das Stimmgerät genau in dieser Stimmung. Das hilft im Wartezimmer vor dem Vorsingen genauso wie im Übungsraum.

So üben Sie in der Tonhöhe, in der Sie auch auftreten, ob Barock auf 415, Oper auf 443 oder Bayreuth auf 444. Das Metronom tickt weiter, während Sie spielen, und das Stimmgerät zeigt Ton, Cent und den Verlauf Ihrer Intonation und Ihres Vibratos, für die Stimme und für Instrumente vom fünfsaitigen Bass bis zur Piccoloflöte. Werbung gibt es keine und auch nichts Spielerisches, das Sie erst wegklicken müssten. Ohne Konto und ohne Käufe sind alle Funktionen kostenlos.

#### it

Pianino mette in una sola app pianoforte, metronomo e accordatore, tutti accordati sullo stesso La di riferimento. Imposti il La da 415 a 466 Hz, con scorciatoie per 438, 440, 442, 443 e 444. Se la tua orchestra si accorda a 442 o 443, i tasti e l'accordatore seguono la stessa altezza, in sala d'attesa prima di un'audizione come nella stanza dove studi ogni giorno.

La tastiera si suona in orizzontale, con pedale di risonanza e sei suoni, dal gran coda al clavicembalo. Il metronomo continua a battere mentre suoni e si regola senza uscire dal pianoforte. L'accordatore mostra nota e centesimi e segue intonazione e vibrato, senza registrare nulla. Niente pubblicità e niente fronzoli da gioco: senza registrazione e senza acquisti, ogni funzione è gratuita.

#### fr

Pianino réunit piano, métronome et accordeur dans une seule application, tous réglés sur le même diapason. Choisissez le la de 415 à 466 Hz, avec des raccourcis pour 438, 440, 442, 443 et 444. Si votre orchestre s'accorde à 442 ou 443, le clavier et l'accordeur suivent exactement la même hauteur, dans la salle d'attente avant une audition comme dans votre salle de travail.

Le clavier se joue en paysage, avec pédale de résonance et six sonorités, du piano de concert au clavecin. Le métronome continue de battre pendant que vous jouez et se règle sans quitter le piano. L'accordeur affiche la note et les cents et suit votre justesse et votre vibrato, sans rien enregistrer. Pas de publicité et rien qui ressemble à un jeu. Sans compte et sans achat, toutes les fonctions sont gratuites.

#### es

Pianino junta piano, metrónomo y afinador en una sola aplicación, todos ajustados al mismo diapasón. Elige el la de 415 a 466 Hz, con accesos directos para 438, 440, 442, 443 y 444. Si tu orquesta afina a 442 o 443, el teclado y el afinador siguen exactamente esa altura, en la sala de espera antes de una audición o en tu cuarto de estudio.

El teclado se toca en horizontal, con pedal de resonancia y seis sonidos, del piano de cola de concierto al clave. El metrónomo sigue marcando mientras tocas y se ajusta sin salir del piano. El afinador muestra la nota y los cents y sigue tu afinación y tu vibrato, sin grabar nada. Sin publicidad y sin nada que parezca un juego. Sin registro y sin compras, todas las funciones son gratuitas.

#### ru

Pianino объединяет пианино, метроном и тюнер в одном приложении, и все три настроены на один строй. Выберите ля от 415 до 466 Гц, с быстрыми кнопками для 438, 440, 442, 443 и 444. Если ваш оркестр настраивается на 442 или 443, клавиатура и тюнер следуют ровно за этой высотой, в комнате ожидания перед прослушиванием и в классе для занятий.

Клавиатура играется в горизонтальной ориентации, с педалью и шестью тембрами, от концертного рояля до клавесина. Метроном продолжает стучать, пока вы играете, и настраивается, не выходя из пианино. Тюнер показывает ноту и центы и следит за интонацией и вибрато, ничего не записывая. Рекламы нет, и ничего игрового, что нужно сначала закрыть. Без аккаунта и покупок все функции бесплатны.

#### zh

Pianino 把钢琴、节拍器和调音器放在一个应用里，三者共用同一个基准音高。A4 可在 415 到 466 Hz 之间设定，438、440、442、443、444 有快捷按钮。如果你的乐团按 442 或 443 调音，键盘和调音器都会准确跟随这个高度。无论是在试唱前的等候室，还是每天练琴的房间，听到的都是演出时真正用的音高。

键盘横屏演奏，带延音踏板和六种音色，从音乐会三角钢琴到羽管键琴。节拍器在你演奏时继续打拍，不用离开钢琴就能调节。调音器显示音名和音分，并跟踪你的音准和颤音，不录制任何声音。没有广告，也没有游戏式的繁琐。无需注册，无需购买，所有功能免费。


## 5. 클로드와 정할 것

1. 독일어 이름을 `Metronom & Stimmgerät: Pianino`(30)로 바꿀지, 현재 `Metronom Stimmgerät: Pianino`(28)를 유지할지.
2. en-GB 키워드에 독일어와 한국어 말을 섞는 시험을 피아니노에서 할지, 다른 앱에서 먼저 할지.
3. Play에 es, ru, zh를 한 번에 추가할지, es부터 추가할지.
4. 설명 마지막 welegato 문장에 한국을 넣을지, 문장 자체를 뺄지.
- Apple 현재값은 「Apple 현재값 확정」 절 기준입니다. 수정안과 겹치는 말을 적용 전에 다시 정리할 것.
6. 적용 뒤 재측정 시점. 7일과 28일 안과 이전의 2주와 4주 안 중 하나로 정해야 합니다.


## ASO Studio 키워드 자료 (2026-12-15 추출)
무료 체험 기간에 ASO Studio에서 읽기만 해서 뽑은 자료입니다. 스토어 글은 바꾸지 않았습니다. 수요·난이도·기회는 0부터 100까지의 상대 지수이며 월 검색수가 아닙니다. 수요가 비어 있으면 그날 읽지 못한 것이지 검색이 없다는 뜻이 아닙니다. 순위는 추출 시점 기준입니다.

### Apple 검색어 수요와 난이도

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| klavier app | 16 | 47 | 29 | 0 | 180 |
| metronom | 67 | 63 | 50 | 0 | 159 |
| stimmgerät | 63 | 62 | 49 | 0 | 162 |
| klaviertastatur | 28 | 45 | 39 | 0 | 153 |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| 피아노 앱 | 64 | 44 | 60 | 0 | 174 |
| 메트로놈 | 100 | 58 | 65 | 19 | 173 |
| 튜너 | 100 | 58 | 65 | 46 | 183 |
| 건반 | 92 | 59 | 61 | 134 | 176 |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| pianoforte | 84 | 59 | 59 | 0 | 162 |
| metronomo | 67 | 50 | 58 | 0 | 171 |
| accordatore | 84 | 64 | 55 | 0 | 174 |
| tastiera | 81 | 69 | 50 | 0 | 187 |

### Google Play 검색어 수요와 난이도, 상위 앱

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| klavier app | 48 | 59 | 44 | 0 | 1. Mini Piano Lite, 2. Perfect Piano, 3. flowkey: Learn piano, 4. Simply Piano: Learn Piano Fast, 5. Easy Piano Keyboard - Piano88 |
| metronom | 14 | 미확인 | 미확인 | 0 | 1. Metronome Beats, 2. Tuner & Metronome, 3. Pro Metronome, 4. Natural Metronome: Tempo & BPM, 5. Easy Metronome |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 피아노 앱 | 52 | 미확인 | 미확인 | 0 | 1. Mini Piano Lite, 2. Perfect Piano, 3. Simply Piano: Learn Piano Fast, 4. Piano - Simple Piano, 5. PianoKiwis: AI Piano Practice |
| 메트로놈 | 100 | 미확인 | 미확인 | 0 | 1. Metronome Beats, 2. Metronome: Tempo Lite, 3. Tuner & Metronome, 4. Easy Metronome, 5. The Metronome by Soundbrenner |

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
