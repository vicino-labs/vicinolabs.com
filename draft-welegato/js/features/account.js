import { renderPasskeySection } from "./passkey.js?v=swiss137";
import { esc, pickI18n } from "../config.js?v=swiss137";
import { getSession, sbGet, sbRpc, sbFn } from "../supabase.js?v=swiss137";
import { isAdminSession, openAdminModal, cancelProRegistration, deleteMyAccount, getMyReferralStatus, reopenLessonRequest } from "./extras.js?v=swiss137";
import { openAccountSettings } from "./account_settings.js?v=swiss137";
import { ACCOUNT_TEXT } from "./account_text.js?v=swiss137";
import { PRO_TEXT } from "./pro_text.js?v=swiss137";
import { openUserProfileEdit, openProProfileEdit } from "./profile_edit.js?v=swiss137";

export async function openWalletSheet({ lang, pointBalance, openDetail, closeDetail, onBack }) {
  const session = getSession();
  if (!session) return;
  const uid = session.user.id;
  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "포인트 · Pro+ 구독" : lang === "en" ? "Points & Pro+" : "Punkte & Pro+";
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);padding:20px 0;text-align:center;">…</div>`;
  document.getElementById("detailFoot").innerHTML =
    (onBack ? `<button type="button" class="btn btn-outline press" id="wlBackBtn" style="flex:1;">${esc(lang === "ko" ? "← 마이페이지로" : "← Back")}</button>` : "")
    + `<button type="button" class="btn btn-outline press" id="wlCloseBtn" style="flex:1;">${esc(lang === "ko" ? "닫기" : "Close")}</button>`;
  document.getElementById("wlBackBtn")?.addEventListener("click", onBack);
  document.getElementById("wlCloseBtn")?.addEventListener("click", () => (typeof closeDetail === "function" ? closeDetail() : document.getElementById("closeDetail")?.click()));
  openDetail();

  try {
    const [pkgs, plans, subs, tx] = await Promise.all([
      sbGet("point_packages?active=eq.true&order=sort_order.asc").catch(() => []),
      sbGet("subscription_plans?active=eq.true&order=sort_order.asc").catch(() => []),
      sbGet(`subscriptions?user_id=eq.${uid}&order=updated_at.desc&limit=1`).catch(() => []),
      sbGet(`point_transactions?user_id=eq.${uid}&order=created_at.desc&limit=30`).catch(() => [])
    ]);
    const mySub = Array.isArray(subs) && subs[0] ? subs[0] : null;
    const subStatus = mySub ? `${mySub.status || ""}` : (lang === "ko" ? "구독 없음" : lang === "en" ? "Inactive" : "Kein Abo");
    const tabBtn = (id, label, active) => `<button type="button" data-wl-tab="${id}" class="btn press ${active ? "btn-wine" : "btn-outline"}" style="flex:1;padding:8px 10px;font-size:0.82rem;border-radius:10px;">${esc(label)}</button>`;

    const pkgsHtml = (pkgs || []).map((k) => {
      const rawName = pickI18n(k.label_i18n, lang, "");
      const label = (rawName && !/^points_\d+$/.test(rawName)) ? rawName : (lang === "ko" ? `${Number(k.points || 0).toLocaleString()} 포인트` : `${Number(k.points || 0).toLocaleString()} Points`);
      const price = k.price_cents != null ? `€${(k.price_cents / 100).toFixed(2)}` : (k.price_eur != null ? `€${k.price_eur}` : "");
      return `<div style="display:flex;justify-content:space-between;align-items:center;border:1px solid #E9E0D1;border-radius:14px;padding:13px 15px;background:#FFFFFF;">
        <div><strong style="font-size:0.94rem;">${esc(label)}</strong><div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">${esc(`${Number(k.points ?? 0).toLocaleString()} P`)}</div></div>
        <button type="button" class="btn btn-wine press" data-buy-pkg="${esc(k.id)}" style="padding:7px 14px;font-size:0.82rem;border-radius:999px;">${esc(price || "Buy")}</button>
      </div>`;
    }).join("") || `<div style="font-size:0.84rem;color:var(--muted);padding:18px;text-align:center;">—</div>`;

    const plansHtml = (plans || []).map((pl) => {
      const label = pickI18n(pl.label_i18n, lang, pl.name || pl.id);
      const price = pl.price_cents != null ? `€${(pl.price_cents / 100).toFixed(2)}` : (pl.price_eur != null ? `€${pl.price_eur}` : "");
      return `<div style="display:flex;justify-content:space-between;align-items:center;border:1px solid #E9E0D1;border-radius:14px;padding:13px 15px;background:#FFFFFF;">
        <div><strong style="font-size:0.94rem;">${esc(label)}</strong><div style="font-size:0.78rem;color:var(--muted);margin-top:2px;">${esc(pl.interval || "")}</div></div>
        <button type="button" class="btn btn-wine press" data-buy-plan="${esc(pl.id)}" style="padding:7px 14px;font-size:0.82rem;border-radius:999px;">${esc(price || "Subscribe")}</button>
      </div>`;
    }).join("") || `<div style="font-size:0.84rem;color:var(--muted);padding:18px;text-align:center;">—</div>`;

    const txHtml = (tx || []).map((t) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.83rem;padding:10px 12px;border-radius:10px;background:#FAF7F2;border:1px solid #EFE9DF;">
      <span>${esc(t.reason || "")} <small style="color:var(--muted);margin-left:6px;">${esc((t.created_at || "").slice(0, 10))}</small></span>
      <strong style="color:${t.delta >= 0 ? "#1F6B43" : "#A1202A"};">${t.delta >= 0 ? "+" : ""}${t.delta} P</strong>
    </div>`).join("") || `<div style="font-size:0.84rem;color:var(--muted);padding:18px;text-align:center;">—</div>`;

    document.getElementById("detailBody").innerHTML = `
      <div style="background:#FCF9F4;border:1px solid #E9E0D1;border-radius:16px;padding:18px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <div style="font-size:0.72rem;color:var(--muted);font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">${esc(lang === "ko" ? "보유 포인트" : lang === "en" ? "Balance" : "Guthaben")}</div>
          <div style="font-size:1.95rem;font-weight:700;color:#6B1D2A;line-height:1.15;margin-top:2px;">${pointBalance} P</div>
        </div>
        <div style="text-align:right;font-size:0.8rem;color:var(--ink-soft);">
          <div><strong>Pro+</strong> · ${esc(subStatus)}</div>
          ${mySub ? `<button type="button" class="btn btn-outline press" id="billingPortalBtn" style="margin-top:8px;padding:5px 12px;font-size:0.75rem;border-radius:999px;">${esc(lang === "ko" ? "구독 관리 ↗" : "Manage ↗")}</button>` : ""}
        </div>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:14px;">
        ${tabBtn("pkg", lang === "ko" ? "포인트 충전" : lang === "en" ? "Points" : "Punkte", true)}
        ${tabBtn("sub", lang === "ko" ? "Pro+ 구독" : "Pro+", false)}
        ${tabBtn("tx", lang === "ko" ? "이용 내역" : lang === "en" ? "History" : "Verlauf", false)}
      </div>

      <div id="wlWaiverWrap">
        <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.78rem;color:var(--ink-soft);margin-bottom:14px;background:#FAF7F2;padding:10px 12px;border-radius:10px;border:1px solid #EFE9DF;cursor:pointer;">
          <input type="checkbox" id="waiverChk" style="margin-top:2px;" />
          <span>${esc(lang === "ko" ? "결제 즉시 디지털 포인트/구독 제공이 시작되며, EU 철회권 포기에 동의합니다." : lang === "en" ? "I agree to immediate delivery and waive the EU 14-day withdrawal right." : "Ich stimme der sofortigen Bereitstellung zu und verzichte auf das Widerrufsrecht.")}</span>
        </label>
      </div>

      <div id="wlTabPkg" style="display:grid;gap:8px;">${pkgsHtml}</div>
      <div id="wlTabSub" style="display:none;gap:8px;">${plansHtml}</div>
      <div id="wlTabTx" style="display:none;gap:6px;">${txHtml}</div>
      <div style="font-size:0.72rem;color:var(--muted);text-align:center;margin-top:14px;">${esc(lang === "ko" ? "Stripe 안전 결제 · EU 계정 지원" : "Secured by Stripe")}</div>`;

    document.querySelectorAll("[data-wl-tab]").forEach((b) => b.addEventListener("click", () => {
      const t = b.dataset.wlTab;
      document.querySelectorAll("[data-wl-tab]").forEach((x) => { x.className = "btn press " + (x.dataset.wlTab === t ? "btn-wine" : "btn-outline"); });
      document.getElementById("wlTabPkg").style.display = t === "pkg" ? "grid" : "none";
      document.getElementById("wlTabSub").style.display = t === "sub" ? "grid" : "none";
      document.getElementById("wlTabTx").style.display = t === "tx" ? "grid" : "none";
      document.getElementById("wlWaiverWrap").style.display = t === "tx" ? "none" : "block";
    }));

    async function checkout(payload) {
      if (!document.getElementById("waiverChk").checked) {
        alert(lang === "ko" ? "먼저 결제 즉시 제공(철회권 포기) 체크박스에 동의해 주세요." : lang === "en" ? "Please check the EU withdrawal waiver first." : "Bitte zuerst dem Widerrufsverzicht zustimmen.");
        return;
      }
      const res = await sbFn("create-checkout", { ...payload, withdrawal_waiver: true, locale: lang });
      if (!res.ok) {
        const msg = res.status === 403 ? (lang === "ko" ? "유럽 밖 계정은 앱스토어 인앱 결제만 가능합니다." : "App Store / Play Store only outside EU.")
          : res.status === 409 ? (lang === "ko" ? "이미 Pro+ 구독 중입니다." : "Already subscribed.")
          : (res.data?.error || `HTTP ${res.status}`);
        alert(msg);
        return;
      }
      if (res.data?.url) window.open(res.data.url, "_blank", "noopener");
    }

    document.querySelectorAll("[data-buy-pkg]").forEach((b) => b.addEventListener("click", () => checkout({ package_id: b.dataset.buyPkg })));
    document.querySelectorAll("[data-buy-plan]").forEach((b) => b.addEventListener("click", () => checkout({ plan_id: b.dataset.buyPlan })));
    const bp = document.getElementById("billingPortalBtn");
    if (bp) bp.addEventListener("click", async () => {
      const res = await sbFn("billing-portal");
      if (res.data?.url) window.open(res.data.url, "_blank", "noopener");
      else alert(res.data?.error || "Portal unavailable");
    });
  } catch (e) {
    document.getElementById("detailBody").textContent = e.message;
  }
}

export async function openMyPageSheet({ lang, pointBalance, openDetail, onLogout }) {
  const session = getSession();
  if (!session) return;
  const uid = session.user.id;
  const isKo = lang === "ko";
  const isEn = lang === "en";
  const appUrl = `https://app.welegato.com/?lang=${lang}`;

  window.__wlDetailBack = null;
  document.getElementById("dHeadTitle").textContent = isKo ? "마이페이지" : isEn ? "Account" : "Mein Konto";
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = `<button class="btn btn-outline press" type="button" id="mpLogoutBtn" style="flex:1;color:#A1202A;border-color:#E7C3C6;">${esc(isKo ? "로그아웃" : isEn ? "Log out" : "Abmelden")}</button>`;
  openDetail();
  document.getElementById("mpLogoutBtn").addEventListener("click", onLogout);

  try {
    const [refCode, myReqs, expertRows, meRows] = await Promise.all([
      sbRpc("get_my_referral_code").catch(() => null),
      sbGet(`lesson_requests?user_id=eq.${uid}&order=created_at.desc&limit=20`).catch(() => []),
      sbGet(`expert_profiles?id=eq.${uid}&select=id,display_name,is_verified,is_partner,listed_in_search`).catch(() => []),
      sbGet(`profiles?id=eq.${uid}&select=display_name`).catch(() => [])
    ]);
    const myPro = Array.isArray(expertRows) && expertRows[0] ? expertRows[0] : null;
    const meta = session.user.user_metadata || {};
    const myName = myPro?.display_name || meRows?.[0]?.display_name || meta.name || meta.full_name || "";
    let favCount = 0;
    try { favCount = JSON.parse(localStorage.getItem("wl_draft_favs") || "[]").length; } catch {}

    const menuRow = (label, right = "", href = null, id = null) => {
      const tag = href ? "a" : "button";
      const attrs = href ? `href="${esc(href)}" target="_blank" rel="noopener"` : `type="button"${id ? ` id="${id}"` : ""}`;
      return `<${tag} ${attrs} class="press" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:12px 14px;background:var(--paper);border:1px solid var(--line);border-radius:12px;text-decoration:none;color:var(--ink);font-family:inherit;font-size:0.88rem;text-align:left;">
        <span>${esc(label)}</span>
        <span style="font-size:0.78rem;color:var(--muted);">${esc(right)} ›</span>
      </${tag}>`;
    };
    const sec = (t) => `<div style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted);margin:18px 0 8px;">${esc(t)}</div>`;

    document.getElementById("detailBody").innerHTML = `
      <button type="button" id="mpAccountBtn" class="press as-card">
        <div style="width:48px;height:48px;border-radius:50%;background:var(--wine-soft);color:var(--wine);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.15rem;">
          ${esc((myName || session.user.email || "?").charAt(0).toUpperCase())}
        </div>
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:1rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(myName || session.user.email || "")}</strong>
          ${myName ? `<div style="font-size:0.78rem;color:var(--muted);overflow:hidden;text-overflow:ellipsis;">${esc(session.user.email || "")}</div>` : ""}
          <span class="as-link">${esc((ACCOUNT_TEXT[lang] || ACCOUNT_TEXT.en).accountInfoEntryTitle)} ›</span>
        </div>
        ${myPro ? `<span class="tag" style="background:var(--wine);color:#FFF8EE;font-weight:700;">PRO</span>` : `<span class="tag" style="background:var(--ivory);color:var(--ink-soft);border:1px solid var(--line);font-size:0.72rem;">${esc(isKo ? "일반 회원" : "Member")}</span>`}
      </button>

      ${sec(isKo ? "초대 · 이벤트" : isEn ? "Invites & Events" : "Einladungen")}
      <div style="display:grid;gap:6px;">
        <div style="background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:11px 14px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.86rem;">${esc(isKo ? "친구 초대 코드" : isEn ? "Referral code" : "Einladungscode")} <strong style="margin-left:6px;letter-spacing:0.05em;">${esc(refCode || "—")}</strong></span>
          ${refCode ? `<button type="button" class="btn btn-outline press" id="copyRefBtn" style="padding:4px 10px;font-size:0.74rem;">${esc(isKo ? "복사" : "Copy")}</button>` : ""}
        </div>
        <form id="claimRefForm" style="display:flex;gap:6px;">
          <input id="claimRefInput" type="text" placeholder="${esc(isKo ? "친구 코드 입력" : "Enter referral code")}" required style="flex:1;border:1px solid var(--line);border-radius:10px;padding:8px 11px;font-family:inherit;font-size:0.84rem;outline:none;" />
          <button class="btn btn-wine press" type="submit" style="padding:7px 13px;font-size:0.8rem;">${esc(isKo ? "등록" : "Claim")}</button>
        </form>
      </div>

      ${sec(isKo ? "활동" : isEn ? "Activity" : "Aktivität")}
      <div style="display:grid;gap:6px;">
        ${menuRow(isKo ? "즐겨찾기(찜)" : isEn ? "Favorites" : "Favoriten", `${favCount}`, null, "mpFavInfo")}
        ${menuRow(isKo ? "내가 올린 찾아요 글" : isEn ? "My lesson requests" : "Meine Anfragen", `${(myReqs || []).length}`, null, "mpMyReqsBtn")}
      </div>

      ${myPro ? `${sec(isKo ? "결제 · 구독" : isEn ? "Billing" : "Zahlung")}
      <div style="display:grid;gap:6px;">
        ${menuRow(isKo ? "포인트 충전 · 내역 (Stripe)" : isEn ? "Points & History (Stripe)" : "Punkte (Stripe)", `${pointBalance} P`, null, "mpOpenWallet")}
        ${menuRow(isKo ? "Pro+ 구독 관리" : isEn ? "Pro+ subscription" : "Pro+ Abo", "", null, "mpOpenSub")}
      </div>` : ""}

      ${isAdminSession() ? `<button type="button" id="mpAdminBtn" class="btn btn-wine press" style="width:100%;margin-bottom:14px;padding:11px 14px;font-size:0.86rem;">🛡 ${esc(isKo ? "관리자 콘솔 (프로 인증 · 회원 · 신고)" : "Admin Console")}</button>` : ""}
      ${sec(isKo ? "설정 · 안내" : isEn ? "Settings & Info" : "Einstellungen")}
      <div style="display:grid;gap:6px;">
        ${menuRow(isKo ? "일반 프로필 수정" : "Edit member profile", "", null, "mpEditUserBtn")}
        ${myPro ? menuRow(isKo ? "프로 프로필 수정 (사진·소개·공개)" : "Edit pro profile", myPro.listed_in_search === false ? (isKo ? "비공개" : "Hidden") : (isKo ? "공개" : "Public"), null, "mpEditProBtn") : ""}
        ${menuRow(isKo ? "내 프로필 상태" : isEn ? "My profile status" : "Profilstatus", myPro ? (myPro.listed_in_search === false ? (isKo ? "비공개" : "Hidden") : (isKo ? "공개" : "Public")) : (isKo ? "일반" : "Member"), null, "mpProfileStatusBtn")}
        ${myPro ? "" : menuRow((PRO_TEXT[lang] || PRO_TEXT.en).submitApplicationButton, "", null, "mpProRegBtn")}
        ${myPro ? `<button type="button" id="mpCancelProBtn" class="btn btn-outline press" style="width:100%;justify-content:flex-start;padding:11px 13px;font-size:0.84rem;border-radius:12px;">${esc(isKo ? "프로 등록 취소" : "Cancel pro registration")}</button>` : ""}
        <button type="button" id="mpDelAcctBtn" class="btn btn-outline press" style="width:100%;justify-content:flex-start;padding:11px 13px;font-size:0.84rem;border-radius:12px;color:#B42318;border-color:#F0C7C5;">${esc(isKo ? "회원 탈퇴 (계정 삭제)" : "Delete account")}</button>
      </div>
      <div id="mpPasskeys"></div>`;
    renderPasskeySection(document.getElementById("mpPasskeys"), lang, esc);

    document.getElementById("mpAccountBtn").addEventListener("click", () => {
      window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      openAccountSettings({ lang, openDetail });
    });
    const cBtn = document.getElementById("copyRefBtn");
    if (cBtn) cBtn.addEventListener("click", () => { navigator.clipboard?.writeText(refCode); cBtn.textContent = "✓"; });
    const euBtn = document.getElementById("mpEditUserBtn");
    if (euBtn) euBtn.addEventListener("click", () => { window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); openUserProfileEdit({ lang, openDetail, onDone: () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }) }); });
    const epBtn = document.getElementById("mpEditProBtn");
    if (epBtn) epBtn.addEventListener("click", () => { window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); openProProfileEdit({ lang, openDetail, onDone: () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }) }); });
    document.getElementById("mpProRegBtn")?.addEventListener("click", () => window.dispatchEvent(new Event("wl:pro-register")));
    const reqsBtn = document.getElementById("mpMyReqsBtn");
    if (reqsBtn) reqsBtn.addEventListener("click", () => {
      window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      document.getElementById("dHeadTitle").textContent = isKo ? "내가 올린 찾아요 글" : "My lesson requests";
      document.getElementById("detailFoot").innerHTML = "";
      document.getElementById("detailBody").innerHTML = (myReqs || []).length
        ? (myReqs || []).map((r) => `<div style="border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:8px;background:var(--paper);">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
              <strong style="font-size:0.9rem;">${esc(r.title || r.instrument || "—")}</strong>
              <span class="tag">${esc(r.status || "open")}</span>
            </div>
            <div style="font-size:0.78rem;color:var(--muted);margin-top:4px;">${esc(r.city || "")}</div>
            ${r.status && r.status !== "open" ? `<button type="button" class="btn btn-outline press" data-reopen-id="${esc(r.id)}" style="margin-top:8px;padding:4px 10px;font-size:0.76rem;">${esc(isKo ? "다시 열기" : "Reopen")}</button>` : ""}
          </div>`).join("")
        : `<div style="padding:20px;text-align:center;color:var(--muted);">${esc(isKo ? "아직 올린 글이 없어요." : "No requests yet.")}</div>`;
      document.querySelectorAll("[data-reopen-id]").forEach((b) => b.addEventListener("click", async () => {
        b.disabled = true;
        try { await reopenLessonRequest(b.dataset.reopenId); alert(isKo ? "다시 열었어요!" : "Reopened!"); } catch (e) { alert(e.message); b.disabled = false; }
      }));
    });
    const favBtn = document.getElementById("mpFavInfo");
    if (favBtn) favBtn.addEventListener("click", () => {
      const topFav = document.getElementById("navFavBtn");
      window.__wlDetailBack = null;
      document.getElementById("closeDetail")?.click();
      topFav?.click();
    });
    const profStatBtn = document.getElementById("mpProfileStatusBtn");
    if (profStatBtn) profStatBtn.addEventListener("click", () => {
      window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      document.getElementById("dHeadTitle").textContent = isKo ? "내 프로필 상태" : "My profile status";
      document.getElementById("detailFoot").innerHTML = "";
      document.getElementById("detailBody").innerHTML = `<div style="border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--paper);display:grid;gap:8px;font-size:0.88rem;">
        <div><strong>${esc(isKo ? "계정" : "Account")}</strong>: ${esc(session.user.email || "")}</div>
        <div><strong>${esc(isKo ? "프로 등록" : "Pro")}</strong>: ${myPro ? (isKo ? "등록됨" : "Active") : (isKo ? "미등록" : "Not registered")}</div>
        ${myPro ? `<div><strong>${esc(isKo ? "인증 배지" : "Verified")}</strong>: ${myPro?.is_verified ? "✓ " + (isKo ? "인증됨" : "Verified") : (isKo ? "미인증" : "Unverified")}</div>
        <div><strong>${esc(isKo ? "검색 노출" : "Visibility")}</strong>: ${myPro?.listed_in_search === false ? (isKo ? "비공개" : "Hidden") : (isKo ? "공개" : "Public")}</div>` : ""}
      </div>${myPro ? "" : `<button type="button" id="mpStatProReg" class="btn btn-wine press" style="width:100%;margin-top:14px;padding:12px;">${esc((PRO_TEXT[lang] || PRO_TEXT.en).submitApplicationButton)}</button>`}`;
      document.getElementById("mpStatProReg")?.addEventListener("click", () => window.dispatchEvent(new Event("wl:pro-register")));
    });
    const admBtn = document.getElementById("mpAdminBtn");
    if (admBtn) admBtn.addEventListener("click", () => {
      window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      openAdminModal((t, h) => {
        document.getElementById("dHeadTitle").textContent = t;
        document.getElementById("detailBody").innerHTML = h;
        document.getElementById("detailFoot").innerHTML = "";
      }, esc, lang);
    });
    const cpBtn = document.getElementById("mpCancelProBtn");
    if (cpBtn) cpBtn.addEventListener("click", async () => {
      if (!confirm(isKo ? "프로 등록을 취소할까요?" : "Cancel your pro registration?")) return;
      try { await cancelProRegistration(); alert(isKo ? "취소되었습니다." : "Canceled."); } catch (e) { alert(e.message || String(e)); }
    });
    const daBtn = document.getElementById("mpDelAcctBtn");
    if (daBtn) daBtn.addEventListener("click", async () => {
      if (!confirm(isKo ? "정말 계정을 영구 삭제할까요? 이 작업은 되돌릴 수 없습니다." : "Permanently delete your account? This cannot be undone.")) return;
      try { await deleteMyAccount(); alert(isKo ? "계정이 삭제되었습니다." : "Account deleted."); onLogout(); } catch (e) { alert(e.message || String(e)); }
    });
    getMyReferralStatus().catch(() => null);
    const wBtn = document.getElementById("mpOpenWallet");
    const sBtn = document.getElementById("mpOpenSub");
    if (wBtn) wBtn.addEventListener("click", () => { window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); openWalletSheet({ lang, pointBalance, openDetail, closeDetail: () => { window.__wlDetailBack = null; document.getElementById("closeDetail")?.click(); }, onBack: () => { window.__wlDetailBack = null; openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); } }); });
    if (sBtn) sBtn.addEventListener("click", () => { window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); openWalletSheet({ lang, pointBalance, openDetail, closeDetail: () => { window.__wlDetailBack = null; document.getElementById("closeDetail")?.click(); }, onBack: () => { window.__wlDetailBack = null; openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); } }); });
    document.getElementById("claimRefForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = document.getElementById("claimRefInput").value.trim();
      if (!code) return;
      try {
        await sbRpc("claim_referral", { p_code: code });
        alert(isKo ? "✓ 초대 코드가 적용됐어요!" : "✓ Referral applied!");
      } catch (err) {
        alert(err.message);
      }
    });
  } catch (e) {
    document.getElementById("detailBody").textContent = e.message;
  }
}
