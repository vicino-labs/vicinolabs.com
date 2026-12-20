import { esc, pickI18n } from "../config.js";
import { getSession, sbGet, sbRpc, sbFn } from "../supabase.js";

export async function openWalletSheet({ lang, pointBalance, openDetail, closeDetail }) {
  const session = getSession();
  if (!session) return;
  const uid = session.user.id;
  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "🪙 포인트 · 구독 (Stripe)" : lang === "en" ? "🪙 Points & Subscription" : "🪙 Punkte & Abo";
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
      <div style="background:var(--gold-soft);border:1px solid rgba(176,141,87,0.4);border-radius:16px;padding:16px 18px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:0.76rem;color:#6B4F1F;font-weight:700;">${esc(lang === "ko" ? "보유 포인트" : lang === "en" ? "Point balance" : "Punkte-Guthaben")}</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--wine);">${pointBalance} P</div>
        </div>
        <div style="text-align:right;font-size:0.78rem;color:#6B4F1F;">
          <div><strong>Pro+</strong>: ${esc(subStatus)}</div>
          ${mySub ? `<button type="button" class="btn btn-outline press" id="billingPortalBtn" style="margin-top:6px;padding:5px 10px;font-size:0.74rem;">${esc(lang === "ko" ? "구독 관리 ↗" : "Manage billing ↗")}</button>` : ""}
        </div>
      </div>

      <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.8rem;color:var(--ink-soft);margin-bottom:14px;background:var(--ivory);padding:10px 12px;border-radius:12px;border:1px solid var(--line);">
        <input type="checkbox" id="waiverChk" style="margin-top:2px;" />
        <span>${esc(lang === "ko" ? "결제 즉시 디지털 포인트/구독 제공이 시작되며, EU 철회권 포기에 동의합니다." : lang === "en" ? "I agree to immediate delivery and waive the EU 14-day withdrawal right." : "Ich stimme der sofortigen Bereitstellung zu und verzichte auf das Widerrufsrecht.")}</span>
      </label>

      <h3 style="margin:0 0 8px;font-size:0.95rem;color:var(--wine);">${esc(lang === "ko" ? "포인트 패키지 (Stripe)" : lang === "en" ? "Point packages (Stripe)" : "Punkte-Pakete (Stripe)")}</h3>
      <div style="display:grid;gap:8px;margin-bottom:18px;">
        ${(pkgs || []).map((k) => {
          const label = pickI18n(k.label_i18n, lang, k.name || k.id);
          const price = k.price_cents != null ? `€${(k.price_cents / 100).toFixed(2)}` : (k.price_eur != null ? `€${k.price_eur}` : "");
          return `<div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper);">
            <div><strong>${esc(label)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc((k.points ?? "") + " P")}</div></div>
            <button type="button" class="btn btn-wine press" data-buy-pkg="${esc(k.id)}" style="padding:7px 14px;font-size:0.8rem;">${esc(price || "Buy")}</button>
          </div>`;
        }).join("") || `<div style="font-size:0.84rem;color:var(--muted);">—</div>`}
      </div>

      <h3 style="margin:0 0 8px;font-size:0.95rem;color:var(--wine);">${esc(lang === "ko" ? "Pro+ 구독 플랜 (Stripe)" : lang === "en" ? "Pro+ plans (Stripe)" : "Pro+ Abos (Stripe)")}</h3>
      <div style="display:grid;gap:8px;margin-bottom:18px;">
        ${(plans || []).map((pl) => {
          const label = pickI18n(pl.label_i18n, lang, pl.name || pl.id);
          const price = pl.price_cents != null ? `€${(pl.price_cents / 100).toFixed(2)}` : (pl.price_eur != null ? `€${pl.price_eur}` : "");
          return `<div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--paper);">
            <div><strong>${esc(label)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc(pl.interval || "")}</div></div>
            <button type="button" class="btn btn-outline press" data-buy-plan="${esc(pl.id)}" style="padding:7px 14px;font-size:0.8rem;">${esc(price || "Subscribe")}</button>
          </div>`;
        }).join("") || `<div style="font-size:0.84rem;color:var(--muted);">—</div>`}
      </div>

      <h3 style="margin:0 0 8px;font-size:0.95rem;color:var(--wine);">${esc(lang === "ko" ? "최근 포인트 내역" : lang === "en" ? "Recent history" : "Verlauf")}</h3>
      <div style="display:grid;gap:6px;">
        ${(tx || []).map((t) => `<div style="display:flex;justify-content:space-between;font-size:0.82rem;padding:8px 10px;border-radius:10px;background:var(--ivory);">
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
  document.getElementById("dHeadTitle").textContent = lang === "ko" ? "👤 내 계정 · 초대 코드 · 공지" : lang === "en" ? "👤 Account & Invites" : "👤 Konto & Einladungen";
  document.getElementById("detailBody").innerHTML = `<div style="color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = `<button class="btn btn-outline press" type="button" id="mpLogoutBtn" style="flex:1;">${esc(lang === "ko" ? "로그아웃" : lang === "en" ? "Log out" : "Abmelden")}</button>`;
  openDetail();
  document.getElementById("mpLogoutBtn").addEventListener("click", onLogout);

  try {
    const [refCode, ann] = await Promise.all([
      sbRpc("get_my_referral_code").catch(() => null),
      sbGet("announcements?order=created_at.desc&limit=5").catch(() => [])
    ]);
    document.getElementById("detailBody").innerHTML = `
      <div style="background:var(--ivory);border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:16px;">
        <div style="font-size:0.78rem;color:var(--muted);">${esc(session.user.email || "")}</div>
        <div style="font-size:1.15rem;font-weight:750;color:var(--wine);margin-top:4px;">🪙 ${pointBalance} P</div>
      </div>

      <h3 style="margin:0 0 8px;font-size:0.95rem;color:var(--wine);">${esc(lang === "ko" ? "친구 초대 코드" : lang === "en" ? "Referral code" : "Einladungscode")}</h3>
      <div style="background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-size:1.05rem;letter-spacing:0.06em;">${esc(refCode || "—")}</strong>
        ${refCode ? `<button type="button" class="btn btn-outline press" id="copyRefBtn" style="padding:5px 12px;font-size:0.78rem;">${esc(lang === "ko" ? "복사" : "Copy")}</button>` : ""}
      </div>
      <form id="claimRefForm" style="display:flex;gap:8px;margin-bottom:18px;">
        <input id="claimRefInput" type="text" placeholder="${esc(lang === "ko" ? "친구 코드 입력" : "Enter code")}" required style="flex:1;border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-family:inherit;outline:none;" />
        <button class="btn btn-wine press" type="submit" style="padding:8px 14px;font-size:0.82rem;">${esc(lang === "ko" ? "등록" : "Claim")}</button>
      </form>

      <h3 style="margin:0 0 8px;font-size:0.95rem;color:var(--wine);">${esc(lang === "ko" ? "공지사항" : lang === "en" ? "Announcements" : "Ankündigungen")}</h3>
      <div style="display:grid;gap:8px;">
        ${(ann || []).map((a) => `<div style="border:1px solid var(--line);border-radius:12px;padding:11px 13px;background:var(--paper);">
          <strong style="font-size:0.88rem;">${esc(pickI18n(a.title_i18n, lang, a.title || ""))}</strong>
          <div style="font-size:0.8rem;color:var(--ink-soft);margin-top:3px;">${esc(pickI18n(a.body_i18n, lang, a.body || ""))}</div>
        </div>`).join("") || `<div style="font-size:0.84rem;color:var(--muted);">—</div>`}
      </div>`;

    const cBtn = document.getElementById("copyRefBtn");
    if (cBtn) cBtn.addEventListener("click", () => { navigator.clipboard?.writeText(refCode); cBtn.textContent = "✓"; });
    document.getElementById("claimRefForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = document.getElementById("claimRefInput").value.trim();
      if (!code) return;
      try {
        await sbRpc("claim_referral", { p_code: code });
        alert(lang === "ko" ? "✓ 초대 코드가 적용됐어요!" : "✓ Referral applied!");
      } catch (err) {
        alert(err.message);
      }
    });
  } catch (e) {
    document.getElementById("detailBody").textContent = e.message;
  }
}
