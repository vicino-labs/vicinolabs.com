// 로그인 · 가입 · 메일 코드 확인 · 비밀번호 재설정 · 역할 선택. 순서와 규칙은 앱과 같다
// (signup_screen, email_code_verification_screen, reset_password_screen, role_choice_screen).
import { passkeyReady, passkeyText, passkeyError, signInWithPasskey } from "./passkey.js?v=swiss201";
import { TURNSTILE_SITE_KEY, APPLE_WEB, esc } from "../config.js?v=swiss201";
import {
  signInPassword, signUpPassword, sendPasswordReset, startOAuth, verifyEmailCode, resendSignUpCode, changePassword,
  saveSession, getSession, sbGet, sbRpc, sbFn, sbChange
} from "../supabase.js?v=swiss201";
import { trackSignup, consentText } from "./consent.js?v=swiss201";
import { toast } from "./safety.js?v=swiss201";
import { AUTH_TEXT } from "./auth_text.js?v=swiss201";

const DISPOSABLE = new Set(["10minutemail.com", "10minutemail.net", "20minutemail.com", "33mail.com", "dispostable.com", "emailondeck.com", "fakeinbox.com", "getairmail.com", "getnada.com", "guerrillamail.com", "guerrillamail.net", "guerrillamail.org", "guerrillamailblock.com", "harakirimail.com", "inboxbear.com", "maildrop.cc", "mailinator.com", "mailinator.net", "mailnesia.com", "mailsac.com", "mintemail.com", "moakt.com", "mohmal.com", "mytemp.email", "sharklasers.com", "spamgourmet.com", "temp-mail.org", "tempail.com", "tempinbox.com", "tempmail.com", "tempmail.net", "tempmailo.com", "tempr.email", "throwawaymail.com", "trashmail.com", "yopmail.com", "yopmail.fr", "yopmail.net"]);
const COMMON = ["password", "passwort", "qwerty", "qwertz", "asdf", "welegato", "iloveyou", "letmein", "admin"];
const REF_KEY = "wl_pending_referral";
// 「프로로 시작하기」로 들어온 사람은 로그인·가입(구글로 다녀와도)이 끝나면 등록 화면으로 잇는다.
const TEACH_KEY = "wl_teach_intent";
const teachIntent = { get: () => { try { return sessionStorage.getItem(TEACH_KEY) === "1"; } catch { return false; } }, set: (on) => { try { if (on) sessionStorage.setItem(TEACH_KEY, "1"); else sessionStorage.removeItem(TEACH_KEY); } catch {} } };
const openRegister = () => { teachIntent.set(false); window.dispatchEvent(new Event("wl:pro-register")); };
const APPLE_LOGO = `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.8 1.3 10.35.86 1.25 1.89 2.65 3.24 2.6 1.3-.05 1.79-.84 3.36-.84s2.01.84 3.39.81c1.4-.02 2.29-1.27 3.14-2.53.99-1.45 1.4-2.85 1.42-2.93-.03-.01-2.72-1.04-2.74-4.13zM14.47 4.9c.72-.87 1.2-2.08 1.07-3.28-1.03.04-2.28.69-3.02 1.55-.66.77-1.24 2-1.09 3.17 1.15.09 2.33-.58 3.04-1.44z"/></svg>`;

let targetPro = null;
let captchaToken = null;
let turnstileWidgetId = null;
let mode = "login"; // login | signup | reset | code | resetCode | newPassword | role
let email = "";
let resetSession = null; // 새 비밀번호를 정하기 전까지는 로그인시키지 않는다
let roleInfo = null;

const text = (lang) => AUTH_TEXT[lang] || AUTH_TEXT.en;
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} }
};
const refCode = (v) => { const c = (v || "").trim().toUpperCase(); return /^[A-HJ-NP-Z2-9]{6}$/.test(c) ? c : null; };

// 초대 링크(?ref=코드)로 들어왔으면 가입 칸에 미리 채운다.
const linkRef = refCode(new URLSearchParams(location.search).get("ref"));
if (linkRef) store.set(REF_KEY, linkRef);

