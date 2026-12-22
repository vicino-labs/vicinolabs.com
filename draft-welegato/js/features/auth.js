import { TURNSTILE_SITE_KEY, esc } from "../config.js?v=swiss134";
import { signInPassword, signUpPassword, sendPasswordReset, startOAuth } from "../supabase.js?v=swiss134";

let targetPro = null;
let captchaToken = null;
let turnstileWidgetId = null;
let mode = "login"; // login | signup | reset

function ensureTurnstile() {
  const el = document.getElementById("turnstileBox");
  if (!el) return;
  if (window.turnstile && turnstileWidgetId === null) {
    turnstileWidgetId = window.turnstile.render("#turnstileBox", {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      callback: (t) => { captchaToken = t; const e = document.getElementById("authErr"); if (e) e.textContent = ""; },
      "expired-callback": () => { captchaToken = null; },
      "error-callback": () => { captchaToken = null; }
    });
  } else if (window.turnstile && turnstileWidgetId !== null) {
    captchaToken = null;
    window.turnstile.reset(turnstileWidgetId);
  } else {
    setTimeout(ensureTurnstile, 250);
  }
}

export function renderAuthModal(lang, onSuccess) {
  const modal = document.getElementById("authModalContent");
  const isKo = lang === "ko";
  const isEn = lang === "en";
  const title = mode === "login"
    ? (isKo ? "로그인" : isEn ? "Sign in" : "Anmelden")
    : mode === "signup"
      ? (isKo ? "회원가입" : isEn ? "Create account" : "Registrieren")
      : (isKo ? "비밀번호 재설정" : isEn ? "Reset password" : "Passwort zurücksetzen");

  const targetBanner = targetPro
    ? `<div class="auth-target">
        ${targetPro.photo_path ? `<img src="${esc(targetPro.photo_path)}" alt="${esc(targetPro.display_name || "")}" />` : ""}
        <strong style="font-size:1.05rem;color:var(--ink);">${esc(isKo ? `${targetPro.display_name || "선생님"}님께 문의하기` : isEn ? `Contact ${targetPro.display_name || "teacher"}` : `Kontaktiere ${targetPro.display_name || "Lehrkraft"}`)}</strong>
        <span style="font-size:0.78rem;color:var(--muted);">${esc(isKo ? "무료 로그인 후 바로 상담 요청을 보낼 수 있어요." : isEn ? "Sign in free to send your consultation request." : "Kostenlos anmelden und direkt anfragen.")}</span>
      </div>`
    : "";

  modal.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h3 class="serif" style="margin:0;font-size:1.65rem;color:var(--wine);">${esc(title)}</h3>
      <button class="icon-btn press" type="button" id="closeAuth" aria-label="Close">×</button>
    </div>
    ${targetBanner}

    ${mode !== "reset" ? `
      <div style="display:grid;gap:8px;margin-bottom:6px;">
        <button type="button" class="btn btn-social press" id="oauthGoogle">G &nbsp;${esc(isKo ? "Google로 계속하기" : isEn ? "Continue with Google" : "Mit Google fortfahren")}</button>
        <button type="button" class="btn btn-social btn-kakao press" id="oauthKakao">💬 ${esc(isKo ? "카카오로 계속하기" : isEn ? "Continue with Kakao" : "Mit Kakao fortfahren")}</button>
      </div>
      <div class="divider">${esc(isKo ? "또는 이메일" : isEn ? "or email" : "oder E-Mail")}</div>
    ` : ""}

    <form id="authForm">
      ${mode === "signup" ? `<div class="field"><label>${esc(isKo ? "이름" : isEn ? "Name" : "Name")}</label><input id="authName" type="text" autocomplete="name" required /></div>` : ""}
      <div class="field"><label>E-Mail</label><input id="authEmail" type="email" autocomplete="email" required placeholder="name@example.com" /></div>
      ${mode !== "reset" ? `<div class="field"><label>${esc(isKo ? "비밀번호" : isEn ? "Password" : "Passwort")}</label><input id="authPw" type="password" autocomplete="${mode === "signup" ? "new-password" : "current-password"}" required minlength="6" /></div>` : ""}
      <div id="turnstileBox" style="margin:8px 0 6px;display:flex;justify-content:center;min-height:66px;"></div>
      <div class="err-msg" id="authErr"></div>
      <div class="ok-msg" id="authOk"></div>
      <button class="btn btn-wine press" type="submit" style="width:100%;padding:12px;">${esc(title)}</button>
    </form>

    <div style="margin-top:14px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:0.82rem;color:var(--muted);">
      ${mode === "login"
        ? `<button type="button" id="swSignup" style="border:0;background:none;color:var(--wine);font-weight:700;cursor:pointer;padding:0;">${esc(isKo ? "회원가입" : isEn ? "Create account" : "Konto erstellen")}</button>
           <button type="button" id="swReset" style="border:0;background:none;color:var(--ink-soft);cursor:pointer;padding:0;">${esc(isKo ? "비밀번호 찾기" : isEn ? "Forgot password?" : "Passwort vergessen?")}</button>`
        : `<button type="button" id="swLogin" style="border:0;background:none;color:var(--wine);font-weight:700;cursor:pointer;padding:0;">← ${esc(isKo ? "로그인으로 돌아가기" : isEn ? "Back to sign in" : "Zurück zum Login")}</button>`
      }
    </div>
  `;

  turnstileWidgetId = null;
  captchaToken = null;
  ensureTurnstile();

  document.getElementById("closeAuth").addEventListener("click", closeAuthModal);
  const g = document.getElementById("oauthGoogle");
  const k = document.getElementById("oauthKakao");
  if (g) g.addEventListener("click", () => startOAuth("google"));
  if (k) k.addEventListener("click", () => startOAuth("kakao"));
  const swSu = document.getElementById("swSignup");
  const swRs = document.getElementById("swReset");
  const swLi = document.getElementById("swLogin");
  if (swSu) swSu.addEventListener("click", () => { mode = "signup"; renderAuthModal(lang, onSuccess); });
  if (swRs) swRs.addEventListener("click", () => { mode = "reset"; renderAuthModal(lang, onSuccess); });
  if (swLi) swLi.addEventListener("click", () => { mode = "login"; renderAuthModal(lang, onSuccess); });

  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("authErr");
    const okEl = document.getElementById("authOk");
    errEl.textContent = ""; okEl.textContent = "";
    if (!captchaToken) {
      errEl.textContent = isKo ? "보안 확인(캡차)을 먼저 완료해 주세요." : isEn ? "Please complete the security check." : "Bitte schließe die Sicherheitsprüfung ab.";
      return;
    }
    const email = document.getElementById("authEmail").value.trim();
    try {
      if (mode === "login") {
        await signInPassword(email, document.getElementById("authPw").value, captchaToken);
        closeAuthModal();
        await onSuccess();
      } else if (mode === "signup") {
        const res = await signUpPassword(email, document.getElementById("authPw").value, document.getElementById("authName").value.trim(), captchaToken);
        if (res.access_token) { closeAuthModal(); await onSuccess(); }
        else okEl.textContent = isKo ? "가입 확인 이메일을 보냈어요! 메일함을 확인해 주세요." : isEn ? "Verification email sent! Check your inbox." : "Bestätigungs-E-Mail wurde gesendet!";
      } else {
        await sendPasswordReset(email, captchaToken);
        okEl.textContent = isKo ? "비밀번호 재설정 링크를 이메일로 보냈어요." : isEn ? "Password reset link sent to your email." : "Link zum Zurücksetzen wurde gesendet.";
      }
    } catch (err) {
      errEl.textContent = err.message;
      if (window.turnstile && turnstileWidgetId !== null) window.turnstile.reset(turnstileWidgetId);
      captchaToken = null;
    }
  });
}

export function openAuthModal(lang, onSuccess, initialMode = "login", pro = null) {
  mode = initialMode;
  targetPro = pro || null;
  renderAuthModal(lang, onSuccess);
  const m = document.getElementById("authModal");
  m.classList.add("is-open"); m.setAttribute("aria-hidden", "false");
}

export function closeAuthModal() {
  const m = document.getElementById("authModal");
  m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true");
}
