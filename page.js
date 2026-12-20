/* =========================================================
   MHSURAJ — Inner page interactions
   Header, mobile menu, reveal-on-scroll, links and the
   optional copy-email button. No frameworks.
   ========================================================= */

(() => {
  "use strict";

  const CONFIG = {
    fiverr: "https://www.fiverr.com/suraj_biswas001",
    email: "surushannu@gmail.com",
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const body = document.body;

  /* ---------- Links / year ---------- */

  $$("[data-fiverr]").forEach((link) => {
    if (!CONFIG.fiverr) return;
    link.href = CONFIG.fiverr;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  $$("[data-email]").forEach((link) => {
    if (link.tagName !== "A") return;
    link.href = `mailto:${CONFIG.email}`;
    if (link.hasAttribute("data-email-text")) link.textContent = CONFIG.email;
  });

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header + mobile menu ---------- */

  const header = $("#site-header");
  const menu = $("#mobile-menu");
  const menuToggle = $("#menu-toggle");
  let menuOpen = false;
  let lastScrollY = window.scrollY;
  let scrollTicking = false;

  function updateHeader() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
      if (!menuOpen && y > 260 && y > lastScrollY + 2) {
        header.classList.add("is-hidden");
      } else if (y < lastScrollY - 2 || y < 120) {
        header.classList.remove("is-hidden");
      }
    }
    lastScrollY = y;
    scrollTicking = false;
  }

  function requestHeaderUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateHeader);
    }
  }

  window.addEventListener("scroll", requestHeaderUpdate, { passive: true });
  window.addEventListener("resize", requestHeaderUpdate, { passive: true });
  updateHeader();

  function setMenu(open) {
    if (!menu || !menuToggle) return;
    menuOpen = open;
    menu.classList.toggle("is-open", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", String(!open));
    body.style.overflow = open ? "hidden" : "";
    if (header) header.classList.remove("is-hidden");

    if (open) {
      const firstLink = menu.querySelector("a");
      window.setTimeout(() => firstLink && firstLink.focus({ preventScroll: true }), 120);
    }
  }

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => setMenu(!menuOpen));

    $$("a", menu).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false);
        menuToggle.focus({ preventScroll: true });
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && menuOpen) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */

  const revealItems = $$("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- Copy email ---------- */

  const copyButton = $("#copy-email");
  if (copyButton) {
    const label = $(".copy-label", copyButton);
    let resetTimer = 0;

    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    };

    copyButton.addEventListener("click", async () => {
      try {
        await copyText(copyButton.dataset.email || CONFIG.email);
        copyButton.classList.add("is-copied");
        if (label) label.textContent = "Copied";
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyButton.classList.remove("is-copied");
          if (label) label.textContent = "Copy email";
        }, 1800);
      } catch {
        window.location.href = `mailto:${CONFIG.email}`;
      }
    });
  }
})();
