/* Rendering and interactions. Content lives in ui-text.js, data-projects.js and data-profile.js. */
(function () {
  "use strict";
  const UI = window.UI, PROJECTS = window.PROJECTS, CATS = window.CATS, SKILLS = window.SKILLS,
        PROOFS = window.PROOFS, JOURNEY = window.JOURNEY, DIAGRAMS = window.DIAGRAMS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = "fr", filter = "all", openId = "pfa", langFixed = false;
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "fr" || q === "en") { lang = q; langFixed = true; }
  } catch (e) { /* ignore */ }
  if (!langFixed) {
    let saved = null;
    try { saved = localStorage.getItem("il_lang"); } catch (e) { /* storage can be blocked */ }
    if (saved === "fr" || saved === "en") lang = saved;
    else if (/^en/i.test(navigator.language || "") && !/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent || "")) lang = "en"; // crawlers keep the default language
  }
  const projectFromHash = () => {
    let id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* malformed hash */ }
    return PROJECTS.some((p) => p.id === id) ? id : null;
  };
  const startId = projectFromHash();
  if (startId) openId = startId;

  const tr = (v) => (v && typeof v === "object" && !Array.isArray(v) && "fr" in v ? v[lang] : v);
  const t = (k) => UI[lang][k];
  const ICON = {
    ext: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`
  };

  function applyText() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { const v = UI[lang][el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-label]").forEach((el) => { const v = UI[lang][el.dataset.i18nLabel]; if (v != null) el.setAttribute("aria-label", v); });
    $$("[data-i18n-alt]").forEach((el) => { const v = UI[lang][el.dataset.i18nAlt]; if (v != null) el.setAttribute("alt", v); });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    syncTheme();
    $("#projectsSub").textContent = t("projects.sub").replace("{n}", PROJECTS.length);
    $("#nowList").innerHTML = UI[lang].now.map(([a, b]) => `<li><strong>${esc(a)}</strong>${esc(b)}</li>`).join("");
  }

  function renderFilters() {
    const counts = { all: PROJECTS.length };
    PROJECTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    $("#filters").innerHTML = ["all"].concat(Object.keys(CATS)).map((k) =>
      `<button class="filter" type="button" data-filter="${k}" aria-pressed="${filter === k}">${esc(k === "all" ? t("filter.all") : tr(CATS[k].label))}<small>${counts[k] || 0}</small></button>`
    ).join("");
  }

  const block = (h, inner) => `<div class="blk"><h4>${esc(h)}</h4>${inner}</div>`;
  const chips = (arr) => arr.map((x) => `<span class="chip">${esc(tr(x))}</span>`).join("");
  const points = (arr) => `<ul class="pts">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function dataTable(cfg, cls) {
    const head = cfg.head.map((h) => `<th scope="col">${esc(tr(h))}</th>`).join("");
    const rows = cfg.rows.map((r) => `<tr>${r.map((c, i) => i === 0
      ? `<th scope="row">${esc(tr(c))}</th>`
      : `<td class="c${i}" data-label="${esc(tr(cfg.head[i]))}">${esc(tr(c))}</td>`).join("")}</tr>`).join("");
    return `<table class="tbl ${cls}"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }
  const shot = (s) => `<figure class="shot"><a href="${esc(s.src)}" target="_blank" rel="noopener" aria-label="${esc(t("d.zoom"))}"><img src="${esc(s.src)}" width="${s.w}" height="${s.h}" alt="${esc(tr(s.alt))}" loading="lazy" decoding="async"></a><figcaption>${esc(tr(s.cap))}</figcaption></figure>`;

  function detail(p) {
    const left = [], right = [], wide = [];
    if (p.ctx) left.push(block(t("d.ctx"), `<p>${esc(tr(p.ctx))}</p>`));
    if (p.did) left.push(block(t("d.did"), points(tr(p.did))));
    if (p.res) left.push(block(t("d.res"), points(tr(p.res))));
    if (p.role) left.push(block(t("d.role"), `<p>${esc(tr(p.role))}</p>`));
    if (p.diagram) right.push(`<figure class="fig">${DIAGRAMS[p.diagram](lang, "dg-" + p.id)}<figcaption>${esc(tr(p.caption))}</figcaption></figure>`);
    if (p.attack) right.push(block(t("d.attack"), `<div class="chips">${p.attack.map((a) =>
      `<a class="attack" href="https://attack.mitre.org/techniques/${a.id}/" target="_blank" rel="noopener">${a.id} ${esc(tr(a.name))}</a>`).join("")}</div>`));
    if (p.roles) right.push(block(t("d.roles"), `<div class="chips">${chips(p.roles)}</div>`));
    right.push(block(t("d.stack"), `<div class="chips">${chips(p.stack)}</div>`));
    if (p.links) right.push(block(t("d.links"), `<div class="links">${p.links.map((l) =>
      `<a class="proof__link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(tr(l.label))}${ICON.ext}</a>`).join("")}</div>`));
    if (p.results) wide.push(block(tr(p.results.title), dataTable(p.results, "tbl--metrics") + `<p class="note">${esc(tr(p.results.note))}</p>`));
    if (p.paths) wide.push(block(tr(p.paths.title), dataTable(p.paths, "tbl--paths")));
    if (p.notes) wide.push(block(tr(p.notes.title), points(tr(p.notes.items))));
    if (p.shots) wide.push(block(t("d.shots"), `<div class="shots">${p.shots.map(shot).join("")}</div>`));
    return `<div class="detail" style="--c:var(--${CATS[p.cat].hue})"><div class="detail__cols"><div>${left.join("")}</div><div>${right.join("")}</div></div>${
      wide.length ? `<div class="detail__wide">${wide.join("")}</div>` : ""}</div>`;
  }

  function renderProjects() {
    $("#projectList").innerHTML = PROJECTS.map((p) => {
      const open = p.id === openId, c = CATS[p.cat];
      const hide = filter !== "all" && p.cat !== filter;
      return `<article class="proj" data-id="${p.id}" data-cat="${p.cat}" data-open="${open}"${hide ? " hidden" : ""}>
        <h3 class="proj__head"><button class="proj__btn" type="button" id="pb-${p.id}" data-id="${p.id}" aria-expanded="${open}" aria-controls="pp-${p.id}">
          <span class="proj__cat" style="--c:var(--${c.hue})"><i></i>${esc(tr(c.label))}</span>
          <span class="proj__main"><span class="proj__title">${esc(tr(p.title))}</span><span class="proj__sum">${esc(tr(p.summary))}</span></span>
          <span class="proj__meta">${p.wip ? `<span class="pill">${esc(t("status.wip"))}</span>` : ""}${p.period ? `<span>${esc(tr(p.period))}</span>` : ""}</span>
          <span class="proj__chev">${ICON.chev}</span>
        </button></h3>
        <div class="proj__panel" id="pp-${p.id}" role="region" aria-labelledby="pb-${p.id}"><div class="proj__in">${detail(p)}</div></div>
      </article>`;
    }).join("");
  }

  function renderSkills() {
    $("#skillList").innerHTML = SKILLS.map((s) =>
      `<div class="skill" style="--c:var(--${s.hue})"><h3 class="skill__name"><i></i>${esc(tr(s.name))}</h3><div class="skill__items">${chips(s.items)}</div></div>`).join("");
  }

  function renderProofs() {
    $("#proofList").innerHTML = PROOFS.map((p) =>
      `<li class="proof"><span class="proof__date">${esc(tr(p.date))}</span><div><h3 class="proof__title">${esc(tr(p.title))}</h3><p class="proof__meta">${esc(tr(p.meta))}</p></div>${
        p.href ? `<a class="proof__link" href="${esc(p.href)}" target="_blank" rel="noopener">${esc(t("verify"))}${ICON.ext}</a>` : ""}</li>`).join("");
  }

  function renderJourney() {
    $("#timeline").innerHTML = JOURNEY.map((j) =>
      `<li class="step"><div class="step__when">${esc(tr(j.when))}</div><div class="step__body"><h3 class="step__title">${esc(tr(j.title))}</h3><p class="step__org">${esc(tr(j.org))}</p>${j.href ? `<a class="step__link" href="${esc(j.href)}" target="_blank" rel="noopener">${esc(j.hrefLabel || j.href)}${ICON.ext}</a>` : ""}${points(tr(j.items)).replace('class="pts"', 'class="step__list"')}</div></li>`).join("");
  }

  function renderAll() { applyText(); renderFilters(); renderProjects(); renderSkills(); renderProofs(); renderJourney(); }

  /* interactions */
  function setOpen(id, scroll) {
    openId = id;
    const target = id ? $(`.proj[data-id="${id}"]`) : null;
    if (target && target.hidden) {
      filter = "all";
      $$(".filter").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.filter === "all")));
      $$(".proj").forEach((el) => { el.hidden = false; });
    }
    $$(".proj").forEach((el) => {
      const o = el.dataset.id === openId;
      el.dataset.open = String(o);
      $(".proj__btn", el).setAttribute("aria-expanded", String(o));
    });
    try { history.replaceState(null, "", id ? "#" + id : location.pathname + location.search); } catch (err) { /* sandboxed frames can refuse this */ }
    if (scroll && target) target.scrollIntoView({ block: "start" });
  }
  $("#projectList").addEventListener("click", (e) => {
    const btn = e.target.closest(".proj__btn"); if (!btn) return;
    setOpen(openId === btn.dataset.id ? null : btn.dataset.id, false);
  });
  window.addEventListener("hashchange", () => { const id = projectFromHash(); if (id && id !== openId) setOpen(id, true); });
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    filter = b.dataset.filter;
    $$(".filter").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.filter === filter)));
    $$(".proj").forEach((el) => { el.hidden = !(filter === "all" || el.dataset.cat === filter); });
  });
  $(".lang").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem("il_lang", lang); } catch (err) { /* ignore */ }
    renderAll();
  });

  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("is-on"), 2200);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* try the fallback */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy"); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const ok = await copyText(b.dataset.copy);
    toast(t(ok ? "copied" : "copyFail"));
    if (ok) {
      b.classList.add("is-done"); b.textContent = "✓";
      setTimeout(() => { b.classList.remove("is-done"); b.textContent = t("copy"); }, 1600);
    }
  });

  /* nav: mobile menu and current section */
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  const closeMenu = () => { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); };
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open"); menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  if ("IntersectionObserver" in window) {
    const links = $$(".nav a");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + en.target.id)));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["projects", "skills", "proofs", "journey", "contact"].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* if the portrait cannot load, the monogram behind it stays */
  $$(".arch__img").forEach((img) => {
    const drop = () => img.remove();
    if (img.complete && img.naturalWidth === 0) drop(); else img.addEventListener("error", drop, { once: true });
  });

  /* hero lattice follows the pointer like a scan */
  const hero = $(".hero");
  let raf = 0;
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { hero.style.setProperty("--mx", x + "px"); hero.style.setProperty("--my", y + "px"); });
  });
  hero.addEventListener("pointerleave", () => { hero.style.removeProperty("--mx"); hero.style.removeProperty("--my"); });

  /* theme: follows the system until the visitor picks one */
  const themeBtn = $("#themeBtn");
  const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const effectiveTheme = () => {
    const d = document.documentElement.getAttribute("data-theme");
    return d === "dark" || d === "light" ? d : (darkQuery && darkQuery.matches ? "dark" : "light");
  };
  function syncTheme() {
    const m = effectiveTheme();
    themeBtn.dataset.mode = m;
    const tc = document.getElementById("themeColor");
    if (tc) tc.setAttribute("content", m === "dark" ? "#080c18" : "#f3f5f9");
    themeBtn.setAttribute("aria-label", t(m === "dark" ? "theme.toLight" : "theme.toDark"));
  }
  themeBtn.addEventListener("click", () => {
    const next = effectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("il_theme", next); } catch (err) { /* ignore */ }
    syncTheme();
  });
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", syncTheme);

  renderAll();
  if (startId) setTimeout(() => { const el = $(`.proj[data-id="${startId}"]`); if (el) el.scrollIntoView({ block: "start" }); }, 80);
})();
