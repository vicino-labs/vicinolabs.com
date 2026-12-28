export const SUPABASE_URL = "https://zowwxefjkvklmzzzznvr.supabase.co";
export const SUPABASE_KEY = "sb_publishable_GWm8fIiIeGt33SiRdQbXAg_aUiwMUQz";
export const TURNSTILE_SITE_KEY = "0x4AAAAAAE-DPE-XNwkkeKAg";
// 패스키는 이 주소에서만 된다(시험 주소 vicinolabs.com 에서는 숨김).
export const PASSKEY_HOST = /(^|\.)welegato\.com$/;
// Apple 서비스 ID와 비밀키를 Supabase에 넣은 뒤 true 로. 그 전에 켜면 오류 화면이 뜬다.
export const APPLE_WEB = true;
export const PUBLIC_PRO_LIMIT = 8;
export const PUBLIC_PREVIEW_LIMIT = 4;

const TZ = (Intl.DateTimeFormat().resolvedOptions().timeZone || "");
export const PREFERRED_COUNTRY = TZ.includes("Seoul") ? "KR"
  : TZ.includes("Vienna") ? "AT"
  : TZ.includes("Zurich") ? "CH"
  : TZ.includes("Paris") ? "FR"
  : TZ.includes("Rome") ? "IT"
  : TZ.includes("Madrid") ? "ES"
  : TZ.includes("Berlin") ? "DE" : "";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

export function pickI18n(obj, lang = "de", fallback = "") {
  if (!obj || typeof obj !== "object") return fallback;
  return obj[lang] || obj.en || obj.de || obj.ko || Object.values(obj).find(Boolean) || fallback;
}

export function prioritizeAndShuffle(arr, preferredCountry = PREFERRED_COUNTRY) {
  const local = [];
  const rest = [];
  arr.forEach((p) => (preferredCountry && p.country === preferredCountry ? local : rest).push(p));
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  return [...shuffle(local), ...shuffle(rest)];
}

// 저장된 한글 도시 이름을 다른 언어 화면에서는 로마자로 보인다(찾을 때는 저장된 이름 그대로).
const LATIN_CITY = { "서울": "Seoul", "부산": "Busan", "인천": "Incheon", "대구": "Daegu", "대전": "Daejeon", "광주": "Gwangju", "울산": "Ulsan", "세종": "Sejong", "수원": "Suwon", "통영": "Tongyeong", "제주": "Jeju", "성남": "Seongnam", "고양": "Goyang", "전주": "Jeonju", "창원": "Changwon", "평창": "Pyeongchang", "춘천": "Chuncheon", "청주": "Cheongju" };
export const cityName = (c, lang) => (lang === "ko" || !c ? c : LATIN_CITY[String(c).trim()] || c);

// 끝난 일정은 뺀다. 앱 lib/models/music_event.dart 의 lastDay, isOver 와 같게(마지막 날이 지나면 끝).
export const eventNotOver = (e) => {
  const last = [e.apply_until, e.ends_on, e.starts_on].filter(Boolean).sort().pop() || e.apply_from;
  return !last || String(last).slice(0, 10) >= new Date().toLocaleDateString("sv-SE");
};
// 독일어 화면에서는 한국 안에서만 쓰이는 일정을 뺀다(대표님 2026-12-26). 안내 페이지는 _src/info_pages.py 의 DE_HIDE.
const DE_HIDE_EVENTS = new Set(["68907070-10f8-49e2-933d-a614d0491f1b", "3f49bb77-330f-45bc-af3c-86da66d7d9d3", "d9e8734e-6bd0-4bb6-aca4-fc9fab1b943f", "c6105037-1569-4bbd-816f-de052c7ea6f2", "a81778e9-bc98-48b2-9b99-c9f35d96e401", "960efa20-1d6e-4ec8-9b44-c37be8e5c9e5"]);
export const eventsFor = (list, lang) => (lang === "de" ? list.filter((e) => !DE_HIDE_EVENTS.has(e.id)) : list);
// 한국 채용 공고도 독일어 화면에서는 숨긴다(t/jobs_lib.php wl_job_hidden 과 같게).
// 국제적으로 뽑는 공고는 id 앞 8자리를 적어 남긴다(대표님 2026-12-26).
const DE_KEEP_JOBS = new Set(["d1ceb284"]);
export const jobsFor = (list, lang) => (lang === "de" ? list.filter((j) => j.country !== "KR" || DE_KEEP_JOBS.has(String(j.id).slice(0, 8))) : list);
// 언어를 정해 둔 소식(한국 소식은 ["ko"])은 그 언어에서만 보인다. 차례는 최근 호부터, 호 안에서는 정한 순서로. 앱 music_event_repository.dart 와 같게.
export const newsFor = (list, lang) => list.filter((n) => !Array.isArray(n.locales) || !n.locales.length || n.locales.includes(lang))
  .sort((a, b) => String(b.issue_week).localeCompare(String(a.issue_week)) || (a.sort_order || 0) - (b.sort_order || 0));
