import { PUBLIC_PRO_LIMIT, PUBLIC_PREVIEW_LIMIT, PREFERRED_COUNTRY, esc, pickI18n, prioritizeAndShuffle } from "./config.js?v=swiss137";
window.__welegatoCountry = PREFERRED_COUNTRY;
import { COPY, SUPPORTED_LANGS } from "./i18n.js?v=swiss137";
import { applyStaticI18n } from "./static_i18n.js?v=swiss137";
import { syncLocaleToDb, checkBlockStatus, markLessonRequestsSeen, isAdminSession } from "./features/extras.js?v=swiss137";
import { loadBlocked, clearBlocked, isBlocked, unblockUser, openSafetyMenu, safetyText, toast, dialog } from "./features/safety.js?v=swiss137";
import { renderMusicCalendar } from "./features/calendar.js?v=swiss137";
const trCat = (lbl) => {
  const m = (COPY[lang] && COPY[lang].cats) || {};
  return m[lbl] || lbl;
};
import { loadStoredSession, saveSession, getSession, consumeOAuthCallback, sbGet, sbPost, sbRpc, sbFn } from "./supabase.js?v=swiss137";
import { ensurePhoneVerified } from "./features/phone.js?v=swiss137";
import { openProRegister } from "./features/pro_register.js?v=swiss137";
import { openAuthModal, closeAuthModal, afterSignIn } from "./features/auth.js?v=swiss137";
import { openWalletSheet, openMyPageSheet } from "./features/account.js?v=swiss137";
import { showReturnError } from "./features/account_settings.js?v=swiss137";
import { openChatThread } from "./features/consults.js?v=swiss137";
import { subscribeConversation } from "./features/realtime.js?v=swiss137";
import { openRegionModal } from "./features/region.js?v=swiss137";
import { openSupportSheet } from "./features/support.js?v=swiss137";

const _navLang = (navigator.language || "").toLowerCase();
let lang = SUPPORTED_LANGS.find((c) => _navLang.startsWith(c)) || "de";
let view = "hero"; // "hero" | "app" (separate views — no scrolling from hero into marketplace!)
let tab = "pros";
let hiddenProCount = 0;
let pointBalance = 0;
let favIds = new Set();
try { favIds = new Set(JSON.parse(localStorage.getItem("wl_draft_favs") || "[]")); } catch {}
function toggleFav(id) {
  if (favIds.has(id)) favIds.delete(id); else favIds.add(id);
  try { localStorage.setItem("wl_draft_favs", JSON.stringify([...favIds])); } catch {}
}
const STORE = { pros: [], students: [], jobs: [], events: [], news: [], consults: [], chats: [], people: {}, unread: {} };

