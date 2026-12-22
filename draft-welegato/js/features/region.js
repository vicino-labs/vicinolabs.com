import { ui } from "../ui_text.js?v=swiss149";
import { esc } from "../config.js?v=swiss149";

const REGIONS = {
  DE: { label: { ko: "독일", de: "Deutschland", en: "Germany" }, cities: ["Berlin", "Hamburg", "München", "Köln", "Frankfurt am Main", "Stuttgart", "Düsseldorf"] },
  AT: { label: { ko: "오스트리아", de: "Österreich", en: "Austria" }, cities: ["Wien", "Salzburg", "Graz", "Linz", "Innsbruck"] },
  KR: { label: { ko: "한국", de: "Südkorea", en: "South Korea" }, cities: ["서울", "부산", "인천", "대구", "대전", "광주"] },
  CH: { label: { ko: "스위스", de: "Schweiz", en: "Switzerland" }, cities: ["Zürich", "Basel", "Genf", "Bern"] },
  IT: { label: { ko: "이탈리아", de: "Italien", en: "Italy" }, cities: ["Milano", "Roma", "Firenze", "Bologna", "Torino"] },
  FR: { label: { ko: "프랑스", de: "Frankreich", en: "France" }, cities: ["Paris", "Lyon", "Strasbourg", "Toulouse"] }
};

// 적어 두지 않은 언어는 브라우저가 아는 나라 이름을 쓴다.
function countryName(r, code, lang) {
  if (r.label[lang]) return r.label[lang];
  try { return new Intl.DisplayNames([lang], { type: "region" }).of(code); } catch { return r.label.en; }
}

// 찾을 때는 저장된 한글 이름을 쓰고, 보일 때만 로마자로.
const LATIN = { "서울": "Seoul", "부산": "Busan", "인천": "Incheon", "대구": "Daegu", "대전": "Daejeon", "광주": "Gwangju" };

export function openRegionModal({ lang, currentCountry, onSelect }) {
  const modal = document.getElementById("authModalContent");
  let picked = currentCountry !== "ALL" && REGIONS[currentCountry] ? currentCountry : "";

  function draw() {
    const cityBlock = picked && REGIONS[picked] ? `
      <div style="margin-top:12px;">
        <div style="font-size:0.78rem;color:var(--muted);margin-bottom:8px;">${esc(ui(lang, "주요 도시"))}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-outline press" data-pick-city="" style="padding:6px 12px;font-size:0.82rem;">${esc(countryName(REGIONS[picked], picked, lang))} ${esc(ui(lang, "전체"))}</button>
          ${REGIONS[picked].cities.map((c) => `<button type="button" class="btn btn-outline press" data-pick-city="${esc(c)}" style="padding:6px 12px;font-size:0.82rem;">${esc(lang === "ko" ? c : LATIN[c] || c)}</button>`).join("")}
        </div>
      </div>` : "";

    modal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:750;">${esc(ui(lang, "지역을 선택하세요"))}</h3>
        <button class="icon-btn press" type="button" id="closeReg" aria-label="Close">×</button>
      </div>
      <form id="regSearchForm" style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="regQuery" type="text" placeholder="${esc(ui(lang, "우편번호 또는 도시 입력"))}" style="flex:1 1 0;min-width:0;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-family:inherit;outline:none;" />
        <button type="submit" class="btn btn-wine press" style="padding:8px 14px;font-size:0.84rem;flex:0 0 auto;">${esc(ui(lang, "적용"))}</button>
      </form>
      <button type="button" id="regAllBtn" class="btn btn-outline press" style="width:100%;margin-bottom:14px;font-size:0.84rem;">🌐 ${esc(ui(lang, "전체 지역 보기"))}</button>
      <div style="font-size:0.8rem;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${esc(ui(lang, "지역별 도시"))}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${Object.entries(REGIONS).map(([code, r]) => {
          const active = picked === code;
          return `<button type="button" class="btn press" data-pick-country="${code}" style="padding:6px 13px;font-size:0.83rem;border:1px solid ${active ? "var(--wine)" : "var(--line)"};background:${active ? "var(--wine-soft)" : "var(--paper)"};color:${active ? "var(--wine)" : "var(--ink)"};">${active ? "✓ " : ""}${esc(countryName(r, code, lang))}</button>`;
        }).join("")}
      </div>
      ${cityBlock}
    `;

    document.getElementById("closeReg").addEventListener("click", closeRegionModal);
    document.getElementById("regAllBtn").addEventListener("click", () => { onSelect("ALL", ""); closeRegionModal(); });
    document.getElementById("regSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      onSelect(picked || "ALL", document.getElementById("regQuery").value.trim());
      closeRegionModal();
    });
    modal.querySelectorAll("[data-pick-country]").forEach((b) => b.addEventListener("click", () => {
      picked = b.dataset.pickCountry;
      draw();
    }));
    modal.querySelectorAll("[data-pick-city]").forEach((b) => b.addEventListener("click", () => {
      onSelect(picked || "ALL", b.dataset.pickCity);
      closeRegionModal();
    }));
  }

  draw();
  const m = document.getElementById("authModal");
  m.classList.add("is-open"); m.setAttribute("aria-hidden", "false");
}

export function closeRegionModal() {
  const m = document.getElementById("authModal");
  m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true");
}
