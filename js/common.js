/* Спільна логіка: переклади, сніг, модалки, Supabase, вхід, панель керування */
(function () {
  "use strict";

  /* ---------- утиліти ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icons = () => { try { window.lucide && lucide.createIcons(); } catch (e) {} };

  /* ---------- переклади ---------- */
  const DICT = {
    ua: {
      nav_about: "Про Pro_Perch", nav_waters: "Водойми", nav_gallery: "Галерея", nav_news: "Новини",
      login: "Вхід", manage: "Керування", logout: "Вийти",
      hero_eyebrow: "• PRO_PERCH • ХАРКІВЩИНА • УКРАЇНА", hero_t1: "ВОДОЙМИ, ДЕ ЖИВЕ", hero_t2: "ОКУНЬ",
      hero_sub: "Щоденник моїх уловів: водойми, локації, приманки дня і те, як веде себе окунь у різні пори року.",
      hero_b1: "ДИВИТИСЬ ВОДОЙМИ", hero_b2: "ПРО КАНАЛ", scroll: "ГОРТАЙ",
      about_cap: "Харків, Україна", about_eyebrow: "ПРО КАНАЛ", about_title: "ОКУНЬ — ЦЕ НЕ ВИПАДОК, А ПОВЕДІНКА",
      about_p1: "Тут буде опис мого каналу Pro_Perch: хто я, як давно ловлю окуня, на яких водоймах працюю і чому веду цей щоденник.",
      about_p2: "Кожна водойма — це окрема історія: ділянки, глибини, пори року, приманки, які працюють саме там. Усе з реальних виїздів.",
      w_eyebrow: "02 — ВОДОЙМИ", w_title: "КОЖНА ВОДОЙМА — СВОЯ ІСТОРІЯ",
      w_sub: "водойм у каталозі. Натисни «Докладніше», щоб побачити опис і ділянки, або «Перейти» — щоб відкрити щоденник виїздів.",
      all: "УСІ ВОДОЙМИ", more: "Докладніше", go: "Перейти", goTo: "Перейти до водойми",
      sections: "Ділянки", perch: "Як веде себе окунь", lures: "Приманки дня", about_water: "Про водойму", type: "Тип",
      n_eyebrow: "03 — НОВИНИ", n_title: "ОСТАННЄ З ВОДОЙМ", no_news: "Новин поки немає.",
      g_eyebrow: "04 — ГАЛЕРЕЯ", g_title: "УЛОВИ І МОМЕНТИ", no_photos: "Фото з'являться тут.",
      foot: "Ловіть усвідомлено. Відпускайте велику рибу.",
      back: "До водойм", d_eyebrow: "ЩОДЕННИК ВИЇЗДІВ", d_title: "КОЖЕН ДЕНЬ — ОКРЕМА ІСТОРІЯ",
      d_sub: "Натисни на день, щоб побачити опис, карту місць, тиск і погоду та фото риби з приманками.",
      wg_title: "ФОТО З ВОДОЙМИ", no_days: "Днів поки немає — вони з'являться тут.",
      day: "День", weather: "Погода і тиск", pressure: "Тиск", temp: "Температура", wind: "Вітер", sky: "Небо",
      spots: "Місця, де працювали", catch: "Улов", map_none: "Точки з'являться, коли додамо координати.",
      place: "Місце", lure: "Приманка", all_sections: "Усі ділянки", demo: "ДЕМО",
      mmhg: "мм рт. ст.", close: "Закрити",
      email: "Email", password: "Пароль", sign_in: "Увійти", sign_up: "Реєстрація", have_acc: "Вже є акаунт? Увійти",
      no_acc: "Немає акаунта? Зареєструватися", check_mail: "Перевір пошту — потрібно підтвердити email.",
      cfg_missing: "Supabase ще не підключено (js/config.js).",
      adm_title: "Панель керування", adm_roles: "Ролі користувачів", adm_news: "News — новини на головну",
      adm_media: "Додати матеріали", role: "Роль", set_role: "Призначити", role_ok: "Роль збережено.",
      news_ttl_ua: "Заголовок (UA)", news_ttl_en: "Заголовок (EN)", news_txt_ua: "Текст (UA)", news_txt_en: "Текст (EN)",
      publish: "Опублікувати", del: "Видалити", saved: "Готово.", err: "Помилка",
      drop: "Перетягни фото сюди або натисни для вибору", section: "Розділ", target: "До чого додати",
      sec_gallery: "Галерея", sec_water: "Сторінка водойми", sec_day: "День виїзду", title_photo: "Назва / підпис фото",
      upload: "Додати", uploading: "Завантажую…", bad_file: "Потрібен файл зображення до 8 МБ.", recent: "Останні матеріали"
    },
    en: {
      nav_about: "About Pro_Perch", nav_waters: "Waters", nav_gallery: "Gallery", nav_news: "News",
      login: "Sign in", manage: "Manage", logout: "Sign out",
      hero_eyebrow: "• PRO_PERCH • KHARKIV REGION • UKRAINE", hero_t1: "WATERS WHERE", hero_t2: "PERCH LIVES",
      hero_sub: "A diary of my catches: waters, locations, lures of the day and how perch behaves through the seasons.",
      hero_b1: "SEE THE WATERS", hero_b2: "ABOUT THE CHANNEL", scroll: "SCROLL",
      about_cap: "Kharkiv, Ukraine", about_eyebrow: "ABOUT THE CHANNEL", about_title: "PERCH IS NOT LUCK — IT IS BEHAVIOUR",
      about_p1: "Here goes the description of my Pro_Perch channel: who I am, how long I have fished perch, which waters I work and why I keep this diary.",
      about_p2: "Every water is its own story: stretches, depths, seasons and the lures that work exactly there. All from real trips.",
      w_eyebrow: "02 — WATERS", w_title: "EVERY WATER HAS ITS OWN STORY",
      w_sub: "waters in the catalogue. Press “More” for the description and stretches, or “Open” for the trip diary.",
      all: "ALL WATERS", more: "More", go: "Open", goTo: "Open this water",
      sections: "Stretches", perch: "How the perch behaves", lures: "Lures of the day", about_water: "About the water", type: "Type",
      n_eyebrow: "03 — NEWS", n_title: "LATEST FROM THE WATER", no_news: "No news yet.",
      g_eyebrow: "04 — GALLERY", g_title: "CATCHES AND MOMENTS", no_photos: "Photos will appear here.",
      foot: "Fish mindfully. Release the big ones.",
      back: "Back to waters", d_eyebrow: "TRIP DIARY", d_title: "EVERY DAY IS A STORY",
      d_sub: "Open a day to see the write-up, the spots map, pressure and weather, and the fish with the lures.",
      wg_title: "PHOTOS FROM THIS WATER", no_days: "No days yet — they will appear here.",
      day: "Day", weather: "Weather and pressure", pressure: "Pressure", temp: "Temperature", wind: "Wind", sky: "Sky",
      spots: "Where we fished", catch: "Catch", map_none: "Points will show once coordinates are added.",
      place: "Spot", lure: "Lure", all_sections: "All stretches", demo: "DEMO",
      mmhg: "mmHg", close: "Close",
      email: "Email", password: "Password", sign_in: "Sign in", sign_up: "Sign up", have_acc: "Have an account? Sign in",
      no_acc: "No account? Sign up", check_mail: "Check your inbox — the email must be confirmed.",
      cfg_missing: "Supabase is not connected yet (js/config.js).",
      adm_title: "Control panel", adm_roles: "User roles", adm_news: "News — posts for the home page",
      adm_media: "Add materials", role: "Role", set_role: "Assign", role_ok: "Role saved.",
      news_ttl_ua: "Title (UA)", news_ttl_en: "Title (EN)", news_txt_ua: "Text (UA)", news_txt_en: "Text (EN)",
      publish: "Publish", del: "Delete", saved: "Done.", err: "Error",
      drop: "Drop a photo here or click to choose", section: "Section", target: "Attach to",
      sec_gallery: "Gallery", sec_water: "Water page", sec_day: "Trip day", title_photo: "Photo title / caption",
      upload: "Add", uploading: "Uploading…", bad_file: "An image file up to 8 MB is required.", recent: "Recent materials"
    }
  };

  let lang = "ua";
  try { lang = localStorage.getItem("pp_lang") || "ua"; } catch (e) {}
  if (!DICT[lang]) lang = "ua";
  const t = (k) => (DICT[lang] && DICT[lang][k]) || DICT.ua[k] || k;
  const loc = (obj) => (obj && (obj[lang] || obj.ua)) || "";
  const fmtDate = (d) => { try { return new Date(d).toLocaleDateString(lang === "ua" ? "uk-UA" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return d; } };

  function applyI18n() {
    document.documentElement.lang = lang === "ua" ? "uk" : "en";
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    updateAuthBtn();
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("pp_lang", l); } catch (e) {}
    applyI18n();
    document.dispatchEvent(new CustomEvent("langchange"));
    icons();
  }

  /* ---------- Supabase ---------- */
  const cfgOk = !!(window.CFG && window.supabase && /^https:\/\/.+\.supabase\.co/.test(CFG.SUPABASE_URL) && CFG.SUPABASE_ANON_KEY && !/PASTE_/.test(CFG.SUPABASE_ANON_KEY));
  const sb = cfgOk ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshSession: true } }) : null;
  let session = null, role = "guest";

  async function loadRole() {
    role = "guest";
    if (!sb || !session) return;
    const { data } = await sb.from("profiles").select("role").eq("id", session.user.id).maybeSingle();
    role = (data && data.role) || "user";
  }
  const isStaff = () => role === "admin" || role === "editor";
  const isAdmin = () => role === "admin";

  function updateAuthBtn() {
    const b = $("#authBtn");
    if (!b) return;
    b.textContent = session ? (isStaff() ? t("manage") : t("logout")) : t("login");
  }

  function mediaUrl(path) {
    return sb ? sb.storage.from(CFG.MEDIA_BUCKET).getPublicUrl(path).data.publicUrl : "";
  }
  async function fetchMedia(section, targetId, limit) {
    if (!sb) return [];
    let q = sb.from("media").select("id,path,caption,section,target_id,created_at").eq("section", section).order("created_at", { ascending: false });
    if (targetId) q = q.eq("target_id", targetId);
    if (limit) q = q.limit(limit);
    const { data } = await q;
    return (data || []).map((m) => Object.assign({}, m, { url: mediaUrl(m.path) }));
  }

  /* ---------- модалки ---------- */
  let lastFocus = null;
  function closeModal() {
    const ov = $(".ov");
    if (!ov) return;
    if (ov._map) { try { ov._map.remove(); } catch (e) {} }
    ov.remove();
    document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function openModal(html, opts) {
    closeModal();
    opts = opts || {};
    lastFocus = document.activeElement;
    const ov = document.createElement("div");
    ov.className = "ov";
    ov.innerHTML = '<div class="dlg ' + (opts.cls || "") + '" role="dialog" aria-modal="true"><button class="dlg-x" aria-label="' + esc(t("close")) + '"><i data-lucide="x"></i></button><div class="dlg-body"></div></div>';
    $(".dlg-body", ov).innerHTML = html;
    document.body.appendChild(ov);
    document.body.classList.add("lock");
    ov.addEventListener("mousedown", (e) => { if (e.target === ov) closeModal(); });
    $(".dlg-x", ov).addEventListener("click", closeModal);
    icons();
    const f = $(".dlg-x", ov); f && f.focus();
    return ov;
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function toast(msg, bad) {
    const el = document.createElement("div");
    el.className = "toast" + (bad ? " bad" : "");
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  /* ---------- карта ---------- */
  function makeMap(el, center, zoom, spots) {
    if (!window.L) return null;
    const map = L.map(el, { scrollWheelZoom: false }).setView(center, zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
    const pin = L.divIcon({ className: "pin", html: "<span></span>", iconSize: [22, 22], iconAnchor: [11, 22] });
    const pts = [];
    (spots || []).forEach((s) => {
      if (typeof s.lat !== "number" || typeof s.lng !== "number") return;
      const m = L.marker([s.lat, s.lng], { icon: pin }).addTo(map);
      const note = s.note ? loc(s.note) || s.note : "";
      const wrap = document.createElement("div");
      const b = document.createElement("b"); b.textContent = s.name || ""; wrap.appendChild(b);
      if (note) { const p = document.createElement("div"); p.textContent = typeof note === "string" ? note : ""; wrap.appendChild(p); }
      m.bindPopup(wrap);
      pts.push([s.lat, s.lng]);
    });
    if (pts.length > 1) map.fitBounds(pts, { padding: [40, 40] });
    else if (pts.length === 1) map.setView(pts[0], Math.max(zoom, 14));
    setTimeout(() => map.invalidateSize(), 250);
    return map;
  }

  /* ---------- сніг ---------- */
  function snow() {
    const c = $("#snow");
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    let w, h, flakes = [];
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; flakes = Array.from({ length: Math.min(90, Math.floor(w / 16)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .6, v: Math.random() * .6 + .25, d: Math.random() * 6 })); };
    resize(); addEventListener("resize", resize);
    (function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.75)";
      flakes.forEach((f) => { f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .3; if (f.y > h) { f.y = -5; f.x = Math.random() * w; } ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); });
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- вхід ---------- */
  function loginModal() {
    if (!sb) { toast(t("cfg_missing"), true); return; }
    let signup = false;
    const ov = openModal('<div class="dlg-head"><h2 class="display" id="lgT"></h2></div><form class="form" id="lgF" autocomplete="on"><label>' + esc(t("email")) + '<input type="email" name="email" required autocomplete="email"></label><label>' + esc(t("password")) + '<input type="password" name="password" required minlength="8" autocomplete="current-password"></label><p class="form-msg" id="lgM" role="status"></p><button class="btn btn-amber" type="submit" id="lgB"></button><button class="linkbtn" type="button" id="lgS"></button></form>', { cls: "dlg-sm" });
    const paint = () => { $("#lgT", ov).textContent = signup ? t("sign_up") : t("sign_in"); $("#lgB", ov).textContent = signup ? t("sign_up") : t("sign_in"); $("#lgS", ov).textContent = signup ? t("have_acc") : t("no_acc"); };
    paint();
    $("#lgS", ov).addEventListener("click", () => { signup = !signup; paint(); });
    $("#lgF", ov).addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get("email")).trim(), password = String(fd.get("password"));
      const msg = $("#lgM", ov); msg.textContent = "";
      const res = signup ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } }) : await sb.auth.signInWithPassword({ email, password });
      if (res.error) { msg.textContent = res.error.message; return; }
      if (signup && !res.data.session) { msg.textContent = t("check_mail"); return; }
      closeModal();
    });
  }

  /* ---------- панель керування ---------- */
  async function adminPanel() {
    if (!isStaff()) return;
    const waterOpts = SITE.waters.map((w) => '<option value="' + esc(w.id) + '">' + esc(loc(w.name)) + "</option>").join("");
    const dayOpts = SITE.days.map((d) => '<option value="' + esc(d.id) + '">' + esc(d.date + " — " + loc(d.title)) + "</option>").join("");
    const rolesBlock = isAdmin() ? '<section class="adm"><h3>' + esc(t("adm_roles")) + '</h3><form class="form row" id="roleF"><label>' + esc(t("email")) + '<input type="email" name="email" required></label><label>' + esc(t("role")) + '<select name="role"><option value="editor">editor</option><option value="admin">admin</option><option value="user">user</option></select></label><button class="btn btn-amber" type="submit">' + esc(t("set_role")) + "</button></form></section>" : "";
    const html =
      '<div class="dlg-head"><h2 class="display">' + esc(t("adm_title")) + "</h2></div>" + rolesBlock +
      '<section class="adm"><h3>' + esc(t("adm_news")) + '</h3><form class="form" id="newsF"><div class="grid2"><label>' + esc(t("news_ttl_ua")) + '<input name="title_ua" required maxlength="140"></label><label>' + esc(t("news_ttl_en")) + '<input name="title_en" maxlength="140"></label></div><div class="grid2"><label>' + esc(t("news_txt_ua")) + '<textarea name="body_ua" rows="3" required maxlength="4000"></textarea></label><label>' + esc(t("news_txt_en")) + '<textarea name="body_en" rows="3" maxlength="4000"></textarea></label></div><button class="btn btn-amber" type="submit">' + esc(t("publish")) + '</button></form><div class="adm-list" id="newsAdm"></div></section>' +
      '<section class="adm"><h3>' + esc(t("adm_media")) + '</h3><form class="form" id="mediaF"><label class="drop" id="drop"><i data-lucide="upload"></i><span id="dropT">' + esc(t("drop")) + '</span><input type="file" name="file" accept="image/jpeg,image/png,image/webp" hidden></label><div class="grid2"><label>' + esc(t("section")) + '<select name="section" id="secSel"><option value="gallery">' + esc(t("sec_gallery")) + '</option><option value="water">' + esc(t("sec_water")) + '</option><option value="day">' + esc(t("sec_day")) + '</option></select></label><label id="tgtWrap" hidden>' + esc(t("target")) + '<select name="target" id="tgtSel"></select></label></div><label>' + esc(t("title_photo")) + '<input name="caption" maxlength="200"></label><p class="form-msg" id="mdM" role="status"></p><button class="btn btn-amber" type="submit">' + esc(t("upload")) + '</button></form><h4>' + esc(t("recent")) + '</h4><div class="adm-list" id="mediaAdm"></div></section>';
    const ov = openModal(html, { cls: "dlg-wide" });

    /* ролі */
    const rf = $("#roleF", ov);
    rf && rf.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(rf);
      const { error } = await sb.rpc("set_role_by_email", { p_email: String(fd.get("email")).trim(), p_role: String(fd.get("role")) });
      toast(error ? t("err") + ": " + error.message : t("role_ok"), !!error);
      if (!error) rf.reset();
    });

    /* новини */
    async function listNews() {
      const { data } = await sb.from("news").select("id,title_ua,created_at").order("created_at", { ascending: false }).limit(10);
      const box = $("#newsAdm", ov); if (!box) return;
      box.innerHTML = (data || []).map((n) => '<div class="adm-row"><span>' + esc(n.title_ua) + '</span><button class="linkbtn" data-id="' + esc(n.id) + '">' + esc(t("del")) + "</button></div>").join("");
      $$("button[data-id]", box).forEach((b) => b.addEventListener("click", async () => { await sb.from("news").delete().eq("id", b.dataset.id); listNews(); }));
    }
    $("#newsF", ov).addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target, fd = new FormData(f);
      const { error } = await sb.from("news").insert({ title_ua: fd.get("title_ua"), title_en: fd.get("title_en") || null, body_ua: fd.get("body_ua"), body_en: fd.get("body_en") || null });
      toast(error ? t("err") + ": " + error.message : t("saved"), !!error);
      if (!error) { f.reset(); listNews(); }
    });
    listNews();

    /* матеріали */
    const mf = $("#mediaF", ov), fileIn = $('input[type=file]', mf), drop = $("#drop", ov);
    let chosen = null;
    const setFile = (f) => { chosen = f; $("#dropT", ov).textContent = f ? f.name : t("drop"); };
    fileIn.addEventListener("change", () => setFile(fileIn.files[0] || null));
    ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
    ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
    drop.addEventListener("drop", (e) => { const f = e.dataTransfer.files[0]; if (f) setFile(f); });
    const tgtWrap = $("#tgtWrap", ov), tgtSel = $("#tgtSel", ov);
    $("#secSel", ov).addEventListener("change", (e) => {
      const v = e.target.value;
      tgtWrap.hidden = v === "gallery";
      tgtSel.innerHTML = v === "water" ? waterOpts : v === "day" ? dayOpts : "";
    });
    async function listMedia() {
      const { data } = await sb.from("media").select("id,path,caption,section").order("created_at", { ascending: false }).limit(8);
      const box = $("#mediaAdm", ov); if (!box) return;
      box.innerHTML = (data || []).map((m) => '<div class="adm-row"><span>' + esc(m.section + " · " + (m.caption || m.path)) + '</span><button class="linkbtn" data-id="' + esc(m.id) + '" data-path="' + esc(m.path) + '">' + esc(t("del")) + "</button></div>").join("");
      $$("button[data-id]", box).forEach((b) => b.addEventListener("click", async () => { await sb.storage.from(CFG.MEDIA_BUCKET).remove([b.dataset.path]); await sb.from("media").delete().eq("id", b.dataset.id); listMedia(); }));
    }
    mf.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = $("#mdM", ov);
      if (!chosen || !/^image\/(jpeg|png|webp)$/.test(chosen.type) || chosen.size > 8 * 1024 * 1024) { msg.textContent = t("bad_file"); return; }
      msg.textContent = t("uploading");
      const fd = new FormData(mf);
      const section = String(fd.get("section")), target = section === "gallery" ? null : String(fd.get("target") || "");
      const ext = chosen.type === "image/png" ? "png" : chosen.type === "image/webp" ? "webp" : "jpg";
      const path = section + "/" + (target || "all") + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
      const up = await sb.storage.from(CFG.MEDIA_BUCKET).upload(path, chosen, { contentType: chosen.type, upsert: false });
      if (up.error) { msg.textContent = up.error.message; return; }
      const ins = await sb.from("media").insert({ path, section, target_id: target, caption: String(fd.get("caption") || "") || null });
      if (ins.error) { await sb.storage.from(CFG.MEDIA_BUCKET).remove([path]); msg.textContent = ins.error.message; return; }
      msg.textContent = t("saved"); mf.reset(); setFile(null); tgtWrap.hidden = true; listMedia();
      document.dispatchEvent(new CustomEvent("mediachange"));
    });
    listMedia();
  }

  /* ---------- ініціалізація ---------- */
  async function refreshAuth() {
    if (sb) { const r = await sb.auth.getSession(); session = r.data.session; await loadRole(); }
    updateAuthBtn();
  }

  function initSocial() {
    const s = (window.CFG && CFG.SOCIAL) || {};
    const svg = {
      instagram: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
      telegram: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 3 2.8 10.4c-.9.4-.9 1.1-.2 1.3l4.8 1.5 1.8 5.6c.2.6.4.7.9.4l2.6-2.1 4.8 3.5c.9.5 1.5.2 1.7-.8L22.9 4c.3-1.3-.5-1.9-1.4-1Z"/></svg>',
      youtube: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/></svg>'
    };
    const fs = $("#floatSocial");
    if (fs) fs.innerHTML = Object.keys(svg).map((k) => '<a href="' + esc(s[k] || "#") + '" target="_blank" rel="noopener noreferrer" aria-label="' + k + '">' + svg[k] + "</a>").join("");
    const tg = $("#socialTags");
    if (tg) tg.innerHTML = ["instagram", "telegram", "youtube"].map((k) => '<a href="' + esc(s[k] || "#") + '" target="_blank" rel="noopener noreferrer">' + k.charAt(0).toUpperCase() + k.slice(1) + "</a>").join("");
  }

  document.addEventListener("DOMContentLoaded", async () => {
    $("#yr") && ($("#yr").textContent = new Date().getFullYear());
    $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    const burger = $("#burger"), nav = $("#nav");
    burger && burger.addEventListener("click", () => nav.classList.toggle("open"));
    $$("#nav a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
    addEventListener("scroll", () => $(".site-header").classList.toggle("scrolled", scrollY > 10), { passive: true });
    $("#authBtn").addEventListener("click", async () => {
      if (!session) return loginModal();
      if (isStaff()) return adminPanel();
      await sb.auth.signOut();
    });
    applyI18n(); initSocial(); snow(); icons();
    if (window.AOS) AOS.init({ duration: 700, once: true, offset: 60 });
    await refreshAuth();
    if (sb) sb.auth.onAuthStateChange(async (_e, s) => { session = s; await loadRole(); updateAuthBtn(); });
    document.dispatchEvent(new CustomEvent("appready"));
  });

  window.PP = { $, $$, esc, t, L: loc, lang: () => lang, fmtDate, openModal, closeModal, makeMap, icons, sb, fetchMedia, mediaUrl, toast, isStaff };
})();