export function passwordProblem(t, v) {
  if (v.length < 8 || !/[A-Za-z]/.test(v) || !/[0-9]/.test(v)) return t.passwordRuleError;
  const low = v.toLowerCase();
  const run = (s) => [...s].every((c, i) => !i || c.charCodeAt(0) - s.charCodeAt(i - 1) === 1);
  const letters = low.replace(/[^a-z]/g, "");
  const digits = low.replace(/[^0-9]/g, "");
  if (new Set(v).size <= 2 || COMMON.some((c) => low.includes(c)) || (low === letters + digits && run(letters) && run(digits))) return t.passwordTooCommon;
  return null;
}

export function authError(e, t) {
  if (e instanceof TypeError) return t.authErrorNetwork;
  return ({
    invalid_credentials: t.authErrorInvalidCredentials, email_not_confirmed: t.authErrorEmailNotConfirmed,
    user_already_exists: t.authErrorUserExists, email_exists: t.authErrorUserExists, weak_password: t.authErrorWeakPassword,
    over_request_rate_limit: t.authErrorRateLimit, over_email_send_rate_limit: t.authErrorRateLimit,
    captcha_failed: t.authErrorCaptcha, otp_expired: t.authErrorCodeInvalid, otp_disabled: t.authErrorCodeInvalid,
    same_password: t.authErrorSamePassword, email_address_invalid: t.authErrorInvalidEmail, validation_failed: t.authErrorInvalidEmail
  })[e.code] || t.authErrorGeneric;
}

let turnstileAsked = false;
function ensureTurnstile() {
  // 로그인 창을 열 때만 불러온다(첫 화면에서는 Cloudflare 에 접속하지 않는다).
  if (!turnstileAsked) {
    turnstileAsked = true;
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.onerror = () => { turnstileAsked = false; s.remove(); };
    document.head.appendChild(s);
  }
  const el = document.getElementById("turnstileBox");
  if (!el) return;
  if (!window.turnstile) { setTimeout(ensureTurnstile, 250); return; }
  if (turnstileWidgetId !== null) { captchaToken = null; window.turnstile.reset(turnstileWidgetId); return; }
  turnstileWidgetId = window.turnstile.render("#turnstileBox", {
    sitekey: TURNSTILE_SITE_KEY,
    theme: "light",
    language: document.documentElement.lang || "auto",
    callback: (tk) => {
      captchaToken = tk;
      // 보안 확인을 하라는 말만 지운다. 비밀번호 오류 등은 그대로 둔다.
      const e = document.getElementById("authErr");
      if (e && e.dataset.captcha) { e.textContent = ""; delete e.dataset.captcha; }
    },
    "expired-callback": () => { captchaToken = null; },
    "error-callback": () => { captchaToken = null; }
  });
}

const field = (id, label, attrs) => `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" ${attrs} /></div>`;
const codeField = (t) => field("authCode", t.verificationCodeLabel, `type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" required class="auth-code"`);
const newPwFields = (t, a, b) => field("authPw", a, `type="password" autocomplete="new-password" required`) + `<p class="auth-hint">${esc(t.passwordRuleHint)}</p>` + field("authPw2", b, `type="password" autocomplete="new-password" required`);
const captchaBox = `<div id="turnstileBox" class="auth-captcha"></div>`;

