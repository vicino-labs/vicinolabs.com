import { ensurePhoneVerified } from "./phone.js?v=swiss234";
import { esc } from "../config.js?v=swiss234";
import { getSession, sbGet, sbPost, sbRpc, sbFn } from "../supabase.js?v=swiss234";

// 채팅 입력칸: 글이 길어지면 위로 늘어난다. 컴퓨터에서는 Enter로 보내고 Shift+Enter로 줄을 바꾼다.
// 휴대폰 자판의 Enter는 줄바꿈이다. 한글을 조합하는 중의 Enter는 보내지 않는다.
export function setupChatInput(el) {
  const fit = () => {
    el.style.height = "auto";
    const max = Math.min(220, Math.round(window.innerHeight * 0.35));
    const full = el.scrollHeight + el.offsetHeight - el.clientHeight;
    el.style.height = `${Math.min(full, max)}px`;
    el.style.overflowY = full > max ? "auto" : "hidden";
  };
  el.addEventListener("input", fit);
  el.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    e.preventDefault();
    el.form.requestSubmit();
  });
  fit();
  return fit;
}

export async function openChatThread({ convId, title = "Chat", lang, loadingText, chatPh, chatSend, chatEmpty, openDetail }) {
  const session = getSession();
  if (!session) return;
  document.getElementById("dHeadTitle").textContent = title;
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">${esc(loadingText)}</div>`;
  document.getElementById("detailFoot").innerHTML = `
    <form id="sendMsgForm" style="display:flex;align-items:flex-end;gap:8px;width:100%;">
      <textarea id="msgInput" rows="1" placeholder="${esc(chatPh)}" required style="flex:1;min-width:0;border:1px solid var(--line);border-radius:18px;padding:10px 14px;font:inherit;line-height:1.4;resize:none;outline:none;"></textarea>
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
            <div class="msg-text">${esc(t || orig)}</div>
            ${t && t !== orig ? `<div class="msg-orig" style="font-size:0.72rem;opacity:0.68;margin-top:3px;">${esc(orig)}</div>` : ""}
          </div>`;
        }).join("")}</div>`
      : `<div class="empty">${esc(chatEmpty)}</div>`;
    const b = document.getElementById("detailBody");
    b.scrollTop = b.scrollHeight;
  }

  sbRpc("mark_conversation_read", { conversation_id: convId }).catch(() => {});
  try { await refresh(); } catch (e) { document.getElementById("detailBody").textContent = e.message; }
  const fitMsg = setupChatInput(document.getElementById("msgInput"));
  document.getElementById("sendMsgForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const txt = document.getElementById("msgInput").value.trim();
    if (!txt || !await ensurePhoneVerified(lang, "message")) return;
    await sbPost("messages", { conversation_id: convId, sender_id: session.user.id, content: txt });
    document.getElementById("msgInput").value = "";
    fitMsg();
    await refresh();
  });
}
