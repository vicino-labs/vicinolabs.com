// 채용, 음악 일정, 소식: 카드를 누르면 우리가 적은 내용을 먼저 보이고, 바깥 사이트는 안의 버튼으로 간다 (2027-01-01 대표님).
const MORE = { ko: "자세히 보기", de: "Details", en: "Details", it: "Dettagli", fr: "Détails", es: "Detalles", zh: "查看详情", ru: "Подробнее" };
export const moreLabel = (lang) => MORE[lang] || MORE.en;

const $ = (id) => document.getElementById(id);

/** item: { head, title, meta, lines: [], html, url, button }. html 은 이미 안전하게 만든 글. */
export function openReading(item, esc) {
  $("dHeadTitle").textContent = item.head;
  const lines = (item.lines || []).filter(Boolean);
  $("detailBody").innerHTML = `<article class="reading">
    ${item.meta ? `<p class="reading-meta">${esc(item.meta)}</p>` : ""}
    <h2>${esc(item.title)}</h2>
    ${lines.length ? `<ul class="reading-dates">${lines.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    <div class="reading-text">${item.html}</div>
  </article>`;
  $("detailBody").scrollTop = 0;
  $("detailFoot").innerHTML = item.url
    ? `<a class="btn btn-wine press" style="flex:1;" href="${esc(item.url)}" target="_blank" rel="noopener">${esc(item.button)}</a>` : "";
  const s = $("detailSheet");
  s.classList.add("is-open"); s.setAttribute("aria-hidden", "false");
}

/** data-read 가 붙은 카드에 건다. 새 탭으로 열기(Ctrl, ⌘, 가운데 버튼)는 그대로 둔다. */
export function bindReading(root, open) {
  root.querySelectorAll("[data-read]").forEach((a) => a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    open(a.dataset.read);
  }));
}
