/* Vicino Labs 홈페이지 안의 구독 결제 창 (2026-12-17, HQ).
 *
 * 요금제 카드의 「구독하기」(data-checkout="앱:plus-10|plus-50")를 누르면 이 페이지
 * 안에서 창이 열린다. 순서: 요금제·주기 고르기와 동의 → 위레가토 아이디(로그인·가입,
 * 구글·카카오) → Stripe 결제창. 결제가 끝나면 이 페이지로 돌아와 「구독이 시작되었습니다」.
 * 유럽 밖이면 스토어에서 구독하라고 안내한다(서버도 청구 주소로 다시 거른다).
 *
 * 서버: web-checkout(상태·결제창), billing-portal(관리·해지). 금액은 서버가 정한다.
 * 여기 PRICE 는 보여 주기용이며 애플과 같은 값이다(leggii_ai_config.web_products).
 * 단추의 href 는 옛 결제 페이지(/앱/plus/)로 남겨 두어, 이 스크립트가 없어도 결제할 수 있다.
 */
(function () {
  var SB = "https://zowwxefjkvklmzzzznvr.supabase.co", KEY = "sb_publishable_GWm8fIiIeGt33SiRdQbXAg_aUiwMUQz";
  var SKEY = "vl-session", PKEY = "vl-checkout";
  var NAME = { leggii: "Leggii", prova: "Prova", chiave: "Chiave", squillo: "Squillo", pausa: "Pausa" };
  var TIER = {
    leggii: { "plus-10": "Plus" }, prova: { "plus-10": "Plus", "plus-50": "Plus 50GB" },
    chiave: { "plus-10": "Pro", "plus-50": "Pro+" }, squillo: { "plus-10": "Pro" }, pausa: { "plus-10": "Edition" }
  };
  var PRICE = {
    leggii: { "plus-10-month": 399, "plus-10-year": 3999 },
    prova: { "plus-10-month": 499, "plus-10-year": 4999, "plus-50-month": 699, "plus-50-year": 6999 },
    chiave: { "plus-10-month": 999, "plus-10-year": 7999, "plus-50-month": 1999, "plus-50-year": 17999 },
    squillo: { "plus-10-month": 499, "plus-10-year": 4999 },
    pausa: { "plus-10-month": 399, "plus-10-year": 2999 }
  };
  /* 보는 나라의 스토어 가격(2026-12-26, 파우자). <span data-region="pausa:month" data-fmt="월 {p}">.
     여기 없는 나라는 페이지에 적힌 가격을 그대로 둔다. */
  var REGION = { pausa: { KRW: { month: 5500, year: 43000 }, EUR: { month: 3.99, year: 29.99 },
    USD: { month: 3.99, year: 24.99 }, GBP: { month: 3.99, year: 24.99 } } };
  /* 한 번 구매(렛지 Pro, 애플 가격 €12.99, 2026-12-17). 아이디에 붙어 모든 기기에서 열린다. */
  var ONCE = { leggii: { pro: { name: "Pro", cents: 1299 } } };
  var T = {
    ko: { signout: "로그아웃", acct: "위레가토 아이디로 로그인하면 이 사이트의 모든 앱 결제에 그대로 이어집니다.", once: "한 번 구매", forever: "평생 사용", buy: "구매하기", waiver1: "지금 바로 이용을 시작하는 데 동의하며, 그에 따라 청약철회권이 사라진다는 점을 확인합니다(독일 민법 제356조 제5항).", agree1: "구매하시면 {terms}과 {privacy}에 동의하시는 것으로 봅니다.", oneNote: "한 번 결제하면 평생 씁니다. 같은 위레가토 아이디로 로그인한 안드로이드와 애플 기기에서 모두 열립니다.", owned: "이 아이디에는 이미 Pro가 있습니다.", ok_h1: "구매가 끝났습니다", ok_p1: "앱에서 같은 위레가토 아이디로 로그인하면 Pro가 열립니다. 영수증은 메일로 보내 드렸습니다.", 
      s1: "요금제", s2: "위레가토 아이디", s3: "결제", month: "월간", year: "연간", pm: "월", py: "연",
      waiver: "지금 바로 구독을 시작하는 데 동의하며, 그에 따라 청약철회권이 사라진다는 점을 확인합니다(독일 민법 제356조 제5항).",
      vat: "소규모사업자로 부가가치세는 붙지 않습니다(독일 부가가치세법 제19조).",
      renew: "결제가 끝나면 바로 이용하실 수 있습니다. 구독은 자동으로 갱신되며, 다음 결제일 전까지 언제든 해지하실 수 있습니다.",
      agree: "구독하시면 {terms}과 {privacy}에 동의하시는 것으로 봅니다.", terms: "이용약관", privacy: "개인정보처리방침",
      next: "계속", pay: "결제하러 가기", idnote: "위레가토 아이디 하나로 Vicino Labs 앱을 모두 씁니다. 결제 뒤 앱에서 같은 아이디로 로그인하면 바로 열립니다.",
      email: "이메일", pw: "비밀번호", login: "로그인", signup: "가입하기", toSignup: "처음이신가요? 가입하기", toLogin: "이미 아이디가 있으신가요? 로그인",
      or: "또는", google: "Google로 계속", kakao: "카카오로 계속", logged: "로그인됨", logout: "다른 아이디로",
      out_h: "홈페이지 결제는 지금 유럽에서만 받습니다", out_p: "앱 스토어나 구글 플레이에서 구독해 주세요. 같은 위레가토 아이디로 이어집니다.",
      out_btn: "앱 받기", out_link: "유럽에서 결제하시나요?",
      have: "이 아이디로 이미 구독하고 있습니다.", manage: "결제 내역 · 해지", store_have: "앱 스토어에서 구독 중입니다. 변경과 해지는 구독하신 스토어에서 하실 수 있습니다.",
      ok_h: "구독이 시작되었습니다", ok_p: "앱에서 같은 위레가토 아이디로 로그인하면 바로 열립니다. 영수증은 메일로 보내 드렸습니다.", close: "닫기", back: "이전",
      e: { already_owned: "이 아이디에는 이미 Pro가 있습니다.", waiver: "위 항목에 동의해 주세요.", login: "이메일 또는 비밀번호가 맞지 않습니다.", signup: "가입할 수 없습니다.", confirm: "메일로 보내 드린 링크로 인증한 뒤 로그인해 주세요.",
        taken: "이미 가입된 이메일입니다. 로그인해 주세요.", weak: "비밀번호는 여섯 자 이상으로 해 주세요.", too_many: "시도가 너무 잦습니다. 잠시 뒤에 다시 해 주세요.",
        captcha: "사람인지 확인하는 상자를 눌러 주세요.", already_subscribed: "이미 구독 중입니다.", store_subscribed: "앱 스토어에서 이미 구독 중입니다.", other: "잠시 후 다시 시도해 주세요." } },
    en: { signout: "Sign out", acct: "Sign in once with your welegato ID and it carries over to every app on this site.", once: "One-time purchase", forever: "yours to keep", buy: "Buy", waiver1: "I want access to start right away and understand that my right of withdrawal lapses (§ 356(5) German Civil Code).", agree1: "By buying you agree to the {terms} and the {privacy}.", oneNote: "Pay once and keep it. It opens on every Android and Apple device where you sign in with the same welegato ID.", owned: "This ID already has Pro.", ok_h1: "Thank you for your purchase", ok_p1: "Sign in to the app with the same welegato ID and Pro opens. We have emailed you a receipt.", 
      s1: "Plan", s2: "welegato ID", s3: "Payment", month: "Monthly", year: "Yearly", pm: "a month", py: "a year",
      waiver: "I want the subscription to start right away and understand that my right of withdrawal lapses (§ 356(5) German Civil Code).",
      vat: "No VAT is charged (small business, § 19 German VAT Act).",
      renew: "You can start as soon as the payment goes through. The subscription renews automatically and you can cancel any time before the next billing date.",
      agree: "By subscribing you agree to the {terms} and the {privacy}.", terms: "terms", privacy: "privacy policy",
      next: "Continue", pay: "Go to payment", idnote: "One welegato ID for every Vicino Labs app. After paying, sign in to the app with the same ID and it opens straight away.",
      email: "Email", pw: "Password", login: "Sign in", signup: "Create account", toSignup: "New here? Create an account", toLogin: "Already have an ID? Sign in",
      or: "or", google: "Continue with Google", kakao: "Continue with Kakao", logged: "Signed in", logout: "Use another ID",
      out_h: "We can only take website payments in Europe at the moment", out_p: "Please subscribe on the App Store or Google Play. It follows the same welegato ID.",
      out_btn: "Get the app", out_link: "Paying from Europe?",
      have: "This ID already has a subscription.", manage: "Billing · cancel", store_have: "You subscribe through an app store. Change or cancel it there.",
      ok_h: "Your subscription has started", ok_p: "Sign in to the app with the same welegato ID and it opens straight away. We have emailed you a receipt.", close: "Close", back: "Back",
      e: { already_owned: "This ID already has Pro.", waiver: "Please tick the box above first.", login: "That email or password does not match.", signup: "Could not create the account.", confirm: "Open the link we emailed you, then sign in.",
        taken: "That email already has an account. Please sign in.", weak: "Please use at least six characters.", too_many: "Too many attempts. Please wait a moment.",
        captcha: "Please tick the human check box.", already_subscribed: "You are already subscribed.", store_subscribed: "You already subscribe through an app store.", other: "Something went wrong. Please try again." } },
    de: { signout: "Abmelden", acct: "Einmal mit der welegato-ID anmelden, dann gilt es für alle Apps auf dieser Seite.", once: "Einmalkauf", forever: "dauerhaft Ihres", buy: "Kaufen", waiver1: "Ich verlange ausdrücklich, dass Sie vor Ablauf der Widerrufsfrist mit der Leistung beginnen. Mir ist bekannt, dass ich damit mein Widerrufsrecht verliere (§ 356 Abs. 5 BGB).", agree1: "Mit dem Kauf stimmen Sie den {terms} und der {privacy} zu.", oneNote: "Einmal bezahlen, dauerhaft nutzen. Freigeschaltet auf allen Android- und Apple-Geräten, auf denen Sie sich mit derselben welegato-ID anmelden.", owned: "Diese ID hat bereits Pro.", ok_h1: "Vielen Dank für Ihren Kauf", ok_p1: "Melden Sie sich in der App mit derselben welegato-ID an, dann ist Pro freigeschaltet. Die Quittung haben wir Ihnen gemailt.", 
      s1: "Tarif", s2: "welegato-ID", s3: "Zahlung", month: "Monatlich", year: "Jährlich", pm: "im Monat", py: "im Jahr",
      waiver: "Ich verlange ausdrücklich, dass Sie vor Ablauf der Widerrufsfrist mit der Leistung beginnen. Mir ist bekannt, dass ich damit mein Widerrufsrecht verliere (§ 356 Abs. 5 BGB).",
      vat: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmer).",
      renew: "Nach der Zahlung können Sie sofort loslegen. Das Abo verlängert sich automatisch und ist jederzeit bis zur nächsten Abbuchung kündbar.",
      agree: "Mit dem Abo stimmen Sie den {terms} und der {privacy} zu.", terms: "Nutzungsbedingungen", privacy: "Datenschutzerklärung",
      next: "Weiter", pay: "Zur Zahlung", idnote: "Eine welegato-ID für alle Apps von Vicino Labs. Nach der Zahlung melden Sie sich in der App mit derselben ID an, dann ist alles freigeschaltet.",
      email: "E-Mail", pw: "Passwort", login: "Anmelden", signup: "Registrieren", toSignup: "Neu hier? Registrieren", toLogin: "Schon eine ID? Anmelden",
      or: "oder", google: "Weiter mit Google", kakao: "Weiter mit Kakao", logged: "Angemeldet", logout: "Andere ID",
      out_h: "Über die Website können wir derzeit nur in Europa abrechnen", out_p: "Bitte abonnieren Sie im App Store oder bei Google Play. Es läuft über dieselbe welegato-ID.",
      out_btn: "App laden", out_link: "Sie zahlen aus Europa?",
      have: "Mit dieser ID besteht bereits ein Abo.", manage: "Zahlungen · Kündigen", store_have: "Ihr Abo läuft über einen App-Store. Ändern und kündigen Sie es dort.",
      ok_h: "Ihr Abo hat begonnen", ok_p: "Melden Sie sich in der App mit derselben welegato-ID an, dann ist alles freigeschaltet. Die Quittung haben wir Ihnen gemailt.", close: "Schließen", back: "Zurück",
      e: { already_owned: "Diese ID hat bereits Pro.", waiver: "Bitte zuerst das Kästchen oben bestätigen.", login: "E-Mail oder Passwort stimmen nicht.", signup: "Das Konto konnte nicht angelegt werden.", confirm: "Bitte den Link aus der E-Mail öffnen und sich dann anmelden.",
        taken: "Für diese E-Mail gibt es schon ein Konto. Bitte anmelden.", weak: "Bitte mindestens sechs Zeichen.", too_many: "Zu viele Versuche. Bitte kurz warten.",
        captcha: "Bitte das Kästchen zur Prüfung antippen.", already_subscribed: "Sie haben bereits ein Abo.", store_subscribed: "Sie haben bereits ein Abo über einen App-Store.", other: "Bitte gleich noch einmal versuchen." } },
    it: { signout: "Esci", acct: "Accedi una volta con l’ID welegato e vale per tutte le app di questo sito.", once: "Acquisto unico", forever: "per sempre", buy: "Acquista", waiver1: "Voglio che l’accesso inizi subito e so che così perdo il diritto di recesso (§ 356 comma 5 del codice civile tedesco).", agree1: "Acquistando accetti i {terms} e l’{privacy}.", oneNote: "Paghi una volta e resta tuo. Si apre su tutti i dispositivi Android e Apple dove accedi con lo stesso ID welegato.", owned: "Questo ID ha già Pro.", ok_h1: "Grazie per l’acquisto", ok_p1: "Accedi all’app con lo stesso ID welegato e Pro si apre. Ti abbiamo mandato la ricevuta per email.", 
      s1: "Piano", s2: "ID welegato", s3: "Pagamento", month: "Mensile", year: "Annuale", pm: "al mese", py: "all’anno",
      waiver: "Voglio che l’abbonamento inizi subito e so che così perdo il diritto di recesso (§ 356 comma 5 del codice civile tedesco).",
      vat: "IVA non applicata (piccola impresa, § 19 della legge tedesca sull’IVA).",
      renew: "Lo usi appena il pagamento va a buon fine. L’abbonamento si rinnova da solo e puoi disdirlo quando vuoi prima del rinnovo.",
      agree: "Abbonandoti accetti i {terms} e l’{privacy}.", terms: "termini d’uso", privacy: "informativa sulla privacy",
      next: "Continua", pay: "Vai al pagamento", idnote: "Un solo ID welegato per tutte le app di Vicino Labs. Dopo il pagamento accedi all’app con lo stesso ID e si apre subito.",
      email: "Email", pw: "Password", login: "Accedi", signup: "Registrati", toSignup: "Sei nuovo? Registrati", toLogin: "Hai già un ID? Accedi",
      or: "oppure", google: "Continua con Google", kakao: "Continua con Kakao", logged: "Accesso fatto", logout: "Usa un altro ID",
      out_h: "Per ora accettiamo pagamenti dal sito solo in Europa", out_p: "Abbonati su App Store o Google Play. Resta legato allo stesso ID welegato.",
      out_btn: "Scarica l’app", out_link: "Paghi dall’Europa?",
      have: "Con questo ID sei già abbonato.", manage: "Pagamenti · disdetta", store_have: "Sei abbonato tramite uno store. Cambia o disdici da lì.",
      ok_h: "L’abbonamento è partito", ok_p: "Accedi all’app con lo stesso ID welegato e si apre subito. Ti abbiamo mandato la ricevuta per email.", close: "Chiudi", back: "Indietro",
      e: { already_owned: "Questo ID ha già Pro.", waiver: "Prima spunta la casella qui sopra.", login: "Email o password non corrispondono.", signup: "Non è stato possibile creare l’account.", confirm: "Apri il link che ti abbiamo mandato per email, poi accedi.",
        taken: "Questa email ha già un account. Accedi.", weak: "Usa almeno sei caratteri.", too_many: "Troppi tentativi. Aspetta un momento.",
        captcha: "Tocca la casella di verifica.", already_subscribed: "Sei già abbonato.", store_subscribed: "Sei già abbonato tramite uno store.", other: "Qualcosa è andato storto. Riprova." } },
    fr: { signout: "Se déconnecter", acct: "Connectez-vous une fois avec votre identifiant welegato : il vaut pour toutes les apps de ce site.", once: "Achat unique", forever: "à vous pour toujours", buy: "Acheter", waiver1: "Je demande que l’accès commence immédiatement et je reconnais perdre ainsi mon droit de rétractation (§ 356, al. 5 du Code civil allemand).", agree1: "En achetant, vous acceptez les {terms} et la {privacy}.", oneNote: "Payez une fois, gardez-le. Il s’ouvre sur tous les appareils Android et Apple où vous vous connectez avec le même identifiant welegato.", owned: "Cet identifiant a déjà Pro.", ok_h1: "Merci pour votre achat", ok_p1: "Connectez-vous à l’app avec le même identifiant welegato : Pro s’ouvre. Le reçu vous a été envoyé par e-mail.", 
      s1: "Formule", s2: "Identifiant welegato", s3: "Paiement", month: "Mensuel", year: "Annuel", pm: "par mois", py: "par an",
      waiver: "Je demande que l’abonnement commence immédiatement et je reconnais perdre ainsi mon droit de rétractation (§ 356, al. 5 du Code civil allemand).",
      vat: "TVA non applicable (petite entreprise, § 19 de la loi allemande sur la TVA).",
      renew: "Vous y avez accès dès que le paiement est validé. L’abonnement se renouvelle automatiquement et se résilie à tout moment avant la prochaine échéance.",
      agree: "En vous abonnant, vous acceptez les {terms} et la {privacy}.", terms: "conditions d’utilisation", privacy: "politique de confidentialité",
      next: "Continuer", pay: "Passer au paiement", idnote: "Un seul identifiant welegato pour toutes les apps Vicino Labs. Après le paiement, connectez-vous à l’app avec le même identifiant : tout s’ouvre.",
      email: "E-mail", pw: "Mot de passe", login: "Se connecter", signup: "Créer un compte", toSignup: "Nouveau ? Créer un compte", toLogin: "Déjà un identifiant ? Se connecter",
      or: "ou", google: "Continuer avec Google", kakao: "Continuer avec Kakao", logged: "Connecté", logout: "Autre identifiant",
      out_h: "Le paiement sur le site n’est possible qu’en Europe pour le moment", out_p: "Abonnez-vous sur l’App Store ou Google Play. L’abonnement suit le même identifiant welegato.",
      out_btn: "Télécharger l’app", out_link: "Vous payez depuis l’Europe ?",
      have: "Cet identifiant a déjà un abonnement.", manage: "Paiements · résiliation", store_have: "Vous êtes abonné via un store. Modifiez ou résiliez-le là-bas.",
      ok_h: "Votre abonnement a commencé", ok_p: "Connectez-vous à l’app avec le même identifiant welegato : tout s’ouvre. Le reçu vous a été envoyé par e-mail.", close: "Fermer", back: "Retour",
      e: { already_owned: "Cet identifiant a déjà Pro.", waiver: "Cochez d’abord la case ci-dessus.", login: "E-mail ou mot de passe incorrect.", signup: "Impossible de créer le compte.", confirm: "Ouvrez le lien reçu par e-mail, puis connectez-vous.",
        taken: "Cet e-mail a déjà un compte. Connectez-vous.", weak: "Au moins six caractères, s’il vous plaît.", too_many: "Trop d’essais. Patientez un instant.",
        captcha: "Cochez la case de vérification.", already_subscribed: "Vous êtes déjà abonné.", store_subscribed: "Vous êtes déjà abonné via un store.", other: "Un problème est survenu. Réessayez." } },
    es: { signout: "Cerrar sesión", acct: "Entra una vez con tu ID de welegato y sirve para todas las apps de este sitio.", once: "Compra única", forever: "para siempre", buy: "Comprar", waiver1: "Quiero que el acceso empiece ya y sé que así pierdo mi derecho de desistimiento (§ 356, apdo. 5 del Código Civil alemán).", agree1: "Al comprar aceptas las {terms} y la {privacy}.", oneNote: "Pagas una vez y es tuyo. Se abre en todos los dispositivos Android y Apple donde entres con el mismo ID de welegato.", owned: "Este ID ya tiene Pro.", ok_h1: "Gracias por tu compra", ok_p1: "Entra en la app con el mismo ID de welegato y Pro se abre. Te enviamos el recibo por email.", 
      s1: "Plan", s2: "ID de welegato", s3: "Pago", month: "Mensual", year: "Anual", pm: "al mes", py: "al año",
      waiver: "Quiero que la suscripción empiece ya y sé que así pierdo mi derecho de desistimiento (§ 356, apdo. 5 del Código Civil alemán).",
      vat: "Sin IVA (pequeña empresa, § 19 de la ley alemana del IVA).",
      renew: "La puedes usar en cuanto se completa el pago. La suscripción se renueva sola y puedes cancelarla cuando quieras antes del próximo cobro.",
      agree: "Al suscribirte aceptas las {terms} y la {privacy}.", terms: "condiciones de uso", privacy: "política de privacidad",
      next: "Continuar", pay: "Ir al pago", idnote: "Un solo ID de welegato para todas las apps de Vicino Labs. Después de pagar, entra en la app con el mismo ID y se abre al momento.",
      email: "Email", pw: "Contraseña", login: "Entrar", signup: "Crear cuenta", toSignup: "¿Eres nuevo? Crea una cuenta", toLogin: "¿Ya tienes ID? Entra",
      or: "o", google: "Seguir con Google", kakao: "Seguir con Kakao", logged: "Has entrado", logout: "Usar otro ID",
      out_h: "Por ahora solo cobramos desde la web en Europa", out_p: "Suscríbete en App Store o Google Play. Va con el mismo ID de welegato.",
      out_btn: "Descargar la app", out_link: "¿Pagas desde Europa?",
      have: "Este ID ya tiene una suscripción.", manage: "Pagos · cancelar", store_have: "Te suscribiste en una tienda de apps. Cámbiala o cancélala allí.",
      ok_h: "Tu suscripción ha empezado", ok_p: "Entra en la app con el mismo ID de welegato y se abre al momento. Te enviamos el recibo por email.", close: "Cerrar", back: "Atrás",
      e: { already_owned: "Este ID ya tiene Pro.", waiver: "Marca primero la casilla de arriba.", login: "El email o la contraseña no coinciden.", signup: "No se pudo crear la cuenta.", confirm: "Abre el enlace que te enviamos por email y luego entra.",
        taken: "Ese email ya tiene cuenta. Entra.", weak: "Usa al menos seis caracteres.", too_many: "Demasiados intentos. Espera un momento.",
        captcha: "Toca la casilla de verificación.", already_subscribed: "Ya tienes una suscripción.", store_subscribed: "Ya estás suscrito en una tienda de apps.", other: "Algo salió mal. Inténtalo de nuevo." } }
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2); if (!T[lang]) lang = "en";
  var t = T[lang];
  /* 가입 메일에는 링크가 아니라 코드가 온다(위레가토 앱·웹과 같음). 2026-12-23 코드 칸 추가. */
  /* 비밀번호 조건(앱·welegato.com 과 같은 문구): 8자, 영문자, 숫자, 보기, 숨기기 */
  var PWR = {"ko": ["8자 이상", "영문자 포함", "숫자 포함", "비밀번호 보기", "비밀번호 숨기기"], "en": ["At least 8 characters", "Contains a letter", "Contains a number", "Show password", "Hide password"], "de": ["Mindestens 8 Zeichen", "Enthält einen Buchstaben", "Enthält eine Zahl", "Passwort anzeigen", "Passwort verbergen"], "it": ["Almeno 8 caratteri", "Contiene una lettera", "Contiene un numero", "Mostra password", "Nascondi password"], "fr": ["Au moins 8 caractères", "Contient une lettre", "Contient un chiffre", "Afficher le mot de passe", "Masquer le mot de passe"], "es": ["Al menos 8 caracteres", "Contiene una letra", "Contiene un número", "Mostrar contraseña", "Ocultar contraseña"]}[lang];
  var MORE = {"ko": {"name": "이름", "apple": "Apple로 계속", "rule": "8자 이상, 영문자와 숫자를 함께 써 주세요."}, "en": {"name": "Name", "apple": "Continue with Apple", "rule": "At least 8 characters, with letters and numbers."}, "de": {"name": "Name", "apple": "Mit Apple fortfahren", "rule": "Mindestens 8 Zeichen, mit Buchstaben und Zahlen."}, "it": {"name": "Nome", "apple": "Continua con Apple", "rule": "Almeno 8 caratteri, con lettere e numeri."}, "fr": {"name": "Nom", "apple": "Continuer avec Apple", "rule": "Au moins 8 caractères, avec des lettres et des chiffres."}, "es": {"name": "Nombre", "apple": "Continuar con Apple", "rule": "Al menos 8 caracteres, con letras y números."}}[lang];
  /* welegato.com 가입 창과 같은 동의 문구 (대표님 2026-12-23) */
  var PARENT = {"ko": "만 16세 미만 자녀가 쓸 앱은 보호자의 아이디로 가입하고 구독해 주세요.", "en": "Is the app for a child under 16? Please sign up and subscribe with a parent’s or guardian’s own ID.", "de": "Ist die App für ein Kind unter 16? Dann registrieren Sie sich bitte als Elternteil und schließen das Abo über Ihre eigene ID ab.", "it": "L’app è per un figlio sotto i 16 anni? Registrati e abbonati con l’ID di un genitore o tutore.", "fr": "L’app est destinée à un enfant de moins de 16 ans ? Inscrivez-vous et abonnez-vous avec l’identifiant d’un parent ou tuteur.", "es": "¿La app es para un menor de 16 años? Regístrate y suscríbete con el ID del padre, la madre o el tutor."}[lang];
  var LEGAL = {"ko": {"terms": "만 16세 이상이며, 이용약관 및 개인정보처리방침에 동의합니다 (필수)", "social": "소셜 계정으로 가입하면 만 16세 이상이며 이용약관과 개인정보처리방침에 동의한 것으로 봅니다.", "tos": "이용약관", "pp": "개인정보처리방침", "need": "만 16세 이상이고 약관에 동의해야 가입할 수 있습니다"}, "de": {"terms": "Ich bin mindestens 16 Jahre alt und stimme den Nutzungsbedingungen und der Datenschutzerklärung zu (erforderlich)", "social": "Mit der Registrierung über ein Social-Login bestätigen Sie, dass Sie mindestens 16 Jahre alt sind, und stimmen den Nutzungsbedingungen und der Datenschutzerklärung zu.", "tos": "Nutzungsbedingungen", "pp": "Datenschutzerklärung", "need": "Für die Registrierung müssen Sie mindestens 16 Jahre alt sein und den Bedingungen zustimmen"}, "en": {"terms": "I am at least 16 and agree to the Terms of Service and Privacy Policy (required)", "social": "By signing up with a social account, you confirm that you are at least 16 and agree to the Terms of Service and Privacy Policy.", "tos": "Terms of Service", "pp": "Privacy Policy", "need": "You must be at least 16 and agree to the Terms of Service and Privacy Policy to sign up"}, "it": {"terms": "Ho almeno 16 anni e accetto i Termini di servizio e l'Informativa sulla privacy (obbligatorio)", "social": "Registrandoti con un account social confermi di avere almeno 16 anni e accetti i Termini di servizio e l'Informativa sulla privacy.", "tos": "Termini di servizio", "pp": "Informativa sulla privacy", "need": "Per registrarti devi avere almeno 16 anni e accettare i Termini"}, "fr": {"terms": "J'ai au moins 16 ans et j'accepte les Conditions d'utilisation et la Politique de confidentialité (obligatoire)", "social": "En vous inscrivant avec un compte social, vous confirmez avoir au moins 16 ans et accepter les Conditions d'utilisation et la Politique de confidentialité.", "tos": "Conditions d'utilisation", "pp": "Politique de confidentialité", "need": "Pour vous inscrire, vous devez avoir au moins 16 ans et accepter les conditions"}, "es": {"terms": "Tengo al menos 16 años y acepto las Condiciones de uso y la Política de privacidad (obligatorio)", "social": "Al registrarte con una cuenta social confirmas que tienes al menos 16 años y aceptas las Condiciones de uso y la Política de privacidad.", "tos": "Condiciones de uso", "pp": "Política de privacidad", "need": "Para registrarte debes tener al menos 16 años y aceptar las Condiciones de uso y la Política de privacidad"}}[lang];
  var APPLE = '<svg viewBox="0 0 24 24" width="16" height="16" style="vertical-align:-2px;margin-right:6px" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.8 1.3 10.35.86 1.25 1.89 2.65 3.24 2.6 1.3-.05 1.79-.84 3.36-.84s2.01.84 3.39.81c1.4-.02 2.29-1.27 3.14-2.53.99-1.45 1.4-2.85 1.42-2.93-.03-.01-2.72-1.04-2.74-4.13zM14.47 4.9c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.02 1.55-.66.77-1.24 2-1.09 3.17 1.15.09 2.33-.58 3.04-1.44z"/></svg>';
  var CODE = {"ko": {"h": "이메일 인증", "p": "{email}(으)로 인증 코드를 보냈습니다. 메일에 있는 코드를 아래에 입력해 주세요.", "spam": "메일이 안 보이면 스팸함도 확인해 주세요.", "ph": "인증 코드", "ok": "확인", "re": "코드 다시 받기", "sent": "코드를 다시 보냈습니다.", "ch": "이메일 주소 변경", "bad": "인증 코드가 틀렸거나 만료됐습니다. 새 코드를 받아 주세요."},
    "en": {"h": "Verify your email", "p": "We sent a verification code to {email}. Enter the code from the email below.", "spam": "If you cannot find it, please check your spam folder.", "ph": "Verification code", "ok": "Confirm", "re": "Send a new code", "sent": "We sent you a new code.", "ch": "Change email address", "bad": "The code is wrong or has expired. Please request a new one."},
    "de": {"h": "E-Mail bestätigen", "p": "Wir haben einen Bestätigungscode an {email} gesendet. Bitte geben Sie den Code aus der E-Mail unten ein.", "spam": "Falls die E-Mail nicht da ist, schauen Sie bitte auch im Spam-Ordner nach.", "ph": "Bestätigungscode", "ok": "Bestätigen", "re": "Neuen Code senden", "sent": "Wir haben Ihnen einen neuen Code gesendet.", "ch": "E-Mail-Adresse ändern", "bad": "Der Code ist falsch oder abgelaufen. Bitte fordern Sie einen neuen an."},
    "it": {"h": "Verifica l’email", "p": "Abbiamo inviato un codice di verifica a {email}. Inserisci qui sotto il codice che trovi nell’email.", "spam": "Se non la trovi, controlla anche la cartella spam.", "ph": "Codice di verifica", "ok": "Conferma", "re": "Invia un nuovo codice", "sent": "Ti abbiamo inviato un nuovo codice.", "ch": "Cambia indirizzo email", "bad": "Il codice è errato o scaduto. Richiedine uno nuovo."},
    "fr": {"h": "Vérifiez votre e-mail", "p": "Nous avons envoyé un code de vérification à {email}. Saisissez ci-dessous le code reçu par e-mail.", "spam": "Si vous ne trouvez pas l’e-mail, regardez aussi dans les indésirables.", "ph": "Code de vérification", "ok": "Valider", "re": "Recevoir un nouveau code", "sent": "Nous vous avons envoyé un nouveau code.", "ch": "Modifier l’adresse e-mail", "bad": "Le code est incorrect ou a expiré. Demandez-en un nouveau."},
    "es": {"h": "Verifica tu correo", "p": "Hemos enviado un código de verificación a {email}. Introduce abajo el código que aparece en el correo.", "spam": "Si no lo encuentras, revisa también la carpeta de spam.", "ph": "Código de verificación", "ok": "Confirmar", "re": "Enviar un código nuevo", "sent": "Te hemos enviado un código nuevo.", "ch": "Cambiar el correo", "bad": "El código es incorrecto o ha caducado. Pide uno nuevo."}}[lang];
  var LOC = { ko: "ko-KR", en: "en-IE", de: "de-DE", it: "it-IT", fr: "fr-FR", es: "es-ES", nl: "nl-NL", pl: "pl-PL", sv: "sv-SE", cs: "cs-CZ", tr: "tr-TR", pt: "pt-BR", ja: "ja-JP", zh: "zh-TW" }[(document.documentElement.lang || "en").slice(0, 2)] || "en-IE";
  function euro(c) { try { return new Intl.NumberFormat(LOC, { style: "currency", currency: "EUR" }).format(c / 100) } catch (e) { return (c / 100).toFixed(2) + " €" } }
  function europe() {
    try {
      var z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/^Europe\//.test(z)) return ["Europe/London", "Europe/Moscow", "Europe/Istanbul", "Europe/Kyiv", "Europe/Kiev", "Europe/Minsk", "Europe/Simferopol",
        "Europe/Volgograd", "Europe/Samara", "Europe/Saratov", "Europe/Astrakhan", "Europe/Ulyanovsk", "Europe/Kirov"].indexOf(z) < 0;
      return ["Atlantic/Reykjavik", "Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Faroe"].indexOf(z) >= 0;
    } catch (e) { return true }
  }
  var EU = europe();
  function money() {
    try {
      var z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (z === "Asia/Seoul") return "KRW";
      if (z === "Europe/London" || z === "Europe/Belfast") return "GBP";
      if (/^America\/(New_York|Detroit|Chicago|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Menominee|Indiana\/.+|Indianapolis|Kentucky\/.+|Louisville|North_Dakota\/.+)$/.test(z) || z === "Pacific/Honolulu") return "USD";
    } catch (e) { return "" }
    return EU ? "EUR" : "";
  }
  function regionPrices() {
    var cur = money(); if (!cur) return;
    document.querySelectorAll("[data-region]").forEach(function (el) {
      var p = el.getAttribute("data-region").split(":"), v = ((REGION[p[0]] || {})[cur] || {})[p[1]]; if (!v) return;
      var x = cur === "KRW" && lang === "ko" ? v.toLocaleString("ko-KR") + "원"
        : new Intl.NumberFormat(LOC, { style: "currency", currency: cur, currencyDisplay: "narrowSymbol", minimumFractionDigits: cur === "KRW" ? 0 : 2 }).format(v);
      el.textContent = (el.getAttribute("data-fmt") || "{p}").replace("{p}", x);
    });
  }
  regionPrices();

  /* ---- 위레가토 아이디 (Supabase Auth) ---- */
  function session() { try { return JSON.parse(localStorage.getItem(SKEY) || "null") } catch (e) { return null } }
  function save(s) { try { s ? localStorage.setItem(SKEY, JSON.stringify(s)) : localStorage.removeItem(SKEY) } catch (e) { } }
  function store(d) {
    if (!d || !d.access_token) return null;
    var s = { access_token: d.access_token, refresh_token: d.refresh_token,
      expires_at: (d.expires_at ? d.expires_at * 1000 : Date.now() + (d.expires_in || 3600) * 1000),
      email: (d.user && d.user.email) || (session() || {}).email || null };
    save(s); return s;
  }
  function auth(path, body) {
    return fetch(SB + "/auth/v1/" + path, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j } }) });
  }
  function token() {
    var s = session(); if (!s) return Promise.resolve(null);
    if (s.expires_at - 60000 > Date.now()) return Promise.resolve(s);
    return auth("token?grant_type=refresh_token", { refresh_token: s.refresh_token }).then(function (r) { return r.ok ? store(r.j) : (save(null), null) });
  }
  function fn(name, body) {
    return token().then(function (s) {
      if (!s) return { ok: false, j: { error: "unauthorized" } };
      return fetch(SB + "/functions/v1/" + name, { method: "POST",
        headers: { apikey: KEY, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j } }) });
    });
  }
  function fromHash() {
    var h = location.hash || ""; if (h.indexOf("access_token=") < 0) return false;
    var p = {}; h.slice(1).split("&").forEach(function (kv) { var i = kv.indexOf("="); if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1)) });
    if (p.access_token) { store({ access_token: p.access_token, refresh_token: p.refresh_token, expires_in: Number(p.expires_in || 3600) }); history.replaceState(null, "", location.pathname + location.search); return true }
    return false;
  }
  /* Cloudflare Turnstile — 이 프로젝트는 이메일 로그인·가입에 캡차를 요구한다. 위레가토와 같은 공개 키. */
  var CF_KEY = "0x4AAAAAAE-DPE-XNwkkeKAg", cfId = null, cfTok = "", cfErr = "", cfLoad = null;
  function cfReady() {
    if (cfLoad) return cfLoad;
    cfLoad = new Promise(function (res, rej) {
      var el = document.createElement("script"); el.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      el.async = true; el.onload = res; el.onerror = function () { rej(new Error("cf_load")) }; document.head.appendChild(el);
    }).then(function () {
      cfId = turnstile.render("#vlck-cf", { sitekey: CF_KEY, theme: "light", language: lang,
        callback: function (x) { cfTok = x; cfErr = "" }, "expired-callback": function () { cfTok = "" }, "error-callback": function (e) { cfTok = ""; cfErr = String(e || "cf") } });
    });
    return cfLoad;
  }
  function captcha() {
    return cfReady().then(function () {
      if (cfTok) return cfTok;
      return new Promise(function (res, rej) { var n = 0, iv = setInterval(function () { if (cfTok) { clearInterval(iv); res(cfTok) } else if (cfErr || ++n > 80) { clearInterval(iv); rej(new Error("cf")) } }, 250) });
    });
  }
  function cfReset() { cfTok = ""; cfErr = ""; if (cfId !== null && window.turnstile) turnstile.reset(cfId) }
  function authErr(j, up) {
    var c = (j && (j.error_code || j.error_description || j.error)) || "";
    if (c === "otp_expired" || c === "otp_disabled") return CODE.bad;
    if (c === "captcha_failed") return t.e.captcha;
    if (c === "email_not_confirmed") return t.e.confirm;
    if (c === "over_request_rate_limit" || c === "over_email_send_rate_limit") return t.e.too_many;
    if (c === "user_already_exists" || c === "email_exists") return t.e.taken;
    if (c === "weak_password") return MORE.rule;
    if (c === "invalid_credentials") return t.e.login;
    return (up ? t.e.signup : t.e.login) + " (" + (c || "?") + ")";
  }

  /* ---- 창 ---- */
  var css = ".vlck{position:fixed;inset:0;margin:auto;height:fit-content;max-height:calc(100dvh - 28px);overflow:auto;overscroll-behavior:contain;border:1px solid var(--line,#e7dfd0);padding:0;border-radius:24px;max-width:520px;width:calc(100% - 28px);background:linear-gradient(180deg,var(--card,#fffdf9),#fbf7ee);color:var(--ink,#1d1a16);font:inherit;line-height:1.55;box-shadow:0 30px 80px rgba(60,40,20,.28),0 4px 18px rgba(109,31,44,.10)}" +
    ".vlck::backdrop{background:rgba(43,28,24,.48);backdrop-filter:blur(3px)}.vlck .in{padding:30px 28px 26px}.vlck h3{margin:0 36px 6px 0;font-size:23px;line-height:1.25;letter-spacing:-.02em}.vlck .sub{color:var(--mut,#655e52);font-size:14px;margin:0 0 18px}.vlck p{margin:0 0 12px}" +
    ".vlck .steps{display:flex;gap:6px;margin:0 0 22px}.vlck .steps i{flex:1;height:4px;border-radius:999px;background:var(--line,#e7dfd0)}.vlck .steps i.on{background:linear-gradient(90deg,var(--acc,#6d1f2c),#a67c3d)}" +
    ".vlck .opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 16px}.vlck .opt{border:1px solid var(--line,#e7dfd0);border-radius:18px;padding:15px 16px;background:rgba(255,255,255,.55);text-align:left;cursor:pointer;font:inherit;color:inherit;transition:border-color .18s,background .18s,box-shadow .18s}.vlck .opt:hover{border-color:#c9a45c;background:var(--soft,#f1ebdd)}" +
    ".vlck .opt.on{border-color:var(--acc,#6d1f2c);background:var(--soft,#f1ebdd);box-shadow:0 0 0 1px var(--acc,#6d1f2c) inset}.vlck .opt b{display:block;font-size:19px;line-height:1.3;margin:2px 0}.vlck .opt small{color:var(--mut,#655e52)}" +
    ".vlck .tiers{display:flex;gap:8px;margin:0 0 12px;flex-wrap:wrap}.vlck .tier{border:1px solid var(--line,#e7dfd0);border-radius:999px;padding:7px 14px;background:transparent;cursor:pointer;font:inherit;color:inherit;transition:background .18s,border-color .18s}.vlck .tier:hover{border-color:#c9a45c;background:var(--soft,#f1ebdd)}.vlck .tier.on{background:var(--acc,#6d1f2c);color:#fff;border-color:var(--acc,#6d1f2c)}" +
    ".vlck label.w{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.55;margin:0 0 10px;cursor:pointer}.vlck label.w input{width:18px;height:18px;min-width:18px;flex:0 0 18px;margin:2px 0 0;padding:0;accent-color:var(--acc,#6d1f2c)}" +
    ".vlck .fine{font-size:12px;color:var(--mut,#655e52);line-height:1.55;margin:6px 0}" +
    ".vlck input[type=email],.vlck input[data-pw],.vlck input[data-name],.vlck input[data-code]{width:100%;box-sizing:border-box;border:1px solid var(--line,#e7dfd0);border-radius:14px;padding:13px 14px;font:inherit;margin:0 0 10px;background:#fff;color:var(--ink,#1d1a16);outline:none;transition:border-color .18s,box-shadow .18s}.vlck input[type=email]:focus,.vlck input[data-pw]:focus,.vlck input[data-name]:focus,.vlck input[data-code]:focus{border-color:var(--acc,#6d1f2c);box-shadow:0 0 0 3px rgba(201,164,92,.28)}" +
    ".vlck .btn{display:block;width:100%;margin:12px 0 0;background:var(--acc,#6d1f2c);color:#fff;border:1px solid var(--acc,#6d1f2c);border-radius:999px;padding:14px 18px;font:inherit;font-weight:700;font-size:16px;cursor:pointer;transition:background .18s,transform .18s}.vlck .btn:hover:not([disabled]){background:var(--acc2,#8a2a3a)}" +
    ".vlck .btn.ghost{background:rgba(255,255,255,.5);color:var(--ink,#1d1a16);border:1px solid var(--line,#e7dfd0);font-weight:600}.vlck .btn.ghost:hover:not([disabled]){background:var(--soft,#f1ebdd);border-color:#c9a45c}.vlck .btn[disabled]{opacity:.5;cursor:default}" +
    ".vlck .link{background:none;border:0;color:var(--acc,#6d1f2c);text-decoration:underline;text-underline-offset:3px;cursor:pointer;font:inherit;font-size:13px;padding:0}.vlck .link:hover{color:var(--acc2,#8a2a3a)}" +
    ".vlck input[data-code]{text-align:center;font-size:22px;letter-spacing:.2em}.vlck input[data-code]::placeholder{font-size:16px;letter-spacing:0}.vlck .note{color:var(--mut,#655e52);font-size:13px;margin:12px 0 0}.vlck .err{color:#8f1f2c;background:#f8e8e6;border:1px solid #e5c3bd;border-radius:12px;padding:10px 12px;font-size:13px;margin:12px 0 0}.vlck .x{position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:999px;background:transparent;border:1px solid transparent;font-size:24px;line-height:1;cursor:pointer;color:var(--mut,#655e52)}.vlck .x:hover{background:var(--soft,#f1ebdd);border-color:var(--line,#e7dfd0);color:var(--ink,#1d1a16)}" +
    ".vlck .pwx{text-align:right;margin:-4px 0 4px}.vlck .pwr{list-style:none;margin:0 0 12px;padding:0;font-size:13px;line-height:1.5;color:var(--mut,#655e52)}.vlck .pwr li{margin:3px 0 0;padding:0}.vlck .pwr li::before{content:'○';display:inline-block;width:20px}.vlck .pwr li.no{color:#8f1f2c}.vlck .pwr li.ok{color:#2e7d4f}.vlck .pwr li.ok::before{content:'✓';font-weight:700}" +
    ".vlck .or{display:flex;align-items:center;gap:12px;text-align:center;color:var(--mut,#655e52);font-size:12px;margin:16px 0 2px}.vlck .or::before,.vlck .or::after{content:'';flex:1;height:1px;background:var(--line,#e7dfd0)}.vlck a{color:var(--acc,#6d1f2c)}" +
    ".vlck :focus-visible{outline:2px solid #c9a45c;outline-offset:2px}@media(max-width:430px){.vlck .in{padding:26px 20px 22px}.vlck .opts{grid-template-columns:1fr}.vlck h3{font-size:21px}}@media(prefers-reduced-motion:reduce){.vlck *{transition:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var dlg = document.createElement("dialog"); dlg.className = "vlck"; dlg.setAttribute("aria-label", t.s1); document.body.appendChild(dlg);
  var S = { app: "", tier: "plus-10", every: "year", step: 1, signup: false, waiver: false, busy: false, err: "", status: null, outOk: false, code: false, email: "", name: "", pw: "", terms: false, note: "" };
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] }) };
  function product() { return S.once ? S.tier : S.tier + "-" + S.every }
  function steps(n) { return '<div class="steps">' + [1, 2, 3].map(function (i) { return "<i" + (i <= n ? ' class="on"' : "") + "></i>" }).join("") + "</div>" }
  function head(title, sub) { return '<button class="x" type="button" data-x aria-label="' + esc(t.close) + '">×</button><h3>' + esc(title) + "</h3>" + (sub ? '<p class="sub">' + esc(sub) + "</p>" : "") }
  function planLabel() { return NAME[S.app] + " " + (S.once ? ONCE[S.app][S.tier].name : TIER[S.app][S.tier]) }

  function authForm() {
    if (S.code) return codeForm();
    var h = (S.signup ? '<input type="text" autocomplete="name" maxlength="80" placeholder="' + esc(MORE.name) + '" aria-label="' + esc(MORE.name) + '" value="' + esc(S.name) + '" data-name>' : "") + '<input type="email" autocomplete="email" placeholder="' + esc(t.email) + '" value="' + esc(S.email) + '" data-email><input type="password" autocomplete="' + (S.signup ? "new-password" : "current-password") + '" placeholder="' + esc(t.pw) + '" data-pw>';
    h += '<p class="fine pwx"><button class="link" type="button" data-eye>' + esc(PWR[3]) + "</button></p>";
    if (S.signup) h += '<ul class="pwr" data-pwr>' + PWR.slice(0, 3).map(function (x) { return "<li>" + esc(x) + "</li>" }).join("") + "</ul>";
    if (S.signup) h += '<label class="w"><input type="checkbox" data-terms' + (S.terms ? " checked" : "") + "><span>" + esc(LEGAL.terms) + '</span></label><p class="fine" style="display:flex;gap:18px;flex-wrap:wrap"><a href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">' + esc(LEGAL.tos) + '</a><a href="https://welegato.com/legal/" target="_blank" rel="noopener">' + esc(LEGAL.pp) + '</a></p><p class="fine">' + esc(PARENT) + "</p>";
    h += '<div id="vlck-cf" style="margin:4px 0 4px"></div>';
    h += '<button class="btn" type="button" data-auth' + (S.busy ? " disabled" : "") + ">" + esc(S.signup ? t.signup : t.login) + "</button>";
    h += '<p class="fine" style="text-align:center"><button class="link" type="button" data-toggle>' + esc(S.signup ? t.toLogin : t.toSignup) + "</button></p>";
    h += '<p class="or">' + esc(t.or) + '</p><button class="btn ghost" type="button" data-oauth="google">' + esc(t.google) + '</button><button class="btn ghost" type="button" data-oauth="kakao">' + esc(t.kakao) + '</button><button class="btn ghost" type="button" data-oauth="apple">' + APPLE + esc(MORE.apple) + '</button><p class="fine" style="margin-top:12px">' + esc(LEGAL.social) + "</p>";
    return h;
  }
  function codeForm() {
    return '<p><b>' + esc(CODE.h) + '</b><br>' + esc(CODE.p).replace("{email}", "<b>" + esc(S.email) + "</b>") + '</p><p class="fine">' + esc(CODE.spam) + "</p>" +
      '<input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" aria-label="' + esc(CODE.ph) + '" placeholder="' + esc(CODE.ph) + '" data-code>' +
      '<div id="vlck-cf" style="margin:4px 0 4px"></div>' +
      '<button class="btn" type="button" data-verify' + (S.busy ? " disabled" : "") + ">" + esc(CODE.ok) + "</button>" +
      '<p class="fine" style="display:flex;justify-content:center;gap:22px;flex-wrap:wrap;margin-top:14px"><button class="link" type="button" data-resend>' + esc(CODE.re) + '</button><button class="link" type="button" data-recode>' + esc(CODE.ch) + "</button></p>";
  }
  function render() {
    var h = "", P = PRICE[S.app] || {};
    if (S.step === 0) {
      h = head(S.once ? t.ok_h1 : t.ok_h, planLabel()) + '<p>' + esc(S.once ? t.ok_p1 : t.ok_p) + '</p><button class="btn" type="button" data-x>' + esc(t.close) + "</button>";
    } else if (!EU && !S.outOk) {
      h = head(t.out_h, planLabel()) + "<p>" + esc(t.out_p) + '</p><button class="btn" type="button" data-store>' + esc(t.out_btn) + '</button><p class="fine" style="margin-top:14px"><button class="link" type="button" data-out>' + esc(t.out_link) + "</button></p>";
    } else if (S.step === 9) {
      var me = session();
      h = head(t.s2, "") ;
      if (me) h += "<p>" + esc(t.logged) + ": <b>" + esc(me.email || "") + '</b></p><button class="btn ghost" type="button" data-signout>' + esc(t.signout) + '</button><button class="btn" type="button" data-x>' + esc(t.close) + "</button>";
      else {
        h += '<p class="fine" style="margin-top:0">' + esc(t.acct) + "</p>";
        h += authForm();
      }
    } else if (S.step === 1 && S.once) {
      h = head(planLabel(), t.once) + steps(1);
      h += '<div class="opts" style="grid-template-columns:1fr"><div class="opt on"><small>' + esc(t.once) + "</small><b>" + euro(ONCE[S.app][S.tier].cents) + "</b><small>" + esc(t.forever) + "</small></div></div>";
      h += '<label class="w"><input type="checkbox" data-waiver' + (S.waiver ? " checked" : "") + "><span>" + esc(t.waiver1) + "</span></label>";
      h += '<p class="fine">' + esc(t.agree1).replace("{terms}", '<a href="/' + S.app + '/terms/" target="_blank" rel="noopener">' + esc(t.terms) + "</a>").replace("{privacy}", '<a href="/' + S.app + '/privacy/" target="_blank" rel="noopener">' + esc(t.privacy) + "</a>") + "</p>";
      h += '<p class="fine">' + esc(t.oneNote) + " " + esc(t.vat) + "</p>";
      h += '<button class="btn" type="button" data-next>' + esc(t.next) + "</button>";
    } else if (S.step === 1) {
      var tiers = Object.keys(TIER[S.app]);
      h = head(planLabel(), t.s1) + steps(1);
      if (tiers.length > 1) h += '<div class="tiers">' + tiers.map(function (k) { return '<button type="button" class="tier' + (k === S.tier ? " on" : "") + '" data-tier="' + k + '">' + esc(NAME[S.app] + " " + TIER[S.app][k]) + "</button>" }).join("") + "</div>";
      h += '<div class="opts">' + ["year", "month"].map(function (e) {
        var c = P[S.tier + "-" + e]; if (!c) return "";
        return '<button type="button" class="opt' + (e === S.every ? " on" : "") + '" data-every="' + e + '"><small>' + esc(e === "year" ? t.year : t.month) + "</small><b>" + euro(c) + '</b><small>' + esc(e === "year" ? t.py : t.pm) + (e === "year" ? " · " + euro(Math.round(c / 12)) + " / " + esc(t.pm) : "") + "</small></button>";
      }).join("") + "</div>";
      h += '<label class="w"><input type="checkbox" data-waiver' + (S.waiver ? " checked" : "") + "><span>" + esc(t.waiver) + "</span></label>";
      h += '<p class="fine">' + esc(t.agree).replace("{terms}", '<a href="/' + S.app + '/terms/" target="_blank" rel="noopener">' + esc(t.terms) + "</a>").replace("{privacy}", '<a href="/' + S.app + '/privacy/" target="_blank" rel="noopener">' + esc(t.privacy) + "</a>") + "</p>";
      h += '<p class="fine">' + esc(t.renew) + " " + esc(t.vat) + "</p>";
      h += '<button class="btn" type="button" data-next>' + esc(t.next) + "</button>";
      h += '<p class="fine" style="text-align:center;margin-top:14px"><button class="link" type="button" data-mine>' + esc((session() ? "" : t.login + " · ") + t.manage) + "</button></p>";
    } else if (S.step === 2) {
      var s = session();
      h = head(planLabel() + " · " + (S.once ? euro(ONCE[S.app][S.tier].cents) : euro(P[product()] || 0) + " " + (S.every === "year" ? t.py : t.pm)), t.s2) + steps(2);
      if (s) {
        h += "<p>" + esc(t.logged) + ": <b>" + esc(s.email || "") + '</b> <button class="link" type="button" data-logout>' + esc(t.logout) + "</button></p>";
        var st2 = S.status;
        if (S.once) h += st2 && st2.pro ? "<p>" + esc(t.owned) + "</p>" : '<button class="btn" type="button" data-pay' + (S.busy ? " disabled" : "") + ">" + esc(t.pay) + "</button>";
        else if (st2 && st2.source === "web") h += "<p>" + esc(t.have) + '</p><button class="btn ghost" type="button" data-manage>' + esc(t.manage) + "</button>";
        else if (st2 && st2.source === "store") h += "<p>" + esc(t.store_have) + "</p>";
        else h += '<button class="btn" type="button" data-pay' + (S.busy ? " disabled" : "") + ">" + esc(t.pay) + "</button>";
      } else {
        h += '<p class="fine" style="margin-top:0">' + esc(t.idnote) + "</p>";
        h += authForm();
      }
      h += '<p class="fine" style="margin-top:14px"><button class="link" type="button" data-back>← ' + esc(t.back) + "</button></p>";
    }
    if (S.note) h += '<p class="note" role="status">' + esc(S.note) + "</p>";
    if (S.err) h += '<p class="err" role="alert">' + esc(S.err) + "</p>";
    dlg.innerHTML = '<div class="in" style="position:relative">' + h + "</div>";
    nav();
    if ((S.step === 2 || S.step === 9) && !session()) { cfId = null; cfLoad = null; cfTok = ""; cfReady().catch(function () { }) }
  }
  function open(app, tier) {
    S.once = !!(ONCE[app] && ONCE[app][tier]);
    S.app = app; S.tier = S.once || TIER[app][tier] ? tier : "plus-10"; S.step = 1; S.err = ""; S.note = ""; S.busy = false; S.status = null; S.waiver = false;
    render(); if (!dlg.open) dlg.showModal();
  }
  function refresh() {
    if (S.step === 9 || !S.app) { render(); return Promise.resolve() }
    if (!session()) { S.status = null; render(); return Promise.resolve() }
    return fn("web-checkout", { app: S.app, action: "status" }).then(function (r) {
      if (r.ok) { S.status = r.j; var s = session(); if (s && r.j.email) { s.email = r.j.email; save(s) } }
      else if (r.j && r.j.error === "unauthorized") { save(null); S.status = null }
      if (S.step === 2 && !S.waiver && session()) {
        var own = S.status && (S.once ? S.status.pro : S.status.source === "web" || S.status.source === "store");
        if (!own) S.step = 1;
      }
      render();
    });
  }
  function mine() { if (session()) refresh(); else render() }
  function pay() {
    S.busy = true; S.err = ""; render();
    var path = location.pathname.replace(/index\.html$/, "");
    fn("web-checkout", { app: S.app, product: product(), withdrawal_waiver: true, locale: lang, return_path: path }).then(function (r) {
      if (r.ok && r.j.url) { try { localStorage.setItem(PKEY, JSON.stringify({ app: S.app, tier: S.tier, every: S.every, once: S.once, paid: true })) } catch (e) { } location.href = r.j.url; return }
      S.busy = false; var c = r.j && r.j.error; S.err = t.e[c] || t.e.other; if (c === "unauthorized") save(null); render();
    }).catch(function () { S.busy = false; S.err = t.e.other; render() });
  }
  /* 비밀번호를 적는 동안 조건이 채워지는지 바로 보인다(대표님 2026-12-23). */
  function pwRules() {
    var i = dlg.querySelector("[data-pw]"), u = dlg.querySelector("[data-pwr]"); if (!i || !u) return;
    var v = i.value, ok = [v.length >= 8, /[A-Za-z]/.test(v), /[0-9]/.test(v)];
    for (var k = 0; k < 3; k++) u.children[k].className = ok[k] ? "ok" : v ? "no" : "";
  }
  function eye(b) {
    var i = dlg.querySelector("[data-pw]"); if (!i) return;
    i.type = i.type === "password" ? "text" : "password"; b.textContent = PWR[i.type === "password" ? 3 : 4]; i.focus();
  }
  /* 적은 비밀번호가 지워지지 않게 다시 그리지 않고 오류만 보인다. */
  function showErr(m) {
    var o = dlg.querySelector(".err"); if (!o) { o = document.createElement("p"); o.className = "err"; o.setAttribute("role", "alert"); var b = dlg.querySelector("[data-auth]"); b.parentNode.insertBefore(o, b) }
    o.textContent = m; o.hidden = !m;
  }
  function doAuth() {
    var em = ((dlg.querySelector("[data-email]") || {}).value || "").trim(), pw = (dlg.querySelector("[data-pw]") || {}).value || "";
    var ni = dlg.querySelector("[data-name]"), nm = ni ? ni.value.trim() : "";
    var miss = ni && !nm ? ni : !em ? dlg.querySelector("[data-email]") : !pw ? dlg.querySelector("[data-pw]") : null;
    if (miss) { miss.focus(); return }
    S.name = nm;
    if (ni && !S.terms) { S.email = em; showErr(LEGAL.need); var ck = dlg.querySelector("[data-terms]"); if (ck) ck.focus(); return }
    S.email = em; S.busy = true; S.err = ""; S.note = ""; var up = S.signup;
    var btn = dlg.querySelector("[data-auth]"); if (btn) btn.disabled = true;
    captcha().then(function (cap) {
      var body = { email: em, password: pw, gotrue_meta_security: { captcha_token: cap } };
      if (up) body.data = { name: nm };
      return auth(up ? "signup" : "token?grant_type=password", body);
    }).then(function (r) {
      S.busy = false; cfReset();
      if (r.ok && r.j.access_token) { store(r.j); return refresh() }
      /* 이미 있는 주소로 가입하면 서버는 오류 대신 identities 가 빈 답을 준다(메일은 안 간다). */
      var u = r.j && (r.j.user || r.j);
      if (r.ok && up && u && u.identities && !u.identities.length) { S.signup = false; S.err = t.e.taken; render(); return }
      if (r.ok && up) { S.pw = pw; S.code = true; render(); focusCode(); return }
      /* 가입만 하고 인증을 못 마친 사람: 새 코드를 보내고 코드 칸으로 */
      if (!up && r.j && r.j.error_code === "email_not_confirmed") { S.pw = ""; S.code = true; render(); resend(); return }
      S.err = authErr(r.j, up); render();
    }).catch(function () { S.busy = false; S.err = t.e.captcha; render() });
  }
  function focusCode() { var i = dlg.querySelector("[data-code]"); if (i) i.focus() }
  /* 인증 전에 다시 가입하면 서버는 처음 적은 이름·비밀번호를 그대로 둔다(2026-12-23).
     코드로 본인임이 확인된 뒤 방금 적은 것으로 맞춘다. 실패해도 로그인은 막지 않는다. */
  function keepSignup(d, name, pw) {
    var H = { apikey: KEY, Authorization: "Bearer " + d.access_token, "Content-Type": "application/json" }, u = d.user || {}, jobs = [];
    function call(m, path, body) { return fetch(SB + path, { method: m, headers: H, body: JSON.stringify(body) }).catch(function () { }) }
    if (name && (u.user_metadata || {}).name !== name) {
      jobs.push(call("PUT", "/auth/v1/user", { data: { name: name } }));
      if (u.id) jobs.push(call("PATCH", "/rest/v1/profiles?id=eq." + u.id, { display_name: name }));
    }
    return Promise.all(jobs).then(function () { if (pw) return call("PUT", "/auth/v1/user", { password: pw }) });
  }
  function verify() {
    var c = ((dlg.querySelector("[data-code]") || {}).value || "").replace(/\s/g, ""); if (!c || S.busy) return;
    S.busy = true; S.err = ""; S.note = ""; var b = dlg.querySelector("[data-verify]"); if (b) b.disabled = true;
    auth("verify", { type: "signup", email: S.email, token: c }).then(function (r) {
      S.busy = false;
      if (r.ok && r.j.access_token) {
        var nm = S.name, pw = S.pw; S.code = false; S.signup = false; S.pw = ""; store(r.j);
        return (pw ? keepSignup(r.j, nm, pw) : Promise.resolve()).then(refresh);
      }
      S.err = authErr(r.j, true); render(); focusCode();
    }).catch(function () { S.busy = false; S.err = t.e.other; render() });
  }
  function resend() {
    if (S.busy) return;
    S.busy = true; S.err = ""; S.note = "";
    captcha().then(function (cap) { return auth("resend", { type: "signup", email: S.email, gotrue_meta_security: { captcha_token: cap } }) })
      .then(function (r) { S.busy = false; if (r.ok) S.note = CODE.sent; else S.err = authErr(r.j, true); render(); focusCode() })
      .catch(function () { S.busy = false; S.err = t.e.captcha; render() });
  }
  dlg.addEventListener("click", function (e) {
    var b = e.target.closest("button,input"); if (!b) { if (e.target === dlg) dlg.close(); return }
    if (b.hasAttribute("data-x")) { dlg.close(); return }
    if (b.hasAttribute("data-store")) { dlg.close(); var d = document.getElementById("download"); if (d) d.scrollIntoView({ behavior: "smooth" }); return }
    if (b.hasAttribute("data-out")) { S.outOk = true; render(); return }
    if (b.hasAttribute("data-tier")) { S.tier = b.getAttribute("data-tier"); render(); return }
    if (b.hasAttribute("data-every")) { S.every = b.getAttribute("data-every"); render(); return }
    if (b.hasAttribute("data-terms")) { S.terms = b.checked; if (S.terms) { var oe = dlg.querySelector(".err"); if (oe) oe.remove() } return }
    if (b.hasAttribute("data-waiver")) { S.waiver = b.checked; S.err = ""; return }
    if (b.hasAttribute("data-next")) { if (!S.waiver) { S.err = t.e.waiver; render(); return } S.step = 2; S.err = ""; refresh(); return }
    if (b.hasAttribute("data-mine")) { S.step = 2; S.err = ""; S.note = ""; S.signup = false; mine(); return }
    if (b.hasAttribute("data-back")) { S.step = 1; S.err = ""; S.note = ""; render(); return }
    if (b.hasAttribute("data-toggle")) { S.email = ((dlg.querySelector("[data-email]") || {}).value || "").trim(); S.signup = !S.signup; S.err = ""; render(); return }
    if (b.hasAttribute("data-eye")) { eye(b); return }
    if (b.hasAttribute("data-auth")) { doAuth(); return }
    if (b.hasAttribute("data-verify")) { verify(); return }
    if (b.hasAttribute("data-resend")) { resend(); return }
    if (b.hasAttribute("data-recode")) { S.code = false; S.signup = true; S.err = ""; S.note = ""; render(); return }
    if (b.hasAttribute("data-signout")) { save(null); S.status = null; render(); return }
    if (b.hasAttribute("data-logout")) { save(null); S.status = null; render(); return }
    if (b.hasAttribute("data-pay")) { pay(); return }
    if (b.hasAttribute("data-manage")) {
      fn("billing-portal", { app: S.app, return_path: location.pathname.replace(/index\.html$/, "") }).then(function (r) { if (r.ok && r.j.url) location.href = r.j.url; else { S.err = t.e.other; render() } });
      return;
    }
    if (b.hasAttribute("data-oauth")) {
      try { localStorage.setItem(PKEY, JSON.stringify(S.step === 9 ? { acct: true } : { app: S.app, tier: S.tier, every: S.every, once: S.once, waiver: S.waiver, mine: S.step === 2 && !S.waiver })) } catch (er) { }
      location.href = SB + "/auth/v1/authorize?provider=" + b.getAttribute("data-oauth") + "&redirect_to=" + encodeURIComponent(location.origin + location.pathname);
    }
  });
  dlg.addEventListener("input", function (e) { if (e.target.matches("[data-pw]")) pwRules() });
  dlg.addEventListener("keydown", function (e) { if (e.key !== "Enter") return; if (e.target.matches("[data-pw],[data-email],[data-name]")) doAuth(); else if (e.target.matches("[data-code]")) verify() });

  /* 머리줄의 로그인 자리(2026-12-17, 대표님): 한 번 로그인하면 이 사이트의 모든 앱 결제에 이어진다. */
  var navBtn = null, footBtn = null;
  function nav() {
    if (!navBtn) return;
    var me = session();
    [navBtn, footBtn].forEach(function (b) {
      if (!b) return;
      b.textContent = me ? (me.email || t.logged).replace(/@.*/, "") : t.login;
      b.title = me ? (me.email || "") : t.login;
      b.classList.toggle("on", !!me);
    });
  }
  (function () {
    var host = document.querySelector(".navin"); if (!host) return;
    var st3 = document.createElement("style");
    st3.textContent = ".vlid{margin-left:auto;flex:none;font:inherit;font-size:14px;line-height:1.2;color:var(--mut,#655e52);background:rgba(255,253,249,.72);border:1px solid var(--line,#e7dfd0);border-radius:999px;padding:6px 13px;cursor:pointer;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:color .18s,background .18s,border-color .18s}.vlid:hover{color:#4a3512;background:linear-gradient(100deg,rgba(233,201,132,.38),rgba(240,214,151,.62),rgba(233,201,132,.38));border-color:#c9a45c}.vlid:focus-visible{outline:2px solid #c9a45c;outline-offset:2px}.vlid.on{color:var(--acc,#6d1f2c);border-color:#c9a45c;background:var(--soft,#f1ebdd);font-weight:650}.navin .mobmenu{margin-left:0!important}.vlfoot{margin-left:auto}.navlinks a{position:relative;padding:5px 9px;border-radius:4px;color:inherit;background-image:linear-gradient(100deg,rgba(201,164,92,0) 0%,rgba(233,201,132,.55) 8%,rgba(240,214,151,.72) 50%,rgba(233,201,132,.50) 92%,rgba(201,164,92,0) 100%);background-repeat:no-repeat;background-size:0% 58%;background-position:0 72%;transition:color .18s,background-size .28s ease}.navlinks a:hover,.navlinks a:focus-visible{color:#4a3512;background-size:100% 58%;outline:none}.mobmenu .mobpanel a{background-image:linear-gradient(100deg,rgba(201,164,92,0),rgba(240,214,151,.68) 12%,rgba(240,214,151,.55) 88%,rgba(201,164,92,0));background-repeat:no-repeat;background-size:0% 52%;background-position:10px 72%;transition:background-size .28s ease,color .18s}.mobmenu .mobpanel a:hover,.mobmenu .mobpanel a:focus-visible{background-color:transparent;background-size:calc(100% - 20px) 52%;color:#4a3512;box-shadow:none;outline:none}@media(max-width:860px){.navin{gap:10px!important;padding-left:16px!important;padding-right:16px!important}.vlid{margin-left:auto;padding:6px 12px;max-width:118px}.navin .mobmenu{margin-left:0!important;flex:none}}@media(prefers-reduced-motion:reduce){.vlid,.navlinks a,.mobmenu .mobpanel a{transition:none!important}}"
    document.head.appendChild(st3);
    navBtn = document.createElement("button"); navBtn.type = "button"; navBtn.className = "vlid";
    var before = host.querySelector(".langmenu,.langswitch,.mobmenu");
    host.insertBefore(navBtn, before || null);
    function openAcct() { S.step = 9; S.err = ""; S.note = ""; S.busy = false; render(); if (!dlg.open) dlg.showModal() }
    navBtn.addEventListener("click", openAcct);
    var foot = document.querySelector("footer .footbottom") || document.querySelector("footer");
    if (foot) {
      footBtn = document.createElement("button"); footBtn.type = "button"; footBtn.className = "vlid vlfoot";
      footBtn.addEventListener("click", openAcct);
      foot.appendChild(footBtn);
    }
    nav();
  })();

  /* 단추 잇기, 유럽이면 가격 칸에 유로 값 */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-checkout]"); if (!a) return;
    e.preventDefault(); var p = a.getAttribute("data-checkout").split(":"); open(p[0], p[1]);
  });
  if (EU) {
    document.querySelectorAll("[data-checkout]").forEach(function (a) {
      var p = a.getAttribute("data-checkout").split(":"), one = ONCE[p[0]] && ONCE[p[0]][p[1]];
      var c = one ? one.cents : (PRICE[p[0]] || {})[p[1] + "-month"];
      var v = a.closest(".plan") && a.closest(".plan").querySelector("[data-price-value]");
      if (c && v) v.textContent = one ? euro(c) : euro(c) + " / " + t.pm;
    });
  }

  /* welegato.com 으로 갈 때 로그인을 잇는다(2026-12-23). 60초짜리 일회용 표만 # 뒤에 붙인다.
     표를 못 받으면(2.5초) 그냥 간다. 받는 쪽: draft-welegato/js/supabase.js consumeSiteTicket */
  var WL = "https://welegato.com";
  function ticket() {
    var stop = new Promise(function (res) { setTimeout(function () { res("") }, 2500) });
    return Promise.race([stop, fn("site-link", { action: "issue", target: WL }).then(function (r) { return r.ok && r.j.code || "" }).catch(function () { return "" })]);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !session()) return;
    if (a.origin !== WL || a.pathname !== "/" || a.hash) return;
    e.preventDefault();
    var w = a.target === "_blank" ? window.open("about:blank", "_blank") : null;
    if (w) try { w.opener = null } catch (er) { }
    ticket().then(function (c) { var u = a.href + (c ? "#wlt=" + c : ""); if (w && !w.closed) w.location.href = u; else if (!w) location.href = u });
  });

  /* 돌아왔을 때: 구글·카카오 로그인 뒤, 또는 결제 뒤 */
  var back = fromHash(), pend = null;
  nav();
  /* 구글·카카오로 돌아오면 메일 주소가 없다 — 한 번 물어 와 머리줄에 보인다. */
  (function () {
    var me = session(); if (!me || me.email) return;
    token().then(function (x) {
      if (!x) return nav();
      return fetch(SB + "/auth/v1/user", { headers: { apikey: KEY, Authorization: "Bearer " + x.access_token } })
        .then(function (r) { return r.json() }).then(function (u) { var c = session(); if (c && u && u.email) { c.email = u.email; save(c) } nav(); if (dlg.open) render() });
    }).catch(function () { });
  })();
  try { pend = JSON.parse(localStorage.getItem(PKEY) || "null") } catch (e) { }
  var q = location.search;
  if (pend && back && pend.acct) {
    localStorage.removeItem(PKEY); S.step = 9; render(); dlg.showModal();
  } else if (pend && /[?&]ok=1/.test(q) && pend.paid) {
    localStorage.removeItem(PKEY); S.app = pend.app; S.tier = pend.tier; S.once = !!pend.once; S.step = 0; render(); dlg.showModal();
    history.replaceState(null, "", location.pathname + "#plans");
  } else if (pend && back && !pend.paid) {
    localStorage.removeItem(PKEY); S.app = pend.app; S.tier = pend.tier; S.every = pend.every; S.once = !!pend.once; S.waiver = !!pend.waiver;
    S.step = S.waiver || pend.mine ? 2 : 1; render(); dlg.showModal(); if (S.step === 2) refresh();
  } else if (/[?&]abo=1/.test(q)) {
    history.replaceState(null, "", location.pathname + "#plans");
    var first = document.querySelector("[data-checkout]");
    if (first) { var fp = first.getAttribute("data-checkout").split(":"); open(fp[0], fp[1]); if (session()) { S.step = 2; refresh() } }
  } else if (/[?&]abbruch=1/.test(q)) {
    try { localStorage.removeItem(PKEY) } catch (e) { }
    history.replaceState(null, "", location.pathname + "#plans");
  }
})();
