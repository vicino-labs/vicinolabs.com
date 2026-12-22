// 휴대폰 인증. 앱의 phone_gate / phone_verification_screen 과 같은 규칙:
// 선생님 등록 · 상담 요청 · 메시지 · 찾아요 글 앞에서만 묻는다(서버도 같은 자리를 막는다).
// 문자는 Firebase 가 보내고, 번호 저장은 서버(verify-phone)가 토큰을 확인한 뒤에만 한다.
import { esc } from "../config.js?v=swiss140";
import { getSession, sbGet, sbFn } from "../supabase.js?v=swiss140";
import { toast } from "./safety.js?v=swiss140";
import { PRO_TEXT, PHONE_CODES } from "./pro_text.js?v=swiss140";

const API = "https://identitytoolkit.googleapis.com/v1";
const KEY = "AIzaSyDSEi0BznCcb1eQmriTHDUUzLuacYXlAvA"; // 공개용 웹 키(앱의 웹판과 같음)
const verified = new Set();

async function isVerified() {
  const uid = getSession()?.user?.id;
  if (verified.has(uid)) return true;
  const rows = await sbGet(`profiles?id=eq.${uid}&select=phone_verified`);
  if (rows?.[0]?.phone_verified) verified.add(uid);
  return verified.has(uid);
}

