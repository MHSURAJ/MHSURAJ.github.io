/* =========================================================
   MHSURAJ — Portfolio
   Hand-written interactions. No frameworks. No templates.
   ========================================================= */

(() => {
  "use strict";

  /* ---------------------------------------------------------
     Site config — change these two values and you're done.
     --------------------------------------------------------- */
  const CONFIG = {
    fiverr: "https://www.fiverr.com/suraj_biswas001",
    email: "surushannu@gmail.com",
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const html = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------------------------------------------------
     Links / year
     --------------------------------------------------------- */
  $$("[data-fiverr]").forEach((link) => {
    if (CONFIG.fiverr) {
      link.href = CONFIG.fiverr;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  $$("[data-email]").forEach((link) => {
    if (link.tagName === "A") {
      link.href = `mailto:${CONFIG.email}`;
      if (link.hasAttribute("data-email-text")) link.textContent = CONFIG.email;
    } else {
      link.dataset.email = CONFIG.email;
    }
  });

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Header + scroll progress
     --------------------------------------------------------- */
  const header = $("#site-header");
  const progressBar = $("#scroll-progress-bar");
  const menu = $("#mobile-menu");
  const menuToggle = $("#menu-toggle");
  let menuOpen = false;
  let lastScrollY = window.scrollY;
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) progressBar.style.width = `${progress * 100}%`;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);

      if (!menuOpen && scrollY > 260 && scrollY > lastScrollY + 2) {
        header.classList.add("is-hidden");
      } else if (scrollY < lastScrollY - 2 || scrollY < 120) {
        header.classList.remove("is-hidden");
      }
    }

    lastScrollY = scrollY;
    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateScrollUI();

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  const revealItems = $$("[data-reveal]");

  // Small stagger inside repeated groups.
  [".lab__grid", ".services__grid", ".steps", ".about__stats"].forEach((selector) => {
    const group = $(selector);
    if (!group) return;
    Array.from(group.children).forEach((child, index) => {
      child.style.setProperty("--delay", `${Math.min(index * 80, 320)}ms`);
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     Active nav link
     --------------------------------------------------------- */
  const navLinks = $$(".nav__link");
  const sectionIds = navLinks
    .map((link) => link.getAttribute("href"))
    .filter((href) => href && href.startsWith("#"));

  if ("IntersectionObserver" in window && sectionIds.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-38% 0px -56% 0px", threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const section = $(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------
     Mobile menu
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     Copy email
     --------------------------------------------------------- */
  const copyButton = $("#copy-email");

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    area.remove();
    return copied;
  }

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email || CONFIG.email;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) copied = fallbackCopy(email);

      const label = copyButton.querySelector(".copy-label");
      if (!label) return;
      const original = label.textContent;
      label.textContent = copied ? "Copied!" : "Copy failed";
      copyButton.classList.add("is-copied");

      window.setTimeout(() => {
        label.textContent = original;
        copyButton.classList.remove("is-copied");
      }, 1700);
    });
  }

  /* ---------------------------------------------------------
     Custom cursor
     --------------------------------------------------------- */
  const cursor = $("#cursor");

  if (cursor && finePointer && !reduceMotion) {
    html.classList.add("has-cursor");

    let targetX = 0;
    let targetY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let cursorVisible = false;
    let cursorRaf = 0;

    function renderCursor() {
      cursorX += (targetX - cursorX) * 0.2;
      cursorY += (targetY - cursorY) * 0.2;
      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      cursorRaf = window.requestAnimationFrame(renderCursor);
    }

    document.addEventListener(
      "mousemove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;

        if (!cursorVisible) {
          cursorVisible = true;
          cursorX = targetX;
          cursorY = targetY;
          cursor.classList.add("is-visible");
          if (!cursorRaf) cursorRaf = window.requestAnimationFrame(renderCursor);
        }
      },
      { passive: true },
    );

    document.addEventListener("mouseover", (event) => {
      const viewTarget = event.target.closest('[data-cursor="view"]');
      const interactive = event.target.closest("a, button, [role='button']");
      cursor.classList.toggle("is-active", Boolean(viewTarget));
      cursor.classList.toggle("is-link", !viewTarget && Boolean(interactive));
    });

    document.addEventListener("mouseout", (event) => {
      const activeZone = event.target.closest('a, button, [role="button"], [data-cursor="view"]');
      if (activeZone && event.relatedTarget && activeZone.contains(event.relatedTarget)) return;
      cursor.classList.remove("is-active", "is-link");
    });

    document.addEventListener("mousedown", () => cursor.classList.add("is-down"));
    document.addEventListener("mouseup", () => cursor.classList.remove("is-down"));

    document.addEventListener("mouseleave", () => {
      cursorVisible = false;
      cursor.classList.remove("is-visible");
    });

    document.addEventListener("mouseenter", () => {
      if (!cursorVisible) return;
      cursor.classList.add("is-visible");
    });
  }

  /* ---------------------------------------------------------
     Magnetic buttons
     --------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    $$("[data-magnetic]").forEach((element) => {
      element.addEventListener(
        "mousemove",
        (event) => {
          const rect = element.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          const moveX = Math.max(-9, Math.min(9, x * 0.18));
          const moveY = Math.max(-7, Math.min(7, y * 0.22));
          element.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        },
        { passive: true },
      );

      element.addEventListener("mouseleave", () => {
        element.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------
     Subtle 3D tilt
     --------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    $$("[data-tilt]").forEach((wrapper) => {
      const target = wrapper.querySelector(".browser") || wrapper;
      const maxTilt = wrapper.classList.contains("about-card") ? 5 : 4.2;

      wrapper.addEventListener(
        "mousemove",
        (event) => {
          const rect = wrapper.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          const rotateX = (-y * maxTilt).toFixed(2);
          const rotateY = (x * maxTilt).toFixed(2);
          target.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        },
        { passive: true },
      );

      wrapper.addEventListener("mouseleave", () => {
        target.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------
     Screenshot galleries + shared lightbox
     --------------------------------------------------------- */
  const galleries = $$("[data-gallery]");
  const lightbox = $("#lightbox");

  if (galleries.length && lightbox) {
    const lbImg = $("[data-lightbox-img]", lightbox);
    const lbCaption = $("[data-lightbox-caption]", lightbox);
    const lbCount = $("[data-lightbox-count]", lightbox);

    let activeState = null;

    function selectShot(state, index) {
      const { thumbs, mainImg, mainButton, caption, count } = state;
      if (!thumbs.length) return;
      state.activeIndex = (index + thumbs.length) % thumbs.length;
      const thumb = thumbs[state.activeIndex];
      const { src, alt, caption: text } = thumb.dataset;

      mainImg.src = src;
      mainImg.alt = alt;
      mainButton.setAttribute("aria-label", `Open larger view of screenshot: ${text}`);
      caption.textContent = text;
      count.textContent = `${state.activeIndex + 1} / ${thumbs.length}`;

      thumbs.forEach((item, i) => {
        const isActive = i === state.activeIndex;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    }

    function renderLightbox() {
      if (!activeState) return;
      const thumb = activeState.thumbs[activeState.activeIndex];
      lbImg.src = thumb.dataset.src;
      lbImg.alt = thumb.dataset.alt;
      lbCaption.textContent = thumb.dataset.caption;
      lbCount.textContent = `${activeState.activeIndex + 1} / ${activeState.thumbs.length}`;
    }

    function stepLightbox(delta) {
      if (!activeState) return;
      const total = activeState.thumbs.length;
      activeState.activeIndex = (activeState.activeIndex + delta + total) % total;
      renderLightbox();
    }

    function openLightbox(state, index) {
      if (!state.thumbs.length) return;
      state.activeIndex = (index + state.thumbs.length) % state.thumbs.length;
      activeState = state;
      const label = state.root.dataset.galleryLabel;
      lightbox.setAttribute("aria-label", label ? `${label} screenshot viewer` : "Screenshot viewer");
      renderLightbox();
      html.classList.add("lightbox-open");
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    }

    function closeLightbox() {
      if (!lightbox.open) return;
      if (typeof lightbox.close === "function") {
        lightbox.close();
      } else {
        lightbox.removeAttribute("open");
        html.classList.remove("lightbox-open");
      }
    }

    galleries.forEach((gallery) => {
      const state = {
        root: gallery,
        mainImg: $("[data-gallery-img]", gallery),
        mainButton: $("[data-gallery-open]", gallery),
        caption: $("[data-gallery-caption]", gallery),
        count: $("[data-gallery-count]", gallery),
        thumbs: $$("[data-gallery-thumb]", gallery),
        activeIndex: 0,
      };
      if (!state.mainImg || !state.mainButton) return;

      state.thumbs.forEach((thumb, index) => {
        thumb.addEventListener("click", () => selectShot(state, index));
      });

      state.mainButton.addEventListener("click", () => {
        openLightbox(state, state.activeIndex);
      });
    });

    $("[data-lightbox-close]", lightbox).addEventListener("click", closeLightbox);
    $("[data-lightbox-prev]", lightbox).addEventListener("click", () => stepLightbox(-1));
    $("[data-lightbox-next]", lightbox).addEventListener("click", () => stepLightbox(1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    });

    // Keep the inline preview in sync after browsing inside the lightbox.
    lightbox.addEventListener("close", () => {
      html.classList.remove("lightbox-open");
      if (activeState) selectShot(activeState, activeState.activeIndex);
    });
  }

  /* ---------------------------------------------------------
     Download menus
     --------------------------------------------------------- */
  $$("[data-download]").forEach((download) => {
    const details = $("details", download);
    const summary = $("summary", details);
    if (!details || !summary) return;

    function closeDownloadMenu() {
      if (details.open) details.open = false;
    }

    document.addEventListener("click", (event) => {
      if (details.open && !download.contains(event.target)) closeDownloadMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && details.open) {
        closeDownloadMenu();
        summary.focus({ preventScroll: true });
      }
    });

    // Only one download menu stays open at a time.
    details.addEventListener("toggle", () => {
      if (!details.open) return;
      $$("[data-download] details").forEach((other) => {
        if (other !== details && other.open) other.open = false;
      });
    });

    $$(".download__option", details).forEach((option) => {
      option.addEventListener("click", () => {
        window.setTimeout(closeDownloadMenu, 120);
      });
    });
  });

  /* ---------------------------------------------------------
     Hero shader — liquid ember
     --------------------------------------------------------- */
  function initHeroShader() {
    const canvas = $("#hero-canvas");
    if (!canvas) return;

    let gl = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    // On software renderers (headless Chrome, VMs, machines with GPU
    // acceleration off) this fragment shader is extremely expensive.
    // Fall back to the CSS ember gradients instead of burning a CPU core.
    let rendererName = "";
    try {
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) rendererName = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || "");
    } catch {
      rendererName = "";
    }
    const softwareRenderer = /swiftshader|llvmpipe|softpipe|software|basic render|mesa offscreen/i.test(rendererName);

    if (softwareRenderer) {
      canvas.style.display = "none";
      return;
    }

    const vertexSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
      #else
        precision mediump float;
      #endif

      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_mouse;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        mat2 rotate = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          value += amplitude * noise(p);
          p = rotate * p * 2.03;
          amplitude *= 0.5;
        }
        return value;
      }

      void main() {
        vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / min(u_resolution.x, u_resolution.y);
        float t = u_time * 0.035;
        vec2 m = u_mouse * 2.0 - 1.0;

        vec2 q = vec2(
          fbm(p * 1.7 + vec2(0.0, t)),
          fbm(p * 1.7 + vec2(5.2, 1.3) - t)
        );

        vec2 r = vec2(
          fbm(p * 1.7 + 3.2 * q + vec2(1.7, 9.2) + 0.8 * t),
          fbm(p * 1.7 + 3.2 * q + vec2(8.3, 2.8) - 0.7 * t)
        );

        float f = fbm(p * 1.7 + 3.2 * r + m * 0.10);

        vec3 deep  = vec3(0.012, 0.009, 0.007);
        vec3 ember = vec3(0.95, 0.19, 0.035);
        vec3 glow  = vec3(1.0, 0.55, 0.22);

        vec3 color = mix(deep, ember, smoothstep(0.22, 0.94, f));
        color = mix(color, glow, smoothstep(0.58, 1.0, length(r)) * 0.32);

        float beam = smoothstep(0.10, 0.0, abs(p.y + p.x * 0.34 - m.y * 0.22));
        color += glow * beam * 0.055;

        float vignette = smoothstep(1.38, 0.14, length(p));
        color *= vignette;

        color += (hash(gl_FragCoord.xy + u_time * 37.0) - 0.5) * 0.028;

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    function compileShader(type, source) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);

    if (!vertexShader || !fragmentShader) {
      canvas.style.display = "none";
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      canvas.style.display = "none";
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const timeLocation = gl.getUniformLocation(program, "u_time");
    const mouseLocation = gl.getUniformLocation(program, "u_mouse");

    let width = 1;
    let height = 1;
    let dpr = 1;
    let animationFrame = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let startTime = performance.now();
    let lastFrame = 0;
    let mouseX = 0.6;
    let mouseY = 0.5;
    let targetX = 0.6;
    let targetY = 0.5;
    const staticMode = reduceMotion;

    function drawStill() {
      gl.uniform1f(timeLocation, 6);
      gl.uniform2f(mouseLocation, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const cssWidth = Math.max(1, rect.width);
      const cssHeight = Math.max(1, rect.height);

      // Keep the shader soft and fast: cap DPR and total pixel count.
      const pixelBudget = 1_250_000;
      const budgetScale = Math.sqrt(pixelBudget / (cssWidth * cssHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5, budgetScale);

      width = Math.max(1, Math.floor(cssWidth * dpr));
      height = Math.max(1, Math.floor(cssHeight * dpr));

      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolutionLocation, width, height);
    }

    function draw(now) {
      animationFrame = window.requestAnimationFrame(draw);

      if (!isVisible || !isPageVisible) return;

      // 30fps is plenty for a background this slow.
      if (now - lastFrame < 32) return;
      lastFrame = now;

      mouseX += (targetX - mouseX) * 0.035;
      mouseY += (targetY - mouseY) * 0.035;

      const elapsed = reduceMotion ? 6 : (now - startTime) / 1000;
      gl.uniform1f(timeLocation, elapsed);
      gl.uniform2f(mouseLocation, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function start() {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    }

    function stop() {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    }

    resize();
    gl.uniform2f(mouseLocation, mouseX, mouseY);

    if (staticMode) {
      drawStill();
    } else {
      start();
    }

    window.addEventListener("resize", () => {
      resize();
      if (staticMode) drawStill();
    }, { passive: true });

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        targetX = event.clientX / window.innerWidth;
        targetY = 1 - event.clientY / window.innerHeight;
      },
      { passive: true },
    );

    if ("IntersectionObserver" in window) {
      const hero = canvas.closest(".hero") || canvas;
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !staticMode) start();
          });
        },
        { threshold: 0 },
      );
      heroObserver.observe(hero);
    }

    document.addEventListener("visibilitychange", () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && !staticMode) start();
    });

    canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      stop();
      canvas.style.display = "none";
    });
  }

  initHeroShader();
})();
