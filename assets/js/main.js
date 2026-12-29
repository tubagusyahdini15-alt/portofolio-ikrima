/* IKRIMA — Burgundy Broadcast. Semua interaksi di file ini. */
(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  /* ---------- tema ---------- */
  const savedTheme = localStorage.getItem("ikrima-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("ikrima-theme", next);
  });

  /* ---------- jam live ---------- */
  const clock = $("#clock");
  const tickClock = () => {
    clock.textContent = new Date().toLocaleTimeString("id-ID", { hour12: false }) + " WIB";
  };
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- hero ---------- */
  const p = D.profile;
  $("#heroLocation").textContent = p.location;
  $("#heroHeadline").textContent = p.headline + " — " + p.status;
  $("#heroIg").href = p.instagramUrl;
  const heroEmail = $("#heroEmail");
  if (heroEmail && p.email) { heroEmail.href = "mailto:" + p.email; heroEmail.textContent = p.email; }
  $("#heroName").innerHTML =
    p.name.toUpperCase().split("").map((ch, i) => `<span class="letter" style="--i:${i}">${esc(ch)}</span>`).join("") +
    `<span class="letter name-dot" style="--i:${p.name.length}">.</span>`;

  /* rotator peran */
  const rotator = $("#roleRotator");
  let roleIdx = 0;
  const showRole = () => {
    rotator.innerHTML = `<span class="word">${esc(p.roles[roleIdx])}</span>`;
  };
  showRole();
  if (!reduced) {
    setInterval(() => {
      const word = rotator.firstElementChild;
      if (word) word.classList.add("out");
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % p.roles.length;
        showRole();
      }, 340);
    }, 2600);
  }

  /* statistik count-up */
  $("#stats").innerHTML = D.stats
    .map((s) => `<div><dt><span class="count" data-value="${s.value}" data-plain="${s.plain ? 1 : 0}">0</span><em>+</em></dt><dd>${esc(s.label)}</dd></div>`)
    .join("");
  $$(".stats em").forEach((em, i) => { if (D.stats[i].plain) em.remove(); });

  /* ticker */
  const tickerHTML = D.ticker.map((t) => `<span>${esc(t)} <b>●</b></span>`).join("");
  $("#tickerTrack").innerHTML = tickerHTML + tickerHTML;

  /* ---------- profil ---------- */
  const hotWords = new Set(["mendengar,", "fakta", "cerita,", "suara,", "jujur."]);
  $("#statement").innerHTML = p.statement
    .split(" ")
    .map((w) => `<span class="w${hotWords.has(w.toLowerCase()) ? " hot" : ""}">${esc(w)}</span>`)
    .join(" ");
  $("#bio").textContent = p.bio;
  const edu = p.educationDetail || {};
  $("#educationBadge").textContent = edu.degree || p.degree || "";
  $("#educationProgram").textContent = edu.program || p.education || "";
  $("#educationSchool").textContent = edu.school || "";
  $("#educationYear").textContent = edu.year || "";
  $("#status").textContent = p.status;
  $("#photoName").textContent = `${p.name}, ${p.degree}`;
  $("#photoHandle").textContent = "@" + p.instagram;
  if (p.photoUrl) {
    $("#photoFrame").innerHTML = `<img src="${esc(p.photoUrl)}" alt="${esc(p.photoAlt)}" />`;
  }

  /* ---------- pengalaman ---------- */
  const expList = $("#expList");
  expList.innerHTML = D.experiences
    .map(
      (e, i) => `
      <li class="exp-item reveal" data-group="${esc(e.group)}" style="--d:${(i % 4) * 0.07}s">
        <button class="exp-head" type="button" aria-expanded="false">
          <span class="exp-num">${String(i + 1).padStart(2, "0")}</span>
          <span><span class="exp-role">${esc(e.role)}</span><span class="exp-org" style="display:block">${esc(e.org)}</span></span>
          <span class="exp-period">${esc(e.period)}</span>
          <span class="exp-toggle" aria-hidden="true">+</span>
        </button>
        <div class="exp-body"><div class="exp-body-inner">
          <p class="exp-desc">${esc(e.description)}</p>
          <div class="exp-tags">${e.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div></div>
      </li>`
    )
    .join("");

  $$(".exp-head").forEach((head) => {
    head.addEventListener("click", () => {
      const item = head.parentElement;
      const willOpen = !item.classList.contains("open");
      $$(".exp-item.open").forEach((o) => {
        o.classList.remove("open");
        $(".exp-head", o).setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        head.setAttribute("aria-expanded", "true");
      }
    });
  });

  $$("[data-exp-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$("[data-exp-filter]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const f = chip.dataset.expFilter;
      $$(".exp-item").forEach((item, i) => {
        const show = f === "semua" || item.dataset.group === f;
        item.classList.toggle("is-hidden", !show);
        if (show && !reduced) {
          item.animate(
            [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
            { duration: 520, delay: i * 45, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "backwards" }
          );
        }
      });
    });
  });

  /* ---------- karya ---------- */
  const categories = ["Semua", ...new Set(D.works.map((w) => w.category))];
  $("#workFilters").innerHTML = categories
    .map((c, i) => `<button class="chip${i === 0 ? " is-active" : ""}" data-work-filter="${esc(c)}" type="button">${esc(c)}</button>`)
    .join("");

  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const gallery = $("#gallery");
  gallery.innerHTML = D.works
    .map(
      (w, i) => `
      <button class="work-card" type="button" data-index="${i}" data-category="${esc(w.category)}" aria-label="Buka detail karya ${esc(w.title)}">
        <span class="work-visual" style="display:grid">
          ${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy" style="object-position:${esc(w.imagePosition || "50% 50%")}" />` : `<span class="pattern pattern-${slug(w.category)}"></span><span class="work-slot-label">Dokumentasi menyusul</span>`}
          <span class="work-cat">${esc(w.category)}</span>
        </span>
        <span class="work-body" style="display:block">
          <h3>${esc(w.title)}</h3>
          <p class="work-meta">${esc(w.outlet)} · ${esc(w.role)} · ${esc(w.year)}</p>
          <p class="work-desc">${esc(w.description)}</p>
          <span class="work-open">Studi kasus <i>↗</i></span>
        </span>
      </button>`
    )
    .join("");

  const visibleWorks = () => $$(".work-card:not(.is-hidden)", gallery);
  const updateCount = () => {
    const cards = visibleWorks();
    if (!cards.length) { $("#galleryCount").textContent = "0 / 0"; return; }
    const center = gallery.scrollLeft + gallery.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    $("#galleryCount").textContent = `${best + 1} / ${cards.length}`;
  };
  gallery.addEventListener("scroll", () => requestAnimationFrame(updateCount), { passive: true });
  updateCount();

  $$("[data-work-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$("[data-work-filter]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const f = chip.dataset.workFilter;
      $$(".work-card", gallery).forEach((card, i) => {
        const show = f === "Semua" || card.dataset.category === f;
        card.classList.toggle("is-hidden", !show);
        if (show && !reduced) {
          card.animate(
            [{ opacity: 0, transform: "translateY(30px) scale(.96)" }, { opacity: 1, transform: "none" }],
            { duration: 600, delay: i * 70, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "backwards" }
          );
        }
      });
      gallery.scrollTo({ left: 0, behavior: reduced ? "auto" : "smooth" });
      setTimeout(updateCount, 350);
    });
  });

  const scrollGallery = (dir) => {
    const card = visibleWorks()[0];
    const step = card ? card.offsetWidth + 22 : 440;
    gallery.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };
  $("#galPrev").addEventListener("click", () => scrollGallery(-1));
  $("#galNext").addEventListener("click", () => scrollGallery(1));

  /* drag galeri */
  let dragging = false, dragStartX = 0, dragStartScroll = 0, dragMoved = false;
  gallery.addEventListener("pointerdown", (e) => {
    dragging = true; dragMoved = false;
    dragStartX = e.clientX; dragStartScroll = gallery.scrollLeft;
    gallery.classList.add("dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) dragMoved = true;
    gallery.scrollLeft = dragStartScroll - dx;
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
    gallery.classList.remove("dragging");
    setTimeout(() => { dragMoved = false; }, 50);
  });

  /* ---------- lightbox ---------- */
  const lightbox = $("#lightbox");
  let currentWork = 0;
  const openLightbox = (index) => {
    currentWork = index;
    const w = D.works[index];
    $("#lbMeta").textContent = `${w.category} · ${w.outlet} · ${w.role} · ${w.year}`;
    $("#lbTitle").textContent = w.title;
    $("#lbDesc").textContent = w.description;
    $("#lbContext").textContent = w.context;
    $("#lbProcess").textContent = w.process;
    $("#lbResult").textContent = w.result;
    const links = (Array.isArray(w.links) ? w.links : [])
      .filter((l) => l && l.url)
      .concat(w.link ? [{ label: "Lihat karya asli", url: w.link }] : []);
    $("#lbNote").textContent = w.image || links.length || (w.images && w.images.length) ? "" : "Dokumentasi visual menyusul — slot ini siap diisi foto/video asli lewat data.js.";
    let box = $("#lbLinks");
    if (!box) { // jaga-jaga bila index.html lama masih ter-cache
      box = document.createElement("span");
      box.className = "lb-links"; box.id = "lbLinks";
      const old = $("#lbLink");
      if (old) old.replaceWith(box); else $(".lb-actions").prepend(box);
    }
    box.innerHTML = "";
    const grouped = links.some((l) => l.group);
    box.classList.toggle("is-grouped", grouped);
    let lastGroup = null;
    links.forEach((l, i) => {
      if (grouped && l.group !== lastGroup) {
        lastGroup = l.group;
        const h = document.createElement("span");
        h.className = "lb-group";
        h.textContent = `${l.group} · ${links.filter((x) => x.group === l.group).length} video`;
        box.appendChild(h);
      }
      const a = document.createElement("a");
      a.className = "btn btn-primary" + (grouped ? " lb-video" : "");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = grouped
        ? `▶ ${l.label}`
        : `${l.label || (links.length > 1 ? `Tonton karya ${i + 1}` : "Lihat karya asli")} ↗`;
      box.appendChild(a);
    });
    // galeri dokumentasi
    const photos = Array.isArray(w.images) ? w.images.filter((im) => im && im.src) : [];
    const gal = $("#lbGallery"), grid = $("#lbGalleryGrid");
    if (gal && grid) {
      gal.hidden = !photos.length;
      grid.innerHTML = "";
      const groups = [...new Set(photos.map((im) => im.group).filter(Boolean))];
      const filters = $("#lbGalleryFilters");
      if (filters) {
        filters.innerHTML = "";
        filters.hidden = groups.length < 2;
        ["Semua", ...groups].forEach((g, gi) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "chip" + (gi === 0 ? " is-active" : "");
          chip.textContent = g;
          chip.addEventListener("click", () => {
            filters.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
            chip.classList.add("is-active");
            grid.querySelectorAll(".lb-day").forEach((sec) => {
              sec.hidden = g !== "Semua" && sec.dataset.group !== g;
            });
          });
          filters.appendChild(chip);
        });
      }
      const makeThumb = (im, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "lb-thumb";
        b.setAttribute("aria-label", `Perbesar foto ${i + 1}${im.caption ? ": " + im.caption : ""}`);
        const img = document.createElement("img");
        img.src = im.src; img.alt = im.caption || w.title; img.loading = "lazy";
        b.appendChild(img);
        b.addEventListener("click", () => openPhoto(photos, i));
        return b;
      };
      if (groups.length) {
        groups.forEach((g) => {
          const sec = document.createElement("section");
          sec.className = "lb-day"; sec.dataset.group = g;
          const h = document.createElement("h5");
          h.className = "lb-day-title";
          h.textContent = `${g} · ${photos.filter((im) => im.group === g).length} foto`;
          const row = document.createElement("div");
          row.className = "lb-gallery-grid";
          photos.forEach((im, i) => { if (im.group === g) row.appendChild(makeThumb(im, i)); });
          sec.append(h, row);
          grid.appendChild(sec);
        });
      } else {
        const row = document.createElement("div");
        row.className = "lb-gallery-grid";
        photos.forEach((im, i) => row.appendChild(makeThumb(im, i)));
        grid.appendChild(row);
      }
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lightbox-close").focus();
  };
  /* penampil foto galeri */
  const viewer = $("#photoViewer");
  let pvPhotos = [], pvIndex = 0;
  const showPhoto = () => {
    const im = pvPhotos[pvIndex]; if (!im) return;
    $("#pvImg").src = im.src;
    $("#pvImg").alt = im.caption || "";
    $("#pvCaption").textContent = [im.group, im.caption].filter(Boolean).join(" — ");
    $("#pvCount").textContent = `${pvIndex + 1} / ${pvPhotos.length}`;
  };
  const openPhoto = (photos, i) => { pvPhotos = photos; pvIndex = i; showPhoto(); viewer.hidden = false; $("#pvClose").focus(); };
  const closePhoto = () => { viewer.hidden = true; };
  const stepPhoto = (d) => { pvIndex = (pvIndex + d + pvPhotos.length) % pvPhotos.length; showPhoto(); };
  if (viewer) {
    $("#pvClose").addEventListener("click", closePhoto);
    $("#pvPrev").addEventListener("click", () => stepPhoto(-1));
    $("#pvNext").addEventListener("click", () => stepPhoto(1));
    viewer.addEventListener("click", (e) => { if (e.target === viewer) closePhoto(); });
  }
  const closeLightbox = () => {
    const card = $(".lightbox-card");
    card.classList.add("closing");
    setTimeout(() => {
      lightbox.hidden = true;
      card.classList.remove("closing");
      document.body.style.overflow = "";
    }, reduced ? 0 : 280);
  };
  $$(".work-card", gallery).forEach((card) => {
    card.addEventListener("click", () => { if (!dragMoved) openLightbox(Number(card.dataset.index)); });
  });
  $$("[data-close]", lightbox).forEach((el) => el.addEventListener("click", closeLightbox));
  $("#lbPrev").addEventListener("click", () => openLightbox((currentWork - 1 + D.works.length) % D.works.length));
  $("#lbNext").addEventListener("click", () => openLightbox((currentWork + 1) % D.works.length));
  document.addEventListener("keydown", (e) => {
    if (viewer && !viewer.hidden) {
      if (e.key === "Escape") closePhoto();
      if (e.key === "ArrowLeft") stepPhoto(-1);
      if (e.key === "ArrowRight") stepPhoto(1);
      return;
    }
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") $("#lbPrev").click();
    if (e.key === "ArrowRight") $("#lbNext").click();
  });

  /* ---------- skill & tools ---------- */
  $("#skillGrid").innerHTML = D.skills
    .map(
      (s, i) => `
      <article class="skill-card reveal" data-num="0${i + 1}" style="--d:${i * 0.09}s">
        <h3>${esc(s.title)}</h3>
        <ul>${s.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      </article>`
    )
    .join("");
  $("#tools").innerHTML = D.tools.map((t) => `<span class="pill">${esc(t)}</span>`).join("");
  $("#developing").innerHTML = D.developing.map((t) => `<span class="pill">${esc(t)}</span>`).join("");

  /* ---------- kontak & footer ---------- */
  $("#kontakStatus").textContent = p.status;
  const socialGrid = $("#socialGrid");
  const socialIcons = {
    Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.8 3.6 4 3.9v3c-1.6 0-3-.5-4-1.3v6.6c0 3.4-2.4 5.8-5.7 5.8A5.6 5.6 0 0 1 5.3 15c0-3.2 2.6-5.7 6-5.5v3.1c-1.6-.3-3 .8-3 2.4 0 1.4 1.1 2.5 2.6 2.5 1.6 0 2.7-1.2 2.7-3V3h3Z"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z"/></svg>',
    Email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    WhatsApp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>',
  };
  if (socialGrid && Array.isArray(p.contacts)) {
    socialGrid.innerHTML = p.contacts.map((c) => `
      <a class="social-card" href="${esc(c.url)}" ${c.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'} aria-label="${esc(c.label)} ${esc(c.handle)}">
        <span class="social-icon" aria-hidden="true">${socialIcons[c.label] || ""}</span>
        <span class="social-text">
          <span class="social-name">${esc(c.label)}</span>
          <span class="social-handle">${esc(c.handle)}</span>
        </span>
        <span class="social-arrow" aria-hidden="true">↗</span>
      </a>`).join("");
  }
  $("#kontakHandle").textContent = p.location;
  $("#footerName").textContent = `${p.name}, ${p.degree}`;

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* count-up */
  const countIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const target = Number(e.target.dataset.value);
      if (reduced) { e.target.textContent = target; return; }
      const start = performance.now(), dur = 1400;
      const step = (now) => {
        const t = Math.min((now - start) / dur, 1);
        e.target.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }),
    { threshold: 0.6 }
  );
  $$(".count").forEach((el) => countIO.observe(el));

  /* statement scrub: kata menyala mengikuti scroll */
  const words = $$("#statement .w");
  const scrub = () => {
    const r = $("#statement").getBoundingClientRect();
    const progress = Math.min(Math.max((window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35), 0), 1);
    const lit = Math.floor(progress * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i <= lit));
  };

  /* progress bar + nav aktif + parallax hero */
  const navLinks = $$("[data-nav]");
  const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);
  let ticking = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("#progressBar").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    scrub();
    let active = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.45) active = s.id; });
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === active));
    if (!reduced) {
      const y = window.scrollY;
      $(".hero-grid").style.transform = `translateY(${y * 0.22}px)`;
      $("#heroName").style.transform = `translateY(${y * 0.1}px)`;
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- kursor, spotlight, magnetik, tilt ---------- */
  if (finePointer && !reduced) {
    const cursor = $("#cursor"), spot = $("#spotlight");
    let mx = innerWidth / 2, my = innerHeight / 3, cx = mx, cy = my;
    window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; spot.style.left = mx + "px"; spot.style.top = my + "px"; });
    (function cursorLoop() {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      cursor.style.left = cx + "px"; cursor.style.top = cy + "px";
      requestAnimationFrame(cursorLoop);
    })();
    $$(".work-card").forEach((el) => {
      el.addEventListener("pointerenter", () => cursor.classList.add("is-view"));
      el.addEventListener("pointerleave", () => cursor.classList.remove("is-view"));
    });
    $$("a, button, .chip").forEach((el) => {
      el.addEventListener("pointerenter", () => cursor.classList.add("is-link"));
      el.addEventListener("pointerleave", () => cursor.classList.remove("is-link"));
    });

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px, ${(e.clientY - r.top - r.height / 2) * 0.38}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    const tilt = (el, max) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -max;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * max;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    };
    $$(".work-card").forEach((el) => tilt(el, 7));
    tilt($("#photoCard"), 9);
  }

  /* ---------- waveform suara interaktif ---------- */
  const canvas = $("#wave");
  const ctx = canvas.getContext("2d");
  let waveEnergy = 0.35, waveTarget = 0.35, waveX = 0.5;
  const resizeWave = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
  };
  resizeWave();
  window.addEventListener("resize", resizeWave);
  const disturb = (clientX) => {
    const r = canvas.getBoundingClientRect();
    waveX = Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
    waveTarget = 1;
  };
  canvas.addEventListener("pointermove", (e) => disturb(e.clientX));
  canvas.addEventListener("pointerdown", (e) => disturb(e.clientX));
  canvas.addEventListener("pointerleave", () => { waveTarget = 0.35; });

  const drawWave = (t) => {
    const w = canvas.width, h = canvas.height, mid = h / 2;
    waveEnergy += (waveTarget - waveEnergy) * 0.045;
    ctx.clearRect(0, 0, w, h);
    const bars = Math.floor(w / 14);
    for (let i = 0; i < bars; i++) {
      const x = (i / bars) * w;
      const dist = Math.abs(i / bars - waveX);
      const local = Math.max(0, 1 - dist * 2.6);
      const amp =
        (Math.sin(i * 0.55 + t * 0.0032) * 0.5 + Math.sin(i * 0.17 - t * 0.0019) * 0.5) *
        (0.22 + waveEnergy * (0.35 + local * 0.75));
      const bh = Math.max(3, Math.abs(amp) * h * 0.92);
      ctx.fillStyle = local > 0.55 && waveEnergy > 0.6 ? "#ff2e7e" : "rgba(255,122,176,0.75)";
      const bw = Math.max(2.5, w / bars - 5);
      ctx.beginPath();
      ctx.roundRect(x, mid - bh / 2, bw, bh, bw / 2);
      ctx.fill();
    }
    if (!reduced) requestAnimationFrame(drawWave);
  };
  requestAnimationFrame(drawWave);

  requestAnimationFrame(() => document.body.classList.add("loaded"));
})();
