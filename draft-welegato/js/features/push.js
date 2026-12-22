// 브라우저 알림(새 채팅·상담 요청). 앱의 웹판과 같은 Firebase 설정과 device_tokens 표를 쓴다.
// 첫 화면에서 묻지 않는다. 로그인한 뒤 우리 안내에서 「켜기」를 눌렀을 때만 브라우저가 묻는다.
import { SUPABASE_URL, SUPABASE_KEY, esc } from "../config.js?v=swiss186";
import { getSession, sbGet } from "../supabase.js?v=swiss186";
import { consentAnswered } from "./consent.js?v=swiss186";
import { toast } from "./safety.js?v=swiss186";

const FB = "https://www.gstatic.com/firebasejs/10.14.1/";
const CONFIG = {
  apiKey: "AIzaSyDSEi0BznCcb1eQmriTHDUUzLuacYXlAvA", authDomain: "project-f7d724ba-c672-49a1-8c4.firebaseapp.com",
  projectId: "project-f7d724ba-c672-49a1-8c4", storageBucket: "project-f7d724ba-c672-49a1-8c4.firebasestorage.app",
  messagingSenderId: "727452698262", appId: "1:727452698262:web:4efade14e8fff83e33a4b7"
};
const VAPID = "BAiYwMcVCwKExdYa0kc5H-q5hTm42GYzIW49Okb4UjHueFxiOzxShHXRPUVRFnFi7Ci4YtLomHHJsLEXEsWukHc";
const OFF = "wl_push_off", ASKED = "wl_push_asked", TOKEN = "wl_push_token", OLD = "wl_push_old";
const TEXT = {
  ko: {"ask": "채팅 알림을 받으시겠어요?", "on": "켜기", "denied": "알림 권한이 꺼져 있습니다. 휴대폰(또는 브라우저) 설정에서 welegato 알림을 허용해 주세요.", "title": "상담 요청·메시지 알림", "later": "나중에", "turnOn": "켜기", "turnOff": "끄기", "isOn": "켜짐", "isOff": "꺼짐", "doneOn": "알림을 켰습니다", "doneOff": "알림을 껐습니다"},
  de: {"ask": "Möchten Sie Chat-Benachrichtigungen aktivieren?", "on": "Aktivieren", "denied": "Benachrichtigungen sind blockiert. Erlauben Sie sie für welegato in den Einstellungen Ihres Handys (oder Browsers).", "title": "Beratungsanfragen und Nachrichten", "later": "Später", "turnOn": "Einschalten", "turnOff": "Ausschalten", "isOn": "Eingeschaltet", "isOff": "Ausgeschaltet", "doneOn": "Benachrichtigungen eingeschaltet", "doneOff": "Benachrichtigungen ausgeschaltet"},
  en: {"ask": "Would you like to enable chat notifications?", "on": "Enable", "denied": "Notifications are blocked. Allow notifications for welegato in your phone (or browser) settings.", "title": "Consultation and message alerts", "later": "Later", "turnOn": "Turn on", "turnOff": "Turn off", "isOn": "On", "isOff": "Off", "doneOn": "Notifications are on", "doneOff": "Notifications are off"},
  it: {"ask": "Vuoi attivare le notifiche della chat?", "on": "Attiva", "denied": "Le notifiche sono bloccate. Consentile per welegato nelle impostazioni del telefono (o del browser).", "title": "Richieste di consulenza e messaggi", "later": "Più tardi", "turnOn": "Attiva", "turnOff": "Disattiva", "isOn": "Attive", "isOff": "Disattivate", "doneOn": "Notifiche attivate", "doneOff": "Notifiche disattivate"},
  fr: {"ask": "Voulez-vous activer les notifications de messages ?", "on": "Activer", "denied": "Les notifications sont bloquées. Autorisez les notifications de welegato dans les réglages de votre téléphone (ou navigateur).", "title": "Demandes de consultation et messages", "later": "Plus tard", "turnOn": "Activer", "turnOff": "Désactiver", "isOn": "Activées", "isOff": "Désactivées", "doneOn": "Notifications activées", "doneOff": "Notifications désactivées"},
  es: {"ask": "¿Quieres activar las notificaciones del chat?", "on": "Activar", "denied": "Las notificaciones están bloqueadas. Permite las notificaciones de welegato en los ajustes del teléfono (o del navegador).", "title": "Solicitudes de consulta y mensajes", "later": "Más tarde", "turnOn": "Activar", "turnOff": "Desactivar", "isOn": "Activadas", "isOff": "Desactivadas", "doneOn": "Notificaciones activadas", "doneOff": "Notificaciones desactivadas"},
  zh: {"ask": "要开启聊天通知吗？", "on": "开启", "denied": "通知已被阻止。请在手机（或浏览器）设置中允许 welegato 发送通知。", "title": "咨询请求与消息提醒", "later": "以后再说", "turnOn": "开启", "turnOff": "关闭", "isOn": "已开启", "isOff": "已关闭", "doneOn": "通知已开启", "doneOff": "通知已关闭"},
  ru: {"ask": "Включить уведомления о сообщениях?", "on": "Включить", "denied": "Уведомления заблокированы. Разрешите уведомления для welegato в настройках телефона (или браузера).", "title": "Запросы на консультацию и сообщения", "later": "Позже", "turnOn": "Включить", "turnOff": "Выключить", "isOn": "Включены", "isOff": "Выключены", "doneOn": "Уведомления включены", "doneOff": "Уведомления выключены"}
};
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} }
};
// 예전 웹앱에서 알림을 꺼 둔 사람은 새 홈페이지에서도 꺼진 채로 둔다.
if (store.get("flutter.push_opt_out") === "true") { store.set(OFF, "1"); store.set("flutter.push_opt_out", null); }
export const pushText = (lang) => TEXT[lang] || TEXT.en;
// 아이폰 사파리는 홈 화면에 추가한 때만 알림이 된다. 안 되는 브라우저에는 아무것도 보이지 않는다.
export const pushSupported = () => "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;
export const pushOn = () => pushSupported() && Notification.permission === "granted" && !store.get(OFF) && Boolean(store.get(TOKEN));

