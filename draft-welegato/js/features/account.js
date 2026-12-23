import { ui } from "../ui_text.js?v=swiss205";
import { errText } from "../errors.js?v=swiss205";
import { renderPasskeySection } from "./passkey.js?v=swiss205";
import { esc, pickI18n } from "../config.js?v=swiss205";
import { getSession, sbGet, sbRpc, sbFn } from "../supabase.js?v=swiss205";
import { isAdminSession, openAdminModal, cancelProRegistration, getMyReferralStatus, reopenLessonRequest } from "./extras.js?v=swiss205";
import { openAccountSettings } from "./account_settings.js?v=swiss205";
import { ACCOUNT_TEXT } from "./account_text.js?v=swiss205";
import { PRO_TEXT } from "./pro_text.js?v=swiss205";
import { openProProfileEdit } from "./profile_edit.js?v=swiss205";

// 결제 동의와 포인트 내역 이름은 앱(app_*.arb)과 같은 문장이다.
const WAIVER = { pkg: "결제 즉시 포인트를 지급받는 데 동의하며, 이로써 14일 청약철회권이 소멸됨을 확인합니다.", sub: "구독이 즉시 시작되는 데 동의하며, 14일 이내에 철회하면 이미 제공된 부분(지급된 포인트 포함)을 뺀 금액만 돌려받는다는 것을 확인합니다." };
const REASONS = { launch_grant: "출시 혜택", referral_bonus: "추천 보상", promo_expired: "무료 포인트 기간 만료", beta_grant: "베타 무료 포인트", consultation_sent: "상담 제안", consultation_accepted: "상담 수락", consultation_refund: "포인트 환불", purchase: "충전", admin_adjust: "관리자 조정", purchase_refund: "결제 취소 차감", subscription_grant: "Pro+ 월간 포인트", subscription_bonus: "Pro+ 충전 보너스", subscription_refund: "구독 환불 차감" };

