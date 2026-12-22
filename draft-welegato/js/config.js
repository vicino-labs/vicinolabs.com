export const SUPABASE_URL = "https://zowwxefjkvklmzzzznvr.supabase.co";
export const SUPABASE_KEY = "sb_publishable_GWm8fIiIeGt33SiRdQbXAg_aUiwMUQz";
export const TURNSTILE_SITE_KEY = "0x4AAAAAAE-DPE-XNwkkeKAg";
// 패스키는 이 주소에서만 된다(시험 주소 vicinolabs.com 에서는 숨김).
export const PASSKEY_HOST = /(^|\.)welegato\.com$/;
// Apple 서비스 ID와 비밀키를 Supabase에 넣은 뒤 true 로. 그 전에 켜면 오류 화면이 뜬다.
export const APPLE_WEB = false;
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
