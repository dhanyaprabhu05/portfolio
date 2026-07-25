/* ============================================================
   main.js — interactions for the portfolio
   Depends on window.PORTFOLIO_CONFIG from js/config.js
   ============================================================ */

(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Apply links from config.js ---------- */
  function applyConfigLinks() {
    const profile = (config.githubProfile || "").trim();
    const linkedin = (config.linkedin || "").trim();
    const email = (config.email || "").trim();

    document.querySelectorAll('[data-link="github-profile"]').forEach((el) => {
      if (profile) {
        el.href = profile;
        el.classList.remove("is-hidden");
      } else {
        el.classList.add("is-hidden");
      }
    });

    document.querySelectorAll('[data-link="linkedin"]').forEach((el) => {
      if (linkedin) el.href = linkedin;
    });

    document.querySelectorAll('[data-link="email"]').forEach((el) => {
      if (email) {
        el.href = `mailto:${email}`;
        const value = el.querySelector(".contact-link__value");
        if (value) value.textContent = email;
      }
    });

    const projectLinks = config.projects || {};

    document.querySelectorAll(".js-github-btn").forEach((btn) => {
      const id = btn.getAttribute("data-project");
      const url = (projectLinks[id] || "").trim();
      const soon = document.querySelector(`.js-github-soon[data-project="${id}"]`);

      if (url) {
        btn.href = url;
        btn.classList.remove("is-hidden");
        if (soon) soon.classList.add("is-hidden");
      } else {
        btn.classList.add("is-hidden");
        if (soon) soon.classList.remove("is-hidden");
      }
    });
  }

  applyConfigLinks();

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
  }

  /* ---------- Sticky header state ---------- */
  const header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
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

  /* ---------- Cursor glow (desktop only) ---------- */
  const glow = document.querySelector(".cursor-glow");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (glow && finePointer && !reduceMotion) {
    document.body.classList.add("has-pointer");
    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        glow.classList.add("is-on");
        if (!raf) raf = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    function tick() {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      if (Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    }
  }

  /* ---------- Ambient orb drift ---------- */
  const orbA = document.querySelector(".ambient__orb--a");
  const orbB = document.querySelector(".ambient__orb--b");

  if (orbA && orbB && finePointer && !reduceMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        const px = (e.clientX / window.innerWidth - 0.5) * 24;
        const py = (e.clientY / window.innerHeight - 0.5) * 18;
        orbA.style.transform = `translate(${px}px, ${py}px)`;
        orbB.style.transform = `translate(${-px * 0.7}px, ${-py * 0.7}px)`;
      },
      { passive: true }
    );
  }

  /* ---------- Project modal ---------- */
  const modal = document.getElementById("project-modal");
  const panels = modal ? modal.querySelectorAll(".modal__panel") : [];
  let lastFocus = null;

  function openModal(projectId) {
    if (!modal) return;
    lastFocus = document.activeElement;

    panels.forEach((panel) => {
      const match = panel.getAttribute("data-panel") === projectId;
      panel.hidden = !match;
      if (match) {
        const title = panel.querySelector(".modal__title");
        if (title) title.id = "modal-title";
      } else {
        const title = panel.querySelector(".modal__title");
        if (title) title.removeAttribute("id");
      }
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    const id = card.getAttribute("data-project");
    if (!id) return;

    const open = () => openModal(id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
