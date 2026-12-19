# 끼아베 Chiave — 스토어 문구 현황과 수정안 (2026-12-15, 직접 수정 안 함)

클로드 인수인계용 파일이에요. 스토어를 직접 고친 것은 없어요. 현재 문구는 있는 그대로 옮겼고, 수정안은 제안이에요.

## 상태 요약

- Google Play 패키지: `com.vicinolabs.chiave`, 기본 언어 en-US, 등록 언어 en-US, de-DE, fr-FR, it-IT, ko-KR (5개). 아래 1장의 Play 문구는 2026-12-15에 읽은 현재값이에요.
- Apple 앱 ID: 6833407293. 공개 자료(de·kr·gb)에서 확인한 것은 버전과 릴리스 노트, 이름 변경 기록뿐이에요.
- Apple 현재값 확정: 2026-12-15 ASC 재조회로 이름, 부제, 키워드, 홍보 문구, 설명 전문을 확인했습니다. 현지화 칸은 5개(de-DE, en-US, fr-FR, it, ko)이고 en-GB 칸은 없습니다. 확정값과 2026-12-13 기록과 다른 곳은 아래 「Apple 현재값 확정」 절이 기준입니다.
- 서비스 지역: 중국을 빼고 전 세계에서 팔려요. 중국어 간체 칸은 중국 가게용이 아니라 미국 등 다른 가게가 함께 읽는 칸과 중국 밖 중국어 사용자를 위한 것이에요. 2026-12-04 출시한 앱이라 설명이 언어마다 길고, 첫 문단이 장면 묘사로 길게 이어지는 편이에요.
- 글자수 제한: 이름·부제·Play 제목 30자, 키워드 100자, Play 짧은 설명 80자. 수정안 글자수는 모두 Python으로 셌어요.
- 수정안 규칙: 언어마다 현지에서 쓴 글처럼 쓰고, 번역투와 줄표 남발, 부풀린 형용사, 대칭 슬로건, 세 개 나열을 피했어요. 한국어는 해요체에 이름에서 띄어쓰기(악보 앱, 악보 편집), 붙인 형태는 키워드에서만 써요. 독일어는 Sie, Lee를 가리킬 때 Opernsänger, Studierende, Südkorea를 쓰고 습관적인 콜론을 피했어요. 이탈리아어는 tu, 프랑스어는 vous, 스페인어는 tú(스페인 기준, 미국용 es-MX는 따로), 러시아어는 вы, 중국어는 중립 말투예요. 키워드는 쉼표만 쓰고 공백이 없으며 이름·부제 낱말을 되풀이하지 않았어요.
- 이전 수정안(`답-뮤즈-현지말투-2차수정본.md`, 설명문 첫부분 수정본 두 파일, 모두 2026-12-13)에서 아직 유효한 안은 그대로 가져왔고, 2026-12-15 포지셔닝에 맞춰 바꾼 곳은 4장에 표시했어요.

## 1. 현재 문구 — Google Play (2026-12-15 현재값)

| 언어 | 제목 | 제목 글자수 | 짧은 설명 | 짧은 설명 글자수 | 전체 설명 글자수 |
|---|---|---|---|---|---|
| en-US | Sheet Music Editor: Chiave | 26 | Easy sheet music editor. Scan or record scores in, export PDF and parts. | 72 | 3234 |
| de-DE | Musiknoten-Programm: Chiave | 27 | Noten einfach bearbeiten. Per Foto, PDF oder Aufnahme hinein, als PDF hinaus. | 77 | 3739 |
| fr-FR | Éditeur de partitions: Chiave | 29 | Éditeur de partitions facile : scannez, enregistrez, exportez en PDF. | 69 | 3816 |
| it-IT | Editor di spartiti: Chiave | 26 | Editor di spartiti facile. Entra da foto, PDF o registrazione, esce in PDF. | 75 | 3569 |
| ko-KR | 악보편집 + 사진·PDF·녹음, 조옮김: 끼아베 | 26 | 쉬운 악보 편집기. 사진·PDF·녹음으로 들여오고 PDF·파트보·MusicXML로 내보내요. | 51 | 1890 |

### Play en-US 전체 설명 전문

```text
The old book from the piano bench.
A score covered in pencil from a teacher you had years ago.
It only needs a few changes. Copying it out by hand takes an afternoon, and notation software wants you to read the manual first.

Chiave starts with a photo of that page.
Take a picture or open a PDF and it becomes a score you can edit. The result sits next to the original, so you can check it bar by bar. Wrong note? Tap it and fix it. Done.

Or start on an empty staff.
Draw notes with a stylus and they stay notes. Tap them in on the on-screen piano. Or just say "add mf to the voice in bar 5". You see the change before it happens.

Got a tune stuck in your head? Hum it. Play it on the piano, or pick a recording you already have, and it ends up on the staff.
MusicXML and MuseScore files simply open.

And if you'd rather play than fix, there are 1,548 free scores to choose from: Schubert and Brahms songs, Haydn and Mozart string quartets.


Half a step down, please

If you've ever said that to your accompanist the day before a lesson.
Chiave was built by a singer. Set your range and it sits right next to the range of the piece. Move it down a semitone at a time and listen first. The accompaniment comes along.
Happy with it? Send the PDF to your pianist.


The night before choir

Making a part for every singer used to take the whole evening.
In Chiave you pick a part and get just that line as a PDF. Print it, or drop it into the group chat as an image.
Someone in the choir uses other software? Send MusicXML. It opens in MuseScore, Sibelius, Finale and Dorico. Your scores never get stuck in one app.
The PDF also opens straight in the score reader Leggii.

When you practise, let it play and sing or play along. Loop the hard bit, add a count-in, turn your own part up. Tuning goes from A4 = 440 to 444, for those who rehearse at orchestra pitch.

Stuck? Tap Ask Chiave inside the app. It knows which screen you're on.

Also on iPhone and iPad with the same welegato ID. Move scores between devices as PDF or MusicXML. Sign in before you subscribe, and Pro unlocks on your other devices with the same ID.


Free, no account needed
- Open, edit, play back and export any score as PDF or MusicXML. Imported and free scores open at any length
- New scores up to 20 bars
- Playback with piano, voice and string ensemble. Instruments already written in an imported score play as written
- 1 scanned page a month
- During the free trial: up to 3 pages, no bar or instrument limits

Pro, monthly or yearly
- 20 scanned pages and 30 minutes of recordings into notes a month
- No bar or instrument limits, no banner

Pro+, monthly or yearly
- 50 scanned pages and 90 minutes of recordings into notes a month
- Everything in Pro

Subscriptions are charged to your Google Play account and renew automatically unless cancelled. Manage or cancel them under Subscriptions in the Google Play Store. Prices are shown in the app before you subscribe and may vary by country.
Terms of Use: https://welegato.com/legal/terms/
Privacy Policy: https://welegato.com/legal/

In English, German, Korean, Italian, French, Chinese, Spanish and Russian.

Questions? Just write to us.

Made by Vicino Labs. We make apps for people who make music.
```

### Play de-DE 전체 설명 전문

```text
Das vergilbte Heft aus der Klavierbank.
Noten voller Bleistift, von einer Lehrerin, die Sie vor Jahren hatten.
Es fehlt nur hier und da etwas. Alles neu abschreiben kostet einen Nachmittag, und ein Notenprogramm will erst einmal gelernt sein.

Chiave fängt mit einem Foto dieser Seite an.
Fotografieren Sie die Noten oder öffnen Sie ein PDF, und daraus werden Noten, die Sie bearbeiten können. Das Ergebnis liegt neben dem Original, Takt für Takt zum Vergleichen. Ein falscher Ton? Antippen, ändern, fertig.

Oder Sie beginnen mit leeren Notenlinien.
Mit dem Eingabestift gezeichnete Noten bleiben Noten. Auf der Bildschirm-Klaviatur tippen geht auch. Oder Sie sagen einfach: „Takt 5, Gesang, mf.“ Sie sehen die Änderung, bevor sie übernommen wird.

Eine Melodie, die Ihnen nicht aus dem Kopf geht? Summen Sie sie. Am Klavier spielen oder eine vorhandene Aufnahme wählen geht genauso, am Ende steht sie im System.
MusicXML- und MuseScore-Dateien öffnen sich einfach.

Lieber gleich spielen als korrigieren? 1.548 freie Noten warten: Lieder von Schubert und Brahms, Streichquartette von Haydn und Mozart.


Bitte einen halben Ton tiefer

Falls Sie das schon einmal am Tag vor der Gesangsstunde zu Ihrer Begleitung gesagt haben.
Chiave hat ein Sänger gemacht. Hinterlegen Sie Ihren Stimmumfang, und er steht direkt neben dem Umfang des Stücks. Schieben Sie Halbton für Halbton nach unten und hören Sie vorher hinein. Die Begleitung geht mit.
Passt es? Dann geht das PDF an Ihre Pianistin.


Am Abend vor der Chorprobe

Für jede Stimme eigene Noten zu machen, kostete früher den ganzen Abend.
In Chiave wählen Sie eine Stimme und bekommen nur diese Zeile als PDF. Ausdrucken oder als Bild in den Gruppenchat stellen.
Jemand im Chor arbeitet mit einem anderen Programm? Schicken Sie MusicXML. Das öffnet sich in MuseScore, Sibelius, Finale und Dorico. Ihre Noten bleiben nie in einer App gefangen.
Das PDF öffnet sich auch direkt in der Noten-App Leggii.

Zum Üben einfach abspielen lassen und mitsingen oder mitspielen. Die schwere Stelle wiederholen, einzählen lassen, die eigene Stimme lauter. Der Stimmton reicht von A4 = 440 bis 444, für alle, die in Orchesterstimmung proben.

Nicht weiter? Tippen Sie in der App auf „Chiave fragen“. Chiave weiß, auf welchem Bildschirm Sie gerade sind.

Auch auf iPhone und iPad mit derselben welegato-ID. Noten wandern als PDF oder MusicXML von Gerät zu Gerät. Wenn Sie vor dem Abo angemeldet sind, gilt Pro mit derselben ID auch auf Ihren anderen Geräten.


Kostenlos und ohne Konto
- Jede Partitur öffnen, bearbeiten, abspielen und als PDF oder MusicXML exportieren. Importierte und freie Noten in jeder Länge
- Neue Noten bis 20 Takte
- Wiedergabe mit Klavier, Stimme und Streichensemble. Instrumente, die in importierten Noten schon stehen, klingen wie notiert
- 1 umgewandelte Seite pro Monat
- Während der kostenlosen Testphase bis zu 3 Seiten, ohne Takt- und Instrumentgrenze

Pro, monatlich oder jährlich
- 20 umgewandelte Seiten und 30 Minuten Aufnahmen in Noten pro Monat
- Keine Takt- und Instrumentgrenze, kein Banner

Pro+, monatlich oder jährlich
- 50 umgewandelte Seiten und 90 Minuten Aufnahmen in Noten pro Monat
- Alles aus Pro

Abonnements werden über Ihr Google-Play-Konto abgerechnet und verlängern sich automatisch, wenn Sie nicht kündigen. Verwalten und kündigen können Sie im Google Play Store unter Abos. Die Preise sehen Sie vor dem Abschluss in der App, sie können je nach Land abweichen.
Nutzungsbedingungen: https://welegato.com/legal/terms/
Datenschutz: https://welegato.com/legal/

Auf Deutsch, Englisch, Koreanisch, Italienisch, Französisch, Chinesisch, Spanisch und Russisch.

Fragen? Schreiben Sie uns.

Von Vicino Labs. Wir machen Apps für Menschen, die Musik machen.
```

### Play fr-FR 전체 설명 전문

