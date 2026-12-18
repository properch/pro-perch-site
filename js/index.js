/* Головна: водойми, фільтри, модалка "Докладніше", новини, галерея */
(function () {
  "use strict";
  const { $, $$, esc, t, L, openModal, icons } = PP;
  let filter = "all";

  function typeLabel(w) { return L(SITE.types[w.type]); }

  function renderFilters() {
    const types = Object.keys(SITE.types);
    $("#filters").innerHTML =
      '<button class="chip' + (filter === "all" ? " on" : "") + '" data-f="all">' + esc(t("all")) + "</button>" +
      types.map((k) => '<button class="chip' + (filter === k ? " on" : "") + '" data-f="' + k + '">' + esc(L(SITE.types[k]).toUpperCase()) + "</button>").join("");
    $$("#filters .chip").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; renderFilters(); renderWaters(); }));
  }

  function renderWaters() {
    const list = SITE.waters.filter((w) => filter === "all" || w.type === filter);
    $("#waterSub").textContent = SITE.waters.length + " " + t("w_sub");
    $("#wgrid").innerHTML = list.map((w) =>
      '<article class="wcard" data-id="' + esc(w.id) + '">' +
        '<div class="wmeta"><span>' + esc(typeLabel(w).toUpperCase()) + "</span><span>" + (w.sections ? w.sections.length + " " + esc(t("sections").toLowerCase()) : "") + "</span></div>" +
        '<div class="wart" aria-hidden="true"><svg viewBox="0 0 200 90" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 60c30-30 50 20 80-5s40-35 70-10 30 10 40 0"/><path d="M5 75c30-25 50 15 80-5s40-25 70-5 30 8 40 0" opacity=".5"/></svg></div>' +
        "<h3>" + esc(L(w.name)) + "</h3>" +
        "<p>" + esc(L(w.short) || "") + "</p>" +
        '<div class="wact"><button class="tlink" data-more>' + esc(t("more")) + '</button><a class="btn btn-amber btn-sm" href="water.html?id=' + encodeURIComponent(w.id) + '">' + esc(t("go")) + "</a></div>" +
      "</article>").join("");
    $$("#wgrid [data-more]").forEach((b) => b.addEventListener("click", () => openWater(b.closest(".wcard").dataset.id)));
    if (window.gsap) gsap.from("#wgrid .wcard", { opacity: 0, y: 24, duration: .5, stagger: .05, ease: "power2.out", clearProps: "all" });
  }

  function openWater(id) {
    const w = SITE.waters.find((x) => x.id === id); if (!w) return;
    const rows =
      '<div class="row"><b>' + esc(t("type")) + "</b><span>" + esc(typeLabel(w)) + "</span></div>" +
      (L(w.lures) ? '<div class="row"><b>' + esc(t("lures")) + "</b><span>" + esc(L(w.lures)) + "</span></div>" : "");
    const secs = w.sections ? '<h4>' + esc(t("sections")) + '</h4><div class="tags">' + w.sections.map((s) => "<span>" + esc(L(s.name)) + "</span>").join("") + "</div>" : "";
    openModal(
      '<div class="dlg-head"><p class="eyebrow">' + esc(typeLabel(w).toUpperCase()) + '</p><h2 class="display">' + esc(L(w.name)) + '</h2></div>' +
      '<div class="dlg-light">' +
        (L(w.desc) ? "<p>" + esc(L(w.desc)) + "</p>" : "") +
        (L(w.perch) ? "<h4>" + esc(t("perch")) + "</h4><p>" + esc(L(w.perch)) + "</p>" : "") +
        '<div class="chars">' + rows + "</div>" + secs +
      "</div>" +
      '<div class="dlg-foot"><a class="btn btn-amber" href="water.html?id=' + encodeURIComponent(w.id) + '">' + esc(t("goTo").toUpperCase()) + "</a></div>"
    );
  }

  async function renderNews() {
    const box = $("#newsList");
    if (!PP.sb) { box.innerHTML = '<p class="muted dark">' + esc(t("no_news")) + "</p>"; return; }
    const { data } = await PP.sb.from("news").select("id,title_ua,title_en,body_ua,body_en,created_at").order("created_at", { ascending: false }).limit(6);
    if (!data || !data.length) { box.innerHTML = '<p class="muted dark">' + esc(t("no_news")) + "</p>"; return; }
    const lg = PP.lang();
    box.innerHTML = data.map((n) =>
      '<article class="news"><time>' + esc(PP.fmtDate(n.created_at)) + "</time><h3>" + esc((lg === "en" && n.title_en) || n.title_ua) + "</h3><p>" + esc((lg === "en" && n.body_en) || n.body_ua) + "</p></article>").join("");
  }

  async function renderGallery() {
    const box = $("#galGrid");
    const items = await PP.fetchMedia("gallery", null, 24);
    if (!items.length) { box.innerHTML = '<p class="muted">' + esc(t("no_photos")) + "</p>"; return; }
    box.innerHTML = items.map((m) => '<figure><img loading="lazy" src="' + esc(m.url) + '" alt="' + esc(m.caption || "") + '">' + (m.caption ? "<figcaption>" + esc(m.caption) + "</figcaption>" : "") + "</figure>").join("");
    $$("#galGrid img").forEach((img) => img.addEventListener("click", () => openModal('<img class="full" src="' + esc(img.src) + '" alt="' + esc(img.alt) + '">', { cls: "dlg-img" })));
  }

  function render() { renderFilters(); renderWaters(); renderNews(); renderGallery(); icons(); }

  document.addEventListener("appready", () => {
    render();
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(".hero .eyebrow, .hero .display, .hero .lead, .hero-btns", { opacity: 0, y: 30, duration: .8, stagger: .12, ease: "power3.out" });
    }
  });
  document.addEventListener("langchange", render);
  document.addEventListener("mediachange", () => { renderGallery(); });
})();
