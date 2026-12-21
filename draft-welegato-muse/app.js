/* welegato draft-welegato-muse — echte Server-Anbindung.
   Nur Lesen/Aufrufen der bestehenden Supabase-Funktionen (vicino-labs/welegato).
   Keine Schema-, Daten- oder Funktionsänderung am Server.
   Publishable/anon-Key ist für Clients vorgesehen (RLS steuert den Zugriff);
   kein service_role, kein Geheimnis im Code.
   Endpunkte wie in der Flutter-App:
     rpc public_pros / public_pro / members_only_pro_count
     Tabelle expert_profiles (eingeloggt, listed_in_search)
     rpc request_consultation / respond_consultation / cancel_consultation
     Tabellen consultations / conversations / messages
     rpc get_my_point_balance, Tabelle point_transactions / point_packages
     Edge Function translate-message
*/
(function () {
  "use strict";
  var SUPABASE_URL = "https://zowwxefjkvklmzzzznvr.supabase.co";
  var ANON_KEY = "sb_publishable_GWm8fIiIeGt33SiRdQbXAg_aUiwMUQz";
  var lang = (document.documentElement.lang || "de").slice(0, 2);
  var T = lang === "ko" ? {
    login: "로그인", logout: "로그아웃", my: "내 페이지", points: "포인트",
    consults: "상담", chats: "채팅", accept: "수락", decline: "거절", cancel: "취소",
    send: "보내기", translate: "번역 보기", profile: "프로필 보기",
    loading: "실제 프로필을 불러오는 중입니다…",
    fallback: "실서버 프로필을 불러오지 못해 예시 프로필을 보여줍니다. (연결 미확인)",
    empty: "조건에 맞는 프로필이 없습니다.",
    loginTitle: "welegato 로그인", loginSub: "앱에서 쓰는 welegato ID로 로그인하세요. 학생 상담은 무료입니다.",
    email: "이메일", password: "비밀번호", close: "닫기",
    consultAsk: "상담 신청", consultPh: "목표, 수준, 희망 시간을 적어 주세요.",
    consultSent: "상담 신청을 보냈습니다. 수락되면 채팅이 열립니다.",
    needLogin: "먼저 로그인해 주세요.", verified: "인증", online: "온라인 가능",
    incoming: "받은 요청", outgoing: "보낸 요청", noItems: "아직 없습니다.",
    chatPh: "메시지를 입력하세요", balance: "내 포인트 잔액",
    membersOnly: "회원에게만 보이는 프로필이 더 있습니다. 로그인하면 볼 수 있습니다."
  } : {
    login: "Anmelden", logout: "Abmelden", my: "Meine Seite", points: "Punkte",
    consults: "Anfragen", chats: "Nachrichten", accept: "Annehmen", decline: "Ablehnen", cancel: "Zurückziehen",
    send: "Senden", translate: "Übersetzung", profile: "Profil ansehen",
    loading: "Echte Profile werden geladen …",
    fallback: "Profile vom Server konnten nicht geladen werden, Beispielprofile werden gezeigt. (Verbindung 미확인)",
    empty: "Keine Profile für diese Auswahl.",
    loginTitle: "Bei welegato anmelden", loginSub: "Mit Ihrer welegato ID aus der App. Anfragen sind für Schülerinnen und Schüler kostenlos.",
    email: "E-Mail", password: "Passwort", close: "Schließen",
    consultAsk: "Anfrage schreiben", consultPh: "Ziel, Niveau und Wunschtermine kurz beschreiben.",
    consultSent: "Anfrage gesendet. Nach der Annahme öffnet sich der Chat.",
    needLogin: "Bitte zuerst anmelden.", verified: "Verifiziert", online: "Online möglich",
    incoming: "Erhalten", outgoing: "Gesendet", noItems: "Noch nichts hier.",
    chatPh: "Nachricht schreiben", balance: "Mein Punktestand",
    membersOnly: "Weitere Profile sind nur für Mitglieder sichtbar. Nach der Anmeldung sehen Sie alle."
  };

  /* ---------- Session ---------- */
  function session() {
    try { return JSON.parse(localStorage.getItem("wl-session") || "null"); } catch (e) { return null; }
  }
  function saveSession(s) {
    if (s) localStorage.setItem("wl-session", JSON.stringify(s));
    else localStorage.removeItem("wl-session");
  }
  function uid() { var s = session(); return s && s.user ? s.user.id : null; }

  function api(path, opts) {
    opts = opts || {};
    var s = session();
    var headers = {
      "apikey": ANON_KEY,
      "Authorization": "Bearer " + (s && s.access_token ? s.access_token : ANON_KEY),
      "Content-Type": "application/json"
    };
    if (opts.prefer) headers["Prefer"] = opts.prefer;
    return fetch(SUPABASE_URL + path, {
      method: opts.method || "GET", headers: headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
        if (!r.ok) {
          var msg = (data && (data.message || data.msg || data.error_description || data.error)) || ("HTTP " + r.status);
          var err = new Error(msg); err.status = r.status; err.data = data; throw err;
        }
        return data;
      });
    });
  }
  function rpc(name, params) {
    return api("/rest/v1/rpc/" + name, { method: "POST", body: params || {} });
  }
  function refreshIfNeeded() {
    var s = session();
    if (!s || !s.refresh_token) return Promise.resolve(null);
    if (s.expires_at && s.expires_at * 1000 > Date.now() + 60000) return Promise.resolve(s);
    return api("/auth/v1/token?grant_type=refresh_token", {
      method: "POST", body: { refresh_token: s.refresh_token }
    }).then(function (d) { saveSession(d); return d; })
      .catch(function () { saveSession(null); return null; });
  }

  var WL = {
    url: SUPABASE_URL,
    login: function (email, password) {
      return api("/auth/v1/token?grant_type=password", {
        method: "POST", body: { email: email, password: password }
      }).then(function (d) { saveSession(d); return d; });
    },
    logout: function () {
      return api("/auth/v1/logout", { method: "POST", body: {} })
        .catch(function () {}).then(function () { saveSession(null); });
    },
    /* Suche/Profil: öffentlich über public_pros, eingeloggt alle gelisteten */
    searchPros: function () {
      if (uid()) {
        return api("/rest/v1/expert_profiles?select=*&listed_in_search=eq.true&order=created_at.desc&limit=200");
      }
      return rpc("public_pros");
    },
    publicPro: function (id) { return rpc("public_pro", { p_id: id }); },
    proById: function (id) {
      return api("/rest/v1/expert_profiles?select=*&id=eq." + encodeURIComponent(id) + "&limit=1")
        .then(function (rows) { return rows && rows[0] ? rows[0] : null; });
    },
    membersOnlyCount: function () { return rpc("members_only_pro_count"); },
    /* Beratung */
    requestConsultation: function (recipientId, message, asPro) {
      return rpc("request_consultation", { recipient: recipientId, message: message, as_pro: !!asPro });
    },
    myConsultations: function () {
      var u = uid(); if (!u) return Promise.resolve([]);
      return api("/rest/v1/consultations?select=*&or=(requester_id.eq." + u + ",recipient_id.eq." + u + ")&order=created_at.desc&limit=100");
    },
    respondConsultation: function (id, accept) {
      return rpc("respond_consultation", { consultation_id: id, accept: !!accept });
    },
    cancelConsultation: function (id) {
      return rpc("cancel_consultation", { consultation_id: id });
    },
    /* Chat */
    myConversations: function () {
      var u = uid(); if (!u) return Promise.resolve([]);
      return api("/rest/v1/conversations?select=*&or=(user_a.eq." + u + ",user_b.eq." + u + ")&order=last_message_at.desc.nullslast");
    },
    messages: function (conversationId) {
      return api("/rest/v1/messages?select=*&conversation_id=eq." + encodeURIComponent(conversationId) + "&order=created_at.asc&limit=200");
    },
    sendMessage: function (conversationId, text) {
      return api("/rest/v1/messages", {
        method: "POST", prefer: "return=representation",
        body: { conversation_id: conversationId, sender_id: uid(), content: text }
      });
    },
    markRead: function (conversationId) {
      return rpc("mark_conversation_read", { conversation_id: conversationId }).catch(function () {});
    },
    counterpartNames: function (ids) {
      return rpc("get_conversation_counterpart_names", { user_ids: ids }).catch(function () { return []; });
    },
    translate: function (ids, targetLang, kind) {
      return api("/functions/v1/translate-message", {
        method: "POST", body: { ids: ids, lang: targetLang, kind: kind || "message" }
      });
    },
    /* Punkte */
    pointBalance: function () { return rpc("get_my_point_balance"); },
    pointTransactions: function () {
      var u = uid(); if (!u) return Promise.resolve([]);
      return api("/rest/v1/point_transactions?select=delta,reason,created_at,expires_at&user_id=eq." + u + "&order=created_at.desc&limit=100");
    },
    pointPackages: function () {
      return api("/rest/v1/point_packages?select=*&active=eq.true&order=sort_order.asc");
    }
  };
  window.WL = WL;

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var INST = {
    piano: ["piano", "Klavier", "피아노"], voice: ["voice", "Gesang", "성악", "Sänger"],
    violin: ["violin", "Violine", "바이올린"], cello: ["cello", "Cello", "첼로"],
    accompaniment: ["accompan", "Begleitung", "Korrepetition", "반주"],
    theory: ["theory", "Theorie", "음악이론", "Gehörbildung"]
  };
  function rowText(r) {
    return [r.display_name, r.headline, r.bio, r.postal_code, r.country,
      (r.category_labels || []).join(" "), (r.instrument_ids || []).join(" "),
      JSON.stringify(r.locations || []), JSON.stringify(r.teaching_targets || {})].join(" ").toLowerCase();
  }
  function matches(r, inst, city, level) {
    var txt = rowText(r);
    if (inst) {
      var keys = INST[inst] || [inst];
      var hit = keys.some(function (k) { return txt.indexOf(k.toLowerCase()) >= 0; });
      if (!hit) return false;
    }
    if (city) {
      if (city === "Online") {
        if ((r.lesson_places || []).indexOf("online") < 0 && txt.indexOf("online") < 0) return false;
      } else if (txt.indexOf(city.toLowerCase()) < 0) return false;
    }
    if (level && txt.indexOf(level.toLowerCase()) < 0) {
      /* Niveau steht in teaching_targets; ohne Treffer nicht hart ausblenden,
         solange das Feld leer ist (unbegrenzt). */
      if (r.teaching_targets && Object.keys(r.teaching_targets).length) return false;
    }
    return true;
  }
  function places(r) {
    var out = (r.locations || []).map(function (p) { return p.n || p.name || ""; }).filter(Boolean);
    if (!out.length && r.postal_code) out = [r.postal_code];
    if ((r.lesson_places || []).indexOf("online") >= 0) out.push("Online");
    return out.join(" · ");
  }
  function photoUrl(r) {
    var p = r.photo_path || "";
    if (!p) return "";
    if (/^https?:\/\//.test(p)) return p;
    return SUPABASE_URL + "/storage/v1/object/public/" + p.replace(/^\//, "");
  }
  var COLORS = ["#6e1a2f", "#7a5c1e", "#3d4a3a", "#4a3a5c", "#5c3a2a", "#2a4a5c"];
  function cardHtml(r, i, profileBase) {
    var name = r.display_name || "welegato";
    var tags = [].concat(r.category_labels || [], r.instrument_ids || []).slice(0, 3);
    var langs = (r.lesson_languages || []).map(function (c) { return c.toUpperCase(); }).join(" · ");
    var photo = photoUrl(r);
    var ava = photo
      ? '<div class="ava" style="background-image:url(\'' + esc(photo) + '\')"></div>'
      : '<div class="ava" style="background:' + COLORS[i % COLORS.length] + '">' + esc(name.trim()[0] || "w") + "</div>";
    return '<a class="card" href="' + profileBase + "?id=" + encodeURIComponent(r.id) + '">' + ava +
      "<h3>" + esc(name) + (r.is_verified ? ' <span class="badge" title="' + T.verified + '">✓</span>' : "") + "</h3>" +
      '<p class="meta">' + esc(places(r)) + (langs ? " · " + esc(langs) : "") + "</p>" +
      (r.headline ? '<p class="headline">' + esc(r.headline) + "</p>" : "") +
      '<div class="tags">' + tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="row"><span class="price">' + (r.is_verified ? "✓ " + T.verified : "") +
      '</span><span class="badge">' + T.profile + " →</span></div></a>";
  }
  var EXAMPLES = [
    { id: "beispiel", display_name: "Anna Beispiel", headline: "Klavier, Vorbereitung aufs Studium", category_labels: ["Klavier", "Musiktheorie"], instrument_ids: ["piano"], locations: [{ n: "Dortmund" }], lesson_places: ["online"], lesson_languages: ["de", "en"], is_verified: true },
    { id: "beispiel", display_name: "Min-Jun Beispiel", headline: "Gesang & Rollenvorbereitung", category_labels: ["Gesang"], instrument_ids: [], locations: [{ n: "Berlin" }], lesson_places: [], lesson_languages: ["ko", "de", "en"], is_verified: true },
    { id: "beispiel", display_name: "Clara Beispiel", headline: "Begleitung & Korrepetition", category_labels: ["Korrepetition"], instrument_ids: [], locations: [], lesson_places: ["online"], lesson_languages: ["de", "en"], is_verified: true }
  ];

  /* ---------- Suche / Karten ---------- */
  function initCards() {
    var box = document.getElementById("cards");
    if (!box) return;
    var profileBase = box.getAttribute("data-profile-base") || "lehrer/beispiel-profil/";
    var status = document.getElementById("cards-status");
    var rows = null, live = false;
    var presetInst = document.body.getAttribute("data-inst") || "";
    var presetCity = document.body.getAttribute("data-city") || "";
    function render(inst, city, level) {
      var list = (rows || []).filter(function (r) { return matches(r, inst, city, level); });
      box.innerHTML = list.length
        ? list.map(function (r, i) { return cardHtml(r, i, profileBase); }).join("")
        : '<p class="note">' + T.empty + "</p>";
    }
    if (status) status.textContent = T.loading;
    refreshIfNeeded().then(function () { return WL.searchPros(); })
      .then(function (data) {
        rows = Array.isArray(data) ? data : [];
        live = rows.length > 0;
        if (!live) rows = EXAMPLES;
        if (status) status.textContent = live ? "" : T.fallback;
        render(presetInst, presetCity, "");
        if (!uid()) {
          WL.membersOnlyCount().then(function (n) {
            if (status && n) status.textContent = (status.textContent ? status.textContent + " " : "") + T.membersOnly;
          }).catch(function () {});
        }
      })
      .catch(function () {
        rows = EXAMPLES;
        if (status) status.textContent = T.fallback;
        render(presetInst, presetCity, "");
      });
    var form = document.getElementById("suche");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      render(
        (document.getElementById("f-inst") || {}).value || "",
        (document.getElementById("f-city") || {}).value || "",
        (document.getElementById("f-level") || {}).value || "");
      var sec = document.getElementById("lehrer");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    });
    var chips = document.getElementById("chips");
    if (chips) chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      chips.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("on"); });
      b.classList.add("on");
      render(b.getAttribute("data-f") || "", "", "");
    });
    window.WL._rerenderCards = function () { initCards(); };
  }

  /* ---------- Login / Meine Seite ---------- */
  function openLogin() {
    closeLogin();
    var back = document.createElement("div");
    back.className = "modal-back"; back.id = "wl-login";
    back.innerHTML = '<div class="modal"><h2>' + T.loginTitle + "</h2><p>" + T.loginSub + "</p>" +
      "<label>" + T.email + '</label><input id="wl-email" type="email" autocomplete="email">' +
      "<label>" + T.password + '</label><input id="wl-pw" type="password" autocomplete="current-password">' +
      '<div class="err" id="wl-err"></div><div class="row">' +
      '<button class="btn ghost" id="wl-close">' + T.close + "</button>" +
      '<button class="btn" id="wl-go">' + T.login + "</button></div></div>";
    document.body.appendChild(back);
    back.addEventListener("click", function (e) { if (e.target === back) closeLogin(); });
    document.getElementById("wl-close").onclick = closeLogin;
    document.getElementById("wl-go").onclick = function () {
      var btn = this; btn.disabled = true;
      WL.login(document.getElementById("wl-email").value.trim(),
               document.getElementById("wl-pw").value)
        .then(function () { closeLogin(); syncAuthUi(); initCards(); renderMyPage(); })
        .catch(function (e) {
          btn.disabled = false;
          document.getElementById("wl-err").textContent = e.message;
        });
    };
  }
  function closeLogin() { var m = document.getElementById("wl-login"); if (m) m.remove(); }
  function syncAuthUi() {
    document.querySelectorAll("[data-login]").forEach(function (a) {
      a.textContent = uid() ? T.my : T.login;
      a.setAttribute("href", uid() ? "#meine-seite" : "#");
      a.onclick = function (e) {
        if (!uid()) { e.preventDefault(); openLogin(); }
      };
    });
  }

  var chatTimer = null, openConv = null;
  function renderMyPage() {
    var host = document.getElementById("meine-seite");
    if (!host) return;
    if (!uid()) { host.innerHTML = ""; return; }
    host.innerHTML = '<section><div class="wrap"><div class="mypage">' +
      "<h2>" + T.my + '</h2><p class="note">' + T.balance + ': <span class="points" id="wl-points">…</span> ' + T.points +
      ' &nbsp;<button class="btn small ghost" id="wl-logout">' + T.logout + "</button></p>" +
      '<div class="grid"><div><h3>' + T.consults + '</h3><div id="wl-consults"><p class="note">…</p></div></div>' +
      "<div><h3>" + T.chats + '</h3><div id="wl-convs"><p class="note">…</p></div>' +
      '<div id="wl-chat"></div></div></div></div></div></section>';
    document.getElementById("wl-logout").onclick = function () {
      WL.logout().then(function () { syncAuthUi(); renderMyPage(); initCards(); });
    };
    WL.pointBalance().then(function (n) {
      var el = document.getElementById("wl-points");
      if (el) el.textContent = n == null ? "0" : n;
    }).catch(function () {});
    loadConsults(); loadConvs();
  }
  function loadConsults() {
    var box = document.getElementById("wl-consults"); if (!box) return;
    WL.myConsultations().then(function (rows) {
      if (!rows.length) { box.innerHTML = '<p class="note">' + T.noItems + "</p>"; return; }
      box.innerHTML = rows.map(function (c) {
        var incoming = c.recipient_id === uid();
        var actions = "";
        if (c.status === "pending" && incoming)
          actions = '<button class="btn small" data-accept="' + c.id + '">' + T.accept + "</button>" +
                    '<button class="btn small ghost" data-decline="' + c.id + '">' + T.decline + "</button>";
        if (c.status === "pending" && !incoming)
          actions = '<button class="btn small ghost" data-cancel="' + c.id + '">' + T.cancel + "</button>";
        return '<div class="item"><b>' + (incoming ? T.incoming : T.outgoing) + " · " + esc(c.status) + "</b>" +
          "<p>" + esc(c.message) + "</p>" +
          (c.points_charged ? "<p>" + c.points_charged + " " + T.points + "</p>" : "") +
          '<div class="actions">' + actions + "</div></div>";
      }).join("");
      box.querySelectorAll("[data-accept]").forEach(function (b) {
        b.onclick = function () { WL.respondConsultation(b.getAttribute("data-accept"), true).then(function () { loadConsults(); loadConvs(); }); };
      });
      box.querySelectorAll("[data-decline]").forEach(function (b) {
        b.onclick = function () { WL.respondConsultation(b.getAttribute("data-decline"), false).then(loadConsults); };
      });
      box.querySelectorAll("[data-cancel]").forEach(function (b) {
        b.onclick = function () { WL.cancelConsultation(b.getAttribute("data-cancel")).then(loadConsults); };
      });
    }).catch(function (e) { box.innerHTML = '<p class="note">' + esc(e.message) + "</p>"; });
  }
  function loadConvs() {
    var box = document.getElementById("wl-convs"); if (!box) return;
    WL.myConversations().then(function (rows) {
      if (!rows.length) { box.innerHTML = '<p class="note">' + T.noItems + "</p>"; return; }
      var ids = rows.map(function (c) { return c.user_a === uid() ? c.user_b : c.user_a; });
      return WL.counterpartNames(ids).then(function (names) {
        var byId = {};
        (names || []).forEach(function (n) { byId[n.id] = n.display_name; });
        box.innerHTML = rows.map(function (c, i) {
          return '<div class="item"><b>' + esc(byId[ids[i]] || "welegato") + "</b>" +
            '<div class="actions"><button class="btn small" data-conv="' + c.id + '">' + T.chats + "</button></div></div>";
        }).join("");
        box.querySelectorAll("[data-conv]").forEach(function (b) {
          b.onclick = function () { openChat(b.getAttribute("data-conv")); };
        });
      });
    }).catch(function (e) { box.innerHTML = '<p class="note">' + esc(e.message) + "</p>"; });
  }
  function openChat(convId) {
    openConv = convId;
    var host = document.getElementById("wl-chat"); if (!host) return;
    host.innerHTML = '<div class="chatbox" id="wl-msgs"></div>' +
      '<div class="sendrow"><input class="field" id="wl-text" placeholder="' + T.chatPh + '">' +
      '<button class="btn small ghost" id="wl-translate">' + T.translate + "</button>" +
      '<button class="btn small" id="wl-send">' + T.send + "</button></div>" +
      '<p class="status" id="wl-chat-status"></p>';
    function draw(translations) {
      return WL.messages(convId).then(function (rows) {
        var box = document.getElementById("wl-msgs"); if (!box) return;
        box.innerHTML = rows.map(function (m) {
          var tr = translations && translations[m.id];
          return '<div class="msg ' + (m.sender_id === uid() ? "me" : "them") + '">' + esc(m.content) +
            (tr ? "<small>" + esc(tr) + "</small>" : "") + "</div>";
        }).join("");
        box.scrollTop = box.scrollHeight;
        host._ids = rows.map(function (m) { return m.id; });
      });
    }
    draw(); WL.markRead(convId);
    if (chatTimer) clearInterval(chatTimer);
    chatTimer = setInterval(function () { if (openConv === convId) draw(); }, 6000);
    document.getElementById("wl-send").onclick = function () {
      var inp = document.getElementById("wl-text");
      var text = inp.value.trim(); if (!text) return;
      inp.value = "";
      WL.sendMessage(convId, text).then(function () { draw(); })
        .catch(function (e) { document.getElementById("wl-chat-status").textContent = e.message; });
    };
    document.getElementById("wl-translate").onclick = function () {
      WL.translate(host._ids || [], lang, "message")
        .then(function (d) { draw(d && d.translations ? d.translations : {}); })
        .catch(function (e) { document.getElementById("wl-chat-status").textContent = e.message; });
    };
  }

  /* ---------- Profilseite ---------- */
  function initProfile() {
    var host = document.getElementById("profile-live");
    if (!host) return;
    var id = new URLSearchParams(location.search).get("id");
    if (!id || id === "beispiel") return; /* statisches Beispiel bleibt */
    refreshIfNeeded()
      .then(function () { return uid() ? WL.proById(id) : WL.publicPro(id); })
      .then(function (r) {
        if (!r) return;
        var name = r.display_name || "welegato";
        document.title = name + " | welegato";
        var set = function (elId, txt) { var e = document.getElementById(elId); if (e) e.textContent = txt; };
        set("p-name", name + (r.is_verified ? " ✓" : ""));
        set("p-meta", places(r));
        set("p-headline", r.headline || name);
        set("p-bio", r.bio || "");
        set("p-langs", (r.lesson_languages || []).map(function (c) { return c.toUpperCase(); }).join(" · ") || "—");
        set("p-places", (r.lesson_places || []).join(" · ") || places(r) || "—");
        set("p-verified", r.is_verified ? (r.verified_method || T.verified) : "—");
        var ava = document.getElementById("p-ava");
        var photo = photoUrl(r);
        if (ava && photo) { ava.style.backgroundImage = "url('" + photo + "')"; ava.textContent = ""; }
        else if (ava) ava.textContent = name.trim()[0] || "w";
        host.setAttribute("data-recipient", r.id);
      })
      .catch(function () { /* Beispiel bleibt, Status steht im README */ });
    var btn = document.getElementById("p-consult-btn");
    if (btn) btn.addEventListener("click", function (e) {
      e.preventDefault();
      var recipient = host.getAttribute("data-recipient") || id;
      if (!uid()) { openLogin(); return; }
      var area = document.getElementById("p-consult-text");
      var status = document.getElementById("p-consult-status");
      var msg = area ? area.value.trim() : "";
      if (!msg) { if (status) status.textContent = T.consultPh; return; }
      btn.disabled = true;
      WL.requestConsultation(recipient, msg, false)
        .then(function () { if (status) status.textContent = T.consultSent; renderMyPage(); })
        .catch(function (err) { if (status) status.textContent = err.message; })
        .then(function () { btn.disabled = false; });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    refreshIfNeeded().then(function () {
      syncAuthUi(); initCards(); initProfile(); renderMyPage();
    });
  });
})();
