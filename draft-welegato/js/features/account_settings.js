// 계정 설정: 이름 · 이메일 · 휴대폰 · 비밀번호 · 로그인 방법 연결.
// 앱의 회원정보수정(account_info_edit_screen)과 같은 규칙. 이메일 변경은 웹에만 있다.
import { APPLE_WEB, esc } from "../config.js?v=swiss138";
import {
  getSession, sbGet, sbChange, reloadUser, changeUser, verifyEmailChange, linkUrl, unlinkIdentity
} from "../supabase.js?v=swiss138";
import { changePhone } from "./phone.js?v=swiss138";
import { authError, passwordProblem } from "./auth.js?v=swiss138";
import { AUTH_TEXT } from "./auth_text.js?v=swiss138";
import { ACCOUNT_TEXT } from "./account_text.js?v=swiss138";
import { toast } from "./safety.js?v=swiss138";

const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");

export async function openAccountSettings({ lang, openDetail }) {
  const t = ACCOUNT_TEXT[lang] || ACCOUNT_TEXT.en;
  const at = AUTH_TEXT[lang] || AUTH_TEXT.en;
  const uid = getSession()?.user?.id;
  if (!uid) return;
  const body = document.getElementById("detailBody");
  document.getElementById("dHeadTitle").textContent = t.accountInfoEntryTitle;
  document.getElementById("detailFoot").innerHTML = "";
  body.innerHTML = `<div class="as-wait">…</div>`;
  openDetail();

  let me = {};
  let user = getSession().user;
  let open = null; // 펼쳐 놓은 칸: name | email | password
  let step = null; // 이메일 코드 단계: { to, address, also }

  const alive = () => body.querySelector(".as-list") || body.querySelector(".as-wait");
  const load = async () => {
    const [rows, u] = await Promise.all([
      sbGet(`profiles?id=eq.${uid}&select=display_name,phone_number,phone_verified,has_password`).catch(() => null),
      reloadUser().catch(() => null)
    ]);
    if (rows?.[0]) me = rows[0];
    user = u || getSession()?.user || user;
  };
  const explain = (e) => ({
    email_exists: t.emailTaken, user_already_exists: t.emailTaken, identity_already_exists: t.authErrorIdentityInUse,
    manual_linking_disabled: t.authErrorLinkingDisabled, single_identity_not_deletable: t.authErrorLastLoginMethod
  })[e.code] || authError(e, at);

  const row = (id, label, value, action, ok) => `<div class="as-row"><div class="as-text"><span class="as-label">${esc(label)}</span>
      <span class="as-value">${esc(value)}${ok ? ` <span class="as-ok">✓ ${esc(ok)}</span>` : ""}</span></div>
      ${action ? `<button type="button" class="btn btn-outline press as-btn" data-as="${id}">${esc(action)}</button>` : ""}</div>`;
  const form = (id, inner, submit) => `<form class="as-form" data-form="${id}" novalidate>${inner}<div class="err-msg" role="alert"></div>
      <div class="as-actions"><button type="button" class="btn btn-outline press" data-cancel>${esc(t.cancel)}</button><button type="submit" class="btn btn-wine press">${esc(submit)}</button></div></form>`;
  const input = (id, label, attrs) => `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" ${attrs} /></div>`;

  const emailForm = () => step
    ? form("emailCode", (step.also ? `<p class="auth-hint">${esc(t.codeAlso)}</p>` : "")
        + input("asCode", fill(t.codeFrom, { email: step.address }), `class="auth-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10"`), at.verifyCodeButton)
    : form("email", `<p class="auth-hint">${esc(t.emailLead)}</p>` + input("asEmail", t.newEmail, `type="email" autocomplete="email" placeholder="name@example.com" value="${esc(user.new_email || "")}"`), t.sendCode);

  function paint() {
    const name = me.display_name || user.user_metadata?.name || user.user_metadata?.full_name || "";
    const hasPw = me.has_password !== false;
    const ids = user.identities || [];
    const providers = ["google", "kakao", ...(APPLE_WEB || ids.some((i) => i.provider === "apple") ? ["apple"] : [])];
    const label = { google: t.accountLinkGoogle, kakao: t.accountLinkKakao, apple: t.accountLinkApple };
    body.innerHTML = `<div class="as-list">
      ${row("name", t.nameLabel, name, t.change)}
      ${open === "name" ? form("name", input("asName", t.nameLabel, `type="text" autocomplete="name" maxlength="80" value="${esc(name)}"`), t.saveButton) : ""}
      ${row("email", t.emailLabel, user.email || "", t.change)}
      ${user.new_email && open !== "email" ? `<p class="auth-hint as-note">${esc(fill(t.emailPending, { email: user.new_email }))}</p>` : ""}
      ${open === "email" ? emailForm() : ""}
      ${row("phone", t.phoneLabel, me.phone_number || t.phoneNotRegisteredMessage, me.phone_verified ? t.changePhoneButton : t.verifyPhoneButton, me.phone_verified && t.verified)}
      ${row("password", t.passwordLabel, hasPw ? t.passwordSetMessage : t.passwordNotSetMessage, hasPw ? t.changePasswordButton : t.setPasswordButton)}
      ${open === "password" ? form("password", `<p class="auth-hint">${esc(hasPw ? at.passwordRuleHint : t.setPasswordScreenBody)}</p>`
        + input("asPw", t.newPasswordLabel, `type="password" autocomplete="new-password"`) + input("asPw2", t.confirmNewPasswordLabel, `type="password" autocomplete="new-password"`), hasPw ? t.changePasswordButton : t.setPasswordButton) : ""}
      <h4 class="serif as-head">${esc(t.accountLinkSectionTitle)}</h4><p class="auth-hint">${esc(t.accountLinkSectionBody)}</p>
      ${providers.map((p) => {
        const on = ids.some((i) => i.provider === p);
        return row(`link:${p}`, label[p], on ? t.accountLinkConnected : t.accountLinkNotSet, on ? t.accountLinkDisconnect : t.accountLinkConnect);
      }).join("")}
      <div class="err-msg" id="asErr" role="alert"></div></div>`;

    body.querySelectorAll("[data-as]").forEach((b) => b.addEventListener("click", () => act(b.dataset.as, b, label)));
    const f = body.querySelector(".as-form");
    if (!f) return;
    f.querySelector("[data-cancel]").addEventListener("click", () => { open = null; step = null; paint(); });
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const go = f.querySelector("[type=submit]");
      const err = f.querySelector(".err-msg");
      if (go.disabled) return;
      go.disabled = true; err.textContent = "";
      try { const problem = await save[f.dataset.form](); if (problem && err.isConnected) err.textContent = problem; }
      catch (x) { console.warn("account:", x.code || x.message); err.textContent = explain(x); }
      go.disabled = false;
    });
    f.querySelector("input").focus();
  }

  const done = (message) => { open = null; step = null; toast(message); if (alive()) paint(); };
  const val = (id) => document.getElementById(id).value;
  const save = {
    async name() {
      const v = val("asName").trim();
      if (!v) return at.nameLabel;
      await sbChange("PATCH", `profiles?id=eq.${uid}`, { display_name: v });
      me.display_name = v;
      done(t.saved);
    },
    async email() {
      const v = val("asEmail").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return at.authErrorInvalidEmail;
      if (v === (user.email || "").toLowerCase()) return t.emailSame;
      user = await changeUser({ email: v });
      if ((user.email || "").toLowerCase() === v) { done(t.emailDone); return null; }
      step = { to: v, address: v };
      if (alive()) paint();
    },
    async emailCode() {
      const code = val("asCode").replace(/\D/g, "");
      if (code.length < 6) return at.authErrorCodeInvalid;
      // 서버가 두 주소를 모두 확인하는 설정이면 첫 코드 뒤에는 아직 바뀌지 않는다.
      const finished = await verifyEmailChange(step.address, code);
      if (finished) { await load(); done(t.emailDone); return null; }
      step = { ...step, address: user.email, also: true };
      if (alive()) paint();
    },
    async password() {
      const v = val("asPw");
      const problem = passwordProblem(at, v);
      if (problem) return problem;
      if (v !== val("asPw2")) return at.passwordMismatch;
      await changeUser({ password: v });
      // 앱과 같다: 소셜로 가입한 사람도 이제 비밀번호가 있다고 적어 둔다.
      if (me.has_password === false) await sbChange("PATCH", `profiles?id=eq.${uid}`, { has_password: true }).catch(() => {});
      me.has_password = true;
      done(t.passwordChangedMessage);
    }
  };

  async function act(id, button, label) {
    if (id === "phone") {
      if (await changePhone(lang, t.phoneVerificationScreenTitle)) { await load(); done(t.phoneDone); }
      return;
    }
    if (!id.startsWith("link:")) {
      step = null;
      open = open === id ? null : id;
      paint();
      return;
    }
    const provider = id.slice(5);
    const mine = (user.identities || []).find((i) => i.provider === provider);
    if (mine && !confirm(`${fill(t.accountUnlinkConfirmTitle, { provider: label[provider] })}\n\n${fill(t.accountUnlinkConfirmBody, { provider: label[provider] })}`)) return;
    button.disabled = true;
    try {
      if (!mine) { location.href = await linkUrl(provider); return; }
      await unlinkIdentity(mine.identity_id);
      await load();
      if (alive()) paint();
    } catch (e) {
      console.warn("account link:", e.code || e.message);
      button.disabled = false;
      const err = document.getElementById("asErr");
      if (err) err.textContent = explain(e);
    }
  }

  await load();
  if (alive()) paint();
}

/** 로그인 방법을 연결하고 돌아왔는데 실패했을 때(주소 뒤에 오류가 붙어 온다) 알려 준다. */
export function showReturnError(lang) {
  const p = new URLSearchParams(location.hash.slice(1) || location.search);
  const code = p.get("error_code");
  if (!code) return;
  history.replaceState(null, "", location.pathname);
  const t = ACCOUNT_TEXT[lang] || ACCOUNT_TEXT.en;
  toast(code === "identity_already_exists" ? t.authErrorIdentityInUse : authError({ code }, AUTH_TEXT[lang] || AUTH_TEXT.en));
}
