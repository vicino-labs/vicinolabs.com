// All remaining welegato RPCs & Edge Functions (excluding Play Billing which is Android-only)
import { sbRpc, sbFn, getSession } from "../supabase.js?v=swiss51";

export const ADMIN_EMAIL = "vicinolabs@gmail.com";

export function isAdminSession() {
  const s = getSession();
  const em = (s?.user?.email || "").toLowerCase();
  return em === ADMIN_EMAIL;
}

export async function syncLocaleToDb(lang) {
  if (!getSession()) return;
  try { await sbRpc("set_my_locale", { p_locale: lang }); } catch (_) {}
}

export async function fetchTotalUnreadCount() {
  if (!getSession()) return 0;
  try {
    const n = await sbRpc("get_total_unread_count");
    return Number(n) || 0;
  } catch (_) { return 0; }
}

export async function fetchNewLessonRequestCount() {
  if (!getSession()) return 0;
  try {
    const n = await sbRpc("count_new_lesson_requests");
    return Number(n) || 0;
  } catch (_) { return 0; }
}

export async function markLessonRequestsSeen() {
  if (!getSession()) return;
  try { await sbRpc("mark_lesson_requests_seen"); } catch (_) {}
}

export async function reopenLessonRequest(id) {
  return sbRpc("reopen_lesson_request", { p_id: id });
}

export async function cancelProRegistration() {
  return sbRpc("cancel_pro_registration");
}

export async function getMyReferralStatus() {
  return sbRpc("get_my_referral_status");
}

export async function deleteMyAccount() {
  return sbFn("delete-account", {});
}

export async function checkBlockStatus(otherUserId) {
  try {
    const rows = await sbRpc("block_status", { other: otherUserId });
    const row = Array.isArray(rows) ? rows[0] : null;
    return { iBlocked: row?.i_blocked === true, blockedMe: row?.blocked_me === true };
  } catch (_) {
    return { iBlocked: false, blockedMe: false };
  }
}

export async function submitReport({ reportedId, context = "chat", contextId = null, reason = "other", details = "" }) {
  return sbRpc("submit_report", {
    reported: reportedId,
    context,
    context_id: contextId,
    reason,
    details,
  });
}

// --- Admin-only RPCs ---
export async function adminListPros() { return sbRpc("admin_list_pros"); }
export async function adminSetVerified(id, on) { return sbRpc("admin_set_verified", { p_id: id, p_on: Boolean(on) }); }
export async function adminListUsers() { return sbRpc("admin_list_users"); }
export async function adminListReports(onlyOpen = true) { return sbRpc("admin_list_reports", { only_open: Boolean(onlyOpen) }); }
export async function adminResolveReport(reportId, status, note = "") {
  return sbRpc("admin_resolve_report", { report_id: reportId, new_status: status, note });
}

