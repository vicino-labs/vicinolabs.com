import { SUPABASE_URL, SUPABASE_KEY } from "../config.js?v=swiss156";
import { getSession, refreshSession } from "../supabase.js?v=swiss156";

let clientPromise = null;
let lastToken = null;

// 우리 폴더의 공식 파일(버전 고정). 외부 서버에서 받지 않는다.
function loadSupabaseCreateClient() {
  if (window.supabase?.createClient) return Promise.resolve(window.supabase.createClient);
  return new Promise((done) => {
    const s = document.createElement("script");
    s.src = new URL("../../vendor/supabase-2.121.0.js", import.meta.url).href;
    s.onload = () => done(window.supabase?.createClient || null);
    s.onerror = () => { s.remove(); done(null); };
    document.head.appendChild(s);
  });
}

export async function getRealtimeClient() {
  const session = getSession();
  const token = session?.access_token;
  if (!token) return null;
  if (!clientPromise) {
    clientPromise = loadSupabaseCreateClient().then((createClient) => {
      if (!createClient) { clientPromise = null; return null; }
      return createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        global: { headers: { Authorization: `Bearer ${token}` } },
        realtime: { params: { eventsPerSecond: 10 } }
      });
    });
  }
  const client = await clientPromise;
  if (!client) return null;
  if (lastToken !== token) {
    try {
      await client.realtime.setAuth(token);
      lastToken = token;
    } catch {
      const refreshed = await refreshSession();
      if (refreshed?.access_token) {
        await client.realtime.setAuth(refreshed.access_token).catch(() => {});
        lastToken = refreshed.access_token;
      }
    }
  }
  return client;
}

export function subscribeConversation({ convId, uid, onNewMessage, onConvUpdate, onTyping, onStatus }) {
  let active = true;
  let msgCh = null;
  let convCh = null;
  let typingCh = null;
  let hideTimer = null;
  let lastPing = 0;
  let isTyping = false;

  const showTyping = (on) => {
    if (hideTimer) clearTimeout(hideTimer);
    if (!active) return;
    onTyping?.(Boolean(on));
    if (on) {
      hideTimer = setTimeout(() => {
        if (active) onTyping?.(false);
      }, 5000);
    }
  };

  (async () => {
    const client = await getRealtimeClient();
    if (!client || !active) { onStatus?.("poll"); return; }

    msgCh = client
      .channel(`wl-msgs-${convId}-${Date.now()}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${convId}` },
        (payload) => { if (active && payload?.new) onNewMessage?.(payload.new); }
      )
      .subscribe((status) => {
        if (!active) return;
        if (status === "SUBSCRIBED") onStatus?.("live");
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") onStatus?.("poll");
      });

    convCh = client
      .channel(`wl-conv-${convId}-${Date.now()}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "conversations", filter: `id=eq.${convId}` },
        (payload) => { if (active && payload?.new) onConvUpdate?.(payload.new); }
      )
      .subscribe();

    typingCh = client
      .channel(`typing:${convId}`, { config: { private: true } })
      .on("broadcast", { event: "typing" }, (message) => {
        if (!active) return;
        const inner = message?.payload;
        const data = inner && typeof inner === "object" ? inner : message;
        if (!uid || !data || data.uid === uid) return;
        showTyping(data.on === true);
      })
      .subscribe();
  })();

  const sendTyping = (on) => {
    if (!typingCh || !uid) return;
    typingCh.send({ type: "broadcast", event: "typing", payload: { uid, on } }).catch(() => {});
  };

  return {
    pingTyping() {
      const now = Date.now();
      if (isTyping && now - lastPing < 2000) return;
      isTyping = true;
      lastPing = now;
      sendTyping(true);
    },
    stopTyping() {
      if (!isTyping) return;
      isTyping = false;
      sendTyping(false);
    },
    async close() {
      active = false;
      if (isTyping) { isTyping = false; sendTyping(false); }
      if (hideTimer) clearTimeout(hideTimer);
      const client = await clientPromise?.catch(() => null);
      if (client) {
        if (msgCh) client.removeChannel(msgCh).catch(() => {});
        if (convCh) client.removeChannel(convCh).catch(() => {});
        if (typingCh) client.removeChannel(typingCh).catch(() => {});
      }
    }
  };
}
