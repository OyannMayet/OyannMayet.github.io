/* ==========================================================================
   REALISATIONS.JS — Vitrine des 3 réalisations (realisations.html)
   Architecture inspirée d'Ilan Ouamrouche :
   - Barre d'accès rapide par catégorie (Académique, Événement, Personnel/Pro)
   - Bandes thématiques pleine largeur avec identité visuelle propre par projet
   - Aperçu cliquable en lightbox + lien direct vers la page dédiée du projet
   ========================================================================== */

(() => {
  const UI = window.PortfolioUI;
  const { DATA, esc, hasText, renderSlot, renderMediaPlaceholder, resolvePath } = UI;

  UI.initShared();
  UI.syncDocumentTitle("Réalisations");

  const projects = DATA.projects || [];
  const categories = [
    { id: "all", label: "Toutes les réalisations" },
    { id: "academique", label: "Académique · SAÉ" },
    { id: "evenement", label: "Événement · Jam / Nuit" },
    { id: "personnel", label: "Personnel / Pro" },
  ];

  const filterBar = document.getElementById("filter-pills");
  const bandsRoot = document.getElementById("project-bands");
  const countLive = document.getElementById("filter-status");

  let activeCat = "all";

  function renderFilters() {
    if (!filterBar) return;
    const distinctCats = new Set(projects.map((p) => p.category));

    // Si toutes les réalisations partagent la même catégorie, afficher un accès rapide direct par projet
    if (distinctCats.size <= 1) {
      filterBar.setAttribute("aria-label", "Accès rapide aux réalisations");
      filterBar.innerHTML = projects
        .map((proj) => {
          const shortTitle = hasText(proj.title)
            ? proj.title.split("—")[0].split("(")[0].trim()
            : `Réalisation ${proj.number}`;
          return `<a class="filter-btn" href="#${esc(proj.id)}" style="text-decoration: none;">
            <span class="filter-count">${esc(proj.number)}</span>
            <span>${esc(shortTitle)}</span>
          </a>`;
        })
        .join("");
      return;
    }

    const visibleCategories = categories.filter(
      (cat) => cat.id === "all" || projects.some((p) => p.category === cat.id)
    );
    filterBar.innerHTML = visibleCategories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? projects.length
            : projects.filter((p) => p.category === cat.id).length;
        return `
          <button
            type="button"
            class="filter-btn"
            data-cat="${esc(cat.id)}"
            aria-pressed="${cat.id === activeCat ? "true" : "false"}"
          >
            <span>${esc(cat.label)}</span>
            <span class="filter-count">(${count})</span>
          </button>
        `;
      })
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        filterBar.querySelectorAll(".filter-btn").forEach((b) => {
          b.setAttribute("aria-pressed", b.dataset.cat === activeCat ? "true" : "false");
        });
        applyFilter();
      });
    });
  }

  function renderBands() {
    if (!bandsRoot) return;
    bandsRoot.innerHTML = projects
      .map((proj, index) => {
        const styleVars = [
          `--p-bg: ${proj.theme.bg}`,
          `--p-surface: ${proj.theme.surface}`,
          `--p-accent: ${proj.theme.accent}`,
          `--p-soft: ${proj.theme.soft}`,
        ].join("; ");

        const title = hasText(proj.title)
          ? esc(proj.title)
          : `Réalisation ${esc(proj.number)} — Titre à compléter`;

        const summaryHtml = renderSlot({
          value: proj.summary,
          label: "Présentation rapide",
          hint: "Résume le projet en 2 phrases : le problème résolu, le contexte et ce qui le rend marquant.",
          dataKey: `projects[${index}].summary`,
          asParagraphs: true,
        });

        const contextHtml = renderSlot({
          value: proj.context,
          label: "Contexte & enjeux",
          hint: "Commande académique, thème de l'événement ou besoin personnel, contraintes principales.",
          dataKey: `projects[${index}].context`,
          asParagraphs: true,
        });

        const contribHtml = renderSlot({
          value: proj.personalContribution,
          label: "Ma contribution",
          hint: "Ce que tu as conçu, codé ou piloté personnellement dans cette réalisation.",
          dataKey: `projects[${index}].personalContribution`,
          asParagraphs: true,
        });

        const stack = (proj.techStack || []).filter(hasText);
        const stackHtml = stack.length
          ? `<ul class="tag-list" role="list" style="margin-top: 1.1rem;">${stack
              .map((t) => `<li class="tag">${esc(t)}</li>`)
              .join("")}</ul>`
          : "";

        const rightPanelHtml = proj.hideVisuals
          ? `
            <div class="cli-spec-card">
              <div class="cli-spec-head">
                <span>Application terminal · Sans interface graphique</span>
                <span>N° ${esc(proj.number)}</span>
              </div>
              <ul class="cli-spec-list" role="list">
                ${(proj.textProofs || [])
                  .map(
                    (tp) => `
                  <li class="cli-spec-item">
                    <span class="cli-spec-tag">${esc(tp.tag)}</span>
                    <span class="cli-spec-title">${esc(tp.title)}</span>
                    <span class="cli-spec-desc">${esc(tp.detail)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
          `
          : `
            <div class="project-band-media-frame">
              ${
                hasText(proj.coverImage)
                  ? `
                    <button
                      type="button"
                      class="project-band-media-btn"
                      data-lightbox-src="${esc(proj.coverImage)}"
                      data-lightbox-title="${esc(proj.title || `Réalisation ${proj.number}`)}"
                      data-lightbox-alt="${esc(proj.coverAlt || proj.title || "")}"
                      data-lightbox-caption="${esc(proj.coverCaption || "")}"
                      aria-label="Agrandir l'aperçu de ${esc(proj.title || `la réalisation ${proj.number}`)}"
                    >
                      <img src="${esc(resolvePath(proj.coverImage))}" alt="${esc(
                        proj.coverAlt || proj.title || `Aperçu de la réalisation ${proj.number}`
                      )}">
                      <span class="media-zoom-badge" aria-hidden="true">Agrandir ⤢</span>
                    </button>
                    ${
                      hasText(proj.coverCaption)
                        ? `<p class="project-band-caption">${esc(proj.coverCaption)}</p>`
                        : ""
                    }
                  `
                  : renderMediaPlaceholder(
                      `Visuel principal · Projet ${proj.number}`,
                      `Ajoute une capture d'écran ou un GIF dans assets/images/ puis renseigne projects[${index}].coverImage.`
                    )
              }
            </div>
          `;

        const extLinks = [];
        if (hasText(proj.links?.demo)) {
          extLinks.push(
            `<a class="btn" href="${esc(proj.links.demo)}" target="_blank" rel="noopener">Voir la démo ↗</a>`
          );
        }
        if (hasText(proj.links?.repo)) {
          extLinks.push(
            `<a class="btn" href="${esc(proj.links.repo)}" target="_blank" rel="noopener">Code source ↗</a>`
          );
        }

        return `
          <section
            class="project-band"
            id="${esc(proj.id)}"
            data-category="${esc(proj.category)}"
            style="${styleVars}"
          >
            <div class="container project-band-grid">
              <div>
                <div class="project-band-header">
                  <span class="project-num">N° ${esc(proj.number)}</span>
                  <span class="project-cat-badge">${esc(proj.categoryLabel)}</span>
                  ${
                    hasText(proj.period)
                      ? `<span class="mono muted" style="font-size: 0.78rem;">${esc(proj.period)}</span>`
                      : ""
                  }
                </div>

                <h2 class="project-band-title">${title}</h2>
                ${summaryHtml}

                <div class="project-band-card">
                  <div>
                    <h3 style="font-size: 1.05rem; margin-bottom: 0.35rem;">Contexte</h3>
                    ${contextHtml}
                  </div>
                  <div>
                    <h3 style="font-size: 1.05rem; margin-bottom: 0.35rem;">Contribution personnelle</h3>
                    ${contribHtml}
                  </div>
                </div>

                ${stackHtml}

                <div class="project-band-actions">
                  <a class="btn btn-project" href="${esc(resolvePath(proj.pageUrl))}">
                    ${proj.hideVisuals ? "Lire l'analyse complète →" : "Lire la page complète &amp; preuves →"}
                  </a>
                  ${extLinks.join("")}
                </div>
              </div>

              <div>
                ${rightPanelHtml}

                <div class="project-band-facts">
                  <div class="fact-box">
                    <span class="fact-label">Durée</span>
                    <span class="fact-value">${
                      hasText(proj.duration)
                        ? esc(proj.duration)
                        : `<span class="author-slot-inline">À préciser</span>`
                    }</span>
                  </div>
                  <div class="fact-box">
                    <span class="fact-label">Équipe</span>
                    <span class="fact-value">${
                      hasText(proj.team)
                        ? esc(proj.team)
                        : `<span class="author-slot-inline">Solo / Équipe</span>`
                    }</span>
                  </div>
                  <div class="fact-box">
                    <span class="fact-label">Rôle</span>
                    <span class="fact-value">${
                      hasText(proj.role)
                        ? esc(proj.role)
                        : `<span class="author-slot-inline">Ton rôle</span>`
                    }</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        `;
      })
      .join("");
  }

  function applyFilter() {
    if (!bandsRoot) return;
    let visibleCount = 0;
    bandsRoot.querySelectorAll(".project-band").forEach((band) => {
      const match = activeCat === "all" || band.dataset.category === activeCat;
      band.hidden = !match;
      if (match) visibleCount += 1;
    });
    if (countLive) {
      countLive.textContent = `${visibleCount} réalisation${visibleCount > 1 ? "s" : ""} affichée${
        visibleCount > 1 ? "s" : ""
      }`;
    }
  }

  renderFilters();
  renderBands();
  applyFilter();
})();
