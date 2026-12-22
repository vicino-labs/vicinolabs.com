// All remaining welegato RPCs & Edge Functions (excluding Play Billing which is Android-only)
import { sbRpc, sbGet, sbFn, getSession } from "../supabase.js?v=swiss132";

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
  try { return Number(await sbRpc("get_total_unread_count")) || 0; } catch (_) { return 0; }
}

export async function fetchNewLessonRequestCount() {
  if (!getSession()) return 0;
  try { return Number(await sbRpc("count_new_lesson_requests")) || 0; } catch (_) { return 0; }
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
  return sbRpc("submit_report", { reported: reportedId, context, context_id: contextId, reason, details });
}

// --- Admin-only RPCs ---
export async function adminListPros() { return sbRpc("admin_list_pros"); }
export async function adminSetVerified(id, on) { return sbRpc("admin_set_verified", { p_id: id, p_on: Boolean(on) }); }
export async function adminSetPartner(id, on) { return sbRpc("admin_set_partner", { p_id: id, p_on: Boolean(on) }); }
export async function adminListUsers() { return sbRpc("admin_list_users"); }
export async function adminListReports(onlyOpen = true) { return sbRpc("admin_list_reports", { only_open: Boolean(onlyOpen) }); }
export async function adminResolveReport(reportId, status, note = "") {
  return sbRpc("admin_resolve_report", { report_id: reportId, new_status: status, note });
}
export async function adminRegionSummary() { return sbRpc("admin_region_interest_summary"); }