// 안 읽은 메시지: 앱과 같은 서버 함수(get_unread_counts)로 방마다 센다.
async function loadUnread() {
  const ids = STORE.chats.map((c) => c.id);
  if (!ids.length) { STORE.unread = {}; return; }
  try {
    const rows = await sbRpc("get_unread_counts", { conversation_ids: ids });
    STORE.unread = Object.fromEntries((rows || []).map((r) => [r.conversation_id, Number(r.unread_count) || 0]));
  } catch (_) { /* 못 읽으면 전 숫자를 둔다 */ }
}
const unreadOf = (c) => STORE.unread[c?.id] || 0;
const unreadTotal = () => STORE.chats.reduce((n, c) => n + unreadOf(c), 0);
// 내가 답해야 하는 상담 요청(받은 것, 기한이 남은 것)만
const pendingConsults = () => {
  const uid = getSession()?.user?.id;
  return STORE.consults.filter((c) => c.recipient_id === uid && c.status === "pending" && (!c.expires_at || Date.parse(c.expires_at) > Date.now())).length;
};
function updateBadges() {
  const d = COPY[lang];
  const un = unreadTotal();
  const pc = pendingConsults();
  const put = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  put("cntChats", un || "");
  put("cntConsults", pc || "");
  put("navChatBtn", un ? `${d.tabChat} ${un}` : d.tabChat);
  put("navConsultsBtn", pc ? `${d.tabConsults} ${pc}` : d.tabConsults);
  put("sumUnread", un);
}
function markRead(cid) {
  STORE.unread[cid] = 0;
  updateBadges();
  document.querySelector(`[data-split-conv="${CSS.escape(cid)}"] .conv-unread`)?.remove();
  return sbRpc("mark_conversation_read", { conversation_id: cid }).catch(() => {});
}
// 서버 시각은 UTC라서 보는 사람의 시간대로 바꿔 보여 준다.
const hhmm = (iso) => { const t = new Date(iso || ""); return isNaN(t) ? "" : `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`; };
const listTime = (iso) => {
  const t = new Date(iso || "");
  if (isNaN(t)) return "";
  return t.toDateString() === new Date().toDateString() ? hhmm(iso) : `${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
};

const ROM_CACHE = new Map();
function romanizeMissingNames(root) {
  if (!root || lang === "ko") return;
  const targets = [...root.querySelectorAll("[data-rom-id]")];
  targets.forEach((el) => {
    const id = el.dataset.romId;
    const raw = (el.textContent || "").trim();
    if (!id || !/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(raw)) return;
    const key = `${id}:${lang}`;
    if (ROM_CACHE.has(key)) {
      const hit = ROM_CACHE.get(key);
      if (hit) el.textContent = hit;
      return;
    }
    ROM_CACHE.set(key, "");
    sbFn("translate-bio", { kind: "expert", field: "name", id, lang })
      .then((res) => {
        const t = (res?.translation || res?.text || "").trim();
        if (!t) return;
        ROM_CACHE.set(key, t);
        document.querySelectorAll(`[data-rom-id="${id}"]`).forEach((node) => { node.textContent = t; });
      })
      .catch(() => {});
  });
}

function pickPersonName(p) {
  if (!p) return "";
  return (lang === "ko" ? (p.display_name || p.full_name || p.display_name_latin) : (p.display_name_latin || p.display_name || p.full_name)) || "";
}
function convOtherId(c, uid) {
  if (!c || !uid) return "";
  const a = c.user_a;
  const b = c.user_b;
  if (a || b) return a === uid ? (b || "") : (a || "");
  return c.pro_user === uid ? (c.student_user || c.member_user || "") : (c.pro_user || "");
}
function resolvePersonName(otherId, fallback = "") {
  if (!otherId) return fallback;
  const pro = (STORE.pros || []).find((p) => p.id === otherId || p.user_id === otherId);
  const proName = pickPersonName(pro);
  if (proName) return proName;
  const person = STORE.people?.[otherId];
  const pName = pickPersonName(person);
  if (pName) return pName;
  return fallback;
}

function showView(nextView) {
  const authed = Boolean(getSession());
  view = authed ? "app" : nextView;
  document.getElementById("heroView").style.display = authed ? "none" : "block";
  document.getElementById("appView").style.display = "block";
  document.getElementById("backHeroBtn").style.display = "none";
  if (nextView === "app" && !authed) {
    document.getElementById("appView").scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function openDetail() {
  const s = document.getElementById("detailSheet");
  s.classList.add("is-open"); s.setAttribute("aria-hidden", "false");
}
function closeDetail() {
  if (typeof window.__wlDetailBack === "function") {
    const fn = window.__wlDetailBack;
    window.__wlDetailBack = null;
    fn();
    return;
  }
  const s = document.getElementById("detailSheet");
  s.classList.remove("is-open"); s.setAttribute("aria-hidden", "true");
}

// --- 휴대폰 채팅: 화면 전체를 쓰고, 뒤로 가기로 한 단계씩 나간다 ---
const isPhone = () => window.matchMedia("(max-width: 820px)").matches;
let closeMobileRoom = () => { window.__wlRoomOpen = false; };
let tabBeforeChat = "pros";
function syncChatHistory() {
  if (!isPhone() || tab !== "chat" || !getSession()) return;
  if (!history.state?.wlChat) history.pushState({ wlChat: "list" }, "");
  if (window.__wlRoomOpen && history.state.wlChat !== "room") history.pushState({ wlChat: "room" }, "");
}
window.addEventListener("popstate", (e) => {
  if (tab !== "chat" || !isPhone()) return;
  if (window.__wlRoomOpen) { closeMobileRoom(); return; }
  if (!e.state?.wlChat) jumpTab(tabBeforeChat);
});
// 자판이 올라오면 보이는 높이가 줄어든다. 입력칸이 자판 뒤로 숨지 않게 그 높이에 맞춘다.
if (window.visualViewport) {
  const fitChat = () => {
    if (!document.body.classList.contains("is-chat-tab")) return;
    const st = document.documentElement.style;
    st.setProperty("--chat-h", `${Math.round(visualViewport.height)}px`);
    st.setProperty("--chat-top", `${Math.round(visualViewport.offsetTop)}px`);
    const b = document.getElementById("scBody");
    if (b && document.activeElement?.id === "scInput") b.scrollTop = b.scrollHeight;
  };
  visualViewport.addEventListener("resize", fitChat);
  visualViewport.addEventListener("scroll", fitChat);
}

function syncAuthUI() {
  const session = getSession();
  const d = COPY[lang];
  document.body.classList.toggle("is-hero", !session);
  document.getElementById("heroView").style.display = session ? "none" : "block";
  document.getElementById("appView").style.display = "block";
  document.getElementById("navFavCnt").textContent = String(favIds.size);
  document.getElementById("authBtn").textContent = session ? d.myPage : d.login;
  const nc = document.getElementById("navConsultsBtn");
  const nch = document.getElementById("navChatBtn");
  if (nc) { nc.style.display = session ? "inline-flex" : "none"; }
  if (nch) { nch.style.display = session ? "inline-flex" : "none"; }
  updateBadges();
  document.getElementById("consultTabBtn").style.display = "none";
  document.getElementById("chatTabBtn").style.display = "none";
  const wlt = document.getElementById("wsLoggedTitle");
  if (wlt) wlt.textContent = d.wsHeading || "Lehrkräfte & Musiker finden";
  const kw = document.getElementById("kickerWs");
  if (kw && d.kickerDir) kw.textContent = d.kickerDir;
  const ldLbl = document.getElementById("langDdLabel");
  if (ldLbl) ldLbl.textContent = lang.toUpperCase();
  document.querySelectorAll(".ld-opt").forEach((b) => b.classList.toggle("is-active", b.dataset.ld === lang));
  document.getElementById("pointChip").style.display = "none";
  document.getElementById("pointChip").textContent = `${pointBalance} P`;
  document.querySelectorAll(".guest-only").forEach((el) => { el.style.display = session ? "none" : ""; });
  document.getElementById("consultTabBtn").style.display = session ? "inline-flex" : "none";
  document.getElementById("chatTabBtn").style.display = session ? "inline-flex" : "none";
  if (!session && (tab === "chat" || tab === "consults")) tab = "pros";
  applyStaticI18n(lang);
  paintHeroCounts();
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
    sbGet(`conversations?or=(user_a.eq.${uid},user_b.eq.${uid})&order=last_message_at.desc.nullslast&limit=50`).catch(() => [])
  ]);
  pointBalance = typeof bal === "number" ? bal : (parseInt(bal, 10) || 0);
  STORE.consults = Array.isArray(cons) ? cons : [];
  STORE.chats = Array.isArray(rows) ? rows : [];
  await Promise.all([loadUnread(), loadBlocked()]);

  // Resolve counterpart names for both conversations (user_a/user_b) and consultations
  const idSet = new Set();
  STORE.consults.forEach((c) => {
    const other = c.requester_id === uid ? c.recipient_id : c.requester_id;
    if (other) idSet.add(other);
  });
  STORE.chats.forEach((c) => {
    const other = convOtherId(c, uid);
    if (other) idSet.add(other);
  });
  const ids = [...idSet].filter(Boolean);
  if (ids.length) {
    const [memberRows, extraExperts] = await Promise.all([
      sbRpc("get_conversation_counterpart_names", { user_ids: ids }).catch(() => []),
      sbGet(`expert_profiles?id=in.(${ids.map(encodeURIComponent).join(",")})&select=id,display_name,display_name_latin,photo_path,category_labels`).catch(() => [])
    ]);
    const people = { ...(STORE.people || {}) };
    if (Array.isArray(memberRows)) {
      memberRows.forEach((r) => { if (r?.id) people[r.id] = { ...(people[r.id] || {}), ...r }; });
    }
    if (Array.isArray(extraExperts)) {
      extraExperts.forEach((r) => { if (r?.id) people[r.id] = { ...(people[r.id] || {}), ...r }; });
    }
    if (isAdminSession()) {
      const adminUsers = await sbRpc("admin_list_users").catch(() => []);
      if (Array.isArray(adminUsers)) {
        adminUsers.forEach((u) => {
          if (!u?.id) return;
          const nm = u.pro_name || u.account_name || "";
          if (!nm) return;
          const cur = people[u.id] || {};
          if (!cur.display_name) people[u.id] = { ...cur, display_name: nm };
        });
      }
    }
    STORE.people = people;
  }

  const annRows = await sbGet("announcements?order=created_at.desc&limit=5").catch(() => []);
  STORE.announcements = Array.isArray(annRows) ? annRows : [];
  updateBadges();
  document.getElementById("pointChip").textContent = `🪙 ${pointBalance} P`;
}

// 첫 화면 가운데 숫자: 로그인 뒤 탭과 같은 다섯 가지. 못 받은 숫자는 뺀다.
function paintHeroCounts() {
  const el = document.getElementById("heroCountPill");
  const d = COPY[lang];
  if (el && STORE.heroCounts) el.textContent = Object.entries(STORE.heroCounts).filter(([, n]) => typeof n === "number").map(([k, n]) => `${d[k]} ${n}`).join(" · ");
}

async function loadData() {
  let session = getSession();
  document.getElementById("statusText").textContent = COPY[lang].loading;
  try {
    const loadPros = async () => {
      if (session) {
        try { return await sbGet("expert_profiles?listed_in_search=eq.true&order=created_at.desc&limit=200"); }
        catch (e) {
          // Fallback to public pros if token expired/failed so grid is never blank
          return await sbRpc("public_pros").catch(() => []);
        }
      }
      return await sbRpc("public_pros").catch(() => []);
    };
    const [reqCntRpc, pros, hiddenCnt, totalProRpc, adminProsList, students, jobs, events, news] = await Promise.all([
      (session ? Promise.resolve(null) : sbRpc("lesson_request_count").catch(() => null)),
      loadPros(),
      sbRpc("members_only_pro_count").catch(() => 0),
      sbRpc("total_pro_count").catch(() => 0),
      (session && isAdminSession() ? sbRpc("admin_list_pros").catch(() => null) : Promise.resolve(null)),
      (session
        ? sbRpc("get_lesson_requests_v3", {
            p_category: null,
            p_instrument: null,
            p_city: null,
            p_age_group: null,
            p_track: null,
            p_skill_level: null,
            p_language: null,
            p_cefr_level: null,
            p_language_goal: null,
            p_accompaniment_type: null,
            p_open_only: false
          }).catch(() => sbGet("lesson_requests?order=created_at.desc&limit=100").catch(() => []))
        : sbGet("lesson_requests?order=created_at.desc&limit=100").catch(() => [])),
      sbGet("job_posts?status=eq.approved&order=created_at.desc&limit=200&select=id,org_name,title,country,city,description,apply_url,deadline,starts_on,title_i18n,description_i18n").catch(() => []),
      sbGet("music_events?hidden=eq.false&order=created_at.desc&limit=200&select=id,kind,name,name_i18n,organizer,country,city,apply_until,starts_on,details_i18n,url").catch(() => []),
      sbGet("news_items?status=eq.published&order=published_at.desc&limit=200&select=id,kind,country,city,title_i18n,summary_i18n,source_name,source_url,source_date").catch(() => [])
    ]);
    // If refresh cleared dead session inside supabase.js, reflect it cleanly
    session = getSession();
    STORE.pros = prioritizeAndShuffle(Array.isArray(pros) ? pros : []);
    hiddenProCount = typeof hiddenCnt === "number" ? hiddenCnt : (parseInt(hiddenCnt, 10) || 0);
    STORE.students = Array.isArray(students) ? students : [];
    STORE.jobs = Array.isArray(jobs) ? jobs : [];
    STORE.events = Array.isArray(events) ? events : [];
    STORE.news = Array.isArray(news) ? news : [];

    const adminTotalPros = Array.isArray(adminProsList) ? adminProsList.length : 0;
    const rpcTotal = typeof totalProRpc === "number" ? totalProRpc : (parseInt(totalProRpc, 10) || 0);
    const totalPros = rpcTotal > 0 ? rpcTotal : (adminTotalPros > 0 ? adminTotalPros : (session ? STORE.pros.length : (STORE.pros.length + hiddenProCount)));
    document.getElementById("cntPros").textContent = totalPros;
    document.getElementById("cntStudents").textContent = STORE.students.length;
    document.getElementById("cntJobs").textContent = STORE.jobs.length;
    document.getElementById("cntEvents").textContent = STORE.events.length;
    document.getElementById("cntNews").textContent = STORE.news.length;
    STORE.heroCounts = { tabPros: totalPros, tabStudents: session ? STORE.students.length : reqCntRpc, tabJobs: STORE.jobs.length, tabEvents: STORE.events.length, tabNews: STORE.news.length };
    if (session) await loadMemberData();
    syncAuthUI();
    updateCountryOptions();
    render();
  } catch (err) {
    document.getElementById("statusText").textContent = err.message;
  }
}

const FALLBACK_SET = new Set([
  "accordion","bassoon","cello","clarinet","euphonium","flute","guitar","harpsichord",
  "mandolin","oboe","organ","percussion","piano","saxophone","trombone","trumpet",
  "viola","violin","voice","accompanist","ensemble","german","italian","practice-room","theory"
]);
function matchMajorImg(txt) {
  if (/euphonium|유포늄/.test(txt)) return "euphonium";
  if (/mandolin|만돌린/.test(txt)) return "mandolin";
  if (/반주|korrepet|accompan/.test(txt)) return "accompanist";
  if (/gesang|voice|vocal|sopran|tenor|bariton|성악|보컬|sing/.test(txt)) return "voice";
  if (/violin|geige|violine|바이올린/.test(txt)) return "violin";
  if (/viola|bratsche|비올라/.test(txt)) return "viola";
  if (/cello|첼로/.test(txt)) return "cello";
  if (/flute|flöte|플루트|플룻/.test(txt)) return "flute";
  if (/clarinet|klarinette|클라리넷/.test(txt)) return "clarinet";
  if (/oboe|오보에/.test(txt)) return "oboe";
  if (/bassoon|fagott|바순/.test(txt)) return "bassoon";
  if (/guitar|gitarre|기타/.test(txt)) return "guitar";
  if (/trumpet|trompete|트럼펫/.test(txt)) return "trumpet";
  if (/trombone|posaune|트롬본/.test(txt)) return "trombone";
  if (/saxophon|색소폰/.test(txt)) return "saxophone";
  if (/organ|orgel|오르간/.test(txt)) return "organ";
  if (/harpsichord|cembalo|쳄발로/.test(txt)) return "harpsichord";
  if (/accordion|akkordeon|아코디언/.test(txt)) return "accordion";
  if (/percussion|schlagzeug|타악/.test(txt)) return "percussion";
  if (/theory|theorie|작곡|이론/.test(txt)) return "theory";
  if (/room|raum|연습실|studio/.test(txt)) return "practice-room";
  if (/german|deutsch|독일어/.test(txt)) return "german";
  if (/italian|italienisch|이탈리아어/.test(txt)) return "italian";
  if (/ensemble|앙상블|실내악/.test(txt)) return "ensemble";
  if (/piano|klavier|피아노|pianist/.test(txt)) return "piano";
  return "";
}
function fallbackProPhoto(p) {
  const ids = Array.isArray(p.instrument_ids) ? p.instrument_ids : [];
  for (const id of ids) {
    const k = String(id || "").toLowerCase();
    if (FALLBACK_SET.has(k)) return `assets/fallback/${k}.webp`;
  }
  const catHit = matchMajorImg((p.category_labels || []).join(" ").toLowerCase());
  if (catHit) return `assets/fallback/${catHit}.webp`;
  const headHit = matchMajorImg(String(p.headline || "").toLowerCase());
  if (headHit) return `assets/fallback/${headHit}.webp`;
  const bioHit = matchMajorImg(String(p.bio || "").toLowerCase());
  if (bioHit) return `assets/fallback/${bioHit}.webp`;
  return "assets/fallback/instrument.webp";
}

function ytEmbedId(url) {
  if (!url) return "";
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : "";
}

function openProDetail(p) {
  const session = getSession();
  const d = COPY[lang];
  const name = (lang === "ko" ? (p.display_name || p.display_name_latin) : (p.display_name_latin || p.display_name)) || "Musician";
  document.getElementById("dHeadTitle").textContent = name;
  const cats = Array.isArray(p.category_labels) ? p.category_labels : [];
  const loc = [p.country, p.postal_code].filter(Boolean).join(" · ");
  const ytId = ytEmbedId(p.youtube_url);
  const ytEmbedHtml = ytId
    ? `<div id="ytWrap" style="position:relative;margin-top:16px;aspect-ratio:16/9;background:#120E0C;border-radius:12px;overflow:hidden;cursor:pointer;" data-yt-id="${esc(ytId)}">
        <img src="https://i.ytimg.com/vi/${esc(ytId)}/hqdefault.jpg" alt="Performance preview" style="width:100%;height:100%;object-fit:cover;display:block;filter:brightness(0.86);" />
        <button type="button" id="ytPlayBtn" aria-label="Play" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:62px;height:62px;border-radius:50%;border:0;background:rgba(107,29,42,0.92);color:#FFFFFF;font-size:1.35rem;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,0.42);">▶</button>
      </div>
      <div style="font-size:0.74rem;color:var(--muted);margin-top:6px;">${esc(lang === "ko" ? "외부 이탈 방지를 위해 welegato 안에서만 재생돼요." : "Plays directly inside welegato.")}</div>`
    : "";
  const verifiedLabel = p.verified_method === "documents"
    ? (lang === "ko" ? "서류 심사 인증" : lang === "en" ? "Verified by documents" : "Durch Dokumente geprüft")
    : (lang === "ko" ? "관리자 직접 확인" : lang === "en" ? "Verified by admin" : "Vom Team geprüft");
  const verifiedDetail = p.verified_method === "documents"
    ? (lang === "ko" ? "학위증·경력 증명 서류를 제출해 심사를 통과한 프로필이에요." : lang === "en" ? "Credentials and certificates were submitted and approved." : "Nachweise wurden eingereicht und erfolgreich geprüft.")
    : (lang === "ko" ? "welegato 관리자가 직접 경력과 활동을 확인해 인증한 프로필이에요." : lang === "en" ? "Personally reviewed and confirmed by the welegato team." : "Persönlich vom welegato-Team geprüft und bestätigt.");
  document.getElementById("detailBody").innerHTML = `
    <div class="pro-2col">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <h2 class="serif" style="margin:0;font-size:1.85rem;line-height:1.12;">${esc(name)}</h2>
          ${p.is_partner ? `<span class="tag" style="background:var(--wine);color:#FFF8EE;">✓ ${esc(lang === "ko" ? "제휴" : "Partner")}</span>` : ""}
          ${p.is_verified ? `<button type="button" id="verInfoBtn" class="tag press" style="border:0;cursor:pointer;background:var(--gold-soft);color:#6B4F1F;">✓ ${esc(String(d.verified || "").replace(/^[✓\s]+/, ""))} ⓘ</button>` : ""}
        </div>
        ${p.is_verified ? `<div id="verInfoBox" style="display:none;margin:8px 0 12px;padding:12px 14px;border:1px solid rgba(176,141,87,0.45);border-radius:10px;background:var(--gold-soft);font-size:0.84rem;color:#533D16;">
          <strong style="display:block;margin-bottom:3px;">${esc(verifiedLabel)}</strong>
          <span>${esc(verifiedDetail)}</span>
        </div>` : ""}
        ${p.headline ? `<div id="proHeadline" style="font-size:1.02rem;font-weight:650;color:var(--ink);margin-bottom:6px;">${esc(p.headline)}</div>` : ""}
        <div class="pro-facts">
          <div>📍 ${esc(loc || (lang === "ko" ? "유럽 · 한국" : "Europe & South Korea"))}</div>
          <div>🎵 ${esc(cats.slice(0, 2).join(", ") || (lang === "ko" ? "클래식 음악" : "Classical music"))}</div>
          <div>🌐 ${esc(lang === "ko" ? "8개 언어 자동 번역" : "8-language translation")}</div>
          <div>✓ ${esc(p.is_verified ? verifiedLabel : (lang === "ko" ? "공개 프로필" : "Public profile"))}</div>
        </div>
        ${(() => {
          const placeLabels = {
            student_home: lang === "ko" ? "방문 레슨(학생 집)" : lang === "en" ? "Student's home" : "Beim Schüler",
            teacher_place: lang === "ko" ? "선생님 레슨실" : lang === "en" ? "Teacher's studio" : "Im Studio",
            online: lang === "ko" ? "온라인 레슨" : lang === "en" ? "Online lessons" : "Online"
          };
          const langLabels = { ko: "한국어", de: "Deutsch", en: "English", it: "Italiano", fr: "Français", es: "Español", zh: "中文", ru: "Русский", ja: "日本語" };
          const places = Array.isArray(p.lesson_places) ? p.lesson_places.map((c) => placeLabels[c]).filter(Boolean) : [];
          const langs = Array.isArray(p.lesson_languages) ? p.lesson_languages.map((c) => langLabels[c] || c).filter(Boolean) : [];
          const chipStyle = "display:inline-flex;align-items:center;padding:5px 11px;border-radius:999px;border:1px solid var(--line);background:var(--surface);font-size:0.78rem;color:var(--ink);font-weight:500;";
          let html = "";
          if (places.length) html += `<div style="margin-top:12px;"><div style="font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:6px;">${esc(lang === "ko" ? "레슨 장소" : lang === "en" ? "Lesson location" : "Unterrichtsort")}</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${places.map((x) => `<span style="${chipStyle}">${esc(x)}</span>`).join("")}</div></div>`;
          if (langs.length) html += `<div style="margin-top:12px;"><div style="font-size:0.78rem;font-weight:700;color:var(--muted);margin-bottom:6px;">${esc(lang === "ko" ? "레슨 가능한 언어" : lang === "en" ? "Teaching languages" : "Unterrichtssprachen")}</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${langs.map((x) => `<span style="${chipStyle}">${esc(x)}</span>`).join("")}</div></div>`;
          return html;
        })()}
        <div id="proBio" class="d-bio">${esc(p.bio || "")}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          ${p.bio ? `<button type="button" id="trBioBtn" class="btn btn-outline press" style="padding:6px 12px;font-size:0.78rem;">🌐 ${esc(lang === "ko" ? "내 언어로 번역 (AI)" : lang === "en" ? "Translate bio (AI)" : "Profil übersetzen (KI)")}</button>` : ""}
        </div>
        ${ytEmbedHtml}
      </div>
      <aside class="pro-sticky">
        <img id="proZoomImg" src="${esc(p.photo_path || fallbackProPhoto(p))}" alt="${esc(name)}" title="${esc(lang === "ko" ? "클릭해 크게 보기" : "Click to enlarge")}" draggable="false" oncontextmenu="return false" style="cursor:zoom-in;-webkit-user-drag:none;-webkit-touch-callout:none;user-select:none;" onerror="this.onerror=null;this.src='${esc(fallbackProPhoto(p))}'" />
        <strong style="display:block;font-size:1.12rem;margin-bottom:2px;">${esc(name)}</strong>
        <span style="display:block;font-size:0.8rem;color:var(--muted);margin-bottom:12px;">${esc(loc)}</span>
        <div id="stickyCtaBox"></div>
        <span style="display:block;font-size:0.75rem;color:var(--muted);margin-top:8px;">${esc(lang === "ko" ? "학생 무료 · 부담 없이 문의" : "Free for students")}</span>
      </aside>
    </div>
  `;
  const zoomImg = document.getElementById("proZoomImg");
  if (zoomImg) {
    zoomImg.addEventListener("click", () => {
      const ov = document.createElement("div");
      ov.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(12,10,9,0.92);display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out;";
      ov.innerHTML = `<button type="button" aria-label="Close" style="position:absolute;top:18px;right:18px;z-index:2;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,0.35);background:rgba(0,0,0,0.45);color:#FFFFFF;font-size:1.4rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">×</button><div style="position:relative;display:inline-block;" oncontextmenu="return false"><img src="${esc(zoomImg.currentSrc || zoomImg.src)}" alt="${esc(name)}" draggable="false" oncontextmenu="return false" style="max-width:94vw;max-height:90vh;object-fit:contain;border-radius:12px;box-shadow:0 24px 60px rgba(0,0,0,0.55);-webkit-user-drag:none;-webkit-touch-callout:none;user-select:none;pointer-events:none;display:block;" /><div style="position:absolute;inset:0;z-index:1;"></div></div>`;
      const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); };
      const onKey = (e) => { if (e.key === "Escape") close(); };
      ov.addEventListener("click", close);
      document.addEventListener("keydown", onKey);
      document.body.appendChild(ov);
    });
  }
  const ytWrap = document.getElementById("ytWrap");
  if (ytWrap) {
    ytWrap.addEventListener("click", () => {
      const id = ytWrap.getAttribute("data-yt-id");
      if (!id || ytWrap.dataset.playing) return;
      ytWrap.dataset.playing = "1";
      ytWrap.style.cursor = "default";
      ytWrap.innerHTML = `
        <iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0" title="Performance video" frameborder="0" sandbox="allow-scripts allow-same-origin allow-presentation" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" style="width:100%;height:100%;border:0;"></iframe>
        <div aria-hidden="true" style="position:absolute;top:0;left:0;right:0;height:52px;background:transparent;z-index:2;"></div>
        <div aria-hidden="true" style="position:absolute;bottom:0;right:0;width:142px;height:44px;background:transparent;z-index:2;"></div>
        <div aria-hidden="true" style="position:absolute;bottom:0;left:0;width:58px;height:44px;background:transparent;z-index:2;"></div>`;
    });
  }
  const verBtn = document.getElementById("verInfoBtn");
  const verBox = document.getElementById("verInfoBox");
  if (verBtn && verBox) verBtn.addEventListener("click", () => { verBox.style.display = verBox.style.display === "none" ? "block" : "none"; });
  const trBtn = document.getElementById("trBioBtn");
  const origBio = p.bio || "";
  const origHeadline = p.headline || "";
  let trBio = "";
  let trHeadline = "";
  let showingOrig = false;
  const runAutoTr = async () => {
    if (!origBio && !origHeadline) return;
    if (trBtn) { trBtn.disabled = true; trBtn.textContent = lang === "ko" ? "번역 중…" : "Translating…"; }
    const [bRes, hRes] = await Promise.all([
      origBio ? sbFn("translate-bio", { kind: "expert", id: p.id, lang, field: "bio" }).catch(() => null) : Promise.resolve(null),
      origHeadline ? sbFn("translate-bio", { kind: "expert", id: p.id, lang, field: "headline" }).catch(() => null) : Promise.resolve(null)
    ]);
    if (bRes?.ok && bRes.data?.translation && bRes.data.translation !== origBio) trBio = bRes.data.translation;
    if (hRes?.ok && hRes.data?.translation && hRes.data.translation !== origHeadline) trHeadline = hRes.data.translation;
    const bioEl = document.getElementById("proBio");
    const hdEl = document.getElementById("proHeadline");
    if (trBio && bioEl) bioEl.textContent = trBio;
    if (trHeadline && hdEl) hdEl.textContent = trHeadline;
    if (trBtn) {
      if (trBio || trHeadline) {
        trBtn.disabled = false;
        trBtn.textContent = lang === "ko" ? "원문 보기" : "Show original";
      } else {
        trBtn.style.display = "none";
      }
    }
  };
  if (trBtn) trBtn.addEventListener("click", () => {
    showingOrig = !showingOrig;
    const bioEl = document.getElementById("proBio");
    const hdEl = document.getElementById("proHeadline");
    if (bioEl) bioEl.textContent = showingOrig ? origBio : (trBio || origBio);
    if (hdEl) hdEl.textContent = showingOrig ? origHeadline : (trHeadline || origHeadline);
    trBtn.textContent = showingOrig
      ? (lang === "ko" ? "번역 보기" : "Show translation")
      : (lang === "ko" ? "원문 보기" : "Show original");
  });
  if (origBio || origHeadline) runAutoTr();
  const foot = document.getElementById("detailFoot");
  foot.innerHTML = session && p.id !== session.user?.id
    ? `<button type="button" class="wl-safety-link" id="proSafetyBtn">${esc(safetyText(lang).report)} · ${esc(isBlocked(p.id) ? safetyText(lang).unblock : safetyText(lang).block)}</button>` : "";
  document.getElementById("proSafetyBtn")?.addEventListener("click", () => {
    openSafetyMenu({ userId: p.id, name, context: "profile", lang, onChange: () => { closeDetail(); render(); } });
  });
  const cta = document.getElementById("stickyCtaBox");
  if (session) {
    cta.innerHTML = `<button class="btn btn-wine press" type="button" id="startChatBtn" style="width:100%;">${esc(lang === "ko" ? "상담 요청하기 →" : lang === "en" ? "Request consultation →" : "Anfrage senden →")}</button>`;
    document.getElementById("startChatBtn").addEventListener("click", async () => {
      const btn = document.getElementById("startChatBtn");
      btn.disabled = true;
      const convId = await sbRpc("find_conversation_with", { other_user: p.id }).catch(() => null);
      if (convId) {
        await loadMemberData();
        openChatThread({ convId, title: name, lang, loadingText: d.loading, chatPh: d.chatPh, chatSend: d.chatSend, chatEmpty: d.chatEmpty, openDetail });
        return;
      }
      cta.innerHTML = `<form id="consultReqForm" style="display:flex;flex-direction:column;gap:8px;width:100%;text-align:left;">
        <textarea id="consultMsg" rows="3" required placeholder="${esc(lang === "ko" ? "첫 인사·원하는 수업/일정 등을 간단히 적어 주세요" : lang === "en" ? "Introduce yourself..." : "Kurze Nachricht...")}" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:9px 11px;font-family:inherit;font-size:0.86rem;outline:none;"></textarea>
        <button class="btn btn-wine press" type="submit" style="width:100%;">${esc(lang === "ko" ? "상담 요청 보내기" : lang === "en" ? "Send request" : "Anfrage senden")}</button>
      </form>`;
      document.getElementById("consultReqForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = document.getElementById("consultMsg").value.trim();
        if (!msg || !await ensurePhoneVerified(lang, "consultation")) return;
        try {
          await sbRpc("request_consultation", { recipient: p.id, message: msg, as_pro: false });
          await loadMemberData();
          cta.innerHTML = `<div style="width:100%;text-align:center;color:var(--green);font-weight:700;padding:6px 0;">✓ ${esc(lang === "ko" ? "상담 요청을 보냈어요!" : lang === "en" ? "Request sent!" : "Anfrage gesendet!")}</div>`;
        } catch (err) { alert(err.message); }
      });
    });
  } else {
    cta.innerHTML = `<button class="btn btn-wine press" type="button" id="detailAuthBtn" style="width:100%;">${esc(lang === "ko" ? "상담 요청하기 →" : lang === "en" ? "Request lesson →" : "Unterricht anfragen →")}</button>`;
    document.getElementById("detailAuthBtn").addEventListener("click", () => { closeDetail(); openAuthModal(lang, onSignedIn, "login", p); });
  }
  openDetail();
}

function openPostRequestSheet() {
  if (!getSession()) { openAuthModal(lang, onSignedIn); return; }
  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "찾아요 글 올리기" : lang === "en" ? "Post a lesson request" : "Anfrage veröffentlichen";
  document.getElementById("detailBody").innerHTML = `
    <p style="font-size:0.86rem;color:var(--ink-soft);margin:0 0 14px;">${esc(lang === "ko" ? "어떤 선생님·반주자·레슨을 찾는지 올리면 선생님·연주자가 먼저 연락해요." : lang === "en" ? "Describe what you need and teachers will reach out to you." : "Beschreibe, wen du suchst — Lehrkräfte melden sich direkt bei dir.")}</p>
    <form id="newLessonReqForm">
      <div class="field">
        <label>${esc(lang === "ko" ? "분야" : lang === "en" ? "Category" : "Bereich")}</label>
        <select id="lrCat">
          <option value="vocal">${esc(lang === "ko" ? "성악 레슨" : "Voice")}</option>
          <option value="instrument">${esc(lang === "ko" ? "악기 레슨" : "Instrument")}</option>
          <option value="accompaniment">${esc(lang === "ko" ? "반주·오페라 코칭" : "Accompaniment / Coaching")}</option>
          <option value="theory">${esc(lang === "ko" ? "음악이론" : "Music theory")}</option>
          <option value="performance">${esc(lang === "ko" ? "연주자·앙상블" : "Performance / Ensemble")}</option>
          <option value="german">${esc(lang === "ko" ? "독일어 과외" : "German")}</option>
          <option value="italian">${esc(lang === "ko" ? "이탈리아어" : "Italian")}</option>
          <option value="practice_room">${esc(lang === "ko" ? "연습실" : "Practice room")}</option>
        </select>
      </div>
      <div class="field"><label>${esc(lang === "ko" ? "도시 (예: Düsseldorf, Seoul)" : "City")}</label><input id="lrCity" type="text" placeholder="Düsseldorf" /></div>
      <label style="display:flex;gap:8px;align-items:center;font-size:0.84rem;margin-bottom:12px;"><input id="lrOnline" type="checkbox" /> ${esc(lang === "ko" ? "온라인 레슨 가능" : "Online possible")}</label>
      <div class="field"><label>${esc(lang === "ko" ? "찾는 내용" : "Details")}</label><textarea id="lrMsg" rows="4" required placeholder="${esc(lang === "ko" ? "원하는 악기, 수준, 희망 일정/지역을 적어 주세요." : "Describe instrument, level, schedule...")}"></textarea></div>
      <div class="err-msg" id="lrErr"></div>
      <button class="btn btn-wine press" type="submit" style="width:100%;padding:12px;">${esc(lang === "ko" ? "글 올리기" : "Post request")}</button>
    </form>`;
  document.getElementById("detailFoot").innerHTML = "";
  openDetail();
  document.getElementById("newLessonReqForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("lrErr");
    errEl.textContent = "";
    const city = document.getElementById("lrCity").value.trim();
    if (!await ensurePhoneVerified(lang, "lesson")) return;
    try {
      await sbPost("lesson_requests", {
        user_id: getSession().user.id,
        category: document.getElementById("lrCat").value,
        city: city || null,
        country: city ? (PREFERRED_COUNTRY || "DE") : null,
        online_ok: document.getElementById("lrOnline").checked,
        message: document.getElementById("lrMsg").value.trim(),
        status: "open"
      });
      closeDetail();
      await loadData();
      tab = "students";
      document.querySelectorAll(".m-tab").forEach((x) => x.setAttribute("aria-selected", x.dataset.tab === "students" ? "true" : "false"));
      render();
    } catch (err) {
      errEl.textContent = err.detail || err.message;
    }
  });
}

function openProContactStudentSheet(s) {
  if (!getSession()) { openAuthModal(lang, onSignedIn); return; }
  document.getElementById("dHeadTitle").textContent = s.display_name || (lang === "ko" ? "연락하기" : "Contact");
  document.getElementById("detailBody").innerHTML = `
    <div style="background:var(--gold-soft);border:1px solid rgba(176,141,87,0.4);border-radius:12px;padding:10px 12px;font-size:0.82rem;color:#6B4F1F;margin-bottom:12px;">
      ${esc(lang === "ko" ? "먼저 연락하면 20포인트가 쓰여요. 거절되거나 48시간 안에 답이 없으면 돌려드려요." : lang === "en" ? "Reaching out uses 20 points. Refunded if declined or unanswered within 48h." : "Erste Nachricht kostet 20 Punkte. Rückerstattung bei Ablehnung oder nach 48h.")}
    </div>
    <form id="proToStudentForm">
      <div class="field"><label>${esc(lang === "ko" ? "제안 메시지" : "Message")}</label><textarea id="ptsMsg" rows="4" required placeholder="${esc(lang === "ko" ? "경력, 가능 시간, 수업 방식 등을 간단히 적어 주세요." : "Share your experience and availability...")}"></textarea></div>
      <div class="err-msg" id="ptsErr"></div>
      <button class="btn btn-wine press" type="submit" style="width:100%;padding:12px;">${esc(lang === "ko" ? "연락 보내기 (20P)" : "Send (20P)")}</button>
    </form>`;
  document.getElementById("detailFoot").innerHTML = "";
  openDetail();
  document.getElementById("proToStudentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!await ensurePhoneVerified(lang, "consultation")) return;
    try {
      await sbRpc("request_consultation", { recipient: s.user_id, message: document.getElementById("ptsMsg").value.trim(), as_pro: true });
      await loadMemberData();
      document.getElementById("detailBody").innerHTML = `<div class="empty" style="color:var(--green);font-weight:700;">✓ ${esc(lang === "ko" ? "연락을 보냈어요! 상담 요청 탭에서 확인하세요." : "Sent! Check the Requests tab.")}</div>`;
    } catch (err) {
      document.getElementById("ptsErr").textContent = err.message;
    }
  });
}

// 채팅·상담 위 요약 칸. 공지가 없을 때도 나와야 한다.
function renderSummaryBar() {
  const isChatOrConsult = Boolean(getSession()) && (tab === "chat" || tab === "consults");
  const locEl = document.getElementById("locChip");
  if (locEl) locEl.style.display = (isChatOrConsult || tab === "favs") ? "none" : "";

  const searchFormEl = document.getElementById("searchForm");
  const quickCatsEl = document.getElementById("quickCats");
  let sumBar = document.getElementById("wlChatSummaryBar");
  if (isChatOrConsult && searchFormEl && searchFormEl.parentNode) {
    searchFormEl.style.display = "none";
    if (quickCatsEl) quickCatsEl.style.display = "none";
    if (!sumBar) {
      sumBar = document.createElement("div");
      sumBar.id = "wlChatSummaryBar";
      sumBar.className = "chat-summary-bar";
      searchFormEl.parentNode.insertBefore(sumBar, searchFormEl);
    }
    const uid = getSession()?.user?.id;
    const unreadCnt = unreadTotal();
    const consCnt = (STORE.consults || []).length;
    const trOn = window.__wlChatShowTr !== false;
    const goTab = tab === "chat" ? "consults" : "chat";
    const goLabel = tab === "chat"
      ? (lang === "ko" ? `상담 요청 보기 (${consCnt}) →` : `Consults (${consCnt}) →`)
      : (lang === "ko" ? `채팅 보기 →` : `Open chat →`);
    sumBar.style.display = "flex";
    sumBar.style.flexDirection = "column";
    sumBar.style.alignItems = "stretch";
    sumBar.style.gap = "8px";
    sumBar.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;min-width:0;">
        <span style="font-size:0.88rem;color:var(--ink);"><strong>${esc(lang === "ko" ? "상담 요청" : "Consults")} ${consCnt}</strong></span>
        <span style="color:#DDD3C5;">·</span>
        <span style="font-size:0.88rem;color:var(--ink);"><strong>${esc(lang === "ko" ? "안 읽은 메시지" : "Unread")} <span id="sumUnread">${unreadCnt}</span></strong></span>
        <button type="button" id="sumTrToggle" class="press" style="display:inline-flex;align-items:center;gap:5px;padding:3px 11px;border-radius:999px;font-size:0.75rem;font-weight:600;cursor:pointer;font-family:inherit;background:${trOn ? "#F4E7E9" : "#F3EFE8"};color:${trOn ? "#6B1D2A" : "var(--muted)"};border:1px solid ${trOn ? "#E3C7CC" : "#E5DCCE"};">文A ${esc(lang === "ko" ? (trOn ? "자동 번역 ON" : "자동 번역 OFF") : (trOn ? "Auto-translate ON" : "Auto-translate OFF"))}</button>
      </div>
      <button type="button" class="btn btn-wine press" id="sumGoBtn" style="padding:9px 18px;font-size:0.83rem;border-radius:999px;flex:0 0 auto;white-space:nowrap;">${esc(goLabel)}</button>
    </div>
    <div style="font-size:0.74rem;color:var(--muted);padding-top:6px;border-top:1px solid #F0EAE0;">${esc(lang === "ko" ? "위레가토는 레슨비를 중개하지 않아요. 직거래 송금·선입금·개인정보 요구 시 사기에 유의해 주세요." : lang === "en" ? "welegato does not process lesson fees. Please watch out for scams when sending direct payments or personal info." : "welegato vermittelt keine Unterrichtsgebühren. Bitte achten Sie bei Direktzahlungen und persönlichen Daten auf Betrugsversuche.")}</div>`;
    document.getElementById("sumTrToggle")?.addEventListener("click", () => {
      window.__wlChatShowTr = !(window.__wlChatShowTr !== false);
      render();
    });
    document.getElementById("sumGoBtn")?.addEventListener("click", () => {
      tab = goTab;
      render();
    });
  } else {
    if (sumBar) sumBar.style.display = "none";
    if (searchFormEl && tab !== "favs") searchFormEl.style.display = "";
    if (quickCatsEl) quickCatsEl.style.display = tab === "pros" ? "flex" : "none";
  }
}

