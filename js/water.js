/* Сторінка водойми: карта, ділянки, дні виїздів, вікно "день" */
(function () {
  "use strict";
  const { $, $$, esc, t, L, openModal, icons, makeMap } = PP;
  const id = new URLSearchParams(location.search).get("id");
  const w = SITE.waters.find((x) => x.id === id);
  let sec = "all", mainMap = null;

  function days() { return SITE.days.filter((d) => d.water === id && (sec === "all" || d.section === sec)); }

  function head() {
    document.title = L(w.name) + " — Pro_Perch";
    $("#wType").textContent = L(SITE.types[w.type]).toUpperCase();
    $("#wName").textContent = L(w.name).toUpperCase();
    $("#wShort").textContent = L(w.short) || L(w.desc) || "";
    const chips = w.sections ? '<button class="chip' + (sec === "all" ? " on" : "") + '" data-s="all">' + esc(t("all_sections")) + "</button>" +
      w.sections.map((s) => '<button class="chip' + (sec === s.id ? " on" : "") + '" data-s="' + esc(s.id) + '">' + esc(L(s.name)) + "</button>").join("") : "";
    $("#wSections").innerHTML = chips;
    $$("#wSections .chip").forEach((b) => b.addEventListener("click", () => { sec = b.dataset.s; head(); renderDays(); drawMap(); icons(); }));
  }

  function allSpots() {
    const out = [];
    days().forEach((d) => (d.spots || []).forEach((s) => out.push(s)));
    return out;
  }
  function drawMap() {
    if (mainMap) { mainMap.remove(); mainMap = null; }
    mainMap = makeMap($("#wMap"), w.center, w.zoom || 12, allSpots());
  }

  function skyLine(d) {
    const wt = d.weather || {};
    const bits = [];
    if (typeof wt.temp === "number") bits.push(wt.temp + "°C");
    if (wt.pressure) bits.push(wt.pressure + " " + t("mmhg"));
    return bits.join(" · ");
  }

  function renderDays() {
    const list = days().sort((a, b) => (a.date < b.date ? 1 : -1));
    const g = $("#dgrid");
    if (!list.length) { g.innerHTML = '<p class="muted pad">' + esc(t("no_days")) + "</p>"; return; }
    g.innerHTML = list.map((d) =>
      '<article class="wcard" data-id="' + esc(d.id) + '">' +
        '<div class="wmeta"><span>' + esc(PP.fmtDate(d.date).toUpperCase()) + "</span><span>" + (d.demo ? esc(t("demo")) : esc(skyLine(d))) + "</span></div>" +
        '<div class="wart" aria-hidden="true"><svg viewBox="0 0 200 90" fill="none" stroke="currentColor" stroke-width="2"><circle cx="100" cy="45" r="28"/><path d="M100 17v56M72 45h56" opacity=".5"/></svg></div>' +
        "<h3>" + esc(L(d.title)) + "</h3><p>" + esc(L(d.text).slice(0, 140)) + "</p>" +
        '<div class="wact"><button class="tlink" data-open>' + esc(t("more")) + "</button></div></article>").join("");
    $$("#dgrid [data-open]").forEach((b) => b.addEventListener("click", () => openDay(b.closest(".wcard").dataset.id)));
    if (window.gsap) gsap.from("#dgrid .wcard", { opacity: 0, y: 24, duration: .5, stagger: .06, clearProps: "all" });
  }

  async function openDay(did) {
    const d = SITE.days.find((x) => x.id === did); if (!d) return;
    const wt = d.weather || {};
    const stat = (ic, label, val) => val ? '<div class="stat"><i data-lucide="' + ic + '"></i><small>' + esc(label) + "</small><b>" + esc(val) + "</b></div>" : "";
    const stats =
      stat("thermometer", t("temp"), typeof wt.temp === "number" ? wt.temp + " °C" : "") +
      stat("gauge", t("pressure"), wt.pressure ? wt.pressure + " " + t("mmhg") : "") +
      stat("wind", t("wind"), L(wt.wind)) + stat("cloud", t("sky"), L(wt.sky));
    const fish = (d.fish || []).map((f) =>
      "<figure>" + (f.img ? '<img loading="lazy" src="' + esc(f.img) + '" alt="">' : '<div class="ph-inner sm"><i data-lucide="fish"></i></div>') +
      "<figcaption><b>" + esc(L(f.place)) + "</b><span>" + esc(L(f.lure)) + "</span></figcaption></figure>").join("");
    const ov = openModal(
      '<div class="dlg-head"><p class="eyebrow">' + esc(PP.fmtDate(d.date).toUpperCase()) + (d.demo ? " · " + esc(t("demo")) : "") + '</p><h2 class="display">' + esc(L(d.title)) + "</h2></div>" +
      '<div class="dlg-light"><p>' + esc(L(d.text)) + "</p>" +
        "<h4>" + esc(t("weather")) + '</h4><div class="stats">' + stats + "</div>" +
        "<h4>" + esc(t("spots")) + '</h4><div class="map-box sm" id="dMap"></div>' +
        (fish ? "<h4>" + esc(t("catch")) + '</h4><div class="fish" id="dFish">' + fish + "</div>" : '<div class="fish" id="dFish"></div>') +
      "</div>", { cls: "dlg-wide" });
    ov._map = makeMap($("#dMap", ov), w.center, w.zoom || 12, d.spots || []);
    icons();
    // фото, додані з панелі керування
    const extra = await PP.fetchMedia("day", d.id);
    if (extra.length && document.body.contains(ov)) {
      $("#dFish", ov).insertAdjacentHTML("beforeend", extra.map((m) => '<figure><img loading="lazy" src="' + esc(m.url) + '" alt=""><figcaption><b>' + esc(m.caption || "") + "</b></figcaption></figure>").join(""));
      if (!$("#dFish", ov).previousElementSibling || $("#dFish", ov).previousElementSibling.tagName !== "H4") $("#dFish", ov).insertAdjacentHTML("beforebegin", "<h4>" + esc(t("catch")) + "</h4>");
    }
  }

  async function waterGallery() {
    const items = await PP.fetchMedia("water", id, 24);
    $("#wGallerySec").hidden = !items.length;
    $("#wGal").innerHTML = items.map((m) => '<figure><img loading="lazy" src="' + esc(m.url) + '" alt="' + esc(m.caption || "") + '">' + (m.caption ? "<figcaption>" + esc(m.caption) + "</figcaption>" : "") + "</figure>").join("");
  }

  function render() { head(); renderDays(); drawMap(); waterGallery(); icons(); }

  document.addEventListener("appready", () => {
    if (!w) { $("#waterPage").innerHTML = '<section class="dark-sec water-hero"><a class="back" href="index.html#waters">← ' + esc(t("back")) + '</a><h1 class="display">404</h1></section>'; return; }
    render();
  });
  document.addEventListener("langchange", () => { if (w) render(); });
  document.addEventListener("mediachange", () => { if (w) waterGallery(); });
})();
