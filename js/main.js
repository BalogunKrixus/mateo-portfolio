/* Renders the site from js/content.js. You normally don't need to edit this file.
   Dibuja el sitio a partir de js/content.js. Normalmente no hace falta editar este archivo. */
{
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const COLOURS = { vermilion: "var(--verm)", cobalt: "var(--cobalt)", marigold: "var(--mari)", ink: "var(--night)", rose: "var(--wine)", leaf: "var(--leaf)" };
  const DARK_TEXT = ["marigold"];
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÑÓÚÜabcdefghijklmnopqrstuvwxyzáéíñóúü0123456789!¡?¿&@#$€£¥¢%*+−×÷=<>()[]{}/\\|«»‹›“”‘’\"'.,:;…–—•°±^~_`";

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  let lang = store.get("mateo-lang") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  if (!S.t[lang]) lang = "es";
  let filter = "all";
  let typed = false;

  const t = (k) => S.t[lang][k] ?? S.t.es[k] ?? "";
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.es : v ?? "");

  // Letters that dance: each one gets its own small tilt and bounce
  function dance(el, text) {
    let n = 0;
    el.innerHTML = text.split(" ").map((word) => '<span class="w">' + [...word].map((ch) => {
      const i = n++;
      const r = (((i * 37 + 11) % 9) - 4) * 1.5;
      const y = (((i * 53 + 7) % 5) - 2) * 0.025;
      return `<span class="ch" style="--r:${r}deg;--y:${y}em;--i:${i}">${esc(ch)}</span>`;
    }).join("") + "</span>").join(" ");
    el.setAttribute("aria-label", text);
  }

  function texts() {
    document.documentElement.lang = lang;
    $$("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
    $$("[data-dance]").forEach((el) => dance(el, t(el.dataset.dance)));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("#d-close").setAttribute("aria-label", t("close"));
    $("#d-prev").setAttribute("aria-label", t("prev"));
    $("#d-next").setAttribute("aria-label", t("next"));
    $("#draft").hidden = !S.draft;

    const items = t("ticker").map((w) => `<li>${esc(w)}<span class="diamond"></span></li>`).join("");
    $("#track").innerHTML = `<ul>${items}</ul><ul>${items}</ul>`;

    $("#bio").innerHTML = t("bio").map((p) => `<p>${esc(p)}</p>`).join("");
    $("#langs").innerHTML = t("langs").map((l) => `<dt>${esc(l.name)}</dt><dd>${esc(l.level)}</dd>`).join("");
    $("#jobs").innerHTML = t("jobs").map((j) => `<li><span class="when">${esc(j.when)}</span><div><div class="role">${esc(j.role)}</div><div class="org">${esc(j.org)}</div><p class="what">${esc(j.what)}</p></div></li>`).join("");
    $("#school").innerHTML = t("school").map((sc) => `<li><span class="when">${esc(sc.when)}</span><div><div class="role">${esc(sc.degree)}</div><div class="org">${esc(sc.org)}</div></div></li>`).join("");
    $("#sw").innerHTML = S.software.map((x) => `<span>${esc(x)}</span>`).join("");
    $("#skills").innerHTML = t("skillList").map((s) => `<span class="chip">${esc(s)}</span>`).join("");
    $("#roadmap").innerHTML = t("roadmap").map((r) => `<li><span class="diamond"></span><span>${esc(r)}</span></li>`).join("");
    $("#presets").innerHTML = t("presets").map((p, i) => `<button type="button" data-p="${i}">${esc(p)}</button>`).join("");
    if (!typed) { $("#t-input").value = t("typeSample"); preview(); }

    filters();
    cards();
  }

  function filters() {
    const used = new Set(S.projects.flatMap((p) => p.cats));
    const keys = ["all", ...Object.keys(S.cats).filter((k) => used.has(k))];
    $("#filters").innerHTML = keys.map((k) => `<button type="button" data-f="${esc(k)}" aria-pressed="${k === filter}">${esc(k === "all" ? t("all") : L(S.cats[k]))}</button>`).join("");
  }

  function cards() {
    const list = S.projects.filter((p) => filter === "all" || p.cats.includes(filter));
    $("#grid").innerHTML = list.map((p, i) => {
      const c = p.colour || "vermilion";
      const big = filter === "all" && i === 0 ? " big" : "";
      const chips = [String(p.year), ...p.cats.slice(0, 2).map((k) => L(S.cats[k]))].map((x) => `<span class="chip">${esc(x)}</span>`).join("");
      return `<button type="button" class="card${big}" data-id="${esc(p.id)}" style="--c:${COLOURS[c] || COLOURS.vermilion}">
        <span class="art"><span class="ph${DARK_TEXT.includes(c) ? " dk" : ""}">${esc(p.title)}</span>${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async">` : ""}</span>
        <span class="t">${esc(p.title)}</span>
        <span class="s">${esc(L(p.client))}</span>
        <span class="m">${chips}</span>
      </button>`;
    }).join("");
    $$("#grid img").forEach((img) => img.addEventListener("error", () => img.remove(), { once: true }));
  }

  // Project dialog
  const dlg = $("#dlg");
  let opener = null;
  function open(id) {
    const p = S.projects.find((x) => x.id === id);
    if (!p) return;
    const c = p.colour || "vermilion";
    $("#d-gal").style.setProperty("--c", COLOURS[c] || COLOURS.vermilion);
    const imgs = p.images && p.images.length ? p.images : p.cover ? [p.cover] : [];
    $("#d-slides").innerHTML = (imgs.length ? imgs : [null]).map((src, i) =>
      `<figure>${src ? `<img src="${esc(src)}" alt="${esc(p.title)} ${i + 1}" loading="${i ? "lazy" : "eager"}">` : `<span class="ph">${esc(p.title)}</span>`}</figure>`).join("");
    $$("#d-slides img").forEach((img) => img.addEventListener("error", () => {
      const f = img.parentElement; f.innerHTML = `<span class="ph">${esc(p.title)}</span>`;
    }, { once: true }));
    $("#d-cats").innerHTML = p.cats.map((k) => `<span class="chip">${esc(L(S.cats[k]))}</span>`).join(" ");
    $("#d-title").textContent = p.title;
    $("#d-client").textContent = L(p.client);
    $("#d-sum").textContent = L(p.summary);
    const facts = [[t("year"), p.year]];
    if (p.tools && p.tools.length) facts.push([t("tools"), p.tools.join(", ")]);
    if (p.with) facts.push([t("with"), p.with]);
    $("#d-facts").innerHTML = facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    const a = $("#d-link");
    a.href = p.behance || "#";
    a.textContent = t("onBehance") + " ↗";
    a.hidden = !p.behance;
    $("#d-slides").scrollLeft = 0;
    count();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function count() {
    const s = $("#d-slides");
    const n = s.children.length;
    const i = Math.round(s.scrollLeft / Math.max(1, s.clientWidth));
    $("#d-count").textContent = `${i + 1} / ${n}`;
    $("#d-prev").disabled = i <= 0;
    $("#d-next").disabled = i >= n - 1;
    $(".arrows").hidden = n < 2;
  }
  function step(d) {
    const s = $("#d-slides");
    s.scrollTo({ left: s.scrollLeft + d * s.clientWidth, behavior: "smooth" });
  }

  // Type tester
  function preview() {
    const v = $("#t-input").value;
    $("#t-preview").textContent = v || t("typeSample");
    $("#t-preview").style.fontSize = $("#t-size").value + "px";
    $("#t-out").textContent = $("#t-size").value + "px";
  }
  function glyphs() {
    $("#cells").innerHTML = [...GLYPHS].map((g) => `<button type="button" aria-pressed="${g === "Ñ"}" aria-label="${esc(g)}">${esc(g)}</button>`).join("");
  }
  function pick(g) {
    $("#big-ch").textContent = g;
    $("#big-code").textContent = "U+" + g.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
    $$("#cells button").forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === g)));
  }

  // Photo: cropped from the 2024 portfolio until a real photo is added
  function photo() {
    const p = S.person;
    if (!p.photo) return;
    const img = new Image();
    img.alt = p.name;
    if (!p.photoCrop) { img.className = "full"; $("#photo").classList.add("portrait"); $(".pic").classList.add("tall"); }
    img.addEventListener("load", () => { $("#photo .fb").hidden = true; });
    img.addEventListener("error", () => img.remove());
    img.src = p.photo;
    $("#photo").append(img);
  }

  function contact() {
    const p = S.person;
    const m = $("#mail");
    m.href = "mailto:" + p.email;
    m.textContent = p.email;
    $("#social").innerHTML = p.links.map((l) => `<a href="${esc(l.url)}" rel="noopener"><b>${esc(l.label)}</b><small>${esc(l.handle)}</small></a>`).join("");
    $("#yr").textContent = new Date().getFullYear();
    if (p.photoCaption) $("#cap").textContent = p.photoCaption;
  }

  // Events
  document.addEventListener("click", (e) => {
    const lb = e.target.closest(".lang button");
    if (lb && lb.dataset.lang !== lang) {
      lang = lb.dataset.lang;
      store.set("mateo-lang", lang);
      texts();
      replay();
      return;
    }
    const fb = e.target.closest("#filters button");
    if (fb) { filter = fb.dataset.f; filters(); cards(); return; }
    const card = e.target.closest(".card");
    if (card) { opener = card; open(card.dataset.id); return; }
    const pr = e.target.closest("#presets button");
    if (pr) { $("#t-input").value = t("presets")[+pr.dataset.p]; typed = true; preview(); return; }
    const cell = e.target.closest("#cells button");
    if (cell) { pick(cell.textContent); return; }
  });
  $("#t-input").addEventListener("input", () => { typed = true; preview(); });
  $("#t-size").addEventListener("input", preview);
  $("#d-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { if (opener) opener.focus(); });
  $("#d-prev").addEventListener("click", () => step(-1));
  $("#d-next").addEventListener("click", () => step(1));
  $("#d-slides").addEventListener("scroll", () => requestAnimationFrame(count), { passive: true });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  $("#copy").addEventListener("click", async () => {
    const b = $("#copy");
    try { await navigator.clipboard.writeText(S.person.email); b.textContent = t("copied"); }
    catch (err) { const r = document.createRange(); r.selectNodeContents($("#mail")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    setTimeout(() => { b.textContent = t("copy"); }, 1800);
  });

  // Contact form: sent by FormSubmit (formsubmit.co) to person.formEmail
  $("#form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const st = $("#f-status");
    const fields = [$("#f-name"), $("#f-email"), $("#f-msg")];
    let bad = null;
    fields.forEach((el) => { const ok = el.value.trim() && el.checkValidity(); el.setAttribute("aria-invalid", String(!ok)); if (!ok && !bad) bad = el; });
    if (bad) { bad.focus(); return; }
    if (f._honey.value) return;
    const btn = $("#f-send");
    btn.disabled = true; btn.textContent = t("fSending");
    st.className = "fstatus"; st.textContent = "";
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(S.person.formEmail || S.person.email), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: $("#f-name").value.trim(),
          email: $("#f-email").value.trim(),
          message: $("#f-msg").value.trim(),
          _subject: "Portfolio: new message from " + $("#f-name").value.trim(),
          _replyto: $("#f-email").value.trim(),
          _template: "table"
        })
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || String(data.success) === "false") throw new Error(data.message || "send failed");
      f.reset();
      st.className = "fstatus ok"; st.textContent = t("fOk");
    } catch (err) {
      st.className = "fstatus err"; st.textContent = t("fErr") + " " + S.person.email;
    } finally {
      btn.disabled = false; btn.textContent = t("fSend");
    }
  });

  function replay() {
    document.body.classList.remove("ready");
    void document.body.offsetWidth;
    document.body.classList.add("ready");
  }

  if (innerWidth < 600) $("#t-size").value = 52;
  glyphs();
  texts();
  photo();
  contact();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(replay);
}
