// 패스키(WebAuthn) — 앱의 web/passkey.js, auth_gateway.dart 와 같은 서버 주소를 쓴다.
// 패스키는 welegato.com 에 묶여 있어(RP ID, 절대 바꾸지 않음) 다른 주소에서는 브라우저가 막는다.
import { SUPABASE_URL, SUPABASE_KEY, PASSKEY_HOST } from "../config.js?v=swiss157";
import { getSession, refreshSession, saveSession } from "../supabase.js?v=swiss157";
import { toast } from "./safety.js?v=swiss157";

// 문구: 앱 ARB(passkey…)와 같음. Failed 만 웹에서 더했다.
const T = {
 "ko": {
  "LoginButton": "패스키로 로그인",
  "SectionTitle": "패스키",
  "SectionBody": "지문·얼굴 인식·화면 잠금으로 비밀번호 없이 로그인합니다. 이 기기에서 한 번 만들어 두면, 다음부터 로그인 화면에서 \"패스키로 로그인\"만 누르면 됩니다.",
  "CreateButton": "이 기기에 패스키 만들기",
  "Created": "패스키를 만들었습니다. 다음부터 패스키로 로그인할 수 있습니다.",
  "DefaultName": "패스키",
  "CreatedOn": "{date}에 만듦",
  "LastUsed": "마지막 사용 {date}",
  "DeleteTitle": "이 패스키를 삭제할까요?",
  "DeleteBody": "삭제하면 이 패스키로는 더 이상 로그인할 수 없습니다. 기기(비밀번호 관리자)에 남은 패스키도 함께 지워 주세요.",
  "DeleteAction": "삭제",
  "Deleted": "패스키를 삭제했습니다.",
  "ErrorNotFound": "이 패스키로 등록된 계정을 찾을 수 없습니다. 먼저 다른 방법으로 로그인한 뒤 계정 설정에서 패스키를 만들어 주세요.",
  "ErrorExists": "이 기기에는 이미 이 계정의 패스키가 있습니다.",
  "ErrorTooMany": "패스키는 계정당 10개까지 만들 수 있습니다. 안 쓰는 패스키를 지워 주세요.",
  "ErrorExpired": "시간이 지났습니다. 다시 시도해 주세요.",
  "Failed": "패스키를 쓰지 못했습니다. 다시 시도해 주세요."
 },
 "de": {
  "LoginButton": "Mit Passkey anmelden",
  "SectionTitle": "Passkeys",
  "SectionBody": "Melden Sie sich ohne Passwort an – mit Fingerabdruck, Gesichtserkennung oder Bildschirmsperre. Einmal auf diesem Gerät erstellt, genügt danach ein Tipp auf „Mit Passkey anmelden“.",
  "CreateButton": "Passkey auf diesem Gerät erstellen",
  "Created": "Passkey erstellt. Ab jetzt können Sie sich damit anmelden.",
  "DefaultName": "Passkey",
  "CreatedOn": "Erstellt am {date}",
  "LastUsed": "Zuletzt verwendet am {date}",
  "DeleteTitle": "Diesen Passkey löschen?",
  "DeleteBody": "Danach können Sie sich mit diesem Passkey nicht mehr anmelden. Bitte löschen Sie ihn auch auf dem Gerät (im Passwortmanager).",
  "DeleteAction": "Löschen",
  "Deleted": "Passkey gelöscht.",
  "ErrorNotFound": "Zu diesem Passkey wurde kein Konto gefunden. Bitte melden Sie sich zuerst anders an und erstellen Sie den Passkey in den Kontoeinstellungen.",
  "ErrorExists": "Auf diesem Gerät gibt es bereits einen Passkey für dieses Konto.",
  "ErrorTooMany": "Pro Konto sind höchstens 10 Passkeys möglich. Bitte löschen Sie nicht mehr genutzte Passkeys.",
  "ErrorExpired": "Die Zeit ist abgelaufen. Bitte versuchen Sie es erneut.",
  "Failed": "Der Passkey hat nicht funktioniert. Bitte versuchen Sie es erneut."
 },
 "en": {
  "LoginButton": "Sign in with a passkey",
  "SectionTitle": "Passkeys",
  "SectionBody": "Sign in without a password using your fingerprint, face or screen lock. Create one on this device once, then just tap \"Sign in with a passkey\" next time.",
  "CreateButton": "Create a passkey on this device",
  "Created": "Passkey created. You can now sign in with it.",
  "DefaultName": "Passkey",
  "CreatedOn": "Created {date}",
  "LastUsed": "Last used {date}",
  "DeleteTitle": "Delete this passkey?",
  "DeleteBody": "You will no longer be able to sign in with this passkey. Please also remove it from your device (password manager).",
  "DeleteAction": "Delete",
  "Deleted": "Passkey deleted.",
  "ErrorNotFound": "No account was found for this passkey. Please sign in another way first and create a passkey in account settings.",
  "ErrorExists": "This device already has a passkey for this account.",
  "ErrorTooMany": "You can have up to 10 passkeys per account. Please delete ones you no longer use.",
  "ErrorExpired": "The request timed out. Please try again.",
  "Failed": "The passkey did not work. Please try again."
 },
 "it": {
  "LoginButton": "Accedi con una passkey",
  "SectionTitle": "Passkey",
  "SectionBody": "Accedi senza password con impronta digitale, riconoscimento del volto o blocco schermo. Creala una volta su questo dispositivo, poi basta toccare \"Accedi con una passkey\".",
  "CreateButton": "Crea una passkey su questo dispositivo",
  "Created": "Passkey creata. Ora puoi accedere con essa.",
  "DefaultName": "Passkey",
  "CreatedOn": "Creata il {date}",
  "LastUsed": "Ultimo utilizzo {date}",
  "DeleteTitle": "Eliminare questa passkey?",
  "DeleteBody": "Non potrai più accedere con questa passkey. Eliminala anche dal dispositivo (gestore password).",
  "DeleteAction": "Elimina",
  "Deleted": "Passkey eliminata.",
  "ErrorNotFound": "Nessun account trovato per questa passkey. Accedi prima in un altro modo e crea una passkey nelle impostazioni dell'account.",
  "ErrorExists": "Questo dispositivo ha già una passkey per questo account.",
  "ErrorTooMany": "Puoi avere al massimo 10 passkey per account. Elimina quelle che non usi più.",
  "ErrorExpired": "Tempo scaduto. Riprova.",
  "Failed": "La passkey non ha funzionato. Riprova."
 },
 "fr": {
  "LoginButton": "Se connecter avec une clé d'accès",
  "SectionTitle": "Clés d'accès",
  "SectionBody": "Connectez-vous sans mot de passe grâce à votre empreinte, votre visage ou le verrouillage de l'écran. Créez-la une fois sur cet appareil, puis touchez simplement « Se connecter avec une clé d'accès ».",
  "CreateButton": "Créer une clé d'accès sur cet appareil",
  "Created": "Clé d'accès créée. Vous pouvez maintenant vous connecter avec.",
  "DefaultName": "Clé d'accès",
  "CreatedOn": "Créée le {date}",
  "LastUsed": "Dernière utilisation le {date}",
  "DeleteTitle": "Supprimer cette clé d'accès ?",
  "DeleteBody": "Vous ne pourrez plus vous connecter avec cette clé d'accès. Supprimez-la aussi de l'appareil (gestionnaire de mots de passe).",
  "DeleteAction": "Supprimer",
  "Deleted": "Clé d'accès supprimée.",
  "ErrorNotFound": "Aucun compte trouvé pour cette clé d'accès. Connectez-vous d'abord autrement, puis créez une clé d'accès dans les paramètres du compte.",
  "ErrorExists": "Cet appareil a déjà une clé d'accès pour ce compte.",
  "ErrorTooMany": "Vous pouvez avoir jusqu'à 10 clés d'accès par compte. Supprimez celles que vous n'utilisez plus.",
  "ErrorExpired": "Le délai est dépassé. Veuillez réessayer.",
  "Failed": "La clé d'accès n'a pas fonctionné. Réessayez."
 },
 "es": {
  "LoginButton": "Iniciar sesión con llave de acceso",
  "SectionTitle": "Llaves de acceso",
  "SectionBody": "Inicia sesión sin contraseña con tu huella, tu cara o el bloqueo de pantalla. Créala una vez en este dispositivo y la próxima vez solo pulsa «Iniciar sesión con llave de acceso».",
  "CreateButton": "Crear una llave de acceso en este dispositivo",
  "Created": "Llave de acceso creada. Ya puedes iniciar sesión con ella.",
  "DefaultName": "Llave de acceso",
  "CreatedOn": "Creada el {date}",
  "LastUsed": "Último uso: {date}",
  "DeleteTitle": "¿Eliminar esta llave de acceso?",
  "DeleteBody": "Ya no podrás iniciar sesión con esta llave. Elimínala también de tu dispositivo (gestor de contraseñas).",
  "DeleteAction": "Eliminar",
  "Deleted": "Llave de acceso eliminada.",
  "ErrorNotFound": "No se encontró ninguna cuenta para esta llave. Inicia sesión de otra forma y crea una llave en los ajustes de la cuenta.",
  "ErrorExists": "Este dispositivo ya tiene una llave de acceso para esta cuenta.",
  "ErrorTooMany": "Puedes tener hasta 10 llaves por cuenta. Elimina las que ya no uses.",
  "ErrorExpired": "Se agotó el tiempo. Inténtalo de nuevo.",
  "Failed": "La clave de acceso no ha funcionado. Inténtalo de nuevo."
 },
 "zh": {
  "LoginButton": "使用通行密钥登录",
  "SectionTitle": "通行密钥",
  "SectionBody": "用指纹、面容或屏幕锁无需密码即可登录。在这台设备上创建一次，以后在登录页点“使用通行密钥登录”即可。",
  "CreateButton": "在这台设备上创建通行密钥",
  "Created": "已创建通行密钥，以后可以用它登录。",
  "DefaultName": "通行密钥",
  "CreatedOn": "创建于 {date}",
  "LastUsed": "上次使用 {date}",
  "DeleteTitle": "删除这个通行密钥？",
  "DeleteBody": "删除后将无法再用这个通行密钥登录。请同时在设备（密码管理器）中删除它。",
  "DeleteAction": "删除",
  "Deleted": "已删除通行密钥。",
  "ErrorNotFound": "找不到与这个通行密钥对应的账号。请先用其他方式登录，再在账号设置中创建通行密钥。",
  "ErrorExists": "这台设备上已有这个账号的通行密钥。",
  "ErrorTooMany": "每个账号最多可创建 10 个通行密钥。请删除不再使用的。",
  "ErrorExpired": "已超时，请重试。",
  "Failed": "通行密钥未能使用，请重试。"
 },
 "ru": {
  "LoginButton": "Войти с ключом доступа",
  "SectionTitle": "Ключи доступа",
  "SectionBody": "Входите без пароля — по отпечатку, лицу или блокировке экрана. Создайте ключ на этом устройстве один раз, а затем просто нажимайте «Войти с ключом доступа».",
  "CreateButton": "Создать ключ доступа на этом устройстве",
  "Created": "Ключ доступа создан. Теперь с ним можно входить.",
  "DefaultName": "Ключ доступа",
  "CreatedOn": "Создан {date}",
  "LastUsed": "Последний вход {date}",
  "DeleteTitle": "Удалить этот ключ доступа?",
  "DeleteBody": "Вы больше не сможете входить с этим ключом. Удалите его также с устройства (из менеджера паролей).",
  "DeleteAction": "Удалить",
  "Deleted": "Ключ доступа удалён.",
  "ErrorNotFound": "Для этого ключа не найден аккаунт. Сначала войдите другим способом и создайте ключ в настройках аккаунта.",
  "ErrorExists": "На этом устройстве уже есть ключ для этого аккаунта.",
  "ErrorTooMany": "На аккаунт можно не больше 10 ключей. Удалите те, которыми не пользуетесь.",
  "ErrorExpired": "Время ожидания истекло. Попробуйте ещё раз.",
  "Failed": "Не удалось использовать ключ доступа. Попробуйте ещё раз."
 }
};
export const passkeyText = (lang) => T[lang] || T.en;