function renderNoticeBar() {
  renderSummaryBar();
  // 공지가 없어도 휴대폰 채팅 화면(목록/대화방 전환)은 켜져야 한다.
  document.body.classList.toggle("is-chat-tab", Boolean(getSession()) && tab === "chat");
  let bar = document.getElementById("wlNoticeBar");
  const list = STORE.announcements || [];
  if (!getSession() || !list.length) {
    if (bar) bar.remove();
    return;
  }
  const latest = list[0];
  const title = typeof latest.title === "object" && latest.title
    ? pickI18n(latest.title, lang, "")
    : pickI18n(latest.title_i18n, lang, latest.title || "");
  if (!title) { if (bar) bar.remove(); return; }
  if (!bar) {
    bar = document.createElement("button");
    bar.id = "wlNoticeBar";
    bar.type = "button";
    bar.className = "press";
    bar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:0 0 14px;padding:10px 16px;border:1px solid #E9E0D1;border-radius:12px;background:#FCF9F4;color:var(--ink);font-family:inherit;font-size:0.84rem;text-align:left;cursor:pointer;";
    const anchor = document.getElementById("activeFilters") || document.getElementById("results");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor);
    bar.addEventListener("click", () => {
      document.getElementById("dHeadTitle").textContent = lang === "ko" ? "공지사항" : lang === "en" ? "Announcements" : "Ankündigungen";
      document.getElementById("detailBody").innerHTML = (STORE.announcements || []).map((a) => {
        const t = typeof a.title === "object" && a.title ? pickI18n(a.title, lang, "") : pickI18n(a.title_i18n, lang, a.title || "");
        const b = typeof a.body === "object" && a.body ? pickI18n(a.body, lang, "") : pickI18n(a.body_i18n, lang, a.body || "");
        return `<div style="border:1px solid var(--line);border-radius:12px;padding:13px 15px;background:var(--paper);margin-bottom:8px;">
          <strong style="display:block;font-size:0.92rem;margin-bottom:4px;">${esc(t)}</strong>
          <div style="font-size:0.84rem;color:var(--ink-soft);line-height:1.5;white-space:pre-line;">${esc(b)}</div>
        </div>`;
      }).join("");
      document.getElementById("detailFoot").innerHTML = "";
      openDetail();
    });
  }
  bar.classList.toggle("is-narrow", tab === "chat" || tab === "consults");
  bar.innerHTML = `<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📢 <strong style="font-weight:600;color:#6B1D2A;margin-right:6px;">${esc(lang === "ko" ? "공지" : "Notice")}</strong>${esc(title)}</span><span style="flex:0 0 auto;font-size:0.78rem;color:var(--muted);">${esc(lang === "ko" ? `전체 ${list.length} →` : `All ${list.length} →`)}</span>`;
}

