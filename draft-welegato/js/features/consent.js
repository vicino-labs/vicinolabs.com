// 쿠키·광고 측정 동의. 앱의 웹판(legato/web/consent.js)과 같은 문장과 규칙이다.
// 거부가 동의만큼 쉬워야 하고, 동의하기 전에는 구글 태그를 싣지 않는다. 맞춤 광고는 동의해도 켜지 않는다.
import { esc } from "../config.js?v=swiss180";

const ADS = "AW-18490539023";
const SIGNUP = "AW-18490539023/MnU4CPSTxrodEI_4_PBE";
const KEY = "welegato_consent"; // granted | denied
const LIVE = /(^|\.)welegato\.com$/.test(location.hostname); // 시험 주소에서는 광고 태그를 싣지 않는다
const TEXT = {
  ko: {"body": "위레가토는 로그인에 꼭 필요한 것만 저장합니다. 광고가 실제로 도움이 됐는지 알아보는 데에도 쓰려면 동의가 필요합니다. 동의하지 않으셔도 모든 기능을 그대로 쓰실 수 있습니다.", "yes": "동의합니다", "no": "필요한 것만", "more": "개인정보처리방침", "settings": "쿠키 설정"},
  de: {"body": "welegato speichert nur, was für die Anmeldung nötig ist. Um außerdem zu messen, ob unsere Anzeigen wirklich helfen, brauchen wir Ihre Einwilligung. Ohne Einwilligung funktioniert alles genauso.", "yes": "Einverstanden", "no": "Nur das Nötige", "more": "Datenschutzerklärung", "settings": "Cookie-Einstellungen"},
  en: {"body": "welegato only stores what signing in needs. To also measure whether our ads actually help, we need your consent. Everything works the same if you say no.", "yes": "I agree", "no": "Only what is needed", "more": "Privacy policy", "settings": "Cookie settings"},
  it: {"body": "welegato salva solo quello che serve per accedere. Per misurare anche se i nostri annunci aiutano davvero ci serve il tuo consenso. Senza consenso funziona tutto allo stesso modo.", "yes": "Accetto", "no": "Solo il necessario", "more": "Informativa privacy", "settings": "Impostazioni cookie"},
  fr: {"body": "welegato n’enregistre que ce qui est nécessaire à la connexion. Pour mesurer aussi si nos annonces aident vraiment, nous avons besoin de votre consentement. Tout fonctionne pareil si vous refusez.", "yes": "J’accepte", "no": "Le strict nécessaire", "more": "Politique de confidentialité", "settings": "Paramètres des cookies"},
  es: {"body": "welegato solo guarda lo que hace falta para iniciar sesión. Para medir también si nuestros anuncios ayudan de verdad necesitamos tu consentimiento. Si dices que no, todo funciona igual.", "yes": "Acepto", "no": "Solo lo necesario", "more": "Política de privacidad", "settings": "Configuración de cookies"},
  zh: {"body": "welegato 只保存登录所需的内容。若还要衡量广告是否真的有用，需要您的同意。不同意也不影响任何功能。", "yes": "同意", "no": "仅保留必需", "more": "隐私政策", "settings": "Cookie 设置"},
  ru: {"body": "welegato хранит только то, что нужно для входа. Чтобы ещё и понять, помогает ли наша реклама, нужно ваше согласие. Если откажетесь, всё работает так же.", "yes": "Согласен", "no": "Только необходимое", "more": "Политика конфиденциальности", "settings": "Настройки файлов cookie"}
};

const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const consentAnswered = () => ["granted", "denied"].includes(read());
export const consentText = (lang) => TEXT[lang] || TEXT.en;

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
const state = (on) => ({ ad_storage: on, ad_user_data: on, ad_personalization: "denied", analytics_storage: on });
gtag("consent", "default", state("denied"));

let tagLoaded = false;
function apply(v) {
  gtag("consent", "update", state(v === "granted" ? "granted" : "denied"));
  if (v !== "granted" || tagLoaded || !LIVE) return;
  tagLoaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ADS}`;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", ADS);
}

let bar = null;
let getLang = () => "en";
function paint() {
  const t = consentText(getLang());
  bar.setAttribute("aria-label", t.settings);
  bar.innerHTML = `<p>${esc(t.body)} <a href="https://welegato.com/legal/" target="_blank" rel="noopener">${esc(t.more)}</a></p>
    <div class="wl-bar-foot"><button type="button" class="btn btn-outline press" data-c="denied">${esc(t.no)}</button>
    <button type="button" class="btn btn-outline press" data-c="granted">${esc(t.yes)}</button></div>`;
  bar.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => {
    try { localStorage.setItem(KEY, b.dataset.c); } catch {}
    apply(b.dataset.c);
    bar.remove();
    bar = null;
    window.dispatchEvent(new Event("wl:consent"));
  }));
}

export function openConsent() {
  if (!bar) {
    bar = document.createElement("div");
    bar.className = "wl-bar";
    bar.id = "wlConsent";
    bar.setAttribute("role", "region");
    document.body.appendChild(bar);
  }
  paint();
}

export function initConsent(langFn) {
  getLang = langFn;
  window.addEventListener("wl:lang", () => { if (bar) paint(); });
  document.addEventListener("click", (e) => { if (e.target.closest?.("[data-cookie-settings]")) { e.preventDefault(); openConsent(); } });
  if (consentAnswered()) apply(read());
  else openConsent();
}

/** 가입이 끝났을 때. 동의한 사람만, 이메일 같은 개인 정보 없이 「가입했다」는 사실만 보낸다. */
export function trackSignup() {
  if (read() === "granted" && LIVE) gtag("event", "conversion", { send_to: SIGNUP });
}
