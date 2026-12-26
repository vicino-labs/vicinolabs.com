import { SUPABASE_URL, SUPABASE_KEY } from "./config.js?v=swiss216";

const SESSION_KEY = "wl_draft_session_v1";
let currentSession = null;
let refreshPromise = null;

// 예전 웹앱(Flutter)에서 로그인해 둔 사람은 다시 로그인하지 않게 그 로그인을 한 번 넘겨받는다.
const OLD_KEY = "sb-zowwxefjkvklmzzzznvr-auth-token";
function adoptOldSession() {
  const raw = localStorage.getItem(OLD_KEY);
  if (!raw) return;
  localStorage.removeItem(OLD_KEY); // 남겨 두면 로그아웃해도 다시 들어온다
  const old = JSON.parse(raw);
  if (old?.access_token && old.refresh_token && old.user?.id) saveSession(old);
}

export function loadStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) currentSession = JSON.parse(raw);
    else adoptOldSession();
  } catch { currentSession = null; }
  return currentSession;
}

export function saveSession(session) {
  currentSession = session;
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {}
}

// 로그인하고 돌아올 주소. 2026-12-22 대표님이 Supabase 허용 목록에 https://welegato.com/** 를 넣으셨다.
const BACK_URL = location.hostname === "welegato.com" ? "https://welegato.com/" : location.origin + location.pathname;

export function getSession() {
  return currentSession;
}

// Parse OAuth callback (#access_token=...&refresh_token=...) if returned from Google / Kakao
export async function consumeOAuthCallback() {
  if (!location.hash || !location.hash.includes("access_token=")) return false;
  const params = new URLSearchParams(location.hash.slice(1));
  const access_token = params.get("access_token");
  if (!access_token) return false;
  try {
    const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${access_token}` }
    });
    if (r.ok) {
      const user = await r.json();
      saveSession({ access_token, refresh_token: params.get("refresh_token"), user });
      history.replaceState(null, "", location.pathname + location.search);
      return true;
    }
  } catch {}
  return false;
}

// 회사 홈페이지(vicinolabs.com)에서 로그인한 채 넘어온 때: #wlt= 일회용 표로 새 세션을 받는다(엣지 함수 site-link).
// 우리 홈페이지에서 온 것이 아니면 쓰지 않고, 이미 로그인돼 있으면 그대로 둔다.
export async function consumeSiteTicket() {
  const code = /^#wlt=([\w-]{43})$/.exec(location.hash)?.[1];
  if (!code) return false;
  // 언어 주소로 한 번 넘어가면 referrer 가 우리 주소로 바뀐다. 첫 쪽(build_home.py HEAD_JS)이 확인한 표를 남겨 둔다.
  let ours = document.referrer.startsWith("https://vicinolabs.com/");
  try { ours ||= sessionStorage.getItem("wl_ticket_ok") === location.hash; sessionStorage.removeItem("wl_ticket_ok"); } catch {}
  history.replaceState(null, "", location.pathname + location.search);
  if (currentSession || !ours) return false;
  try {
    const r = await fetch(`${SUPABASE_URL}/functions/v1/site-link`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ action: "redeem", code }),
      signal: AbortSignal.timeout(6000)
    });
    const d = r.ok ? await r.json() : null;
    if (!d?.access_token || !d.user?.id) return false;
    saveSession(toSession(d));
    return true;
  } catch { return false; }
}

export async function refreshSession() {
  if (!currentSession?.refresh_token) return null;
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    try {
      const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: currentSession.refresh_token })
      });
      if (!r.ok) {
        saveSession(null);
        return null;
      }
      const data = await r.json().catch(() => null);
      if (!data?.access_token) {
        saveSession(null);
        return null;
      }
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token || currentSession.refresh_token,
        user: data.user || currentSession.user
      });
      return currentSession;
    } catch {
      return null;
    } finally {
      refreshPromise = null;
    }
  })();
  return refreshPromise;
}

export function authHeaders(extra = {}) {
  const token = currentSession?.access_token || SUPABASE_KEY;
  return { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, ...extra };
}

async function fetchWithRetry(url, makeInit) {
  let r = await fetch(url, makeInit());
  if (r.status === 401 && currentSession?.refresh_token) {
    const refreshed = await refreshSession();
    if (refreshed?.access_token) {
      r = await fetch(url, makeInit());
    }
  }
  return r;
}

export async function sbGet(path) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/rest/v1/${path}`, () => ({ headers: authHeaders() }));
  if (!r.ok) throw new Error(`GET ${path} → ${r.status}`);
  return r.json();
}