```text
La vieille partition rangée dans le banc du piano.
Celle couverte de crayon, du temps de votre prof au conservatoire.
Il n'y a que deux ou trois choses à changer. Tout recopier à la main prend un après-midi, et les logiciels de partition demandent d'abord de lire le mode d'emploi.

Chiave commence par une photo de cette page.
Prenez-la en photo ou ouvrez un PDF, et elle devient une partition modifiable. Le résultat reste à côté de l'original pour vérifier mesure par mesure. Une fausse note ? On la touche, on la corrige. C'est fait.

Ou partez d'une portée vide.
Les notes dessinées à un stylet restent des notes. On peut aussi les taper sur le clavier à l'écran. Ou simplement dire : « mesure 5, voix, mf ». Vous voyez le changement avant qu'il soit appliqué.

Un air qui vous trotte dans la tête ? Fredonnez-le. Jouez-le au piano ou choisissez un enregistrement que vous avez déjà : il arrive sur la portée.
Les fichiers MusicXML et MuseScore s'ouvrent, tout simplement.

Plus envie de jouer que de corriger ? 1 548 partitions libres vous attendent : mélodies de Schubert et Brahms, quatuors à cordes de Haydn et Mozart.


Un demi-ton plus bas, s'il vous plaît

Si vous l'avez déjà demandé à votre pianiste la veille d'un cours.
Chiave a été conçue par un chanteur. Indiquez votre tessiture, elle s'affiche juste à côté de celle du morceau. Descendez demi-ton par demi-ton et écoutez avant de choisir. L'accompagnement suit.
Ça vous va ? Envoyez le PDF au pianiste.


La veille de la répétition

Préparer la partie de chaque pupitre prenait toute la soirée.
Dans Chiave, vous choisissez une partie et vous n'obtenez que cette ligne en PDF. Imprimez-la, ou postez-la en image dans le groupe du chœur.
Quelqu'un utilise un autre logiciel ? Envoyez le MusicXML. Il s'ouvre dans MuseScore, Sibelius, Finale et Dorico. Vos partitions ne restent jamais enfermées dans une app.
Le PDF s'ouvre aussi directement dans Leggii, l'app de lecture de partitions.

Pour travailler, lancez la lecture et chantez ou jouez avec. Bouclez le passage difficile, ajoutez un décompte, montez votre partie. Le diapason va de A4 = 440 à 444, pour ceux qui répètent au diapason de l'orchestre.

Vous bloquez ? Touchez « Demander à Chiave » dans l'app. Chiave sait sur quel écran vous êtes.

Aussi sur iPhone et iPad avec le même identifiant welegato. Les partitions passent d'un appareil à l'autre en PDF ou en MusicXML. Connectez-vous avant de vous abonner, et Pro se débloque sur vos autres appareils avec le même identifiant.


Gratuit, sans compte
- Ouvrir, modifier, écouter et exporter n'importe quelle partition en PDF ou MusicXML. Partitions importées et libres de toute longueur
- Nouvelles partitions jusqu'à 20 mesures
- Lecture au piano, à la voix et à l'ensemble à cordes. Les instruments déjà écrits dans une partition importée jouent tels qu'écrits
- 1 page par mois depuis une photo ou un PDF
- Pendant l'essai gratuit : jusqu'à 3 pages, sans limite de mesures ni d'instruments

Pro, au mois ou à l'année
- 20 pages converties et 30 minutes d'enregistrements en notes par mois
- Sans limite de mesures ni d'instruments, sans bannière

Pro+, au mois ou à l'année
- 50 pages converties et 90 minutes d'enregistrements en notes par mois
- Tout ce qu'offre Pro

Les abonnements sont facturés sur votre compte Google Play et se renouvellent automatiquement sauf résiliation. Gérez-les ou résiliez-les dans Abonnements du Google Play Store. Les prix sont affichés dans l'app avant l'abonnement et peuvent varier selon le pays.
Conditions d'utilisation : https://welegato.com/legal/terms/
Confidentialité : https://welegato.com/legal/

En français, anglais, allemand, coréen, italien, chinois, espagnol et russe.

Une question ? Écrivez-nous.

Par Vicino Labs. Nous faisons des apps pour celles et ceux qui font de la musique.
```

### Play it-IT 전체 설명 전문

```text
Lo spartito ingiallito dentro la panca del pianoforte.
Quello pieno di segni a matita della maestra del conservatorio.
Basterebbe cambiare due o tre cose. Ricopiarlo a mano è un pomeriggio intero, e i programmi di notazione vogliono prima che impari il manuale.

Chiave comincia da una foto di quella pagina.
Scatti una foto o apri un PDF, e diventa uno spartito che puoi modificare. Il risultato resta accanto all'originale, così lo controlli battuta per battuta. Una nota sbagliata? La tocchi e la correggi. Fatto.

Oppure parti dal pentagramma vuoto.
Le note disegnate con una penna stilo restano note. Puoi anche toccarle sulla tastiera dello schermo. O dire semplicemente: "battuta 5, voce, mf". Vedi la modifica prima che venga applicata.

Hai una melodia in testa? Canticchiala. Suonala al pianoforte o scegli una registrazione che hai già: finisce sul pentagramma.
I file MusicXML e MuseScore si aprono e basta.

Se hai più voglia di suonare che di correggere, ci sono 1.548 spartiti liberi: Lieder di Schubert e Brahms, quartetti d'archi di Haydn e Mozart.


Me lo abbassi di mezzo tono?

Se l'hai mai chiesto al pianista il giorno prima della lezione.
Chiave l'ha fatta un cantante. Imposti la tua estensione e la vedi accanto a quella del brano. Scendi di un semitono alla volta e ascolti prima di decidere. L'accompagnamento viene giù con te.
Ti piace? Mandi il PDF al pianista.


La sera prima della prova del coro

Preparare la parte di ogni voce si mangiava tutta la serata.
In Chiave scegli una parte e ottieni solo quella linea in PDF. La stampi o la mandi come immagine nella chat del coro.
Qualcuno nel coro usa un altro programma? Mandagli il MusicXML. Si apre in MuseScore, Sibelius, Finale e Dorico. I tuoi spartiti non restano mai chiusi in un'app.
Il PDF si apre anche direttamente in Leggii, l'app per leggere gli spartiti.

Per studiare, lascialo suonare e canta o suona insieme. Ripeti il passaggio difficile, aggiungi il conteggio, alza la tua parte. Il diapason va da A4 = 440 a 444, per chi prova all'intonazione dell'orchestra.

Ti sei bloccato? Tocca "Chiedi a Chiave" nell'app. Sa in quale schermata ti trovi.

Anche su iPhone e iPad con lo stesso ID welegato. Gli spartiti passano da un dispositivo all'altro in PDF o MusicXML. Se accedi prima di abbonarti, Pro si sblocca anche sugli altri dispositivi con lo stesso ID.


Gratis, senza account
- Apri, modifica, ascolta ed esporta qualsiasi spartito in PDF o MusicXML. Spartiti importati e liberi di qualsiasi lunghezza
- Nuove partiture fino a 20 battute
- Riproduzione con pianoforte, voce e archi. Gli strumenti già scritti in uno spartito importato suonano come sono scritti
- 1 pagina al mese da foto o PDF
- Durante la prova gratuita: fino a 3 pagine, senza limiti di battute e strumenti

Pro, mensile o annuale
- 20 pagine da foto o PDF e 30 minuti di registrazioni in note al mese
- Nessun limite di battute e strumenti, nessun banner

Pro+, mensile o annuale
- 50 pagine da foto o PDF e 90 minuti di registrazioni in note al mese
- Tutto quello che c'è in Pro

Gli abbonamenti vengono addebitati sul tuo account Google Play e si rinnovano automaticamente se non li disdici. Puoi gestirli o disdirli in Abbonamenti nel Google Play Store. I prezzi sono indicati nell’app prima dell’abbonamento e possono variare da paese a paese.
Condizioni d'uso: https://welegato.com/legal/terms/
Privacy: https://welegato.com/legal/

In italiano, inglese, tedesco, coreano, francese, cinese, spagnolo e russo.

Hai una domanda? Scrivici pure.

Da Vicino Labs. Facciamo app per chi fa musica.
```

### Play ko-KR 전체 설명 전문

```text
태블릿과 휴대폰에서 쉽게 쓰고 고치는 악보 편집기예요.
빈 오선에서 시작해도 되고, 종이 악보를 찍거나, 노래하거나, 파일을 열거나, 무료 악보를 골라 시작해도 돼요. 다 고친 악보는 PDF로, 파트보로, 그림으로, MusicXML로 내보내요.
쓰고 고치고 듣고 내보내는 일은 모두 무료예요. 계정도 필요 없어요.


설명서 없이 고쳐요

음표, 쉼표, 붙임줄, 이음줄, 셈여림, 도돌이표, 가사, 손가락 번호까지.
스타일러스 펜으로 그리거나, 오선을 손가락으로 짚거나, 화면 건반을 눌러 넣어요. 음표를 복사해 붙일 수도 있어요.
고칠 것을 말로 적으면 끼아베가 미리 보여 주고, 확인한 뒤에 바꿔요.


어떤 악보든 들여와요

직접 한 음씩 써요. 펜, 손가락, 화면 건반 무엇으로든요.
종이 악보를 카메라로 찍거나 사진·PDF를 골라요. 읽은 악보는 원본 옆에 두고 한 마디씩 맞춰 볼 수 있어요.
마이크에 노래하거나 피아노를 치면 음표로 적혀요. 녹음해 둔 파일을 골라도 돼요.
MusicXML과 MuseScore 파일을 열어요.
무료 악보 1,548곡에서 시작해도 돼요. 슈베르트, 슈만, 브람스의 가곡과 하이든, 모차르트의 현악 사중주가 들어 있어요.


어디로든 내보내요

파트보를 따로 뽑아요. 합창이나 앙상블에서 사람마다 자기 줄만 받아 연습할 수 있어요.
A4, 레터, A3, B4, A5로, 세로나 가로로, 크게나 작게 PDF를 만들어요. 바로 인쇄해도 돼요.
한 장을 그림으로 메신저나 메일로 보내요.
MusicXML과 압축 .mxl은 MuseScore, 시벨리우스, 피날레, 도리코에서 그대로 열려요. 내 악보가 한 앱에 묶이지 않아요.
PDF로 저장하면 악보 보기 앱 렛지에서 바로 열려요.


내 조, 내 음역으로

노래하는 사람이 만든 앱이라, 내 음역을 정해 두면 곡의 음역과 나란히 보여 줘요.
반음씩 또는 조를 골라 옮겨요. 먼저 들어 보고 정하면 돼요. 반주도 함께 따라와요.


듣고 연습해요

악보 전체를 재생하고, 한 구간을 되풀이하고, 예비박을 넣고, 내 파트를 크게 들을 수 있어요.
A4 = 440부터 444 Hz까지 맞춰요.


끼아베에게 물어보기

쓰다가 막히면 앱 안에서 물어보세요. 지금 보고 있는 화면을 알고 답해요.


무료로, Pro는 필요할 때만

무료로, 계정 없이:
• 어떤 악보든 열고, 고치고, 재생하고, PDF나 MusicXML로 내보내요. 가져온 악보와 무료 악보는 길이와 상관없이 열려요.
• 새로 만드는 악보는 20마디까지예요.
• 재생 악기는 피아노, 목소리, 현악 합주예요. 가져온 악보에 이미 적힌 악기는 그대로 울려요.
• 사진·PDF 변환은 한 달에 1쪽이에요.
• 무료 체험 기간 동안은 3쪽까지 변환하고, 마디와 악기 제한이 없어요.

Pro (월 또는 연):
• 한 달 20쪽 변환
• 한 달 30분 녹음을 악보로
• 마디·재생 악기 제한 없음, 배너 없음

Pro+ (월 또는 연):
• 한 달 50쪽 변환
• 한 달 90분 녹음을 악보로
• Pro의 모든 것

구독료는 Google Play 계정으로 결제돼요. 해지하지 않으면 같은 기간으로 자동 갱신돼요. 관리와 해지는 Google Play 스토어의 구독 메뉴에서 할 수 있어요. 가격은 구독 전에 앱에서 보여 드리고, 나라마다 다를 수 있어요.
이용약관: https://welegato.com/legal/terms/
개인정보처리방침: https://welegato.com/legal/

아이폰과 아이패드에서도 같은 위레가토 아이디로 쓸 수 있어요. 악보는 PDF나 MusicXML로 옮겨요. 로그인하고 구독하면 다른 기기에서도 같은 아이디로 Pro가 풀려요.

8개 언어: 한국어, 영어, 독일어, 이탈리아어, 프랑스어, 중국어, 스페인어, 러시아어.

Vicino Labs가 만들었어요. 음악 하는 사람들을 위한 앱을 만들어요.
```

## 2. 현재 문구 — Apple

> 2026-12-15 ASC 재조회로 확정된 현재값은 아래 「Apple 현재값 확정」 절이 기준입니다. 이 절에 남은 미확인 표시는 재조회 전 기록입니다.

아래는 2026-12-13 기록입니다. ASC 재조회로 확정한 현재값과 대조 결과는 「Apple 현재값 확정」 절에 있습니다.

- Apple de 가게: 버전 1.0, 이름(변경 기록) Musiknoten-Programm: Chiave, 릴리스 노트: 비어 있음
- Apple kr 가게: 버전 1.0, 이름(변경 기록) 악보편집 + 사진·PDF·녹음, 조옮김: 끼아베, 릴리스 노트: 비어 있음
- Apple gb 가게: 버전 1.0, 이름은 확정 절 참조, 릴리스 노트: 비어 있음

### Apple de-DE (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: Musiknoten-Programm: Chiave (27자)
- 부제: Einfach scannen und bearbeiten (30자)
- 키워드: Notenprogramm,Notensatz,Noten,Notenscanner,transponieren,Partitur,MusicXML,Komponieren,Chor,Klavier (99자)
- 홍보 문구: Neu: 1.548 freie Noten. Schuberts „Die Forelle“, Mozarts Streichquartette: öffnen, anpassen, in Ihre Tonart bringen.

설명 전문:

```text
Das vergilbte Heft aus der Klavierbank.
Noten voller Bleistift, von einer Lehrerin, die Sie vor Jahren hatten.
Es fehlt nur hier und da etwas. Alles neu abschreiben kostet einen Nachmittag, und ein Notenprogramm will erst einmal gelernt sein.

Chiave fängt mit einem Foto dieser Seite an.
Fotografieren Sie die Noten oder öffnen Sie ein PDF, und daraus werden Noten, die Sie bearbeiten können. Das Ergebnis liegt neben dem Original, Takt für Takt zum Vergleichen. Ein falscher Ton? Antippen, ändern, fertig.

Oder Sie beginnen mit leeren Notenlinien.
Mit dem Apple Pencil gezeichnete Noten bleiben Noten. Auf der Bildschirm-Klaviatur tippen geht auch. Oder Sie sagen einfach: „Takt 5, Gesang, mf.“ Sie sehen die Änderung, bevor sie übernommen wird.

Eine Melodie, die Ihnen nicht aus dem Kopf geht? Summen Sie sie. Am Klavier spielen oder eine vorhandene Aufnahme wählen geht genauso, am Ende steht sie im System.
MusicXML- und MuseScore-Dateien öffnen sich einfach.

Lieber gleich spielen als korrigieren? 1.548 freie Noten warten: Lieder von Schubert und Brahms, Streichquartette von Haydn und Mozart.


Bitte einen halben Ton tiefer

Falls Sie das schon einmal am Tag vor der Gesangsstunde zu Ihrer Begleitung gesagt haben.
Chiave hat ein Sänger gemacht. Hinterlegen Sie Ihren Stimmumfang, und er steht direkt neben dem Umfang des Stücks. Schieben Sie Halbton für Halbton nach unten und hören Sie vorher hinein. Die Begleitung geht mit.
Passt es? Dann geht das PDF an Ihre Pianistin.


Am Abend vor der Chorprobe

Für jede Stimme eigene Noten zu machen, kostete früher den ganzen Abend.
In Chiave wählen Sie eine Stimme und bekommen nur diese Zeile als PDF. Ausdrucken oder als Bild in den Gruppenchat stellen.
Jemand im Chor arbeitet mit einem anderen Programm? Schicken Sie MusicXML. Das öffnet sich in MuseScore, Sibelius, Finale und Dorico. Ihre Noten bleiben nie in einer App gefangen.
Das PDF öffnet sich auch direkt in der Noten-App Leggii.

Zum Üben einfach abspielen lassen und mitsingen oder mitspielen. Die schwere Stelle wiederholen, einzählen lassen, die eigene Stimme lauter. Der Stimmton reicht von A4 = 440 bis 444, für alle, die in Orchesterstimmung proben.

Nicht weiter? Tippen Sie in der App auf „Chiave fragen“. Chiave weiß, auf welchem Bildschirm Sie gerade sind.

Auf Handy und Tablet mit derselben welegato-ID nutzen. Noten wandern als PDF oder MusicXML von Gerät zu Gerät.


Kostenlos und ohne Konto
- Jede Partitur öffnen, bearbeiten, abspielen und als PDF oder MusicXML exportieren. Importierte und freie Noten in jeder Länge
- Neue Noten bis 20 Takte
- Wiedergabe mit Klavier, Stimme und Streichensemble. Instrumente, die in importierten Noten schon stehen, klingen wie notiert
- 1 umgewandelte Seite pro Monat
- Während der kostenlosen Testphase bis zu 3 Seiten, ohne Takt- und Instrumentgrenze

Pro, monatlich oder jährlich
- 20 umgewandelte Seiten und 30 Minuten Aufnahmen in Noten pro Monat
- Keine Takt- und Instrumentgrenze, kein Banner

Pro+, monatlich oder jährlich
- 50 umgewandelte Seiten und 90 Minuten Aufnahmen in Noten pro Monat
- Alles aus Pro

Abonnements werden über Ihren Apple Account abgerechnet und verlängern sich automatisch um denselben Zeitraum, wenn Sie nicht mindestens 24 Stunden vor Ablauf kündigen. Verwalten und kündigen können Sie in den Einstellungen Ihres Apple Accounts. Die Preise sehen Sie vor dem Abschluss in der App, sie können je nach Land abweichen.
Nutzungsbedingungen: https://welegato.com/legal/terms/
Datenschutz: https://welegato.com/legal/

Auf Deutsch, Englisch, Koreanisch, Italienisch, Französisch, Chinesisch, Spanisch und Russisch.

Fragen? Schreiben Sie uns.

Von Vicino Labs. Wir machen Apps für Menschen, die Musik machen.
```

### Apple en-US (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: Sheet Music Editor: Chiave (26자)
- 부제: Scan, record, edit. Made easy. (30자)
- 키워드: notation,score,import,composer,transpose,musicxml,compose,piano,choir,lyrics,practice,parts,export (98자)
- 홍보 문구: 1,548 free scores just landed. Schubert's The Trout, Mozart's quartets: open one, fix what you need, put it in your key.

설명 전문:

```text
The old book from the piano bench.
A score covered in pencil from a teacher you had years ago.
It only needs a few changes. Copying it out by hand takes an afternoon, and notation software wants you to read the manual first.

Chiave starts with a photo of that page.
Take a picture or open a PDF and it becomes a score you can edit. The result sits next to the original, so you can check it bar by bar. Wrong note? Tap it and fix it. Done.

Or start on an empty staff.
Draw notes with Apple Pencil and they stay notes. Tap them in on the on-screen piano. Or just say "add mf to the voice in bar 5". You see the change before it happens.

Got a tune stuck in your head? Hum it. Play it on the piano, or pick a recording you already have, and it ends up on the staff.
MusicXML and MuseScore files simply open.

And if you'd rather play than fix, there are 1,548 free scores to choose from: Schubert and Brahms songs, Haydn and Mozart string quartets.


Half a step down, please

If you've ever said that to your accompanist the day before a lesson.
Chiave was built by a singer. Set your range and it sits right next to the range of the piece. Move it down a semitone at a time and listen first. The accompaniment comes along.
Happy with it? Send the PDF to your pianist.


The night before choir

Making a part for every singer used to take the whole evening.
In Chiave you pick a part and get just that line as a PDF. Print it, or drop it into the group chat as an image.
Someone in the choir uses other software? Send MusicXML. It opens in MuseScore, Sibelius, Finale and Dorico. Your scores never get stuck in one app.
The PDF also opens straight in the score reader Leggii.

When you practise, let it play and sing or play along. Loop the hard bit, add a count-in, turn your own part up. Tuning goes from A4 = 440 to 444, for those who rehearse at orchestra pitch.

Stuck? Tap Ask Chiave inside the app. It knows which screen you're on.

Use it on your phone and your tablet with the same welegato ID. Move scores between devices as PDF or MusicXML.


Free, no account needed
- Open, edit, play back and export any score as PDF or MusicXML. Imported and free scores open at any length
- New scores up to 20 bars
- Playback with piano, voice and string ensemble. Instruments already written in an imported score play as written
- 1 scanned page a month
- During the free trial: up to 3 pages, no bar or instrument limits

Pro, monthly or yearly
- 20 scanned pages and 30 minutes of recordings into notes a month
- No bar or instrument limits, no banner

Pro+, monthly or yearly
- 50 scanned pages and 90 minutes of recordings into notes a month
- Everything in Pro

Subscriptions are charged to your Apple Account and renew automatically for the same period unless cancelled at least 24 hours before the end of the current period. Manage or cancel them in your Apple Account settings. Prices are shown in the app before you subscribe and may vary by country.
Terms of Use: https://welegato.com/legal/terms/
Privacy Policy: https://welegato.com/legal/

In English, German, Korean, Italian, French, Chinese, Spanish and Russian.

Questions? Just write to us.

Made by Vicino Labs. We make apps for people who make music.
```

### Apple fr-FR (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: Éditeur de partitions: Chiave (29자)
- 부제: Facile à scanner et à modifier (30자)
- 키워드: partition,notation,solfège,transposer,musicxml,écriture,chorale,piano,chant,paroles,composer (92자)
- 홍보 문구: 1 548 partitions libres viennent d'arriver. La Truite de Schubert, les quatuors de Mozart : ouvrez, corrigez, mettez dans votre tonalité.

설명 전문:

```text
La vieille partition rangée dans le banc du piano.
Celle couverte de crayon, du temps de votre prof au conservatoire.
Il n'y a que deux ou trois choses à changer. Tout recopier à la main prend un après-midi, et les logiciels de partition demandent d'abord de lire le mode d'emploi.

Chiave commence par une photo de cette page.
Prenez-la en photo ou ouvrez un PDF, et elle devient une partition modifiable. Le résultat reste à côté de l'original pour vérifier mesure par mesure. Une fausse note ? On la touche, on la corrige. C'est fait.

Ou partez d'une portée vide.
Les notes dessinées à l'Apple Pencil restent des notes. On peut aussi les taper sur le clavier à l'écran. Ou simplement dire : « mesure 5, voix, mf ». Vous voyez le changement avant qu'il soit appliqué.

Un air qui vous trotte dans la tête ? Fredonnez-le. Jouez-le au piano ou choisissez un enregistrement que vous avez déjà : il arrive sur la portée.
Les fichiers MusicXML et MuseScore s'ouvrent, tout simplement.

Plus envie de jouer que de corriger ? 1 548 partitions libres vous attendent : mélodies de Schubert et Brahms, quatuors à cordes de Haydn et Mozart.


Un demi-ton plus bas, s'il vous plaît

Si vous l'avez déjà demandé à votre pianiste la veille d'un cours.
Chiave a été conçue par un chanteur. Indiquez votre tessiture, elle s'affiche juste à côté de celle du morceau. Descendez demi-ton par demi-ton et écoutez avant de choisir. L'accompagnement suit.
Ça vous va ? Envoyez le PDF au pianiste.


La veille de la répétition

Préparer la partie de chaque pupitre prenait toute la soirée.
Dans Chiave, vous choisissez une partie et vous n'obtenez que cette ligne en PDF. Imprimez-la, ou postez-la en image dans le groupe du chœur.
Quelqu'un utilise un autre logiciel ? Envoyez le MusicXML. Il s'ouvre dans MuseScore, Sibelius, Finale et Dorico. Vos partitions ne restent jamais enfermées dans une app.
Le PDF s'ouvre aussi directement dans Leggii, l'app de lecture de partitions.

Pour travailler, lancez la lecture et chantez ou jouez avec. Bouclez le passage difficile, ajoutez un décompte, montez votre partie. Le diapason va de A4 = 440 à 444, pour ceux qui répètent au diapason de l'orchestre.

Vous bloquez ? Touchez « Demander à Chiave » dans l'app. Chiave sait sur quel écran vous êtes.

Utilisez-la sur téléphone et tablette avec le même identifiant welegato. Les partitions passent d'un appareil à l'autre en PDF ou en MusicXML.


Gratuit, sans compte
- Ouvrir, modifier, écouter et exporter n'importe quelle partition en PDF ou MusicXML. Partitions importées et libres de toute longueur
- Nouvelles partitions jusqu'à 20 mesures
- Lecture au piano, à la voix et à l'ensemble à cordes. Les instruments déjà écrits dans une partition importée jouent tels qu'écrits
- 1 page par mois depuis une photo ou un PDF
- Pendant l'essai gratuit : jusqu'à 3 pages, sans limite de mesures ni d'instruments

Pro, au mois ou à l'année
- 20 pages converties et 30 minutes d'enregistrements en notes par mois
- Sans limite de mesures ni d'instruments, sans bannière

Pro+, au mois ou à l'année
- 50 pages converties et 90 minutes d'enregistrements en notes par mois
- Tout ce qu'offre Pro

Les abonnements sont facturés sur votre compte Apple et se renouvellent automatiquement pour la même durée, sauf résiliation au moins 24 heures avant la fin de la période en cours. Gérez-les ou résiliez-les dans les réglages de votre compte Apple. Les prix sont affichés dans l'app avant l'abonnement et peuvent varier selon le pays.
Conditions d'utilisation : https://welegato.com/legal/terms/
Confidentialité : https://welegato.com/legal/

En français, anglais, allemand, coréen, italien, chinois, espagnol et russe.

Une question ? Écrivez-nous.

Par Vicino Labs. Nous faisons des apps pour celles et ceux qui font de la musique.
```

### Apple it (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: Editor di spartiti: Chiave (26자)
- 부제: Scansiona e modifica, è facile (30자)
- 키워드: spartito,notazione,partitura,trasporre,musicxml,solfeggio,coro,pianoforte,canto,testo,parti,comporre (100자)
- 홍보 문구: Sono arrivati 1.548 spartiti liberi. La trota di Schubert, i quartetti di Mozart: aprili, sistemali, portali nella tua tonalità.

설명 전문:

```text
Lo spartito ingiallito dentro la panca del pianoforte.
Quello pieno di segni a matita della maestra del conservatorio.
Basterebbe cambiare due o tre cose. Ricopiarlo a mano è un pomeriggio intero, e i programmi di notazione vogliono prima che impari il manuale.

Chiave comincia da una foto di quella pagina.
Scatti una foto o apri un PDF, e diventa uno spartito che puoi modificare. Il risultato resta accanto all'originale, così lo controlli battuta per battuta. Una nota sbagliata? La tocchi e la correggi. Fatto.

Oppure parti dal pentagramma vuoto.
Le note disegnate con Apple Pencil restano note. Puoi anche toccarle sulla tastiera dello schermo. O dire semplicemente: "battuta 5, voce, mf". Vedi la modifica prima che venga applicata.

Hai una melodia in testa? Canticchiala. Suonala al pianoforte o scegli una registrazione che hai già: finisce sul pentagramma.
I file MusicXML e MuseScore si aprono e basta.

Se hai più voglia di suonare che di correggere, ci sono 1.548 spartiti liberi: Lieder di Schubert e Brahms, quartetti d'archi di Haydn e Mozart.


Me lo abbassi di mezzo tono?

Se l'hai mai chiesto al pianista il giorno prima della lezione.
Chiave l'ha fatta un cantante. Imposti la tua estensione e la vedi accanto a quella del brano. Scendi di un semitono alla volta e ascolti prima di decidere. L'accompagnamento viene giù con te.
Ti piace? Mandi il PDF al pianista.


La sera prima della prova del coro

Preparare la parte di ogni voce si mangiava tutta la serata.
In Chiave scegli una parte e ottieni solo quella linea in PDF. La stampi o la mandi come immagine nella chat del coro.
Qualcuno nel coro usa un altro programma? Mandagli il MusicXML. Si apre in MuseScore, Sibelius, Finale e Dorico. I tuoi spartiti non restano mai chiusi in un'app.
Il PDF si apre anche direttamente in Leggii, l'app per leggere gli spartiti.

Per studiare, lascialo suonare e canta o suona insieme. Ripeti il passaggio difficile, aggiungi il conteggio, alza la tua parte. Il diapason va da A4 = 440 a 444, per chi prova all'intonazione dell'orchestra.

Ti sei bloccato? Tocca "Chiedi a Chiave" nell'app. Sa in quale schermata ti trovi.

Usala su telefono e tablet con lo stesso ID welegato. Gli spartiti passano da un dispositivo all'altro in PDF o MusicXML.


Gratis, senza account
- Apri, modifica, ascolta ed esporta qualsiasi spartito in PDF o MusicXML. Spartiti importati e liberi di qualsiasi lunghezza
- Nuove partiture fino a 20 battute
- Riproduzione con pianoforte, voce e archi. Gli strumenti già scritti in uno spartito importato suonano come sono scritti
- 1 pagina al mese da foto o PDF
- Durante la prova gratuita: fino a 3 pagine, senza limiti di battute e strumenti

Pro, mensile o annuale
- 20 pagine da foto o PDF e 30 minuti di registrazioni in note al mese
- Nessun limite di battute e strumenti, nessun banner

Pro+, mensile o annuale
- 50 pagine da foto o PDF e 90 minuti di registrazioni in note al mese
- Tutto quello che c'è in Pro

Gli abbonamenti vengono addebitati sul tuo Account Apple e si rinnovano automaticamente per lo stesso periodo, a meno che non li disdica almeno 24 ore prima della fine del periodo in corso. Puoi gestirli o disdirli nelle impostazioni del tuo Account Apple. I prezzi sono indicati nell'app prima dell'abbonamento e possono variare da paese a paese.
Condizioni d'uso: https://welegato.com/legal/terms/
Privacy: https://welegato.com/legal/

In italiano, inglese, tedesco, coreano, francese, cinese, spagnolo e russo.

Hai una domanda? Scrivici pure.

Da Vicino Labs. Facciamo app per chi fa musica.
```

### Apple ko (출처 2026-12-13 기록, 확정값은 아래 절 참조)

- 이름: 악보편집 + 사진·PDF·녹음, 조옮김: 끼아베 (26자)
- 부제: 찍어도, 노래해도 고칠 수 있는 악보가 돼요 (24자)
- 키워드: 악보편집기,기보,작곡,조옮김,이조,음역,가사,합창,반주,피아노,성악,파트보,MusicXML,악보스캔,오선지,편곡,무료악보,연습,가곡,악보앱,작곡앱,피아노악보 (87자)
- 홍보 문구: 무료 악보 1,548곡이 들어왔어요. 슈베르트·브람스 가곡과 하이든·모차르트 현악 사중주를 바로 열어 고치고, 조를 옮기고, 들으면서 연습해 보세요.

설명 전문:

```text
아이패드와 휴대폰에서 쉽게 쓰고 고치는 악보 편집기예요.
빈 오선에서 시작해도 되고, 종이 악보를 찍거나, 노래하거나, 파일을 열거나, 무료 악보를 골라 시작해도 돼요. 다 고친 악보는 PDF로, 파트보로, 그림으로, MusicXML로 내보내요.
쓰고 고치고 듣고 내보내는 일은 모두 무료예요. 계정도 필요 없어요.


설명서 없이 고쳐요

음표, 쉼표, 붙임줄, 이음줄, 셈여림, 도돌이표, 가사, 손가락 번호까지.
애플 펜슬로 그리거나, 오선을 손가락으로 짚거나, 화면 건반을 눌러 넣어요. 음표를 복사해 붙일 수도 있어요.
고칠 것을 말로 적으면 끼아베가 미리 보여 주고, 확인한 뒤에 바꿔요.


어떤 악보든 들여와요

직접 한 음씩 써요. 펜, 손가락, 화면 건반 무엇으로든요.
종이 악보를 카메라로 찍거나 사진·PDF를 골라요. 읽은 악보는 원본 옆에 두고 한 마디씩 맞춰 볼 수 있어요.
마이크에 노래하거나 피아노를 치면 음표로 적혀요. 녹음해 둔 파일을 골라도 돼요.
MusicXML과 MuseScore 파일을 열어요.
무료 악보 1,548곡에서 시작해도 돼요. 슈베르트, 슈만, 브람스의 가곡과 하이든, 모차르트의 현악 사중주가 들어 있어요.


어디로든 내보내요

파트보를 따로 뽑아요. 합창이나 앙상블에서 사람마다 자기 줄만 받아 연습할 수 있어요.
A4, 레터, A3, B4, A5로, 세로나 가로로, 크게나 작게 PDF를 만들어요. 바로 인쇄해도 돼요.
한 장을 그림으로 메신저나 메일로 보내요.
MusicXML과 압축 .mxl은 MuseScore, 시벨리우스, 피날레, 도리코에서 그대로 열려요. 내 악보가 한 앱에 묶이지 않아요.
PDF로 저장하면 악보 보기 앱 렛지에서 바로 열려요.


내 조, 내 음역으로

노래하는 사람이 만든 앱이라, 내 음역을 정해 두면 곡의 음역과 나란히 보여 줘요.
반음씩 또는 조를 골라 옮겨요. 먼저 들어 보고 정하면 돼요. 반주도 함께 따라와요.


듣고 연습해요

악보 전체를 재생하고, 한 구간을 되풀이하고, 예비박을 넣고, 내 파트를 크게 들을 수 있어요.
A4 = 440부터 444 Hz까지 맞춰요.


끼아베에게 물어보기

쓰다가 막히면 앱 안에서 물어보세요. 지금 보고 있는 화면을 알고 답해요.


무료로, Pro는 필요할 때만

무료로, 계정 없이:
• 어떤 악보든 열고, 고치고, 재생하고, PDF나 MusicXML로 내보내요. 가져온 악보와 무료 악보는 길이와 상관없이 열려요.
• 새로 만드는 악보는 20마디까지예요.
• 재생 악기는 피아노, 목소리, 현악 합주예요. 가져온 악보에 이미 적힌 악기는 그대로 울려요.
• 사진·PDF 변환은 한 달에 1쪽이에요.
• 무료 체험 기간 동안은 3쪽까지 변환하고, 마디와 악기 제한이 없어요.

Pro (월 또는 연):
• 한 달 20쪽 변환
• 한 달 30분 녹음을 악보로
• 마디·재생 악기 제한 없음, 배너 없음

Pro+ (월 또는 연):
• 한 달 50쪽 변환
• 한 달 90분 녹음을 악보로
• Pro의 모든 것

구독료는 Apple 계정으로 결제돼요. 지금 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 기간으로 자동 갱신돼요. 관리와 해지는 Apple 계정 설정에서 할 수 있어요. 가격은 구독 전에 앱에서 보여 드리고, 나라마다 다를 수 있어요.
이용약관: https://welegato.com/legal/terms/
개인정보처리방침: https://welegato.com/legal/

휴대폰에서도 태블릿에서도 같은 위레가토 아이디로 로그인해요. 악보는 PDF나 MusicXML로 기기 사이에 옮길 수 있어요.

8개 언어: 한국어, 영어, 독일어, 이탈리아어, 프랑스어, 중국어, 스페인어, 러시아어.

Vicino Labs가 만들었어요. 음악 하는 사람들을 위한 앱을 만들어요.
```

Apple 스페인어·러시아어·중국어 칸은 12-13 기록에도 없어요. en-GB 칸도 없어요.

## Apple 현재값 확정 (2026-12-15 ASC 재조회, 읽기만 함)

- App Store Connect 키를 새로 넣은 뒤 ASO Studio로 다시 읽었습니다. 스토어 글은 수정하지 않았습니다.
- Apple ID `6833407293`, 번들 `com.vicinolabs.chiave`, appInfo 상태 `READY_FOR_SALE`, 최신 버전 `1.0` 상태 `READY_FOR_SALE` 플랫폼 `IOS`입니다.
- Apple 현지화 칸은 5개입니다: `de-DE`, `en-US`, `fr-FR`, `it`, `ko`. en-GB 칸은 없습니다.

| 언어 | 이름 (자) | 부제 (자) | 키워드 (자) | 홍보 문구 (자) | 설명 (자) |
|---|---|---|---:|---:|---:|
| de-DE | Musiknoten-Programm: Chiave (27) | Einfach scannen und bearbeiten (30) | 99 | 116 | 3709 |
| en-US | Sheet Music Editor: Chiave (26) | Scan, record, edit. Made easy. (30) | 98 | 120 | 3220 |
| fr-FR | Éditeur de partitions: Chiave (29) | Facile à scanner et à modifier (30) | 92 | 137 | 3797 |
| it | Editor di spartiti: Chiave (26) | Scansiona e modifica, è facile (30) | 100 | 128 | 3558 |
| ko | 악보편집 + 사진·PDF·녹음, 조옮김: 끼아베 (26) | 찍어도, 노래해도 고칠 수 있는 악보가 돼요 (24) | 87 | 83 | 1864 |

### 2026-12-13 기록과 다른 곳

- `de-DE`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `en-US`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `fr-FR`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `it`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.
- `ko`: 2026-12-13 기록과 이름, 부제, 키워드, 홍보 문구, 설명이 모두 같습니다.

### 언어별 현재값 전문

#### de-DE

- 이름 (27자): Musiknoten-Programm: Chiave
- 부제 (30자): Einfach scannen und bearbeiten
- 키워드 (99자): `Notenprogramm,Notensatz,Noten,Notenscanner,transponieren,Partitur,MusicXML,Komponieren,Chor,Klavier`
- 홍보 문구 (116자): Neu: 1.548 freie Noten. Schuberts „Die Forelle“, Mozarts Streichquartette: öffnen, anpassen, in Ihre Tonart bringen.
- 마케팅 URL: https://vicinolabs.com/chiave/
- 지원 URL: https://vicinolabs.com/chiave/
- 설명 (3709자):

```text
Das vergilbte Heft aus der Klavierbank.
Noten voller Bleistift, von einer Lehrerin, die Sie vor Jahren hatten.
Es fehlt nur hier und da etwas. Alles neu abschreiben kostet einen Nachmittag, und ein Notenprogramm will erst einmal gelernt sein.

Chiave fängt mit einem Foto dieser Seite an.
Fotografieren Sie die Noten oder öffnen Sie ein PDF, und daraus werden Noten, die Sie bearbeiten können. Das Ergebnis liegt neben dem Original, Takt für Takt zum Vergleichen. Ein falscher Ton? Antippen, ändern, fertig.

Oder Sie beginnen mit leeren Notenlinien.
Mit dem Apple Pencil gezeichnete Noten bleiben Noten. Auf der Bildschirm-Klaviatur tippen geht auch. Oder Sie sagen einfach: „Takt 5, Gesang, mf.“ Sie sehen die Änderung, bevor sie übernommen wird.

Eine Melodie, die Ihnen nicht aus dem Kopf geht? Summen Sie sie. Am Klavier spielen oder eine vorhandene Aufnahme wählen geht genauso, am Ende steht sie im System.
MusicXML- und MuseScore-Dateien öffnen sich einfach.

Lieber gleich spielen als korrigieren? 1.548 freie Noten warten: Lieder von Schubert und Brahms, Streichquartette von Haydn und Mozart.


Bitte einen halben Ton tiefer

Falls Sie das schon einmal am Tag vor der Gesangsstunde zu Ihrer Begleitung gesagt haben.
Chiave hat ein Sänger gemacht. Hinterlegen Sie Ihren Stimmumfang, und er steht direkt neben dem Umfang des Stücks. Schieben Sie Halbton für Halbton nach unten und hören Sie vorher hinein. Die Begleitung geht mit.
Passt es? Dann geht das PDF an Ihre Pianistin.


Am Abend vor der Chorprobe

Für jede Stimme eigene Noten zu machen, kostete früher den ganzen Abend.
In Chiave wählen Sie eine Stimme und bekommen nur diese Zeile als PDF. Ausdrucken oder als Bild in den Gruppenchat stellen.
Jemand im Chor arbeitet mit einem anderen Programm? Schicken Sie MusicXML. Das öffnet sich in MuseScore, Sibelius, Finale und Dorico. Ihre Noten bleiben nie in einer App gefangen.
Das PDF öffnet sich auch direkt in der Noten-App Leggii.

Zum Üben einfach abspielen lassen und mitsingen oder mitspielen. Die schwere Stelle wiederholen, einzählen lassen, die eigene Stimme lauter. Der Stimmton reicht von A4 = 440 bis 444, für alle, die in Orchesterstimmung proben.

Nicht weiter? Tippen Sie in der App auf „Chiave fragen“. Chiave weiß, auf welchem Bildschirm Sie gerade sind.

Auf Handy und Tablet mit derselben welegato-ID nutzen. Noten wandern als PDF oder MusicXML von Gerät zu Gerät.


Kostenlos und ohne Konto
- Jede Partitur öffnen, bearbeiten, abspielen und als PDF oder MusicXML exportieren. Importierte und freie Noten in jeder Länge
- Neue Noten bis 20 Takte
- Wiedergabe mit Klavier, Stimme und Streichensemble. Instrumente, die in importierten Noten schon stehen, klingen wie notiert
- 1 umgewandelte Seite pro Monat
- Während der kostenlosen Testphase bis zu 3 Seiten, ohne Takt- und Instrumentgrenze

Pro, monatlich oder jährlich
- 20 umgewandelte Seiten und 30 Minuten Aufnahmen in Noten pro Monat
- Keine Takt- und Instrumentgrenze, kein Banner

Pro+, monatlich oder jährlich
- 50 umgewandelte Seiten und 90 Minuten Aufnahmen in Noten pro Monat
- Alles aus Pro

Abonnements werden über Ihren Apple Account abgerechnet und verlängern sich automatisch um denselben Zeitraum, wenn Sie nicht mindestens 24 Stunden vor Ablauf kündigen. Verwalten und kündigen können Sie in den Einstellungen Ihres Apple Accounts. Die Preise sehen Sie vor dem Abschluss in der App, sie können je nach Land abweichen.
Nutzungsbedingungen: https://welegato.com/legal/terms/
Datenschutz: https://welegato.com/legal/

Auf Deutsch, Englisch, Koreanisch, Italienisch, Französisch, Chinesisch, Spanisch und Russisch.

Fragen? Schreiben Sie uns.

Von Vicino Labs. Wir machen Apps für Menschen, die Musik machen.
```

