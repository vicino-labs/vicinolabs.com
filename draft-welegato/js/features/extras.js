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
        const rows = await adminListUsers();
        body.innerHTML = `<div style="margin-bottom:8px;color:var(--muted);font-size:0.78rem;">${isKo ? `총 ${(rows || []).length}명` : `Total ${(rows || []).length}`}</div>` +
          (rows || []).map((u) => `<div style="padding:9px 4px;border-bottom:1px solid #EFE9DF;">
            <strong>${esc(u.name || u.display_name || "—")}</strong>
            <span style="font-size:0.75rem;color:var(--muted);margin-left:6px;">${esc([u.email, u.role || (u.is_pro ? "PRO" : "")].filter(Boolean).join(" · "))}</span>
          </div>`).join("");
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
