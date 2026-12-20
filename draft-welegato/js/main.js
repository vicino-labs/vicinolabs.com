import { PUBLIC_PRO_LIMIT, PUBLIC_PREVIEW_LIMIT, PREFERRED_COUNTRY, esc, pickI18n, prioritizeAndShuffle } from "./config.js";
import { COPY } from "./i18n.js";
import { loadStoredSession, saveSession, getSession, consumeOAuthCallback, sbGet, sbRpc } from "./supabase.js";
import { openAuthModal, closeAuthModal } from "./features/auth.js";
import { openWalletSheet, openMyPageSheet } from "./features/account.js";
import { openChatThread } from "./features/consults.js";

let lang = (navigator.language || "").toLowerCase().startsWith("ko")
  ? "ko"
  : (navigator.language || "").toLowerCase().startsWith("en") ? "en" : "de";
let view = "hero"; // "hero" | "app" (separate views — no scrolling from hero into marketplace!)
let tab = "pros";
let hiddenProCount = 0;
let pointBalance = 0;
const STORE = { pros: [], students: [], jobs: [], events: [], news: [], consults: [], chats: [] };

function showView(nextView) {
  view = nextView;
  document.getElementById("heroView").style.display = view === "hero" ? "block" : "none";
  document.getElementById("appView").style.display = view === "app" ? "block" : "none";
  document.getElementById("backHeroBtn").style.display = view === "app" ? "inline-flex" : "none";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openDetail() {
  const s = document.getElementById("detailSheet");
  s.classList.add("is-open"); s.setAttribute("aria-hidden", "false");
}
function closeDetail() {
  const s = document.getElementById("detailSheet");
  s.classList.remove("is-open"); s.setAttribute("aria-hidden", "true");
}

function syncAuthUI() {
  const session = getSession();
  const d = COPY[lang];
  document.getElementById("authBtn").textContent = session ? d.myPage : d.login;
  document.getElementById("pointChip").style.display = session ? "inline-flex" : "none";
  document.getElementById("pointChip").textContent = `🪙 ${pointBalance} P`;
  document.getElementById("consultTabBtn").style.display = session ? "inline-flex" : "none";
  document.getElementById("chatTabBtn").style.display = session ? "inline-flex" : "none";
  if (!session && (tab === "chat" || tab === "consults")) tab = "pros";
}

function gateHtml(total, limit) {
  if (getSession() || total - limit <= 0) return "";
  const d = COPY[lang];
  return `<div class="gate-card">
    <strong>🔒 ${esc(d.gateTitle(total - limit))}</strong>
    <span>${esc(d.gateSub)}</span>
    <button class="btn btn-wine press" type="button" data-open-auth style="margin-top:6px;">${esc(d.gateBtn)}</button>
  </div>`;
}

function updateCountryOptions() {
  const sel = document.getElementById("countrySelect");
  const prev = sel.value;
  const set = new Set();
  (STORE[tab] || []).forEach((r) => { if (r.country) set.add(r.country); });
  const opts = [...set].sort();
  sel.innerHTML = `<option value="ALL">${esc(COPY[lang].allCountries)}</option>` +
    opts.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  sel.value = opts.includes(prev) ? prev : "ALL";
}

async function loadMemberData() {
  const session = getSession();
  if (!session?.user?.id) return;
  const uid = session.user.id;
  const [bal, cons, rows] = await Promise.all([
    sbRpc("get_my_point_balance").catch(() => 0),
    sbGet(`consultations?or=(requester_id.eq.${uid},recipient_id.eq.${uid})&order=created_at.desc&limit=100`).catch(() => []),
    sbGet(`conversations?or=(user_a.eq.${uid},user_b.eq.${uid})&order=last_message_at.desc&limit=50`).catch(() => [])
  ]);
  pointBalance = typeof bal === "number" ? bal : (parseInt(bal, 10) || 0);
  STORE.consults = Array.isArray(cons) ? cons : [];
  STORE.chats = Array.isArray(rows) ? rows : [];
  document.getElementById("cntConsults").textContent = STORE.consults.length;
  document.getElementById("cntChats").textContent = STORE.chats.length;
  document.getElementById("pointChip").textContent = `🪙 ${pointBalance} P`;
}

async function loadData() {
  const session = getSession();
  document.getElementById("statusText").textContent = COPY[lang].loading;
  try {
    const prosReq = session
      ? sbGet("expert_profiles?listed_in_search=eq.true&order=created_at.desc&limit=200")
      : sbRpc("public_pros");
    const [pros, hiddenCnt, students, jobs, events, news] = await Promise.all([
      prosReq,
      session ? Promise.resolve(0) : sbRpc("members_only_pro_count").catch(() => 0),
      sbGet("lesson_requests?order=created_at.desc&limit=100").catch(() => []),
      sbGet("job_posts?status=eq.approved&order=created_at.desc&limit=200&select=id,org_name,title,country,city,description,apply_url,deadline,starts_on,title_i18n,description_i18n"),
      sbGet("music_events?hidden=eq.false&order=created_at.desc&limit=200&select=id,kind,name,name_i18n,organizer,country,city,apply_until,starts_on,details_i18n,url"),
      sbGet("news_items?status=eq.published&order=published_at.desc&limit=200&select=id,kind,country,city,title_i18n,summary_i18n,source_name,source_url,source_date")
    ]);
    STORE.pros = prioritizeAndShuffle(Array.isArray(pros) ? pros : []);
    hiddenProCount = typeof hiddenCnt === "number" ? hiddenCnt : (parseInt(hiddenCnt, 10) || 0);
    STORE.students = Array.isArray(students) ? students : [];
    STORE.jobs = Array.isArray(jobs) ? jobs : [];
    STORE.events = Array.isArray(events) ? events : [];
    STORE.news = Array.isArray(news) ? news : [];

    const totalPros = STORE.pros.length + hiddenProCount;
    document.getElementById("cntPros").textContent = totalPros;
    document.getElementById("cntStudents").textContent = STORE.students.length;
    document.getElementById("cntJobs").textContent = STORE.jobs.length;
    document.getElementById("cntEvents").textContent = STORE.events.length;
    document.getElementById("cntNews").textContent = STORE.news.length;
    document.getElementById("heroCountPill").textContent = `${COPY[lang].tabPros} ${totalPros} · ${COPY[lang].tabJobs} ${STORE.jobs.length} · ${COPY[lang].tabEvents} ${STORE.events.length}`;
    if (session) await loadMemberData();
    syncAuthUI();
    updateCountryOptions();
    render();
  } catch (err) {
    document.getElementById("statusText").textContent = err.message;
  }
}

function openProDetail(p) {
  const session = getSession();
  const d = COPY[lang];
  const name = p.display_name || p.display_name_latin || "Musician";
  document.getElementById("dHeadTitle").textContent = name;
  const cats = Array.isArray(p.category_labels) ? p.category_labels : [];
  document.getElementById("detailBody").innerHTML = `
    ${p.photo_path ? `<img class="d-photo" src="${esc(p.photo_path)}" alt="${esc(name)}" />` : ""}
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
      <h2 class="serif" style="margin:0;font-size:1.85rem;line-height:1.1;">${esc(name)}</h2>
      ${p.is_verified ? `<span class="tag" style="background:var(--gold-soft);color:#6B4F1F;">${esc(d.verified)}</span>` : ""}
    </div>
    <div style="font-size:0.86rem;color:var(--muted);margin-bottom:10px;">${esc([p.country, p.postal_code].filter(Boolean).join(" · "))}</div>
    ${cats.length ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${cats.map((c) => `<span class="tag" style="background:var(--wine-soft);color:var(--wine);">${esc(c)}</span>`).join("")}</div>` : ""}
    ${p.headline ? `<div style="font-weight:650;margin-bottom:6px;">${esc(p.headline)}</div>` : ""}
    <div class="d-bio">${esc(p.bio || "")}</div>
    ${p.youtube_url ? `<a class="btn btn-outline press" href="${esc(p.youtube_url)}" target="_blank" rel="noopener">YouTube ↗</a>` : ""}
  `;
  const foot = document.getElementById("detailFoot");
  if (session) {
    foot.innerHTML = `<button class="btn btn-wine press" type="button" id="startChatBtn" style="flex:1;">${esc(lang === "ko" ? "상담 요청 / 채팅 확인 →" : lang === "en" ? "Request / Open chat →" : "Anfrage / Chat →")}</button>`;
    document.getElementById("startChatBtn").addEventListener("click", async () => {
      const btn = document.getElementById("startChatBtn");
      btn.disabled = true;
      const convId = await sbRpc("find_conversation_with", { other_user: p.id }).catch(() => null);
      if (convId) {
        await loadMemberData();
        openChatThread({ convId, title: name, lang, loadingText: d.loading, chatPh: d.chatPh, chatSend: d.chatSend, chatEmpty: d.chatEmpty, openDetail });
        return;
      }
      foot.innerHTML = `<form id="consultReqForm" style="display:flex;flex-direction:column;gap:8px;width:100%;">
        <textarea id="consultMsg" rows="3" required placeholder="${esc(lang === "ko" ? "첫 인사·원하는 수업/일정 등을 간단히 적어 주세요" : lang === "en" ? "Introduce yourself..." : "Kurze Nachricht...")}" style="width:100%;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-family:inherit;font-size:0.9rem;outline:none;"></textarea>
        <button class="btn btn-wine press" type="submit" style="width:100%;">${esc(lang === "ko" ? "상담 요청 보내기" : lang === "en" ? "Send request" : "Anfrage senden")}</button>
      </form>`;
      document.getElementById("consultReqForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = document.getElementById("consultMsg").value.trim();
        if (!msg) return;
        try {
          await sbRpc("request_consultation", { recipient: p.id, message: msg, as_pro: false });
          await loadMemberData();
          foot.innerHTML = `<div style="width:100%;text-align:center;color:var(--green);font-weight:700;padding:6px 0;">✓ ${esc(lang === "ko" ? "상담 요청을 보냈어요!" : lang === "en" ? "Request sent!" : "Anfrage gesendet!")}</div>`;
        } catch (err) { alert(err.message); }
      });
    });
  } else {
    foot.innerHTML = `<button class="btn btn-wine press" type="button" id="detailAuthBtn" style="flex:1;">${esc(lang === "ko" ? "로그인하고 상담 요청 →" : lang === "en" ? "Sign in to request →" : "Zum Anfragen anmelden →")}</button>`;
    document.getElementById("detailAuthBtn").addEventListener("click", () => { closeDetail(); openAuthModal(lang, onSignedIn); });
  }
  openDetail();
}

function render() {
  const session = getSession();
  const d = COPY[lang];
  const q = document.getElementById("qInput").value.trim().toLowerCase();
  const country = document.getElementById("countrySelect").value;
  const extra = document.getElementById("extraSelect").value;
  const box = document.getElementById("results");
  document.getElementById("searchForm").style.display = (tab === "chat" || tab === "consults") ? "none" : "grid";
  document.getElementById("authStateHint").textContent = session ? d.unlocked : d.guestHint;
  document.getElementById("locChip").textContent = d.locLabel(PREFERRED_COUNTRY || "Global");

  if (tab === "consults") {
    box.className = "chat-list";
    document.getElementById("statusText").textContent = d.results(STORE.consults.length);
    if (!STORE.consults.length) { box.innerHTML = `<div class="empty">${esc(lang === "ko" ? "아직 상담 요청이 없어요." : "No requests yet.")}</div>`; return; }
    const uid = session?.user?.id;
    box.innerHTML = STORE.consults.map((c) => {
      const incoming = c.recipient_id === uid;
      const st = c.status || "pending";
      const stLabel = st === "accepted" ? (lang === "ko" ? "수락됨" : "Accepted") : st === "declined" ? (lang === "ko" ? "거절됨" : "Declined") : st === "canceled" ? (lang === "ko" ? "취소됨" : "Canceled") : (incoming ? (lang === "ko" ? "받은 요청" : "Incoming") : (lang === "ko" ? "보낸 요청" : "Sent"));
      let actions = "";
      if (st === "pending" && incoming) {
        actions = `<div style="display:flex;gap:8px;margin-top:10px;">
          <button class="btn btn-wine press" type="button" data-resp-id="${esc(c.id)}" data-accept="true" style="padding:7px 14px;font-size:0.8rem;">${esc(lang === "ko" ? "수락 (포인트 차감)" : "Accept (uses points)")}</button>
          <button class="btn btn-outline press" type="button" data-resp-id="${esc(c.id)}" data-accept="false" style="padding:7px 14px;font-size:0.8rem;">${esc(lang === "ko" ? "거절" : "Decline")}</button>
        </div>`;
      } else if (st === "pending" && !incoming) {
        actions = `<div style="margin-top:10px;"><button class="btn btn-outline press" type="button" data-cancel-id="${esc(c.id)}" style="padding:7px 14px;font-size:0.8rem;">${esc(lang === "ko" ? "요청 취소" : "Cancel")}</button></div>`;
      } else if (st === "accepted" && c.conversation_id) {
        actions = `<div style="margin-top:10px;"><button class="btn btn-wine press" type="button" data-open-conv="${esc(c.conversation_id)}" style="padding:7px 14px;font-size:0.8rem;">💬 ${esc(lang === "ko" ? "채팅방 열기" : "Open chat")}</button></div>`;
      }
      return `<div class="row-card" style="cursor:default;"><div class="row-meta"><span>${esc(stLabel)}</span><span class="muted">${esc((c.created_at || "").slice(0, 16).replace("T", " "))}</span></div><p class="row-desc" style="-webkit-line-clamp:4;color:var(--ink);">${esc(c.message || "")}</p>${actions}</div>`;
    }).join("");
    box.querySelectorAll("[data-resp-id]").forEach((btn) => btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const convId = await sbRpc("respond_consultation", { consultation_id: btn.dataset.respId, accept: btn.dataset.accept === "true" });
        await loadMemberData(); render();
        if (convId) openChatThread({ convId, title: "💬 Chat", lang, loadingText: d.loading, chatPh: d.chatPh, chatSend: d.chatSend, chatEmpty: d.chatEmpty, openDetail });
      } catch (e) { alert(e.message); btn.disabled = false; }
    }));
    box.querySelectorAll("[data-cancel-id]").forEach((btn) => btn.addEventListener("click", async () => {
      btn.disabled = true;
      try { await sbRpc("cancel_consultation", { consultation_id: btn.dataset.cancelId }); await loadMemberData(); render(); } catch (e) { alert(e.message); btn.disabled = false; }
    }));
    box.querySelectorAll("[data-open-conv]").forEach((btn) => btn.addEventListener("click", () => openChatThread({ convId: btn.dataset.openConv, title: "💬 Chat", lang, loadingText: d.loading, chatPh: d.chatPh, chatSend: d.chatSend, chatEmpty: d.chatEmpty, openDetail })));
    return;
  }

  if (tab === "chat") {
    box.className = "chat-list";
    document.getElementById("statusText").textContent = d.results(STORE.chats.length);
    if (!STORE.chats.length) { box.innerHTML = `<div class="empty">${esc(d.chatEmpty)}</div>`; return; }
    box.innerHTML = STORE.chats.map((c) => `<button type="button" class="conv-row press" data-conv-id="${esc(c.id)}"><div><strong>${esc(c.last_message_preview || "Chat")}</strong><div style="font-size:0.76rem;color:var(--muted);">${esc((c.last_message_at || "").slice(0, 16).replace("T", " "))}</div></div><span style="color:var(--wine);font-weight:700;">→</span></button>`).join("");
    box.querySelectorAll("[data-conv-id]").forEach((btn) => btn.addEventListener("click", () => openChatThread({ convId: btn.dataset.convId, title: "💬 Chat", lang, loadingText: d.loading, chatPh: d.chatPh, chatSend: d.chatSend, chatEmpty: d.chatEmpty, openDetail })));
    return;
  }

  let items = (STORE[tab] || []).slice();
  if (country !== "ALL") items = items.filter((r) => r.country === country);

  if (tab === "pros") {
    box.className = "grid";
    if (extra === "VERIFIED") items = items.filter((r) => r.is_verified);
    if (q) items = items.filter((p) => [p.display_name, p.display_name_latin, p.headline, p.bio, p.country, ...(p.category_labels || [])].join(" ").toLowerCase().includes(q));
    const totalAll = (!session && country === "ALL" && extra === "ALL" && !q) ? items.length + hiddenProCount : items.length;
    const shown = session ? items : items.slice(0, PUBLIC_PRO_LIMIT);
    document.getElementById("statusText").textContent = (!session && totalAll > PUBLIC_PRO_LIMIT) ? d.previewNote(shown.length, totalAll) : d.results(totalAll);
    if (!items.length) { box.innerHTML = `<div class="empty">${esc(d.empty)}</div>`; return; }
    box.innerHTML = shown.map((p) => {
      const name = p.display_name || p.display_name_latin || "Musician";
      const photo = p.photo_path ? `<img src="${esc(p.photo_path)}" alt="${esc(name)}" loading="lazy" onerror="this.remove()" />` : `<span class="c-avatar-fallback">${esc(name.charAt(0).toUpperCase())}</span>`;
      const badge = p.is_verified ? `<span class="c-badge">${esc(d.verified)}</span>` : "";
      const tags = (Array.isArray(p.category_labels) ? p.category_labels : []).slice(0, 3).map((c) => `<span class="tag">${esc(c)}</span>`).join("");
      return `<button type="button" class="card press" data-pro-id="${esc(p.id)}"><div class="c-img">${photo}${badge}</div><div class="c-body"><div class="c-top"><h3 class="c-name">${esc(name)}</h3><span class="c-country">${esc(p.country || "")}</span></div>${p.headline ? `<div class="c-cat">${esc(p.headline)}</div>` : ""}${p.bio ? `<div class="c-bio">${esc(p.bio)}</div>` : ""}<div class="c-tags">${tags}</div></div></button>`;
    }).join("") + gateHtml(totalAll, PUBLIC_PRO_LIMIT);
    box.querySelectorAll("[data-pro-id]").forEach((btn) => btn.addEventListener("click", () => { const p = STORE.pros.find((x) => x.id === btn.dataset.proId); if (p) openProDetail(p); }));
  } else if (tab === "students") {
    box.className = "grid-list";
    if (q) items = items.filter((s) => JSON.stringify(s).toLowerCase().includes(q));
    const shown = session ? items : items.slice(0, PUBLIC_PREVIEW_LIMIT);
    document.getElementById("statusText").textContent = (!session && items.length > PUBLIC_PREVIEW_LIMIT) ? d.previewNote(shown.length, items.length) : d.results(items.length);
    if (!items.length) { box.innerHTML = `<div class="empty">${esc(lang === "ko" ? "등록된 레슨 요청이 없거나 로그인 후 열람할 수 있어요." : d.empty)}</div>`; return; }
    box.innerHTML = shown.map((s) => `<div class="row-card" style="cursor:default;"><div class="row-meta"><span>${esc(s.subject || s.category || "Lesson")}</span><span class="muted">${esc([s.city, s.country].filter(Boolean).join(" · "))}</span></div><h3 class="row-title">${esc(s.title || s.summary || "")}</h3><p class="row-desc">${esc(s.message || s.description || "")}</p></div>`).join("") + gateHtml(items.length, PUBLIC_PREVIEW_LIMIT);
  } else if (tab === "jobs") {
    box.className = "grid-list";
    if (q) items = items.filter((j) => [j.org_name, j.city, j.country, j.title, pickI18n(j.title_i18n, lang)].join(" ").toLowerCase().includes(q));
    const shown = session ? items : items.slice(0, PUBLIC_PREVIEW_LIMIT);
    document.getElementById("statusText").textContent = (!session && items.length > PUBLIC_PREVIEW_LIMIT) ? d.previewNote(shown.length, items.length) : d.results(items.length);
    if (!items.length) { box.innerHTML = `<div class="empty">${esc(d.empty)}</div>`; return; }
    box.innerHTML = shown.map((j) => `<a class="row-card press" href="${esc(j.apply_url || '#')}" target="_blank" rel="noopener"><div class="row-meta"><span>${esc(j.org_name || "")}</span><span class="muted">${esc([j.city, j.country].filter(Boolean).join(" · "))}</span></div><h3 class="row-title">${esc(pickI18n(j.title_i18n, lang, j.title))}</h3><p class="row-desc">${esc(pickI18n(j.description_i18n, lang, j.description))}</p><div class="row-foot"><span>${esc(j.deadline ? `${d.deadline}: ${j.deadline}` : (j.starts_on ? `${d.starts}: ${j.starts_on}` : ""))}</span><span style="color:var(--wine);font-weight:700;">${esc(d.apply)}</span></div></a>`).join("") + gateHtml(items.length, PUBLIC_PREVIEW_LIMIT);
  } else if (tab === "events") {
    box.className = "grid-list";
    if (q) items = items.filter((e) => [e.name, e.organizer, e.city, e.country, pickI18n(e.name_i18n, lang)].join(" ").toLowerCase().includes(q));
    const shown = session ? items : items.slice(0, PUBLIC_PREVIEW_LIMIT);
    document.getElementById("statusText").textContent = (!session && items.length > PUBLIC_PREVIEW_LIMIT) ? d.previewNote(shown.length, items.length) : d.results(items.length);
    if (!items.length) { box.innerHTML = `<div class="empty">${esc(d.empty)}</div>`; return; }
    box.innerHTML = shown.map((e) => `<a class="row-card press" href="${esc(e.url || '#')}" target="_blank" rel="noopener"><div class="row-meta"><span>${esc(e.kind || "event")}</span><span class="muted">${esc([e.city, e.country].filter(Boolean).join(" · "))}</span></div><h3 class="row-title">${esc(pickI18n(e.name_i18n, lang, e.name))}</h3><p class="row-desc">${esc(pickI18n(e.details_i18n, lang, ""))}</p><div class="row-foot"><span>${esc(e.apply_until ? `${d.deadline}: ${e.apply_until}` : (e.starts_on ? `${d.starts}: ${e.starts_on}` : ""))}</span><span style="color:var(--wine);font-weight:700;">${esc(d.open)}</span></div></a>`).join("") + gateHtml(items.length, PUBLIC_PREVIEW_LIMIT);
  } else {
    box.className = "grid-list";
    if (q) items = items.filter((n) => [n.city, n.country, n.source_name, pickI18n(n.title_i18n, lang)].join(" ").toLowerCase().includes(q));
    const shown = session ? items : items.slice(0, PUBLIC_PREVIEW_LIMIT);
    document.getElementById("statusText").textContent = (!session && items.length > PUBLIC_PREVIEW_LIMIT) ? d.previewNote(shown.length, items.length) : d.results(items.length);
    if (!items.length) { box.innerHTML = `<div class="empty">${esc(d.empty)}</div>`; return; }
    box.innerHTML = shown.map((n) => `<a class="row-card press" href="${esc(n.source_url || '#')}" target="_blank" rel="noopener"><div class="row-meta"><span>${esc(n.source_name || n.kind || "news")}</span><span class="muted">${esc([n.city, n.country].filter(Boolean).join(" · "))}</span></div><h3 class="row-title">${esc(pickI18n(n.title_i18n, lang, ""))}</h3><p class="row-desc">${esc(pickI18n(n.summary_i18n, lang, ""))}</p><div class="row-foot"><span>${esc(n.source_date || "")}</span><span style="color:var(--wine);font-weight:700;">${esc(d.open)}</span></div></a>`).join("") + gateHtml(items.length, PUBLIC_PREVIEW_LIMIT);
  }
  box.querySelectorAll("[data-open-auth]").forEach((b) => b.addEventListener("click", () => openAuthModal(lang, onSignedIn)));
}

function applyLang(next) {
  lang = COPY[next] ? next : "de";
  document.documentElement.lang = lang;
  const d = COPY[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (typeof d[k] === "string") el.textContent = d[k];
  });
  document.getElementById("qInput").placeholder = d.searchPh;
  document.querySelectorAll(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"));
  syncAuthUI();
  updateCountryOptions();
  render();
}

async function onSignedIn() {
  syncAuthUI();
  showView("app");
  await loadData();
}

function onLogout() {
  saveSession(null);
  pointBalance = 0;
  STORE.consults = [];
  STORE.chats = [];
  closeDetail();
  syncAuthUI();
  loadData();
}

// Init
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
document.getElementById("backHeroBtn").addEventListener("click", () => showView("hero"));
document.getElementById("brandLink").addEventListener("click", (e) => { e.preventDefault(); showView("hero"); });
document.getElementById("goLearnBtn").addEventListener("click", () => showView("app"));
document.getElementById("goTeachBtn").addEventListener("click", () => {
  if (getSession()) showView("app");
  else openAuthModal(lang, onSignedIn, "login");
});
document.getElementById("authBtn").addEventListener("click", () => {
  if (getSession()) openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
  else openAuthModal(lang, onSignedIn, "login");
});
document.getElementById("pointChip").addEventListener("click", () => openWalletSheet({ lang, pointBalance, openDetail, closeDetail }));
document.querySelectorAll(".m-tab").forEach((t) => t.addEventListener("click", () => {
  document.querySelectorAll(".m-tab").forEach((x) => x.setAttribute("aria-selected", "false"));
  t.setAttribute("aria-selected", "true");
  tab = t.dataset.tab;
  updateCountryOptions();
  render();
}));
document.getElementById("qInput").addEventListener("input", render);
document.getElementById("countrySelect").addEventListener("change", render);
document.getElementById("extraSelect").addEventListener("change", render);
document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("qInput").value = "";
  document.getElementById("countrySelect").value = "ALL";
  document.getElementById("extraSelect").value = "ALL";
  render();
});
document.getElementById("searchForm").addEventListener("submit", (e) => { e.preventDefault(); render(); });
document.getElementById("authModal").addEventListener("click", (e) => { if (e.target.id === "authModal") closeAuthModal(); });
document.getElementById("closeDetail").addEventListener("click", closeDetail);
document.getElementById("detailSheet").addEventListener("click", (e) => { if (e.target.id === "detailSheet") closeDetail(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDetail(); closeAuthModal(); } });

(async () => {
  loadStoredSession();
  const fromOAuth = await consumeOAuthCallback();
  applyLang(lang);
  if (fromOAuth || getSession()) showView("app");
  else showView("hero");
  await loadData();
})();