#### en-US

- 이름 (26자): Sheet Music Editor: Chiave
- 부제 (30자): Scan, record, edit. Made easy.
- 키워드 (98자): `notation,score,import,composer,transpose,musicxml,compose,piano,choir,lyrics,practice,parts,export`
- 홍보 문구 (120자): 1,548 free scores just landed. Schubert's The Trout, Mozart's quartets: open one, fix what you need, put it in your key.
- 마케팅 URL: https://vicinolabs.com/chiave/
- 지원 URL: https://vicinolabs.com/chiave/
- 설명 (3220자):

```text
The old book from the piano bench.
A score covered in pencil from a teacher you had years ago.
It only needs a few changes. Copying it out by hand takes an afternoon, and notation software wants you to read the manual first.

Chiave starts with a photo of that page.
Take a picture or open a PDF and it becomes a score you can edit. The result sits next to the original, so you can check it bar by bar. Wrong note? Tap it and fix it. Done.

Or start on an empty staff.
Draw notes with Apple Pencil and they stay notes. Tap them in on the on-screen piano. Or just say "add mf to the voice in bar 5". You see the change before it happens.

Got a tune stuck in your head? Hum it. Play it on the piano, or pick a recording you already have, and it ends up on the staff.
MusicXML and MuseScore files simply open.

And if you'd rather play than fix, there are 1,548 free scores to choose from: Schubert and Brahms songs, Haydn and Mozart string quartets.


Half a step down, please

If you've ever said that to your accompanist the day before a lesson.
Chiave was built by a singer. Set your range and it sits right next to the range of the piece. Move it down a semitone at a time and listen first. The accompaniment comes along.
Happy with it? Send the PDF to your pianist.


The night before choir

Making a part for every singer used to take the whole evening.
In Chiave you pick a part and get just that line as a PDF. Print it, or drop it into the group chat as an image.
Someone in the choir uses other software? Send MusicXML. It opens in MuseScore, Sibelius, Finale and Dorico. Your scores never get stuck in one app.
The PDF also opens straight in the score reader Leggii.

When you practise, let it play and sing or play along. Loop the hard bit, add a count-in, turn your own part up. Tuning goes from A4 = 440 to 444, for those who rehearse at orchestra pitch.

Stuck? Tap Ask Chiave inside the app. It knows which screen you're on.

Use it on your phone and your tablet with the same welegato ID. Move scores between devices as PDF or MusicXML.


Free, no account needed
- Open, edit, play back and export any score as PDF or MusicXML. Imported and free scores open at any length
- New scores up to 20 bars
- Playback with piano, voice and string ensemble. Instruments already written in an imported score play as written
- 1 scanned page a month
- During the free trial: up to 3 pages, no bar or instrument limits

Pro, monthly or yearly
- 20 scanned pages and 30 minutes of recordings into notes a month
- No bar or instrument limits, no banner

Pro+, monthly or yearly
- 50 scanned pages and 90 minutes of recordings into notes a month
- Everything in Pro

Subscriptions are charged to your Apple Account and renew automatically for the same period unless cancelled at least 24 hours before the end of the current period. Manage or cancel them in your Apple Account settings. Prices are shown in the app before you subscribe and may vary by country.
Terms of Use: https://welegato.com/legal/terms/
Privacy Policy: https://welegato.com/legal/

In English, German, Korean, Italian, French, Chinese, Spanish and Russian.

Questions? Just write to us.

Made by Vicino Labs. We make apps for people who make music.
```

#### fr-FR

- 이름 (29자): Éditeur de partitions: Chiave
- 부제 (30자): Facile à scanner et à modifier
- 키워드 (92자): `partition,notation,solfège,transposer,musicxml,écriture,chorale,piano,chant,paroles,composer`
- 홍보 문구 (137자): 1 548 partitions libres viennent d'arriver. La Truite de Schubert, les quatuors de Mozart : ouvrez, corrigez, mettez dans votre tonalité.
- 마케팅 URL: https://vicinolabs.com/chiave/
- 지원 URL: https://vicinolabs.com/chiave/
- 설명 (3797자):

```text
La vieille partition rangée dans le banc du piano.
Celle couverte de crayon, du temps de votre prof au conservatoire.
Il n'y a que deux ou trois choses à changer. Tout recopier à la main prend un après-midi, et les logiciels de partition demandent d'abord de lire le mode d'emploi.

Chiave commence par une photo de cette page.
Prenez-la en photo ou ouvrez un PDF, et elle devient une partition modifiable. Le résultat reste à côté de l'original pour vérifier mesure par mesure. Une fausse note ? On la touche, on la corrige. C'est fait.

Ou partez d'une portée vide.
Les notes dessinées à l'Apple Pencil restent des notes. On peut aussi les taper sur le clavier à l'écran. Ou simplement dire : « mesure 5, voix, mf ». Vous voyez le changement avant qu'il soit appliqué.

Un air qui vous trotte dans la tête ? Fredonnez-le. Jouez-le au piano ou choisissez un enregistrement que vous avez déjà : il arrive sur la portée.
Les fichiers MusicXML et MuseScore s'ouvrent, tout simplement.

Plus envie de jouer que de corriger ? 1 548 partitions libres vous attendent : mélodies de Schubert et Brahms, quatuors à cordes de Haydn et Mozart.


Un demi-ton plus bas, s'il vous plaît

Si vous l'avez déjà demandé à votre pianiste la veille d'un cours.
Chiave a été conçue par un chanteur. Indiquez votre tessiture, elle s'affiche juste à côté de celle du morceau. Descendez demi-ton par demi-ton et écoutez avant de choisir. L'accompagnement suit.
Ça vous va ? Envoyez le PDF au pianiste.


La veille de la répétition

Préparer la partie de chaque pupitre prenait toute la soirée.
Dans Chiave, vous choisissez une partie et vous n'obtenez que cette ligne en PDF. Imprimez-la, ou postez-la en image dans le groupe du chœur.
Quelqu'un utilise un autre logiciel ? Envoyez le MusicXML. Il s'ouvre dans MuseScore, Sibelius, Finale et Dorico. Vos partitions ne restent jamais enfermées dans une app.
Le PDF s'ouvre aussi directement dans Leggii, l'app de lecture de partitions.

Pour travailler, lancez la lecture et chantez ou jouez avec. Bouclez le passage difficile, ajoutez un décompte, montez votre partie. Le diapason va de A4 = 440 à 444, pour ceux qui répètent au diapason de l'orchestre.

Vous bloquez ? Touchez « Demander à Chiave » dans l'app. Chiave sait sur quel écran vous êtes.

Utilisez-la sur téléphone et tablette avec le même identifiant welegato. Les partitions passent d'un appareil à l'autre en PDF ou en MusicXML.


Gratuit, sans compte
- Ouvrir, modifier, écouter et exporter n'importe quelle partition en PDF ou MusicXML. Partitions importées et libres de toute longueur
- Nouvelles partitions jusqu'à 20 mesures
- Lecture au piano, à la voix et à l'ensemble à cordes. Les instruments déjà écrits dans une partition importée jouent tels qu'écrits
- 1 page par mois depuis une photo ou un PDF
- Pendant l'essai gratuit : jusqu'à 3 pages, sans limite de mesures ni d'instruments

Pro, au mois ou à l'année
- 20 pages converties et 30 minutes d'enregistrements en notes par mois
- Sans limite de mesures ni d'instruments, sans bannière

Pro+, au mois ou à l'année
- 50 pages converties et 90 minutes d'enregistrements en notes par mois
- Tout ce qu'offre Pro

Les abonnements sont facturés sur votre compte Apple et se renouvellent automatiquement pour la même durée, sauf résiliation au moins 24 heures avant la fin de la période en cours. Gérez-les ou résiliez-les dans les réglages de votre compte Apple. Les prix sont affichés dans l'app avant l'abonnement et peuvent varier selon le pays.
Conditions d'utilisation : https://welegato.com/legal/terms/
Confidentialité : https://welegato.com/legal/

En français, anglais, allemand, coréen, italien, chinois, espagnol et russe.

Une question ? Écrivez-nous.

Par Vicino Labs. Nous faisons des apps pour celles et ceux qui font de la musique.
```

#### it

- 이름 (26자): Editor di spartiti: Chiave
- 부제 (30자): Scansiona e modifica, è facile
- 키워드 (100자): `spartito,notazione,partitura,trasporre,musicxml,solfeggio,coro,pianoforte,canto,testo,parti,comporre`
- 홍보 문구 (128자): Sono arrivati 1.548 spartiti liberi. La trota di Schubert, i quartetti di Mozart: aprili, sistemali, portali nella tua tonalità.
- 마케팅 URL: https://vicinolabs.com/chiave/
- 지원 URL: https://vicinolabs.com/chiave/
- 설명 (3558자):

```text
Lo spartito ingiallito dentro la panca del pianoforte.
Quello pieno di segni a matita della maestra del conservatorio.
Basterebbe cambiare due o tre cose. Ricopiarlo a mano è un pomeriggio intero, e i programmi di notazione vogliono prima che impari il manuale.

Chiave comincia da una foto di quella pagina.
Scatti una foto o apri un PDF, e diventa uno spartito che puoi modificare. Il risultato resta accanto all'originale, così lo controlli battuta per battuta. Una nota sbagliata? La tocchi e la correggi. Fatto.

Oppure parti dal pentagramma vuoto.
Le note disegnate con Apple Pencil restano note. Puoi anche toccarle sulla tastiera dello schermo. O dire semplicemente: "battuta 5, voce, mf". Vedi la modifica prima che venga applicata.

Hai una melodia in testa? Canticchiala. Suonala al pianoforte o scegli una registrazione che hai già: finisce sul pentagramma.
I file MusicXML e MuseScore si aprono e basta.

Se hai più voglia di suonare che di correggere, ci sono 1.548 spartiti liberi: Lieder di Schubert e Brahms, quartetti d'archi di Haydn e Mozart.


Me lo abbassi di mezzo tono?

Se l'hai mai chiesto al pianista il giorno prima della lezione.
Chiave l'ha fatta un cantante. Imposti la tua estensione e la vedi accanto a quella del brano. Scendi di un semitono alla volta e ascolti prima di decidere. L'accompagnamento viene giù con te.
Ti piace? Mandi il PDF al pianista.


La sera prima della prova del coro

Preparare la parte di ogni voce si mangiava tutta la serata.
In Chiave scegli una parte e ottieni solo quella linea in PDF. La stampi o la mandi come immagine nella chat del coro.
Qualcuno nel coro usa un altro programma? Mandagli il MusicXML. Si apre in MuseScore, Sibelius, Finale e Dorico. I tuoi spartiti non restano mai chiusi in un'app.
Il PDF si apre anche direttamente in Leggii, l'app per leggere gli spartiti.

Per studiare, lascialo suonare e canta o suona insieme. Ripeti il passaggio difficile, aggiungi il conteggio, alza la tua parte. Il diapason va da A4 = 440 a 444, per chi prova all'intonazione dell'orchestra.

Ti sei bloccato? Tocca "Chiedi a Chiave" nell'app. Sa in quale schermata ti trovi.

Usala su telefono e tablet con lo stesso ID welegato. Gli spartiti passano da un dispositivo all'altro in PDF o MusicXML.


Gratis, senza account
- Apri, modifica, ascolta ed esporta qualsiasi spartito in PDF o MusicXML. Spartiti importati e liberi di qualsiasi lunghezza
- Nuove partiture fino a 20 battute
- Riproduzione con pianoforte, voce e archi. Gli strumenti già scritti in uno spartito importato suonano come sono scritti
- 1 pagina al mese da foto o PDF
- Durante la prova gratuita: fino a 3 pagine, senza limiti di battute e strumenti

Pro, mensile o annuale
- 20 pagine da foto o PDF e 30 minuti di registrazioni in note al mese
- Nessun limite di battute e strumenti, nessun banner

Pro+, mensile o annuale
- 50 pagine da foto o PDF e 90 minuti di registrazioni in note al mese
- Tutto quello che c'è in Pro

Gli abbonamenti vengono addebitati sul tuo Account Apple e si rinnovano automaticamente per lo stesso periodo, a meno che non li disdica almeno 24 ore prima della fine del periodo in corso. Puoi gestirli o disdirli nelle impostazioni del tuo Account Apple. I prezzi sono indicati nell'app prima dell'abbonamento e possono variare da paese a paese.
Condizioni d'uso: https://welegato.com/legal/terms/
Privacy: https://welegato.com/legal/

In italiano, inglese, tedesco, coreano, francese, cinese, spagnolo e russo.

Hai una domanda? Scrivici pure.

Da Vicino Labs. Facciamo app per chi fa musica.
```

