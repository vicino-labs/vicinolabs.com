// 비밀번호를 적는 동안 조건이 채워지는지 바로 보여 준다(대표님 2026-12-23).
// 규칙과 문구는 앱의 lib/util/password_rules.dart · widgets/password_checklist.dart 와 같다. 바꿀 때 함께 바꾼다.
const COMMON = ["password", "passwort", "qwerty", "qwertz", "asdf", "welegato", "iloveyou", "letmein", "admin"];
const TEXT = {
 "ko": {
  "rules": [
   "8자 이상",
   "영문자 포함",
   "숫자 포함",
   "기호(!@#$ 등)를 넣으면 더 안전합니다 (선택)"
  ],
  "levels": [
   "약함",
   "보통",
   "강함"
  ],
  "common": "너무 쉬운 비밀번호입니다. 다른 비밀번호를 써 주세요.",
  "match": "비밀번호가 일치합니다",
  "mismatch": "비밀번호가 일치하지 않습니다",
  "show": "비밀번호 보기",
  "hide": "비밀번호 숨기기"
 },
 "de": {
  "rules": [
   "Mindestens 8 Zeichen",
   "Enthält einen Buchstaben",
   "Enthält eine Zahl",
   "Ein Sonderzeichen (!@#$ …) macht es sicherer (optional)"
  ],
  "levels": [
   "Schwach",
   "Mittel",
   "Stark"
  ],
  "common": "Dieses Passwort ist zu leicht zu erraten. Bitte wählen Sie ein anderes.",
  "match": "Passwörter stimmen überein",
  "mismatch": "Passwörter stimmen nicht überein",
  "show": "Passwort anzeigen",
  "hide": "Passwort verbergen"
 },
 "en": {
  "rules": [
   "At least 8 characters",
   "Contains a letter",
   "Contains a number",
   "A symbol (!@#$ …) makes it safer (optional)"
  ],
  "levels": [
   "Weak",
   "OK",
   "Strong"
  ],
  "common": "This password is too easy to guess. Please choose another one.",
  "match": "Passwords match",
  "mismatch": "Passwords don't match",
  "show": "Show password",
  "hide": "Hide password"
 },
 "it": {
  "rules": [
   "Almeno 8 caratteri",
   "Contiene una lettera",
   "Contiene un numero",
   "Un simbolo (!@#$ …) la rende più sicura (facoltativo)"
  ],
  "levels": [
   "Debole",
   "Media",
   "Forte"
  ],
  "common": "Questa password è troppo facile da indovinare. Scegline un'altra.",
  "match": "Le password coincidono",
  "mismatch": "Le password non coincidono",
  "show": "Mostra password",
  "hide": "Nascondi password"
 },
 "fr": {
  "rules": [
   "Au moins 8 caractères",
   "Contient une lettre",
   "Contient un chiffre",
   "Un symbole (!@#$ …) le rend plus sûr (facultatif)"
  ],
  "levels": [
   "Faible",
   "Moyen",
   "Fort"
  ],
  "common": "Ce mot de passe est trop facile à deviner. Choisissez-en un autre.",
  "match": "Les mots de passe correspondent",
  "mismatch": "Les mots de passe ne correspondent pas",
  "show": "Afficher le mot de passe",
  "hide": "Masquer le mot de passe"
 },
 "es": {
  "rules": [
   "Al menos 8 caracteres",
   "Contiene una letra",
   "Contiene un número",
   "Un símbolo (!@#$ …) la hace más segura (opcional)"
  ],
  "levels": [
   "Débil",
   "Aceptable",
   "Fuerte"
  ],
  "common": "Esta contraseña es demasiado fácil de adivinar. Elige otra.",
  "match": "Las contraseñas coinciden",
  "mismatch": "Las contraseñas no coinciden",
  "show": "Mostrar contraseña",
  "hide": "Ocultar contraseña"
 },
 "zh": {
  "rules": [
   "至少8位",
   "包含字母",
   "包含数字",
   "加入符号（!@#$ 等）更安全（可选）"
  ],
  "levels": [
   "弱",
   "中",
   "强"
  ],
  "common": "这个密码太容易被猜到了，请换一个。",
  "match": "两次密码一致",
  "mismatch": "两次密码不一致",
  "show": "显示密码",
  "hide": "隐藏密码"
 },
 "ru": {
  "rules": [
   "Не меньше 8 символов",
   "Есть буква",
   "Есть цифра",
   "Символ (!@#$ …) делает пароль надёжнее (необязательно)"
  ],
  "levels": [
   "Слабый",
   "Нормальный",
   "Надёжный"
  ],
  "common": "Этот пароль слишком легко угадать. Выберите другой.",
  "match": "Пароли совпадают",
  "mismatch": "Пароли не совпадают",
  "show": "Показать пароль",
  "hide": "Скрыть пароль"
 }
};

