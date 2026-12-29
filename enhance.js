(function () {
  const root = document.documentElement;
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "./enhance.css";
  document.head.appendChild(css);
  let saved;
  try { saved = localStorage.getItem("portfolio_theme"); } catch (_) {}
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  document.querySelector(".header-actions").insertAdjacentHTML("afterbegin",
    '<button type="button" class="theme-toggle" id="theme-toggle"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg></button>');
  const btn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  let motion = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function apply(theme) {
    root.dataset.theme = theme;
    meta.content = theme === "light" ? "#eef2f8" : "#101318";
    btn.setAttribute("aria-label", theme === "light" ? "الوضع الليلي / Dark mode" : "وضع النهار / Light mode");
  }
  apply(root.dataset.theme);
  btn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    apply(next);
    try { localStorage.setItem("portfolio_theme", next); } catch (_) {}
    if (motion) gsap.fromTo(btn.querySelectorAll("svg"), { rotate: -120, scale: 0.4 }, { rotate: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" });
  });

  // تحميل GSAP بالترتيب ثم تشغيل الحركة
  const load = (name) => new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/" + name + ".min.js";
    s.onload = ok; s.onerror = fail;
    document.body.appendChild(s);
  });
  load("gsap").then(() => load("ScrollTrigger")).then(() => load("ScrollToPlugin")).then(startMotion).catch(() => {});

  function startMotion() {
  if (reduced) return;
  motion = true;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  gsap.from(".hero-copy > *, .hero-portrait", { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", clearProps: "all" });

  gsap.utils.toArray(".reveal:not(.hero-copy):not(.hero-portrait)").forEach((item) => {
    gsap.from(item, { y: 30, autoAlpha: 0, duration: 0.8, ease: "power3.out", clearProps: "all",
      scrollTrigger: { trigger: item, start: "top 90%", once: true } });
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    const target = hash.length > 1 && document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    gsap.to(window, { duration: 1, ease: "power3.inOut",
      scrollTo: { y: hash === "#top" ? 0 : target, offsetY: 90, autoKill: true } });
    history.pushState(null, "", hash);
  });

  // حركة المشاريع عند تغيير الفلتر
  document.getElementById("project-filters").addEventListener("click", () => {
    gsap.from(".project-card", { autoAlpha: 0, duration: 0.5, stagger: 0.08, clearProps: "opacity,visibility" });
    ScrollTrigger.refresh();
  });
  document.getElementById("lang-toggle").addEventListener("click", () => ScrollTrigger.refresh());
  }
})();