async function google(path, body) {
  const r = await fetch(`${API}/${path}${path.includes("?") ? "&" : "?"}key=${KEY}`, body && {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(d.error?.message || `sms ${r.status}`); e.code = (d.error?.message || "").split(/[ :]/)[0]; throw e; }
  return d;
}

// 구글 보안 확인은 '인증번호 받기'를 누른 뒤에만 불러온다.
let scriptReady = null;
function loadRecaptcha(lang) {
  scriptReady ||= new Promise((ok, no) => {
    window.__wlRecaptchaReady = ok;
    const s = document.createElement("script");
    s.src = `https://www.google.com/recaptcha/api.js?render=explicit&onload=__wlRecaptchaReady&hl=${lang === "zh" ? "zh-CN" : lang}`;
    s.onerror = () => { scriptReady = null; s.remove(); no(new TypeError("recaptcha")); };
    document.head.appendChild(s);
  });
  return scriptReady;
}
async function humanToken(host, lang) {
  const [{ recaptchaSiteKey }] = await Promise.all([google("recaptchaParams"), loadRecaptcha(lang)]);
  return new Promise((ok, no) => {
    const slot = document.createElement("div"); // 한 번 쓴 확인은 다시 못 쓴다. 매번 새로 만든다.
    host.replaceChildren(slot);
    const id = window.grecaptcha.render(slot, { sitekey: recaptchaSiteKey, size: "invisible", callback: ok, "error-callback": () => no(new Error("captcha")) });
    window.grecaptcha.execute(id);
  });
}

function e164(iso, raw) {
  const v = raw.trim();
  const digits = v.replace(/\D/g, "");
  if (v.startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  return PHONE_CODES.find((c) => c[0] === iso)[1] + digits.replace(/^0/, "");
}
function firstCountry() {
  const region = (navigator.languages || []).map((l) => l.split("-")[1]?.toUpperCase()).find((r) => ["DE", "AT", "CH"].includes(r));
  return region || (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Seoul" ? "KR" : "DE");
}

/** 인증을 마쳤으면 true, 그만두면 false. reason: pro | consultation | message | lesson */
export async function ensurePhoneVerified(lang, reason) {
  // 상태를 못 읽으면 그대로 보낸다. 막는 일은 서버가 한다.
  try { if (await isVerified()) return true; } catch { return true; }
  return openPhoneModal(lang, reason);
}

/** 계정 설정에서 번호를 새로 등록하거나 바꾼다. */
export const changePhone = (lang, title) => openPhoneModal(lang, "change", title);

function openPhoneModal(lang, reason, title) {
  const t = PRO_TEXT[lang] || PRO_TEXT.en;
  const why = { pro: t.phoneGateForProProfile, consultation: t.phoneGateForConsultation, message: t.phoneGateForMessage, lesson: t.phoneGateForLessonRequest }[reason];
  return new Promise((resolve) => {
    const before = document.activeElement;
    const wrap = document.createElement("div");
    wrap.className = "backdrop is-open ph-wrap"; // <dialog> 로 열면 구글 확인 창이 그 뒤에 깔려 눌리지 않는다.
    wrap.innerHTML = `<div class="modal ph-modal" role="dialog" aria-modal="true" aria-labelledby="phTitle">
      <div class="auth-head"><h3 class="serif" id="phTitle">${esc(title || t.phoneVerificationGateTitle)}</h3><button type="button" class="icon-btn press" id="phClose" aria-label="${esc(t.phoneGateLater)}">×</button></div>
      ${why ? `<p class="auth-lead">${esc(why)}</p>` : ""}<p class="auth-hint">${esc(t.phoneGateWhy)}</p>
      <form id="phForm" novalidate>
        <div class="field"><label for="phNum">${esc(t.phoneLabel)}</label><div class="ph-row">
          <select id="phIso" aria-label="+">${PHONE_CODES.map(([iso, code, flag, name]) => `<option value="${iso}">${flag} ${code} ${esc(name)}</option>`).join("")}</select>
          <input id="phNum" type="tel" inputmode="tel" autocomplete="tel" /></div></div>
        <div id="phCodeBox" class="field" hidden><label for="phCode">${esc(t.verificationCodeLabel)}</label><input id="phCode" class="auth-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" /></div>
        <div class="err-msg" id="phErr" role="alert"></div>
        <button type="submit" class="btn btn-wine press auth-wide" id="phGo">${esc(t.sendVerificationCodeButton)}</button>
      </form>
      <div class="auth-foot" id="phMore" hidden><button type="button" class="auth-link" id="phChange">${esc(t.phoneChangeNumberButton)}</button><button type="button" class="auth-link" id="phResend">${esc(t.resendCodeButton)}</button></div>
      <p class="auth-hint ph-note">${esc(t.recaptchaNotice)} <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy</a> · <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms</a></p>
      <div id="phCaptcha"></div></div>`;
    document.body.appendChild(wrap);
    const $ = (id) => wrap.querySelector(`#${id}`);
    let sessionInfo = null, timer = null;
    $("phIso").value = firstCountry();
    $("phNum").focus();
    const close = (ok) => { clearInterval(timer); document.removeEventListener("keydown", onKey, true); wrap.remove(); before?.focus?.(); resolve(ok); };
    const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(false); } };
    document.addEventListener("keydown", onKey, true);
    $("phClose").addEventListener("click", () => close(false));

    const message = (e) => {
      if (e instanceof TypeError) return t.authErrorNetwork;
      if (/^(INVALID_PHONE_NUMBER|MISSING_PHONE_NUMBER)$/.test(e.code)) return t.phoneErrorInvalidNumber;
      if (/^(TOO_MANY_ATTEMPTS_TRY_LATER|QUOTA_EXCEEDED)$/.test(e.code)) return t.phoneErrorTooMany;
      if (/^(INVALID_CODE|MISSING_CODE|SESSION_EXPIRED|INVALID_SESSION_INFO)$/.test(e.code)) return t.verificationCodeIncorrectError;
      return t.phoneErrorSendFailed;
    };
    const busy = async (fn) => {
      const all = [$("phGo"), $("phResend"), $("phChange")];
      $("phErr").textContent = "";
      all.forEach((b) => { b.disabled = true; });
      try { await fn(); } catch (e) { console.warn("phone:", e.code || e.message); $("phErr").textContent = message(e); }
      all.forEach((b) => { b.disabled = false; });
      if (timer) $("phResend").disabled = true;
    };
    const wait = () => {
      let left = 30;
      clearInterval(timer);
      const paint = () => { $("phResend").textContent = left > 0 ? `${t.resendCodeButton} (${left})` : t.resendCodeButton; $("phResend").disabled = left > 0; };
      timer = setInterval(() => { left -= 1; paint(); if (left <= 0) { clearInterval(timer); timer = null; } }, 1000);
      paint();
    };
    const step = (code) => {
      $("phCodeBox").hidden = !code; $("phMore").hidden = !code;
      $("phNum").disabled = code; $("phIso").disabled = code;
      $("phGo").textContent = code ? t.verifyCodeButton : t.sendVerificationCodeButton;
      $("phCode").value = "";
      $(code ? "phCode" : "phNum").focus();
    };
    const send = async () => {
      const phoneNumber = e164($("phIso").value, $("phNum").value);
      if (!/^\+[1-9]\d{6,14}$/.test(phoneNumber)) { const e = new Error("format"); e.code = "INVALID_PHONE_NUMBER"; throw e; }
      const recaptchaToken = await humanToken($("phCaptcha"), lang);
      sessionInfo = (await google("accounts:sendVerificationCode", { phoneNumber, recaptchaToken })).sessionInfo;
    };
    const confirm = async () => {
      const code = $("phCode").value.replace(/\D/g, "");
      const { idToken } = await google("accounts:signInWithPhoneNumber", { sessionInfo, code });
      const r = await sbFn("verify-phone", { id_token: idToken });
      if (r.ok) { verified.add(getSession().user.id); close(true); return; }
      $("phErr").textContent = r.data?.error === "phone_in_use" ? t.phoneInUseBody : t.authErrorGeneric;
      sessionInfo = null; // 확인에 쓴 문자는 다시 쓸 수 없다.
    };
    $("phForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("phGo").disabled) return;
      busy(async () => {
        if (!$("phCodeBox").hidden && sessionInfo) return confirm();
        await send(); step(true); wait();
      });
    });
    $("phChange").addEventListener("click", () => { sessionInfo = null; $("phErr").textContent = ""; step(false); });
    $("phResend").addEventListener("click", () => busy(async () => { await send(); toast(t.resendCodeSentMessage); wait(); }));
  });
}