export const passkeyReady = () => PASSKEY_HOST.test(location.hostname) && Boolean(window.PublicKeyCredential && navigator.credentials);

const toBytes = (s) => {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "="));
  return Uint8Array.from(b, (c) => c.charCodeAt(0)).buffer;
};
const toB64 = (buf) => buf ? btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : undefined;
const withIds = (list) => (list || []).map((c) => ({ ...c, id: toBytes(c.id) }));

function credentialJson(cred) {
  if (typeof cred.toJSON === "function") return cred.toJSON();
  const r = cred.response;
  const response = { clientDataJSON: toB64(r.clientDataJSON) };
  if (r.attestationObject) {
    response.attestationObject = toB64(r.attestationObject);
    if (r.getTransports) response.transports = r.getTransports();
  } else {
    response.authenticatorData = toB64(r.authenticatorData);
    response.signature = toB64(r.signature);
    if (r.userHandle) response.userHandle = toB64(r.userHandle);
  }
  return { id: cred.id, rawId: toB64(cred.rawId), type: cred.type, response, clientExtensionResults: cred.getClientExtensionResults(), authenticatorAttachment: cred.authenticatorAttachment || undefined };
}

async function call(method, path, body, signedIn) {
  const send = () => fetch(`${SUPABASE_URL}/auth/v1/passkeys${path}`, {
    method,
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", ...(signedIn ? { Authorization: `Bearer ${getSession()?.access_token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  let r = await send();
  if (r.status === 401 && signedIn && await refreshSession()) r = await send();
  const d = await r.json().catch(() => null);
  if (!r.ok) { const e = new Error(d?.msg || `passkeys ${r.status}`); e.code = d?.error_code || ""; throw e; }
  return d;
}

// 사용자가 창을 닫은 것은 오류가 아니다 → null.
export function passkeyError(e, lang) {
  const t = passkeyText(lang);
  if (e.name === "NotAllowedError" || e.name === "AbortError") return null;
  if (e.name === "InvalidStateError") return t.ErrorExists;
  return ({
    webauthn_credential_not_found: t.ErrorNotFound,
    webauthn_credential_exists: t.ErrorExists,
    too_many_passkeys: t.ErrorTooMany,
    webauthn_challenge_expired: t.ErrorExpired,
    webauthn_challenge_not_found: t.ErrorExpired
  })[e.code] || t.Failed;
}

export async function signInWithPasskey(captchaToken) {
  const s = await call("POST", "/authentication/options", { gotrue_meta_security: { captcha_token: captchaToken } });
  const o = s.options.publicKey || s.options;
  const cred = await navigator.credentials.get({ publicKey: { ...o, challenge: toBytes(o.challenge), allowCredentials: withIds(o.allowCredentials) } });
  const d = await call("POST", "/authentication/verify", { challenge_id: s.challenge_id, credential: credentialJson(cred) });
  saveSession({ access_token: d.access_token, refresh_token: d.refresh_token, user: d.user });
}

async function createPasskey() {
  const s = await call("POST", "/registration/options", {}, true);
  const o = s.options.publicKey || s.options;
  const name = o.user.name || getSession()?.user?.email || "welegato";
  const cred = await navigator.credentials.create({ publicKey: {
    ...o, challenge: toBytes(o.challenge), excludeCredentials: withIds(o.excludeCredentials),
    user: { ...o.user, id: toBytes(o.user.id), name, displayName: o.user.displayName || name }
  } });
  await call("POST", "/registration/verify", { challenge_id: s.challenge_id, credential: credentialJson(cred) }, true);
}

// 계정 화면의 패스키 칸. 쓸 수 없는 주소·브라우저면 비워 둔다.
export async function renderPasskeySection(box, lang, esc) {
  if (!box || !passkeyReady()) return;
  const t = passkeyText(lang);
  const day = (s) => new Date(s).toLocaleDateString(lang);
  let list = null;
  try { list = await call("GET", "", null, true); } catch (_) { /* 목록을 못 읽어도 만들기는 할 수 있다 */ }
  box.innerHTML = `<div class="pk-box">
    <strong>${esc(t.SectionTitle)}</strong><p>${esc(t.SectionBody)}</p>
    ${(list || []).map((p) => `<div class="pk-row"><span><b>${esc(p.friendly_name || t.DefaultName)}</b><small>${esc([p.created_at && t.CreatedOn.replace("{date}", day(p.created_at)), p.last_used_at && t.LastUsed.replace("{date}", day(p.last_used_at))].filter(Boolean).join(" · "))}</small></span><button type="button" class="btn btn-outline press" data-pk="${esc(p.id)}">${esc(t.DeleteAction)}</button></div>`).join("")}
    <button type="button" class="btn btn-wine press" data-pk-new>${esc(t.CreateButton)}</button>
  </div>`;
  const run = (btn, job, done) => btn.addEventListener("click", async () => {
    btn.disabled = true;
    try { if (await job() !== false) { toast(done); renderPasskeySection(box, lang, esc); } }
    catch (e) { const m = passkeyError(e, lang); if (m) toast(m); }
    btn.disabled = false;
  });
  run(box.querySelector("[data-pk-new]"), createPasskey, t.Created);
  box.querySelectorAll("[data-pk]").forEach((b) => run(b, async () => {
    if (!confirm(`${t.DeleteTitle}\n\n${t.DeleteBody}`)) return false;
    await call("DELETE", `/${encodeURIComponent(b.dataset.pk)}`, null, true);
  }, t.Deleted));
}