#### ko

- 이름 (26자): 악보편집 + 사진·PDF·녹음, 조옮김: 끼아베
- 부제 (24자): 찍어도, 노래해도 고칠 수 있는 악보가 돼요
- 키워드 (87자): `악보편집기,기보,작곡,조옮김,이조,음역,가사,합창,반주,피아노,성악,파트보,MusicXML,악보스캔,오선지,편곡,무료악보,연습,가곡,악보앱,작곡앱,피아노악보`
- 홍보 문구 (83자): 무료 악보 1,548곡이 들어왔어요. 슈베르트·브람스 가곡과 하이든·모차르트 현악 사중주를 바로 열어 고치고, 조를 옮기고, 들으면서 연습해 보세요.
- 마케팅 URL: https://vicinolabs.com/chiave/
- 지원 URL: https://vicinolabs.com/chiave/
- 설명 (1864자):

```text
아이패드와 휴대폰에서 쉽게 쓰고 고치는 악보 편집기예요.
빈 오선에서 시작해도 되고, 종이 악보를 찍거나, 노래하거나, 파일을 열거나, 무료 악보를 골라 시작해도 돼요. 다 고친 악보는 PDF로, 파트보로, 그림으로, MusicXML로 내보내요.
쓰고 고치고 듣고 내보내는 일은 모두 무료예요. 계정도 필요 없어요.


설명서 없이 고쳐요

음표, 쉼표, 붙임줄, 이음줄, 셈여림, 도돌이표, 가사, 손가락 번호까지.
애플 펜슬로 그리거나, 오선을 손가락으로 짚거나, 화면 건반을 눌러 넣어요. 음표를 복사해 붙일 수도 있어요.
고칠 것을 말로 적으면 끼아베가 미리 보여 주고, 확인한 뒤에 바꿔요.


어떤 악보든 들여와요

직접 한 음씩 써요. 펜, 손가락, 화면 건반 무엇으로든요.
종이 악보를 카메라로 찍거나 사진·PDF를 골라요. 읽은 악보는 원본 옆에 두고 한 마디씩 맞춰 볼 수 있어요.
마이크에 노래하거나 피아노를 치면 음표로 적혀요. 녹음해 둔 파일을 골라도 돼요.
MusicXML과 MuseScore 파일을 열어요.
무료 악보 1,548곡에서 시작해도 돼요. 슈베르트, 슈만, 브람스의 가곡과 하이든, 모차르트의 현악 사중주가 들어 있어요.


어디로든 내보내요

파트보를 따로 뽑아요. 합창이나 앙상블에서 사람마다 자기 줄만 받아 연습할 수 있어요.
A4, 레터, A3, B4, A5로, 세로나 가로로, 크게나 작게 PDF를 만들어요. 바로 인쇄해도 돼요.
한 장을 그림으로 메신저나 메일로 보내요.
MusicXML과 압축 .mxl은 MuseScore, 시벨리우스, 피날레, 도리코에서 그대로 열려요. 내 악보가 한 앱에 묶이지 않아요.
PDF로 저장하면 악보 보기 앱 렛지에서 바로 열려요.


내 조, 내 음역으로

노래하는 사람이 만든 앱이라, 내 음역을 정해 두면 곡의 음역과 나란히 보여 줘요.
반음씩 또는 조를 골라 옮겨요. 먼저 들어 보고 정하면 돼요. 반주도 함께 따라와요.


듣고 연습해요

악보 전체를 재생하고, 한 구간을 되풀이하고, 예비박을 넣고, 내 파트를 크게 들을 수 있어요.
A4 = 440부터 444 Hz까지 맞춰요.


끼아베에게 물어보기

쓰다가 막히면 앱 안에서 물어보세요. 지금 보고 있는 화면을 알고 답해요.


무료로, Pro는 필요할 때만

무료로, 계정 없이:
• 어떤 악보든 열고, 고치고, 재생하고, PDF나 MusicXML로 내보내요. 가져온 악보와 무료 악보는 길이와 상관없이 열려요.
• 새로 만드는 악보는 20마디까지예요.
• 재생 악기는 피아노, 목소리, 현악 합주예요. 가져온 악보에 이미 적힌 악기는 그대로 울려요.
• 사진·PDF 변환은 한 달에 1쪽이에요.
• 무료 체험 기간 동안은 3쪽까지 변환하고, 마디와 악기 제한이 없어요.

Pro (월 또는 연):
• 한 달 20쪽 변환
• 한 달 30분 녹음을 악보로
• 마디·재생 악기 제한 없음, 배너 없음

Pro+ (월 또는 연):
• 한 달 50쪽 변환
• 한 달 90분 녹음을 악보로
• Pro의 모든 것

구독료는 Apple 계정으로 결제돼요. 지금 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 기간으로 자동 갱신돼요. 관리와 해지는 Apple 계정 설정에서 할 수 있어요. 가격은 구독 전에 앱에서 보여 드리고, 나라마다 다를 수 있어요.
이용약관: https://welegato.com/legal/terms/
개인정보처리방침: https://welegato.com/legal/

휴대폰에서도 태블릿에서도 같은 위레가토 아이디로 로그인해요. 악보는 PDF나 MusicXML로 기기 사이에 옮길 수 있어요.

8개 언어: 한국어, 영어, 독일어, 이탈리아어, 프랑스어, 중국어, 스페인어, 러시아어.

Vicino Labs가 만들었어요. 음악 하는 사람들을 위한 앱을 만들어요.
```


## 3. 진단

- **스페인어·러시아어·중국어 칸이 없어요.** 독일어·영어·프랑스어·이탈리아어·한국어는 있어요. 스페인어는 미국 가게가 읽는 es-MX와 별개라, 미국 검색까지 노리면 es-MX 칸을 따로 열어야 해요. 보이는 글은 es-ES와 같게 두고 키워드만 바꾸는 방식이에요.
- **en-GB 칸이 없어요.** 독일·오스트리아·이탈리아·프랑스·스페인·한국 가게가 함께 읽는 영어는 en-GB예요.
- **한국어 이름 「악보편집」 붙여쓰기.** 「악보 편집」으로 띄우는 안을 유지해요. 붙인 형태는 키워드에서 보완해요.
- **독일어 이름 `Musiknoten-Programm`**보다 사람들이 치는 말은 `Notenprogramm`이에요. 지금은 키워드에만 있는 그 말을 이름으로 끌어올리는 2차 수정본 안을 유지해요.
- **설명 첫 부분이 장면 묘사로 길어요.** 사진·PDF·녹음이 고칠 수 있는 악보가 된다는 핵심과, 조옮김이 출발점이었다는 이야기가 첫 두 문단에 와야 해요. 지금 영어 설명은 피아노 의자 장면으로 시작해 기능이 늦게 나와요.
- **무료 악보 1,548곡 숫자가 언어마다 같은지** 확인이 필요해요. 지금 수치인지는 미확인이에요.
- **부제가 기능 나열에 가까워요.** `Scan, record, edit. Made easy.` 같은 말은 현지 앱 부제치고 번역 티가 나요. 결과 중심으로 바꾸는 안을 유지해요.

## 4. 수정안

Play 제목은 Apple 이름과 같게 두는 기존 방식을 유지해요. en-GB는 en-US와 이름·부제·키워드를 다르게 잡았어요. 영국 철자(practise 동사, vocalises, bar)를 썼어요. 설명 첫 두 문단은 언어마다 쓴 글이에요. 12-13 설명문 수정본을 가져와 2026-12-15 포지셔닝 문장을 덧붙인 곳이 있어요.

| 언어 | Apple 이름 (30) | 부제 (30) | 키워드 (100) | Play 짧은 설명 (80) |
|---|---|---|---|---|
| ko | 악보 편집·조옮김: 끼아베 (14) | 사진·노래를 고칠 수 있는 악보로 (18) | 기보,작곡,이조,음역,가사,합창,반주,피아노,성악,파트보,MusicXML,스캔,오선지,편곡,연습,가곡,총보,멜로디,허밍,PDF,녹음파일,내보내기,앙상블,오페라 (88) | 사진·PDF·녹음을 악보로 바꾸고, 원하는 조성으로 조옮김하세요. 파트보와 MusicXML로 내보낼 수 있어요. (62) |
| en-US | Sheet Music Editor: Chiave (26) | Scan, Transpose, Export (23) | notation,score,composer,compose,musicxml,piano,choir,lyrics,parts,record,hum,melody (83) | Turn photos, PDFs and recordings into scores you can edit and transpose. (72) |
| en-GB | Music Notation Editor: Chiave (29) | Scan, transpose, print parts (28) | score,composer,compose,musicxml,choir,lyrics,hum,melody,vocal,ensemble,arrange (78) | Turn a photo or a recording into a score you can edit, transpose and print. (75) |
| de | Notenprogramm: Chiave (21) | Scannen & transponieren (23) | Notensatz,Partitur,MusicXML,komponieren,Chor,Klavier,Gesang,Stimmen,Text,Melodie,Audio,Foto (91) | Erstellen Sie Noten aus Foto, PDF oder Aufnahme. Bearbeiten und transponieren. (78) |
| it | Editor di spartiti: Chiave (26) | Scansiona, trasponi, esporta (28) | notazione,partitura,musicxml,solfeggio,coro,pianoforte,canto,testo,parti,comporre (81) | Foto, PDF e registrazioni diventano spartiti modificabili. Trasponi, esporta. (77) |
| fr | Éditeur de partitions: Chiave (29) | Scanner, transposer, exporter (29) | notation,solfège,musicxml,écriture,chorale,piano,chant,paroles,composer,mélodie (79) | Photos, PDF, enregistrements : modifiez, transposez, exportez. (62) |
| es | Editor de partituras: Chiave (28) | Escanea, transpone, exporta (27) | notación,musicxml,componer,piano,coro,canto,letra,partes,grabar,melodía,solfeo,voz (82) | Convierte fotos, PDF y grabaciones en partituras editables. Transpón y exporta. (79) |
| ru | Редактор нот: Chiave (20) | Сканируйте и транспонируйте (27) | musicxml,партитура,хор,фортепиано,вокал,текст,партии,сочинять,мелодия,аудио,фото (80) | Фото, PDF и записи становятся нотами, которые можно править и транспонировать. (78) |
| zh | 乐谱编辑器: Chiave (13) | 扫描,移调,导出分谱 (10) | musicxml,总谱,合唱,钢琴,声乐,歌词,分谱,作曲,旋律,录音,哼唱 (38) | 把照片、PDF 和录音变成可编辑的乐谱,移调后导出 PDF 或分谱。 (34) |

바꾼 곳: en-GB·스페인어·러시아어·중국어를 새로 만들었어요. 독일어 짧은 설명의 줄표를 마침표로 바꿨어요. 설명 첫 두 문단 끝에 Edition welegato 악보를 열어 고치고 조옮기는 쓰임을 언어마다 덧붙였어요.

### 설명문 첫 두 문단 수정안

#### ko

끼아베는 사진이나 PDF, 녹음으로 들여온 악보를 고칠 수 있는 악보로 바꿔 주는 편집기예요. 빈 오선에서 직접 써도 되고, 종이 악보를 찍거나, 노래를 녹음하거나, MusicXML 파일을 열어 시작해도 돼요. 앱 안에 들어 있는 악보 1,548곡을 열어 고치는 것도 가능해요. 음표와 쉼표, 붙임줄, 셈여림, 가사까지 애플 펜슬로 그리거나 오선을 손가락으로 짚어 넣을 수 있고, 설명서를 보지 않아도 바로 손이 가게 만들었어요.

