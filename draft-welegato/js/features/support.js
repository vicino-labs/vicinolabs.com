import { SUPABASE_URL, SUPABASE_KEY, esc } from "../config.js?v=swiss137";
import { authHeaders } from "../supabase.js?v=swiss137";

const QUICK = {
  ko: ["선생님은 어떻게 찾나요?", "선생님으로 등록하려면요?", "포인트는 어떻게 쓰이나요?", "아이폰에서도 쓸 수 있나요?"],
  de: ["Wie finde ich eine Lehrkraft?", "Wie registriere ich mich als Lehrkraft?", "Wofür sind Punkte?", "Gibt es eine iPhone-App?"],
  en: ["How do I find a teacher?", "How do I register as a teacher?", "How do points work?", "Is there an iPhone app?"]
};

export async function openSupportSheet({ lang, openDetail }) {
  const qs = QUICK[lang] || QUICK.en;
  const history = [];

  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "위레가토 상담매니저 (AI)" : "welegato Support (AI)";
  document.getElementById("detailBody").innerHTML = `
    <div style="background:var(--gold-soft);border-radius:14px;padding:12px 14px;font-size:0.86rem;color:var(--ink);margin-bottom:14px;">
      ${esc(lang === "ko" ? "위레가토 이용 방법을 물어보세요. 실제 AI 상담매니저(support-chat)가 바로 답해요." : lang === "en" ? "Ask how welegato works. Powered by the live AI support-chat backend." : "Fragen zu welegato? Unser Live-KI-Support (support-chat) antwortet direkt.")}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
      ${qs.map((q) => `<button type="button" class="btn btn-outline press" data-q="${esc(q)}" style="font-size:0.8rem;padding:7px 12px;">${esc(q)}</button>`).join("")}
    </div>
    <div id="supLog" class="msg-log"></div>`;

  document.getElementById("detailFoot").innerHTML = `
    <div style="display:flex;flex-direction:column;gap:8px;width:100%;">
      <form id="supForm" style="display:flex;gap:8px;width:100%;">
        <input id="supInput" type="text" required placeholder="${esc(lang === "ko" ? "질문을 입력하세요" : "Ask a question...")}" style="flex:1;border:1px solid var(--line);border-radius:999px;padding:9px 14px;font-family:inherit;outline:none;" />
        <button type="submit" class="btn btn-wine press" style="padding:8px 16px;">→</button>
      </form>
      <div id="supChannels" style="display:flex;gap:8px;flex-wrap:wrap;"></div>
    </div>`;
  openDetail();

  // Fetch real support channels (Kakao / WhatsApp / Email) from private_settings
  fetch(`${SUPABASE_URL}/functions/v1/support-chat`, { headers: { apikey: SUPABASE_KEY } })
    .then((r) => r.json())
    .then((ch) => {
      const box = document.getElementById("supChannels");
      if (!box) return;
      const items = [];
      if (ch.kakao) items.push(`<a class="btn btn-outline press" href="${esc(ch.kakao)}" target="_blank" rel="noopener" style="flex:1;font-size:0.76rem;padding:6px 10px;">💬 Kakao</a>`);
      if (ch.whatsapp) items.push(`<a class="btn btn-outline press" href="${esc(ch.whatsapp)}" target="_blank" rel="noopener" style="flex:1;font-size:0.76rem;padding:6px 10px;">WhatsApp</a>`);
      if (ch.email) items.push(`<a class="btn btn-outline press" href="mailto:${esc(ch.email)}" style="flex:1;font-size:0.76rem;padding:6px 10px;">✉️ ${esc(ch.email)}</a>`);
      box.innerHTML = items.join("");
    })
    .catch(() => {});

  async function ask(text) {
    const log = document.getElementById("supLog");
    if (!log || !text) return;
    history.push({ role: "user", text });
    log.innerHTML += `<div class="msg-me">${esc(text)}</div><div class="msg-other" id="supTyping">…</div>`;
    const bodyEl = document.getElementById("detailBody");
    bodyEl.scrollTop = bodyEl.scrollHeight;
    try {
      const r = await fetch(`${SUPABASE_URL}/functions/v1/support-chat`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ messages: history.slice(-8), lang })
      });
      const data = await r.json().catch(() => ({}));
      const answer = data.answer || data.error || `HTTP ${r.status}`;
      history.push({ role: "model", text: answer });
      const t = document.getElementById("supTyping");
      if (t) { t.id = ""; t.textContent = answer; }
    } catch (e) {
      const t = document.getElementById("supTyping");
      if (t) { t.id = ""; t.textContent = e.message; }
    }
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  document.querySelectorAll("[data-q]").forEach((btn) => btn.addEventListener("click", () => ask(btn.dataset.q)));
  document.getElementById("supForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("supInput");
    const txt = inp.value.trim();
    inp.value = "";
    ask(txt);
  });
}