export function checkPassword(v) {
  const low = v.toLowerCase();
  const run = (s) => [...s].every((c, i) => !i || c.charCodeAt(0) - s.charCodeAt(i - 1) === 1);
  const letters = low.replace(/[^a-z]/g, "");
  const digits = low.replace(/[^0-9]/g, "");
  const rules = [v.length >= 8, /[A-Za-z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9\s]/.test(v)];
  const common = !!v && (new Set(v).size <= 2 || COMMON.some((c) => low.includes(c)) || (low === letters + digits && run(letters) && run(digits)));
  const basic = rules[0] && rules[1] && rules[2];
  const mixed = /[a-z]/.test(v) && /[A-Z]/.test(v);
  return { rules, common, basic, strength: !basic || common ? 0 : v.length >= 12 || (rules[3] && mixed) ? 2 : 1 };
}

const EYE = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="pw-slash" d="M4 4l16 16"/></svg>`;

// 비밀번호 칸 오른쪽의 「보기」 버튼.
function addEye(input, t) {
  const box = document.createElement("div");
  box.className = "pw-box";
  input.replaceWith(box);
  const b = document.createElement("button");
  b.type = "button"; b.className = "pw-eye"; b.innerHTML = EYE;
  const paint = () => {
    const shown = input.type === "text";
    b.classList.toggle("is-shown", shown);
    b.setAttribute("aria-label", shown ? t.hide : t.show);
    b.title = shown ? t.hide : t.show;
  };
  b.addEventListener("click", () => { input.type = input.type === "text" ? "password" : "text"; paint(); input.focus(); });
  box.append(input, b);
  paint();
  return box;
}

// first: 새 비밀번호 칸, second: 확인 칸. 로그인 칸처럼 하나만 주고 check 를 끄면 「보기」 버튼만 단다.
export function mountPassword(lang, first, second, check = true) {
  if (!first) return;
  const t = TEXT[lang] || TEXT.en;
  const box = addEye(first, t);
  if (!check) return;
  const list = document.createElement("div");
  list.className = "pw-check";
  list.innerHTML = `<div class="pw-bar"><i></i><i></i><i></i><b role="status"></b></div><ul>${t.rules.map((r) => `<li>${r}</li>`).join("")}<li class="is-bad" hidden>${t.common}</li></ul>`;
  box.after(list);
  const [li, bars, level] = [[...list.querySelectorAll("li")], [...list.querySelectorAll("i")], list.querySelector("b")];
  let same = null;
  if (second) {
    same = document.createElement("p");
    same.className = "pw-same"; same.setAttribute("role", "status"); same.hidden = true;
    addEye(second, t).after(same);
  }
  const paint = () => {
    const v = first.value;
    const c = checkPassword(v);
    c.rules.forEach((ok, i) => { li[i].classList.toggle("is-ok", ok); li[i].classList.toggle("is-bad", !ok && !!v && i < 3); });
    li[4].hidden = !c.common;
    list.dataset.level = v ? c.strength : "";
    bars.forEach((b, i) => b.classList.toggle("is-on", !!v && i <= c.strength));
    const word = v ? t.levels[c.strength] : "";
    if (level.textContent !== word) level.textContent = word;
    if (!same) return;
    const ok = second.value === v;
    same.hidden = !second.value;
    same.classList.toggle("is-ok", ok); same.classList.toggle("is-bad", !ok);
    const msg = second.value ? (ok ? t.match : t.mismatch) : "";
    if (same.textContent !== msg) same.textContent = msg;
  };
  first.addEventListener("input", paint);
  second?.addEventListener("input", paint);
  paint();
}
