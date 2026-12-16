// Página de detalhe de uma build do PoE 2 (build.html?id=...).

(function () {
  const id = new URLSearchParams(location.search).get("id");
  const build = (window.POE2_BUILDS || []).find((b) => b.id === id);
  const root = document.getElementById("build-root");

  if (!build) {
    root.innerHTML = `
      <div class="empty-state">
        Build não encontrada. <a href="index.html">Voltar para a lista de builds</a>.
      </div>`;
    return;
  }

  // Garante que campos de lista omitidos não quebrem a página
  ["pros", "cons", "skills", "ascendancyOrder", "gear", "leveling", "changelog", "tags", "passiveTrees", "treeStages", "questRewards", "endgame", "sources"]
    .forEach((key) => { if (!Array.isArray(build[key])) build[key] = []; });

  const endgameGuide = build.endgameGuide;
  const treeConfig = window.POE2_PASSIVE_BUILDS?.[build.id];
  const interactiveTree = treeConfig && window.mountPoe2PassiveTree;
  const interactiveLeveling = build.id === "shadow-infiltrator-fubgun-1-0" && window.mountPoe2Leveling;

  document.title = `${build.name} — Exile Builds`;
  const soon = `<p class="placeholder">Conteúdo em breve.</p>`;
  const list = (items) => items.map((i) => `<li>${escapeHtml(i)}</li>`).join("");

  const externalLink = ({ label, url }) =>
    `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;

  const renderGems = (groups) => `<div class="gem-grid">${groups.map((group) => `
    <div class="gem-group">
      <h4>${renderPoe2GemLabel(group.name)}</h4>
      ${group.purpose ? `<p class="gem-purpose">${escapeHtml(group.purpose)}</p>` : ""}
      ${group.gems?.length ? `<ul class="gem-support-list">${group.gems.map(name =>
        `<li>${renderPoe2GemLabel(name, true)}</li>`).join("")}</ul>` : "<p>Sem suportes nesta etapa.</p>"}
    </div>`).join("")}</div>`;


  const renderGear = (items) => `<table class="data">
    <thead><tr><th scope="col">Slot</th><th scope="col">Item</th><th scope="col">Notas</th></tr></thead>
    <tbody>${items.map(({ slot, item, notes }) => `
      <tr><td>${escapeHtml(slot)}</td><td>${escapeHtml(item)}</td><td>${escapeHtml(notes)}</td></tr>`).join("")}</tbody>
  </table>`;

  function renderEndgame(guide) {
    const officialUrl = treeConfig && window.getPoe2OfficialTreeUrl?.(treeConfig, treeConfig.stages.length - 1);
    return `
      <p class="endgame-intro">${escapeHtml(guide.intro)}</p>
      <div class="endgame-links">
        <a class="btn" href="#rotacoes-endgame">Rotações</a>
        <a class="btn" href="#equipamentos-endgame">Equipamentos</a>
        <a class="btn" href="#habilidades">Gemas e suportes</a>
        <a class="btn" href="#arvore-endgame">Árvore e ascendência</a>
      </div>
      <h3>Como fazer a transição</h3>
      <ol>${list(guide.transition)}</ol>

      <section class="endgame-block" id="rotacoes-endgame">
        <h3>Rotações de mapas e chefes</h3>
        <div class="level-rotations">${guide.rotations.map(({ title, steps, detail }) => `
          <div>
            <h4>${escapeHtml(title)}</h4>
            <ol class="rotation-flow">${list(steps)}</ol>
            <p>${escapeHtml(detail)}</p>
          </div>`).join("")}</div>
        <p class="endgame-note"><strong>Living Lightning II</strong> ${escapeHtml(guide.lightning)}</p>
      </section>

      <section class="endgame-block" id="equipamentos-endgame">
        <h3>Equipamentos de endgame</h3>
        <p>Use runas de resistência nas peças defensivas e Iron Runes na armadilha. Se faltar dano de raio adicionado, resolva isso antes de depender de Living Lightning II.</p>
        ${guide.equipment ? '<div id="endgame-equipment-panel"></div>' : ""}
        <details class="equipment-priorities" open>
          <summary>Prioridades dos equipamentos</summary>
          <div class="endgame-table">${renderGear(guide.gear)}</div>
        </details>
      </section>

      <section class="endgame-block" id="habilidades">
        <h3>Gemas e suportes de endgame</h3>
        <p>${escapeHtml(guide.gemCapacity)}</p>
        ${renderGems(build.skills)}
      </section>

      <section class="endgame-block" id="arvore-endgame">
        <h3>Árvore e ascendência de endgame</h3>
        <p>${escapeHtml(guide.treeNotes)}</p>
        <ol>${list(build.ascendancyOrder)}</ol>
        <div class="endgame-links">
          ${interactiveTree ? '<a class="btn" href="#arvore" id="endgame-tree-link">Selecionar árvore de mapas</a>' : ""}
          ${officialUrl ? externalLink({ label: "Abrir árvore de mapas no planner da GGG", url: officialUrl }) : ""}
        </div>
      </section>

      <section class="endgame-block">
        <h3>Exportação e variante de arco</h3>
        ${build.plannerEndgameExportUrl ? `<p>${externalLink({ label: "Guia e exportação de endgame do Fubgun no Mobalytics", url: build.plannerEndgameExportUrl })}</p>` : ""}
        <p>${escapeHtml(guide.laterNotes)}</p>
        <p>${externalLink(guide.later)}</p>
      </section>`;
  }

  const sections = [
    {
      id: "visao-geral",
      title: "Visão geral",
      html: () => {
        const overview = build.overview ? `<p>${escapeHtml(build.overview)}</p>` : soon;
        const proscons = build.pros.length || build.cons.length
          ? `<div class="pros-cons">
               <div class="pros"><h3>Prós</h3><ul>${list(build.pros)}</ul></div>
               <div class="cons"><h3>Contras</h3><ul>${list(build.cons)}</ul></div>
             </div>`
          : "";
        return overview + proscons;
      },
    },
    ...(!endgameGuide ? [{
      id: "habilidades",
      title: build.endgame.length ? "Gemas de endgame" : "Habilidades e gemas",
      html: () => build.skills.length ? renderGems(build.skills) : soon,
    }] : []),
    {
      id: "arvore",
      title: "Árvore passiva",
      html: () => {
        if (interactiveTree) return '<div id="interactive-tree"></div>';
        if (build.passiveTrees.length) {
          return build.passiveTrees.map((tree) =>
            `<p>${externalLink(tree)} · ${escapeHtml(tree.notes)}</p>`).join("")
            + (build.treeStages.length ? `<ul>${list(build.treeStages)}</ul>` : "");
        }
        return build.passiveTreeUrl
          ? `<a class="btn" href="${escapeHtml(build.passiveTreeUrl)}" target="_blank" rel="noopener">Abrir árvore passiva</a>`
          : soon;
      },
    },
    {
      id: "ascendencia",
      title: "Ascendência",
      html: () => build.ascendancyOrder.length
        ? `<ol>${list(build.ascendancyOrder)}</ol>`
        : soon,
    },
    {
      id: "equipamentos",
      title: "Equipamentos",
      html: () => build.gear.length ? renderGear(build.gear) : soon,
    },
    {
      id: "leveling",
      title: "Leveling",
      html: () => interactiveLeveling
        ? '<div id="interactive-leveling"></div>'
        : build.leveling.length
        ? build.leveling.map((stage) => `
            <h3>${escapeHtml(stage.title)}</h3>
            <p>${escapeHtml(stage.text)}</p>
            ${stage.steps?.length ? `<ol>${list(stage.steps)}</ol>` : ""}
            ${stage.skills?.length ? `<details>
              <summary>Gemas e suportes desta etapa</summary>
              ${renderGems(stage.skills)}
            </details>` : ""}`).join("")
        : soon,
    },
    ...(build.questRewards.length ? [{
      id: "recompensas",
      title: "Recompensas da campanha",
      html: () => `<ul>${list(build.questRewards)}</ul>`,
    }] : []),
    ...(endgameGuide ? [{
      id: "endgame",
      title: "Endgame · Mapas e chefes",
      html: () => renderEndgame(endgameGuide),
    }] : build.endgame.length ? [{
      id: "endgame",
      title: "Mapas e chefes de endgame",
      html: () => `<ol>${list(build.endgame)}</ol>`
        + (interactiveTree ? '<a class="btn" href="#arvore" id="endgame-tree-link">Ver árvore de mapas</a>' : ""),
    }] : []),
    {
      id: "pob",
      title: build.plannerExportUrl ? "Exportar a build" : "Path of Building",
      html: () => build.pobCode
        ? `<div class="code-box">
             <textarea id="pob-code" readonly>${escapeHtml(build.pobCode)}</textarea>
             <button class="btn" id="copy-pob" type="button">Copiar</button>
           </div>`
        : build.plannerExportUrl
          ? `<p>No planner original, abra <strong>Build Planner Export</strong> e selecione <strong>Download Build File</strong> para exportar as variantes.</p>
             <p>${externalLink({ label: "Abrir exportação da campanha", url: build.plannerExportUrl })}</p>
             ${build.plannerEndgameExportUrl ? `<p>${externalLink({ label: "Abrir exportação de endgame", url: build.plannerEndgameExportUrl })}</p>` : ""}`
          : soon,
    },
    {
      id: "changelog",
      title: "Histórico de alterações",
      html: () => build.changelog.length
        ? `<ul>${build.changelog.map((c) => `<li><strong>${formatDate(c.date)}</strong> — ${escapeHtml(c.text)}</li>`).join("")}</ul>`
        : soon,
    },
    ...(build.sources.length ? [{
      id: "fontes",
      title: "Fontes",
      html: () => `<ul>${build.sources.map((source) => `<li>${externalLink(source)}</li>`).join("")}</ul>`,
    }] : []),
  ];

  if (endgameGuide || build.endgame.length) {
    const campaignOrder = ["visao-geral", "leveling", "arvore", "ascendencia", "equipamentos",
      "recompensas", "endgame", "habilidades", "pob", "changelog", "fontes"];
    sections.sort((first, second) => campaignOrder.indexOf(first.id) - campaignOrder.indexOf(second.id));
  }

  const tags = (build.tags || []).map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join("");

  root.innerHTML = `
    <div class="breadcrumb"><a href="index.html">Builds de PoE 2</a> / ${escapeHtml(build.name)}</div>
    <header class="build-hero${build.cardArt ? " build-hero--with-art" : ""}">
      ${build.cardArt ? `<div class="build-hero-art" aria-hidden="true">
        <img src="${escapeHtml(`../${build.cardArt}`)}" alt="" decoding="async">
      </div>` : ""}
      <div class="tags"><span class="badge accent">${escapeHtml(build.ascendancy)}</span>${tags}</div>
      <h1>${escapeHtml(build.name)}</h1>
      ${build.summary ? `<p class="summary">${escapeHtml(build.summary)}</p>` : ""}
      ${endgameGuide ? `<div class="endgame-links guide-jump"><a class="btn" href="#leveling">Leveling</a><a class="btn" href="#endgame">Endgame</a></div>` : ""}
      <dl class="build-stats">
        ${[
          ["Classe", `${getClassName(build.class)} · ${build.ascendancy}`],
          ["Habilidade principal", build.mainSkill],
          ["Patch", build.patch],
          ["Orçamento", build.budget],
          ["Atualizada em", formatDate(build.updated)],
        ].filter(([, value]) => value).map(([label, value]) =>
          `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
      </dl>
    </header>
    <div class="build-layout">
      <nav class="build-toc">
        ${sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("")}
      </nav>
      <div>
        ${sections.map((s) => `
          <section class="section" id="${s.id}">
            <h2>${s.title}</h2>
            ${s.html()}
          </section>`).join("")}
      </div>
    </div>`;

  const levelingRoot = document.getElementById("interactive-leveling");
  const treeRoot = document.getElementById("interactive-tree");
  const equipmentRoot = document.getElementById("endgame-equipment-panel");
  if (equipmentRoot) {
    window.mountPoe2Equipment?.(equipmentRoot, endgameGuide.equipment, endgameGuide.gear, build.plannerEndgameExportUrl);
  }
  const leveling = levelingRoot && window.mountPoe2Leveling(
    levelingRoot, build.leveling, index => ({
      official: window.getPoe2OfficialTreeUrl?.(treeConfig, index),
      interactive: treeConfig?.viewerUrl
    })
  );
  const tree = treeRoot && window.mountPoe2PassiveTree(treeRoot, treeConfig);

  if (leveling && tree) {
    levelingRoot.addEventListener("leveling-stage-change", event => tree.select(event.detail));
    treeRoot.addEventListener("tree-stage-change", event => leveling.select(event.detail));
  }
  document.getElementById("endgame-tree-link")?.addEventListener("click", () => {
    tree.select(treeConfig.stages.length - 1);
  });

  // Destaca no índice a seção que está na tela.
  const tocLinks = new Map([...root.querySelectorAll(".build-toc a")].map((a) => [a.hash.slice(1), a]));
  const visible = new Set();
  let current = "";
  const highlight = () => {
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const beforeFirst = document.getElementById(sections[0].id).getBoundingClientRect().top > innerHeight * .25;
    const id = atBottom ? sections[sections.length - 1].id
      : beforeFirst ? sections[0].id
      : sections.find((s) => visible.has(s.id))?.id;
    if (!id || id === current) return;
    current = id;
    tocLinks.forEach((link, key) => link.classList.toggle("active", key === id));
    const active = tocLinks.get(id);
    const toc = active.parentElement;
    if (toc.scrollWidth > toc.clientWidth) toc.scrollTo({ left: active.offsetLeft - 24, behavior: "smooth" });
  };
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id));
    highlight();
  }, { rootMargin: "-25% 0px -65% 0px" });
  root.querySelectorAll(".section").forEach((section) => spy.observe(section));
  addEventListener("scroll", highlight, { passive: true });

  const copyBtn = document.getElementById("copy-pob");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(build.pobCode);
      copyBtn.textContent = "Copiado!";
      setTimeout(() => (copyBtn.textContent = "Copiar"), 1500);
    });
  }
})();