// Clean modal renderer for Admin Console (pros / users / reports)
export async function openAdminModal(openSheetFn, esc, lang = "ko") {
  const isKo = lang === "ko";
  openSheetFn(isKo ? "🛡 관리자 콘솔" : "🛡 Admin Console", `
    <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
      <button type="button" class="btn btn-wine press" data-adm-tab="pros">${isKo ? "프로 인증 관리" : "Pros"}</button>
      <button type="button" class="btn btn-outline press" data-adm-tab="users">${isKo ? "전체 회원" : "Users"}</button>
      <button type="button" class="btn btn-outline press" data-adm-tab="reports">${isKo ? "신고 관리" : "Reports"}</button>
    </div>
    <div id="admBody" style="max-height:60vh;overflow-y:auto;font-size:0.86rem;"></div>
  `);
  const body = document.getElementById("admBody");
  const loadTab = async (t) => {
    document.querySelectorAll("[data-adm-tab]").forEach((b) => {
      b.className = "btn press " + (b.dataset.admTab === t ? "btn-wine" : "btn-outline");
    });
    body.innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);">${isKo ? "불러오는 중…" : "Loading…"}</div>`;
    try {
      if (t === "pros") {
        const rows = await adminListPros();
        body.innerHTML = (rows || []).map((p) => {
          const verified = p.is_verified === true;
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 4px;border-bottom:1px solid #EFE9DF;">
            <div style="min-width:0;">
              <strong style="display:block;">${esc(p.display_name || p.account_name || p.id)}</strong>
              <span style="font-size:0.75rem;color:var(--muted);">${esc([p.country, p.email].filter(Boolean).join(" · "))}</span>
            </div>
            <button type="button" class="btn press ${verified ? "btn-outline" : "btn-wine"}" data-adm-ver="${esc(p.id)}" data-adm-on="${verified ? "0" : "1"}" style="padding:5px 10px;font-size:0.75rem;flex:0 0 auto;">
              ${verified ? (isKo ? "인증 해제" : "Revoke") : (isKo ? "인증 부여" : "Verify")}
            </button>
          </div>`;
        }).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">No data</div>`;
        body.querySelectorAll("[data-adm-ver]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            btn.disabled = true;
            try {
              await adminSetVerified(btn.dataset.admVer, btn.dataset.admOn === "1");
              loadTab("pros");
            } catch (e) { alert(e.message || String(e)); btn.disabled = false; }
          });
        });
      } else if (t === "users") {
        const all = (await adminListUsers()) || [];
        const prosCnt = all.filter((u) => u.is_pro).length;
        const memCnt = all.length - prosCnt;
        let uf = "all", uq = "";
        const renderUsers = () => {
          const list = all.filter((u) => {
            if (uf === "members" && u.is_pro) return false;
            if (uf === "pros" && !u.is_pro) return false;
            if (uq && ![u.name, u.display_name, u.email, u.phone].join(" ").toLowerCase().includes(uq)) return false;
            return true;
          });
          document.getElementById("admUserList").innerHTML = list.map((u) => {
            const dStr = u.created_at ? new Date(u.created_at).toLocaleDateString(isKo ? "ko-KR" : "de-DE") : "";
            const ph = u.phone ? esc(u.phone) : (isKo ? "휴대폰 미인증" : "No phone");
            return `<div style="padding:10px 4px;border-bottom:1px solid #EFE9DF;">
              <strong style="display:block;font-size:0.9rem;">${esc(u.name || u.display_name || "—")}${u.is_pro ? ` <span style="font-weight:500;color:var(--wine);font-size:0.78rem;">· ${isKo ? "프로" : "PRO"}</span>` : ""}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:2px;">${esc([u.email, dStr ? (isKo ? `가입 ${dStr}` : dStr) : "", ph].filter(Boolean).join(" · "))}</div>
            </div>`;
          }).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">No data</div>`;
        };
        body.innerHTML = `
          <input id="admUserSearch" type="search" placeholder="${isKo ? "이름·이메일로 찾기" : "Search name or email"}" style="width:100%;padding:9px 12px;border:1px solid var(--line);border-radius:999px;font-family:inherit;font-size:0.84rem;margin-bottom:10px;outline:none;" />
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn btn-wine press" data-uf="all" style="padding:5px 11px;font-size:0.76rem;">${isKo ? `전체 ${all.length}` : `All ${all.length}`}</button>
            <button type="button" class="btn btn-outline press" data-uf="members" style="padding:5px 11px;font-size:0.76rem;">${isKo ? `일반 회원 ${memCnt}` : `Members ${memCnt}`}</button>
            <button type="button" class="btn btn-outline press" data-uf="pros" style="padding:5px 11px;font-size:0.76rem;">${isKo ? `프로 ${prosCnt}` : `Pros ${prosCnt}`}</button>
          </div>
          <div id="admUserList"></div>
        `;
        body.querySelectorAll("[data-uf]").forEach((b) => b.addEventListener("click", () => {
          uf = b.dataset.uf;
          body.querySelectorAll("[data-uf]").forEach((x) => { x.className = "btn press " + (x.dataset.uf === uf ? "btn-wine" : "btn-outline"); });
          renderUsers();
        }));
        document.getElementById("admUserSearch").addEventListener("input", (e) => { uq = e.target.value.trim().toLowerCase(); renderUsers(); });
        renderUsers();
      } else {
        const rows = await adminListReports(true);
        body.innerHTML = (rows || []).map((r) => `<div style="padding:10px 4px;border-bottom:1px solid #EFE9DF;">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
            <strong>${esc(r.reason || "report")}</strong>
            <button type="button" class="btn btn-outline press" data-adm-res="${esc(r.id)}" style="padding:4px 10px;font-size:0.74rem;">${isKo ? "처리 완료" : "Resolve"}</button>
          </div>
          <div style="font-size:0.78rem;color:var(--ink-soft);margin-top:4px;">${esc(r.details || "")}</div>
        </div>`).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">${isKo ? "열린 신고가 없어요." : "No open reports."}</div>`;
        body.querySelectorAll("[data-adm-res]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            btn.disabled = true;
            try { await adminResolveReport(btn.dataset.admRes, "resolved", "Resolved via web admin"); loadTab("reports"); }
            catch (e) { alert(e.message || String(e)); btn.disabled = false; }
          });
        });
      }
    } catch (e) {
      body.innerHTML = `<div style="padding:16px;color:#B42318;">${esc(e.message || String(e))}</div>`;
    }
  };
  document.querySelectorAll("[data-adm-tab]").forEach((b) => b.addEventListener("click", () => loadTab(b.dataset.admTab)));
  loadTab("pros");
}
