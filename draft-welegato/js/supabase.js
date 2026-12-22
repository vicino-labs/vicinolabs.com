import { SUPABASE_URL, SUPABASE_KEY } from "./config.js?v=swiss133";

const SESSION_KEY = "wl_draft_session_v1";
let currentSession = null;
let refreshPromise = null;

export function loadStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) currentSession = JSON.parse(raw);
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
  if (!r.ok) throw new Error(`POST ${path} → ${r.status}`);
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

export async function signInPassword(email, password, captchaToken) {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, gotrue_meta_security: { captcha_token: captchaToken } })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error_description || data.msg || "Login failed");
  saveSession({ access_token: data.access_token, refresh_token: data.refresh_token, user: data.user });
  return getSession();
}

export async function signUpPassword(email, password, fullName, captchaToken) {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      email, password,
      data: { full_name: fullName || "" },
      gotrue_meta_security: { captcha_token: captchaToken }
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error_description || data.msg || "Signup failed");
  if (data.access_token) saveSession({ access_token: data.access_token, refresh_token: data.refresh_token, user: data.user });
  return data;
}

export async function sendPasswordReset(email, captchaToken) {
  const r = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, gotrue_meta_security: { captcha_token: captchaToken } })
  });
  if (!r.ok) {
    const d = await r.json().catch(() => ({}));
    throw new Error(d.error_description || d.msg || "Reset failed");
  }
}

export function startOAuth(provider) {
  const redirect = encodeURIComponent(location.origin + location.pathname);
  location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=${provider}&redirect_to=${redirect}`;
}
