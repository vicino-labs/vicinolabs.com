// 선생님·연주자 처음 등록. 앱의 expert_application_screen 과 같은 규칙, 모양은 새 웹에 맞춤.
// 전공은 묻지 않는다: 앱도 고르게만 하고 저장하지 않는다. 악기는 필요한 분야에서만 보인다.
import { esc } from "../config.js?v=swiss173";
import { getSession, sbGet, sbPost, sbRpc } from "../supabase.js?v=swiss173";
import { getMyReferralStatus } from "./extras.js?v=swiss173";
import { uploadAvatar } from "./profile_edit.js?v=swiss173";
import { ensurePhoneVerified } from "./phone.js?v=swiss173";
import { hasContactInfo } from "./contact_info.js?v=swiss173";
import { PRO_TEXT, INSTRUMENT_IDS, COUNTRY_NAMES, KR_CITIES, KR_REGIONS } from "./pro_text.js?v=swiss173";

const MAIN = ["DE", "AT", "CH", "KR", "IT", "FR"];
const MORE = ["NL", "BE", "LU", "GB", "IE", "ES", "PT", "CZ", "PL", "SK", "HU", "SI", "HR", "GR", "RO", "BG", "LI", "XN"];
const WITH_CITY = ["DE", "AT", "KR"];
const MAX_PLACES = 5;
const NEEDS_INSTRUMENT = [1, 3, 4]; // 악기 레슨 · 반주 · 연주자
// 「악기 레슨」만 고르고 악기를 안 고른 분이 많아(38명 중 16명, 2026-12-22) 피아노·바이올린 검색에 안 나왔다. 그래서 꼭 고르게 한다.
const OTHER_INS = { ko: ["목록에 없는 악기", "가르치는 악기를 골라 주세요. 그래야 악기 이름으로 찾는 학생에게 보입니다."], de: ["Nicht in der Liste", "Bitte wählen Sie Ihr Instrument. Nur so finden Lernende Sie bei der Suche danach."], en: ["Not in the list", "Please choose the instruments you teach, so students searching for them can find you."], it: ["Non in elenco", "Scegli gli strumenti che insegni: così chi li cerca può trovarti."], fr: ["Pas dans la liste", "Choisissez les instruments que vous enseignez pour que les élèves puissent vous trouver."], es: ["No está en la lista", "Elige los instrumentos que enseñas para que los alumnos puedan encontrarte."], zh: ["列表中没有", "请选择您教授的乐器，这样按乐器搜索的学生才能找到您。"], ru: ["Нет в списке", "Выберите инструменты, которые вы преподаёте, чтобы ученики могли вас найти."] };
const OFFER_ENDS = Date.UTC(2026, 11, 31, 23);

let draft = null; // 창을 닫았다 다시 열어도 쓰던 내용이 남는다.
let run = 0;

const krLabel = (name, lang) => lang === "ko" ? (KR_CITIES.find((c) => c[0] === name)?.[1] || KR_REGIONS.find((r) => r[0] === name)?.[1] || name) : name;
const country = (code, lang) => COUNTRY_NAMES[code]?.[lang] || code;