고친 악보는 PDF와 파트보, 그림, MusicXML로 내보낼 수 있어요. 합창이나 앙상블에서는 사람마다 자기 파트만 뽑아 연습할 수 있고, 다른 악보 프로그램에서도 MusicXML 파일을 그대로 열 수 있어요. 노래하는 분들을 위해 내 음역을 정해 두면 곡의 음역과 나란히 보여 주고, 반음씩 조를 옮겨 먼저 들어 본 뒤 정할 수 있어요. 반주도 옮긴 조를 따라와서, 내 목소리에 맞는 악보를 만들 때 편해요. 제가 직접 편집한 Edition welegato의 독일 가곡과 이탈리아 가곡도 열어서 고치고 조를 옮길 수 있어요. 유료 악보예요.

#### en-US

Chiave turns photos, PDFs, and recordings into sheet music you can actually edit. Snap a picture of a printed page and it becomes a score you can fix note by note, with the original right beside it so you can check every measure. You can also start from a blank staff, draw notes with Apple Pencil, tap them in on the on-screen piano, or hum a tune and watch it land on the staff.

Need a song a half step lower for tomorrow's lesson? Set your vocal range, move the piece down a semitone at a time, and listen before you commit — the accompaniment transposes with you. When it sounds right, send the PDF to your pianist, pull out individual choir parts, or export MusicXML for MuseScore, Sibelius, Finale, or Dorico. You can also open, edit and transpose the Edition welegato German and Italian songs, edited by me. Those scores are paid.

#### en-GB

Chiave turns photos, PDFs, and recordings into sheet music you can actually edit. Snap a picture of a printed page and it becomes a score you can fix note by note, with the original right beside it so you can check every bar. You can also start from a blank staff, draw notes with Apple Pencil, tap them in on the on-screen piano, or hum a tune and watch it land on the staff.

Need a song a semitone lower for tomorrow's lesson? Set your vocal range, move the piece down a semitone at a time, and listen before you commit — the accompaniment transposes with you. When it sounds right, send the PDF to your pianist, pull out individual choir parts, or export MusicXML for MuseScore, Sibelius, Finale, or Dorico. You can also open, edit and transpose the Edition welegato German and Italian songs, edited by me. Those scores are paid.

#### de

Chiave macht aus einem Foto, einem PDF oder einer Aufnahme Noten, die Sie bearbeiten können. Fotografieren Sie eine Seite, und das Ergebnis liegt Takt für Takt neben dem Original. Ein falscher Ton? Antippen, ändern, fertig. Ebenso gut beginnen Sie mit leeren Notenlinien, zeichnen mit dem Apple Pencil, summen eine Melodie oder spielen sie am Klavier ein.

Gedacht ist Chiave für alle, denen ein großes Notenprogramm zu viel ist: ein Lied einen halben Ton tiefer für Ihre Stimme, eine einzelne Chorstimme als PDF für die Probe, der Export als PDF oder MusicXML für MuseScore, Sibelius, Finale und Dorico. 1.548 freie Noten sind schon da, von Schuberts „Forelle“ bis zu Mozarts Streichquartetten. Auch die Edition welegato mit deutschen und italienischen Liedern, von mir selbst herausgegeben, können Sie öffnen, bearbeiten und transponieren. Sie ist kostenpflichtig.

#### it

Chiave trasforma una foto, un PDF o una registrazione in uno spartito che puoi correggere battuta per battuta, tenendo l'originale accanto per controllare ogni nota. Puoi partire anche dal pentagramma vuoto, scrivere con Apple Pencil o sulla tastiera, canticchiare una melodia e vederla comparire in partitura.

Se un brano non è nella tua tonalità, lo trasponi un semitono alla volta e ascolti il risultato prima di decidere: l'accompagnamento si sposta con te. Per il coro estrai la parte di ogni voce in PDF, oppure esporti in MusicXML per continuare a lavorare in altri programmi di notazione. Puoi aprire, correggere e trasporre anche l'Edition welegato con Lieder tedeschi e arie italiane curati da me. È a pagamento.

#### fr

Chiave transforme une photo, un PDF ou un enregistrement en partition modifiable, mesure par mesure, l'original restant à côté pour vérifier chaque note. Vous pouvez aussi partir d'une portée vide, écrire à l'Apple Pencil ou au clavier, fredonner une mélodie et la voir apparaître sur la portée.

Si un air n'est pas dans votre tessiture, transposez-le demi-ton par demi-ton et écoutez le résultat avant de décider : l'accompagnement suit. Pour le chœur, extrayez la partie de chaque voix en PDF, ou exportez en MusicXML pour continuer dans votre logiciel de notation habituel. 1 548 partitions libres sont déjà là pour commencer. Vous pouvez aussi ouvrir, modifier et transposer l'Edition welegato, Lieder allemands et airs italiens édités par mes soins. Ces partitions sont payantes.

#### es

Chiave convierte una foto, un PDF o una grabación en una partitura editable, compás a compás, con el original al lado para comprobar cada nota. También puedes empezar desde un pentagrama vacío, escribir con el Apple Pencil o con el teclado, tararear una melodía y verla aparecer en la partitura.

Si una aria no está en tu tesitura, transpórtala semitono a semitono y escucha el resultado antes de decidir: el acompañamiento se mueve contigo. Para el coro, extrae la parte de cada voz en PDF, o exporta en MusicXML para seguir en tu programa de notación de siempre. Ya tienes 1.548 partituras libres para empezar. También puedes abrir, editar y transponer la Edition welegato, con Lieder alemanes y canciones italianas editados por mí. Esas partituras son de pago.

#### ru

Chiave превращает фото, PDF или запись в ноты, которые можно править такт за тактом, а оригинал остаётся рядом, чтобы проверить каждую ноту. Можно начать и с пустого нотного стана: писать Apple Pencil или с клавиатуры, напеть мелодию — и увидеть её в нотах.

Если ария не в вашей тесситуре, транспонируйте её по полутонам и слушайте результат, прежде чем решить: аккомпанемент сдвигается вместе с вами. Для хора выгружайте партию каждого голоса в PDF или экспортируйте в MusicXML, чтобы продолжить в привычном нотном редакторе. Для начала уже есть 1 548 нот в свободном доступе. Можно открыть, править и транспонировать и Edition welegato с немецкими и итальянскими песнями в моей редакции. Эти ноты платные.

#### zh

Chiave 能把照片、PDF 或录音变成可以逐小节修改的乐谱，原稿就放在旁边，方便核对每个音。也可以从空白五线谱开始，用 Apple Pencil 或键盘写音，哼一段旋律，看它出现在谱面上。

如果一首咏叹调不在你的音域里，可以逐个半音移调，先听效果再决定，伴奏也会跟着移。合唱时可把每个声部的分谱导出为 PDF，也可导出 MusicXML，在你常用的打谱软件里继续编辑。应用里已有 1,548 首免费乐谱可供开始。 我亲自编辑的 Edition welegato 德语和意大利语歌曲也可以打开修改和移调，这些乐谱需付费购买。

### 전체 설명 방향

첫 두 문단 다음에는 들여오는 법(사진·PDF·녹음·허밍·연주·MusicXML), 고치는 법(음표 눌러 수정, 애플 펜슬, 화면 피아노, 말로 지시), 조옮김(내 음역과 곡 음역 나란히 보기, 반음씩 옮겨 듣기, 반주도 따라옴), 파트보 뽑기, 내보내기(PDF·MusicXML, 다른 악보 프로그램에서 열림), 재생하며 연습하기(구간 반복, 카운트인, 내 파트 크게, 기준음 440에서 444), Edition welegato 악보를 열어 고치고 조옮기는 쓰임, 무료 범위와 Pro·Pro+ 조건 순서로 이어 가면 돼요. 무료 범위와 월 한도는 현재 설명에 적힌 것만 쓰고, 바뀌면 같이 고쳐야 해요.

## 5. 클로드와 정할 것

- es-MX 칸을 따로 열지. 미국 검색을 노리면 필요하고, 보이는 글은 es-ES와 같게 두면 돼요.
- 독일어 이름 교체(`Musiknoten-Programm`에서 `Notenprogramm`)를 다음 판 제출에 묶을지.
- 무료 악보 1,548곡이 지금 수치인지 확인.
- en-GB 이름을 `Music Notation Editor`로 en-US와 다르게 가져갈지. 같은 이름으로 통일하고 키워드만 다르게 하는 방법도 있어요.
- 러시아어·중국어 칸을 스페인어와 같은 판에 열지, 다음으로 미룰지.
- Apple 현재값은 「Apple 현재값 확정」 절 기준입니다. 수정안과 겹치는 말을 적용 전에 다시 정리할 것.
- 적용 순서와 재측정 시점. Play부터 바꾸고, Apple 이름·부제·키워드는 새 판 제출에 묶는 기존 제안이 있어요. 바꾼 뒤 7일·28일에 같은 검색어로 다시 재는 안도 있었어요.


## 부록. Apple 공개 스토어 현재값 대조 (2026-12-15 ASO Studio 공개 자료)
ASC 재조회로 부제와 키워드까지 확정했습니다. 확정값은 「Apple 현재값 확정」 절을 보십시오. 아래는 공개 스토어 이름과 설명 대조 기록입니다.
### de — Musiknoten-Programm: Chiave (설명 3709자)

```text
Das vergilbte Heft aus der Klavierbank.
Noten voller Bleistift, von einer Lehrerin, die Sie vor Jahren hatten.
Es fehlt nur hier und da etwas. Alles neu abschreiben kostet einen Nachmittag, und ein Notenprogramm will erst einmal gelernt sein.

Chiave fängt mit einem Foto dieser Seite an.
Fotografieren Sie die Noten oder öffnen Sie ein PDF, und daraus werden Noten, die Sie bearbeiten können. Das Ergebnis liegt neben dem Original, Takt für Takt zum Vergleichen. Ein falscher Ton? Antippen, ändern, fertig.

Oder Sie beginnen mit leeren Notenlinien.
Mit dem Apple Pencil gezeichnete Noten bleiben Noten. Auf der Bildschirm-Klaviatur tippen geht auch. Oder Sie sagen einfach: „Takt 5, Gesang, mf.“ Sie sehen die Änderung, bevor sie übernommen wird.

Eine Melodie, die Ihnen nicht aus dem Kopf geht? Summen Sie sie. Am Klavier spielen oder eine vorhandene Aufnahme wählen geht genauso, am Ende steht sie im System.
MusicXML- und MuseScore-Dateien öffnen sich einfach.

Lieber gleich spielen als korrigieren? 1.548 freie Noten warten: Lieder von Schubert und Brahms, Streichquartette von Haydn und Mozart.


Bitte einen halben Ton tiefer

Falls Sie das schon einmal am Tag vor der Gesangsstunde zu Ihrer Begleitung gesagt haben.
Chiave hat ein Sänger gemacht. Hinterlegen Sie Ihren Stimmumfang, und er steht direkt neben dem Umfang des Stücks. Schieben Sie Halbton für Halbton nach unten und hören Sie vorher hinein. Die Begleitung geht mit.
Passt es? Dann geht das PDF an Ihre Pianistin.


Am Abend vor der Chorprobe

Für jede Stimme eigene Noten zu machen, kostete früher den ganzen Abend.
In Chiave wählen Sie eine Stimme und bekommen nur diese Zeile als PDF. Ausdrucken oder als Bild in den Gruppenchat stellen.
Jemand im Chor arbeitet mit einem anderen Programm? Schicken Sie MusicXML. Das öffnet sich in MuseScore, Sibelius, Finale und Dorico. Ihre Noten bleiben nie in einer App gefangen.
Das PDF öffnet sich auch direkt in der Noten-App Leggii.

Zum Üben einfach abspielen lassen und mitsingen oder mitspielen. Die schwere Stelle wiederholen, einzählen lassen, die eigene Stimme lauter. Der Stimmton reicht von A4 = 440 bis 444, für alle, die in Orchesterstimmung proben.

Nicht weiter? Tippen Sie in der App auf „Chiave fragen“. Chiave weiß, auf welchem Bildschirm Sie gerade sind.

Auf Handy und Tablet mit derselben welegato-ID nutzen. Noten wandern als PDF oder MusicXML von Gerät zu Gerät.


Kostenlos und ohne Konto
- Jede Partitur öffnen, bearbeiten, abspielen und als PDF oder MusicXML exportieren. Importierte und freie Noten in jeder Länge
- Neue Noten bis 20 Takte
- Wiedergabe mit Klavier, Stimme und Streichensemble. Instrumente, die in importierten Noten schon stehen, klingen wie notiert
- 1 umgewandelte Seite pro Monat
- Während der kostenlosen Testphase bis zu 3 Seiten, ohne Takt- und Instrumentgrenze

Pro, monatlich oder jährlich
- 20 umgewandelte Seiten und 30 Minuten Aufnahmen in Noten pro Monat
- Keine Takt- und Instrumentgrenze, kein Banner

Pro+, monatlich oder jährlich
- 50 umgewandelte Seiten und 90 Minuten Aufnahmen in Noten pro Monat
- Alles aus Pro

Abonnements werden über Ihren Apple Account abgerechnet und verlängern sich automatisch um denselben Zeitraum, wenn Sie nicht mindestens 24 Stunden vor Ablauf kündigen. Verwalten und kündigen können Sie in den Einstellungen Ihres Apple Accounts. Die Preise sehen Sie vor dem Abschluss in der App, sie können je nach Land abweichen.
Nutzungsbedingungen: https://welegato.com/legal/terms/
Datenschutz: https://welegato.com/legal/

Auf Deutsch, Englisch, Koreanisch, Italienisch, Französisch, Chinesisch, Spanisch und Russisch.

Fragen? Schreiben Sie uns.

Von Vicino Labs. Wir machen Apps für Menschen, die Musik machen.
```
### kr — 악보편집 + 사진·PDF·녹음, 조옮김: 끼아베 (설명 1864자)