function view(t, lang) {
  const social = `<div class="auth-social">
      <button type="button" class="btn btn-social press" data-oauth="google">G &nbsp;${esc(t.webGoogle)}</button>
      <button type="button" class="btn btn-social btn-kakao press" data-oauth="kakao">${esc(t.webKakao)}</button>
      ${APPLE_WEB ? `<button type="button" class="btn btn-social btn-apple press" data-oauth="apple">${APPLE_LOGO} ${esc(t.webApple)}</button>` : ""}
    </div>
    <p class="auth-hint">${esc(t.socialConsentNotice)}</p>
    <div class="divider">${esc(t.orContinueWithLabel)}</div>`;
  const mail = field("authEmail", t.emailLabel, `type="email" autocomplete="email" required placeholder="name@example.com" value="${esc(email)}"`);
  const resend = `${captchaBox}<button type="button" class="auth-link" id="authResend">${esc(t.resendCodeButton)}</button>`;
  return ({
    login: () => ({
      title: t.loginTitle, submit: t.loginButton, before: social,
      fields: mail + field("authPw", t.passwordLabel, `type="password" autocomplete="current-password" required`) + captchaBox,
      after: passkeyReady() ? `<button class="btn btn-outline press auth-wide" type="button" id="passkeyBtn">${esc(passkeyText(lang).LoginButton)}</button>` : "",
      foot: `<button type="button" class="auth-link is-strong" data-go="signup">${esc(t.signupLink)}</button><button type="button" class="auth-link" data-go="reset">${esc(t.forgotPasswordLink)}</button><button type="button" class="auth-link auth-cookie" data-cookie-settings>${esc(consentText(lang).settings)}</button>`
    }),
    signup: () => ({
      title: t.signupTitle, submit: t.signupButton, before: social,
      fields: field("authName", t.nameLabel, `type="text" autocomplete="name" required maxlength="80"`) + mail
        + newPwFields(t, t.passwordLabel, t.confirmPasswordLabel)
        + field("authRef", t.signupReferralLabel, `type="text" autocomplete="off" maxlength="6" value="${esc(store.get(REF_KEY) || "")}"`)
        + `<label class="auth-check"><input type="checkbox" id="authTerms" /><span>${esc(t.termsAgreementLabel).replace(/[(（][^()（）]*[)）]$/, (m) => `<span style="white-space:nowrap;">${m}</span>`)}</span></label>
          <div class="auth-legal"><a href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">${esc(t.termsOfServiceTitle)}</a><a href="https://welegato.com/legal/" target="_blank" rel="noopener">${esc(t.privacyPolicyTitle)}</a></div>` + captchaBox,
      foot: `<span>${esc(t.haveAccountPrompt)}</span><button type="button" class="auth-link is-strong" data-go="login">${esc(t.loginLink)}</button>`
    }),
    reset: () => ({
      title: t.forgotPasswordScreenTitle, lead: t.forgotPasswordBody, submit: t.webGetCode, fields: mail + captchaBox,
      foot: `<button type="button" class="auth-link is-strong" data-go="login">← ${esc(t.loginLink)}</button>`
    }),
    code: () => ({
      title: t.emailVerificationScreenTitle, lead: t.emailVerificationBody.replace("{email}", email), hint: t.emailVerificationSpamHint,
      submit: t.verifyCodeButton, fields: codeField(t), after: resend,
      foot: `<button type="button" class="auth-link" data-go="signup">${esc(t.emailVerificationChangeAddress)}</button>`
    }),
    resetCode: () => ({
      title: t.forgotPasswordScreenTitle, lead: t.resetPasswordCodeBody.replace("{email}", email), hint: t.emailVerificationSpamHint,
      submit: t.verifyCodeButton, fields: codeField(t), after: resend,
      foot: `<button type="button" class="auth-link is-strong" data-go="login">← ${esc(t.loginLink)}</button>`
    }),
    newPassword: () => ({
      title: t.forgotPasswordScreenTitle, submit: t.changePasswordButton,
      fields: newPwFields(t, t.newPasswordLabel, t.confirmNewPasswordLabel), foot: ""
    })
  })[mode]();
}

