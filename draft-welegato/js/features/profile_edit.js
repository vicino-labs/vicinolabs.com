// Profile editors (Member + Pro) & Supabase Storage avatar upload (1080px full + 480px thumb)
import { SUPABASE_URL, SUPABASE_KEY, esc } from "../config.js?v=swiss140";
import { getSession, sbGet, sbChange } from "../supabase.js?v=swiss140";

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

async function sbRestWrite(path, method, body) {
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

export async function openUserProfileEdit({ lang, openDetail, onDone }) {
  const s = getSession();
  if (!s) return;
  const isKo = lang === "ko";
  document.getElementById("dHeadTitle").textContent = isKo ? "일반 프로필 수정" : "Edit member profile";
  document.getElementById("detailBody").innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = "";
  openDetail();

  const [rows, me] = await Promise.all([
    sbGet(`user_profiles?id=eq.${s.user.id}&select=*`).catch(() => []),
    sbGet(`profiles?id=eq.${s.user.id}&select=display_name`).catch(() => [])
  ]);
  const row = (Array.isArray(rows) && rows[0]) || {};
  // 가입할 때 적은 이름이 여기까지 따라온다.
  const meta = s.user.user_metadata || {};
  const signUpName = me?.[0]?.display_name || meta.name || meta.full_name || "";
  let photoUrl = row.photo_path || "";

  document.getElementById("detailBody").innerHTML = `
    <form id="upForm" style="display:grid;gap:12px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img id="upPreview" src="${esc(photoUrl)}" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover;background:var(--surface);border:1px solid var(--line);${photoUrl ? "" : "display:none;"}" />
        <div id="upPh" style="width:72px;height:72px;border-radius:50%;background:var(--surface);border:1px solid var(--line);display:${photoUrl ? "none" : "flex"};align-items:center;justify-content:center;color:var(--muted);font-size:1.3rem;">♪</div>
        <label class="btn btn-outline press" style="padding:7px 14px;font-size:0.8rem;cursor:pointer;">
          ${isKo ? "사진 변경" : "Change photo"}
          <input type="file" id="upPhotoFile" accept="image/*" style="display:none;" />
        </label>
      </div>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${isKo ? "이름" : "Name"}
        <input id="upName" value="${esc(signUpName)}" maxlength="80" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${isKo ? "간단 소개" : "Bio"}
        <textarea id="upBio" rows="3" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;">${esc(row.bio || "")}</textarea>
      </label>
      <button type="submit" id="upSaveBtn" class="btn btn-wine press" style="padding:11px;font-size:0.9rem;">${isKo ? "저장" : "Save"}</button>
    </form>
  `;
  document.getElementById("upPhotoFile").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      photoUrl = await uploadAvatar("user", f);
      const img = document.getElementById("upPreview");
      img.src = photoUrl; img.style.display = "block";
      document.getElementById("upPh").style.display = "none";
    } catch (err) { alert(err.message || String(err)); }
  });
  document.getElementById("upForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("upSaveBtn");
    btn.disabled = true;
    try {
      // 이름은 profiles, 소개·사진은 user_profiles 에 있다(앱과 같다).
      const newName = document.getElementById("upName").value.trim();
      if (newName) await sbChange("PATCH", `profiles?id=eq.${s.user.id}`, { display_name: newName });
      await sbRestWrite("user_profiles", "POST", {
        id: s.user.id,
        bio: document.getElementById("upBio").value.trim(),
        photo_path: photoUrl || null
      });
      alert(isKo ? "✓ 저장되었습니다!" : "✓ Saved!");
      if (onDone) onDone();
    } catch (err) { alert(err.message || String(err)); }
    btn.disabled = false;
  });
}