export async function openWalletSheet({ lang, pointBalance, openDetail, closeDetail, onBack, tab }) {
  const session = getSession();
  if (!session) return;
  const uid = session.user.id;
  document.getElementById("dHeadTitle").textContent = ui(lang, "포인트 · Pro+ 구독");
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);padding:20px 0;text-align:center;">…</div>`;
  document.getElementById("detailFoot").innerHTML =
    (onBack ? `<button type="button" class="btn btn-outline press" id="wlBackBtn" style="flex:1;">${esc(ui(lang, "← 마이페이지로"))}</button>` : "")
    + `<button type="button" class="btn btn-outline press" id="wlCloseBtn" style="flex:1;">${esc(ui(lang, "닫기"))}</button>`;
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
    const subStatus = mySub ? `${mySub.status || ""}` : (ui(lang, "구독 없음"));
    const tabBtn = (id, label, active) => `<button type="button" data-wl-tab="${id}" class="btn press ${active ? "btn-wine" : "btn-outline"}" style="flex:1;padding:8px 10px;font-size:0.82rem;border-radius:10px;">${esc(label)}</button>`;

    const pkgsHtml = (pkgs || []).map((k) => {
      const rawName = pickI18n(k.label_i18n, lang, "");
      const label = (rawName && !/^points_\d+$/.test(rawName)) ? rawName : ui(lang, "{n} 포인트", { n: Number(k.points || 0).toLocaleString() });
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
      <span>${esc(REASONS[t.reason] ? ui(lang, REASONS[t.reason]) : t.reason || "")} <small style="color:var(--muted);margin-left:6px;">${esc((t.created_at || "").slice(0, 10))}</small></span>
      <strong style="color:${t.delta >= 0 ? "#1F6B43" : "#A1202A"};">${t.delta >= 0 ? "+" : ""}${t.delta} P</strong>
    </div>`).join("") || `<div style="font-size:0.84rem;color:var(--muted);padding:18px;text-align:center;">—</div>`;

    document.getElementById("detailBody").innerHTML = `
      <div style="background:#FCF9F4;border:1px solid #E9E0D1;border-radius:16px;padding:18px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <div style="font-size:0.72rem;color:var(--muted);font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">${esc(ui(lang, "보유 포인트"))}</div>
          <div style="font-size:1.95rem;font-weight:700;color:#6B1D2A;line-height:1.15;margin-top:2px;">${pointBalance} P</div>
        </div>
        <div style="text-align:right;font-size:0.8rem;color:var(--ink-soft);">
          <div><strong>Pro+</strong> · ${esc(subStatus)}</div>
          ${mySub ? `<button type="button" class="btn btn-outline press" id="billingPortalBtn" style="margin-top:8px;padding:5px 12px;font-size:0.75rem;border-radius:999px;">${esc(ui(lang, "구독 관리 ↗"))}</button>` : ""}
        </div>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:14px;">
        ${tabBtn("pkg", ui(lang, "포인트 충전"), true)}
        ${tabBtn("sub", ui(lang, "Pro+ 구독"), false)}
        ${tabBtn("tx", ui(lang, "이용 내역"), false)}
      </div>

      <div id="wlWaiverWrap">
        <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.78rem;color:var(--ink-soft);margin-bottom:14px;background:#FAF7F2;padding:10px 12px;border-radius:10px;border:1px solid #EFE9DF;cursor:pointer;">
          <input type="checkbox" id="waiverChk" style="margin-top:2px;" />
          <span id="waiverText">${esc(ui(lang, WAIVER.pkg))}</span>
        </label>
      </div>

      <div id="wlTabPkg" style="display:grid;gap:8px;">${pkgsHtml}</div>
      <div id="wlTabSub" style="display:none;gap:8px;">${plansHtml}</div>
      <div id="wlTabTx" style="display:none;gap:6px;">${txHtml}</div>
      <div style="font-size:0.72rem;color:var(--muted);text-align:center;margin-top:14px;">${esc(ui(lang, "Stripe 안전 결제 · EU 계정 지원"))}</div>`;

    document.querySelectorAll("[data-wl-tab]").forEach((b) => b.addEventListener("click", () => {
      const t = b.dataset.wlTab;
      document.querySelectorAll("[data-wl-tab]").forEach((x) => { x.className = "btn press " + (x.dataset.wlTab === t ? "btn-wine" : "btn-outline"); });
      document.getElementById("wlTabPkg").style.display = t === "pkg" ? "grid" : "none";
      document.getElementById("wlTabSub").style.display = t === "sub" ? "grid" : "none";
      document.getElementById("wlTabTx").style.display = t === "tx" ? "grid" : "none";
      // 포인트와 구독은 철회 조건이 달라 동의 문장도 따로다. 탭을 바꾸면 다시 동의한다.
      if (WAIVER[t]) { document.getElementById("waiverText").textContent = ui(lang, WAIVER[t]); document.getElementById("waiverChk").checked = false; }
      document.getElementById("wlWaiverWrap").style.display = t === "tx" ? "none" : "block";
    }));

    async function checkout(payload) {
      if (!document.getElementById("waiverChk").checked) {
        alert(ui(lang, "먼저 위의 결제 동의 칸에 체크해 주세요."));
        return;
      }
      const res = await sbFn("create-checkout", { ...payload, withdrawal_waiver: true, locale: lang });
      if (!res.ok) {
        const msg = res.status === 403 ? (ui(lang, "유럽 밖 계정은 앱스토어 인앱 결제만 가능합니다."))
          : res.status === 409 ? (ui(lang, "이미 Pro+를 구독하고 있습니다."))
          : ui(lang, "지금은 열 수 없습니다. 잠시 뒤 다시 해 주세요.");
        alert(msg);
        return;
      }
      if (res.data?.url) location.assign(res.data.url);
    }

    document.querySelectorAll("[data-buy-pkg]").forEach((b) => b.addEventListener("click", () => checkout({ package_id: b.dataset.buyPkg })));
    document.querySelectorAll("[data-buy-plan]").forEach((b) => b.addEventListener("click", () => checkout({ plan_id: b.dataset.buyPlan })));
    if (tab && tab !== "pkg") document.querySelector(`[data-wl-tab="${tab}"]`)?.click();
    const bp = document.getElementById("billingPortalBtn");
    if (bp) bp.addEventListener("click", async () => {
      const res = await sbFn("billing-portal");
      if (res.data?.url) location.assign(res.data.url);
      else alert(ui(lang, "지금은 열 수 없습니다. 잠시 뒤 다시 해 주세요."));
    });
  } catch (e) {
    document.getElementById("detailBody").textContent = e.message;
  }
}

export async function openMyPageSheet({ lang, pointBalance, openDetail, onLogout }) {
  const session = getSession();
  if (!session) return;
  const uid = session.user.id;

  window.__wlDetailBack = null;
  document.getElementById("dHeadTitle").textContent = ui(lang, "마이페이지");
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = `<button class="btn btn-outline press" type="button" id="mpLogoutBtn" style="flex:1;color:#A1202A;border-color:#E7C3C6;">${esc(ui(lang, "로그아웃"))}</button>`;
  openDetail();
  document.getElementById("mpLogoutBtn").addEventListener("click", onLogout);

  try {
    const [refCode, myReqs, expertRows, meRows, upRows] = await Promise.all([
      sbRpc("get_my_referral_code").catch(() => null),
      sbGet(`lesson_requests?user_id=eq.${uid}&order=created_at.desc&limit=20`).catch(() => []),
      sbGet(`expert_profiles?id=eq.${uid}&select=id,display_name,is_verified,is_partner,listed_in_search,photo_path`).catch(() => []),
      sbGet(`profiles?id=eq.${uid}&select=display_name`).catch(() => []),
      sbGet(`user_profiles?id=eq.${uid}&select=photo_path`).catch(() => [])
    ]);
    const myPro = Array.isArray(expertRows) && expertRows[0] ? expertRows[0] : null;
    const meta = session.user.user_metadata || {};
    const myName = myPro?.display_name || meRows?.[0]?.display_name || meta.name || meta.full_name || "";
    const myPhoto = myPro?.photo_path || upRows?.[0]?.photo_path || "";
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
        <div style="width:48px;height:48px;flex:none;overflow:hidden;border-radius:50%;background:var(--wine-soft);color:var(--wine);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.15rem;">
          ${myPhoto ? `<img src="${esc(myPhoto)}" alt="" style="width:100%;height:100%;object-fit:cover;" />` : esc((myName || session.user.email || "?").charAt(0).toUpperCase())}
        </div>
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:1rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(myName || session.user.email || "")}</strong>
          ${myName ? `<div style="font-size:0.78rem;color:var(--muted);overflow:hidden;text-overflow:ellipsis;">${esc(session.user.email || "")}</div>` : ""}
          <span class="as-link">${esc((ACCOUNT_TEXT[lang] || ACCOUNT_TEXT.en).accountInfoEntryTitle)} ›</span>
        </div>
        ${myPro ? `<span class="tag" style="background:var(--wine);color:#FFF8EE;font-weight:700;">PRO</span>` : `<span class="tag" style="background:var(--ivory);color:var(--ink-soft);border:1px solid var(--line);font-size:0.72rem;">${esc(ui(lang, "일반 회원"))}</span>`}
      </button>

      ${sec(ui(lang, "초대 · 이벤트"))}
      <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:6px;">
        <div style="background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <span style="font-size:0.86rem;min-width:0;">${esc(ui(lang, "내 추천 코드"))} <strong style="margin-left:6px;letter-spacing:0.05em;">${esc(refCode || "—")}</strong></span>
          ${refCode ? `<button type="button" class="btn btn-outline press" id="copyRefBtn" style="flex:none;padding:4px 10px;font-size:0.74rem;">${esc(ui(lang, "복사"))}</button>` : ""}
        </div>
        <form id="claimRefForm" style="display:flex;gap:6px;">
          <input id="claimRefInput" type="text" placeholder="${esc(ui(lang, "친구 코드 입력"))}" required style="flex:1;min-width:0;width:100%;border:1px solid var(--line);border-radius:10px;padding:8px 11px;font-family:inherit;font-size:0.84rem;outline:none;" />
          <button class="btn btn-wine press" type="submit" style="flex:none;padding:7px 13px;font-size:0.8rem;">${esc(ui(lang, "등록"))}</button>
        </form>
      </div>

      ${sec(ui(lang, "활동"))}
      <div style="display:grid;gap:6px;">
        ${menuRow(ui(lang, "즐겨찾기(찜)"), `${favCount}`, null, "mpFavInfo")}
        ${menuRow(ui(lang, "내가 올린 찾아요 글"), `${(myReqs || []).length}`, null, "mpMyReqsBtn")}
      </div>

      ${myPro ? `${sec(ui(lang, "결제 · 구독"))}
      <div style="display:grid;gap:6px;">
        ${menuRow(ui(lang, "포인트 충전 · 내역"), `${pointBalance} P`, null, "mpOpenWallet")}
        ${menuRow(ui(lang, "Pro+ 구독 관리"), "", null, "mpOpenSub")}
      </div>` : ""}

      ${isAdminSession() ? `<button type="button" id="mpAdminBtn" class="btn btn-wine press" style="width:100%;margin-bottom:14px;padding:11px 14px;font-size:0.86rem;">🛡 ${esc(ui(lang, "관리자 콘솔 (프로 인증 · 회원 · 신고)"))}</button>` : ""}
      ${sec(ui(lang, "설정 · 안내"))}
      <div style="display:grid;gap:6px;">
        ${myPro ? menuRow(ui(lang, "프로 프로필 수정 (사진·소개·공개)"), myPro.listed_in_search === false ? (ui(lang, "비공개")) : (ui(lang, "공개")), null, "mpEditProBtn") : ""}
        ${menuRow(ui(lang, "내 프로필 상태"), myPro ? (myPro.listed_in_search === false ? (ui(lang, "비공개")) : (ui(lang, "공개"))) : (ui(lang, "일반")), null, "mpProfileStatusBtn")}
        ${myPro ? "" : menuRow((PRO_TEXT[lang] || PRO_TEXT.en).submitApplicationButton, "", null, "mpProRegBtn")}
        ${myPro ? `<button type="button" id="mpCancelProBtn" class="btn btn-outline press" style="width:100%;justify-content:flex-start;padding:11px 13px;font-size:0.84rem;border-radius:12px;">${esc(ui(lang, "프로 사용자 등록 취소"))}</button>` : ""}
      </div>
      <div id="mpPasskeys"></div>`;
    renderPasskeySection(document.getElementById("mpPasskeys"), lang, esc);

    document.getElementById("mpAccountBtn").addEventListener("click", () => {
      window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      openAccountSettings({ lang, openDetail, isPro: Boolean(myPro), onLogout });
    });
    const cBtn = document.getElementById("copyRefBtn");
    if (cBtn) cBtn.addEventListener("click", () => { navigator.clipboard?.writeText(refCode); cBtn.textContent = "✓"; });
    const epBtn = document.getElementById("mpEditProBtn");
    if (epBtn) epBtn.addEventListener("click", () => { window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }); openProProfileEdit({ lang, openDetail, onDone: () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout }) }); });
    document.getElementById("mpProRegBtn")?.addEventListener("click", () => window.dispatchEvent(new Event("wl:pro-register")));
    const reqsBtn = document.getElementById("mpMyReqsBtn");
    if (reqsBtn) reqsBtn.addEventListener("click", () => {
      window.__wlDetailBack = () => openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      document.getElementById("dHeadTitle").textContent = ui(lang, "내가 올린 찾아요 글");
      document.getElementById("detailFoot").innerHTML = "";
      document.getElementById("detailBody").innerHTML = (myReqs || []).length
        ? (myReqs || []).map((r) => `<div style="border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:8px;background:var(--paper);">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
              <strong style="font-size:0.9rem;">${esc(r.title || r.instrument || "—")}</strong>
              <span class="tag">${esc(r.status || "open")}</span>
            </div>
            <div style="font-size:0.78rem;color:var(--muted);margin-top:4px;">${esc(r.city || "")}</div>
            ${r.status && r.status !== "open" ? `<button type="button" class="btn btn-outline press" data-reopen-id="${esc(r.id)}" style="margin-top:8px;padding:4px 10px;font-size:0.76rem;">${esc(ui(lang, "다시 열기"))}</button>` : ""}
          </div>`).join("")
        : `<div style="padding:20px;text-align:center;color:var(--muted);">${esc(ui(lang, "아직 올린 글이 없습니다."))}</div>`;
      document.querySelectorAll("[data-reopen-id]").forEach((b) => b.addEventListener("click", async () => {
        b.disabled = true;
        try { await reopenLessonRequest(b.dataset.reopenId); alert(ui(lang, "다시 열었습니다!")); } catch (e) { alert(errText(lang, e)); b.disabled = false; }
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
      document.getElementById("dHeadTitle").textContent = ui(lang, "내 프로필 상태");
      document.getElementById("detailFoot").innerHTML = "";
      document.getElementById("detailBody").innerHTML = `<div style="border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--paper);display:grid;gap:8px;font-size:0.88rem;">
        <div><strong>${esc(ui(lang, "계정"))}</strong>: ${esc(session.user.email || "")}</div>
        <div><strong>${esc(ui(lang, "프로 등록"))}</strong>: ${myPro ? (ui(lang, "등록됨")) : (ui(lang, "미등록"))}</div>
        ${myPro ? `<div><strong>${esc(ui(lang, "인증 배지"))}</strong>: ${myPro?.is_verified ? "✓ " + (ui(lang, "인증됨")) : (ui(lang, "미인증"))}</div>
        <div><strong>${esc(ui(lang, "검색 노출"))}</strong>: ${myPro?.listed_in_search === false ? (ui(lang, "비공개")) : (ui(lang, "공개"))}</div>` : ""}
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
      if (!confirm(`${ui(lang, "프로 사용자 등록을 취소할까요?")}\n\n${ui(lang, "프로 사용자 프로필이 지워지고 일반 회원으로 돌아갑니다. 받은 대기 중 상담 요청은 거절되고, 보낸 제안은 취소돼 포인트를 돌려받습니다. 심사 중인 인증 요청도 취소됩니다. 남은 포인트는 계정에 그대로 남습니다.")}`)) return;
      try {
        await cancelProRegistration();
        alert(ui(lang, "프로 사용자 등록을 취소했습니다. 일반 회원으로 돌아왔습니다."));
        openMyPageSheet({ lang, pointBalance, openDetail, onLogout });
      } catch (e) {
        const m = String(e.message || e);
        alert(ui(lang, /badge/.test(m) ? "인증 배지가 있으면 문의로 취소해 드립니다." : /subscription/.test(m) ? "진행 중인 Pro+ 구독을 먼저 해지해 주세요." : "취소하지 못했습니다. 잠시 뒤 다시 해 주세요."));
      }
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
        alert(ui(lang, "✓ 초대 코드가 적용됐습니다!"));
      } catch (err) {
        const m = String(err.message || err);
        alert(ui(lang, /own_code/.test(m) ? "내 추천 코드는 입력할 수 없습니다." : /already_claimed/.test(m) ? "이미 추천 코드를 입력했습니다." : /too_late/.test(m) ? "추천 코드는 가입 후 14일 안에만 입력할 수 있습니다." : /invalid_code/.test(m) ? "추천 코드를 찾지 못했습니다." : "지금은 열 수 없습니다. 잠시 뒤 다시 해 주세요."));
      }
    });
  } catch (e) {
    document.getElementById("detailBody").textContent = e.message;
  }
}