export function renderAuthModal(lang, onSuccess) {
  const modal = document.getElementById("authModalContent");
  const t = text(lang);
  if (turnstileWidgetId !== null) { try { window.turnstile?.remove(turnstileWidgetId); } catch {} }
  turnstileWidgetId = null;
  captchaToken = null;
  if (mode === "role") { renderRole(modal, t, lang, onSuccess); return; }
  const v = view(t, lang);
  const name = targetPro?.display_name || "";
  modal.innerHTML = `
    <div class="auth-head"><h3 class="serif">${esc(v.title)}</h3><button class="icon-btn press" type="button" id="closeAuth" aria-label="Close">×</button></div>
    ${targetPro && (mode === "login" || mode === "signup") ? `<div class="auth-target">
      ${targetPro.photo_path ? `<img src="${esc(targetPro.photo_path)}" alt="${esc(name)}" />` : ""}
      <strong>${esc(t.webContact.replace("{name}", name))}</strong><span class="auth-hint">${esc(t.webContactHint)}</span></div>` : ""}
    ${v.lead ? `<p class="auth-lead">${esc(v.lead)}</p>` : ""}${v.hint ? `<p class="auth-hint">${esc(v.hint)}</p>` : ""}
    ${v.before || ""}
    <form id="authForm" novalidate>
      ${v.fields}
      <div class="err-msg" id="authErr" role="alert"></div>
      <button class="btn btn-wine press auth-wide" type="submit" id="authSubmit">${esc(v.submit)}</button>
      ${v.after || ""}
    </form>
    <div class="auth-foot">${v.foot}</div>`;
  ensureTurnstile();

  const $ = (id) => document.getElementById(id);
  const errEl = $("authErr");
  const go = (m) => { mode = m; renderAuthModal(lang, onSuccess); };
  const fail = (msg, focusId) => { errEl.textContent = msg; delete errEl.dataset.captcha; if (focusId) $(focusId)?.focus(); return false; };
  const captchaOk = () => {
    if (captchaToken) return true;
    fail(t.captchaRequiredError); errEl.dataset.captcha = "1";
    return false;
  };
  const signedIn = async () => {
    if (await loadRole()) { go("role"); await onSuccess(); return; }
    closeAuthModal();
    await onSuccess();
  };
  // 보안 확인 값은 한 번만 쓸 수 있어 실패하면 다시 받는다.
  const run = async (btn, job) => {
    fail("");
    btn.disabled = true;
    try { await job(); }
    catch (e) { fail(authError(e, t)); ensureTurnstile(); }
    btn.disabled = false;
  };

  $("closeAuth").addEventListener("click", closeAuthModal);
  modal.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { email = $("authEmail")?.value.trim() || email; go(b.dataset.go); }));
  modal.querySelectorAll("[data-oauth]").forEach((b) => b.addEventListener("click", () => {
    const c = refCode($("authRef")?.value);
    if (c) store.set(REF_KEY, c);
    startOAuth(b.dataset.oauth);
  }));
  $("passkeyBtn")?.addEventListener("click", async (ev) => {
    const btn = ev.currentTarget;
    fail("");
    if (!captchaOk()) return;
    btn.disabled = true;
    try { await signInWithPasskey(captchaToken); await signedIn(); return; }
    catch (e) { fail(passkeyError(e, lang) || ""); ensureTurnstile(); }
    btn.disabled = false;
  });
  $("authResend")?.addEventListener("click", (ev) => {
    if (!captchaOk()) return;
    run(ev.currentTarget, async () => {
      await (mode === "code" ? resendSignUpCode(email, captchaToken) : sendPasswordReset(email, captchaToken));
      toast(t.resendCodeSentMessage);
      ensureTurnstile();
    });
  });

  const checkNewPw = () => {
    const p = passwordProblem(t, $("authPw").value);
    if (p) return fail(p, "authPw");
    if ($("authPw").value !== $("authPw2").value) return fail(t.passwordMismatch, "authPw2");
    return true;
  };
  const checkEmail = () => {
    email = $("authEmail").value.trim();
    return $("authEmail").checkValidity() || fail(t.authErrorInvalidEmail, "authEmail");
  };
  const submit = {
    login: async () => {
      if (!checkEmail()) return;
      if (!$("authPw").value) { $("authPw").focus(); return; }
      if (!captchaOk()) return;
      try { await signInPassword(email, $("authPw").value, captchaToken); }
      catch (e) {
        if (e.code !== "email_not_confirmed") throw e;
        signupPw = ""; go("code"); // 가입만 하고 코드를 안 넣은 사람
        document.getElementById("authErr").textContent = t.authErrorEmailNotConfirmed;
        return;
      }
      await signedIn();
    },
    signup: async () => {
      if (!$("authName").value.trim()) { fail(t.roleChoiceNameRequired, "authName"); return; }
      if (!checkEmail()) return;
      if (DISPOSABLE.has(email.split("@").pop().toLowerCase())) { fail(t.disposableEmailNotAllowed, "authEmail"); return; }
      if (!checkNewPw()) return;
      const ref = $("authRef").value.trim();
      if (ref && !refCode(ref)) { fail(t.signupReferralInvalid, "authRef"); return; }
      if (!$("authTerms").checked) { fail(t.termsAgreementRequiredError, "authTerms"); return; }
      if (!captchaOk()) return;
      store.set(REF_KEY, refCode(ref));
      const pw = $("authPw").value;
      const res = await signUpPassword(email, pw, $("authName").value.trim(), captchaToken);
      if (res.access_token) await signedIn(); else { signupPw = pw; go("code"); }
    },
    reset: async () => {
      if (!checkEmail() || !captchaOk()) return;
      await sendPasswordReset(email, captchaToken);
      go("resetCode");
    },
    code: async () => {
      const code = $("authCode").value.replace(/\s/g, "");
      if (!code) { $("authCode").focus(); return; }
      const s = await verifyEmailCode("signup", email, code);
      if (signupPw) { await changePassword(s.access_token, signupPw).catch(() => {}); signupPw = ""; }
      saveSession(s);
      trackSignup();
      await signedIn();
    },
    resetCode: async () => {
      const code = $("authCode").value.replace(/\s/g, "");
      if (!code) { $("authCode").focus(); return; }
      resetSession = await verifyEmailCode("recovery", email, code);
      go("newPassword");
    },
    newPassword: async () => {
      if (!checkNewPw()) return;
      await changePassword(resetSession.access_token, $("authPw").value);
      saveSession(resetSession);
      resetSession = null;
      toast(t.passwordChangedMessage);
      await signedIn();
    }
  };
  $("authForm").addEventListener("submit", (e) => { e.preventDefault(); run($("authSubmit"), submit[mode]); });
  $("authCode")?.focus();
}

