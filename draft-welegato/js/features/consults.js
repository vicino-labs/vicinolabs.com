import { ensurePhoneVerified } from "./phone.js?v=swiss211";
import { esc } from "../config.js?v=swiss211";
import { getSession, sbGet, sbPost, sbRpc, sbFn } from "../supabase.js?v=swiss211";

export async function openChatThread({ convId, title = "Chat", lang, loadingText, chatPh, chatSend, chatEmpty, openDetail }) {
  const session = getSession();
  if (!session) return;
  document.getElementById("dHeadTitle").textContent = title;
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">${esc(loadingText)}</div>`;
  document.getElementById("detailFoot").innerHTML = `
    <form id="sendMsgForm" style="display:flex;gap:8px;width:100%;">
      <input id="msgInput" type="text" placeholder="${esc(chatPh)}" required style="flex:1;min-width:0;border:1px solid var(--line);border-radius:999px;padding:10px 14px;font-family:inherit;outline:none;" />
      <button class="btn btn-wine press" type="submit">${esc(chatSend)}</button>
    </form>`;
  openDetail();

  async function refresh() {
    const msgs = await sbGet(`messages?conversation_id=eq.${convId}&order=created_at.asc&limit=100`);
    const me = session.user.id;
    let translations = {};
    const otherIds = msgs.filter((m) => m.sender_id !== me && m.id).map((m) => m.id).slice(-50);
    if (otherIds.length) {
      const tr = await sbFn("translate-message", { ids: otherIds, lang, kind: "message" }).catch(() => null);
      if (tr?.ok && tr.data?.translations) translations = tr.data.translations;
    }
    document.getElementById("detailBody").innerHTML = msgs.length
      ? `<div class="msg-log">${msgs.map((m) => {
          const orig = m.content || m.body || "";
          const t = translations[m.id];
          const isMe = m.sender_id === me;
          return `<div class="${isMe ? "msg-me" : "msg-other"}">
            ${esc(t || orig)}
            ${t && t !== orig ? `<div style="font-size:0.72rem;opacity:0.68;margin-top:3px;">${esc(orig)}</div>` : ""}
          </div>`;
        }).join("")}</div>`
      : `<div class="empty">${esc(chatEmpty)}</div>`;
    const b = document.getElementById("detailBody");
    b.scrollTop = b.scrollHeight;
  }

  sbRpc("mark_conversation_read", { conversation_id: convId }).catch(() => {});
  try { await refresh(); } catch (e) { document.getElementById("detailBody").textContent = e.message; }
  document.getElementById("sendMsgForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const txt = document.getElementById("msgInput").value.trim();
    if (!txt || !await ensurePhoneVerified(lang, "message")) return;
    await sbPost("messages", { conversation_id: convId, sender_id: session.user.id, content: txt });
    document.getElementById("msgInput").value = "";
    await refresh();
  });
}
