/* ============================================================================
   PORTFOLIO RENDERER & INTERACTIONS — scripts/render.js
   ============================================================================
   Reads content from window.PORTFOLIO_DATA (data/portfolio-data.js) and wires
   theme switching, live IST status, dynamic hero glow, project filtering,
   modal breakdowns, reading progress, spotlight sheen, mobile menu & scroll-spy.
   ============================================================================ */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const toastEl = document.getElementById("toast");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let toastTimer = null;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle (defaults to Warm Obsidian Dark)
     ------------------------------------------------------------------------ */
  function setupTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    const iconEl = document.getElementById("theme-icon");
    const labelEl = document.getElementById("theme-label");

    function getSavedTheme() {
      try {
        return localStorage.getItem("dk_theme");
      } catch (e) {
        return null;
      }
    }

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      if (!themeBtn || !iconEl || !labelEl) return;
      if (theme === "dark") {
        iconEl.textContent = "☀";
        labelEl.textContent = "Light";
        themeBtn.setAttribute("aria-label", "Switch to light mode");
      } else {
        iconEl.textContent = "☾";
        labelEl.textContent = "Dark";
        themeBtn.setAttribute("aria-label", "Switch to dark mode");
      }
    }

    applyTheme(getSavedTheme() === "light" ? "light" : "dark");

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem("dk_theme", next);
        } catch (e) {}
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Live Bhopal IST Clock & Pointer-Tracked Hero Ambient Glow
     ------------------------------------------------------------------------ */
  function setupLiveClock() {
    const clockEl = document.getElementById("live-ist-clock");
    if (!clockEl) return;

    function updateClock() {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        clockEl.textContent = `Bhopal, IN · ${formatted} IST`;
      } catch (e) {
        clockEl.textContent = "Bhopal, IN · IST";
      }
    }

    updateClock();
    setInterval(updateClock, 30000);
  }

  function setupHeroAmbient() {
    const heroEl = document.getElementById("intro");
    if (!heroEl) return;

    let rafId = null;
    let targetX = 24;
    let targetY = 28;
    let currentX = 24;
    let currentY = 28;

    function animateCoords() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      heroEl.style.setProperty("--hx", `${currentX.toFixed(2)}%`);
      heroEl.style.setProperty("--hy", `${currentY.toFixed(2)}%`);

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = requestAnimationFrame(animateCoords);
      } else {
        rafId = null;
      }
    }

    function kickAnimation() {
      if (!rafId) rafId = requestAnimationFrame(animateCoords);
    }

    heroEl.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const rect = heroEl.getBoundingClientRect();
      targetX = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
      targetY = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
      kickAnimation();
    });

    heroEl.addEventListener("pointerleave", () => {
      targetX = 24;
      targetY = 28;
      kickAnimation();
    });
  }

  function setupPageAmbient() {
    let rafId = null;
    let tx = window.innerWidth * 0.26;
    let ty = window.innerHeight * 0.26;
    let cx = tx;
    let cy = ty;
    let hasMoved = false;

    function tick() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;

      root.style.setProperty("--px", `${cx.toFixed(1)}px`);
      root.style.setProperty("--py", `${cy.toFixed(1)}px`);

      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    document.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        cx = tx;
        cy = ty;
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     3. Inline Visual Diagrams & Code Snippet Previews (Zero Broken Images)
     ------------------------------------------------------------------------ */
  function getProjectVisual(visualType) {
    if (visualType === "svg-sahayak") {
      return `
        <svg viewBox="0 0 320 130" width="100%" aria-hidden="true">
          <rect x="12" y="42" width="76" height="46" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.35"/>
          <text x="50" y="69" text-anchor="middle" font-family="monospace" font-size="10" fill="currentColor">Profile</text>
          <path d="M88 65 H118" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 3"/>
          <rect x="118" y="34" width="86" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <text x="161" y="61" text-anchor="middle" font-family="monospace" font-size="10" fill="var(--accent)">AI Match</text>
          <text x="161" y="77" text-anchor="middle" font-family="monospace" font-size="8.5" fill="currentColor" opacity="0.7">SIH26092</text>
          <path d="M204 65 H232" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 3"/>
          <rect x="232" y="42" width="76" height="46" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.35"/>
          <text x="270" y="69" text-anchor="middle" font-family="monospace" font-size="10" fill="currentColor">Schemes</text>
        </svg>`;
    }
    if (visualType === "svg-pendulum") {
      return `
        <svg viewBox="0 0 320 130" width="100%" aria-hidden="true">
          <line x1="28" y1="16" x2="292" y2="16" stroke="currentColor" stroke-opacity="0.4" stroke-width="2"/>
          <line x1="48" y1="16" x2="48" y2="52" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="48" cy="56" r="6" fill="var(--accent)"/>
          <line x1="80" y1="16" x2="80" y2="62" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="80" cy="66" r="6" fill="var(--accent)" opacity="0.9"/>
          <line x1="112" y1="16" x2="112" y2="74" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="112" cy="78" r="6" fill="var(--accent)" opacity="0.82"/>
          <line x1="144" y1="16" x2="144" y2="85" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="144" cy="89" r="6" fill="var(--accent)" opacity="0.74"/>
          <line x1="176" y1="16" x2="176" y2="95" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="176" cy="99" r="6" fill="var(--accent)" opacity="0.74"/>
          <line x1="208" y1="16" x2="208" y2="82" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="208" cy="86" r="6" fill="var(--accent)" opacity="0.82"/>
          <line x1="240" y1="16" x2="240" y2="68" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="240" cy="72" r="6" fill="var(--accent)" opacity="0.9"/>
          <line x1="272" y1="16" x2="272" y2="56" stroke="currentColor" stroke-opacity="0.35"/>
          <circle cx="272" cy="60" r="6" fill="var(--accent)"/>
          <path d="M48 56 Q 112 88, 176 99 T 272 60" fill="none" stroke="var(--accent)" stroke-opacity="0.45" stroke-dasharray="4 4"/>
        </svg>`;
    }
    if (visualType === "code-gs") {
      return `
        <pre class="code-preview"><code><span class="code-muted"># GS archiver output targets</span>
<span class="code-kw">export_chat</span>(
  sqlite_db=<span class="code-str">"archive.db"</span>,
  html_out=<span class="code-str">"chat.html"</span>,
  media=[<span class="code-str">"photo"</span>, <span class="code-str">"video"</span>, <span class="code-str">"audio"</span>]
)</code></pre>`;
    }
    if (visualType === "svg-gsv") {
      return `
        <svg viewBox="0 0 320 130" width="100%" aria-hidden="true">
          <rect x="24" y="18" width="272" height="94" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.3"/>
          <line x1="88" y1="18" x2="88" y2="112" stroke="currentColor" stroke-opacity="0.22"/>
          <rect class="gsv-pill" x="34" y="30" width="44" height="10" rx="3" fill="var(--accent)" opacity="0.85"/>
          <rect x="34" y="48" width="44" height="8" rx="3" fill="currentColor" opacity="0.22"/>
          <rect x="34" y="64" width="44" height="8" rx="3" fill="currentColor" opacity="0.22"/>
          <rect x="104" y="30" width="120" height="16" rx="4" fill="currentColor" opacity="0.14"/>
          <rect class="gsv-highlight" x="148" y="54" width="132" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <rect x="104" y="80" width="110" height="16" rx="4" fill="currentColor" opacity="0.14"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 320 130" width="100%" aria-hidden="true">
        <rect x="18" y="24" width="76" height="32" rx="5" fill="none" stroke="currentColor" stroke-opacity="0.35"/>
        <text x="56" y="44" text-anchor="middle" font-family="monospace" font-size="9.5" fill="currentColor">Old JSON</text>
        <rect x="18" y="74" width="76" height="32" rx="5" fill="none" stroke="currentColor" stroke-opacity="0.35"/>
        <text x="56" y="94" text-anchor="middle" font-family="monospace" font-size="9.5" fill="currentColor">New JSON</text>
        <path class="combiner-flow" d="M94 40 L144 65" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
        <path class="combiner-flow" d="M94 90 L144 65" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
        <rect class="combiner-target" x="144" y="42" width="158" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="223" y="69" text-anchor="middle" font-family="monospace" font-size="10" fill="var(--accent)">Deduped Master Archive</text>
      </svg>`;
  }

  /* Helper to render grouped skill blocks consistently on both left & right cards */
  function buildSkillCardHtml(kicker, groups, bottomNote) {
    const groupsHtml = (groups || [])
      .map(
        (group) => `
          <div class="skill-group">
            <span class="skill-group-label">${escapeHtml(group.label)}</span>
            <ul class="chip-list">
              ${group.items.map((s) => `<li class="chip">${escapeHtml(s)}</li>`).join("")}
            </ul>
          </div>`
      )
      .join("");

    return `
      <div>
        <p class="panel-kicker">${escapeHtml(kicker)}</p>
        ${groupsHtml}
      </div>
      <p class="honesty-note">${escapeHtml(bottomNote)}</p>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Render Content from PORTFOLIO_DATA
     ------------------------------------------------------------------------ */
  function renderPage() {
    const id = data.identity || {};
    document.title = id.pageTitle || document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && id.metaDescription) {
      metaDesc.setAttribute("content", id.metaDescription);
    }

    const brandName = document.getElementById("brand-name");
    if (brandName) brandName.textContent = id.brandName || id.name;

    const navEl = document.getElementById("primary-nav");
    if (navEl && Array.isArray(data.navigation)) {
      navEl.innerHTML = data.navigation
        .map((n) => `<a class="nav-link" href="${escapeHtml(n.href)}">${escapeHtml(n.label)}</a>`)
        .join("");
    }

    // Hero
    document.getElementById("hero-role").textContent = id.role;
    document.getElementById("hero-name").textContent = id.name;
    document.getElementById("hero-tagline").textContent = id.tagline;
    document.getElementById("hero-bio").textContent = id.bio;

    document.getElementById("interests-list").innerHTML = (data.interests || [])
      .map((item) => `<li class="chip">${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("hero-snapshot").innerHTML = (data.snapshot || [])
      .map(
        (row) => `
          <div class="snapshot-row">
            <span>${escapeHtml(row.label)}</span>
            <span>${escapeHtml(row.value)}</span>
          </div>`
      )
      .join("");

    // Skills (matching left & right card structure)
    const techEl = document.getElementById("skills-technical");
    techEl.classList.add("skill-card");
    techEl.innerHTML = buildSkillCardHtml(
      "Technical Stack",
      data.skills.technicalGroups,
      data.skills.honestyNote
    );

    const creativeEl = document.getElementById("skills-creative");
    creativeEl.classList.add("skill-card");
    creativeEl.innerHTML = buildSkillCardHtml(
      "Creative & Analytical Strengths",
      data.skills.creativeGroups,
      data.skills.creativeFocusNote
    );

    // Projects (staggered scroll reveal)
    const projectsGrid = document.getElementById("projects-grid");
    projectsGrid.innerHTML = (data.projects || [])
      .map((proj, index) => {
        const featuredCls = proj.featured ? " project-card--featured" : "";
        const delay = Math.min(index * 70, 210);
        return `
          <article class="project-card${featuredCls}" data-group="${escapeHtml(proj.filterGroup)}" data-reveal style="--reveal-delay: ${delay}ms;">
            <div class="project-visual">${getProjectVisual(proj.visualType)}</div>
            <div class="project-body">
              <span class="project-meta">${escapeHtml(proj.meta)}</span>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-oneliner">${escapeHtml(proj.oneLiner)}</p>
              <div class="project-tags">
                ${(proj.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-footer">
                <button type="button" class="project-detail-btn" data-project-index="${index}">
                  <span>View Breakdown</span>
                  <span class="arrow-nudge" aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    document.getElementById("projects-build-note").textContent = data.projectsBuildNote;

    // Academics (staggered scroll reveal)
    document.getElementById("academics-grid").innerHTML = (data.academics || [])
      .map((stat, idx) => {
        const delay = idx * 55;
        return `
          <div class="stat-card" data-reveal style="--reveal-delay: ${delay}ms;">
            <strong class="stat-value">${escapeHtml(stat.value)}</strong>
            <span class="stat-label">${escapeHtml(stat.label)}</span>
          </div>`;
      })
      .join("");
    document.getElementById("academics-footnote").textContent = data.academicsFootnote;

    // Beyond Code (manifesto + 2x2 grid)
    const manifestoEl = document.getElementById("beyond-manifesto");
    if (manifestoEl) {
      manifestoEl.textContent = `“${data.beyondManifesto}”`;
    }

    document.getElementById("beyond-grid").innerHTML = (data.beyondCode || [])
      .map((card, idx) => {
        const delay = idx * 80;
        return `
          <article class="panel-card beyond-card" data-reveal style="--reveal-delay: ${delay}ms;">
            <p class="panel-kicker">${escapeHtml(card.kicker)}</p>
            <h3 class="beyond-card-title">${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.text)}</p>
          </article>`;
      })
      .join("");

    // Contact & Footer
    const c = data.contact || {};
    document.getElementById("contact-heading").textContent = c.heading;
    document.getElementById("contact-subtext").textContent = c.subtext;

    const emailLink = document.getElementById("email-link");
    emailLink.textContent = c.email;
    emailLink.href = `mailto:${c.email}`;

    const githubLink = document.getElementById("github-link");
    githubLink.href = c.github;
    document.getElementById("github-value").textContent = c.github.replace("https://", "");

    const linkedinLink = document.getElementById("linkedin-link");
    linkedinLink.href = c.linkedin;
    document.getElementById("linkedin-value").textContent = c.linkedin
      .replace("https://www.", "")
      .replace(/\/$/, "");

    const githubNoteEl = document.getElementById("contact-github-note");
    if (githubNoteEl) githubNoteEl.textContent = data.projectsBuildNote;

    document.getElementById("footer-left").textContent = data.footer.left;
    document.getElementById("footer-right").textContent = data.footer.right;
  }

  /* ------------------------------------------------------------------------
     5. Project Filter (including 3-col layout), Spotlight Sheen & <dialog>
     ------------------------------------------------------------------------ */
  function attachSpotlightSheen(selector) {
    document.querySelectorAll(selector).forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--mx");
        card.style.removeProperty("--my");
      });
    });
  }

  function setupProjectsInteraction() {
    const projectsGrid = document.getElementById("projects-grid");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const filterStatus = document.getElementById("filter-status");
    const cards = document.querySelectorAll(".project-card");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-filter");
        let count = 0;

        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const show = chosen === "all" || card.getAttribute("data-group") === chosen;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            count += 1;
            card.classList.add("is-visible", "has-revealed");
          }
        });

        projectsGrid.classList.toggle("is-all", chosen === "all");
        projectsGrid.classList.toggle("projects-grid--three", count === 3);

        filterStatus.textContent = `Showing ${count} of ${cards.length} builds`;
      });
    });

    attachSpotlightSheen(".panel-card, .project-card, .stat-card, .contact-panel");

    // Native <dialog> Modal
    const dialog = document.getElementById("project-dialog");
    const dialogMeta = document.getElementById("dialog-meta");
    const dialogBody = document.getElementById("dialog-body");
    const dialogClose = document.getElementById("dialog-close");

    projectsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-project-index]");
      if (!btn || !dialog) return;
      const proj = data.projects[Number(btn.getAttribute("data-project-index"))];
      if (!proj) return;

      dialogMeta.textContent = proj.meta;
      dialogBody.innerHTML = `
        <div class="dialog-visual-col">
          <div class="project-visual dialog-visual-box">
            ${getProjectVisual(proj.visualType)}
          </div>
          <div class="project-tags">
            ${(proj.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="dialog-content-col">
          <h3 id="dialog-title" class="dialog-title">${escapeHtml(proj.title)}</h3>
          <p class="dialog-desc">${escapeHtml(proj.description)}</p>
          <ul class="dialog-highlights">
            ${(proj.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>
      `;

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    });

    if (dialogClose && dialog) {
      dialogClose.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) dialog.close();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Mobile Menu, Scroll-Spy Fix, Reading Progress & Scroll Reveal
     ------------------------------------------------------------------------ */
  function setupNavigationAndScroll() {
    const menuBtn = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("primary-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    function setMenuOpen(open) {
      if (!menuBtn || !navMenu) return;
      navMenu.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    }

    if (menuBtn && navMenu) {
      menuBtn.addEventListener("click", () => {
        setMenuOpen(!navMenu.classList.contains("is-open"));
      });

      navMenu.addEventListener("click", (e) => {
        if (e.target.tagName === "A") setMenuOpen(false);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
          setMenuOpen(false);
          menuBtn.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 820 && navMenu.classList.contains("is-open")) {
          setMenuOpen(false);
        }
      });
    }

    // Scroll-Spy, 2px Reading Progress Bar & Subtle Hero Depth Shift
    let lastObservedId = "intro";
    let ticking = false;

    function setActiveNav(id) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }

    function isAtBottom() {
      return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
    }

    function updateOnScroll() {
      ticking = false;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      root.style.setProperty("--scroll-progress", ratio.toFixed(4));

      if (!prefersReduced) {
        const heroShift = Math.min(32, window.scrollY * 0.06);
        root.style.setProperty("--hero-shift", `${heroShift.toFixed(1)}px`);
      }

      if (isAtBottom()) {
        setActiveNav("contact");
      } else {
        setActiveNav(lastObservedId);
      }
    }

    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              lastObservedId = entry.target.id;
              if (!isAtBottom()) setActiveNav(lastObservedId);
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );

      document.querySelectorAll("main section[id]").forEach((sec) => spy.observe(sec));
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
    updateOnScroll();

    // Staggered Scroll Reveal (clears delay once revealed so hover stays instant)
    const revealEls = document.querySelectorAll("[data-reveal]");

    if (!prefersReduced && "IntersectionObserver" in window && revealEls.length) {
      root.classList.add("reveal-ready");
      const revObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target;
              target.classList.add("is-visible");
              target.addEventListener(
                "transitionend",
                (ev) => {
                  if (ev.propertyName === "transform") {
                    target.classList.add("has-revealed");
                  }
                },
                { once: true }
              );
              obs.unobserve(target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     7. Copy Email with file:// Fallback
     ------------------------------------------------------------------------ */
  function setupCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    function fallbackCopy(text) {
      const box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      box.remove();
      return ok;
    }

    copyBtn.addEventListener("click", async () => {
      const email = (data.contact || {}).email || "";
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied: ${email}`);
          return;
        } catch (e) {}
      }
      if (fallbackCopy(email)) {
        showToast(`Copied: ${email}`);
      } else {
        showToast(`Copy manually: ${email}`);
      }
    });
  }

  setupTheme();
  renderPage();
  setupLiveClock();
  setupHeroAmbient();
  setupPageAmbient();
  setupProjectsInteraction();
  setupNavigationAndScroll();
  setupCopyEmail();
})();
