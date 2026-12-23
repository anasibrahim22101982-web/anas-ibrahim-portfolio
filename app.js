/**
 * Dark Editorial Student Portfolio — Client-Side Interactivity
 * Renders all content from window.PORTFOLIO_DATA with live AR (RTL) / EN (LTR) switching.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA is missing. Make sure data.js loads before app.js.");
    return;
  }

  const STORAGE_KEY = "portfolio_preferred_lang";
  let currentLang = getInitialLanguage();
  let activeCategory = "all";
  let lastFocusedElement = null;

  // DOM References
  const el = (id) => document.getElementById(id);

  const refs = {
    html: document.documentElement,
    docTitle: el("doc-title"),
    docDescription: el("doc-description"),
    header: el("site-header"),
    scrollProgress: el("scroll-progress"),
    brandInitials: el("brand-initials"),
    brandName: el("brand-name"),
    langToggle: el("lang-toggle"),
    menuToggle: el("menu-toggle"),
    mobileDrawer: el("mobile-drawer"),
    heroKicker: el("hero-kicker"),
    heroLine1: el("hero-line-1"),
    heroLine2: el("hero-line-2"),
    heroSummary: el("hero-summary"),
    heroPrimaryCta: el("hero-primary-cta"),
    heroSecondaryCta: el("hero-secondary-cta"),
    printCvBtn: el("print-cv-btn"),
    heroPortraitImg: el("hero-portrait-img"),
    portraitCaptionText: el("portrait-caption-text"),
    portraitYear: el("portrait-year"),
    statsStrip: el("stats-strip"),
    aboutIndex: el("about-index"),
    aboutTitle: el("about-title"),
    aboutLead: el("about-lead"),
    aboutParagraphs: el("about-paragraphs"),
    factsTitle: el("facts-title"),
    factsList: el("facts-list"),
    projectsIndex: el("projects-index"),
    projectsTitle: el("projects-title"),
    projectsSubtitle: el("projects-subtitle"),
    projectFilters: el("project-filters"),
    projectsGrid: el("projects-grid"),
    achievementsIndex: el("achievements-index"),
    achievementsTitle: el("achievements-title"),
    achievementsSubtitle: el("achievements-subtitle"),
    achievementsList: el("achievements-list"),
    activitiesIndex: el("activities-index"),
    activitiesTitle: el("activities-title"),
    activitiesSubtitle: el("activities-subtitle"),
    activitiesGrid: el("activities-grid"),
    skillsIndex: el("skills-index"),
    skillsTitle: el("skills-title"),
    skillsGrid: el("skills-grid"),
    contactIndex: el("contact-index"),
    contactTitle: el("contact-title"),
    contactLead: el("contact-lead"),
    contactEmailLabel: el("contact-email-label"),
    contactEmailLink: el("contact-email-link"),
    copyEmailBtn: el("copy-email-btn"),
    contactSocialsLabel: el("contact-socials-label"),
    socialList: el("social-list"),
    contactForm: el("contact-form"),
    labelName: el("label-name"),
    labelEmail: el("label-email"),
    labelMessage: el("label-message"),
    inputName: el("input-name"),
    inputEmail: el("input-email"),
    inputMessage: el("input-message"),
    formSubmitBtn: el("form-submit-btn"),
    formFeedback: el("form-feedback"),
    footerCopy: el("footer-copy"),
    footerNote: el("footer-note"),
    backToTop: el("back-to-top"),
    modal: el("project-modal"),
    modalCloseBtn: el("modal-close-btn"),
    modalImage: el("modal-image"),
    modalNumber: el("modal-number"),
    modalCategory: el("modal-category"),
    modalYear: el("modal-year"),
    modalTitle: el("modal-title"),
    modalRole: el("modal-role"),
    modalDescription: el("modal-description"),
    modalHighlightsLabel: el("modal-highlights-label"),
    modalHighlights: el("modal-highlights"),
    modalToolsLabel: el("modal-tools-label"),
    modalTools: el("modal-tools"),
    modalLinks: el("modal-links"),
  };

  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage access errors in restricted environments.
    }
    return DATA.defaultLang === "en" ? "en" : "ar";
  }

  function persistLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage access errors.
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  function renderAll() {
    const t = DATA[currentLang];
    const isArabic = currentLang === "ar";

    // Document direction, language, and SEO metadata
    refs.html.lang = currentLang;
    refs.html.dir = isArabic ? "rtl" : "ltr";
    refs.docTitle.textContent = t.meta.title;
    refs.docDescription.setAttribute("content", t.meta.description);

    // Header & nav
    refs.brandInitials.textContent = DATA.profile.initials[currentLang];
    refs.brandName.textContent = t.nav.brand;
    refs.langToggle.textContent = t.nav.langToggle;
    refs.langToggle.setAttribute("aria-label", t.nav.langToggleLabel);

    document.querySelectorAll("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (t.nav[key]) link.textContent = t.nav[key];
    });

    const isMenuOpen = refs.menuToggle.getAttribute("aria-expanded") === "true";
    refs.menuToggle.setAttribute("aria-label", isMenuOpen ? t.nav.menuClose : t.nav.menuOpen);

    // Hero
    refs.heroKicker.textContent = t.hero.kicker;
    refs.heroLine1.textContent = t.hero.headlineLine1;
    refs.heroLine2.textContent = t.hero.headlineLine2;
    refs.heroSummary.textContent = t.hero.summary;
    refs.heroPrimaryCta.querySelector("span").textContent = t.hero.primaryCta;
    refs.heroSecondaryCta.textContent = t.hero.secondaryCta;
    refs.printCvBtn.textContent = t.hero.printCta;
    refs.heroPortraitImg.src = DATA.profile.portrait;
    refs.heroPortraitImg.alt = t.nav.brand;
    refs.portraitCaptionText.textContent = t.hero.portraitCaption;
    refs.portraitYear.textContent = DATA.profile.classYear;

    // Stats strip
    refs.statsStrip.innerHTML = t.stats
      .map(
        (stat) => `
          <div class="stat-item" role="listitem">
            <span class="stat-value">${escapeHtml(stat.value)}</span>
            <span class="stat-label">${escapeHtml(stat.label)}</span>
          </div>
        `
      )
      .join("");

    // About
    refs.aboutIndex.textContent = t.about.index;
    refs.aboutTitle.textContent = t.about.title;
    refs.aboutLead.textContent = t.about.lead;
    refs.aboutParagraphs.innerHTML = t.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    refs.factsTitle.textContent = t.about.factsTitle;
    refs.factsList.innerHTML = t.about.facts
      .map(
        (item) => `
          <div class="fact-row">
            <dt>${escapeHtml(item.key)}</dt>
            <dd>${escapeHtml(item.value)}</dd>
          </div>
        `
      )
      .join("");

    // Projects
    refs.projectsIndex.textContent = t.projects.index;
    refs.projectsTitle.textContent = t.projects.title;
    refs.projectsSubtitle.textContent = t.projects.subtitle;
    renderFilters();
    renderProjects();

    // Achievements
    refs.achievementsIndex.textContent = t.achievements.index;
    refs.achievementsTitle.textContent = t.achievements.title;
    refs.achievementsSubtitle.textContent = t.achievements.subtitle;
    refs.achievementsList.innerHTML = t.achievements.items
      .map(
        (item) => `
          <li class="ledger-row reveal is-visible">
            <span class="ledger-year mono">${escapeHtml(item.year)}</span>
            <div>
              <h3 class="ledger-title">${escapeHtml(item.title)}</h3>
              <p class="ledger-org">${escapeHtml(item.org)}</p>
            </div>
            <p class="ledger-detail">${escapeHtml(item.detail)}</p>
          </li>
        `
      )
      .join("");

    // Activities
    refs.activitiesIndex.textContent = t.activities.index;
    refs.activitiesTitle.textContent = t.activities.title;
    refs.activitiesSubtitle.textContent = t.activities.subtitle;
    refs.activitiesGrid.innerHTML = t.activities.items
      .map(
        (item) => `
          <article class="activity-item reveal is-visible">
            <span class="activity-period">${escapeHtml(item.period)}</span>
            <h3 class="activity-role">${escapeHtml(item.role)}</h3>
            <p class="activity-place">${escapeHtml(item.place)}</p>
            <p class="activity-summary">${escapeHtml(item.summary)}</p>
          </article>
        `
      )
      .join("");

    // Skills
    refs.skillsIndex.textContent = t.skills.index;
    refs.skillsTitle.textContent = t.skills.title;
    refs.skillsGrid.innerHTML = t.skills.groups
      .map(
        (group) => `
          <div class="skill-group">
            <h4>${escapeHtml(group.heading)}</h4>
            <ul>
              ${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    // Contact
    refs.contactIndex.textContent = t.contact.index;
    refs.contactTitle.textContent = t.contact.title;
    refs.contactLead.textContent = t.contact.lead;
    refs.contactEmailLabel.textContent = t.contact.emailLabel;
    refs.contactEmailLink.textContent = DATA.profile.email;
    refs.contactEmailLink.href = `mailto:${DATA.profile.email}`;
    refs.copyEmailBtn.textContent = t.contact.copyBtn;
    refs.copyEmailBtn.classList.remove("is-copied");
    refs.contactSocialsLabel.textContent = t.contact.socialsLabel;
    refs.socialList.innerHTML = DATA.profile.socials
      .map(
        (social) => `
          <li>
            <a href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(social.label)}
            </a>
          </li>
        `
      )
      .join("");

    // Form labels & placeholders
    refs.labelName.textContent = t.contact.form.nameLabel;
    refs.inputName.placeholder = t.contact.form.namePlaceholder;
    refs.labelEmail.textContent = t.contact.form.emailLabel;
    refs.inputEmail.placeholder = t.contact.form.emailPlaceholder;
    refs.labelMessage.textContent = t.contact.form.messageLabel;
    refs.inputMessage.placeholder = t.contact.form.messagePlaceholder;
    refs.formSubmitBtn.textContent = t.contact.form.submitBtn;
    refs.formFeedback.textContent = "";
    refs.formFeedback.className = "form-feedback";

    // Footer
    const yearNow = new Date().getFullYear();
    refs.footerCopy.textContent = `© ${yearNow} ${t.nav.brand} — ${t.footer.rights}`;
    refs.footerNote.textContent = t.footer.note;
    refs.backToTop.textContent = `${t.footer.backToTop} ↑`;

    // Close modal aria label
    refs.modalCloseBtn.setAttribute("aria-label", t.projects.closeModal);
  }

  function renderFilters() {
    const t = DATA[currentLang].projects;
    const entries = [["all", t.allFilter], ...Object.entries(t.categories)];

    refs.projectFilters.innerHTML = entries
      .map(([key, label]) => {
        const isActive = key === activeCategory;
        return `
          <button
            type="button"
            class="filter-btn${isActive ? " is-active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-filter="${escapeHtml(key)}"
          >
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join("");

    refs.projectFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const t = DATA[currentLang].projects;
    const items =
      activeCategory === "all"
        ? t.items
        : t.items.filter((project) => project.category === activeCategory);

    refs.projectsGrid.innerHTML = items
      .map(
        (project) => `
          <article
            class="project-card"
            data-project-id="${escapeHtml(project.id)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHtml(project.title)} — ${escapeHtml(t.viewDetails)}"
          >
            <div class="project-media">
              <img
                src="${escapeHtml(project.image)}"
                alt="${escapeHtml(project.imageAlt)}"
                loading="eager"
                width="640"
                height="360"
              />
            </div>
            <div class="project-body">
              <div class="project-meta">
                <div class="project-meta-start">
                  <span class="project-number mono">${escapeHtml(project.number)}</span>
                  <span>${escapeHtml(t.categories[project.category] || "")}</span>
                </div>
                <span class="mono">${escapeHtml(project.year)}</span>
              </div>

              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-excerpt">${escapeHtml(project.excerpt)}</p>

              <div class="project-footer">
                <span class="project-tools-inline">${escapeHtml(project.tools.slice(0, 3).join(" · "))}</span>
                <span class="project-cta">
                  <span>${escapeHtml(t.viewDetails)}</span>
                  <span class="project-cta-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    refs.projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });
  }

  function openProjectModal(projectId) {
    const t = DATA[currentLang].projects;
    const project = t.items.find((item) => item.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    refs.modalImage.src = project.image;
    refs.modalImage.alt = project.imageAlt;
    refs.modalNumber.textContent = project.number;
    refs.modalCategory.textContent = t.categories[project.category] || "";
    refs.modalYear.textContent = project.year;
    refs.modalTitle.textContent = project.title;
    refs.modalRole.textContent = `${t.modalLabels.role}: ${project.role}`;
    refs.modalDescription.textContent = project.description;

    refs.modalHighlightsLabel.textContent = t.modalLabels.highlights;
    refs.modalHighlights.innerHTML = project.highlights
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    refs.modalToolsLabel.textContent = t.modalLabels.tools;
    refs.modalTools.innerHTML = project.tools
      .map((tool) => `<li>${escapeHtml(tool)}</li>`)
      .join("");

    refs.modalLinks.innerHTML = (project.links || [])
      .map((link, idx) => {
        const isExternal = /^https?:\/\//.test(link.url);
        const cls = idx === 0 ? "btn btn-primary" : "btn btn-ghost";
        const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeHtml(link.url)}" class="${cls}"${extra}>${escapeHtml(link.label)}</a>`;
      })
      .join("");

    refs.modalLinks.querySelectorAll('a[href="#contact"]').forEach((anchor) => {
      anchor.addEventListener("click", () => closeProjectModal());
    });

    refs.modal.hidden = false;
    document.body.classList.add("modal-open");
    refs.modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (refs.modal.hidden) return;
    refs.modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Event Listeners
  function bindEvents() {
    // Language switcher
    refs.langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      persistLanguage(currentLang);
      renderAll();
    });

    // Print / Save PDF
    refs.printCvBtn.addEventListener("click", () => {
      window.print();
    });

    // Mobile drawer toggle
    refs.menuToggle.addEventListener("click", () => {
      const expanded = refs.menuToggle.getAttribute("aria-expanded") === "true";
      const next = !expanded;
      refs.menuToggle.setAttribute("aria-expanded", String(next));
      refs.mobileDrawer.hidden = !next;
      refs.menuToggle.setAttribute(
        "aria-label",
        next ? DATA[currentLang].nav.menuClose : DATA[currentLang].nav.menuOpen
      );
    });

    refs.mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        refs.menuToggle.setAttribute("aria-expanded", "false");
        refs.mobileDrawer.hidden = true;
      });
    });

    // Copy email
    refs.copyEmailBtn.addEventListener("click", async () => {
      const t = DATA[currentLang].contact;
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = DATA.profile.email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      refs.copyEmailBtn.textContent = t.copiedBtn;
      refs.copyEmailBtn.classList.add("is-copied");
      window.setTimeout(() => {
        refs.copyEmailBtn.textContent = DATA[currentLang].contact.copyBtn;
        refs.copyEmailBtn.classList.remove("is-copied");
      }, 2200);
    });

    // Contact form (validates and launches mailto draft)
    refs.contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const t = DATA[currentLang].contact.form;
      const name = refs.inputName.value.trim();
      const email = refs.inputEmail.value.trim();
      const message = refs.inputMessage.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !emailPattern.test(email) || !message) {
        refs.formFeedback.textContent = t.validationMsg;
        refs.formFeedback.className = "form-feedback is-error";
        return;
      }

      const subject = encodeURIComponent(
        currentLang === "ar"
          ? `رسالة من البورتفوليو — ${name}`
          : `Portfolio Inquiry — ${name}`
      );
      const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;

      refs.formFeedback.textContent = t.successMsg;
      refs.formFeedback.className = "form-feedback is-success";
      refs.contactForm.reset();
    });

    // Modal closing
    refs.modalCloseBtn.addEventListener("click", closeProjectModal);
    refs.modal.addEventListener("click", (event) => {
      if (event.target === refs.modal) closeProjectModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!refs.modal.hidden) closeProjectModal();
        if (!refs.mobileDrawer.hidden) {
          refs.menuToggle.setAttribute("aria-expanded", "false");
          refs.mobileDrawer.hidden = true;
        }
      }
    });

    // Scroll progress bar & header border state
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const percent = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
        refs.scrollProgress.style.width = `${percent}%`;
        refs.header.classList.toggle("is-scrolled", scrollTop > 24);
      },
      { passive: true }
    );
  }

  // Reveal animations & active nav tracking
  function initObservers() {
    const revealTargets = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealTargets.forEach((target) => revealObserver.observe(target));

      const sections = document.querySelectorAll("main section[id]");
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              document.querySelectorAll(".nav-link, .mobile-link").forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
              });
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach((section) => navObserver.observe(section));
    } else {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
    }
  }

  // Boot
  renderAll();
  bindEvents();
  initObservers();
})();
