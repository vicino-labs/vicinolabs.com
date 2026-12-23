import { SUPABASE_URL, SUPABASE_KEY, esc } from "../config.js?v=swiss202";
import { ui } from "../ui_text.js?v=swiss202";
import { authHeaders } from "../supabase.js?v=swiss202";

const QUICK = {
  ko: ["선생님은 어떻게 찾나요?", "선생님으로 등록하려면 어떻게 하나요?", "포인트는 어떻게 쓰이나요?", "아이폰에서도 쓸 수 있나요?"],
  de: ["Wie finde ich eine Lehrkraft?", "Wie registriere ich mich als Lehrkraft?", "Wofür sind Punkte?", "Gibt es eine iPhone-App?"],
  en: ["How do I find a teacher?", "How do I register as a teacher?", "How do points work?", "Is there an iPhone app?"]
};

export async function openSupportSheet({ lang, openDetail, onTeam }) {
  const qs = QUICK[lang] || QUICK.en;
  const history = [];

  document.getElementById("dHeadTitle").textContent = ui(lang, "위레가토 상담매니저 (AI)");
  document.getElementById("detailBody").innerHTML = `
    <div class="sup-intro">
      ${esc(ui(lang, "위레가토 이용 방법을 물어보세요. AI 상담매니저가 바로 답합니다."))}
    </div>
    <div class="sup-quick">
      ${qs.map((q) => `<button type="button" class="btn btn-outline press" data-q="${esc(q)}">${esc(q)}</button>`).join("")}
    </div>
    <div id="supLog" class="msg-log"></div>`;

  document.getElementById("detailFoot").innerHTML = `
    <div class="sup-foot">
      <p class="sup-note">${esc(ui(lang, "AI 답변은 틀릴 수 있습니다."))}</p>
      <form id="supForm" class="sup-form">
        <input id="supInput" type="text" required placeholder="${esc(ui(lang, "질문을 입력하세요"))}" />
        <button type="submit" class="sup-send press" aria-label="${esc(ui(lang, "질문 보내기"))}"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg></button>
      </form>
      <button type="button" id="supTeam" class="btn btn-wine press sup-team">${esc(ui(lang, "운영자와 채팅"))}</button>
      <div id="supChannels" class="sup-channels"></div>
    </div>`;
  document.getElementById("supTeam").addEventListener("click", (e) => onTeam(e.currentTarget));
  openDetail();

  // Fetch real support channels (Kakao / WhatsApp / Email) from private_settings
  fetch(`${SUPABASE_URL}/functions/v1/support-chat`, { headers: { apikey: SUPABASE_KEY } })
    .then((r) => r.json())
    .then((ch) => {
      const box = document.getElementById("supChannels");
      if (!box) return;
      const items = [];
      if (ch.kakao) items.push(`<a class="btn btn-outline press" href="${esc(ch.kakao)}" target="_blank" rel="noopener">${lang === "ko" ? "카카오톡" : "KakaoTalk"}</a>`);
      if (ch.whatsapp) items.push(`<a class="btn btn-outline press" href="${esc(ch.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`);
      if (ch.email) items.push(`<a class="btn btn-outline press" href="mailto:${esc(ch.email)}">${esc(ui(lang, "이메일로 문의"))}</a>`);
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
