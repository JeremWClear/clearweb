/* =============================================================
   ClearWeb — Interactions JS vanilla
   - Scroll reveal animations
   - Nav state on scroll
   - Service cards spotlight
   - Form validation + faux submit
   - Smooth navigation
   ============================================================= */

(function () {
  "use strict";

  /* -------- Nav: backdrop when scrolled -------- */
  const nav = document.querySelector(".nav");
  const onScroll = () => {
    if (window.scrollY > 24) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------- Scroll reveal (IntersectionObserver) -------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------- Service card spotlight (mouse-follow glow) -------- */
  document.querySelectorAll(".service").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x + "%");
      card.style.setProperty("--my", y + "%");
    });
  });

  /* -------- Style cards "Ce style m'intéresse" → pré-remplit le form -------- */
  document.querySelectorAll("[data-style-cta]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const styleName = btn.getAttribute("data-style-cta");
      const messageField = document.getElementById("message");
      const projectField = document.getElementById("project");
      if (messageField) {
        messageField.value = `Bonjour, je suis intéressé(e) par le style "${styleName}". J'aimerais discuter d'un projet pour…`;
      }
      // Map style → suggested project type
      const map = {
        "Élégant & Minimaliste": "vitrine",
        "Chaleureux & Gourmand": "vitrine",
        "Dynamique & Sportif": "vitrine",
        "Artisanal & Local": "vitrine",
        "Pro & Corporate": "vitrine",
      };
      if (projectField && map[styleName]) projectField.value = map[styleName];

      // Scroll to contact
      document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        if (messageField) messageField.focus();
      }, 700);
    });
  });

  /* -------- Form validation + faux submit -------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const project = form.querySelector("#project");
      const message = form.querySelector("#message");

      // Reset errors
      [name, email, project, message].forEach((f) => f.style.borderColor = "");

      let valid = true;
      if (!name.value.trim()) { name.style.borderColor = "oklch(0.65 0.2 25)"; valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = "oklch(0.65 0.2 25)"; valid = false;
      }
      if (!project.value) { project.style.borderColor = "oklch(0.65 0.2 25)"; valid = false; }
      if (!message.value.trim()) { message.style.borderColor = "oklch(0.65 0.2 25)"; valid = false; }

      if (!valid) return;

      const success = document.getElementById("form-success");
      success.classList.add("is-visible");
      form.reset();
      setTimeout(() => success.classList.remove("is-visible"), 6000);
    });
  }

  /* -------- Animated stats counter -------- */
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"), 10);
        const dur = 1400;
        const start = performance.now();
        const initial = 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(initial + (target - initial) * eased) + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => cio.observe(c));
  }
})();
