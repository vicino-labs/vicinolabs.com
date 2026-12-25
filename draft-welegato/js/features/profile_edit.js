// Profile editors (Member + Pro) & Supabase Storage avatar upload (1080px full + 480px thumb)
import { ui } from "../ui_text.js?v=swiss209";
import { SUPABASE_URL, SUPABASE_KEY, esc } from "../config.js?v=swiss209";
import { getSession, sbGet, sbChange, sbFn } from "../supabase.js?v=swiss209";
import { readSubjects, writeSubjects, subjectFields, bindSubjects, missingSubjects } from "./subjects.js?v=swiss209";

async function resizeJpeg(file, maxSide, quality) {
  const bmp = await createImageBitmap(file);
  const longest = Math.max(bmp.width, bmp.height);
  const scale = longest <= maxSide ? 1 : maxSide / longest;
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bmp, 0, 0, w, h);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
}

export async function uploadAvatar(folder, file) {
  const s = getSession();
  if (!s) throw new Error("Not signed in");
  const uid = s.user.id;
  const name = `${folder}.jpg`;
  const [fullBlob, thumbBlob] = await Promise.all([
    resizeJpeg(file, 1080, 0.82),
    resizeJpeg(file, 480, 0.80)
  ]);
  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${s.access_token}`,
    "Content-Type": "image/jpeg",
    "x-upsert": "true",
    "cache-control": "31536000"
  };
  const put = async (path, blob) => {
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/avatars/${path}`, { method: "POST", headers, body: blob });
    if (!res.ok) throw new Error(`Upload failed (${res.status})`);
  };
  await Promise.all([
    put(`${uid}/thumb/${name}`, thumbBlob),
    put(`${uid}/${name}`, fullBlob)
  ]);
  return `${SUPABASE_URL}/storage/v1/object/public/avatars/${uid}/${name}?t=${Date.now()}`;
}

export async function sbRestWrite(path, method, body) {
  const s = getSession();
  if (!s) throw new Error("Not signed in");
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${s.access_token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation,resolution=merge-duplicates"
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(t || `HTTP ${res.status}`);
  }
  return res.json().catch(() => null);
}

export async function openProProfileEdit({ lang, openDetail, onDone }) {
  const s = getSession();
  if (!s) return;
  document.getElementById("dHeadTitle").textContent = ui(lang, "프로 프로필 수정");
  document.getElementById("detailBody").innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = "";
  openDetail();

  const rows = await sbGet(`expert_profiles?id=eq.${s.user.id}&select=*`).catch(() => []);
  const row = (Array.isArray(rows) && rows[0]) || {};
  let photoUrl = row.photo_path || "";
  // 인증 배지를 받은 분은 분야가 잠긴다. 악기는 비어 있을 때 한 번만 넣을 수 있다(0110).
  const lock = !row.is_verified ? "" : (row.instrument_ids || []).length || !(row.category_labels || []).some((l) => ["악기 레슨", "반주·오페라 코칭", "연주자·앙상블"].includes(l)) ? "all" : "add";
  const subj = readSubjects(row);
  let subjChanged = false; // 건드리지 않았으면 저장된 분야를 그대로 둔다.

  document.getElementById("detailBody").innerHTML = `
    <form id="ppForm" style="display:grid;gap:12px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img id="ppPreview" src="${esc(photoUrl)}" alt="" style="width:78px;height:78px;border-radius:14px;object-fit:cover;background:var(--surface);border:1px solid var(--line);${photoUrl ? "" : "display:none;"}" />
        <div id="ppPh" style="width:78px;height:78px;border-radius:14px;background:var(--surface);border:1px solid var(--line);display:${photoUrl ? "none" : "flex"};align-items:center;justify-content:center;color:var(--muted);font-size:1.4rem;">♪</div>
        <div style="display:grid;gap:4px;">
          <label class="btn btn-outline press" style="padding:7px 14px;font-size:0.8rem;cursor:pointer;">
            ${ui(lang, "프로 사진 변경")}
            <input type="file" id="ppPhotoFile" accept="image/*" style="display:none;" />
          </label>
        </div>
      </div>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${ui(lang, "활동 이름")}
        <input id="ppName" value="${esc(row.display_name || "")}" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${ui(lang, "영문 이름 (선택)")}
        <input id="ppLatin" value="${esc(row.display_name_latin || "")}" placeholder="e.g. Gildong Hong" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${ui(lang, "한 줄 소개")}
        <input id="ppHead" value="${esc(row.headline || "")}" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <div class="pr-form">${subjectFields(lang, subj, lock)}</div>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${ui(lang, "자기소개 · 경력")}
        <textarea id="ppBio" rows="4" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;">${esc(row.bio || "")}</textarea>
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        YouTube URL
        <input id="ppYt" value="${esc(row.youtube_url || "")}" placeholder="https://youtu.be/..." style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.84rem;cursor:pointer;padding:6px 2px;">
        <input type="checkbox" id="ppListed"${row.listed_in_search === false ? "" : " checked"} style="margin-top:2px;" />
        <span>
          ${ui(lang, "선생님 검색 결과에 공개")}
          ${row.listed_in_search === false ? `<div style="font-size:0.74rem;color:var(--muted);margin-top:2px;">${ui(lang, "현재 비공개 상태입니다. 체크하고 저장하면 공개됩니다.")}</div>` : ""}
        </span>
      </label>
      <button type="submit" id="ppSaveBtn" class="btn btn-wine press" style="padding:11px;font-size:0.9rem;">${ui(lang, "저장")}</button>
    </form>
  `;
  const ppForm = document.getElementById("ppForm");
  const subjErr = (id, msg) => { const e = ppForm.querySelector(`#${id} .pr-err`); e.hidden = !msg; e.textContent = msg; };
  bindSubjects(ppForm, subj, () => { subjChanged = true; subjErr("sjMajors", ""); subjErr("sjWorks", ""); });
  document.getElementById("ppPhotoFile").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      photoUrl = await uploadAvatar("expert", f);
      const img = document.getElementById("ppPreview");
      img.src = photoUrl; img.style.display = "block";
      document.getElementById("ppPh").style.display = "none";
    } catch (err) { alert(err.message || String(err)); }
  });
  document.getElementById("ppForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("ppSaveBtn");
    const miss = subjChanged && !lock ? missingSubjects(lang, subj)[0] : null;
    if (miss) { subjErr(...miss); document.getElementById(miss[0]).scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    btn.disabled = true;
    try {
      await sbRestWrite(`expert_profiles?id=eq.${s.user.id}`, "PATCH", {
        display_name: document.getElementById("ppName").value.trim(),
        display_name_latin: document.getElementById("ppLatin").value.trim(),
        headline: document.getElementById("ppHead").value.trim(),
        bio: document.getElementById("ppBio").value.trim(),
        youtube_url: document.getElementById("ppYt").value.trim() || null, // 빈 글자는 서버가 거절한다
        listed_in_search: document.getElementById("ppListed").checked,
        photo_path: photoUrl || null,
        ...(!subjChanged || lock === "all" ? {} : lock === "add" ? { instrument_ids: writeSubjects(subj).instrument_ids.filter((i) => i !== "voice") } : writeSubjects(subj))
      });
      // 영상 미리보기를 우리 저장소에 복사해 둔다(앱과 같음).
      const yt = document.getElementById("ppYt").value.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/)?.[1];
      if (yt) sbFn("youtube-thumb", { video_id: yt }).catch(() => {});
      alert(ui(lang, "✓ 저장되었습니다!"));
      if (onDone) onDone();
    } catch (err) { alert(err.message || String(err)); }
    btn.disabled = false;
  });
}