function renderPortalStrip() {
  const g = document.getElementById("portalGrid");
  if (!g) return;
  const col = (kicker, title, items, targetTab, getTitle, getMeta) => `
    <div style="border:1px solid var(--line);border-radius:14px;padding:18px;background:#FFFFFF;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;">
        <div>
          <span style="display:block;font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--wine);">${esc(kicker)}</span>
          <strong style="font-size:1.06rem;color:var(--ink);">${esc(title)}</strong>
        </div>
        <button type="button" data-pjump="${esc(targetTab)}" style="border:0;background:transparent;color:var(--wine);font-size:0.78rem;font-weight:600;cursor:pointer;padding:0;">${esc(lang === "ko" ? "전체 보기 →" : "All →")}</button>
      </div>
      <div style="display:grid;gap:10px;flex:1;">
        ${items.slice(0, 5).map((r) => `<button type="button" data-pjump="${esc(targetTab)}" class="press" style="text-align:left;border:0;border-top:1px solid var(--line);background:transparent;padding:10px 0 0;cursor:pointer;font-family:inherit;">
          <strong style="display:block;font-size:0.88rem;line-height:1.35;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(getTitle(r))}</strong>
          <span style="display:block;font-size:0.75rem;color:var(--muted);margin-top:3px;">${esc(getMeta(r))}</span>
        </button>`).join("") || `<div style="font-size:0.82rem;color:var(--muted);padding:12px 0;">—</div>`}
      </div>
    </div>`;
  const d = COPY[lang] || COPY.de;
  g.innerHTML =
    col("Auditions & Jobs", d.portalJobs || "Vorsingen & Jobs", STORE.jobs || [], "jobs",
      (j) => pickI18n(j.title_i18n, lang, j.title) || j.organization || "Job",
      (j) => [j.country, j.organization, j.deadline ? `~${String(j.deadline).slice(0, 10)}` : ""].filter(Boolean).join(" · ")) +
    col("Events & Competitions", d.portalEvents || "Wettbewerbe & Termine", STORE.events || [], "events",
      (ev) => pickI18n(ev.title_i18n, lang, ev.title) || ev.name || "Event",
      (ev) => [ev.country, ev.city, ev.start_date ? String(ev.start_date).slice(0, 10) : ""].filter(Boolean).join(" · ")) +
    col("Classical News", d.portalNews || "Klassik-News", STORE.news || [], "news",
      (n) => pickI18n(n.title_i18n, lang, n.title) || "News",
      (n) => [n.source, n.published_at ? String(n.published_at).slice(0, 10) : ""].filter(Boolean).join(" · "));
  g.querySelectorAll("[data-pjump]").forEach((b) => b.addEventListener("click", () => jumpTab(b.dataset.pjump)));
}

