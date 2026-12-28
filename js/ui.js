/* ==========================================================================
   UI.JS — Utilitaires partagés, Header/Footer, Lightbox <dialog> & Tiroir
   Intègre les bonnes pratiques Modern Web Guidance (closedby fallback,
   top-layer exit fallback, escapeHtml sûr, résolution de chemins relatifs).
   ========================================================================== */

window.PortfolioUI = (() => {
  const DATA = window.PORTFOLIO_DATA;
  const ROOT = document.body?.dataset?.root || "./";
  const PAGE = document.body?.dataset?.page || "home";

  /** Résout un chemin relatif au dossier racine du site */
  function resolvePath(path) {
    if (!path) return "";
    if (/^(https?:|mailto:|tel:|#|data:)/i.test(path)) return path;
    return ROOT + path.replace(/^\.?\//, "");
  }

  /** Échappe le HTML pour empêcher toute injection accidentelle */
  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** Retourne true si une chaîne contient du texte utile */
  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  /** Affiche soit la valeur remplie, soit un encart d'édition propre */
  function renderSlot({
    value,
    label,
    hint,
    dataKey,
    inline = false,
    asParagraphs = false,
  }) {
    if (Array.isArray(value)) {
      const cleaned = value.filter((item) => hasText(item));
      if (cleaned.length > 0) {
        return cleaned.map((p) => `<p>${esc(p)}</p>`).join("");
      }
    } else if (hasText(value)) {
      if (asParagraphs) {
        return value
          .split(/\n{2,}/)
          .filter((p) => p.trim())
          .map((p) => `<p>${esc(p.trim())}</p>`)
          .join("");
      }
      return esc(value);
    }

    if (!DATA.config.showAuthorHints) return "";

    if (inline) {
      return `<span class="author-slot-inline">[${esc(label)}]</span>`;
    }

    return `
      <div class="author-slot">
        <span class="author-slot-label">À compléter · ${esc(label)}</span>
        <span class="author-slot-hint">${esc(hint)}</span>
        ${dataKey ? `<code class="author-slot-path">js/portfolio-data.js → ${esc(dataKey)}</code>` : ""}
      </div>
    `;
  }

  /** Affiche un cadre média vide quand aucun fichier image n'est encore fourni */
  function renderMediaPlaceholder(title, description) {
    return `
      <div class="media-placeholder">
        <svg class="media-placeholder-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="1"></rect>
          <circle cx="8.5" cy="9.5" r="1.5"></circle>
          <path d="M21 15l-5-5L5 20"></path>
        </svg>
        <span class="media-placeholder-title">${esc(title)}</span>
        <span class="media-placeholder-desc">${esc(description)}</span>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Détection support transition display + top-layer exit fallback
     (Modern Web Guidance : animate-to-from-top-layer & light-dismiss-a-dialog)
     ------------------------------------------------------------------------ */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
  }

  async function closeTopLayer(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function enhanceModalDialog(dialog) {
    if (!dialog || dialog.dataset.enhanced) return;
    dialog.dataset.enhanced = "true";

    // Intercepte Esc / cancel pour animer la sortie sur Firefox/Safari
    dialog.addEventListener("cancel", (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    // Fallback obligatoire pour closedby="any" (ex. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          closeTopLayer(dialog);
        }
      });
    }

    // Boutons explicites [data-close-dialog]
    dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => closeTopLayer(dialog));
    });
  }

  /* ------------------------------------------------------------------------
     Lightbox partagée pour consulter les captures / traces en grand format
     ------------------------------------------------------------------------ */
  let lightboxDialog = null;

  function ensureLightbox() {
    if (lightboxDialog) return lightboxDialog;
    lightboxDialog = document.createElement("dialog");
    lightboxDialog.id = "proof-lightbox";
    lightboxDialog.className = "lightbox-dialog";
    lightboxDialog.setAttribute("closedby", "any");
    lightboxDialog.setAttribute("aria-labelledby", "lightbox-title");
    lightboxDialog.innerHTML = `
      <div class="lightbox-header">
        <h2 id="lightbox-title" class="lightbox-title">Aperçu de la preuve</h2>
        <button type="button" class="btn btn-sm" data-close-dialog aria-label="Fermer l'aperçu">
          Fermer ✕
        </button>
      </div>
      <div class="lightbox-body">
        <img id="lightbox-img" class="lightbox-img" src="" alt="">
        <p id="lightbox-caption" class="lightbox-caption"></p>
      </div>
    `;
    document.body.appendChild(lightboxDialog);
    enhanceModalDialog(lightboxDialog);
    return lightboxDialog;
  }

  function openLightbox({ src, title, alt, caption }) {
    const dlg = ensureLightbox();
    dlg.querySelector("#lightbox-title").textContent = title || "Trace du projet";
    const img = dlg.querySelector("#lightbox-img");
    img.src = resolvePath(src);
    img.alt = alt || title || "Aperçu agrandi de la trace";
    const cap = dlg.querySelector("#lightbox-caption");
    cap.textContent = caption || "";
    cap.hidden = !hasText(caption);
    dlg.showModal();
  }

  /** Active la délégation globale sur tout élément [data-lightbox-src] */
  function bindLightboxTriggers() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-lightbox-src]");
      if (!trigger) return;
      const src = trigger.dataset.lightboxSrc;
      if (!hasText(src)) return;
      openLightbox({
        src,
        title: trigger.dataset.lightboxTitle || "",
        alt: trigger.dataset.lightboxAlt || "",
        caption: trigger.dataset.lightboxCaption || "",
      });
    });
  }

  /* ------------------------------------------------------------------------
     En-tête & Pied de page partagés sur toutes les pages
     ------------------------------------------------------------------------ */
  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const p = DATA.profile;
    const displayName = hasText(p.fullName) ? p.fullName : "Prénom Nom";
    const displayMonogram = hasText(p.monogram) ? p.monogram : "PN";
    const displayRole = hasText(p.headline)
      ? p.headline
      : `BUT 2 Informatique · ${DATA.config.trackCode}`;

    const navItems = [
      { id: "home", label: "Accueil", href: resolvePath("index.html") },
      { id: "realisations", label: "Réalisations", href: resolvePath("realisations.html") },
      { id: "apprentissage", label: "Portfolio d'apprentissage", href: resolvePath("apprentissage.html") },
      { id: "contact", label: "Contact", href: resolvePath("contact.html") },
    ];

    const isCurrent = (id) =>
      PAGE === id || (PAGE === "project" && id === "realisations");

    const cvConfigured = hasText(p.cvPath);
    const cvHref = cvConfigured ? resolvePath(p.cvPath) : resolvePath("index.html#cv");
    const cvAttrs = cvConfigured
      ? `href="${esc(cvHref)}" target="_blank" rel="noopener"`
      : `href="${esc(cvHref)}"`;

    header.innerHTML = `
      <a href="#contenu-principal" class="skip-link visually-hidden">Aller au contenu principal</a>
      <div class="container header-inner">
        <a class="brand" href="${esc(resolvePath("index.html"))}">
          <span class="brand-monogram" aria-hidden="true">${esc(displayMonogram)}</span>
          <span class="brand-text">
            <span class="brand-name">${esc(displayName)}</span>
            <span class="brand-role">${esc(displayRole)}</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Principale">
          <ul class="nav-list">
            ${navItems
              .map(
                (item) => `
              <li>
                <a class="nav-link" href="${esc(item.href)}"${
                  isCurrent(item.id) ? ' aria-current="page"' : ""
                }>${esc(item.label)}</a>
              </li>`
              )
              .join("")}
          </ul>
          <a class="btn btn-sm btn-primary nav-cv" ${cvAttrs}>
            CV (PDF)
          </a>
        </nav>

        <button type="button" class="menu-toggle" id="open-nav-drawer" aria-haspopup="dialog" aria-controls="mobile-nav-drawer">
          Menu
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="7" x2="21" y2="7"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="17" x2="21" y2="17"></line>
          </svg>
        </button>
      </div>

      <dialog id="mobile-nav-drawer" class="nav-drawer" closedby="any" aria-labelledby="drawer-title">
        <div class="nav-drawer-inner">
          <div class="nav-drawer-head">
            <span id="drawer-title" class="eyebrow">Navigation</span>
            <button type="button" class="btn btn-sm" data-close-dialog aria-label="Fermer le menu">Fermer ✕</button>
          </div>
          <nav aria-label="Mobile">
            <ul class="nav-drawer-list">
              ${navItems
                .map(
                  (item) => `
                <li>
                  <a href="${esc(item.href)}"${
                    isCurrent(item.id) ? ' aria-current="page"' : ""
                  }>
                    <span>${esc(item.label)}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>`
                )
                .join("")}
            </ul>
          </nav>
          <div class="nav-drawer-foot">
            <a class="btn btn-primary" ${cvAttrs}>Télécharger mon CV (PDF)</a>
            <span class="mono muted" style="font-size: 0.74rem;">${esc(DATA.config.institution)}</span>
          </div>
        </div>
      </dialog>
    `;

    const drawer = header.querySelector("#mobile-nav-drawer");
    const openBtn = header.querySelector("#open-nav-drawer");
    if (drawer && openBtn) {
      enhanceModalDialog(drawer);
      openBtn.addEventListener("click", () => drawer.showModal());
    }
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const p = DATA.profile;
    const displayName = hasText(p.fullName) ? p.fullName : "Prénom Nom";
    const activeSocials = (DATA.contact.socials || []).filter((s) => hasText(s.url));

    footer.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-top">
          <div>
            <p class="footer-brand">${esc(displayName)}</p>
            <p class="footer-note">
              Portfolio personnel et réflexif — ${esc(DATA.config.institution)},
              parcours ${esc(DATA.config.trackCode)} (${esc(DATA.config.trackName)}).
            </p>
          </div>

          <div>
            <p class="footer-col-title">Plan du site</p>
            <ul class="footer-links">
              <li><a href="${esc(resolvePath("index.html"))}">Accueil &amp; Parcours</a></li>
              <li><a href="${esc(resolvePath("realisations.html"))}">Réalisations</a></li>
              <li><a href="${esc(resolvePath("apprentissage.html"))}">Portfolio d'apprentissage</a></li>
              <li><a href="${esc(resolvePath("contact.html"))}">Contact &amp; Réseaux</a></li>
            </ul>
          </div>

          <div>
            <p class="footer-col-title">Profils &amp; Contact</p>
            <ul class="footer-links">
              ${
                hasText(DATA.contact.email)
                  ? `<li><a href="mailto:${esc(DATA.contact.email)}">${esc(DATA.contact.email)}</a></li>`
                  : `<li><a href="${esc(resolvePath("contact.html"))}">Formulaire &amp; coordonnées →</a></li>`
              }
              ${activeSocials
                .map(
                  (s) =>
                    `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a></li>`
                )
                .join("")}
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${esc(DATA.config.year)} ${esc(displayName)} · Fait main en HTML, CSS et JS.</span>
          <a class="back-to-top" href="#top">Haut de page ↑</a>
        </div>
      </div>
    `;
  }

  /** Met à jour le <title> avec le vrai nom une fois renseigné */
  function syncDocumentTitle(pagePrefix) {
    const name = hasText(DATA.profile.fullName) ? DATA.profile.fullName : "Portfolio BUT 2";
    document.title = pagePrefix ? `${pagePrefix} | ${name}` : name;
  }

  function initShared() {
    renderHeader();
    renderFooter();
    bindLightboxTriggers();
  }

  return {
    DATA,
    ROOT,
    PAGE,
    resolvePath,
    esc,
    hasText,
    renderSlot,
    renderMediaPlaceholder,
    enhanceModalDialog,
    openLightbox,
    syncDocumentTitle,
    initShared,
  };
})();