// Full 6-tab Admin Console matching the original Flutter app
export async function openAdminModal(openSheetFn, esc, lang = "ko") {
  const isKo = lang === "ko";
  openSheetFn(isKo ? "🛡 관리자 콘솔" : "🛡 Admin Console", `
    <div style="display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap;">
      <button type="button" class="btn btn-wine press" data-adm-tab="pros" style="padding:6px 11px;font-size:0.78rem;">${isKo ? "프로 전체" : "Pros"}</button>
      <button type="button" class="btn btn-outline press" data-adm-tab="users" style="padding:6px 11px;font-size:0.78rem;">${isKo ? "회원 전체" : "Users"}</button>
      <button type="button" class="btn btn-outline press" data-adm-tab="reports" style="padding:6px 11px;font-size:0.78rem;">${isKo ? "신고 처리" : "Reports"}</button>
      <button type="button" class="btn btn-outline press" data-adm-tab="jobs" style="padding:6px 11px;font-size:0.78rem;">${isKo ? "채용 공고 심사" : "Jobs"}</button>
      <button type="button" class="btn btn-outline press" data-adm-tab="regions" style="padding:6px 11px;font-size:0.78rem;">${isKo ? "지역 오픈 요청" : "Regions"}</button>
    </div>
    <div id="admBody" style="max-height:62vh;overflow-y:auto;font-size:0.86rem;"></div>
  `);
  const body = document.getElementById("admBody");
  const loadTab = async (t) => {
    document.querySelectorAll("[data-adm-tab]").forEach((b) => {
      b.className = "btn press " + (b.dataset.admTab === t ? "btn-wine" : "btn-outline");
    });
    body.innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);">${isKo ? "불러오는 중…" : "Loading…"}</div>`;
    try {
      if (t === "pros") {
        const all = (await adminListPros()) || [];
        let pq = "";
        const renderPros = () => {
          const list = all.filter((p) => !pq || [p.display_name, p.account_name, p.email, ...(p.category_labels || [])].join(" ").toLowerCase().includes(pq));
          document.getElementById("admProCnt").textContent = `${list.length} / ${all.length}`;
          document.getElementById("admProList").innerHTML = list.map((p) => {
            const verified = p.is_verified === true;
            const partner = p.is_partner === true;
            const name = p.display_name || p.account_name || p.id;
            const cats = Array.isArray(p.category_labels) ? p.category_labels.join(", ") : "";
            const vis = p.listed_in_search === false ? (isKo ? "숨김" : "Hidden") : (p.is_public ? (isKo ? "모두에게 공개" : "Public") : "");
            const meta = [p.email, cats, vis].filter(Boolean).join(" · ");
            return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 4px;border-bottom:1px solid #EFE9DF;">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                ${p.photo_path ? `<img src="${esc(p.photo_path)}" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover;flex:0 0 40px;background:var(--surface);" />` : `<div style="width:40px;height:40px;border-radius:50%;background:var(--surface);flex:0 0 40px;display:flex;align-items:center;justify-content:center;color:var(--muted);">♪</div>`}
                <div style="min-width:0;">
                  <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(name)}${verified ? " ✓" : ""}</strong>
                  <span style="display:block;font-size:0.74rem;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(meta)}</span>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex:0 0 auto;">
                <button type="button" class="btn press ${partner ? "btn-wine" : "btn-outline"}" data-adm-prt="${esc(p.id)}" data-adm-on="${partner ? "0" : "1"}" style="padding:5px 9px;font-size:0.74rem;">${partner ? "✓ 제휴" : "제휴"}</button>
                <button type="button" class="btn press ${verified ? "btn-wine" : "btn-outline"}" data-adm-ver="${esc(p.id)}" data-adm-on="${verified ? "0" : "1"}" style="padding:5px 9px;font-size:0.74rem;">${verified ? "✓ 인증" : "인증"}</button>
              </div>
            </div>`;
          }).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">No data</div>`;
          document.querySelectorAll("[data-adm-ver]").forEach((btn) => btn.addEventListener("click", async () => {
            btn.disabled = true;
            try { await adminSetVerified(btn.dataset.admVer, btn.dataset.admOn === "1"); loadTab("pros"); }
            catch (e) { alert(e.message || String(e)); btn.disabled = false; }
          }));
          document.querySelectorAll("[data-adm-prt]").forEach((btn) => btn.addEventListener("click", async () => {
            btn.disabled = true;
            try { await adminSetPartner(btn.dataset.admPrt, btn.dataset.admOn === "1"); loadTab("pros"); }
            catch (e) { alert(e.message || String(e)); btn.disabled = false; }
          }));
        };
        body.innerHTML = `
          <input id="admProSearch" type="search" placeholder="${isKo ? "이름·이메일로 찾기" : "Search name or email"}" style="width:100%;padding:9px 12px;border:1px solid var(--line);border-radius:999px;font-family:inherit;font-size:0.84rem;margin-bottom:6px;outline:none;" />
          <div id="admProCnt" style="font-size:0.75rem;color:var(--muted);margin-bottom:6px;"></div>
          <div id="admProList"></div>
        `;
        document.getElementById("admProSearch").addEventListener("input", (e) => { pq = e.target.value.trim().toLowerCase(); renderPros(); });
        renderPros();
      } else if (t === "users") {
        const all = (await adminListUsers()) || [];
        const prosCnt = all.filter((u) => u.is_pro).length;
        const memCnt = all.length - prosCnt;
        let uf = "all", uq = "";
        const renderUsers = () => {
          const list = all.filter((u) => {
            if (uf === "members" && u.is_pro) return false;
            if (uf === "pros" && !u.is_pro) return false;
            const nm = u.pro_name || u.account_name || "";
            if (uq && ![nm, u.email, u.phone_country].join(" ").toLowerCase().includes(uq)) return false;
            return true;
          });
          document.getElementById("admUserList").innerHTML = list.map((u) => {
            const nm = u.pro_name || u.account_name || "—";
            const dStr = u.created_at ? new Date(u.created_at).toLocaleDateString(isKo ? "ko-KR" : "de-DE") : "";
            const ph = u.phone_verified ? (u.phone_country ? `+${u.phone_country}` : (isKo ? "휴대폰 인증" : "Verified")) : (isKo ? "휴대폰 미인증" : "No phone");
            return `<div data-adm-u="${esc(u.id)}" style="padding:10px 6px;border-bottom:1px solid #EFE9DF;cursor:pointer;border-radius:8px;transition:background .15s;" onmouseover="this.style.background='#FAF7F2'" onmouseout="this.style.background=''">
              <strong style="display:block;font-size:0.9rem;">${esc(nm)}${u.is_pro ? ` <span style="font-weight:500;color:var(--wine);font-size:0.78rem;">· ${isKo ? "프로" : "PRO"}</span>` : ""}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:2px;">${esc([u.email, dStr ? (isKo ? `가입 ${dStr}` : dStr) : "", ph].filter(Boolean).join(" · "))}</div>
            </div>`;
          }).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">No data</div>`;
          document.querySelectorAll("[data-adm-u]").forEach((el) => el.addEventListener("click", () => {
            const u = all.find((x) => x.id === el.dataset.admU);
            if (!u) return;
            const nm = u.pro_name || u.account_name || "—";
            const dStr = u.created_at ? new Date(u.created_at).toLocaleString(isKo ? "ko-KR" : "de-DE") : "—";
            const lStr = u.last_sign_in_at ? new Date(u.last_sign_in_at).toLocaleString(isKo ? "ko-KR" : "de-DE") : "—";
            body.innerHTML = `
              <button type="button" id="admBackUsers" class="btn btn-outline press" style="margin-bottom:12px;padding:5px 11px;font-size:0.78rem;">← ${isKo ? "회원 목록으로" : "Back"}</button>
              <div style="border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--paper);display:grid;gap:8px;font-size:0.86rem;">
                <strong style="font-size:1.08rem;">${esc(nm)}${u.is_pro ? ` <span style="color:var(--wine);font-size:0.8rem;">· PRO</span>` : ""}</strong>
                <div><strong>${isKo ? "이메일" : "Email"}</strong>: ${esc(u.email || "—")}</div>
                <div><strong>${isKo ? "계정 이름" : "Account name"}</strong>: ${esc(u.account_name || "—")}</div>
                <div><strong>${isKo ? "프로 이름" : "Pro name"}</strong>: ${esc(u.pro_name || "—")}</div>
                <div><strong>${isKo ? "가입일" : "Joined"}</strong>: ${esc(dStr)}</div>
                <div><strong>${isKo ? "최근 로그인" : "Last sign-in"}</strong>: ${esc(lStr)}</div>
                <div><strong>${isKo ? "휴대폰 인증" : "Phone"}</strong>: ${u.phone_verified ? (u.phone_country ? `+${esc(u.phone_country)} ✓` : "✓") : (isKo ? "미인증" : "Unverified")}</div>
                <div style="font-size:0.74rem;color:var(--muted);word-break:break-all;">ID: ${esc(u.id)}</div>
                <button type="button" id="admChatUserBtn" class="btn btn-wine press" style="margin-top:6px;padding:9px 14px;font-size:0.84rem;">💬 ${isKo ? "채팅방 열기 / 바로 메시지 보내기" : "Open chat / Message"}</button>
              </div>
            `;
            document.getElementById("admBackUsers").addEventListener("click", () => loadTab("users"));
            document.getElementById("admChatUserBtn").addEventListener("click", async () => {
              const btn = document.getElementById("admChatUserBtn");
              btn.disabled = true;
              try {
                const cid = await sbRpc("find_conversation_with", { other_user: u.id }).catch(() => null);
                if (cid) {
                  document.getElementById("detailClose")?.click();
                  window.dispatchEvent(new CustomEvent("wl:open-chat", { detail: { id: cid, otherId: u.id, name: nm } }));
                } else {
                  const msg = prompt(isKo ? `${nm}님에게 보낼 첫 메시지를 입력하세요:` : `First message to ${nm}:`);
                  if (msg && msg.trim()) {
                    await sbRpc("request_consultation", { recipient: u.id, message: msg.trim(), as_pro: false });
                    alert(isKo ? "✓ 메시지를 보냈습니다!" : "✓ Message sent!");
                  }
                }
              } catch (err) { alert(err.message || String(err)); }
              btn.disabled = false;
            });
          }));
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
      } else if (t === "reports") {
        const rows = (await adminListReports(true)) || [];
        body.innerHTML = rows.map((r) => `<div style="padding:10px 4px;border-bottom:1px solid #EFE9DF;">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
            <strong>${esc(r.reason || "report")}</strong>
            <button type="button" class="btn btn-outline press" data-adm-res="${esc(r.id)}" style="padding:4px 10px;font-size:0.74rem;">${isKo ? "처리 완료" : "Resolve"}</button>
          </div>
          <div style="font-size:0.78rem;color:var(--ink-soft);margin-top:4px;">${esc(r.details || "")}</div>
        </div>`).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">${isKo ? "열린 신고가 없어요." : "No open reports."}</div>`;
        body.querySelectorAll("[data-adm-res]").forEach((btn) => btn.addEventListener("click", async () => {
          btn.disabled = true;
          try { await adminResolveReport(btn.dataset.admRes, "resolved", "Resolved via web admin"); loadTab("reports"); }
          catch (e) { alert(e.message || String(e)); btn.disabled = false; }
        }));
      } else if (t === "jobs") {
        const rows = (await sbGet("job_posts?order=created_at.desc&limit=300&select=id,org_name,title,country,city,status,deadline")) || [];
        const pend = rows.filter((j) => j.status === "pending");
        const appr = rows.filter((j) => j.status === "approved");
        const past = rows.filter((j) => j.status !== "pending" && j.status !== "approved");
        const jItem = (j) => `<div style="padding:8px 4px;border-bottom:1px solid #EFE9DF;">
          <strong style="display:block;font-size:0.86rem;">${esc(j.title || "—")}</strong>
          <span style="font-size:0.74rem;color:var(--muted);">${esc([j.org_name, j.city || j.country, j.deadline].filter(Boolean).join(" · "))}</span>
        </div>`;
        body.innerHTML = `
          <div style="font-weight:700;margin:6px 0;">${isKo ? `심사 대기 (${pend.length})` : `Pending (${pend.length})`}</div>
          ${pend.length ? pend.map(jItem).join("") : `<div style="font-size:0.8rem;color:var(--muted);margin-bottom:10px;">${isKo ? "심사할 공고가 없어요." : "No pending posts."}</div>`}
          <details style="margin:10px 0;"><summary style="cursor:pointer;font-weight:600;padding:6px 0;">${isKo ? `게시 중 (${appr.length})` : `Live (${appr.length})`}</summary>${appr.map(jItem).join("")}</details>
          <details style="margin:10px 0;"><summary style="cursor:pointer;font-weight:600;padding:6px 0;">${isKo ? `지난 공고 (${past.length})` : `Past (${past.length})`}</summary>${past.map(jItem).join("")}</details>
        `;
      } else if (t === "regions") {
        const rows = (await adminRegionSummary()) || [];
        body.innerHTML = rows.map((r) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 4px;border-bottom:1px solid #EFE9DF;">
          <strong>${esc([r.country, r.city].filter(Boolean).join(" · "))}</strong>
          <span style="font-size:0.78rem;color:var(--muted);">${isKo ? `전체 ${r.total} (프로 ${r.pros} · 학생 ${r.students})` : `Total ${r.total} (Pro ${r.pros} · Student ${r.students})`}</span>
        </div>`).join("") || `<div style="padding:20px;text-align:center;color:var(--muted);">${isKo ? "아직 요청이 없어요." : "No requests yet."}</div>`;
      }
    } catch (e) {
      body.innerHTML = `<div style="padding:16px;color:#B42318;">${esc(e.message || String(e))}</div>`;
    }
  };
  document.querySelectorAll("[data-adm-tab]").forEach((b) => b.addEventListener("click", () => loadTab(b.dataset.admTab)));
  loadTab("pros");
}
