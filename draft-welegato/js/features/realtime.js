import { SUPABASE_URL, SUPABASE_KEY } from "../config.js";
import { getSession, refreshSession } from "../supabase.js?v=swiss51";

let clientPromise = null;
let lastToken = null;

export async function getRealtimeClient() {
  const session = getSession();
  const token = session?.access_token;
  if (!token) return null;
  if (!clientPromise) {
    clientPromise = import("https://esm.sh/@supabase/supabase-js@2")
      .then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        realtime: { params: { eventsPerSecond: 10 } }
      }))
      .catch(() => {
        clientPromise = null;
        return null;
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

export function subscribeConversation({ convId, uid, onNewMessage, onConvUpdate, onTyping }) {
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
    if (!client || !active) return;

    msgCh = client
      .channel(`wl-msgs-${convId}-${Date.now()}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${convId}` },
        (payload) => { if (active && payload?.new) onNewMessage?.(payload.new); }
      )
      .subscribe();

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
