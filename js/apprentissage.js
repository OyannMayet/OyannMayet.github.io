/* ==========================================================================
   APPRENTISSAGE.JS — Page « Portfolio d'apprentissage » (Évalué au S4)
   Parcours RACDV : 3 compétences Niveau 2 (Administrer, Gérer, Conduire)
   Accordéons <details> natifs + Expand/Collapse All conforme Modern Web Guidance
   ========================================================================== */

(() => {
  const UI = window.PortfolioUI;
  const { DATA, esc, hasText, renderSlot, resolvePath } = UI;

  UI.initShared();
  UI.syncDocumentTitle("Portfolio d'apprentissage");

  const lp = DATA.learningPortfolio;
  const projectMap = new Map((DATA.projects || []).map((p) => [p.id, p]));

  const STATUS_LABELS = {
    "": "À compléter",
    "en-cours": "En cours d'acquisition",
    acquis: "Acquis",
    maitrise: "Maîtrisé",
  };

  /* 1. INTRODUCTION OPTIONNELLE */
  const introBox = document.getElementById("learning-intro-note");
  if (introBox) {
    introBox.innerHTML = renderSlot({
      value: lp.introNote,
      label: "Note réflexive d'introduction (optionnel)",
      hint: "Explique en quelques lignes ta démarche pour documenter et justifier l'acquisition de tes 3 compétences Niveau 2 du parcours RACDV.",
      dataKey: "learningPortfolio.introNote",
      asParagraphs: true,
    });
  }

  /* 2. MATRICE VISUELLE DU PARCOURS RACDV (Slide 14) */
  const matrixEl = document.getElementById("racdv-matrix");
  if (matrixEl) {
    const colorVars = {
      C3: "--c-accent: var(--but-admin-accent); --c-bar: var(--but-admin-bar); --c-bg: var(--but-admin-bg);",
      C4: "--c-accent: var(--but-gerer-accent); --c-bar: var(--but-gerer-bar); --c-bg: var(--but-gerer-bg);",
      C5: "--c-accent: var(--but-conduire-accent); --c-bar: var(--but-conduire-bar); --c-bg: var(--but-conduire-bg);",
    };

    matrixEl.innerHTML = lp.racdvOverview
      .map((c) => {
        const cls = c.documentedHere ? "matrix-col is-n2-target" : "matrix-col is-n3-muted";
        const style = colorVars[c.code] || "";
        const badge = c.documentedHere
          ? "S'arrête au Niveau 2 · Documentée ci-dessous"
          : "Poursuivie jusqu'au Niveau 3";

        const inner = `
          <span class="matrix-col-lvl">${esc(c.code)} · Max Niv. ${c.maxLevel}</span>
          <span class="matrix-col-name">${esc(c.name)}</span>
          <span style="font-size: 0.78rem; color: var(--ink-muted); line-height: 1.4;">${esc(badge)}</span>
        `;

        return c.anchor
          ? `<a class="${cls}" style="${style} text-decoration: none;" href="${esc(c.anchor)}">${inner}</a>`
          : `<div class="${cls}" style="${style}">${inner}</div>`;
      })
      .join("");
  }

  /* 3. CALCUL DE PROGRESSION DE REMPLISSAGE */
  let totalItems = 0;
  let filledItems = 0;
  lp.competences.forEach((comp) => {
    [...comp.composantesEssentielles, ...comp.apprentissagesCritiques].forEach((item) => {
      totalItems += 1;
      if (hasText(item.analysis)) filledItems += 1;
    });
  });

  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar-fill");
  if (progressText) {
    progressText.textContent = `${filledItems} / ${totalItems} éléments argumentés`;
  }
  if (progressBar) {
    const pct = totalItems ? Math.round((filledItems / totalItems) * 100) : 0;
    progressBar.style.inlineSize = `${pct}%`;
  }

  /* 4. RENDU D'UN ITEM CE OU AC EN <details> NATIF (sans heading dans <summary>) */
  function renderItemDetails(compIndex, listKey, item, itemIndex) {
    const statusKey = item.status || "";
    const statusText = STATUS_LABELS[statusKey] || item.status;

    const analysisHtml = renderSlot({
      value: item.analysis,
      label: `Argumentation · ${item.code}`,
      hint: "Explique dans quelles situations (SAÉ, projets, TP, stage) tu as travaillé ou validé cet élément, et porte un regard critique sur ta progression.",
      dataKey: `learningPortfolio.competences[${compIndex}].${listKey}[${itemIndex}].analysis`,
      asParagraphs: true,
    });

    const relatedLinks = (item.relatedProjects || [])
      .map((pid) => projectMap.get(pid))
      .filter(Boolean)
      .map(
        (proj) =>
          `<a class="btn btn-sm" href="${esc(resolvePath(proj.pageUrl))}">Projet ${esc(proj.number)}${
            hasText(proj.title) ? ` · ${esc(proj.title)}` : ""
          } →</a>`
      );

    const traceLinks = (item.traces || [])
      .filter((t) => hasText(t.label) || hasText(t.image) || hasText(t.url))
      .map((t) => {
        if (hasText(t.image)) {
          return `<button
            type="button"
            class="btn btn-sm"
            data-lightbox-src="${esc(t.image)}"
            data-lightbox-title="${esc(t.label || item.code)}"
            data-lightbox-caption="${esc(t.note || "")}"
          >Voir la trace : ${esc(t.label || "Aperçu")} ⤢</button>`;
        }
        if (hasText(t.url)) {
          return `<a class="btn btn-sm" href="${esc(t.url)}" target="_blank" rel="noopener">${esc(
            t.label || "Consulter la trace"
          )} ↗</a>`;
        }
        return `<span class="tag">${esc(t.label)}${hasText(t.note) ? ` — ${esc(t.note)}` : ""}</span>`;
      });

    const proofRow =
      relatedLinks.length || traceLinks.length
        ? `<div>
             <p class="dossier-label" style="margin-bottom: 0.45rem;">Preuves &amp; projets associés</p>
             <div class="trace-links">${[...relatedLinks, ...traceLinks].join("")}</div>
           </div>`
        : DATA.config.showAuthorHints
        ? `<p class="mono muted" style="font-size: 0.76rem;">Associe un projet (<code>relatedProjects: ["projet-1"]</code>) ou des traces dans <code>traces: []</code>.</p>`
        : "";

    return `
      <details>
        <summary>
          <span class="summary-code">${esc(item.code)}</span>
          <span class="summary-label">${esc(item.label)}</span>
          <span class="status-pill" data-status="${esc(statusKey)}">${esc(statusText)}</span>
        </summary>
        <div class="accordion-panel">
          ${analysisHtml}
          ${proofRow}
        </div>
      </details>
    `;
  }

  /* 5. RENDU DES 3 COMPÉTENCES NIVEAU 2 (Administrer, Gérer, Conduire) */
  const compRoot = document.getElementById("competences-root");
  if (compRoot) {
    compRoot.innerHTML = lp.competences
      .map((comp, cIdx) => {
        const ceAccordionId = `accordion-ce-${comp.id}`;
        const acAccordionId = `accordion-ac-${comp.id}`;

        const summaryHtml = hasText(comp.summaryReflection)
          ? `<div style="padding-bottom: 0.5rem; border-bottom: 1px solid var(--rule);">
               <p>${esc(comp.summaryReflection)}</p>
             </div>`
          : "";

        return `
          <article class="competence-block" id="comp-${esc(comp.id)}" data-comp="${esc(comp.id)}">
            <header class="competence-banner">
              <div class="competence-banner-copy">
                <span class="competence-code">${esc(comp.code)}</span>
                <h2>${esc(comp.name)}</h2>
                <p style="font-size: 1.05rem; color: var(--ink-soft);">${esc(comp.levelTitle)}</p>
              </div>
              <span class="mono" style="font-size: 0.78rem; color: var(--c-accent);">
                ${comp.composantesEssentielles.length} CE · ${comp.apprentissagesCritiques.length} AC
              </span>
            </header>

            <div class="competence-body">
              ${summaryHtml}

              <section aria-labelledby="heading-ce-${esc(comp.id)}">
                <div class="accordion-group-head">
                  <h3 id="heading-ce-${esc(comp.id)}">Composantes essentielles (CE)</h3>
                  <button
                    type="button"
                    class="btn btn-sm"
                    commandfor="${esc(ceAccordionId)}"
                    command="--toggle-all"
                    aria-expanded="false"
                  >
                    <span class="expand-label">Tout déplier</span>
                    <span class="collapse-label">Tout replier</span>
                  </button>
                </div>
                <div class="accordion" id="${esc(ceAccordionId)}">
                  ${comp.composantesEssentielles
                    .map((ce, idx) => renderItemDetails(cIdx, "composantesEssentielles", ce, idx))
                    .join("")}
                </div>
              </section>

              <section aria-labelledby="heading-ac-${esc(comp.id)}">
                <div class="accordion-group-head">
                  <h3 id="heading-ac-${esc(comp.id)}">Apprentissages critiques — Niveau 2 (AC)</h3>
                  <button
                    type="button"
                    class="btn btn-sm"
                    commandfor="${esc(acAccordionId)}"
                    command="--toggle-all"
                    aria-expanded="false"
                  >
                    <span class="expand-label">Tout déplier</span>
                    <span class="collapse-label">Tout replier</span>
                  </button>
                </div>
                <div class="accordion" id="${esc(acAccordionId)}">
                  ${comp.apprentissagesCritiques
                    .map((ac, idx) => renderItemDetails(cIdx, "apprentissagesCritiques", ac, idx))
                    .join("")}
                </div>
              </section>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* 6. GESTION ACCESSIBLE EXPAND / COLLAPSE ALL
     Utilise Invoker Commands (`commandfor` / `command`) + fallback click
     quand `commandForElement` n'est pas supporté (Modern Web Guidance) */
  function toggleAccordionGroup(accordion, sourceBtn) {
    const expand = sourceBtn.getAttribute("aria-expanded") !== "true";
    for (const details of accordion.querySelectorAll(":scope > details")) {
      details.open = expand;
    }
    sourceBtn.setAttribute("aria-expanded", String(expand));
  }

  if (Object.hasOwn(HTMLButtonElement.prototype, "commandForElement")) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command !== "--toggle-all") return;
        toggleAccordionGroup(event.target, event.source);
      },
      { capture: true }
    );
  } else {
    document.addEventListener("click", (event) => {
      const btn = event.target.closest('[command="--toggle-all"]');
      if (!btn) return;
      const targetId = btn.getAttribute("commandfor");
      const accordion = targetId ? document.getElementById(targetId) : null;
      if (accordion) toggleAccordionGroup(accordion, btn);
    });
  }

  // Synchronise aria-expanded lorsque l'utilisateur ouvre/ferme un item individuel
  document.addEventListener(
    "toggle",
    (event) => {
      if (!event.target.matches(".accordion > details")) return;
      const accordion = event.target.parentElement;
      const btn = document.querySelector(`[commandfor="${CSS.escape(accordion.id)}"][command="--toggle-all"]`);
      if (!btn) return;
      const items = accordion.querySelectorAll(":scope > details");
      const allOpen = Array.prototype.every.call(items, (d) => d.open);
      btn.setAttribute("aria-expanded", String(allOpen));
    },
    { capture: true }
  );
})();
