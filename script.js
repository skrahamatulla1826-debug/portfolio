/* =========================================================
   SK Rahamatulla — Personal Portfolio
   script.js
   ========================================================= */

(() => {
  "use strict";

  const doc = document;
  const header = doc.getElementById("site-header");
  const navToggle = doc.getElementById("nav-toggle");
  const navLinks = doc.getElementById("nav-links");
  const navItems = Array.from(doc.querySelectorAll(".nav-link"));
  const sections = Array.from(doc.querySelectorAll("main section[id]"));
  const progressBar = doc.querySelector(".scroll-progress");
  const toTop = doc.getElementById("to-top");
  const year = doc.getElementById("year");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Keep the footer year current */
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile navigation ---------- */
  const closeMenu = () => {
    if (!navLinks || !navLinks.classList.contains("open")) return;
    navLinks.classList.remove("open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      const wasOpen = navLinks.classList.contains("open");
      closeMenu();
      if (wasOpen) navToggle.focus();
    });

    const desktopQuery = window.matchMedia("(min-width: 861px)");
    const handleViewportChange = (event) => {
      if (event.matches) closeMenu();
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleViewportChange);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleViewportChange);
    }
  }

  /* ---------- Header, progress bar, active link, back-to-top ---------- */
  let scrollTicking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = doc.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle("scrolled", scrollY > 12);
    if (toTop) toTop.classList.toggle("show", scrollY > 600);

    if (progressBar) {
      const percent = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    }

    let currentId = "";
    const offset = (header ? header.offsetHeight : 0) + 100;

    for (const section of sections) {
      if (scrollY + offset >= section.offsetTop) currentId = section.id;
    }

    if (maxScroll > 0 && scrollY >= maxScroll - 4 && sections.length) {
      currentId = sections[sections.length - 1].id;
    }

    navItems.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    scrollTicking = false;
  };

  const requestScrollUpdate = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  };

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateOnScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ---------- Reveal animations & skill meters ---------- */
  const revealElements = Array.from(doc.querySelectorAll("[data-reveal]"));
  const meterTracks = Array.from(doc.querySelectorAll(".meter-track"));
  const meterFills = Array.from(doc.querySelectorAll(".meter-fill"));

  const fillMeter = (fill) => {
    fill.style.width = `${Number(fill.dataset.value) || 0}%`;
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("revealed"));
    meterFills.forEach(fillMeter);
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay) || 0;
          entry.target.style.setProperty("--delay", `${delay}ms`);
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const meterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const fill = entry.target.querySelector(".meter-fill");
          if (fill) fillMeter(fill);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -20px 0px" }
    );

    meterTracks.forEach((track) => meterObserver.observe(track));
  }

  /* ---------- Copy email address ---------- */
  doc.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy || "";

      try {
        await navigator.clipboard.writeText(value);
      } catch (error) {
        const helper = doc.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        doc.body.appendChild(helper);
        helper.select();
        try {
          doc.execCommand("copy");
        } catch (fallbackError) {
          /* Clipboard access is unavailable — nothing else to do. */
        }
        helper.remove();
      }

      button.classList.add("copied");
      button.setAttribute("aria-label", "Email copied");
      window.clearTimeout(button._copyTimeout);
      button._copyTimeout = window.setTimeout(() => {
        button.classList.remove("copied");
        button.setAttribute("aria-label", "Copy email address");
      }, 1800);
    });
  });

  /* ---------- Contact form ---------- */
  const form = doc.getElementById("contact-form");

  if (form) {
    const status = doc.getElementById("form-status");
    const emailLink = doc.querySelector('.contact-value[href^="mailto:"]');
    const contactEmail = emailLink
      ? emailLink.getAttribute("href").replace(/^mailto:/i, "").split("?")[0]
      : "hello@example.com";

    const fields = {
      name: {
        input: doc.getElementById("name"),
        error: doc.getElementById("name-error"),
        validate: (value) =>
          value.trim().length >= 2 || "Please enter at least 2 characters.",
      },
      email: {
        input: doc.getElementById("email"),
        error: doc.getElementById("email-error"),
        validate: (value) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
          "Please enter a valid email address.",
      },
      message: {
        input: doc.getElementById("message"),
        error: doc.getElementById("message-error"),
        validate: (value) =>
          value.trim().length >= 10 || "Please write at least 10 characters.",
      },
    };

    const setFieldError = (field, message) => {
      const wrapper = field.input.closest(".field");
      field.error.textContent = message;
      wrapper.classList.toggle("invalid", Boolean(message));
      field.input.setAttribute("aria-invalid", message ? "true" : "false");
    };

    Object.values(fields).forEach((field) => {
      field.input.addEventListener("input", () => {
        if (field.input.closest(".field").classList.contains("invalid")) {
          setFieldError(field, "");
        }
        if (status) {
          status.textContent = "";
          status.className = "form-status";
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;

      Object.values(fields).forEach((field) => {
        const result = field.validate(field.input.value);
        const message = result === true ? "" : result;
        setFieldError(field, message);
        if (message && !firstInvalid) firstInvalid = field.input;
      });

      if (firstInvalid) {
        if (status) {
          status.textContent = "Please fix the highlighted fields.";
          status.className = "form-status error";
        }
        firstInvalid.focus();
        return;
      }

      const name = fields.name.input.value.trim();
      const email = fields.email.input.value.trim();
      const message = fields.message.input.value.trim();

      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Rahamatulla,\n\n${message}\n\n— ${name}\n${email}`
      );

      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = "Opening your email app…";
        status.className = "form-status success";
      }
    });
  }
})();