```text
아이패드와 휴대폰에서 쉽게 쓰고 고치는 악보 편집기예요.
빈 오선에서 시작해도 되고, 종이 악보를 찍거나, 노래하거나, 파일을 열거나, 무료 악보를 골라 시작해도 돼요. 다 고친 악보는 PDF로, 파트보로, 그림으로, MusicXML로 내보내요.
쓰고 고치고 듣고 내보내는 일은 모두 무료예요. 계정도 필요 없어요.


설명서 없이 고쳐요

음표, 쉼표, 붙임줄, 이음줄, 셈여림, 도돌이표, 가사, 손가락 번호까지.
애플 펜슬로 그리거나, 오선을 손가락으로 짚거나, 화면 건반을 눌러 넣어요. 음표를 복사해 붙일 수도 있어요.
고칠 것을 말로 적으면 끼아베가 미리 보여 주고, 확인한 뒤에 바꿔요.


어떤 악보든 들여와요

직접 한 음씩 써요. 펜, 손가락, 화면 건반 무엇으로든요.
종이 악보를 카메라로 찍거나 사진·PDF를 골라요. 읽은 악보는 원본 옆에 두고 한 마디씩 맞춰 볼 수 있어요.
마이크에 노래하거나 피아노를 치면 음표로 적혀요. 녹음해 둔 파일을 골라도 돼요.
MusicXML과 MuseScore 파일을 열어요.
무료 악보 1,548곡에서 시작해도 돼요. 슈베르트, 슈만, 브람스의 가곡과 하이든, 모차르트의 현악 사중주가 들어 있어요.


어디로든 내보내요

파트보를 따로 뽑아요. 합창이나 앙상블에서 사람마다 자기 줄만 받아 연습할 수 있어요.
A4, 레터, A3, B4, A5로, 세로나 가로로, 크게나 작게 PDF를 만들어요. 바로 인쇄해도 돼요.
한 장을 그림으로 메신저나 메일로 보내요.
MusicXML과 압축 .mxl은 MuseScore, 시벨리우스, 피날레, 도리코에서 그대로 열려요. 내 악보가 한 앱에 묶이지 않아요.
PDF로 저장하면 악보 보기 앱 렛지에서 바로 열려요.


내 조, 내 음역으로

노래하는 사람이 만든 앱이라, 내 음역을 정해 두면 곡의 음역과 나란히 보여 줘요.
반음씩 또는 조를 골라 옮겨요. 먼저 들어 보고 정하면 돼요. 반주도 함께 따라와요.


듣고 연습해요

악보 전체를 재생하고, 한 구간을 되풀이하고, 예비박을 넣고, 내 파트를 크게 들을 수 있어요.
A4 = 440부터 444 Hz까지 맞춰요.


끼아베에게 물어보기

쓰다가 막히면 앱 안에서 물어보세요. 지금 보고 있는 화면을 알고 답해요.


무료로, Pro는 필요할 때만

무료로, 계정 없이:
• 어떤 악보든 열고, 고치고, 재생하고, PDF나 MusicXML로 내보내요. 가져온 악보와 무료 악보는 길이와 상관없이 열려요.
• 새로 만드는 악보는 20마디까지예요.
• 재생 악기는 피아노, 목소리, 현악 합주예요. 가져온 악보에 이미 적힌 악기는 그대로 울려요.
• 사진·PDF 변환은 한 달에 1쪽이에요.
• 무료 체험 기간 동안은 3쪽까지 변환하고, 마디와 악기 제한이 없어요.

Pro (월 또는 연):
• 한 달 20쪽 변환
• 한 달 30분 녹음을 악보로
• 마디·재생 악기 제한 없음, 배너 없음

Pro+ (월 또는 연):
• 한 달 50쪽 변환
• 한 달 90분 녹음을 악보로
• Pro의 모든 것

구독료는 Apple 계정으로 결제돼요. 지금 기간이 끝나기 24시간 전까지 해지하지 않으면 같은 기간으로 자동 갱신돼요. 관리와 해지는 Apple 계정 설정에서 할 수 있어요. 가격은 구독 전에 앱에서 보여 드리고, 나라마다 다를 수 있어요.
이용약관: https://welegato.com/legal/terms/
개인정보처리방침: https://welegato.com/legal/

휴대폰에서도 태블릿에서도 같은 위레가토 아이디로 로그인해요. 악보는 PDF나 MusicXML로 기기 사이에 옮길 수 있어요.

8개 언어: 한국어, 영어, 독일어, 이탈리아어, 프랑스어, 중국어, 스페인어, 러시아어.

Vicino Labs가 만들었어요. 음악 하는 사람들을 위한 앱을 만들어요.
```
### gb — Sheet Music Editor: Chiave (설명 3220자)

```text
The old book from the piano bench.
A score covered in pencil from a teacher you had years ago.
It only needs a few changes. Copying it out by hand takes an afternoon, and notation software wants you to read the manual first.

Chiave starts with a photo of that page.
Take a picture or open a PDF and it becomes a score you can edit. The result sits next to the original, so you can check it bar by bar. Wrong note? Tap it and fix it. Done.

Or start on an empty staff.
Draw notes with Apple Pencil and they stay notes. Tap them in on the on-screen piano. Or just say "add mf to the voice in bar 5". You see the change before it happens.

Got a tune stuck in your head? Hum it. Play it on the piano, or pick a recording you already have, and it ends up on the staff.
MusicXML and MuseScore files simply open.

And if you'd rather play than fix, there are 1,548 free scores to choose from: Schubert and Brahms songs, Haydn and Mozart string quartets.


Half a step down, please

If you've ever said that to your accompanist the day before a lesson.
Chiave was built by a singer. Set your range and it sits right next to the range of the piece. Move it down a semitone at a time and listen first. The accompaniment comes along.
Happy with it? Send the PDF to your pianist.


The night before choir

Making a part for every singer used to take the whole evening.
In Chiave you pick a part and get just that line as a PDF. Print it, or drop it into the group chat as an image.
Someone in the choir uses other software? Send MusicXML. It opens in MuseScore, Sibelius, Finale and Dorico. Your scores never get stuck in one app.
The PDF also opens straight in the score reader Leggii.

When you practise, let it play and sing or play along. Loop the hard bit, add a count-in, turn your own part up. Tuning goes from A4 = 440 to 444, for those who rehearse at orchestra pitch.

Stuck? Tap Ask Chiave inside the app. It knows which screen you're on.

Use it on your phone and your tablet with the same welegato ID. Move scores between devices as PDF or MusicXML.


Free, no account needed
- Open, edit, play back and export any score as PDF or MusicXML. Imported and free scores open at any length
- New scores up to 20 bars
- Playback with piano, voice and string ensemble. Instruments already written in an imported score play as written
- 1 scanned page a month
- During the free trial: up to 3 pages, no bar or instrument limits

Pro, monthly or yearly
- 20 scanned pages and 30 minutes of recordings into notes a month
- No bar or instrument limits, no banner

Pro+, monthly or yearly
- 50 scanned pages and 90 minutes of recordings into notes a month
- Everything in Pro

Subscriptions are charged to your Apple Account and renew automatically for the same period unless cancelled at least 24 hours before the end of the current period. Manage or cancel them in your Apple Account settings. Prices are shown in the app before you subscribe and may vary by country.
Terms of Use: https://welegato.com/legal/terms/
Privacy Policy: https://welegato.com/legal/

In English, German, Korean, Italian, French, Chinese, Spanish and Russian.

Questions? Just write to us.

Made by Vicino Labs. We make apps for people who make music.
```


## ASO Studio 키워드 자료 (2026-12-15 추출)
무료 체험 기간에 ASO Studio에서 읽기만 해서 뽑은 자료입니다. 스토어 글은 바꾸지 않았습니다. 수요·난이도·기회는 0부터 100까지의 상대 지수이며 월 검색수가 아닙니다. 수요가 비어 있으면 그날 읽지 못한 것이지 검색이 없다는 뜻이 아닙니다. 순위는 추출 시점 기준입니다.

### Apple 검색어 수요와 난이도

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| notenprogramm | 1 | 9 | 10 | 1 | 1 |
| noten schreiben | 24 | 39 | 38 | 0 | 178 |
| musicxml | 47 | 37 | 54 | 50 | 187 |
| noten scannen | 16 | 38 | 31 | 25 | 183 |
| transponieren | 13 | 36 | 29 | 66 | 185 |
| noten editor | 11 | 47 | 24 | 17 | 156 |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| 악보 편집 | 4 | 15 | 18 | 13 | 48 |
| 악보 만들기 | 96 | 35 | 79 | 81 | 177 |
| 악보 스캔 | 73 | 15 | 79 | 16 | 61 |
| 조옮김 | 93 | 23 | 85 | 12 | 132 |
| musicxml | 47 | 28 | 58 | 51 | 197 |
| 악보 앱 | 76 | 37 | 69 | 32 | 183 |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 경쟁 앱 수 |
|---|---:|---:|---:|---:|---:|
| editor spartiti | 2 | 7 | 14 | 11 | 15 |
| scrivere musica | 16 | 38 | 31 | 0 | 182 |
| musicxml | 13 | 31 | 30 | 93 | 186 |
| scanner spartiti | 4 | 12 | 19 | 0 | 39 |
| trasporre | 6 | 18 | 22 | 53 | 73 |
| notazione musicale | 3 | 16 | 16 | 0 | 25 |

### Google Play 검색어 수요와 난이도, 상위 앱

#### 독일 (de)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |
| noten schreiben | 28 | 52 | 37 | 0 | 1. Maestro - Music Composer, 2. MuseScore: Music Chords & Tabs, 3. Music Writer - Music Composer, 4. Score Creator: Sheet Music, 5. Notion: Music Notation & Tab |
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |

#### 한국 (kr)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |
| 악보 만들기 | 88 | 미확인 | 미확인 | 0 | 1. Flat: Music Score & Tab Editor, 2. Music Writer - Music Composer, 3. 악보제작기 - 허밍으로 악보 만들기, 4. Tune Lab: Music Editor & Score, 5. Sheet Music Maker: Compose |
| 악보 스캔 | 64 | 미확인 | 미확인 | 0 | 1. PlayScan: Sheet Music Scanner, 2. Sheet Music Scanner – ClefSnap, 3. Opuscan: Sheet Music Scanner, 4. Sheet Music Scanner & Reader, 5. Sheet Music Scanner Pro |

#### 이탈리아 (it)
| 검색어 | 수요 | 난이도 | 기회 | 현재 순위 | 상위 앱 |
|---|---:|---:|---:|---:|---|
| 미확인 | 미확인 | 미확인 | 미확인 | 미확인 | 미확인 |
| scrivere musica | 21 | 미확인 | 미확인 | 0 | 1. Music Writer - Music Composer, 2. Maestro - Music Composer, 3. MuseScore: Music Chords & Tabs, 4. Flat: Music Score & Tab Editor, 5. Suno - AI Music & Songs Maker |
| musicxml | 44 | 미확인 | 미확인 | 0 | 1. MIDI & MusicXML Player, 2. MXTPiano:  Play with MusicXML, 3. Don's MusicXML Viewer, 4. Sheet Music Scanner Pro, 5. Sheet Music Scanner & Reader |

### 지금 순위가 잡힌 검색어

#### Apple 독일 (de)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 독일 (de)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| music editor | 22 | 28 | 69 | 29 |

#### Apple 한국 (kr)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 한국 (kr)
순위가 잡힌 검색어 자료가 없습니다. 미확인입니다.

#### Apple 이탈리아 (it)
순위가 잡힌 검색어 자료가 없습니다. 스윕이 아직 돌지 않았을 수 있어 미확인입니다.

#### Google Play 이탈리아 (it)
| 검색어 | 순위 | 수요 | 난이도 | 기회 |
|---|---:|---:|---:|---:|
| editor spartiti | 10 | 14 | 미확인 | 미확인 |

### 경쟁 앱 (독일 기준)

#### Apple
경쟁 앱 자료가 없습니다. 추적 중인 검색어가 없어 스윕이 돌지 않았을 수 있습니다. 미확인입니다.

#### Google Play
경쟁 앱 자료가 없습니다. 위 Google Play 검색어 표의 상위 앱이 경쟁 앱 자료를 대신합니다.

### 추적 중인 검색어
- Apple: []
- Google Play: No Google Play terms are tracked for this app yet. Add some with play_track_keywords.
