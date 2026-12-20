import { esc } from "../config.js";

const FAQ = {
  ko: [
    ["선생님은 어떻게 찾나요?", "선생님 탭에서 지역·전공·키워드로 바로 찾거나, 원하는 조건이 없으면 '찾아요 글 올리기'를 올려 보세요."],
    ["선생님으로 등록하려면요?", "로그인 후 '선생님이에요'를 눌러 프로필과 학력·경력 인증을 제출하면 됩니다."],
    ["포인트는 어떻게 쓰이나요?", "상담 수락 또는 프로가 '찾아요' 글에 먼저 연락할 때 쓰이며, 거절되거나 48시간 내 미응답 시 돌려드립니다."],
    ["아이폰에서도 쓸 수 있나요?", "네! App Store·Google Play 앱과 여기 웹(welegato.com)이 같은 계정으로 모두 연결됩니다."]
  ],
  de: [
    ["Wie finde ich eine Lehrkraft?", "Im Tab 'Lehrkräfte' nach Region & Fach suchen oder eine Suchanfrage posten."],
    ["Wie registriere ich mich als Lehrkraft?", "Anmelden und unter 'Ich möchte unterrichten' Profil & Nachweise einreichen."],
    ["Wofür sind Punkte?", "Punkte werden bei Annahme einer Anfrage oder proaktiver Kontaktaufnahme genutzt und bei Ablehnung/48h erstattet."],
    ["Gibt es eine iPhone-App?", "Ja! iOS, Android und Web nutzen dasselbe welegato-Konto."]
  ],
  en: [
    ["How do I find a teacher?", "Filter by region and subject under Teachers, or post a lesson request."],
    ["How do I register as a teacher?", "Sign in and submit your profile and credentials under Teach."],
    ["How do points work?", "Used when accepting requests or reaching out first; refunded if declined or unanswered within 48h."],
    ["Is there an iPhone app?", "Yes! iOS, Android, and Web all share the same welegato account."]
  ]
};

export function openSupportSheet({ lang, openDetail }) {
  const list = FAQ[lang] || FAQ.en;
  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "위레가토 상담매니저" : lang === "en" ? "welegato Support" : "welegato Support";
  document.getElementById("detailBody").innerHTML = `
    <div style="background:var(--gold-soft);border-radius:14px;padding:12px 14px;font-size:0.86rem;color:var(--ink);margin-bottom:14px;">
      ${esc(lang === "ko" ? "위레가토 이용 방법을 물어보세요. 자주 묻는 질문은 아래에서 바로 답하고, 계정·결제는 이메일이나 카카오톡 채널로 연결해 드려요." : lang === "en" ? "Ask how welegato works. Pick a quick question below or contact us directly." : "Fragen zu welegato? Wähle eine Frage oder kontaktiere uns direkt.")}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
      ${list.map(([q], i) => `<button type="button" class="btn btn-outline press" data-faq="${i}" style="font-size:0.8rem;padding:7px 12px;">${esc(q)}</button>`).join("")}
    </div>
    <div id="faqLog" class="msg-log"></div>`;
  document.getElementById("detailFoot").innerHTML = `
    <div style="display:flex;gap:8px;width:100%;flex-wrap:wrap;">
      <a class="btn btn-outline press" href="mailto:support@vicinolabs.com" style="flex:1;font-size:0.8rem;">✉️ ${esc(lang === "ko" ? "이메일" : "Email")}</a>
      <a class="btn btn-outline press" href="https://app.welegato.com/" target="_blank" rel="noopener" style="flex:1;font-size:0.8rem;">💬 ${esc(lang === "ko" ? "운영자 채팅 ↗" : "Operator ↗")}</a>
    </div>`;
  openDetail();

  document.querySelectorAll("[data-faq]").forEach((btn) => btn.addEventListener("click", () => {
    const [q, a] = list[Number(btn.dataset.faq)];
    const log = document.getElementById("faqLog");
    log.innerHTML += `<div class="msg-me">${esc(q)}</div><div class="msg-other">${esc(a)}</div>`;
    const b = document.getElementById("detailBody");
    b.scrollTop = b.scrollHeight;
  }));
}
