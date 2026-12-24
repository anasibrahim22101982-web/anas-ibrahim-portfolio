/**
 * Gradient-Black Student Portfolio — Client-Side Interactivity (التصميم التاني)
 * Renders all content from window.PORTFOLIO_DATA with live AR (RTL) / EN (LTR) switching,
 * languages section, programming focus tracks, and inline app icons for social links.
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

  // Crisp inline SVG icons for every social platform (no external CDN dependency)
  const SOCIAL_ICONS = {
    facebook: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.4h2.8l.42-3.27h-3.22V8.24c0-.95.26-1.59 1.62-1.59h1.73V3.73A23.1 23.1 0 0 0 14.33 3.6c-2.49 0-4.2 1.52-4.2 4.31v2.42H7.3v3.27h2.83V22h3.37Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
    x: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.37-2.47V9.68a5.68 5.68 0 0 0-.78-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.36 7.36 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.22-1.48Z"/></svg>`,
    snapchat: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8c-3.1 0-4.95 2.02-4.95 5.18 0 .77.08 1.67.14 2.2-.36.13-.9.26-1.36.07-.32-.14-.64-.14-.88.06-.28.23-.3.64-.04.93.26.29.85.56 1.56.79-.26.9-1.26 2.52-2.97 3.06-.28.09-.44.36-.39.65.06.32.35.57.76.68.42.12 1.07.23 1.4.37.17.07.24.33.31.65.09.42.36.68.96.62.6-.06 1.41-.22 2.27.27.86.49 1.72 1.16 3.19 1.16s2.33-.67 3.19-1.16c.86-.49 1.67-.33 2.27-.27.6.06.87-.2.96-.62.07-.32.14-.58.31-.65.33-.14.98-.25 1.4-.37.41-.11.7-.36.76-.68.05-.29-.11-.56-.39-.65-1.71-.54-2.71-2.16-2.97-3.06.71-.23 1.3-.5 1.56-.79.26-.29.24-.7-.04-.93-.24-.2-.56-.2-.88-.06-.46.19-1 .06-1.36-.07.06-.53.14-1.43.14-2.2 0-3.16-1.85-5.18-4.95-5.18Z"/></svg>`,
    threads: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.9 10.6c-.2-.1-.4-.2-.6-.3-.25-3.4-2.1-5.35-5.35-5.38h-.04c-1.92 0-3.52.8-4.5 2.26l1.82 1.24c.74-1.12 1.9-1.36 2.68-1.36h.03c1.05.01 1.84.31 2.35.9.37.43.62 1.02.74 1.77-.95-.16-1.98-.21-3.08-.15-3.1.18-5.1 1.99-4.97 4.5.07 1.28.7 2.38 1.79 3.1.92.61 2.1.91 3.33.84 1.62-.09 2.9-.7 3.79-1.83.68-.86 1.11-1.98 1.3-3.39.78.47 1.36 1.09 1.68 1.83.54 1.28.57 3.39-1.12 5.08-1.49 1.48-3.27 2.13-5.97 2.15-3-.02-5.27-.98-6.75-2.85C3.02 16.58 2.3 14.37 2.27 11.7c.03-2.67.75-4.88 2.14-6.58C5.89 3.25 8.16 2.29 11.16 2.27c3.02.02 5.33.99 6.86 2.88.75.93 1.32 2.1 1.7 3.45l2.14-.57c-.45-1.66-1.16-3.1-2.12-4.29C17.8 1.35 14.92.12 11.17.1h-.02C7.42.12 4.56 1.35 2.66 3.73.96 5.87.08 8.76.05 11.69v.02c.03 2.93.91 5.82 2.61 7.96 1.9 2.38 4.76 3.61 8.49 3.63h.02c3.28-.02 5.58-.88 7.46-2.76 2.48-2.48 2.41-5.58 1.59-7.5-.59-1.37-1.7-2.48-3.32-3.44Zm-5.15 5.65c-1.36.08-2.78-.54-2.85-1.84-.05-.97.69-2.05 2.91-2.18.25-.01.5-.02.75-.02.81 0 1.57.08 2.26.23-.26 3.2-1.77 3.74-3.07 3.81Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94Zm15.19 9.57c0-3.47-1.85-5.08-4.32-5.08a3.73 3.73 0 0 0-3.38 1.86V8.5H9.36c.05.94 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9a1.85 1.85 0 0 1 1.74-1.24c1.22 0 1.71.93 1.71 2.3V19.5h3.38v-6.43Z"/></svg>`,
  };

  // Minimal line icons for the 3 programming focus tracks
  const FOCUS_ICONS = {
    web: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    security: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/><circle cx="12" cy="12" r="2"/></svg>`,
  };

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
    heroSocials: el("hero-socials"),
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
    focusTitle: el("focus-title"),
    focusGrid: el("focus-grid"),
    languagesIndex: el("languages-index"),
    languagesTitle: el("languages-title"),
    languagesSubtitle: el("languages-subtitle"),
    languagesGrid: el("languages-grid"),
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
    footerSocials: el("footer-socials"),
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

  function renderSocialIconMarkup(social) {
    return SOCIAL_ICONS[social.id] || SOCIAL_ICONS.x;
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

    // Hero quick social icon links
    if (refs.heroSocials) {
      refs.heroSocials.innerHTML = DATA.profile.socials
        .map(
          (social) => `
            <li>
              <a
                href="${escapeHtml(social.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="social-icon-btn social-${escapeHtml(social.id)}"
                title="${escapeHtml(social.label)}"
                aria-label="${escapeHtml(social.label)}"
              >
                ${renderSocialIconMarkup(social)}
              </a>
            </li>
          `
        )
        .join("");
    }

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
      .map((item) => {
        const isEmail = String(item.value).includes("@");
        const valHtml = isEmail
          ? `<a href="mailto:${escapeHtml(item.value)}" class="fact-email mono">${escapeHtml(item.value)}</a>`
          : escapeHtml(item.value);
        return `
          <div class="fact-row">
            <dt>${escapeHtml(item.key)}</dt>
            <dd>${valHtml}</dd>
          </div>
        `;
      })
      .join("");

    // Programming focus areas
    if (refs.focusTitle && refs.focusGrid && t.about.focusAreas) {
      refs.focusTitle.textContent = t.about.focusTitle;
      refs.focusGrid.innerHTML = t.about.focusAreas
        .map(
          (area) => `
            <article class="focus-card accent-${escapeHtml(area.accent || "cyan")}">
              <div class="focus-card-top">
                <span class="focus-icon" aria-hidden="true">${FOCUS_ICONS[area.id] || FOCUS_ICONS.web}</span>
                <span class="focus-tag mono">${escapeHtml(area.tag)}</span>
              </div>
              <h4 class="focus-card-title">${escapeHtml(area.title)}</h4>
              <p class="focus-card-desc">${escapeHtml(area.description)}</p>
            </article>
          `
        )
        .join("");
    }

    // Languages section
    if (refs.languagesGrid && t.languages) {
      refs.languagesIndex.textContent = t.languages.index;
      refs.languagesTitle.textContent = t.languages.title;
      refs.languagesSubtitle.textContent = t.languages.subtitle;
      refs.languagesGrid.innerHTML = t.languages.items
        .map(
          (lang) => `
            <article class="language-card accent-${escapeHtml(lang.accent || "cyan")}">
              <div class="language-card-head">
                <span class="language-code mono">${escapeHtml(lang.code)}</span>
                <span class="language-note">${escapeHtml(lang.note)}</span>
              </div>
              <h3 class="language-name">${escapeHtml(lang.name)}</h3>
              <p class="language-native">${escapeHtml(lang.nativeName)}</p>
              <p class="language-detail">${escapeHtml(lang.detail)}</p>
            </article>
          `
        )
        .join("");
    }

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

    // Contact social cards with icons & handles
    refs.socialList.innerHTML = DATA.profile.socials
      .map(
        (social) => `
          <li>
            <a
              href="${escapeHtml(social.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link-card social-${escapeHtml(social.id)}"
            >
              <span class="social-link-icon" aria-hidden="true">${renderSocialIconMarkup(social)}</span>
              <span class="social-link-text">
                <span class="social-link-label">${escapeHtml(social.label)}</span>
                ${social.handle ? `<span class="social-link-handle mono">${escapeHtml(social.handle)}</span>` : ""}
              </span>
            </a>
          </li>
        `
      )
      .join("");

    // Footer compact social icon row
    if (refs.footerSocials) {
      refs.footerSocials.innerHTML = DATA.profile.socials
        .map(
          (social) => `
            <li>
              <a
                href="${escapeHtml(social.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-social-link social-${escapeHtml(social.id)}"
                title="${escapeHtml(social.label)}"
                aria-label="${escapeHtml(social.label)}"
              >
                ${renderSocialIconMarkup(social)}
              </a>
            </li>
          `
        )
        .join("");
    }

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