const tokens = (method, query, session, body) => fetch(`${SUPABASE_URL}/rest/v1/device_tokens${query}`, {
  method,
  headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
  body: body && JSON.stringify(body)
});

let listening = false;
async function register(lang) {
  const uid = getSession()?.user?.id;
  if (!uid) return false;
  const [{ initializeApp, getApps }, m] = await Promise.all([import(`${FB}firebase-app.js`), import(`${FB}firebase-messaging.js`)]);
  const messaging = m.getMessaging(getApps()[0] || initializeApp(CONFIG));
  const sw = await navigator.serviceWorker.register("firebase-messaging-sw.js");
  const token = await m.getToken(messaging, { vapidKey: VAPID, serviceWorkerRegistration: sw });
  if (!token) return false;
  await sbGet(`profiles?id=eq.${uid}&select=id`); // 오래된 로그인이면 여기서 새로 고쳐진다
  const session = getSession();
  if (session?.user?.id !== uid) return false;
  const r = await tokens("POST", "?on_conflict=token", session, { user_id: uid, token, platform: "web", locale: lang, updated_at: new Date().toISOString() });
  if (!r.ok) throw new Error(`device_tokens ${r.status}`);
  store.set(TOKEN, token);
  // 옛 주소(app.welegato.com)에서 켜 둔 알림은 지운다. 두면 같은 알림이 두 번 온다.
  const before = store.get(OLD);
  if (before && before !== token) await tokens("DELETE", `?token=eq.${encodeURIComponent(before)}`, session).catch(() => {});
  store.set(OLD, null);
  // 예전 웹앱(Flutter)이 남긴 알림 등록을 지운다. 두면 같은 알림이 두 번 온다.
  for (const old of await navigator.serviceWorker.getRegistrations()) {
    if (old.scope.endsWith("/firebase-cloud-messaging-push-scope")) await old.unregister();
  }
  if (!listening) {
    listening = true;
    m.onMessage(messaging, (msg) => {
      const n = msg.notification || {};
      if (msg.data?.conversation_id && msg.data.conversation_id === window.__wlActiveConvId && window.__wlRoomOpen) return;
      if (n.title) toast([n.title, n.body].filter(Boolean).join(": "));
    });
  }
  return true;
}

/** 단추를 누른 순간에 부른다(사파리는 누른 순간이 아니면 거절한다). */
export async function enablePush(lang) {
  const t = pushText(lang);
  try {
    if (await Notification.requestPermission() !== "granted") { toast(t.denied); return false; }
    store.set(OFF, null);
    const ok = await register(lang);
    toast(ok ? t.doneOn : t.denied);
    return ok;
  } catch (e) { console.warn("push:", e.message); toast(t.denied); return false; }
}

/** 로그아웃하거나 끌 때 이 브라우저 주소를 지운다. 다음 사람에게 이전 계정 알림이 가지 않게. */
export async function removePushToken() {
  const token = store.get(TOKEN), session = getSession();
  store.set(TOKEN, null);
  const before = store.get(OLD);
  store.set(OLD, null);
  if (before && session) await tokens("DELETE", `?token=eq.${encodeURIComponent(before)}`, session).catch(() => {});
  if (token && session) await tokens("DELETE", `?token=eq.${encodeURIComponent(token)}`, session).catch(() => {});
}
export async function disablePush(lang) {
  store.set(OFF, "1");
  await removePushToken();
  toast(pushText(lang).doneOff);
}

function ask(getLang) {
  if (document.getElementById("wlPushBar") || document.getElementById("wlConsent")) return;
  store.set(ASKED, String(Date.now()));
  const bar = document.createElement("div");
  bar.className = "wl-bar is-small";
  bar.id = "wlPushBar";
  bar.setAttribute("role", "region");
  const paint = () => {
    const t = pushText(getLang());
    bar.setAttribute("aria-label", t.title);
    bar.innerHTML = `<p>${esc(t.ask)}</p><div class="wl-bar-foot"><button type="button" class="btn btn-outline press" data-later>${esc(t.later)}</button><button type="button" class="btn btn-wine press" data-on>${esc(t.turnOn)}</button></div>`;
    bar.querySelector("[data-later]").addEventListener("click", () => bar.remove());
    bar.querySelector("[data-on]").addEventListener("click", () => { bar.remove(); enablePush(getLang()); });
  };
  paint();
  document.body.appendChild(bar);
}

/** 로그인 상태가 될 때마다. 이미 허용했으면 조용히 등록하고, 아직이면 7일에 한 번만 묻는다. */
export function startPush(getLang) {
  if (!pushSupported() || !getSession() || store.get(OFF)) return;
  if (Notification.permission === "granted") { register(getLang()).catch((e) => console.warn("push:", e.message)); return; }
  if (Notification.permission !== "default" || Date.now() - Number(store.get(ASKED) || 0) < 7 * 864e5) return;
  if (consentAnswered()) ask(getLang);
  else window.addEventListener("wl:consent", () => ask(getLang), { once: true });
}
export const closePushBar = () => document.getElementById("wlPushBar")?.remove();
