/* =========================================================
   MHSURAJ — Cookie consent
   Stores the visitor's choice and only activates scripts
   marked as type="text/plain" data-consent="ads" after an
   explicit "Accept". No trackers load before consent.
   ========================================================= */

(() => {
  "use strict";

  const KEY = "hindcraft-consent-v1";
  const banner = document.getElementById("consent-banner");
  if (!banner) return;

  function loadConsentedScripts() {
    document
      .querySelectorAll('script[type="text/plain"][data-consent="ads"]')
      .forEach((placeholder) => {
        const script = document.createElement("script");
        Array.from(placeholder.attributes).forEach((attr) => {
          if (attr.name === "type") return;
          script.setAttribute(attr.name, attr.value);
        });
        script.text = placeholder.textContent;
        placeholder.replaceWith(script);
      });
  }

  let saved = null;
  try {
    saved = JSON.parse(window.localStorage.getItem(KEY) || "null");
  } catch {
    saved = null;
  }

  if (saved && saved.choice === "granted") loadConsentedScripts();

  if (saved && (saved.choice === "granted" || saved.choice === "denied")) {
    banner.remove();
    return;
  }

  banner.hidden = false;
  window.requestAnimationFrame(() => banner.classList.add("is-visible"));

  function choose(choice) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() }));
    } catch {
      /* Storage can be blocked; the choice still applies for this page view. */
    }

    banner.classList.remove("is-visible");
    window.setTimeout(() => banner.remove(), 450);

    if (choice === "granted") loadConsentedScripts();

    document.dispatchEvent(new CustomEvent("hc:consent", { detail: { choice } }));
  }

  banner.querySelectorAll("[data-consent-choice]").forEach((button) => {
    button.addEventListener("click", () => choose(button.dataset.consentChoice));
  });
})();