// --- 가입 직후 한 번: 배우러 왔는지, 가르치러 왔는지 + 메일 동의 ---
// 인증 전에 다시 가입하면 서버는 처음 비밀번호를 그대로 둔다. 코드 확인 뒤 방금 적은 것으로 맞춘다(실패해도 로그인은 된다).
let signupPw = "";
const roleKey = () => `wl_role_done_${getSession()?.user?.id}`;

// 선생님으로 등록했거나 앱·웹에서 이미 답한 사람에게는 묻지 않는다.
async function loadRole() {
  roleInfo = null;
  const uid = getSession()?.user?.id;
  if (!uid || store.get(roleKey())) return false;
  try {
    const [p, x] = await Promise.all([
      sbGet(`profiles?id=eq.${uid}&select=display_name,email_consultation_alerts,marketing_email_consent,marketing_email_prompted_at`),
      sbGet(`expert_profiles?id=eq.${uid}&select=id`)
    ]);
    if (!p?.[0] || p[0].marketing_email_prompted_at || x?.length) return false;
    roleInfo = p[0];
    return true;
  } catch { return false; }
}

function renderRole(modal, t, lang, onSuccess) {
  // 가입할 때 적었거나 소셜 계정에 있는 이름은 다시 묻지 않고 그대로 쓴다.
  const meta = getSession()?.user?.user_metadata || {};
  const known = String(meta.name || meta.full_name || "").trim().slice(0, 80);
  const noName = !(roleInfo.display_name || "").trim();
  const needsName = noName && !known;
  const row = (id, title, body, on) => `<label class="auth-check"><input type="checkbox" id="${id}"${on ? " checked" : ""} /><span><b>${esc(title)}</b>${body ? `<small>${esc(body)}</small>` : ""}</span></label>`;
  modal.innerHTML = `
    <div class="auth-head"><h3 class="serif">${esc(t.roleChoiceTitle)}</h3></div>
    <p class="auth-lead">${esc(t.roleChoiceLead)}</p>
    ${needsName ? field("roleName", t.roleChoiceNameLabel, `type="text" autocomplete="name" maxlength="80"`) + `<p class="auth-hint">${esc(t.roleChoiceNameHelp)}</p>` : ""}
    <div class="role-consent">
      ${row("roleAll", t.consentAllTitle, "", false)}
      ${row("roleService", t.consentServiceEmailTitle, t.consentServiceEmailBody, roleInfo.email_consultation_alerts !== false)}
      ${row("roleMarketing", t.marketingEmailTitle, t.marketingEmailBody, roleInfo.marketing_email_consent === true)}
    </div>
    <div class="err-msg" id="authErr" role="alert"></div>
    <button type="button" class="role-card press" data-role="learn"><b class="serif">${esc(t.roleChoiceLearnTitle)}</b><span>${esc(t.roleChoiceLearnBody)}</span></button>
    <button type="button" class="role-card press" data-role="teach"><b class="serif">${esc(t.roleChoiceTeachTitle)}</b><span>${esc(t.roleChoiceTeachBody)}</span></button>
    <p class="auth-hint">${esc(t.roleChoiceNote)}</p>`;
  const $ = (id) => document.getElementById(id);
  const all = $("roleAll");
  const parts = [$("roleService"), $("roleMarketing")];
  const sync = () => { const n = parts.filter((p) => p.checked).length; all.checked = n === 2; all.indeterminate = n === 1; };
  all.addEventListener("change", () => { parts.forEach((p) => { p.checked = all.checked; }); });
  parts.forEach((p) => p.addEventListener("change", sync));
  sync();
  modal.querySelectorAll("[data-role]").forEach((b) => b.addEventListener("click", async () => {
    const err = $("authErr");
    const name = needsName ? $("roleName").value.trim() : known;
    if (needsName && !name) { err.textContent = t.roleChoiceNameRequired; $("roleName").focus(); return; }
    const teach = b.dataset.role === "teach";
    const cards = modal.querySelectorAll("[data-role]");
    cards.forEach((c) => { c.disabled = true; });
    try {
      const uid = getSession().user.id;
      if (noName) await sbChange("PATCH", `profiles?id=eq.${uid}`, { display_name: name });
      const [service, marketing] = parts.map((p) => p.checked);
      if (service !== (roleInfo.email_consultation_alerts !== false)) await sbRpc("set_email_consultation_alerts", { p_on: service });
      if (marketing !== (roleInfo.marketing_email_consent === true)) await sbRpc("set_marketing_email_consent", { p_on: marketing, p_source: "role_choice" });
      await sbRpc("mark_marketing_prompt_seen");
      store.set(roleKey(), "1");
    } catch (e) {
      err.textContent = authError(e, t);
      cards.forEach((c) => { c.disabled = false; });
      return;
    }
    closeAuthModal();
    teachIntent.set(false);
    if (teach) openRegister();
  }));
}