function render() {
  const session = getSession();
  const d = COPY[lang];
  renderNoticeBar();
  const q = document.getElementById("qInput").value.trim().toLowerCase();
  const country = document.getElementById("countrySelect").value;
  const extra = document.getElementById("extraSelect").value;
  const box = document.getElementById("results");
  document.getElementById("navFavCnt").textContent = String(favIds.size);
  document.getElementById("searchForm").style.display = (tab === "chat" || tab === "consults" || tab === "favs") ? "none" : "grid";
  document.getElementById("quickCats").style.display = (tab === "pros") ? "flex" : "none";
  const afEl = document.getElementById("activeFilters");
  if (afEl) {
    const chips = [];
    if (tab !== "chat" && tab !== "consults" && tab !== "favs") {
      if (q) chips.push(`<button type="button" class="active-chip" data-clr="q">${esc(q)} ×</button>`);
      if (country !== "ALL") chips.push(`<button type="button" class="active-chip" data-clr="c">${esc(country)} ×</button>`);
      if (extra !== "ALL") chips.push(`<button type="button" class="active-chip" data-clr="e">${esc(extra === "ONLINE" ? "Online" : d.optVerified)} ×</button>`);
    }
    afEl.innerHTML = chips.join("");
    afEl.querySelectorAll("[data-clr]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.clr === "q") document.getElementById("qInput").value = "";
      if (b.dataset.clr === "c") document.getElementById("countrySelect").value = "ALL";
      if (b.dataset.clr === "e") document.getElementById("extraSelect").value = "ALL";
      render();
    }));
  }
  const sb = document.querySelector(".status-bar");
  if (sb) sb.style.display = session ? "none" : "flex";
  document.getElementById("authStateHint").textContent = session ? "" : d.guestHint;
  document.getElementById("locChip").textContent = d.locLabel(PREFERRED_COUNTRY || "Global");

  const kw = document.getElementById("kickerWs");
  const kh = document.getElementById("kickerHow");
  const kt = document.getElementById("kickerTr");
  if (kw) kw.textContent = lang === "ko" ? "유럽 · 한국 클래식 디렉토리" : lang === "en" ? "Classical Directory" : "Klassik-Verzeichnis";
  if (kh) kh.textContent = lang === "ko" ? "이용 방법" : lang === "en" ? "How it works" : "So funktioniert's";
  if (kt) kt.textContent = lang === "ko" ? "8개 언어 · AI 자동 번역" : lang === "en" ? "8 Languages · AI Translation" : "8 Sprachen · KI-Übersetzung";
  const stEl = document.getElementById("cntStudents");
  if (stEl) stEl.textContent = session ? String(STORE.students.length) : "🔒";
  if (tab === "consults") {
    box.className = "chat-list";
    document.getElementById("statusText").textContent = d.results(STORE.consults.length);
    if (!STORE.consults.length) { box.innerHTML = `<div class="empty">${esc(lang === "ko" ? "아직 상담 요청이 없어요." : "No requests yet.")}</div>`; return; }
    const uid = session?.user?.id;
    const cMap = {
      de: { acc: "Angenommen", dec: "Abgelehnt", can: "Storniert", inc: "Eingegangen", snt: "Gesendet", open: "Chat öffnen", ok: "Annehmen (Punkte)", no: "Ablehnen", cancel: "Abbrechen" },
      ko: { acc: "수락됨", dec: "거절됨", can: "취소됨", inc: "받은 요청", snt: "보낸 요청", open: "채팅방 열기", ok: "수락 (포인트 차감)", no: "거절", cancel: "요청 취소" },
      en: { acc: "Accepted", dec: "Declined", can: "Canceled", inc: "Incoming", snt: "Sent", open: "Open chat", ok: "Accept (uses points)", no: "Decline", cancel: "Cancel" },
      it: { acc: "Accettato", dec: "Rifiutato", can: "Annullato", inc: "Ricevuta", snt: "Inviata", open: "Apri chat", ok: "Accetta (punti)", no: "Rifiuta", cancel: "Annulla" },
      fr: { acc: "Accepté", dec: "Refusé", can: "Annulé", inc: "Reçue", snt: "Envoyée", open: "Ouvrir le chat", ok: "Accepter (points)", no: "Refuser", cancel: "Annuler" },
      es: { acc: "Aceptado", dec: "Rechazado", can: "Cancelado", inc: "Recibida", snt: "Enviada", open: "Abrir chat", ok: "Aceptar (puntos)", no: "Rechazar", cancel: "Cancelar" },
      zh: { acc: "已接受", dec: "已拒绝", can: "已取消", inc: "收到请求", snt: "已发送", open: "打开聊天", ok: "接受（扣除积分）", no: "拒绝", cancel: "取消请求" },
      ru: { acc: "Принято", dec: "Отклонено", can: "Отменено", inc: "Входящий", snt: "Отправленный", open: "Открыть чат", ok: "Принять (баллы)", no: "Отклонить", cancel: "Отменить" }
    };
    const cm = cMap[lang] || cMap.de;
    box.innerHTML = STORE.consults.map((c) => {
      const incoming = c.recipient_id === uid;
      const otherId = incoming ? c.requester_id : c.recipient_id;
      const otherName = resolvePersonName(otherId, c.requester_name || "");
      const st = c.status || "pending";
      const stLabel = st === "accepted" ? cm.acc : st === "declined" ? cm.dec : st === "canceled" ? cm.can : (incoming ? cm.inc : cm.snt);
      let actions = "";
      if (st === "pending" && incoming) {
        actions = `<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <button class="btn btn-wine press" type="button" data-resp-id="${esc(c.id)}" data-accept="true" data-other-name="${esc(otherName)}" style="padding:7px 14px;font-size:0.8rem;">${esc(cm.ok)}</button>
          <button class="btn btn-outline press" type="button" data-resp-id="${esc(c.id)}" data-accept="false" style="padding:7px 14px;font-size:0.8rem;">${esc(cm.no)}</button>
        </div>`;
      } else if (st === "pending" && !incoming) {
        actions = `<div style="margin-top:10px;"><button class="btn btn-outline press" type="button" data-cancel-id="${esc(c.id)}" style="padding:7px 14px;font-size:0.8rem;">${esc(cm.cancel)}</button></div>`;
      } else if (st === "accepted" && c.conversation_id) {
        actions = `<div style="margin-top:10px;"><button class="btn btn-wine press" type="button" data-open-conv="${esc(c.conversation_id)}" data-other-name="${esc(otherName)}" style="padding:7px 14px;font-size:0.8rem;">💬 ${esc(cm.open)}</button></div>`;
      }
      return `<div class="row-card" style="cursor:default;border:1px solid var(--line);border-radius:14px;padding:18px 20px;background:#FFFFFF;box-shadow:0 2px 10px rgba(0,0,0,0.03);margin-bottom:10px;"><div class="row-meta" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;"><span style="background:var(--wine-soft);color:var(--wine);padding:3px 9px;border-radius:999px;font-weight:700;font-size:0.74rem;">${esc(stLabel)}</span>${otherName ? `<strong style="font-size:0.9rem;color:var(--ink);">${esc(otherName)}</strong>` : ""}<span class="muted" style="margin-left:auto;">${esc(`${listTime(c.created_at)}`)}</span>${incoming && otherId ? `<button type="button" class="sc-icon-btn" data-safety-id="${esc(c.id)}" data-safety-user="${esc(otherId)}" data-safety-name="${esc(otherName || (lang === "ko" ? "회원" : lang === "en" ? "Member" : "Mitglied"))}" title="${esc(safetyText(lang).menu)}" aria-label="${esc(safetyText(lang).menu)}">⋯</button>` : ""}</div><p class="row-desc" style="-webkit-line-clamp:4;color:var(--ink);margin:10px 0 0;font-size:0.92rem;line-height:1.5;">${esc(c.message || "")}</p>${actions}</div>`;
    }).join("");
    box.querySelectorAll("[data-resp-id]").forEach((btn) => btn.addEventListener("click", async () => {
      btn.disabled = true;
      try {
        const convId = await sbRpc("respond_consultation", { consultation_id: btn.dataset.respId, accept: btn.dataset.accept === "true" });
        await loadMemberData();
        if (convId) {
          window.__wlActiveConvId = convId;
          window.__wlRoomOpen = true;
          tabBeforeChat = "consults"; tab = "chat";
        }
        render();
      } catch (e) { alert(e.message); btn.disabled = false; }
    }));
    box.querySelectorAll("[data-safety-id]").forEach((btn) => btn.addEventListener("click", () => {
      openSafetyMenu({ userId: btn.dataset.safetyUser, name: btn.dataset.safetyName, context: "consultation", contextId: btn.dataset.safetyId, lang, onChange: () => render() });
    }));
    box.querySelectorAll("[data-cancel-id]").forEach((btn) => btn.addEventListener("click", async () => {
      btn.disabled = true;
      try { await sbRpc("cancel_consultation", { consultation_id: btn.dataset.cancelId }); await loadMemberData(); render(); } catch (e) { alert(e.message); btn.disabled = false; }
    }));
    box.querySelectorAll("[data-open-conv]").forEach((btn) => btn.addEventListener("click", () => {
      window.__wlActiveConvId = btn.dataset.openConv;
      window.__wlRoomOpen = true;
      tabBeforeChat = "consults"; tab = "chat";
      render();
    }));
    return;
  }

  if (tab === "favs") {
    box.className = "grid-list";
    const favList = STORE.pros.filter((p) => favIds.has(p.id));
    document.getElementById("statusText").textContent = lang === "ko" ? `찜한 프로필 ${favList.length}건` : `Favorites (${favList.length})`;
    if (!favList.length) {
      box.innerHTML = `<div class="empty">${esc(lang === "ko" ? "아직 찜한 선생님이 없어요. 카드 오른쪽 위 ♡를 눌러 저장해 보세요." : "No favorites yet.")}</div>`;
      return;
    }
    box.innerHTML = favList.map((p) => {
      const name = (lang === "ko" ? (p.display_name || p.display_name_latin) : (p.display_name_latin || p.display_name)) || "Musician";
      const fb = fallbackProPhoto(p);
      return `<div class="row-card" style="display:flex;gap:16px;align-items:center;cursor:default;">
        <img src="${esc(p.photo_path || fb)}" alt="${esc(name)}" onerror="this.onerror=null;this.src='${esc(fb)}'" style="width:76px;height:76px;object-fit:cover;border-radius:10px;flex:0 0 76px;background:var(--surface);" />
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:1rem;">${esc(name)}</strong>
          <span style="display:block;font-size:0.82rem;color:var(--muted);">${esc([p.country, ...(p.category_labels || []).slice(0, 2)].filter(Boolean).join(" · "))}</span>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline press" data-unfav-id="${esc(p.id)}" style="padding:6px 12px;font-size:0.78rem;">${esc(lang === "ko" ? "삭제" : "Remove")}</button>
            <button type="button" class="btn btn-wine press" data-pro-id="${esc(p.id)}" style="padding:6px 14px;font-size:0.78rem;">${esc(lang === "ko" ? "프로필 · 문의" : "View & contact")}</button>
          </div>
        </div>
      </div>`;
    }).join("");
    box.querySelectorAll("[data-unfav-id]").forEach((b) => b.addEventListener("click", () => { toggleFav(b.dataset.unfavId); render(); }));
    box.querySelectorAll("[data-pro-id]").forEach((b) => b.addEventListener("click", () => { const p = STORE.pros.find((x) => x.id === b.dataset.proId); if (p) openProDetail(p); }));
    return;
  }

  if (tab === "chat") {
    box.className = "";
    const uid = session?.user?.id;
    const isArchived = (c) => {
      if (!c || !uid) return false;
      return Boolean(c.user_a === uid ? c.archived_a : c.archived_b);
    };
    const isDeletedForMe = (c) => {
      if (!c || !uid) return false;
      const delAt = c.user_a === uid ? c.deleted_at_a : c.deleted_at_b;
      if (!delAt) return false;
      if (!c.last_message_at) return true;
      return Date.parse(c.last_message_at) <= Date.parse(delAt);
    };
    const isUnread = (c) => unreadOf(c) > 0;
    const visibleChats = (STORE.chats || [])
      .filter((c) => !isDeletedForMe(c) && (Boolean(c.last_message_at) || c.id === window.__wlActiveConvId))
      .sort((a, b) => (Date.parse(b.last_message_at || "") || 0) - (Date.parse(a.last_message_at || "") || 0));
    updateBadges();
    document.getElementById("statusText").textContent = d.results(visibleChats.length);
    if (!visibleChats.length) { box.innerHTML = `<div class="empty">${esc(d.chatEmpty)}</div>`; return; }

    let chatFilter = window.__wlChatFilter || "all"; // all | unread | archived
    let chatSearch = window.__wlChatSearch || "";
    let showTr = window.__wlChatShowTr !== false;
    window.__wlChatShowTr = showTr;

    const convName = (c) => {
      if (!c) return "Chat";
      const otherId = convOtherId(c, uid);
      const resolved = resolvePersonName(otherId, "");
      if (resolved) return resolved;
      if (!otherId) return lang === "ko" ? "탈퇴한 회원" : lang === "en" ? "Former member" : "Gelöschtes Mitglied";
      const cons = (STORE.consults || []).find((x) => x.conversation_id === c.id);
      if (cons) {
        const cOther = cons.requester_id === uid ? cons.recipient_id : cons.requester_id;
        const cName = resolvePersonName(cOther, cons.requester_name || "");
        if (cName) return cName;
      }
      return lang === "ko" ? "회원" : lang === "en" ? "Member" : "Mitglied";
    };
    const convPhoto = (c) => {
      if (!c) return "";
      const otherId = convOtherId(c, uid);
      const pro = (STORE.pros || []).find((p) => p.id === otherId || p.user_id === otherId);
      return pro?.photo_path || STORE.people?.[otherId]?.photo_path || "";
    };
    const avatarHtml = (c, nm) => {
      const ph = convPhoto(c);
      if (ph) return `<img class="conv-avatar" src="${esc(ph)}" alt="${esc(nm)}" onerror="this.style.display='none'" />`;
      return `<span class="conv-avatar">${esc((nm || "?").trim().slice(0, 1).toUpperCase())}</span>`;
    };
    const filteredList = () => visibleChats.filter((c) => {
      if (chatFilter === "archived" && !isArchived(c)) return false;
      if (chatFilter === "all" && isArchived(c)) return false;
      if (chatFilter === "unread" && (!isUnread(c) || isArchived(c))) return false;
      if (chatSearch) {
        const hay = `${convName(c)} ${c.last_message || ""}`.toLowerCase();
        if (!hay.includes(chatSearch.toLowerCase())) return false;
      }
      return true;
    });

    const initialList = filteredList();
    let activeId = window.__wlActiveConvId;
    if (!activeId || !visibleChats.some((c) => c.id === activeId)) {
      activeId = (initialList[0] || visibleChats[0]).id;
    }
    window.__wlActiveConvId = activeId;
    const activeConv = visibleChats.find((c) => c.id === activeId);

    const lblAll = lang === "ko" ? "전체" : "All";
    const lblUnread = lang === "ko" ? "안 읽음" : "Unread";
    const lblArch = lang === "ko" ? "보관" : "Archived";
    const lblUnarch = lang === "ko" ? "보관 해제" : "Unarchive";
    const lblDel = lang === "ko" ? "삭제" : "Delete";
    const cntAll = visibleChats.filter((c) => !isArchived(c)).length;
    const cntUnread = visibleChats.filter((c) => !isArchived(c) && isUnread(c)).length;
    const cntArch = visibleChats.filter((c) => isArchived(c)).length;

    const rowsHtml = (list) => list.length
      ? list.map((c) => {
          const nm = convName(c);
          const unread = isUnread(c);
          return `<button type="button" class="conv-row press${c.id === activeId ? " is-active" : ""}" data-split-conv="${esc(c.id)}">
            ${avatarHtml(c, nm)}
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <strong style="font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(nm)}</strong>
                <span style="font-size:0.68rem;color:var(--muted);flex:0 0 auto;">${esc(listTime(c.last_message_at))}</span>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px;">
                <span style="font-size:0.74rem;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.last_message || "")}</span>
                ${unread ? `<span class="conv-unread">${unreadOf(c) > 99 ? "99+" : unreadOf(c)}</span>` : ""}
              </div>
            </div>
          </button>`;
        }).join("")
      : `<div style="padding:20px 14px;font-size:0.82rem;color:var(--muted);text-align:center;">${esc(lang === "ko" ? "해당 대화방이 없어요." : "No conversations.")}</div>`;

    box.innerHTML = `<div class="split-chat${window.__wlRoomOpen ? " is-mobile-room" : ""}">
      <div class="split-chat-list">
        <div class="sc-sidebar-top">
          <input id="scSearch" class="sc-search" type="search" value="${esc(chatSearch)}" placeholder="${esc(lang === "ko" ? "이름, 내용 검색…" : "Search chats…")}" />
          <div class="sc-filters">
            <button type="button" class="sc-filter-btn${chatFilter === "all" ? " is-active" : ""}" data-sc-filter="all">${esc(lblAll)} ${cntAll}</button>
            <button type="button" class="sc-filter-btn${chatFilter === "unread" ? " is-active" : ""}" data-sc-filter="unread">${esc(lblUnread)} ${cntUnread}</button>
            <button type="button" class="sc-filter-btn${chatFilter === "archived" ? " is-active" : ""}" data-sc-filter="archived">${esc(lblArch)} ${cntArch}</button>
          </div>
        </div>
        <div id="scRows">${rowsHtml(initialList)}</div>
      </div>
      <div class="split-chat-pane">
        <div class="split-chat-head">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;">
            <button type="button" id="scMobileBack" class="sc-mobile-back" aria-label="Back">←</button>
            <span id="scTitle" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(convName(activeConv))}</span>
            <span id="scStatus" style="font-size:0.7rem;color:var(--muted);font-weight:500;flex:0 0 auto;"></span>
          </div>
          <div class="sc-head-actions">
            <button type="button" id="scTrToggle" class="sc-icon-btn${showTr ? " is-on" : ""}" title="${esc(lang === "ko" ? "자동 번역 켜기/끄기" : "Toggle translation")}">文A</button>
            <button type="button" id="scArchBtn" class="sc-icon-btn sc-wide-only">${esc(isArchived(activeConv) ? lblUnarch : lblArch)}</button>
            <button type="button" id="scDelBtn" class="sc-icon-btn is-danger sc-wide-only">${esc(lblDel)}</button>
            <button type="button" id="scSafetyBtn" class="sc-icon-btn" title="${esc(safetyText(lang).menu)}" aria-label="${esc(safetyText(lang).menu)}">⋯</button>
          </div>
        </div>
        <div class="split-chat-body" id="scBody"><div class="empty">${esc(d.loading)}</div></div>
        <div class="sc-blocked" id="scBlocked" hidden></div>
        <form class="split-chat-form" id="scForm">
          <button type="button" id="scClipBtn" class="sc-clip-btn press" title="${esc(lang === "ko" ? "Vicino 클라우드 파일 공유" : "Share cloud file")}" aria-label="Share file">📎</button>
          <input id="scInput" type="text" placeholder="${esc(d.chatPh)}" required />
          <button type="submit" class="btn btn-wine press" aria-label="${esc(d.chatSend)}">➤</button>
        </form>
      </div>
    </div>`;

    let currentMsgs = [];
    let currentShares = {};
    let currentTranslations = {};
    let counterpartLastReadMs = 0;
    let typingOn = false;

    const getOtherReadMs = (conv) => {
      if (!conv || !uid) return 0;
      const key = conv.user_a === uid ? "last_read_b" : "last_read_a";
      return Date.parse(conv[key] || "") || 0;
    };
    const renderShareCardHtml = (sh) => {
      if (!sh || sh.revoked_at) return "";
      const kb = sh.size ? `${Math.max(1, Math.round(sh.size / 1024))} KB` : "";
      const isMine = sh.sender_id === uid;
      return `<div class="share-card">
        <div class="share-card-top"><span>${esc(sh.app || "Vicino")} · ${esc(sh.kind || "file")}</span><span>${esc(kb)}</span></div>
        <div class="share-card-title">${esc(sh.title || "Shared file")}</div>
        ${sh.subtitle ? `<div class="share-card-sub">${esc(sh.subtitle)}</div>` : ""}
        <div class="share-card-actions">
          <button type="button" class="btn btn-wine press" data-open-share="${esc(sh.id)}" style="padding:5px 12px;font-size:0.74rem;">${esc(lang === "ko" ? "열기" : "Open")}</button>
          ${isMine ? `<button type="button" class="btn btn-outline press" data-revoke-share="${esc(sh.id)}" style="padding:5px 10px;font-size:0.74rem;">${esc(lang === "ko" ? "취소" : "Revoke")}</button>` : ""}
        </div>
      </div>`;
    };
    const renderMsgsHtml = (msgs, translations, otherLastReadMs) => {
      const shareCards = Object.values(currentShares || {}).map(renderShareCardHtml).filter(Boolean);
      const html = msgs.map((m) => {
        const orig = m.content || "";
        const isMe = m.sender_id === uid;
        const t = (!isMe && showTr) ? translations[m.id] : "";
        const tsMs = Date.parse(m.created_at || "") || 0;
        const isRead = isMe && otherLastReadMs > 0 && tsMs > 0 && tsMs <= otherLastReadMs;
        const checkHtml = isMe ? `<span class="read-check${isRead ? " is-read" : ""}" title="${esc(isRead ? (lang === "ko" ? "읽음" : "Read") : (lang === "ko" ? "전송됨" : "Sent"))}">${isRead ? "✓✓" : "✓"}</span>` : "";
        return `<div class="msg-row ${isMe ? "is-me" : "is-other"}" data-msg-id="${esc(m.id || "")}">
          <div class="${isMe ? "msg-me" : "msg-other"}">
            <div class="msg-text">${esc(t || orig)}</div>
            ${t && t !== orig ? `<div class="msg-orig" style="font-size:0.74rem;opacity:0.72;margin-top:3px;">${esc(orig)}</div>` : ""}
          </div>
          <div class="msg-meta"><span>${esc(hhmm(m.created_at))}</span>${checkHtml}</div>
        </div>`;
      }).join("");
      const sharesHtml = shareCards.length ? `<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:6px;">${shareCards.join("")}</div>` : "";
      return sharesHtml + html + (typingOn ? `<div class="typing-bubble" id="typingIndicator" aria-label="${esc(lang === "ko" ? "입력 중…" : "typing…")}"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>` : "");
    };
    const bindShareActions = () => {
      const body = document.getElementById("scBody");
      if (!body) return;
      body.querySelectorAll("[data-open-share]").forEach((b) => b.addEventListener("click", async () => {
        b.disabled = true;
        const r = await sbFn("chat-share", { action: "open", shareId: b.dataset.openShare }).catch(() => null);
        b.disabled = false;
        const files = r?.ok && Array.isArray(r.data?.files) ? r.data.files : [];
        if (files[0]?.url) window.open(files[0].url, "_blank", "noopener");
        else alert(r?.data?.error || (lang === "ko" ? "열 수 없는 파일이에요." : "Cannot open file."));
      }));
      body.querySelectorAll("[data-revoke-share]").forEach((b) => b.addEventListener("click", async () => {
        if (!confirm(lang === "ko" ? "이 파일 공유를 취소할까요?" : "Revoke this share?")) return;
        const sid = b.dataset.revokeShare;
        const r = await sbFn("chat-share", { action: "revoke", shareId: sid }).catch(() => null);
        if (r?.ok) { delete currentShares[sid]; paintMsgs(false); }
        else alert(r?.data?.error || "Failed");
      }));
    };
    const paintMsgs = (scrollBottom = true) => {
      const body = document.getElementById("scBody");
      if (!body) return;
      const hasShares = Object.values(currentShares || {}).some((s) => s && !s.revoked_at);
      if (!currentMsgs.length && !hasShares && !typingOn) {
        body.innerHTML = `<div class="empty">${esc(d.chatEmpty)}</div>`;
        return;
      }
      body.innerHTML = renderMsgsHtml(currentMsgs, currentTranslations, counterpartLastReadMs);
      bindShareActions();
      if (scrollBottom) body.scrollTop = body.scrollHeight;
    };
    const closePrevRt = () => {
      if (window.__wlChatPoll) { clearInterval(window.__wlChatPoll); window.__wlChatPoll = null; }
      if (window.__wlRtSub) {
        try { window.__wlRtSub.close(); } catch {}
        window.__wlRtSub = null;
      }
    };
    // 차단된 사이면 입력칸 대신 안내를 보인다(보내기는 서버도 막는다).
    const syncBlock = async (cid) => {
      const conv = visibleChats.find((c) => c.id === cid);
      const other = convOtherId(conv, uid);
      const show = (st) => {
        const bar = document.getElementById("scBlocked");
        const form = document.getElementById("scForm");
        if (!bar || !form || window.__wlActiveConvId !== cid) return;
        const t = safetyText(lang);
        const on = st.iBlocked || st.blockedMe;
        bar.hidden = !on;
        form.style.display = on ? "none" : "";
        bar.innerHTML = on ? `<span>${esc(st.iBlocked ? t.byMe : t.byOther)}</span>${st.iBlocked ? `<button type="button" class="sc-icon-btn">${esc(t.unblock)}</button>` : ""}` : "";
        bar.querySelector("button")?.addEventListener("click", async () => {
          try { await unblockUser(other); toast(t.uDone); syncBlock(cid); } catch (_) { toast(t.failed); }
        });
      };
      const sf = document.getElementById("scSafetyBtn");
      if (sf) sf.style.display = other ? "" : "none"; // 탈퇴한 회원
      show({ iBlocked: Boolean(other) && isBlocked(other), blockedMe: false });
      if (other) show(await checkBlockStatus(other));
    };
    const loadSplitMsgs = async (cid) => {
      syncBlock(cid);
      closePrevRt();
      typingOn = false;
      currentMsgs = [];
      currentShares = {};
      currentTranslations = {};
      const convObj = visibleChats.find((c) => c.id === cid);
      counterpartLastReadMs = getOtherReadMs(convObj);
      const archBtn = document.getElementById("scArchBtn");
      if (archBtn) archBtn.textContent = isArchived(convObj) ? lblUnarch : lblArch;
      const body = document.getElementById("scBody");
      if (!body) return;
      markRead(cid);
      try {
        const [rows, shareRows] = await Promise.all([
          sbGet(`messages?conversation_id=eq.${encodeURIComponent(cid)}&order=created_at.desc&limit=100`),
          sbGet(`chat_file_shares?conversation_id=eq.${encodeURIComponent(cid)}&select=id,sender_id,app,kind,title,subtitle,size,expires_at,revoked_at`).catch(() => [])
        ]);
        currentMsgs = Array.isArray(rows) ? rows.slice().reverse() : [];
        if (Array.isArray(shareRows)) shareRows.forEach((s) => { if (s?.id) currentShares[s.id] = s; });
        paintMsgs(true);
        const otherIds = currentMsgs.filter((m) => m.sender_id !== uid && m.id).map((m) => m.id).slice(-50);
        if (otherIds.length) {
          sbFn("translate-message", { ids: otherIds, lang, kind: "message" })
            .then((tr) => {
              if (tr?.ok && tr.data?.translations && window.__wlActiveConvId === cid) {
                currentTranslations = tr.data.translations;
                paintMsgs(false);
              }
            }).catch(() => {});
        }
      } catch (e) { body.innerHTML = `<div class="empty">${esc(e.message)}</div>`; }

      window.__wlRtSub = subscribeConversation({
        convId: cid,
        uid,
        onNewMessage: async (msg) => {
          if (!msg?.id || currentMsgs.some((x) => x.id === msg.id)) return;
          currentMsgs.push(msg);
          if (msg.sender_id !== uid) {
            typingOn = false;
            markRead(cid);
          }
          paintMsgs(true);
          if (msg.sender_id !== uid) {
            const tr = await sbFn("translate-message", { ids: [msg.id], lang, kind: "message" }).catch(() => null);
            if (tr?.ok && tr.data?.translations?.[msg.id]) {
              currentTranslations[msg.id] = tr.data.translations[msg.id];
              paintMsgs(false);
            }
          }
        },
        onConvUpdate: (conv) => {
          if (!conv) return;
          const idx = STORE.chats.findIndex((c) => c.id === conv.id);
          if (idx >= 0) STORE.chats[idx] = { ...STORE.chats[idx], ...conv };
          const nextMs = getOtherReadMs(conv);
          if (nextMs > counterpartLastReadMs) {
            counterpartLastReadMs = nextMs;
            paintMsgs(false);
          }
        },
        onTyping: (on) => {
          if (typingOn === on) return;
          typingOn = on;
          paintMsgs(true);
        },
        onStatus: (st) => {
          const el = document.getElementById("scStatus");
          if (!el) return;
          if (st === "live") el.innerHTML = `<span style="color:#1F8A4C;">●</span> ${esc(lang === "ko" ? "실시간 연결됨" : "Live")}`;
          else el.innerHTML = `<span style="color:#B08D57;">●</span> ${esc(lang === "ko" ? "자동 동기화" : "Sync")}`;
        }
      });

      window.__wlChatPoll = setInterval(async () => {
        if (tab !== "chat" || window.__wlActiveConvId !== cid || document.hidden) return;
        try {
          const [latestMsgs, latestConv] = await Promise.all([
            sbGet(`messages?conversation_id=eq.${encodeURIComponent(cid)}&order=created_at.desc&limit=30`),
            sbGet(`conversations?id=eq.${encodeURIComponent(cid)}&select=id,user_a,user_b,last_read_a,last_read_b`).catch(() => [])
          ]);
          let changed = false;
          const addedOther = [];
          if (Array.isArray(latestMsgs)) {
            latestMsgs.reverse().forEach((m) => {
              if (m?.id && !currentMsgs.some((x) => x.id === m.id)) {
                currentMsgs.push(m);
                changed = true;
                if (m.sender_id !== uid) addedOther.push(m.id);
              }
            });
          }
          if (Array.isArray(latestConv) && latestConv[0]) {
            const nextMs = getOtherReadMs(latestConv[0]);
            if (nextMs > counterpartLastReadMs) { counterpartLastReadMs = nextMs; changed = true; }
          }
          if (changed) {
            if (addedOther.length) markRead(cid);
            paintMsgs(addedOther.length > 0);
            if (addedOther.length) {
              const tr = await sbFn("translate-message", { ids: addedOther, lang, kind: "message" }).catch(() => null);
              if (tr?.ok && tr.data?.translations) {
                Object.assign(currentTranslations, tr.data.translations);
                paintMsgs(false);
              }
            }
          }
        } catch {}
      }, 2500);
    };

    const bindRowClicks = () => {
      box.querySelectorAll("[data-split-conv]").forEach((btn) => btn.addEventListener("click", () => {
        activeId = btn.dataset.splitConv;
        window.__wlActiveConvId = activeId;
        box.querySelectorAll("[data-split-conv]").forEach((x) => x.classList.toggle("is-active", x.dataset.splitConv === activeId));
        window.__wlRoomOpen = true;
        box.querySelector(".split-chat")?.classList.add("is-mobile-room");
        syncChatHistory();
        const picked = visibleChats.find((c) => c.id === activeId);
        const st = document.getElementById("scTitle");
        if (st) st.textContent = convName(picked);
        loadSplitMsgs(activeId);
      }));
    };
    // 휴대폰: 화면의 ← 와 휴대폰 자체의 뒤로 가기가 같은 순서로 움직인다(대화방 → 목록 → 원래 화면).
    closeMobileRoom = () => {
      window.__wlRoomOpen = false;
      closePrevRt();
      document.getElementById("scInput")?.blur();
      box.querySelector(".split-chat")?.classList.remove("is-mobile-room");
      box.querySelectorAll("[data-split-conv]").forEach((x) => x.classList.remove("is-active"));
    };
    document.getElementById("scMobileBack").addEventListener("click", () => history.back());
    syncChatHistory();
    const rerenderSidebar = () => {
      const container = document.getElementById("scRows");
      if (!container) return;
      container.innerHTML = rowsHtml(filteredList());
      bindRowClicks();
    };
    document.getElementById("scSearch").addEventListener("input", (e) => {
      chatSearch = e.target.value;
      window.__wlChatSearch = chatSearch;
      rerenderSidebar();
    });
    box.querySelectorAll("[data-sc-filter]").forEach((btn) => btn.addEventListener("click", () => {
      chatFilter = btn.dataset.scFilter;
      window.__wlChatFilter = chatFilter;
      box.querySelectorAll("[data-sc-filter]").forEach((x) => x.classList.toggle("is-active", x.dataset.scFilter === chatFilter));
      rerenderSidebar();
    }));
    document.getElementById("scTrToggle").addEventListener("click", (e) => {
      showTr = !showTr;
      window.__wlChatShowTr = showTr;
      e.currentTarget.classList.toggle("is-on", showTr);
      paintMsgs(false);
    });
    document.getElementById("scArchBtn").addEventListener("click", async () => {
      const cur = visibleChats.find((c) => c.id === window.__wlActiveConvId);
      if (!cur) return;
      const next = !isArchived(cur);
      try {
        await sbRpc("set_conversation_archived", { conversation_id: cur.id, archived: next });
        await loadMemberData();
        render();
      } catch (err) { alert(err.message); }
    });
    document.getElementById("scDelBtn").addEventListener("click", async () => {
      const cur = visibleChats.find((c) => c.id === window.__wlActiveConvId);
      if (!cur) return;
      if (!confirm(lang === "ko" ? "내 목록에서만 이 대화방을 삭제할까요? (상대방에게는 남아 있어요)" : "Delete this chat from your list only?")) return;
      try {
        await sbRpc("delete_conversation_for_me", { conversation_id: cur.id });
        window.__wlActiveConvId = null;
        window.__wlRoomOpen = false;
        if (isPhone() && history.state?.wlChat === "room") history.back();
        await loadMemberData();
        render();
      } catch (err) { alert(err.message); }
    });
    document.getElementById("scClipBtn").addEventListener("click", async () => {
      const cid = window.__wlActiveConvId;
      document.getElementById("dHeadTitle").textContent = lang === "ko" ? "📎 Vicino 클라우드 파일 공유" : "📎 Share Cloud File";
      document.getElementById("detailBody").innerHTML = `<div class="empty">${esc(d.loading)}</div>`;
      document.getElementById("detailFoot").innerHTML = "";
      openDetail();
      const r = await sbFn("chat-share", { action: "list" }).catch(() => null);
      const items = r?.ok && Array.isArray(r.data?.items) ? r.data.items : [];
      if (!items.length) {
        document.getElementById("detailBody").innerHTML = `<div class="empty">${esc(lang === "ko" ? "공유 가능한 클라우드 파일이 없어요." : "No shareable cloud items.")}</div>`;
        return;
      }
      document.getElementById("detailBody").innerHTML = items.map((it) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:13px 4px;border-bottom:1px solid #EFE9DF;text-align:left;">
          <div style="min-width:0;flex:1;">
            <strong style="display:block;font-size:0.94rem;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.title || it.key)}</strong>
            <span style="display:block;font-size:0.78rem;color:var(--muted);margin-top:2px;">${esc([it.app, it.kind, it.subtitle].filter(Boolean).join(" · "))}</span>
          </div>
          <button type="button" class="btn btn-wine press" data-share-app="${esc(it.app)}" data-share-key="${esc(it.key)}" style="padding:7px 14px;font-size:0.8rem;flex:0 0 auto;">${esc(lang === "ko" ? "보내기" : "Share")}</button>
        </div>`).join("");
      document.querySelectorAll("[data-share-key]").forEach((btn) => btn.addEventListener("click", async () => {
        btn.disabled = true;
        const sr = await sbFn("chat-share", { action: "share", conversationId: cid, app: btn.dataset.shareApp, key: btn.dataset.shareKey }).catch(() => null);
        if (sr?.ok) { closeDetail(); await loadSplitMsgs(cid); }
        else { alert(sr?.data?.error || "Failed"); btn.disabled = false; }
      }));
    });

    document.getElementById("scSafetyBtn").addEventListener("click", () => {
      const cur = visibleChats.find((c) => c.id === window.__wlActiveConvId);
      const other = convOtherId(cur, uid);
      const safety = () => openSafetyMenu({ userId: other, name: convName(cur), context: "chat", contextId: cur.id, lang, onChange: () => syncBlock(cur.id) });
      if (!isPhone()) { if (other) safety(); return; }
      // 휴대폰은 머리줄이 좁아 보관·삭제도 이 메뉴에 넣는다.
      const m = dialog(`<h3>${esc(convName(cur))}</h3><div class="wl-menu"><button type="button" data-m="scArchBtn">${esc(isArchived(cur) ? lblUnarch : lblArch)}</button><button type="button" data-m="scDelBtn">${esc(lblDel)}</button>${other ? `<button type="button" data-m="safety">${esc(safetyText(lang).report)} · ${esc(isBlocked(other) ? safetyText(lang).unblock : safetyText(lang).block)}</button>` : ""}</div>`);
      m.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => {
        m.close();
        if (b.dataset.m === "safety") safety(); else document.getElementById(b.dataset.m).click();
      }));
    });

    bindRowClicks();
    // 휴대폰에서는 목록만 보일 때 대화를 열지 않는다. 열면 보지도 않은 글이 읽음이 된다.
    if (window.__wlRoomOpen || !window.matchMedia("(max-width: 820px)").matches) loadSplitMsgs(activeId);
    else closePrevRt();
    const scInputEl = document.getElementById("scInput");
    scInputEl.addEventListener("input", () => {
      if (scInputEl.value.trim()) window.__wlRtSub?.pingTyping();
      else window.__wlRtSub?.stopTyping();
    });
    scInputEl.addEventListener("blur", () => window.__wlRtSub?.stopTyping());
    document.getElementById("scForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const txt = scInputEl.value.trim();
      if (!txt || !await ensurePhoneVerified(lang, "message")) return;
      scInputEl.value = "";
      window.__wlRtSub?.stopTyping();
      try {
        const res = await sbPost("messages", { conversation_id: window.__wlActiveConvId, sender_id: session.user.id, content: txt });
        const inserted = Array.isArray(res) ? res[0] : res;
        if (inserted?.id && !currentMsgs.some((x) => x.id === inserted.id)) {
          currentMsgs.push(inserted);
          paintMsgs(true);
        }
      } catch (err) { alert(err.message); }
    });
    return;
  }

  window.__wlRoomOpen = false; // 다른 탭으로 나가면 휴대폰에서는 다시 목록부터
  if (window.__wlChatPoll) { clearInterval(window.__wlChatPoll); window.__wlChatPoll = null; }
  if (window.__wlRtSub) {
    try { window.__wlRtSub.close(); } catch {}
    window.__wlRtSub = null;
  }

  let items = (STORE[tab] || []).slice();
  if (country !== "ALL") items = items.filter((r) => r.country === country);
  if (tab === "pros") items = items.filter((p) => !isBlocked(p.id));

  renderNoticeBar();
  renderPortalStrip();

  if (tab !== "students") box.style.cssText = "";
  if (tab === "pros") {
    box.className = "grid";
    if (extra === "VERIFIED") items = items.filter((r) => r.is_verified);
    if (extra === "ONLINE") items = items.filter((r) => r.online_ok || /online|zoom|온라인/i.test([r.headline, r.bio, ...(r.category_labels || [])].join(" ")));
    if (q) {
      const qTerms = q === "통역" ? ["통역", "정착"] : [q];
      items = items.filter((p) => {
        const hay = [p.display_name, p.display_name_latin, p.headline, p.bio, p.country, ...(p.category_labels || [])].join(" ").toLowerCase();
        return qTerms.some((t) => hay.includes(t));
      });
    }
    const totalAll = (!session && country === "ALL" && extra === "ALL" && !q) ? items.length + hiddenProCount : items.length;
    const allPartners = STORE.pros.filter((p) => p.is_partner && !isBlocked(p.id));
    const nonPartnerItems = items.filter((p) => !p.is_partner);
    const shown = session ? nonPartnerItems : nonPartnerItems.slice(0, PUBLIC_PRO_LIMIT);
    document.getElementById("statusText").textContent = (!session && totalAll > PUBLIC_PRO_LIMIT) ? d.previewNote(shown.length, totalAll) : d.results(totalAll);
    if (!items.length && !allPartners.length) { box.innerHTML = `<div class="empty">${esc(d.empty)}</div>`; return; }
    const bannerHtml = `<div class="want-banner" style="grid-column:1 / -1;background:#FCF9F4;border:1px solid #E9E0D1;border-radius:14px;padding:15px 22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-bottom:0;">
      <div class="want-banner-text">
        <strong class="serif" style="display:block;font-size:1.18rem;font-weight:600;color:var(--ink);letter-spacing:-0.02em;">${esc(lang === "ko" ? "원하는 선생님이 없나요?" : lang === "en" ? "Can't find the right teacher?" : "Keine passende Lehrkraft gefunden?")}</strong>
        <span class="want-banner-sub" style="display:block;margin-top:2px;font-size:0.84rem;color:var(--ink-soft);">${esc(lang === "ko" ? "검색 비공개 선생님까지 포함해, 등록된 선생님·연주자가 찾아요 글을 보고 먼저 연락해요." : lang === "en" ? "Teachers and musicians — including unlisted pros — see your request and reach out directly." : "Auch nicht öffentlich gelistete Lehrkräfte sehen Ihre Anfrage und melden sich direkt.")}</span>
      </div>
      <button type="button" class="btn btn-wine press" id="bannerPostBtn" style="padding:10px 18px;font-size:0.85rem;border-radius:10px;">${esc(lang === "ko" ? "찾아요 글 올리기 →" : lang === "en" ? "Post a request →" : "Anfrage posten →")}</button>
    </div>`;
    const renderProCard = (p) => {
      const name = (lang === "ko" ? (p.display_name || p.display_name_latin) : (p.display_name_latin || p.display_name)) || "Musician";
      const isLogo = /logo|studio|musikstudio|academy/i.test(p.photo_path || "") || /studio/i.test(name);
      const fb = fallbackProPhoto(p);
      const photo = `<img src="${esc(p.photo_path || fb)}" alt="${esc(name)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(fb)}'" />`;
      const goldSealIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 9.2 4.1 5.8 3.9 4.7 7.2 2 9.5l1.2 3.3L2 16l2.7 2.3 1.1 3.3 3.4-.2L12 23.5l2.8-2.1 3.4.2 1.1-3.3L22 16l-1.2-3.2L22 9.5l-2.7-2.3-1.1-3.3-3.4.2L12 2zm-1.1 14.3-3.6-3.6 1.4-1.4 2.2 2.2 4.9-4.9 1.4 1.4-6.3 6.3z"/></svg>`;
      const badge = p.is_partner
        ? `<span class="c-badge" style="background:var(--wine);color:#FFFFFF;border-radius:999px;padding:4px 10px;">${esc(lang === "ko" ? "제휴" : "Partner")}</span>`
        : (p.is_verified ? `<span class="c-badge is-gold">${goldSealIcon}<span>${esc((d.verified || "Verified").replace(/^✓\s*/, ""))}</span></span>` : "");
      const isFav = favIds.has(p.id);
      const favBtn = `<span class="c-fav${isFav ? " is-on" : ""}" data-fav-id="${esc(p.id)}" role="button" aria-pressed="${isFav}" aria-label="${esc(lang === "ko" ? "찜하기" : lang === "de" ? "Merken" : "Save")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 6.9 0l.5.6.5-.6a4.9 4.9 0 0 1 6.9 0 4.9 4.9 0 0 1 0 7Z"/></svg></span>`;
      const subLine = [p.country, (p.category_labels || [])[0] ? trCat(p.category_labels[0]) : ""].filter(Boolean).join(" · ");
      const rawHeadline = p.headline || "";
      const hasHangul = /[가-힣]/.test(rawHeadline);
      const underText = (rawHeadline && (lang === "ko" || !hasHangul))
        ? rawHeadline
        : (p.category_labels || []).slice(0, 2).map(trCat).join(" · ");
      return `<button type="button" class="card press" data-pro-id="${esc(p.id)}"><div class="c-img${isLogo ? " is-logo" : ""}">${photo}${badge}${favBtn}<div class="c-img-scrim"><strong data-rom-id="${esc(p.id)}">${esc(name)}</strong><span>${esc(subLine)}</span></div></div><div class="c-body"><div class="c-cat">${esc(underText)}</div></div></button>`;
    };
    const partners = allPartners;
    const regular = shown;
    const partnerStrip = partners.length
      ? `<div style="grid-column:1 / -1;border-bottom:1px solid var(--line);padding:2px 0 18px;margin-top:-12px;margin-bottom:4px;">
          <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--wine);margin-bottom:12px;">${esc(lang === "ko" ? "welegato 제휴 (고정)" : "Official Partners")}</div>
          <div class="partner-galerie" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;">
            ${partners.map((p) => `<button type="button" class="press partner-gal-card" data-pro-id="${esc(p.id)}" style="border:1px solid var(--line);border-radius:16px;background:#FFFFFF;padding:18px 20px;display:flex;align-items:center;gap:18px;text-align:left;font-family:inherit;color:var(--ink);box-shadow:0 6px 18px rgba(0,0,0,0.05);">
              ${p.photo_path ? `<img class="partner-gal-img" src="${esc(p.photo_path)}" alt="${esc(p.display_name || "")}" style="width:104px;height:104px;object-fit:contain;border-radius:12px;background:#FFFFFF;flex:0 0 104px;" />` : `<span class="partner-gal-img" style="width:104px;height:104px;border-radius:12px;background:var(--surface);display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:1.7rem;color:var(--wine);flex:0 0 104px;">${esc((p.display_name || "P").charAt(0))}</span>`}
              <div class="partner-gal-meta" style="min-width:0;">
                <span class="partner-gal-badge" style="display:inline-block;font-size:0.72rem;font-weight:700;color:var(--wine);background:var(--wine-soft);padding:3px 9px;border-radius:999px;margin-bottom:6px;">✓ ${esc(lang === "ko" ? "공식 제휴" : "Partner")}</span>
                <strong data-rom-id="${esc(p.id)}" style="display:block;font-size:1rem;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc((lang === "ko" ? (p.display_name || p.display_name_latin) : (p.display_name_latin || p.display_name)) || "")}</strong>
                <span style="display:block;color:var(--muted);font-size:0.8rem;margin-top:2px;">${esc([p.country, (p.category_labels || [])[0] ? trCat(p.category_labels[0]) : ""].filter(Boolean).join(" · "))}</span>
              </div>
            </button>`).join("")}
          </div>
        </div>`
      : "";
    box.innerHTML = bannerHtml + partnerStrip + regular.map(renderProCard).join("") + gateHtml(totalAll, PUBLIC_PRO_LIMIT);
    const bp = document.getElementById("bannerPostBtn");
    if (bp) bp.addEventListener("click", openPostRequestSheet);
    box.querySelectorAll("[data-fav-id]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation();
      toggleFav(el.dataset.favId);
      const on = favIds.has(el.dataset.favId);
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-pressed", String(on));
      document.getElementById("navFavCnt").textContent = String(favIds.size);
    }));
    box.querySelectorAll("[data-pro-id]").forEach((btn) => btn.addEventListener("click", () => { const p = STORE.pros.find((x) => x.id === btn.dataset.proId); if (p) openProDetail(p); }));
    romanizeMissingNames(box);
  } else if (tab === "students") {
    box.className = "req-list";
    box.style.cssText = "display:flex;flex-direction:column;gap:14px;width:100%;max-width:860px;margin:0 auto;";
    if (q) items = items.filter((s) => JSON.stringify(s).toLowerCase().includes(q));
    const shown = session ? items : items.slice(0, PUBLIC_PREVIEW_LIMIT);
    document.getElementById("statusText").textContent = (!session && items.length > PUBLIC_PREVIEW_LIMIT) ? d.previewNote(shown.length, items.length) : d.results(items.length);
    const topBar = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:4px 2px 6px;">
      <span style="font-size:0.84rem;color:var(--ink-soft);">${esc(lang === "ko" ? "먼저 연락하면 20포인트가 쓰여요. 거절되거나 48시간 안에 답이 없으면 돌려드려요." : lang === "en" ? "Reaching out uses 20 points. Refunded if declined or unanswered within 48h." : "Erste Nachricht kostet 20 Punkte. Rückerstattung bei Ablehnung oder nach 48h.")}</span>
      <button type="button" class="btn btn-wine press" id="postReqTopBtn" style="padding:8px 16px;font-size:0.84rem;border-radius:999px;">+ ${esc(lang === "ko" ? "찾아요 글 올리기" : lang === "en" ? "Post request" : "Anfrage posten")}</button>
    </div>`;
    if (!items.length) { box.innerHTML = topBar + `<div class="empty">${esc(lang === "ko" ? "등록된 레슨 요청이 없거나 로그인 후 열람할 수 있어요." : d.empty)}</div>`; }
    else {
      box.innerHTML = topBar + shown.map((s) => {
        const isClosed = s.status === "closed";
        const chip = isClosed
          ? `<span style="padding:4px 10px;border-radius:999px;background:#F7DFE1;color:#A1202A;font-size:0.75rem;font-weight:700;flex:0 0 auto;">${esc(lang === "ko" ? "마감" : "Closed")}</span>`
          : `<span style="padding:4px 10px;border-radius:999px;background:#E7F3EC;color:#1F6B43;font-size:0.75rem;font-weight:700;flex:0 0 auto;">${esc(lang === "ko" ? "모집중" : "Open")}</span>`;
        const tags = [s.category, s.city ? `📍 ${s.city}` : ""].filter(Boolean)
          .map((t) => `<span style="display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;background:#F5EFE5;color:var(--ink-soft);font-size:0.75rem;font-weight:500;">${esc(t)}</span>`).join("");
        return `<div style="border:1px solid #E9E0D1;border-radius:16px;background:${isClosed ? "#F7F3EC" : "#FFFFFF"};padding:20px 22px;opacity:${isClosed ? 0.78 : 1};box-shadow:0 2px 10px rgba(0,0,0,0.025);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
            <strong style="font-size:1rem;color:var(--ink);">${esc(s.display_name || "Member")}</strong>
            ${chip}
          </div>
          ${tags ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${tags}</div>` : ""}
          <p style="margin:0 0 14px;font-size:0.92rem;line-height:1.58;color:var(--ink);white-space:pre-line;">${esc(s.message || "")}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:10px;border-top:1px solid #F0EAE0;">
            <span style="font-size:0.78rem;color:var(--muted);">${esc((s.created_at || "").slice(0, 10))}</span>
            ${!isClosed
              ? `<button type="button" class="btn btn-wine press" data-contact-sid="${esc(s.id)}" style="padding:7px 14px;font-size:0.8rem;border-radius:999px;">💬 ${esc(lang === "ko" ? "연락하기" : "Contact")}</button>`
              : `<span style="font-size:0.76rem;color:var(--muted);">${esc(lang === "ko" ? "마감된 요청" : "Closed")}</span>`}
          </div>
        </div>`;
      }).join("") + gateHtml(items.length, PUBLIC_PREVIEW_LIMIT);
    }
    const pr = document.getElementById("postReqTopBtn");
    if (pr) pr.addEventListener("click", openPostRequestSheet);
    box.querySelectorAll("[data-contact-sid]").forEach((btn) => btn.addEventListener("click", () => {
      const s = STORE.students.find((x) => x.id === btn.dataset.contactSid);
      if (s) openProContactStudentSheet(s);
    }));
  } else if (tab === "jobs") {
    box.className = "grid-list";
    if (q) items = items.filter((j) => [j.org_name, j.city, j.country, j.title, pickI18n(j.title_i18n, lang)].join(" ").toLowerCase().includes(q));
    const shown = session ? items : items.slice(0, PUBLIC_PREVIEW_LIMIT);
    document.getElementById("statusText").textContent = (!session && items.length > PUBLIC_PREVIEW_LIMIT) ? d.previewNote(shown.length, items.length) : d.results(items.length);
    if (!items.length) { box.innerHTML = `<div class="empty">${esc(d.empty)}</div>`; return; }
    box.innerHTML = shown.map((j) => `<a class="row-card press" href="${esc(j.apply_url || '#')}" target="_blank" rel="noopener"><div class="row-meta"><span>${esc(j.org_name || "")}</span><span class="muted">${esc([j.city, j.country].filter(Boolean).join(" · "))}</span></div><h3 class="row-title">${esc(pickI18n(j.title_i18n, lang, j.title))}</h3><p class="row-desc">${esc(pickI18n(j.description_i18n, lang, j.description))}</p><div class="row-foot"><span>${esc(j.deadline ? `${d.deadline}: ${j.deadline}` : (j.starts_on ? `${d.starts}: ${j.starts_on}` : ""))}</span><span style="color:var(--wine);font-weight:700;">${esc(d.apply)}</span></div></a>`).join("") + gateHtml(items.length, PUBLIC_PREVIEW_LIMIT);
  } else if (tab === "events") {
    if (q) items = items.filter((e) => [e.name, e.organizer, e.city, e.country, pickI18n(e.name_i18n, lang)].join(" ").toLowerCase().includes(q));
    document.getElementById("statusText").textContent = d.results(items.length);
    renderMusicCalendar(box, items, { lang, esc, pickI18n, openAuth: () => openAuthModal(lang, onSignedIn) });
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
  applyStaticI18n(lang);
  paintHeroCounts();
  syncLocaleToDb(lang);
  const d = COPY[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (typeof d[k] === "string") el.textContent = d[k];
  });
  if (Array.isArray(d.qcats)) {
    document.querySelectorAll("#quickCats .qcat").forEach((btn, idx) => {
      if (d.qcats[idx]) btn.textContent = d.qcats[idx];
    });
  }
  document.querySelectorAll("#quickCats .qcat-ko").forEach((btn) => {
    btn.style.display = lang === "ko" ? "" : "none";
  });
  document.getElementById("qInput").placeholder = d.searchPh;
  document.querySelectorAll(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"));
  syncAuthUI();
  updateCountryOptions();
  render();
}

