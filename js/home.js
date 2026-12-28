/* ==========================================================================
   HOME.JS — Rendu dynamique de la page d'accueil (index.html)
   Couvre toutes les attentes de la Slide 6 :
   - Présentation de soi (valeurs, personnalité)
   - Parcours de formation et expériences
   - Projet professionnel et post-BUT
   - CV en PDF à télécharger
   - Aperçu des compétences et des 3 réalisations
   ========================================================================== */

(() => {
  const UI = window.PortfolioUI;
  const { DATA, esc, hasText, renderSlot, renderMediaPlaceholder, resolvePath } = UI;

  UI.initShared();
  UI.syncDocumentTitle("Accueil");

  const p = DATA.profile;

  /* 1. HERO */
  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    const namePart = hasText(p.fullName)
      ? esc(p.fullName)
      : `<span class="author-slot-inline">Ton Prénom Nom</span>`;
    const subPart = hasText(p.tagline)
      ? esc(p.tagline)
      : "Développement applicatif, rigueur technique & curiosité terrain.";
    heroTitle.innerHTML = `${namePart}<span class="hero-subtitle-line">${subPart}</span>`;
  }

  const heroIntro = document.getElementById("hero-intro");
  if (heroIntro) {
    heroIntro.innerHTML = renderSlot({
      value: p.aboutParagraphs?.[0] || "",
      label: "Accroche personnelle",
      hint: "2 à 3 phrases directes pour te présenter à un recruteur : qui tu es, ce qui te motive en informatique et ce que tu recherches.",
      dataKey: "profile.aboutParagraphs",
      asParagraphs: true,
    });
  }

  const heroCvBtn = document.getElementById("hero-cv-btn");
  if (heroCvBtn) {
    if (hasText(p.cvPath)) {
      heroCvBtn.href = resolvePath(p.cvPath);
      heroCvBtn.setAttribute("target", "_blank");
      heroCvBtn.setAttribute("rel", "noopener");
      heroCvBtn.setAttribute("download", "");
    } else {
      heroCvBtn.href = "#cv";
    }
  }

  /* Fiche signalétique latérale */
  const portraitBox = document.getElementById("dossier-portrait");
  if (portraitBox) {
    if (hasText(p.photo)) {
      portraitBox.innerHTML = `<img src="${esc(resolvePath(p.photo))}" alt="${esc(
        p.photoAlt || p.fullName || "Portrait"
      )}">`;
    } else if (DATA.config.showAuthorHints) {
      portraitBox.innerHTML = renderMediaPlaceholder(
        "Photo ou avatar personnel",
        "Dépose une image dans assets/images/ puis renseigne profile.photo"
      );
    } else {
      const letters = (hasText(p.monogram) ? p.monogram : "OM").slice(0, 2).split("");
      portraitBox.innerHTML = `
        <div class="dossier-monogram-plate" aria-hidden="true">
          <div class="dossier-monogram-seal">
            <span>${esc(letters[0] || "")}</span>
            <span class="dossier-monogram-divider"></span>
            <span>${esc(letters[1] || "")}</span>
          </div>
          <span class="dossier-monogram-caption">${esc(p.fullName || "Portfolio")}</span>
        </div>
      `;
    }
  }

  const dossierMeta = document.getElementById("dossier-meta");
  if (dossierMeta) {
    const rows = [
      {
        label: "Parcours",
        value: `BUT 2 Informatique · ${DATA.config.trackCode}`,
        fallback: "",
      },
      {
        label: "Domaine visé",
        value: p.focusArea,
        fallback: "profile.focusArea (ex. Dev Web / Logiciel)",
      },
      {
        label: "Disponibilité",
        value: p.availability,
        fallback: "profile.availability (ex. Stage Avril 2026)",
      },
      {
        label: "Localisation",
        value: p.location,
        fallback: "profile.location (ex. Montpellier)",
      },
    ];

    dossierMeta.innerHTML = rows
      .map(
        (r) => `
      <div class="dossier-row">
        <span class="dossier-label">${esc(r.label)}</span>
        <span class="dossier-value">${
          hasText(r.value)
            ? esc(r.value)
            : `<span class="author-slot-inline">${esc(r.fallback)}</span>`
        }</span>
      </div>`
      )
      .join("");
  }

  /* 2. PRÉSENTATION DE SOI & PROJET POST-BUT (Slide 6 Étapes 1 & 3) */
  const aboutContainer = document.getElementById("about-content");
  if (aboutContainer) {
    const extraParagraphs = (p.aboutParagraphs || []).length > 1
      ? p.aboutParagraphs.slice(1)
      : p.aboutParagraphs || [];

    const bioHtml = renderSlot({
      value: extraParagraphs,
      label: "Présentation de soi · Valeurs & personnalité (PPP)",
      hint: "Rédige un paragraphe mettant en avant tes traits de personnalité, ta façon de travailler et les valeurs qui guident tes projets.",
      dataKey: "profile.aboutParagraphs",
    });

    const valuesHtml =
      (p.values || []).filter(hasText).length > 0
        ? `<ul class="tag-list" role="list" style="margin-top: 1.15rem;">
            ${p.values
              .filter(hasText)
              .map((v) => `<li class="tag tag-accent">${esc(v)}</li>`)
              .join("")}
           </ul>`
        : DATA.config.showAuthorHints
        ? `<p class="mono muted" style="margin-top: 0.9rem; font-size: 0.78rem;">+ Optionnel : ajoute 3 à 5 mots-clés de personnalité dans <code>profile.values</code>.</p>`
        : "";

    aboutContainer.innerHTML = bioHtml + valuesHtml;
  }

  const postButContainer = document.getElementById("post-but-content");
  if (postButContainer) {
    const proseHtml = renderSlot({
      value: p.postButParagraphs,
      label: "Projet professionnel & formation post-BUT",
      hint: "Explique ton projet après le BUT : alternance en 3e année, école d'ingénieurs, master ou entrée dans la vie active, et le type de poste visé.",
      dataKey: "profile.postButParagraphs",
    });

    const goalsHtml =
      (p.postButGoals || []).filter(hasText).length > 0
        ? `<ul class="tag-list" role="list" style="margin-top: 1.15rem;">
            ${p.postButGoals
              .filter(hasText)
              .map((g) => `<li class="tag">${esc(g)}</li>`)
              .join("")}
           </ul>`
        : DATA.config.showAuthorHints
        ? `<p class="mono muted" style="margin-top: 0.9rem; font-size: 0.78rem;">+ Optionnel : précise tes pistes post-BUT dans <code>profile.postButGoals</code>.</p>`
        : "";

    postButContainer.innerHTML = proseHtml + goalsHtml;
  }

  /* 3. PARCOURS DE FORMATION & EXPÉRIENCES (Slide 6 Étape 2 + CV Étape 4) */
  const timelineList = document.getElementById("timeline-list");
  if (timelineList) {
    timelineList.innerHTML = DATA.timeline
      .map((item, idx) => {
        const periodHtml = hasText(item.period)
          ? esc(item.period)
          : `<span class="author-slot-inline">Dates</span>`;
        const titleHtml = hasText(item.title)
          ? esc(item.title)
          : `<span class="author-slot-inline">Intitulé formation ou expérience n° ${idx + 1}</span>`;
        const placeHtml = hasText(item.place)
          ? `<p class="timeline-place">${esc(item.place)}</p>`
          : DATA.config.showAuthorHints
          ? `<p class="timeline-place"><span class="author-slot-inline">Établissement / Entreprise</span></p>`
          : "";
        const descHtml = renderSlot({
          value: item.description,
          label: `Détail de l'étape ${idx + 1}`,
          hint: "Présente brièvement cette formation ou expérience et les compétences que tu en as tirées (fiche de l'expérience aux compétences).",
          dataKey: `timeline[${idx}].description`,
          asParagraphs: true,
        });
        const tags = (item.highlights || []).filter(hasText);
        const tagsHtml = tags.length
          ? `<ul class="tag-list" role="list" style="margin-top: 0.35rem;">${tags
              .map((t) => `<li class="tag">${esc(t)}</li>`)
              .join("")}</ul>`
          : "";

        return `
          <article class="timeline-item reveal-on-scroll">
            <div class="timeline-period">
              ${periodHtml}
              <span class="timeline-type">${esc(item.type || "Étape")}</span>
            </div>
            <div class="timeline-body">
              <h3>${titleHtml}</h3>
              ${placeHtml}
              ${descHtml}
              ${tagsHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  const cvBanner = document.getElementById("cv-banner");
  if (cvBanner) {
    const cvReady = hasText(p.cvPath);
    const updatedText = hasText(p.cvUpdatedAt)
      ? p.cvUpdatedAt
      : cvReady
      ? "Document PDF prêt au téléchargement"
      : "Dépose ton fichier PDF dans assets/cv/ puis renseigne profile.cvPath";

    cvBanner.innerHTML = `
      <div class="cv-banner-copy">
        <span class="eyebrow">Curriculum Vitae</span>
        <h3>Consulter ou télécharger mon CV au format PDF</h3>
        <p class="muted">${esc(updatedText)}</p>
      </div>
      <div>
        ${
          cvReady
            ? `<a class="btn btn-accent" href="${esc(resolvePath(p.cvPath))}" target="_blank" rel="noopener" download>
                 Télécharger le CV (PDF) ↓
               </a>`
            : `<span class="author-slot-inline">profile.cvPath non renseigné</span>`
        }
      </div>
    `;
  }

  /* 4. COMPÉTENCES TECHNIQUES & MÉTHODES */
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = DATA.skillGroups
      .map((group, idx) => {
        const items = (group.items || []).filter(hasText);
        const body = items.length
          ? `<ul class="tag-list" role="list">${items
              .map((it) => `<li class="tag">${esc(it)}</li>`)
              .join("")}</ul>`
          : renderSlot({
              value: "",
              label: group.title,
              hint: "Ajoute tes langages, outils ou méthodes dans cette catégorie.",
              dataKey: `skillGroups[${idx}].items`,
            });

        return `
          <article class="skill-card reveal-on-scroll">
            <div class="skill-card-head">
              <h3>${esc(group.title)}</h3>
              <span class="skill-card-num">0${idx + 1}</span>
            </div>
            ${body}
          </article>
        `;
      })
      .join("");
  }

  /* 5. APERÇU DES 3 RÉALISATIONS */
  const teaserGrid = document.getElementById("projects-teaser-grid");
  if (teaserGrid) {
    teaserGrid.innerHTML = DATA.projects
      .map((proj) => {
        const styleVars = `--p-bg: ${proj.theme.bg}; --p-surface: ${proj.theme.surface}; --p-accent: ${proj.theme.accent}; --p-soft: ${proj.theme.soft};`;
        const titleHtml = hasText(proj.title)
          ? esc(proj.title)
          : `Réalisation ${esc(proj.number)} — Titre à compléter`;

        const noMedia = Boolean(proj.hideVisuals);
        const mediaHtml = noMedia
          ? ""
          : `<div class="teaser-media">${
              hasText(proj.coverImage)
                ? `<img src="${esc(resolvePath(proj.coverImage))}" alt="${esc(
                    proj.coverAlt || proj.title || `Aperçu réalisation ${proj.number}`
                  )}">`
                : renderMediaPlaceholder(
                    `Aperçu projet ${proj.number}`,
                    "Ajoute une capture dans assets/images/ via coverImage"
                  )
            }</div>`;

        const summaryHtml = hasText(proj.summary)
          ? `<p class="muted">${esc(proj.summary)}</p>`
          : renderSlot({
              value: "",
              label: `Résumé projet ${proj.number}`,
              hint: "1 à 2 phrases expliquant l'objectif et la valeur de cette réalisation.",
              dataKey: `projects[${Number(proj.number) - 1}].summary`,
            });

        const cliFactsHtml = noMedia
          ? `<div class="teaser-cli-facts">
               ${
                 hasText(proj.duration)
                   ? `<div class="teaser-cli-fact"><span class="teaser-cli-fact-label">Durée</span><span class="teaser-cli-fact-val">${esc(proj.duration)}</span></div>`
                   : ""
               }
               ${
                 hasText(proj.team)
                   ? `<div class="teaser-cli-fact"><span class="teaser-cli-fact-label">Cadre</span><span class="teaser-cli-fact-val">${esc(proj.team)}</span></div>`
                   : ""
               }
               ${
                 hasText(proj.role)
                   ? `<div class="teaser-cli-fact"><span class="teaser-cli-fact-label">Rôle</span><span class="teaser-cli-fact-val">${esc(proj.role)}</span></div>`
                   : ""
               }
             </div>`
          : "";

        const stack = (proj.techStack || []).filter(hasText).slice(0, 4);

        return `
          <article class="teaser-card${noMedia ? " teaser-card-no-media" : ""} reveal-on-scroll" style="${styleVars}">
            ${mediaHtml}
            <div class="teaser-body">
              <div class="teaser-meta">
                <span>N° ${esc(proj.number)}</span>
                <span>${esc(proj.categoryLabel)}</span>
              </div>
              <h3>${titleHtml}</h3>
              ${summaryHtml}
              ${cliFactsHtml}
              ${
                stack.length
                  ? `<ul class="tag-list" role="list">${stack
                      .map((t) => `<li class="tag">${esc(t)}</li>`)
                      .join("")}</ul>`
                  : ""
              }
              <div class="teaser-footer">
                <span class="mono muted" style="font-size: 0.76rem;">${
                  hasText(proj.period) ? esc(proj.period) : "Période à préciser"
                }</span>
                <a class="teaser-link" href="${esc(resolvePath(proj.pageUrl))}">
                  Lire la fiche <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }
})();
