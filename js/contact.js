/* ==========================================================================
   CONTACT.JS — Coordonnées, profils pro (LinkedIn, GitHub…) & Formulaire
   Validation moderne :user-invalid + synchronisation aria-invalid /
   aria-describedby + live region polie centralisée (Modern Web Guidance)
   ========================================================================== */

(() => {
  const UI = window.PortfolioUI;
  const { DATA, esc, hasText, renderSlot, resolvePath } = UI;

  UI.initShared();
  UI.syncDocumentTitle("Contact");

  const c = DATA.contact;
  const p = DATA.profile;

  /* 1. INTRODUCTION & COORDONNÉES */
  const introEl = document.getElementById("contact-intro");
  if (introEl) {
    introEl.innerHTML = renderSlot({
      value: c.intro,
      label: "Message d'accueil contact",
      hint: "Précise ta recherche actuelle (ex. stage de 8–10 semaines à partir d'avril, domaine souhaité, localisation) et ton délai de réponse.",
      dataKey: "contact.intro",
      asParagraphs: true,
    });
  }

  const directEl = document.getElementById("contact-direct");
  if (directEl) {
    const emailRow = hasText(c.email)
      ? `<div class="dossier-row">
           <span class="dossier-label">Adresse e-mail</span>
           <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.65rem; margin-top: 0.2rem;">
             <a href="mailto:${esc(c.email)}" style="font-weight: 600;">${esc(c.email)}</a>
             <button type="button" class="btn btn-sm" id="copy-email-btn">Copier</button>
           </div>
         </div>`
      : `<div class="dossier-row">
           <span class="dossier-label">Adresse e-mail</span>
           <span class="author-slot-inline">contact.email à renseigner</span>
         </div>`;

    const phoneRow = hasText(c.phone)
      ? `<div class="dossier-row">
           <span class="dossier-label">Téléphone</span>
           <a href="tel:${esc(c.phone.replace(/\s+/g, ""))}" class="dossier-value">${esc(c.phone)}</a>
         </div>`
      : "";

    const locRow = `
      <div class="dossier-row">
        <span class="dossier-label">Localisation &amp; disponibilité</span>
        <span class="dossier-value">${
          hasText(p.location) || hasText(p.availability)
            ? esc([p.location, p.availability].filter(hasText).join(" · "))
            : `<span class="author-slot-inline">profile.location / profile.availability</span>`
        }</span>
      </div>
    `;

    const cvRow = hasText(p.cvPath)
      ? `<div class="dossier-row">
           <span class="dossier-label">Curriculum Vitae</span>
           <div style="margin-top: 0.25rem;">
             <a class="btn btn-sm btn-primary" href="${esc(resolvePath(p.cvPath))}" target="_blank" rel="noopener" download>
               Télécharger le CV (PDF) ↓
             </a>
           </div>
         </div>`
      : "";

    directEl.innerHTML = emailRow + phoneRow + locRow + cvRow;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && hasText(c.email)) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(c.email);
          copyBtn.textContent = "Copié ✓";
          announcePolite("Adresse e-mail copiée dans le presse-papiers.");
          setTimeout(() => {
            copyBtn.textContent = "Copier";
          }, 2200);
        } catch {
          copyBtn.textContent = c.email;
        }
      });
    }
  }

  /* 2. PROFILS PROFESSIONNELS (Slide 7 + Grille LinkedIn) */
  const socialsEl = document.getElementById("socials-list");
  if (socialsEl) {
    socialsEl.innerHTML = (c.socials || [])
      .map((s, idx) => {
        const cls = s.primary ? "social-item social-item-primary" : "social-item";
        if (hasText(s.url)) {
          return `
            <a class="${cls}" href="${esc(s.url)}" target="_blank" rel="noopener">
              <span>
                <span class="social-name">${esc(s.name)}</span>
                <span class="social-meta">${esc(s.handle || s.note)}</span>
              </span>
              <span aria-hidden="true" class="mono">↗</span>
            </a>
          `;
        }
        if (!DATA.config.showAuthorHints) return "";
        return `
          <div class="${cls}" style="border-style: dashed;">
            <span>
              <span class="social-name">${esc(s.name)}</span>
              <span class="social-meta">${esc(s.note)} · <code>contact.socials[${idx}].url</code></span>
            </span>
            <span class="author-slot-inline">Lien vide</span>
          </div>
        `;
      })
      .join("");
  }

  /* 3. LIVE REGION POLIE CENTRALISÉE + SYNC ARIA & :user-invalid
     (Modern Web Guidance : validate-input-after-interaction &
      accessible-error-announcement) */
  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);

  let announceTimer;
  let announcedField;

  function announcePolite(message) {
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announceTimer = setTimeout(() => {
      announcer.textContent = message;
    }, 150);
  }

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy
      .querySelectorAll('[role="img"][aria-label]')
      .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")} : `));
    return copy.textContent.replace(/\s+/g, " ").trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])} : ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const form = document.getElementById("contact-form");
  if (!form) return;

  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const syncField = (el, announce = false) => {
    if (!el.matches?.("input, select, textarea")) return;
    let invalid = false;

    if (supportsUserInvalid) {
      invalid = el.matches(":user-invalid");
    } else {
      const state = dirtyState.get(el);
      if (state?.hasInteracted && state?.hasBlurred) {
        invalid = !el.validity.valid;
        el.classList.toggle("user-invalid-fallback", invalid);
        el.classList.toggle("user-valid-fallback", !invalid);
      }
    }

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  // Initialise tous les champs à aria-invalid="false"
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.setAttribute("aria-invalid", "false");
  });

  form.addEventListener(
    "blur",
    (e) => {
      if (!supportsUserInvalid && e.target.matches?.("input, select, textarea")) {
        const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(e.target, st);
      }
      syncField(e.target, true);
    },
    true
  );

  form.addEventListener("input", (e) => {
    if (!supportsUserInvalid && e.target.matches?.("input, select, textarea")) {
      const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(e.target, st);
    }
    if (e.target.hasAttribute("aria-invalid")) syncField(e.target, false);
  });

  form.addEventListener(
    "invalid",
    (e) => {
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(e.target);
      syncField(e.target, false);
    },
    true
  );

  form.addEventListener(
    "reset",
    () => {
      setTimeout(() => {
        [...form.elements].forEach((el) => {
          dirtyState.delete(el);
          el.classList?.remove("user-invalid-fallback", "user-valid-fallback");
          syncField(el, false);
        });
      });
    },
    true
  );

  /* 4. SOUMISSION (Formspree / endpoint configurable OU fallback mailto:) */
  const feedback = document.getElementById("form-feedback");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const senderName = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "Contact portfolio").trim();
    const message = String(formData.get("message") || "").trim();

    if (hasText(c.formEndpoint)) {
      formData.set("_subject", `[Portfolio] ${subject}`);
      const originalLabel = submitBtn?.textContent || "Envoyer le message →";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Envoi en cours…";
      }
      feedback.hidden = true;
      delete feedback.dataset.state;

      try {
        const res = await fetch(c.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        feedback.hidden = false;
        feedback.dataset.state = "ok";
        feedback.textContent = "Merci ! Votre message a bien été envoyé.";
        announcePolite("Votre message a bien été envoyé.");
      } catch {
        feedback.hidden = false;
        feedback.dataset.state = "error";
        feedback.textContent =
          "L'envoi n'a pas pu aboutir pour le moment. Vous pouvez m'écrire directement à " +
          (c.email || "mon adresse e-mail") +
          ".";
        announcePolite("Erreur lors de l'envoi du formulaire.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
      return;
    }

    // Fallback statique 100 % sans serveur : ouvre le client mail pré-rempli
    if (hasText(c.email)) {
      const body = `De : ${senderName} (${senderEmail})\n\n${message}`;
      const mailto = `mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      feedback.hidden = false;
      feedback.textContent =
        "Ton client de messagerie s'ouvre avec le message pré-rempli. Si rien ne s'ouvre, écris-moi directement à " +
        c.email +
        ".";
      announcePolite("Client de messagerie prêt avec votre message pré-rempli.");
    } else {
      feedback.hidden = false;
      feedback.textContent =
        "Formulaire validé ! Renseigne contact.email (ou contact.formEndpoint) dans js/portfolio-data.js pour activer l'envoi réel.";
      announcePolite("Formulaire validé en mode aperçu.");
    }
  });
})();