export async function openProProfileEdit({ lang, openDetail, onDone }) {
  const s = getSession();
  if (!s) return;
  const isKo = lang === "ko";
  document.getElementById("dHeadTitle").textContent = isKo ? "프로 프로필 수정" : "Edit pro profile";
  document.getElementById("detailBody").innerHTML = `<div style="padding:20px;text-align:center;color:var(--muted);">…</div>`;
  document.getElementById("detailFoot").innerHTML = "";
  openDetail();

  const rows = await sbGet(`expert_profiles?id=eq.${s.user.id}&select=*`).catch(() => []);
  const row = (Array.isArray(rows) && rows[0]) || {};
  let photoUrl = row.photo_path || "";

  document.getElementById("detailBody").innerHTML = `
    <form id="ppForm" style="display:grid;gap:12px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img id="ppPreview" src="${esc(photoUrl)}" alt="" style="width:78px;height:78px;border-radius:14px;object-fit:cover;background:var(--surface);border:1px solid var(--line);${photoUrl ? "" : "display:none;"}" />
        <div id="ppPh" style="width:78px;height:78px;border-radius:14px;background:var(--surface);border:1px solid var(--line);display:${photoUrl ? "none" : "flex"};align-items:center;justify-content:center;color:var(--muted);font-size:1.4rem;">♪</div>
        <div style="display:grid;gap:4px;">
          <label class="btn btn-outline press" style="padding:7px 14px;font-size:0.8rem;cursor:pointer;">
            ${isKo ? "프로 사진 변경" : "Change pro photo"}
            <input type="file" id="ppPhotoFile" accept="image/*" style="display:none;" />
          </label>
          <span style="font-size:0.72rem;color:var(--muted);">${isKo ? "1080px / 480px 자동 최적화 업로드" : "Auto-resized to 1080px / 480px"}</span>
        </div>
      </div>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${isKo ? "활동 이름" : "Display name"}
        <input id="ppName" value="${esc(row.display_name || "")}" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${isKo ? "영문(로마자) 이름" : "Latin name"}
        <input id="ppLatin" value="${esc(row.display_name_latin || "")}" placeholder="e.g. Gildong Hong" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${isKo ? "한 줄 소개" : "Headline"}
        <input id="ppHead" value="${esc(row.headline || "")}" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        ${isKo ? "자기소개 · 경력" : "Bio"}
        <textarea id="ppBio" rows="4" style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;">${esc(row.bio || "")}</textarea>
      </label>
      <label style="display:grid;gap:4px;font-size:0.82rem;font-weight:600;">
        YouTube URL
        <input id="ppYt" value="${esc(row.youtube_url || "")}" placeholder="https://youtu.be/..." style="padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:0.9rem;" />
      </label>
      <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.84rem;cursor:pointer;padding:6px 2px;">
        <input type="checkbox" id="ppListed"${row.listed_in_search === false ? "" : " checked"} style="margin-top:2px;" />
        <span>
          ${isKo ? "선생님 검색 결과에 공개" : "Show in public search"}
          ${row.listed_in_search === false ? `<div style="font-size:0.74rem;color:var(--muted);margin-top:2px;">${isKo ? "현재 비공개 상태예요. 체크하고 저장하면 공개돼요." : "Currently hidden. Check and save to show it."}</div>` : ""}
        </span>
      </label>
      <button type="submit" id="ppSaveBtn" class="btn btn-wine press" style="padding:11px;font-size:0.9rem;">${isKo ? "저장" : "Save"}</button>
    </form>
  `;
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
    btn.disabled = true;
    try {
      await sbRestWrite(`expert_profiles?id=eq.${s.user.id}`, "PATCH", {
        display_name: document.getElementById("ppName").value.trim(),
        display_name_latin: document.getElementById("ppLatin").value.trim(),
        headline: document.getElementById("ppHead").value.trim(),
        bio: document.getElementById("ppBio").value.trim(),
        youtube_url: document.getElementById("ppYt").value.trim() || null, // 빈 글자는 서버가 거절한다
        listed_in_search: document.getElementById("ppListed").checked,
        photo_path: photoUrl || null
      });
      alert(isKo ? "✓ 저장되었습니다!" : "✓ Saved!");
      if (onDone) onDone();
    } catch (err) { alert(err.message || String(err)); }
    btn.disabled = false;
  });
}
