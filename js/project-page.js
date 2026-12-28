/* ==========================================================================
   PROJECT-PAGE.JS — Moteur des 3 pages dédiées (projets/projet-1..3.html)
   Conforme Slide 9 & Grille d'évaluation :
   1. Contexte & contraintes (commande, durée, équipe ou solo)
   2. Méthodes de travail & contribution personnelle claire
   3. Résultats obtenus avec preuves commentées (images/GIFs en lightbox + vidéo)
   4. Compétences travaillées (techniques ET humaines + liens BUT)
   5. Bilan & recul critique
   ========================================================================== */

(() => {
  const UI = window.PortfolioUI;
  const { DATA, esc, hasText, renderSlot, renderMediaPlaceholder, resolvePath } = UI;

  UI.initShared();

  const projectId = document.body.dataset.projectId;
  const projects = DATA.projects || [];
  const index = projects.findIndex((p) => p.id === projectId);
  const proj = projects[index];

  if (!proj) return;

  const titleDisplay = hasText(proj.title)
    ? proj.title
    : `Réalisation ${proj.number} — Titre à compléter`;

  UI.syncDocumentTitle(titleDisplay);

  // Applique la palette thématique du projet sur le hero et le layout
  const hero = document.getElementById("project-hero");
  const mainContainer = document.getElementById("project-main-wrap");
  const setThemeVars = (el) => {
    if (!el) return;
    el.style.setProperty("--p-bg", proj.theme.bg);
    el.style.setProperty("--p-surface", proj.theme.surface);
    el.style.setProperty("--p-accent", proj.theme.accent);
    el.style.setProperty("--p-soft", proj.theme.soft);
  };
  setThemeVars(hero);
  setThemeVars(mainContainer);

  /* EN-TÊTE THÉMATIQUE DU PROJET */
  if (hero) {
    const extButtons = [];
    if (hasText(proj.links?.demo)) {
      extButtons.push(
        `<a class="btn btn-project" href="${esc(proj.links.demo)}" target="_blank" rel="noopener">Tester / Voir la démo ↗</a>`
      );
    }
    if (hasText(proj.links?.repo)) {
      extButtons.push(
        `<a class="btn" href="${esc(proj.links.repo)}" target="_blank" rel="noopener">Code source (Git) ↗</a>`
      );
    }
    if (hasText(proj.links?.doc)) {
      extButtons.push(
        `<a class="btn" href="${esc(proj.links.doc)}" target="_blank" rel="noopener">Documentation / Rapport ↗</a>`
      );
    }

    hero.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Fil d'Ariane">
          <a href="${esc(resolvePath("index.html"))}">Accueil</a>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <a href="${esc(resolvePath("realisations.html"))}">Réalisations</a>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <span aria-current="page">Réalisation ${esc(proj.number)}</span>
        </nav>

        <div class="project-band-header" style="margin-top: 1rem;">
          <span class="project-num">Réalisation N° ${esc(proj.number)}</span>
          <span class="project-cat-badge">${esc(proj.categoryLabel)}</span>
        </div>

        <h1 id="contenu-principal" tabindex="-1" style="margin-bottom: 1rem;">${esc(titleDisplay)}</h1>

        <div class="section-lead">
          ${renderSlot({
            value: proj.summary,
            label: "Résumé du projet",
            hint: "Présente en 2 phrases l'objectif du projet et le résultat obtenu.",
            dataKey: `projects[${index}].summary`,
            asParagraphs: true,
          })}
        </div>

        ${
          extButtons.length
            ? `<div class="project-band-actions">${extButtons.join("")}</div>`
            : DATA.config.showAuthorHints
            ? `<p class="mono muted" style="margin-top: 1rem; font-size: 0.78rem;">Liens GitHub / démo / rapport configurables dans <code>projects[${index}].links</code>.</p>`
            : ""
        }

        <dl class="project-hero-meta">
          <div class="fact-box">
            <dt class="fact-label">Période</dt>
            <dd class="fact-value" style="margin: 0;">${
              hasText(proj.period) ? esc(proj.period) : `<span class="author-slot-inline">À préciser</span>`
            }</dd>
          </div>
          <div class="fact-box">
            <dt class="fact-label">Durée</dt>
            <dd class="fact-value" style="margin: 0;">${
              hasText(proj.duration) ? esc(proj.duration) : `<span class="author-slot-inline">À préciser</span>`
            }</dd>
          </div>
          <div class="fact-box">
            <dt class="fact-label">Cadre / Équipe</dt>
            <dd class="fact-value" style="margin: 0;">${
              hasText(proj.team) ? esc(proj.team) : `<span class="author-slot-inline">Solo ou équipe</span>`
            }</dd>
          </div>
          <div class="fact-box">
            <dt class="fact-label">Mon rôle</dt>
            <dd class="fact-value" style="margin: 0;">${
              hasText(proj.role) ? esc(proj.role) : `<span class="author-slot-inline">Rôle tenu</span>`
            }</dd>
          </div>
        </dl>
      </div>
    `;
  }

  /* CORPS DE L'ARTICLE (5 CHAPITRES STRUCTURÉS) */
  const article = document.getElementById("project-article");
  if (article) {
    // 1. Contexte & Contraintes
    const constraints = (proj.constraints || []).filter(hasText);
    const constraintsHtml = constraints.length
      ? `<div>
           <h3 style="font-size: 1.15rem; margin-bottom: 0.55rem;">Contraintes principales</h3>
           <ul>${constraints.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
         </div>`
      : DATA.config.showAuthorHints
      ? renderSlot({
          value: "",
          label: "Contraintes du projet",
          hint: "Liste 2 à 4 contraintes clés : cahier des charges, technologies imposées, délai serré, travail à distance…",
          dataKey: `projects[${index}].constraints`,
        })
      : "";

    // 2. Méthodes & Contribution personnelle
    const methodHtml = renderSlot({
      value: proj.methodology,
      label: "Méthodes de travail",
      hint: "Organisation adoptée (Agile/Scrum, Trello/GitLab, revue de code, maquettage, tests) et étapes majeures.",
      dataKey: `projects[${index}].methodology`,
      asParagraphs: true,
    });

    const contribHtml = renderSlot({
      value: proj.personalContribution,
      label: "Contribution personnelle (obligatoire en équipe)",
      hint: "Explique précisément ce que TU as réalisé : modules codés, conception BDD, interface, tests, coordination…",
      dataKey: `projects[${index}].personalContribution`,
      asParagraphs: true,
    });

    // 3. Résultats & Preuves commentées
    const resultsHtml = renderSlot({
      value: proj.resultsSummary,
      label: "Résultats obtenus",
      hint: "Bilan factuel du livrable final : fonctionnalités opérationnelles, performances, retours du client ou du jury.",
      dataKey: `projects[${index}].resultsSummary`,
      asParagraphs: true,
    });

    const proofsBlockHtml = proj.hideVisuals
      ? `<div class="text-proof-grid">
           ${(proj.textProofs || [])
             .map(
               (tp) => `
             <div class="text-proof-card">
               <span class="cli-spec-tag">${esc(tp.tag)}</span>
               <h3 style="font-size: 1.15rem;">${esc(tp.title)}</h3>
               <p class="muted" style="font-size: 0.94rem;">${esc(tp.detail)}</p>
             </div>`
             )
             .join("")}
         </div>`
      : `<div class="proof-grid">${(proj.proofs || [])
          .map((proof, pIdx) => {
            const hasImg = hasText(proof.src);
            const mediaPart = hasImg
              ? `<button
                   type="button"
                   class="proof-trigger"
                   data-lightbox-src="${esc(proof.src)}"
                   data-lightbox-title="${esc(proof.title || `Preuve ${pIdx + 1}`)}"
                   data-lightbox-alt="${esc(proof.alt || proof.title || "")}"
                   data-lightbox-caption="${esc(proof.comment || "")}"
                   aria-label="Agrandir : ${esc(proof.title || `Preuve ${pIdx + 1}`)}"
                 >
                   <img src="${esc(resolvePath(proof.src))}" alt="${esc(
                     proof.alt || proof.title || `Trace ${pIdx + 1}`
                   )}">
                   <span class="media-zoom-badge" aria-hidden="true">Agrandir ⤢</span>
                 </button>`
              : renderMediaPlaceholder(
                  proof.title || `Trace n° ${pIdx + 1}`,
                  `Capture d'écran, GIF ou schéma à déposer dans assets/images/ (projects[${index}].proofs[${pIdx}].src)`
                );

            const commentPart = renderSlot({
              value: proof.comment,
              label: `Commentaire de la trace n° ${pIdx + 1}`,
              hint: "Commente ce que prouve cette capture/trace (la grille exige une trace pertinente ET commentée).",
              dataKey: `projects[${index}].proofs[${pIdx}].comment`,
            });

            return `
              <figure class="proof-figure">
                ${mediaPart}
                <figcaption class="proof-caption">
                  <span class="proof-caption-title">${esc(proof.title || `Trace n° ${pIdx + 1}`)}</span>
                  <div>${commentPart}</div>
                </figcaption>
              </figure>
            `;
          })
          .join("")}</div>`;

    const videoHtml = hasText(proj.videoEmbedUrl)
      ? `<div class="proof-video-wrap">
           <iframe
             src="${esc(proj.videoEmbedUrl)}"
             title="${esc(proj.videoTitle || `Vidéo de démonstration — ${titleDisplay}`)}"
             loading="lazy"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
             allowfullscreen
           ></iframe>
         </div>`
      : "";

    // 4. Compétences travaillées (Techniques + Humaines + BUT)
    const techList = (proj.technicalSkills || []).filter(hasText);
    const humanList = (proj.humanSkills || []).filter(hasText);
    const stackList = (proj.techStack || []).filter(hasText);
    const butList = (proj.butCompetences || []).filter(hasText);

    const techBlock = techList.length
      ? `<ul>${techList.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`
      : renderSlot({
          value: "",
          label: "Compétences techniques mobilisées",
          hint: "Sois précis : architecture, requêtes SQL, tests, sécurité, ergonomie, déploiement…",
          dataKey: `projects[${index}].technicalSkills`,
        });

    const humanBlock = humanList.length
      ? `<ul>${humanList.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`
      : renderSlot({
          value: "",
          label: "Apprentissages humains & collaboratifs",
          hint: "Communication d'équipe, gestion du stress ou des délais, posture face à un commanditaire, autonomie…",
          dataKey: `projects[${index}].humanSkills`,
        });

    // 5. Bilan & Recul critique
    const retroHtml = renderSlot({
      value: proj.retrospective,
      label: "Bilan & regard critique",
      hint: "Ce dont tu es le plus fier, une difficulté rencontrée et comment tu l'as dépassée, et ce que tu ferais différemment aujourd'hui.",
      dataKey: `projects[${index}].retrospective`,
      asParagraphs: true,
    });

    article.innerHTML = `
      <section class="project-chapter" id="contexte">
        <span class="section-index">01 · Contexte</span>
        <h2>Contexte &amp; contraintes du projet</h2>
        ${renderSlot({
          value: proj.context,
          label: "Contexte de la réalisation",
          hint: "Commande académique (SAÉ), événement (CGJ, Nuit de l'info) ou initiative personnelle : présente le besoin initial et les objectifs.",
          dataKey: `projects[${index}].context`,
          asParagraphs: true,
        })}
        ${constraintsHtml}
      </section>

      <section class="project-chapter" id="methode">
        <span class="section-index">02 · Démarche</span>
        <h2>Méthodes de travail &amp; contribution personnelle</h2>
        ${methodHtml}
        <div class="contribution-callout">
          <h3>Ma contribution personnelle</h3>
          ${contribHtml}
        </div>
      </section>

      <section class="project-chapter" id="preuves">
        <span class="section-index">03 · ${proj.hideVisuals ? "Livrables &amp; Architecture" : "Preuves"}</span>
        <h2>${
          proj.hideVisuals
            ? "Résultats obtenus &amp; points techniques clés"
            : "Résultats obtenus &amp; traces commentées"
        }</h2>
        ${resultsHtml}
        ${proofsBlockHtml}
        ${videoHtml}
      </section>

      <section class="project-chapter" id="competences">
        <span class="section-index">04 · Apprentissages</span>
        <h2>Compétences travaillées (techniques &amp; humaines)</h2>
        ${
          stackList.length
            ? `<div>
                 <p class="dossier-label" style="margin-bottom: 0.45rem;">Technologies &amp; outils</p>
                 <ul class="tag-list" role="list">${stackList
                   .map((t) => `<li class="tag">${esc(t)}</li>`)
                   .join("")}</ul>
               </div>`
            : ""
        }
        <div class="editorial-split editorial-split-ruled">
          <div>
            <h3 style="margin-bottom: 0.65rem;">Savoir-faire techniques</h3>
            ${techBlock}
          </div>
          <div>
            <h3 style="margin-bottom: 0.65rem;">Apprentissages humains</h3>
            ${humanBlock}
          </div>
        </div>
        ${
          butList.length
            ? `<div style="margin-top: 0.5rem;">
                 <p class="dossier-label" style="margin-bottom: 0.45rem;">Lien avec le référentiel BUT Informatique</p>
                 <ul class="tag-list" role="list">${butList
                   .map((c) => `<li class="tag tag-accent">${esc(c)}</li>`)
                   .join("")}</ul>
               </div>`
            : ""
        }
      </section>

      <section class="project-chapter" id="bilan">
        <span class="section-index">05 · Recul critique</span>
        <h2>Bilan personnel &amp; perspectives</h2>
        ${retroHtml}
      </section>
    `;
  }

  /* NAVIGATION PRÉCÉDENT / SUIVANT */
  const pager = document.getElementById("project-pager");
  if (pager) {
    const prev = projects[index - 1];
    const next = projects[index + 1];

    pager.innerHTML = `
      <div>
        ${
          prev
            ? `<a class="btn" href="${esc(resolvePath(prev.pageUrl))}">← Projet ${esc(prev.number)}</a>`
            : ""
        }
      </div>
      <a class="btn" href="${esc(resolvePath("realisations.html"))}">Toutes les réalisations</a>
      <div class="project-pager-next">
        ${
          next
            ? `<a class="btn btn-primary" href="${esc(resolvePath(next.pageUrl))}">Projet ${esc(next.number)} →</a>`
            : `<a class="btn btn-primary" href="${esc(resolvePath("apprentissage.html"))}">Portfolio d'apprentissage →</a>`
        }
      </div>
    `;
  }
})();
