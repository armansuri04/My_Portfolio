/**
 * =============================================================================
 * PORTFOLIO INTERACTIVE ENGINE (Vanilla JS — Zero Dependencies)
 * Works on GitHub Pages, cPanel public_html, and WordPress themes.
 * All editable content lives in js/data.js (window.PORTFOLIO_DATA).
 * =============================================================================
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA missing. Ensure js/data.js loads before js/main.js.");
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function safeUrl(url) {
    if (!url) return "";
    const trimmed = String(url).trim();
    if (/^(https?:|mailto:|#|assets\/|\.?\/)/i.test(trimmed)) return trimmed;
    return "";
  }

  function getInitials(name) {
    return (name || "ME")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  /* =========================================================================
     1. HYDRATE STATIC CONTENT FROM js/data.js
     ========================================================================= */
  function hydrateProfile() {
    document.title = DATA.meta.siteTitle;
    const descMeta = $('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", DATA.meta.description);

    $("#brandText").textContent = `${DATA.profile.brandLabel} · PORTFOLIO / ${DATA.meta.year}`;
    $("#heroEyebrow").textContent = `${DATA.meta.chapterPrefix} 00 · Portfolio / ${DATA.meta.year}`;
    $("#heroName").textContent = DATA.profile.fullName;
    $("#heroRole").innerHTML = `${esc(DATA.profile.role)}<span class="accent-dot">.</span>`;
    $("#heroTagline").textContent = DATA.profile.tagline;

    const resumeUrl = safeUrl(DATA.profile.resumeUrl) || "#contact";
    $("#heroResumeBtn").href = resumeUrl;
    $("#navResumeLink").href = resumeUrl;
    if (/\.pdf$/i.test(resumeUrl) || /^https?:/i.test(resumeUrl)) {
      $("#heroResumeBtn").setAttribute("target", "_blank");
      $("#heroResumeBtn").setAttribute("rel", "noopener noreferrer");
    }

    const ghUrl = safeUrl(DATA.profile.socials.github) || "#github";
    $("#heroGithubBtn").href = ghUrl;

    // Portrait with graceful initials fallback
    const portrait = $("#heroPortrait");
    const portraitWrap = portrait.closest(".portrait-inner");
    $("#portraitFallback").textContent = getInitials(DATA.profile.fullName);
    portrait.alt = `${DATA.profile.fullName} portrait`;
    portrait.addEventListener("error", () => {
      if (
        DATA.profile.avatarFallback &&
        portrait.dataset.triedFallback !== "1" &&
        portrait.src !== DATA.profile.avatarFallback
      ) {
        portrait.dataset.triedFallback = "1";
        portrait.src = DATA.profile.avatarFallback;
      } else {
        portraitWrap.classList.add("no-image");
      }
    });
    portrait.src = DATA.profile.avatar;

    $("#liveChipText").textContent = `${DATA.profile.firstName.toLowerCase()} · ${DATA.profile.shortLocation.toLowerCase()}`;
    $("#availabilityChip").textContent = DATA.profile.availability;

    // Hero Stats
    $("#heroStats").innerHTML = DATA.heroStats
      .map(
        (s) => `
        <div class="stat-item">
          <div class="stat-value" ${s.isGithubRepos ? 'id="heroGhStat"' : ""}>${esc(s.value)}</div>
          <div class="stat-label">${esc(s.label)}</div>
        </div>`
      )
      .join("");

    // Origin Story
    $("#originQuote").textContent = `“${DATA.origin.quote}”`;
    $("#originParagraphs").innerHTML = DATA.origin.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
    $("#originFacts").innerHTML = DATA.origin.facts
      .map(
        (f) => `
        <div class="fact-item">
          <div class="fact-label">${esc(f.label)}</div>
          <div class="fact-value">${esc(f.value)}</div>
        </div>`
      )
      .join("");
    $("#originHighlights").innerHTML = DATA.origin.highlights
      .map(
        (h) => `
        <article class="highlight-card reveal" data-accent="${esc(h.accent)}">
          <div class="highlight-eyebrow">${esc(h.eyebrow)}</div>
          <h3>${esc(h.title)}</h3>
          <p>${esc(h.text)}</p>
        </article>`
      )
      .join("");

    // Skill Tiers
    $("#skillTierList").innerHTML = DATA.skillTiers
      .map(
        (t) => `
        <div class="tier-row reveal">
          <div class="tier-badge-wrap">
            <div class="tier-rank tier-${esc(t.tier)}">${esc(t.tier)}</div>
            <div>
              <div class="tier-label">${esc(t.label)}</div>
              <div class="tier-sub">${esc(t.subtitle)}</div>
            </div>
          </div>
          <div class="skill-pills">
            ${t.skills.map((sk) => `<span class="skill-pill">${esc(sk)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    // Side Quest Header
    $("#shelfTitle").textContent = DATA.sideQuest.title;
    $("#shelfDesc").textContent = DATA.sideQuest.description;

    // Terminal & Footer
    $("#terminalIntro").textContent = DATA.terminal.introLine;
    $("#termUser").textContent = DATA.profile.terminalUser;
    $("#termRole").textContent = DATA.profile.terminalRole;
    $("#footerCopy").textContent = `© ${DATA.meta.year} · ${DATA.profile.fullName} · Portfolio ${DATA.meta.portfolioVersion}`;
    $("#footerBuilt").textContent = `Built with ${DATA.meta.builtWith} (cPanel & WP ready)`;

    // Social Pills
    const socialEntries = [
      { key: "github", label: "GitHub" },
      { key: "linkedin", label: "LinkedIn" },
      { key: "facebook", label: "Facebook" },
      { key: "instagram", label: "Instagram" },
      { key: "website", label: "Website" },
    ];
    const socialHtml = socialEntries
      .map((item) => {
        const url = safeUrl(DATA.profile.socials[item.key]);
        if (!url) return "";
        return `<a class="social-pill" href="${url}" target="_blank" rel="noopener noreferrer">${esc(item.label)} <span aria-hidden="true">↗</span></a>`;
      })
      .join("");
    $("#socialRow").innerHTML =
      socialHtml +
      `<button type="button" class="social-pill" id="socialRevealEmailBtn">Reveal Email <span>→</span></button>`;

    $("#socialRevealEmailBtn").addEventListener("click", () => {
      $("#contact").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => decryptEmail(), 300);
    });
  }

  /* =========================================================================
     2. THEME TOGGLE (Dark / Light with Wipe Animation)
     ========================================================================= */
  function initTheme() {
    const saved = localStorage.getItem("portfolio_theme");
    if (saved === "light") document.documentElement.classList.add("light");

    const wipe = $("#themeWipe");
    const toggle = () => {
      wipe.classList.remove("animating");
      void wipe.offsetWidth; // trigger reflow
      wipe.classList.add("animating");

      setTimeout(() => {
        const isLight = document.documentElement.classList.toggle("light");
        localStorage.setItem("portfolio_theme", isLight ? "light" : "dark");
        const metaTheme = $('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute("content", isLight ? "#f6f8fc" : "#0b1220");
      }, 150);
    };

    $("#themeToggle").addEventListener("click", toggle);
    return toggle;
  }

  /* =========================================================================
     3. CURSOR GLOW + SCROLL PROGRESS + HEADER + ACTIVE DOCK
     ========================================================================= */
  function initAtmosphereAndScroll() {
    const glow = $("#cursorGlow");
    const header = $("#siteHeader");
    const progress = $("#scrollProgress");
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (canHover && glow) {
      let raf = null;
      let mx = 0;
      let my = 0;
      window.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
        glow.style.opacity = "1";
        if (!raf) {
          raf = requestAnimationFrame(() => {
            glow.style.left = `${mx}px`;
            glow.style.top = `${my}px`;
            raf = null;
          });
        }
      });
      document.addEventListener("mouseleave", () => {
        glow.style.opacity = "0";
      });
    }

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Active dock highlighting
    const dockLinks = $$("#floatingDock a");
    const sectionIds = dockLinks.map((a) => a.dataset.section);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id || "top";
              dockLinks.forEach((link) => {
                link.classList.toggle("active", link.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      sections.forEach((s) => observer.observe(s));
    }
  }

  function observeReveals() {
    const items = $$(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* =========================================================================
     4. LIVE GITHUB ACTIVITY (10-min Cache + Rate-Limit Fallback)
     ========================================================================= */
  async function loadGithubActivity(force = false) {
    const username = DATA.profile.githubUsername;
    const panel = $("#githubPanel");
    const badge = $("#githubSyncBadge");
    const cacheKey = `gh_portfolio_cache_${username}`;
    const CACHE_TTL = 10 * 60 * 1000;

    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached && Date.now() - cached.time < CACHE_TTL) {
          renderGithubPanel(cached.profile, cached.repos, "cached");
          return;
        }
      } catch (_) {}
    }

    badge.textContent = "Syncing…";
    badge.className = "sync-badge";

    try {
      const [userRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`),
      ]);
      if (!userRes.ok || !repoRes.ok) {
        throw new Error(`GitHub HTTP ${userRes.status}/${repoRes.status}`);
      }
      const profile = await userRes.json();
      const repos = await repoRes.json();

      try {
        localStorage.setItem(
          cacheKey,
          JSON.stringify({ time: Date.now(), profile, repos })
        );
      } catch (_) {}

      renderGithubPanel(profile, repos, "live");
    } catch (err) {
      renderGithubPanel(
        {
          public_repos: DATA.githubFallbackRepos.length,
          followers: "—",
          following: "—",
          html_url: `https://github.com/${username}`,
        },
        DATA.githubFallbackRepos,
        "fallback"
      );
      console.info("GitHub API unavailable, showing fallback data:", err.message);
    }
  }

  function formatDateShort(iso) {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch (_) {
      return "";
    }
  }

  function renderGithubPanel(profile, repos, mode) {
    const badge = $("#githubSyncBadge");
    const panel = $("#githubPanel");
    const heroGhStat = $("#heroGhStat");

    if (mode === "live") {
      badge.textContent = "● Live GitHub API";
      badge.className = "sync-badge live";
    } else if (mode === "cached") {
      badge.textContent = "● Cached (10m)";
      badge.className = "sync-badge live";
    } else {
      badge.textContent = "Fallback snapshot";
      badge.className = "sync-badge fallback";
    }

    if (heroGhStat && typeof profile.public_repos === "number") {
      heroGhStat.textContent = `${profile.public_repos} Repos`;
    }

    const langs = {};
    (repos || []).forEach((r) => {
      if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
    });
    const topLang =
      Object.entries(langs).sort((a, b) => b[1] - a[1])[0]?.[0] || "HTML/JS";

    const repoCards = (repos || [])
      .slice(0, 6)
      .map(
        (r) => `
        <a class="repo-card" href="${safeUrl(r.html_url)}" target="_blank" rel="noopener noreferrer">
          <div class="repo-name">${esc(r.name)}</div>
          <p class="repo-desc">${esc(r.description || "Repository on GitHub — click to inspect code.")}</p>
          <div class="repo-meta">
            <span>${esc(r.language || "Code")}</span>
            <span>★ ${esc(r.stargazers_count ?? 0)} · ${esc(formatDateShort(r.updated_at))}</span>
          </div>
        </a>`
      )
      .join("");

    panel.innerHTML = `
      <div class="github-stats-bar">
        <div class="gh-stat">
          <strong>${esc(profile.public_repos ?? "—")}</strong>
          <span>Public Repos</span>
        </div>
        <div class="gh-stat">
          <strong>${esc(profile.followers ?? "—")}</strong>
          <span>Followers</span>
        </div>
        <div class="gh-stat">
          <strong>${esc(profile.following ?? "—")}</strong>
          <span>Following</span>
        </div>
        <div class="gh-stat">
          <strong>${esc(topLang)}</strong>
          <span>Top Language</span>
        </div>
      </div>
      <div class="repo-grid">${repoCards}</div>
      <p class="github-note">
        ${
          mode === "fallback"
            ? "GitHub API rate limit reached or offline right now — showing cached/fallback repo list. Try Refresh shortly or visit "
            : "Showing latest repositories from "
        }
        <a href="${safeUrl(DATA.profile.socials.github)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary)">github.com/${esc(DATA.profile.githubUsername)} ↗</a>
      </p>
    `;
  }

  /* =========================================================================
     5. PROJECTS + FILTER + CASE STUDY MODAL
     ========================================================================= */
  let activeProjectCategory = "All";

  function initProjects() {
    const categories = ["All", ...new Set(DATA.projects.map((p) => p.category))];
    const filtersEl = $("#projectFilters");
    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-btn ${cat === "All" ? "active" : ""}" data-cat="${esc(cat)}" role="tab" aria-selected="${cat === "All"}">
          ${esc(cat)}
        </button>`
      )
      .join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeProjectCategory = btn.dataset.cat;
      $$(".filter-btn", filtersEl).forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active);
      });
      renderProjects();
    });

    $("#closeProjectModal").addEventListener("click", closeProjectModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });

    renderProjects();
  }

  function renderProjects() {
    const list =
      activeProjectCategory === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeProjectCategory);

    const featured = list.find((p) => p.featured) || (activeProjectCategory === "All" ? list[0] : null);
    const others = featured ? list.filter((p) => p.id !== featured.id) : list;

    const featuredSlot = $("#featuredProjectSlot");
    if (featured) {
      featuredSlot.innerHTML = `
        <article class="featured-project" data-project-id="${esc(featured.id)}" tabindex="0" role="button" aria-label="Open case study for ${esc(featured.title)}">
          <div class="project-visual">
            <span class="project-visual-label">${esc(featured.visualLabel || featured.category)}</span>
            <div class="project-visual-art">${esc(featured.title)}</div>
          </div>
          <div class="project-body">
            <div class="project-eyebrow">${esc(featured.eyebrow)}</div>
            <h3 class="project-title">${esc(featured.title)} →</h3>
            <p class="project-summary">${esc(featured.summary)}</p>
            <div class="metrics-row">
              ${(featured.metrics || [])
                .map(
                  (m) => `
                  <div class="metric-chip">
                    <strong>${esc(m.value)}</strong>
                    <span>${esc(m.label)}</span>
                  </div>`
                )
                .join("")}
            </div>
            <div class="tag-row">
              ${(featured.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
          </div>
        </article>`;
    } else {
      featuredSlot.innerHTML = "";
    }

    $("#projectsGrid").innerHTML = others
      .map(
        (p) => `
        <article class="project-card" data-project-id="${esc(p.id)}" tabindex="0" role="button" aria-label="Open case study for ${esc(p.title)}">
          <div class="project-eyebrow">${esc(p.eyebrow)}</div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-summary">${esc(p.summary)}</p>
          <div class="tag-row">
            ${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="project-card-foot">
            <span>View Case Study</span>
            <span aria-hidden="true">→</span>
          </div>
        </article>`
      )
      .join("");

    $$("[data-project-id]").forEach((el) => {
      const open = () => openProjectModal(el.dataset.projectId);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openProjectModal(id) {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;

    const liveBtn = safeUrl(p.liveUrl)
      ? `<a href="${safeUrl(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo ↗</a>`
      : "";
    const ghBtn = safeUrl(p.githubUrl)
      ? `<a href="${safeUrl(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View Code on GitHub ↗</a>`
      : "";

    $("#projectModalContent").innerHTML = `
      <div class="project-eyebrow">${esc(p.eyebrow)}</div>
      <h3 class="section-title" id="modalTitle" style="font-size:1.85rem;margin-bottom:.65rem;">${esc(p.title)}</h3>
      <p style="color:var(--muted);margin-bottom:1.1rem;">${esc(p.summary)}</p>
      <div class="metrics-row">
        ${(p.metrics || [])
          .map(
            (m) => `
            <div class="metric-chip">
              <strong>${esc(m.value)}</strong>
              <span>${esc(m.label)}</span>
            </div>`
          )
          .join("")}
      </div>
      <div class="case-section">
        <h4>Problem</h4>
        <p>${esc(p.problem)}</p>
      </div>
      <div class="case-section">
        <h4>Solution</h4>
        <p>${esc(p.solution)}</p>
      </div>
      <div class="case-section">
        <h4>Trade-offs &amp; Notes</h4>
        <p>${esc(p.tradeoffs)}</p>
      </div>
      <div class="tag-row" style="margin-top:1.25rem;">
        ${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>
      <div class="modal-links">${liveBtn}${ghBtn}</div>
    `;

    $("#projectModal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#closeProjectModal").focus();
  }

  function closeProjectModal() {
    $("#projectModal").hidden = true;
    document.body.style.overflow = "";
  }

  /* =========================================================================
     6. LOCAL GROUNDED ASK-ME ASSISTANT (Zero Backend)
     ========================================================================= */
  function initAssistant() {
    const messagesEl = $("#chatMessages");
    const suggestionsEl = $("#chatSuggestions");
    $("#chatBotName").textContent = `${DATA.assistant.botName} · online`;
    $("#chatSubtitle").textContent = DATA.assistant.subtitle;

    const addMsg = (text, who) => {
      const div = document.createElement("div");
      div.className = `chat-msg ${who}`;
      div.textContent = text;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    };

    addMsg(DATA.assistant.greeting, "bot");

    suggestionsEl.innerHTML = DATA.assistant.suggestedPrompts
      .map((q) => `<button type="button" class="suggest-chip">${esc(q)}</button>`)
      .join("");

    suggestionsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".suggest-chip");
      if (!chip) return;
      handleQuery(chip.textContent);
    });

    $("#chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#chatInput");
      const val = input.value.trim();
      if (!val) return;
      input.value = "";
      handleQuery(val);
    });

    function answerFromData(q) {
      const lower = q.toLowerCase();
      if (/(project|strongest|build|work|portfolio|case study|capstone)/.test(lower)) {
        const top = DATA.projects[0];
        return `The flagship project listed right now is "${top.title}": ${top.summary} There are ${DATA.projects.length} total projects in The Arsenal — click any card above to open its case study.`;
      }
      if (/(skill|stack|tech|tool|language|python|js|html|tier)/.test(lower)) {
        const summary = DATA.skillTiers
          .map((t) => `${t.tier}-Tier (${t.label}): ${t.skills.join(", ")}`)
          .join(" | ");
        return `Here's the current skill breakdown: ${summary}`;
      }
      if (/(cpanel|wordpress|wp|host|migrat|deploy|github page)/.test(lower)) {
        return `Yes! This portfolio is built with zero-dependency HTML5, CSS3, and Vanilla JS. All personal info is isolated in js/data.js, so you can host it on GitHub Pages today, zip & upload it straight to cPanel public_html, or port the sections cleanly into a WordPress theme anytime.`;
      }
      if (/(contact|email|hire|reach|linkedin|social|available|freelance|job|intern)/.test(lower)) {
        return `Current status: ${DATA.profile.availability}. Scroll to Chapter 07 (Terminal) and click "cat contact.sh" to decrypt the email address, or send a message using the form there.`;
      }
      if (/(who|about|name|location|where|origin|story)/.test(lower)) {
        return `${DATA.profile.fullName} — ${DATA.profile.role}, based in ${DATA.profile.shortLocation}. "${DATA.origin.quote}"`;
      }
      if (/(github|repo|code|activity)/.test(lower)) {
        return `GitHub profile is github.com/${DATA.profile.githubUsername}. Chapter 03 syncs live repositories via the GitHub API with a 10-minute cache and automatic fallback if rate-limited.`;
      }
      if (/(anime|book|shelf|hobby|side quest|favorite)/.test(lower)) {
        const names = DATA.sideQuest.items.slice(0, 3).map((i) => i.title).join(", ");
        return `Chapter 06 (The Side Quest Shelf) currently showcases ${DATA.sideQuest.items.length} cards including ${names}. You can swap them out anytime in js/data.js.`;
      }
      return `I only answer from the real profile data inside js/data.js. Try asking about "projects", "skills", "cPanel / WordPress migration", "GitHub", or "contact"!`;
    }

    function handleQuery(text) {
      addMsg(text, "user");
      setTimeout(() => {
        addMsg(answerFromData(text), "bot");
      }, 280);
    }
  }

  /* =========================================================================
     7. SIDE QUEST SHELF (3D Tilt + Filters)
     ========================================================================= */
  let activeShelfFilter = "All";

  function initShelf() {
    const filtersEl = $("#shelfFilters");
    filtersEl.innerHTML = DATA.sideQuest.filters
      .map(
        (f) => `
        <button type="button" class="filter-btn ${f === "All" ? "active" : ""}" data-filter="${esc(f)}" role="tab" aria-selected="${f === "All"}">
          ${esc(f)}
        </button>`
      )
      .join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeShelfFilter = btn.dataset.filter;
      $$(".filter-btn", filtersEl).forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active);
      });
      renderShelf();
    });

    renderShelf();
  }

  function renderShelf() {
    const items =
      activeShelfFilter === "All"
        ? DATA.sideQuest.items
        : DATA.sideQuest.items.filter((i) => i.category === activeShelfFilter);

    $("#shelfGrid").innerHTML = items
      .map(
        (item) => `
        <article class="shelf-card" style="background:${esc(item.color)}">
          <div class="shelf-top">
            <span>${esc(item.category)} · ${esc(item.mood)}</span>
            <span class="shelf-rating">★ ${esc(item.rating)}</span>
          </div>
          <div>
            <h3>${esc(item.title)}</h3>
            <div class="shelf-creator">${esc(item.creator)}</div>
            <p class="shelf-note">${esc(item.note)}</p>
          </div>
        </article>`
      )
      .join("");
  }

  /* =========================================================================
     8. INTERACTIVE TERMINAL CONTACT
     ========================================================================= */
  let emailRevealed = false;

  function decryptEmail() {
    const out = $("#emailOutput");
    const email = DATA.profile.email;
    if (emailRevealed) {
      out.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const chars = "01abcdef!@#$%&*";
    let step = 0;
    const total = email.length + 6;
    const timer = setInterval(() => {
      step++;
      const revealed = email
        .split("")
        .map((ch, idx) => {
          if (idx < step - 3) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      out.innerHTML = `<span class="term-accent">${esc(revealed)}</span>`;

      if (step >= total) {
        clearInterval(timer);
        emailRevealed = true;
        out.innerHTML = `
          <a href="mailto:${esc(email)}" class="term-accent" style="text-decoration:underline;">${esc(email)}</a>
          <button type="button" class="btn btn-ghost btn-sm" id="copyEmailBtn" style="padding:.24rem .65rem;font-size:.72rem;">Copy</button>
        `;
        $("#copyEmailBtn").addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(email);
            $("#copyEmailBtn").textContent = "Copied ✓";
          } catch (_) {
            $("#copyEmailBtn").textContent = "Select & Copy";
          }
          setTimeout(() => {
            if ($("#copyEmailBtn")) $("#copyEmailBtn").textContent = "Copy";
          }, 1800);
        });
      }
    }, 45);
  }

  function initTerminalContact() {
    $("#decryptEmailBtn").addEventListener("click", decryptEmail);

    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#senderName").value.trim();
      const senderEmail = $("#senderEmail").value.trim();
      const message = $("#senderMessage").value.trim();
      const status = $("#formStatus");

      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi ${DATA.profile.firstName},\n\n${message}\n\n— ${name} (${senderEmail})`
      );
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email client… (replace with Formspree/WP endpoint anytime)";
      e.target.reset();
    });
  }

  /* =========================================================================
     9. COMMAND PALETTE (Ctrl+K / Cmd+K)
     ========================================================================= */
  function initCommandPalette(toggleTheme) {
    const modal = $("#cmdkModal");
    const input = $("#cmdkInput");
    const listEl = $("#cmdkList");
    let activeIdx = 0;

    const commands = [
      { label: "Go to Top / Hero", group: "Chapter", run: () => (location.hash = "#top") },
      { label: "01 · Origin Story", group: "Chapter", run: () => (location.hash = "#origin") },
      { label: "02 · Power Levels (Skills)", group: "Chapter", run: () => (location.hash = "#skills") },
      { label: "03 · Live Code Activity (GitHub)", group: "Chapter", run: () => (location.hash = "#github") },
      { label: "04 · The Arsenal (Projects)", group: "Chapter", run: () => (location.hash = "#projects") },
      { label: "05 · Ask Assistant", group: "Chapter", run: () => (location.hash = "#ask") },
      { label: "06 · Side Quest Shelf", group: "Chapter", run: () => (location.hash = "#shelf") },
      { label: "07 · Terminal Contact", group: "Chapter", run: () => (location.hash = "#contact") },
      { label: "Toggle Dark / Light Theme", group: "Action", run: toggleTheme },
      {
        label: "Decrypt & Reveal Email",
        group: "Action",
        run: () => {
          $("#contact").scrollIntoView({ behavior: "smooth" });
          setTimeout(decryptEmail, 300);
        },
      },
      { label: "Refresh Live GitHub Data", group: "Action", run: () => loadGithubActivity(true) },
      {
        label: "Open GitHub Profile ↗",
        group: "Link",
        run: () => window.open(safeUrl(DATA.profile.socials.github), "_blank", "noopener,noreferrer"),
      },
      ...DATA.projects.map((p) => ({
        label: `Open Case Study: ${p.title}`,
        group: "Project",
        run: () => openProjectModal(p.id),
      })),
    ];

    let filtered = commands;

    const renderList = () => {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q))
        : commands;
      activeIdx = 0;

      if (!filtered.length) {
        listEl.innerHTML = `<div class="cmdk-item muted">No matching commands</div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map(
          (c, i) => `
          <button type="button" class="cmdk-item ${i === activeIdx ? "active" : ""}" data-idx="${i}" role="option">
            <span>${esc(c.label)}</span>
            <span class="group">${esc(c.group)}</span>
          </button>`
        )
        .join("");
    };

    const openPalette = () => {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      input.value = "";
      renderList();
      input.focus();
    };

    const closePalette = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
    };

    const executeIdx = (idx) => {
      const item = filtered[idx];
      if (!item) return;
      closePalette();
      item.run();
    };

    $("#cmdkTrigger").addEventListener("click", openPalette);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePalette();
    });
    input.addEventListener("input", renderList);

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".cmdk-item[data-idx]");
      if (btn) executeIdx(Number(btn.dataset.idx));
    });

    input.addEventListener("keydown", (e) => {
      const btns = $$(".cmdk-item[data-idx]", listEl);
      if (e.key === "ArrowDown" && btns.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % btns.length;
        btns.forEach((b, i) => b.classList.toggle("active", i === activeIdx));
        btns[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && btns.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + btns.length) % btns.length;
        btns.forEach((b, i) => b.classList.toggle("active", i === activeIdx));
        btns[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeIdx(activeIdx);
      }
    });

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.hidden) openPalette();
        else closePalette();
      } else if (e.key === "Escape") {
        if (!modal.hidden) closePalette();
        if (!$("#projectModal").hidden) closeProjectModal();
      }
    });
  }

  /* =========================================================================
     BOOTSTRAP
     ========================================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateProfile();
    const toggleTheme = initTheme();
    initAtmosphereAndScroll();
    initProjects();
    initAssistant();
    initShelf();
    initTerminalContact();
    initCommandPalette(toggleTheme);
    observeReveals();

    $("#githubRefreshBtn").addEventListener("click", () => loadGithubActivity(true));
    loadGithubActivity(false);
  });
})();
