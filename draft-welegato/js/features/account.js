import { esc, pickI18n } from "../config.js";
import { getSession, sbGet, sbRpc, sbFn } from "../supabase.js?v=swiss51";
import { isAdminSession, openAdminModal, cancelProRegistration, deleteMyAccount, getMyReferralStatus, reopenLessonRequest } from "./extras.js?v=swiss93";

export async function openWalletSheet({ lang, pointBalance, openDetail, closeDetail }) {
  const session = getSession();
  if (!session) return;
  const uid = session.user.id;
  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "포인트 · 구독 (Stripe)" : lang === "en" ? "Points & Subscription" : "Punkte & Abo";
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = "";
  openDetail();

  try {
    const [pkgs, plans, subs, tx] = await Promise.all([
      sbGet("point_packages?active=eq.true&order=sort_order.asc").catch(() => []),
      sbGet("subscription_plans?active=eq.true&order=sort_order.asc").catch(() => []),
      sbGet(`subscriptions?user_id=eq.${uid}&order=updated_at.desc&limit=1`).catch(() => []),
      sbGet(`point_transactions?user_id=eq.${uid}&order=created_at.desc&limit=30`).catch(() => [])
    ]);
    const mySub = Array.isArray(subs) && subs[0] ? subs[0] : null;
    const subStatus = mySub ? `${mySub.status || ""}` : (lang === "ko" ? "구독 없음" : lang === "en" ? "No active subscription" : "Kein aktives Abo");

    document.getElementById("detailBody").innerHTML = `
      <div style="background:var(--gold-soft);border:1px solid rgba(176,141,87,0.35);border-radius:16px;padding:18px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:0.74rem;color:#6B4F1F;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;">${esc(lang === "ko" ? "보유 포인트" : lang === "en" ? "Balance" : "Guthaben")}</div>
          <div style="font-size:2rem;font-weight:700;color:var(--wine);line-height:1.1;margin-top:4px;">${pointBalance} P</div>
        </div>
        <div style="text-align:right;font-size:0.8rem;color:#6B4F1F;">
          <div><strong>Pro+</strong> · ${esc(subStatus)}</div>
          ${mySub ? `<button type="button" class="btn btn-outline press" id="billingPortalBtn" style="margin-top:8px;padding:5px 12px;font-size:0.75rem;">${esc(lang === "ko" ? "구독 관리 ↗" : "Manage ↗")}</button>` : ""}
        </div>
      </div>

      <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.8rem;color:var(--ink-soft);margin-bottom:18px;background:var(--ivory);padding:11px 12px;border-radius:12px;border:1px solid var(--line);">
        <input type="checkbox" id="waiverChk" style="margin-top:2px;" />
        <span>${esc(lang === "ko" ? "결제 즉시 디지털 포인트/구독 제공이 시작되며, EU 철회권 포기에 동의합니다." : lang === "en" ? "I agree to immediate delivery and waive the EU 14-day withdrawal right." : "Ich stimme der sofortigen Bereitstellung zu und verzichte auf das Widerrufsrecht.")}</span>
      </label>

      <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">${esc(lang === "ko" ? "포인트 충전 (Stripe)" : lang === "en" ? "Point packages" : "Punkte-Pakete")}</div>
      <div style="display:grid;gap:8px;margin-bottom:20px;">
        ${(pkgs || []).map((k) => {
          const label = pickI18n(k.label_i18n, lang, k.name || k.id);
          const price = k.price_cents != null ? `€${(k.price_cents / 100).toFixed(2)}` : (k.price_eur != null ? `€${k.price_eur}` : "");
          return `<div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper);">
            <div><strong>${esc(label)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc((k.points ?? "") + " P")}</div></div>
            <button type="button" class="btn btn-wine press" data-buy-pkg="${esc(k.id)}" style="padding:7px 14px;font-size:0.8rem;">${esc(price || "Buy")}</button>
          </div>`;
        }).join("") || `<div style="font-size:0.84rem;color:var(--muted);">—</div>`}
      </div>

      <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">${esc(lang === "ko" ? "Pro+ 구독 (Stripe)" : lang === "en" ? "Pro+ plans" : "Pro+ Abos")}</div>
      <div style="display:grid;gap:8px;margin-bottom:20px;">
        ${(plans || []).map((pl) => {
          const label = pickI18n(pl.label_i18n, lang, pl.name || pl.id);
          const price = pl.price_cents != null ? `€${(pl.price_cents / 100).toFixed(2)}` : (pl.price_eur != null ? `€${pl.price_eur}` : "");
          return `<div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper);">
            <div><strong>${esc(label)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc(pl.interval || "")}</div></div>
            <button type="button" class="btn btn-outline press" data-buy-plan="${esc(pl.id)}" style="padding:7px 14px;font-size:0.8rem;">${esc(price || "Subscribe")}</button>
          </div>`;
        }).join("") || `<div style="font-size:0.84rem;color:var(--muted);">—</div>`}
      </div>

      <div style="font-size:0.74rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">${esc(lang === "ko" ? "최근 포인트 내역" : lang === "en" ? "History" : "Verlauf")}</div>
      <div style="display:grid;gap:6px;">
        ${(tx || []).map((t) => `<div style="display:flex;justify-content:space-between;font-size:0.82rem;padding:9px 11px;border-radius:10px;background:var(--ivory);">
          <span>${esc(t.reason || "")} <small style="color:var(--muted);">${esc((t.created_at || "").slice(0, 10))}</small></span>
          <strong style="color:${t.delta >= 0 ? "var(--green)" : "#A1202A"};">${t.delta >= 0 ? "+" : ""}${t.delta} P</strong>
        </div>`).join("") || `<div style="font-size:0.84rem;color:var(--muted);">—</div>`}
      </div>`;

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

  document.getElementById("dHeadTitle").textContent = isKo ? "마이페이지" : isEn ? "Account" : "Mein Konto";
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = `<button class="btn btn-outline press" type="button" id="mpLogoutBtn" style="flex:1;color:#A1202A;border-color:#E7C3C6;">${esc(isKo ? "로그아웃" : isEn ? "Log out" : "Abmelden")}</button>`;
  openDetail();
  document.getElementById("mpLogoutBtn").addEventListener("click", onLogout);

  try {
    const [refCode, ann, myReqs, expertRows] = await Promise.all([
      sbRpc("get_my_referral_code").catch(() => null),
      sbGet("announcements?order=created_at.desc&limit=5").catch(() => []),
      sbGet(`lesson_requests?user_id=eq.${uid}&order=created_at.desc&limit=20`).catch(() => []),
      sbGet(`expert_profiles?id=eq.${uid}&select=id,display_name,is_verified,is_partner,listed_in_search`).catch(() => [])
    ]);
    const myPro = Array.isArray(expertRows) && expertRows[0] ? expertRows[0] : null;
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
      <div style="display:flex;align-items:center;gap:14px;background:var(--ivory);border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:6px;">
        <div style="width:48px;height:48px;border-radius:50%;background:var(--wine-soft);color:var(--wine);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.15rem;">
          ${esc((myPro?.display_name || session.user.email || "?").charAt(0).toUpperCase())}
        </div>
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:1rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(myPro?.display_name || session.user.email || "")}</strong>
          <div style="font-size:0.78rem;color:var(--muted);">${esc(session.user.email || "")}</div>
        </div>
        ${myPro ? `<span class="tag" style="background:var(--wine);color:#FFF8EE;font-weight:700;">PRO</span>` : `<span class="tag" style="background:var(--ivory);color:var(--ink-soft);border:1px solid var(--line);font-size:0.72rem;">${esc(isKo ? "일반 회원" : "Member")}</span>`}
      </div>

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

      ${sec(isKo ? "결제 · 구독" : isEn ? "Billing" : "Zahlung")}
      <div style="display:grid;gap:6px;">
        ${menuRow(isKo ? "포인트 충전 · 내역 (Stripe)" : isEn ? "Points & History (Stripe)" : "Punkte (Stripe)", `${pointBalance} P`, null, "mpOpenWallet")}
        ${menuRow(isKo ? "Pro+ 구독 관리" : isEn ? "Pro+ subscription" : "Pro+ Abo", "", null, "mpOpenSub")}
      </div>

      ${isAdminSession() ? `<button type="button" id="mpAdminBtn" class="btn btn-wine press" style="width:100%;margin-bottom:14px;padding:11px 14px;font-size:0.86rem;">🛡 ${esc(isKo ? "관리자 콘솔 (프로 인증 · 회원 · 신고)" : "Admin Console")}</button>` : ""}
      ${sec(isKo ? "설정 · 안내" : isEn ? "Settings & Info" : "Einstellungen")}
      <div style="display:grid;gap:6px;">
        ${menuRow(isKo ? "내 프로필 상태" : isEn ? "My profile status" : "Profilstatus", myPro ? (myPro.listed_in_search === false ? (isKo ? "비공개" : "Hidden") : (isKo ? "공개" : "Public")) : (isKo ? "일반" : "Member"), null, "mpProfileStatusBtn")}
        <button type="button" id="mpCancelProBtn" class="btn btn-outline press" style="width:100%;justify-content:flex-start;padding:11px 13px;font-size:0.84rem;border-radius:12px;">${esc(isKo ? "프로 등록 취소" : "Cancel pro registration")}</button>
        <button type="button" id="mpDelAcctBtn" class="btn btn-outline press" style="width:100%;justify-content:flex-start;padding:11px 13px;font-size:0.84rem;border-radius:12px;color:#B42318;border-color:#F0C7C5;">${esc(isKo ? "회원 탈퇴 (계정 삭제)" : "Delete account")}</button>
      </div>

      ${sec(isKo ? "공지사항" : isEn ? "Announcements" : "Ankündigungen")}
      <div style="display:grid;gap:6px;">
        ${(ann || []).map((a) => `<div style="border:1px solid var(--line);border-radius:12px;padding:11px 13px;background:var(--paper);">
          <strong style="font-size:0.86rem;">${esc(typeof a.title === "object" && a.title ? pickI18n(a.title, lang, "") : pickI18n(a.title_i18n, lang, a.title || ""))}</strong>
          <div style="font-size:0.79rem;color:var(--ink-soft);margin-top:3px;">${esc(typeof a.body === "object" && a.body ? pickI18n(a.body, lang, "") : pickI18n(a.body_i18n, lang, a.body || ""))}</div>
        </div>`).join("") || `<div style="font-size:0.82rem;color:var(--muted);">—</div>`}
      </div>`;

    const cBtn = document.getElementById("copyRefBtn");
    if (cBtn) cBtn.addEventListener("click", () => { navigator.clipboard?.writeText(refCode); cBtn.textContent = "✓"; });
    const reqsBtn = document.getElementById("mpMyReqsBtn");
    if (reqsBtn) reqsBtn.addEventListener("click", () => {
      document.getElementById("dHeadTitle").textContent = isKo ? "내가 올린 찾아요 글" : "My lesson requests";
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
      document.getElementById("detailClose")?.click();
      topFav?.click();
    });
    const profStatBtn = document.getElementById("mpProfileStatusBtn");
    if (profStatBtn) profStatBtn.addEventListener("click", () => {
      document.getElementById("dHeadTitle").textContent = isKo ? "내 프로필 상태" : "My profile status";
      document.getElementById("detailBody").innerHTML = `<div style="border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--paper);display:grid;gap:8px;font-size:0.88rem;">
        <div><strong>${esc(isKo ? "계정" : "Account")}</strong>: ${esc(session.user.email || "")}</div>
        <div><strong>${esc(isKo ? "프로 등록" : "Pro")}</strong>: ${myPro ? (isKo ? "등록됨" : "Active") : (isKo ? "미등록" : "Not registered")}</div>
        <div><strong>${esc(isKo ? "인증 배지" : "Verified")}</strong>: ${myPro?.is_verified ? "✓ " + (isKo ? "인증됨" : "Verified") : (isKo ? "미인증" : "Unverified")}</div>
        <div><strong>${esc(isKo ? "검색 노출" : "Visibility")}</strong>: ${myPro?.listed_in_search === false ? (isKo ? "비공개" : "Hidden") : (isKo ? "공개" : "Public")}</div>
      </div>`;
    });
    const admBtn = document.getElementById("mpAdminBtn");
    if (admBtn) admBtn.addEventListener("click", () => openAdminModal((t, h) => {
      document.getElementById("dHeadTitle").textContent = t;
      document.getElementById("detailBody").innerHTML = h;
      document.getElementById("detailFoot").innerHTML = "";
    }, esc, lang));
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
    if (wBtn) wBtn.addEventListener("click", () => openWalletSheet({ lang, pointBalance, openDetail, closeDetail: () => {} }));
    if (sBtn) sBtn.addEventListener("click", () => openWalletSheet({ lang, pointBalance, openDetail, closeDetail: () => {} }));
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