// 화면을 켜 둔 동안 1분마다 안 읽은 수만 다시 센다.
setInterval(() => {
  if (document.hidden || !getSession() || !STORE.chats.length) return;
  loadUnread().then(updateBadges);
}, 60000);

async function onSignedIn() {
  syncAuthUI();
  showView("app");
  afterSignIn(lang, onSignedIn);
  await loadData();
}

function onLogout() {
  saveSession(null);
  pointBalance = 0;
  STORE.consults = [];
  STORE.chats = [];
  STORE.unread = {};
  clearBlocked();
  closeDetail();
  syncAuthUI();
  loadData();
}

// Init
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
document.getElementById("backHeroBtn").addEventListener("click", () => showView("hero"));
document.getElementById("brandLink").addEventListener("click", (e) => {
  e.preventDefault();
  tab = "pros";
  document.querySelectorAll(".m-tab").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === "pros" ? "true" : "false"));
  if (getSession()) {
    updateCountryOptions();
    render();
    showView("app");
  } else {
    showView("hero");
    updateCountryOptions();
    render();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.getElementById("goLearnBtn").addEventListener("click", () => showView("app"));
document.getElementById("goTeachBtn").addEventListener("click", () => {
  if (getSession()) startProRegister();
  else openAuthModal(lang, onSignedIn, "login", null, true);
});
document.getElementById("authBtn").addEventListener("click", () => {
  if (getSession()) openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
  else openAuthModal(lang, onSignedIn, "login");
});
const jumpTab = (nextTab) => {
  if (nextTab === "chat" && tab !== "chat") tabBeforeChat = tab;
  tab = nextTab;
  document.querySelectorAll(".m-tab").forEach((x) => x.setAttribute("aria-selected", x.dataset.tab === nextTab ? "true" : "false"));
  updateCountryOptions();
  render();
  if (!(nextTab === "chat" && isPhone())) document.getElementById("appView").scrollIntoView({ behavior: "smooth" });
};
document.getElementById("navFavBtn").addEventListener("click", () => jumpTab("favs"));
const ldBtn = document.getElementById("langDdBtn");
const ldMenu = document.getElementById("langDdMenu");
if (ldBtn && ldMenu) {
  ldBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    ldMenu.style.display = ldMenu.style.display === "block" ? "none" : "block";
  });
  document.querySelectorAll(".ld-opt").forEach((b) => b.addEventListener("click", () => {
    applyLang(b.dataset.ld);
    const lbl = document.getElementById("langDdLabel");
    if (lbl) lbl.textContent = b.dataset.ld.toUpperCase();
    document.querySelectorAll(".ld-opt").forEach((x) => x.classList.toggle("is-active", x.dataset.ld === b.dataset.ld));
    ldMenu.style.display = "none";
  }));
  document.addEventListener("click", () => { ldMenu.style.display = "none"; });
}
document.querySelectorAll("[data-flang]").forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  applyLang(a.dataset.flang);
  window.scrollTo({ top: 0, behavior: "smooth" });
}));
const topNav = document.querySelector(".nav");
const syncNavScroll = () => { if (topNav) topNav.classList.toggle("is-scrolled", window.scrollY > 56); };
window.addEventListener("scroll", syncNavScroll, { passive: true });
syncNavScroll();
const pbb = document.getElementById("proBannerBtn");
if (pbb) pbb.addEventListener("click", () => openAuthModal(lang, onSignedIn, "signup", null, true));
function startProRegister() {
  window.__wlDetailBack = null;
  openProRegister({ lang, openDetail, closeDetail, onDone: () => { showView("app"); loadData(); } });
}
window.addEventListener("wl:pro-register", startProRegister);
document.getElementById("navConsultsBtn").addEventListener("click", () => jumpTab("consults"));
document.getElementById("navChatBtn").addEventListener("click", () => jumpTab("chat"));
document.querySelectorAll(".qcat").forEach((b) => b.addEventListener("click", () => {
  document.getElementById("qInput").value = b.dataset.qq || "";
  jumpTab("pros");
}));
document.querySelectorAll(".seo-link").forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("qInput").value = a.dataset.seoQ || "";
  document.getElementById("countrySelect").value = a.dataset.seoC || "ALL";
  document.getElementById("extraSelect").value = a.dataset.seoOnline ? "ONLINE" : "ALL";
  jumpTab("pros");
}));
document.getElementById("pointChip").addEventListener("click", () => openWalletSheet({ lang, pointBalance, openDetail, closeDetail }));
document.getElementById("locChip").style.cursor = "pointer";
document.getElementById("locChip").addEventListener("click", () => {
  openRegionModal({
    lang,
    currentCountry: document.getElementById("countrySelect").value,
    onSelect: (country, cityQuery) => {
      const sel = document.getElementById("countrySelect");
      sel.value = country || "ALL";
      document.getElementById("qInput").value = cityQuery || "";
      render();
    }
  });
});
document.getElementById("supportFab").addEventListener("click", () => openSupportSheet({ lang, openDetail }));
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
document.getElementById("authModal").addEventListener("click", (e) => { if (e.target.id === "authModal" && !document.querySelector("#authModalContent [data-role], #authCode, #authPw2")) closeAuthModal(); });
document.getElementById("closeDetail").addEventListener("click", closeDetail);
document.getElementById("detailSheet").addEventListener("click", (e) => { if (e.target.id === "detailSheet") closeDetail(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDetail(); closeAuthModal(); } });