async function searchPlaces(cc, text) {
  const q = text.trim();
  if (!q) return [];
  if (cc === "KR") {
    const low = q.toLowerCase();
    const hit = (latin, hangul) => hangul.startsWith(q) || latin.toLowerCase().startsWith(low);
    return [...KR_CITIES.filter((c) => hit(c[0], c[1])).map((c) => ({ n: c[0], r: c[2], c: "KR", k: "city" })),
      ...KR_REGIONS.filter((r) => r[0].endsWith("-do") && hit(r[0], r[1])).map((r) => ({ n: r[0], r: r[0], c: "KR", k: "region" }))].slice(0, 8);
  }
  const zip = /^\d+$/.test(q);
  const url = zip
    ? `postalCodeSearchJSON?postalcode_startsWith=${q}&country=${cc}&maxRows=20`
    : `searchJSON?name_startsWith=${encodeURIComponent(q)}&country=${cc}&lang=de&featureClass=P&orderby=population&maxRows=30`;
  const r = await fetch(`https://secure.geonames.org/${url}&username=vicinolabs`);
  if (!r.ok) throw new Error("places");
  const d = await r.json();
  const out = [];
  const regions = new Set();
  for (const x of d.postalCodes || d.geonames || []) {
    if (!zip && (/^PPL(X|H|Q|W|R|CH|F)$/.test(x.fcode) || !(x.population > 0))) continue; // 동네·없어진 마을
    const local = zip ? x.placeName : x.name;
    const n = /^[\p{Script=Latin}\s\-.']+$/u.test(local) ? local : x.toponymName || local;
    if (out.some((o) => o.n === n)) continue;
    const region = zip ? "" : x.adminName1 || "";
    out.push({ n, ...(region ? { r: region } : {}), c: cc, k: "city" });
    if (region && region !== n) regions.add(region);
    if (out.length >= 6) break;
  }
  return [...out, ...[...regions].slice(0, 2).map((n) => ({ n, r: n, c: cc, k: "region" }))];
}

export async function openProRegister({ lang, openDetail, closeDetail, onDone }) {
  const uid = getSession()?.user?.id;
  if (!uid) return;
  const mine = ++run;
  const t = PRO_TEXT[lang] || PRO_TEXT.en;
  const L = PRO_TEXT[lang] ? lang : "en";
  // 이미 등록했으면 다시 묻지 않는다.
  const had = await sbGet(`expert_profiles?id=eq.${uid}&select=id`).catch(() => []);
  if (had?.length) { onDone?.(); return; }
  if (!await ensurePhoneVerified(lang, "pro") || mine !== run) return;

  const [me, ref] = await Promise.all([
    sbGet(`profiles?id=eq.${uid}&select=display_name,email_consultation_alerts`).then((r) => r?.[0] || {}).catch(() => ({})),
    getMyReferralStatus().catch(() => null)
  ]);
  if (mine !== run) return;
  if (draft?.uid !== uid) draft = { uid, photo: "", name: me.display_name || getSession()?.user?.user_metadata?.name || getSession()?.user?.user_metadata?.full_name || "", country: "", places: [], cats: [], ins: [], bio: "", vis: "members", mail: me.email_consultation_alerts !== false, ref: "", ok: false };
  const s = draft;

  const body = document.getElementById("detailBody");
  const foot = document.getElementById("detailFoot");
  document.getElementById("dHeadTitle").textContent = t.expertApplicationTitle;
  const free = [t.noFeeLine1, t.noFeeLine2, t.noFeeLine3, ...(Date.now() < OFFER_ENDS ? [t.noFeeLaunchLine] : []), t.noFeeLine4];
  const sec = (id, title, inner, help = "") => `<section class="pr-sec" id="${id}"><h4 class="serif">${esc(title)}</h4>${help ? `<p class="auth-hint">${esc(help)}</p>` : ""}${inner}<p class="pr-err" role="alert" hidden></p></section>`;
  const chip = (type, name, value, label, on) => `<label><input type="${type}" name="${name}" value="${esc(value)}"${on ? " checked" : ""} /><span>${esc(label)}</span></label>`;
  const cats = t.categories.map((label, i) => [i, label]).filter(([i]) => i !== 9 || L === "ko" || L === "zh");
  const vis = [["everyone", t.visibilityEveryoneTitle, t.visibilityEveryoneBody], ["members", t.visibilityMembersTitle, t.visibilityMembersBody], ["hidden", t.visibilityHiddenTitle, t.visibilityHiddenBody]];

  body.innerHTML = `<form id="prForm" class="pr-form" novalidate>
    <p class="auth-lead">${esc(t.expertApplicationIntro)}</p>
    <details class="pr-free"><summary>${esc(t.noFeeTitle)}</summary><ul>${free.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>
    ${sec("prPhotoSec", t.proPhotoTitle, `<div class="pr-photo"><span id="prPhotoBox"></span><label class="btn btn-outline press"><span id="prPhotoLbl"></span><input type="file" id="prPhoto" accept="image/*" /></label></div>`, t.proPhotoHelp)}
    ${sec("prNameSec", t.displayNameLabel, `<div class="field"><input id="prName" type="text" maxlength="80" autocomplete="name" aria-label="${esc(t.displayNameLabel)}" placeholder="${esc(t.displayNameHint)}" value="${esc(s.name)}" /></div>`, t.proNameHelpRegister)}
    ${sec("prPlaceSec", t.expertCityLabel, `<div class="pe-kinds" id="prCountries"></div><div id="prCity"></div>`, t.proCountryHelp)}
    ${sec("prCatSec", t.categoriesToOfferLabel, `<div class="pe-kinds">${cats.map(([i, l]) => chip("checkbox", "prCat", i, l, s.cats.includes(i))).join("")}</div>`)}
    ${sec("prInsSec", t.instrumentSectionTitle, `<div class="pe-kinds">${t.instruments.map((l, i) => chip("checkbox", "prIns", INSTRUMENT_IDS[i], l, s.ins.includes(INSTRUMENT_IDS[i]))).join("")}${chip("checkbox", "prInsOther", "1", (OTHER_INS[L] || OTHER_INS.en)[0], s.insOther)}</div>`, t.instrumentSectionBody)}
    ${sec("prBioSec", t.educationCareerLabel, `<div class="field"><textarea id="prBio" rows="7" aria-label="${esc(t.educationCareerLabel)}" placeholder="${esc(t.educationCareerHint)}">${esc(s.bio)}</textarea></div>`)}
    ${sec("prVisSec", t.visibilityQuestion, vis.map(([v, a, b]) => `<label class="auth-check"><input type="radio" name="prVis" value="${v}"${s.vis === v ? " checked" : ""} /><span><b>${esc(a)}</b><small>${esc(b)}</small></span></label>`).join(""))}
    ${ref?.can_claim ? sec("prRefSec", t.signupReferralLabel, `<div class="field"><input id="prRef" type="text" maxlength="6" autocapitalize="characters" autocomplete="off" aria-label="${esc(t.signupReferralLabel)}" value="${esc(s.ref)}" /></div>`, t.referralEntryBody) : ""}
    <section class="pr-sec"><label class="auth-check"><input type="checkbox" id="prMail"${s.mail ? " checked" : ""} /><span><b>${esc(t.emailAlertsRegisterTitle)}</b><small>${esc(t.emailAlertsRegisterBody)}</small></span></label></section>
    ${sec("prOkSec", t.proResponsibilityTitle, `<p class="pr-duty">${esc(t.proResponsibilityBody)}</p><a class="auth-link" href="https://welegato.com/legal/terms/" target="_blank" rel="noopener">${esc(t.termsOfServiceTitle)}</a>
      <label class="auth-check"><input type="checkbox" id="prOk"${s.ok ? " checked" : ""} /><span>${esc(t.proResponsibilityCheckbox)}</span></label>`)}
  </form>`;
  foot.innerHTML = `<div class="pr-foot"><p class="err-msg" id="prErr" role="alert"></p><button type="submit" form="prForm" class="btn btn-wine press auth-wide" id="prGo">${esc(t.submitApplicationButton)}</button></div>`;
  openDetail();
  body.scrollTop = 0;
  const $ = (id) => document.getElementById(id);

  const setErr = (id, msg) => { const e = $(id)?.querySelector(".pr-err"); if (e) { e.hidden = !msg; e.textContent = msg || ""; } };
  const paintPhoto = () => {
    $("prPhotoBox").innerHTML = s.photo ? `<img src="${esc(s.photo)}" alt="" />` : "";
    $("prPhotoLbl").textContent = s.photo ? t.proPhotoChange : t.proPhotoUpload;
  };
  const paintIns = () => { $("prInsSec").hidden = !s.cats.some((c) => NEEDS_INSTRUMENT.includes(c)); };
  const placeLabel = (p) => p.k === "country" ? t.allOfCountry.replace("{country}", country(p.c, L)) : p.k === "region" ? t.allOfCountry.replace("{country}", krLabel(p.n, L)) : krLabel(p.n, L);

  function paintCountries() {
    const list = [...MAIN, ...(s.country && !MAIN.includes(s.country) ? [s.country] : [])];
    $("prCountries").innerHTML = list.map((c) => chip("radio", "prCountry", c, country(c, L), s.country === c)).join("")
      + `<select id="prMore" class="pr-more" aria-label="${esc(t.moreCountries)}"><option value="">${esc(t.moreCountries)}</option>${MORE.map((c) => `<option value="${c}">${esc(country(c, L))}</option>`).join("")}</select>`;
    const pick = (c) => { if (!c) return; if (c !== s.country) s.places = []; s.country = c; setErr("prPlaceSec"); paintCountries(); paintCity(); };
    body.querySelectorAll('[name="prCountry"]').forEach((r) => r.addEventListener("change", () => pick(r.value)));
    $("prMore").addEventListener("change", (e) => pick(e.target.value));
  }
  function paintCity() {
    const box = $("prCity");
    if (!s.country) { box.innerHTML = ""; return; }
    if (!WITH_CITY.includes(s.country)) { box.innerHTML = `<p class="auth-hint pr-gap">${esc(t.proCountryOnlyNote)}</p>`; return; }
    const full = s.places.length >= MAX_PLACES;
    box.innerHTML = `<p class="auth-hint pr-gap">${esc(t.proPlacesLabel.replace("{count}", MAX_PLACES))}</p>
      <div class="pr-places">${s.places.map((p, i) => `<button type="button" class="pr-place" data-i="${i}">${esc(placeLabel(p))} <span aria-hidden="true">×</span></button>`).join("")}</div>
      ${full ? "" : `<div class="field"><input id="prCityQ" type="search" autocomplete="off" aria-label="${esc(t.expertCityHint)}" placeholder="${esc(t.expertCityHint)}" /></div><div class="pr-hits" id="prHits"></div>`}`;
    box.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => { s.places.splice(Number(b.dataset.i), 1); paintCity(); }));
    if (full) return;
    const whole = { n: s.country, c: s.country, k: "country" };
    const same = (a, b) => a.n === b.n && a.k === b.k;
    const show = (hits) => {
      $("prHits").innerHTML = "";
      hits.filter((h) => !s.places.some((p) => same(p, h))).forEach((h) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "pr-hit"; b.textContent = placeLabel(h);
        if (h.k === "city" && h.r && h.r !== h.n) { const m = document.createElement("small"); m.textContent = krLabel(h.r, L); b.append(" ", m); }
        b.addEventListener("click", () => { s.places.push(h); paintCity(); $("prCityQ")?.focus(); });
        $("prHits").append(b);
      });
    };
    let wait = 0, seq = 0;
    show([whole]);
    $("prCityQ").addEventListener("input", (e) => {
      clearTimeout(wait);
      const q = e.target.value, n = ++seq, cc = s.country;
      wait = setTimeout(async () => {
        let hits;
        try { hits = await searchPlaces(cc, q); } catch { hits = null; }
        if (n !== seq || !$("prHits")) return;
        if (hits === null) { $("prHits").textContent = t.authErrorNetwork; return; }
        show(q.trim() ? hits : [whole]);
      }, 300);
    });
    $("prCityQ").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("prHits").querySelector("button")?.click(); } });
  }

  paintPhoto(); paintCountries(); paintCity(); paintIns();
  $("prForm").addEventListener("input", () => {
    s.name = $("prName").value; s.bio = $("prBio").value; s.mail = $("prMail").checked; s.ok = $("prOk").checked;
    s.ref = $("prRef")?.value || "";
    s.cats = [...body.querySelectorAll('[name="prCat"]:checked')].map((x) => Number(x.value));
    s.ins = [...body.querySelectorAll('[name="prIns"]:checked')].map((x) => x.value);
    s.vis = body.querySelector('[name="prVis"]:checked')?.value || "members";
    s.insOther = Boolean(body.querySelector('[name="prInsOther"]:checked'));
    paintIns();
    if (!s.cats.includes(1) || s.ins.length || s.insOther) setErr("prInsSec");
    if (s.cats.length) setErr("prCatSec");
    if (s.bio.trim()) setErr("prBioSec");
    if (s.ok) setErr("prOkSec");
  });
  $("prPhoto").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    $("prGo").disabled = true; $("prPhotoLbl").textContent = "…"; setErr("prPhotoSec");
    try { s.photo = await uploadAvatar("expert", f); } catch { setErr("prPhotoSec", t.photoUploadFailedMessage); }
    if ($("prPhotoBox")) { paintPhoto(); $("prGo").disabled = false; }
  });

  $("prForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const go = $("prGo");
    if (go.disabled) return;
    $("prErr").textContent = "";
    const checks = [
      ["prPhotoSec", !s.photo && t.proPhotoRequired],
      ["prNameSec", hasContactInfo(s.name) && t.contactInfoNotAllowed],
      ["prPlaceSec", !s.country && t.proCityRequired],
      ["prCatSec", !s.cats.length && t.categoriesToOfferLabel],
      ["prInsSec", s.cats.includes(1) && !s.ins.length && !s.insOther && (OTHER_INS[L] || OTHER_INS.en)[1]],
      ["prBioSec", !s.bio.trim() ? t.educationCareerHint : hasContactInfo(s.bio) && t.contactInfoNotAllowed],
      ["prOkSec", !s.ok && t.proResponsibilityRequired]
    ];
    checks.forEach(([id, msg]) => setErr(id, msg));
    const bad = checks.find((c) => c[1]);
    if (bad) { $(bad[0]).scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    go.disabled = true;
    try {
      const code = s.ref.trim().toUpperCase();
      if (code) {
        try { await sbRpc("claim_referral", { p_code: code }); s.ref = ""; $("prRef").value = ""; $("prRef").disabled = true; }
        catch (err) {
          const msg = { invalid_code: t.referralErrorInvalid, own_code: t.referralErrorOwn, already_claimed: t.referralErrorAlready, too_late: t.referralErrorTooLate }[err.message] || t.referralEntryNetworkError;
          setErr("prRefSec", msg); $("prRefSec").scrollIntoView({ behavior: "smooth", block: "center" });
          go.disabled = false; return;
        }
      }
      await sbPost("expert_profiles", {
        id: uid, display_name: s.name.trim(), bio: s.bio.trim(), photo_path: s.photo,
        category_labels: s.cats.map((i) => PRO_TEXT.ko.categories[i]), // 저장은 언어와 상관없이 한국어 이름 하나로
        instrument_ids: s.cats.some((c) => NEEDS_INSTRUMENT.includes(c)) ? s.ins : [],
        country: s.country, locations: s.places, postal_code: s.places.find((p) => p.k !== "country")?.n || "",
        listed_in_search: s.vis !== "hidden", public_profile: s.vis === "everyone"
      });
      if (s.mail !== (me.email_consultation_alerts !== false)) await sbRpc("set_email_consultation_alerts", { p_on: s.mail }).catch(() => {});
    } catch (err) {
      const d = `${err.detail || ""} ${err.message}`;
      if (d.includes("409")) { /* 다른 창에서 이미 등록됨 */ }
      else {
        $("prErr").textContent = err instanceof TypeError ? t.authErrorNetwork : /contact/.test(d) ? t.contactInfoNotAllowed : t.authErrorGeneric;
        console.warn("pro register:", d);
        go.disabled = false; return;
      }
    }
    draft = null;
    body.innerHTML = `<div class="pr-done"><h3 class="serif">${esc(t.proRegisteredDialogTitle)}</h3><p>${esc(t.proRegisteredDialogBody)}</p></div>`;
    // 배지 신청은 아직 앱에서만 된다.
    foot.innerHTML = `<button type="button" class="btn btn-outline press" id="prLater" style="flex:1;">${esc(t.proRegisteredDialogLater)}</button><a class="btn btn-wine press" style="flex:1;" href="${/iPhone|iPad|Macintosh/.test(navigator.userAgent) ? "https://apps.apple.com/app/id6832262905" : "https://play.google.com/store/apps/details?id=app.welegato.welegato"}" target="_blank" rel="noopener">${esc(t.proRegisteredDialogApply)}</a>`;
    $("prLater").addEventListener("click", closeDetail);
    onDone?.();
  });
}