export async function sbPost(path, body) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/rest/v1/${path}`, () => ({
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json", Prefer: "return=representation" }),
    body: JSON.stringify(body)
  }));
  if (!r.ok) {
    const e = new Error(`POST ${path} → ${r.status}`);
    e.detail = (await r.json().catch(() => null))?.message || "";
    throw e;
  }
  return r.json();
}

export async function sbRpc(name, params = {}) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/rest/v1/rpc/${name}`, () => ({
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(params)
  }));
  if (!r.ok) {
    const d = await r.json().catch(() => ({}));
    throw new Error(d.message || `RPC ${name} → ${r.status}`);
  }
  // 값을 돌려주지 않는 함수(void)는 204 빈 응답이다. json()으로 읽으면 성공이 오류가 된다.
  const txt = await r.text();
  return txt ? JSON.parse(txt) : null;
}

// 바뀐 행을 돌려받는 수정·삭제. 권한이 없으면 오류 없이 0행이 오므로 여기서 잡는다.
export async function sbChange(method, path, body) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/rest/v1/${path}`, () => ({
    method, headers: authHeaders({ "Content-Type": "application/json", Prefer: "return=representation" }),
    body: body ? JSON.stringify(body) : undefined
  }));
  const rows = await r.json().catch(() => null);
  if (!r.ok) throw new Error(rows?.message || `${method} → ${r.status}`);
  if (!Array.isArray(rows) || !rows.length) throw new Error("no_rows_changed");
  return rows;
}

export async function sbStorage(method, path, body) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/storage/v1/${path}`, () => ({
    method, headers: authHeaders({ "Content-Type": "application/json" }), body: JSON.stringify(body)
  }));
  const d = await r.json().catch(() => null);
  if (!r.ok) throw new Error(d?.message || `storage → ${r.status}`);
  return d;
}

export async function sbDelete(path) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/rest/v1/${path}`, () => ({ method: "DELETE", headers: authHeaders() }));
  if (!r.ok) throw new Error(`DELETE ${path} → ${r.status}`);
}

export async function sbFn(name, body = {}) {
  const r = await fetchWithRetry(`${SUPABASE_URL}/functions/v1/${name}`, () => ({
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(body)
  }));
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

// 로그인 서버 호출. 오류는 앱처럼 error_code 로 구분한다(문구는 auth.js).
async function authCall(method, path, body, token) {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    method,
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body)
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.msg || d.error_description || `auth ${r.status}`);
    e.code = d.error_code || (r.status === 429 ? "over_request_rate_limit" : "");
    throw e;
  }
  return d;
}
const captcha = (t) => ({ gotrue_meta_security: { captcha_token: t } });
const toSession = (d) => ({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user });

export async function signInPassword(email, password, captchaToken) {
  saveSession(toSession(await authCall("POST", "token?grant_type=password", { email, password, ...captcha(captchaToken) })));
  return getSession();
}

// 이름은 앱과 같은 항목(name)에 넣어야 프로필에 들어간다.
export async function signUpPassword(email, password, name, captchaToken) {
  const d = await authCall("POST", "signup", { email, password, data: { name }, ...captcha(captchaToken) });
  if (d.access_token) saveSession(toSession(d));
  return d;
}

// type: signup | recovery. 성공하면 세션을 돌려준다(저장은 부르는 쪽에서).
export async function verifyEmailCode(type, email, token) {
  return toSession(await authCall("POST", "verify", { type, email, token }));
}

export const resendSignUpCode = (email, captchaToken) => authCall("POST", "resend", { type: "signup", email, ...captcha(captchaToken) });
export const sendPasswordReset = (email, captchaToken) => authCall("POST", "recover", { email, ...captcha(captchaToken) });
export const changePassword = (token, password) => authCall("PUT", "user", { password }, token);

// 로그인한 사람의 계정 요청. 토큰이 낡았으면 한 번 새로 받아 다시 보낸다.
async function userCall(method, path, body) {
  try { return await authCall(method, path, body, getSession()?.access_token); }
  catch (e) {
    if (!["bad_jwt", "session_not_found", "no_authorization"].includes(e.code) || !(await refreshSession())) throw e;
    return authCall(method, path, body, getSession()?.access_token);
  }
}
const keepUser = (user) => { const s = getSession(); if (s && user?.id === s.user?.id) saveSession({ ...s, user }); return user; };
export const reloadUser = async () => keepUser(await userCall("GET", "user"));
export const changeUser = async (attrs) => keepUser(await userCall("PUT", `user?redirect_to=${encodeURIComponent(BACK_URL)}`, attrs));
/** 다 끝났으면 true, 다른 주소의 코드가 더 필요하면 false. */
export async function verifyEmailChange(address, token) {
  const d = await authCall("POST", "verify", { type: "email_change", email: address, token });
  if (!d.access_token) return false;
  saveSession(toSession(d));
  return true;
}
export async function linkUrl(provider) {
  const redirect = encodeURIComponent(BACK_URL);
  return (await userCall("GET", `user/identities/authorize?provider=${provider}&redirect_to=${redirect}&skip_http_redirect=true`)).url;
}
export async function unlinkIdentity(id) { await userCall("DELETE", `user/identities/${id}`); await refreshSession(); }

export function startOAuth(provider) {
  const redirect = encodeURIComponent(BACK_URL);
  location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${redirect}`;
}