(async () => {
  loadStoredSession();
  const fromOAuth = await consumeOAuthCallback();
  showReturnError(lang);
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileTabMenu = document.getElementById("mobileTabMenu");
function renderMobileTabMenu() {
  if (!mobileTabMenu) return;
  const d = COPY[lang] || COPY.de;
  const cntOf = (id) => document.getElementById(id)?.textContent || "";
  const tabs = [
    ["pros", d.tabPros || "Lehrkräfte", cntOf("cntPros")],
    ["students", d.tabStudents || "Schüler gesucht", cntOf("cntStudents")],
    ["jobs", d.tabJobs || "Auditions & Jobs", cntOf("cntJobs")],
    ["events", d.tabEvents || "Termine", cntOf("cntEvents")],
    ["news", d.tabNews || "News", cntOf("cntNews")],
  ];
  const isLoggedIn = !!getSession();
  const favTxt = document.getElementById("navFavBtn")?.textContent?.trim() || "♥ 0";
  const cBtn = document.getElementById("navConsultsBtn");
  const chBtn = document.getElementById("navChatBtn");
  const authEl = document.getElementById("authBtn");
  mobileTabMenu.innerHTML = tabs.map(([key, label]) =>
    `<button type="button" data-mtab="${key}" class="${tab === key ? "is-active" : ""}"><span>${esc(label)}</span></button>`
  ).join("") + `<div class="mtm-sep"></div>` +
    (isLoggedIn ? `<button type="button" data-mact="navFavBtn"><span>${esc(favTxt)}</span></button>` : "") +
    (isLoggedIn && cBtn ? `<button type="button" data-mact="navConsultsBtn"><span>${esc(cBtn.textContent.trim())}</span></button>` : "") +
    (isLoggedIn && chBtn ? `<button type="button" data-mact="navChatBtn"><span>${esc(chBtn.textContent.trim())}</span></button>` : "") +
    (authEl ? `<button type="button" data-mact="authBtn"><span>${esc(authEl.textContent.trim())}</span></button>` : "");
  mobileTabMenu.querySelectorAll("[data-mtab]").forEach((b) => {
    b.addEventListener("click", () => {
      const k = b.getAttribute("data-mtab");
      document.querySelector(`.mode-tabs .m-tab[data-tab="${k}"]`)?.click();
      mobileMenuBtn.closest(".nav-right")?.classList.remove("is-menu-open");
      mobileTabMenu.style.display = "none";
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      document.getElementById("appView")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  mobileTabMenu.querySelectorAll("[data-mact]").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.getAttribute("data-mact");
      document.getElementById(id)?.click();
      mobileMenuBtn.closest(".nav-right")?.classList.remove("is-menu-open");
      mobileTabMenu.style.display = "none";
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}
if (mobileMenuBtn && mobileTabMenu) {
  const navRightEl = mobileMenuBtn.closest(".nav-right");
  mobileMenuBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const willOpen = !navRightEl.classList.contains("is-menu-open");
    if (willOpen) renderMobileTabMenu();
    navRightEl.classList.toggle("is-menu-open", willOpen);
    mobileTabMenu.style.display = willOpen ? "flex" : "none";
    mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", (e) => {
    if (navRightEl && !navRightEl.contains(e.target)) {
      navRightEl.classList.remove("is-menu-open");
      mobileTabMenu.style.display = "none";
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

document.addEventListener("contextmenu", (e) => {
  if (e.target && e.target.closest && e.target.closest("img, iframe, video, .c-img, .partner-gal-img, .pro-sticky img, #ytWrap")) {
    e.preventDefault();
  }
});
document.addEventListener("dragstart", (e) => {
  if (e.target && e.target.tagName === "IMG") e.preventDefault();
});

window.addEventListener("wl:open-chat", (e) => {
  const d = e.detail || {};
  if (d.id) {
    window.__wlActiveConvId = d.id;
    tab = "chat";
    render();
  }
});

applyLang(lang);
  if (fromOAuth || getSession()) showView("app");
  else showView("hero");
  if (getSession()) afterSignIn(lang, onSignedIn, { askRole: fromOAuth });
  await loadData();
})();