// 로그인 상태가 될 때마다(구글·카카오로 돌아온 때 포함): 환영 메일과 추천 코드는 한 번만, 앱과 같은 함수.
export async function afterSignIn(lang, onSuccess, { askRole = false } = {}) {
  const uid = getSession()?.user?.id;
  if (!uid) return;
  const key = `wl_welcome_done_${uid}`;
  if (!store.get(key)) sbFn("welcome-email", { locale: lang }).then((r) => { if (r.ok) store.set(key, "1"); }).catch(() => {});
  const ref = store.get(REF_KEY);
  if (ref) sbRpc("claim_referral", { p_code: ref }).then(() => store.set(REF_KEY, null)).catch((e) => { if (!(e instanceof TypeError)) store.set(REF_KEY, null); });
  if (askRole && await loadRole()) { mode = "role"; renderAuthModal(lang, onSuccess); showModal(); return; }
  if (teachIntent.get() && !document.getElementById("authModal").classList.contains("is-open")) openRegister();
}

function showModal() {
  const m = document.getElementById("authModal");
  m.classList.add("is-open"); m.setAttribute("aria-hidden", "false");
}

export function openAuthModal(lang, onSuccess, initialMode = "login", pro = null, teach = false) {
  teachIntent.set(teach);
  mode = initialMode;
  targetPro = pro || null;
  renderAuthModal(lang, onSuccess);
  showModal();
}

export function closeAuthModal() {
  const m = document.getElementById("authModal");
  m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true");
}
