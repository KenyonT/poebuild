// Página de uma build do PoE 2 (build.html?id=...).
// Monta o cabeçalho, a barra de capítulos e as seções a partir de data/poe2/builds.js.

loadPoe2Data({ trees: true }).then(function () {
  // A build vem de build.html?id=<id> ou da página própria poe2/<id>.html.
  const id = new URLSearchParams(location.search).get("id")
    ?? document.querySelector('meta[name="poe2-build"]')?.content;
  // Em build.html?id=, troca o endereço pelo da página própria, que tem a prévia
  // de link da build (assim o link copiado da barra já sai certo).
  if (location.search.includes("id=") && (window.POE2_STATIC_PAGES || []).includes(id)) {
    history.replaceState(null, "", `${id}.html${location.hash}`);
  }
  const build = (window.POE2_BUILDS || []).find((b) => b.id === id);
  const root = document.getElementById("build-root");

  if (!build) {
    root.innerHTML = `
      <div class="wrap">
        <div class="empty">
          <p>Build não encontrada.</p>
          <a class="button" href="index.html">Ver todas as builds</a>
        </div>
      </div>`;
    return;
  }

  // Campos de lista omitidos não podem quebrar a página.
  ["pros", "cons", "skills", "ascendancyOrder", "gear", "leveling", "changelog", "tags", "passiveTrees",
    "treeStages", "questRewards", "endgame", "sources"]
    .forEach((key) => { if (!Array.isArray(build[key])) build[key] = []; });

  const guide = build.endgameGuide;
  const treeConfig = window.POE2_PASSIVE_BUILDS?.[build.id];
  const interactiveTree = treeConfig && window.mountPoe2PassiveTree;
  const interactiveLeveling = build.levelingFacts && window.mountPoe2Leveling;

  document.title = `${build.name} — Exile Builds`;

  // ---------- Pequenos blocos ----------
  const soon = `<p class="muted">Conteúdo em breve.</p>`;
  const items = (list) => list.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const link = ({ label, url }) =>
    `<a class="ext" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
  const linkButton = ({ label, url }) =>
    `<a class="button" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;

  const gemGroups = (groups) => `<div class="gem-groups">${groups.map((group) => `
    <article class="gem-card">
      <h4>${renderPoe2GemLabel(group.name)}</h4>
      ${group.purpose ? `<p class="gem-card-purpose">${escapeHtml(group.purpose)}</p>` : ""}
      ${group.gems?.length
        ? `<ul class="gem-support-list">${group.gems.map((name) => `<li>${renderPoe2GemLabel(name, true)}</li>`).join("")}</ul>`
        : `<p class="muted">Sem suportes nesta etapa.</p>`}
    </article>`).join("")}</div>`;

  const gearTable = (rows) => `<div class="table-scroll"><table class="table">
    <thead><tr><th scope="col">Espaço</th><th scope="col">Item</th><th scope="col">O que buscar</th></tr></thead>
    <tbody>${rows.map(({ slot, item, notes }) => `
      <tr><th scope="row">${escapeHtml(slot)}</th><td>${escapeHtml(item)}</td><td>${escapeHtml(notes)}</td></tr>`).join("")}</tbody>
  </table></div>`;

  // Item numerado de lista "N pontos · Nome. Descrição" vira passo com rótulo.
  const ascendancySteps = (list) => `<ol class="steps">${list.map((line) => {
    const [label, ...rest] = line.split(" · ");
    return rest.length
      ? `<li><span class="steps-label">${escapeHtml(label)}</span><span>${escapeHtml(rest.join(" · "))}</span></li>`
      : `<li><span>${escapeHtml(line)}</span></li>`;
  }).join("")}</ol>`;

  // "Ato 1 · Beira: …" vira cabeçalho + texto.
  const rewardList = (list) => `<div class="reward-grid">${list.map((line) => {
    const [act, ...rest] = line.split(" · ");
    return `<article class="reward"><h4>${escapeHtml(act)}</h4><p>${escapeHtml(rest.join(" · "))}</p></article>`;
  }).join("")}</div>`;

  const flow = (steps) => `<ol class="flow">${items(steps)}</ol>`;

  // ---------- Endgame ----------
  function renderEndgame(g) {
    const officialUrl = treeConfig && window.getPoe2OfficialTreeUrl?.(treeConfig, treeConfig.stages.length - 1);
    return `
      <p class="lead">${escapeHtml(g.intro)}</p>
      <nav class="jump" aria-label="Partes do endgame">
        <a href="#rotacoes-endgame">Rotações</a>
        <a href="#equipamentos-endgame">Equipamentos</a>
        <a href="#habilidades">Gemas</a>
        <a href="#arvore-endgame">Árvore</a>
      </nav>
      ${g.variants ? `
      <div class="variant-switch">
        <p>Variante de endgame <small>muda equipamentos, gemas e árvore</small></p>
        <div class="segmented" role="group" aria-label="Variante de endgame">${g.variants.map((variant, index) => `<button type="button" data-endgame-variant="${index}" aria-pressed="${index === 0}">${escapeHtml(variant.label)}</button>`).join("")}</div>
      </div>` : ""}

      <div class="block">
        <h3>Como fazer a transição</h3>
        <ol class="steps steps--plain">${g.transition.map((line) => `<li><span>${escapeHtml(line)}</span></li>`).join("")}</ol>
      </div>

      <div class="block" id="rotacoes-endgame">
        <h3>Rotações de mapas e chefes</h3>
        <div class="rotation-grid">${g.rotations.map(({ title, steps, detail }) => `
          <article class="rotation">
            <h4>${escapeHtml(title)}</h4>
            ${flow(steps)}
            <p>${escapeHtml(detail)}</p>
          </article>`).join("")}</div>
        ${g.alert ? `<aside class="callout"><strong>${escapeHtml(g.alert.title)}</strong><p>${escapeHtml(g.alert.text)}</p></aside>` : ""}
      </div>

      <div class="block" id="equipamentos-endgame">
        <h3>Equipamentos de endgame</h3>
        ${g.gearIntro ? `<p>${escapeHtml(g.gearIntro)}</p>` : ""}
        ${g.equipment ? '<div id="endgame-equipment-panel"></div>' : ""}
        <details class="disclosure" open>
          <summary>Prioridades de cada peça</summary>
          ${gearTable(g.gear)}
        </details>
      </div>

      <div class="block" id="habilidades">
        <h3>Gemas e suportes de endgame</h3>
        ${g.variants
          ? '<div id="endgame-variant-gems" aria-live="polite"></div>'
          : `${g.gemCapacity ? `<p>${escapeHtml(g.gemCapacity)}</p>` : ""}${gemGroups(build.skills)}`}
      </div>

      <div class="block" id="arvore-endgame">
        <h3>Árvore e ascendência de endgame</h3>
        <p>${escapeHtml(g.treeNotes)}</p>
        <div class="actions">
          ${interactiveTree ? '<a class="button button--primary" href="#arvore" id="endgame-tree-link">Mostrar a árvore de mapas</a>' : ""}
          ${officialUrl ? linkButton({ label: "Abrir no planner da GGG", url: officialUrl }) : ""}
          <a class="button" href="#ascendencia">Ordem da ascendência</a>
        </div>
      </div>

      ${g.crafting?.length ? `<div class="block"><h3>Crafting</h3>${g.crafting.map(([title, text]) => `<details class="disclosure"><summary>${escapeHtml(title)}</summary><p>${escapeHtml(text)}</p></details>`).join("")}</div>` : ""}
      ${g.later ? `<div class="block">
        <h3>${escapeHtml(g.laterTitle ?? "Próximo passo")}</h3>
        <p>${escapeHtml(g.laterNotes)}</p>
        <div class="actions">${linkButton(g.later)}</div>
      </div>` : ""}`;
  }

  // ---------- Seções ----------
  const sections = [
    {
      id: "visao-geral",
      title: "Visão geral",
      html: () => `
        ${build.overview ? `<p class="lead">${escapeHtml(build.overview)}</p>` : soon}
        ${build.pros.length || build.cons.length ? `
          <div class="verdict">
            <div class="verdict-col verdict-col--pro"><h3>Pontos fortes</h3><ul>${items(build.pros)}</ul></div>
            <div class="verdict-col verdict-col--con"><h3>Pontos fracos</h3><ul>${items(build.cons)}</ul></div>
          </div>` : ""}`,
    },
    {
      id: "leveling",
      title: "Leveling",
      html: () => interactiveLeveling
        ? '<div id="interactive-leveling"></div>'
        : build.leveling.length
          ? build.leveling.map((stage) => `
            <div class="block">
              <h3>${escapeHtml(stage.title)}</h3>
              <p>${escapeHtml(stage.text)}</p>
              ${stage.steps?.length ? `<ol class="steps steps--plain">${stage.steps.map((s) => `<li><span>${escapeHtml(s)}</span></li>`).join("")}</ol>` : ""}
              ${stage.skills?.length ? `<details class="disclosure"><summary>Gemas e suportes desta etapa</summary>${gemGroups(stage.skills)}</details>` : ""}
            </div>`).join("")
          : soon,
    },
    {
      id: "arvore",
      title: "Árvore passiva",
      html: () => {
        if (interactiveTree) return '<div id="interactive-tree"></div>';
        if (build.passiveTrees.length) {
          return `<ul class="link-list">${build.passiveTrees.map((tree) =>
            `<li>${link(tree)}<span>${escapeHtml(tree.notes)}</span></li>`).join("")}</ul>
            ${build.treeStages.length ? `<ol class="steps steps--plain">${build.treeStages.map((s) => `<li><span>${escapeHtml(s)}</span></li>`).join("")}</ol>` : ""}`;
        }
        return build.passiveTreeUrl ? linkButton({ label: "Abrir árvore passiva", url: build.passiveTreeUrl }) : soon;
      },
    },
    {
      id: "ascendencia",
      title: "Ascendência",
      html: () => build.ascendancyOrder.length ? ascendancySteps(build.ascendancyOrder) : soon,
    },
    {
      id: "equipamentos",
      title: guide ? "Equipamentos da campanha" : "Equipamentos",
      short: "Equipamentos",
      html: () => build.gear.length ? gearTable(build.gear) : soon,
    },
    ...(build.questRewards.length ? [{
      id: "recompensas",
      title: "Recompensas da campanha",
      short: "Recompensas",
      html: () => build.levelingFacts ? `<fieldset class="checklist" id="campaign-rewards"><legend>Recompensas permanentes</legend>${build.questRewards.map((reward, index) => `<label><input type="checkbox" data-reward="${index}"><span>${escapeHtml(reward)}</span></label>`).join("")}</fieldset>` : rewardList(build.questRewards),
    }] : []),
    ...(guide ? [{
      id: "endgame",
      title: "Endgame · Mapas e chefes",
      short: "Endgame",
      html: () => renderEndgame(guide),
    }] : build.endgame.length ? [{
      id: "endgame",
      title: "Mapas e chefes",
      short: "Endgame",
      html: () => `<ol class="steps steps--plain">${build.endgame.map((s) => `<li><span>${escapeHtml(s)}</span></li>`).join("")}</ol>
        ${interactiveTree ? '<div class="actions"><a class="button" href="#arvore" id="endgame-tree-link">Mostrar a árvore de mapas</a></div>' : ""}`,
    }] : []),
    ...(!guide ? [{
      id: "habilidades",
      title: "Gemas e suportes",
      short: "Gemas",
      html: () => build.skills.length ? gemGroups(build.skills) : soon,
    }] : []),
    {
      id: "recursos",
      title: "Exportar, histórico e fontes",
      short: "Recursos",
      html: () => `
        <div class="resource-grid">
          <div class="resource" id="pob">
            <h3>${build.pobCode ? "Path of Building" : "Exportar a build"}</h3>
            ${build.pobCode
              ? `<div class="code-box">
                   <textarea id="pob-code" readonly aria-label="Código do Path of Building">${escapeHtml(build.pobCode)}</textarea>
                   <button class="button button--primary" id="copy-pob" type="button">Copiar código</button>
                 </div>`
              : build.plannerExportUrl
                ? `<p>No planner original, abra <strong>Build Planner Export</strong> e escolha <strong>Download Build File</strong> para baixar as variantes.</p>
                   <div class="actions">
                     ${linkButton({ label: "Exportação da campanha", url: build.plannerExportUrl })}
                     ${build.plannerEndgameExportUrl ? linkButton({ label: "Exportação de endgame", url: build.plannerEndgameExportUrl }) : ""}
                   </div>`
                : soon}
          </div>
          <div class="resource" id="changelog">
            <h3>Histórico de alterações</h3>
            ${build.changelog.length
              ? `<ol class="timeline">${build.changelog.map((c) => `
                  <li><time datetime="${escapeHtml(c.date)}">${formatDate(c.date)}</time><p>${escapeHtml(c.text)}</p></li>`).join("")}</ol>`
              : soon}
          </div>
          ${build.sources.length ? `
          <div class="resource" id="fontes">
            <h3>Fontes</h3>
            <ul class="link-list">${build.sources.map((source) => `<li>${link(source)}</li>`).join("")}</ul>
          </div>` : ""}
        </div>`,
    },
  ];

  // ---------- Cabeçalho ----------
  const stats = [
    ["Classe", `${getClassName(build.class)} · ${build.ascendancy}`],
    ["Habilidade principal", build.mainSkill],
    ["Estilo", build.playstyle],
    ["Orçamento", build.budget],
    ["Patch", build.patch],
    ["Atualizada", formatDate(build.updated)],
  ].filter(([, value]) => value);

  root.innerHTML = `
    <header class="build-hero${build.cardArt ? " build-hero--art" : ""}${build.cardArt && build.cardArtFit === "cover" ? " build-hero--cover" : ""}">
      ${build.cardArt ? `<div class="build-hero-art" aria-hidden="true"><img src="${escapeHtml(`../${build.cardArt}`)}" alt="" decoding="async"></div>` : ""}
      <div class="wrap build-hero-inner">
        <nav class="crumbs" aria-label="Você está em"><a href="index.html">Builds de PoE 2</a><span aria-hidden="true">/</span><span>${escapeHtml(build.ascendancy)}</span></nav>
        <div class="chips">
          <span class="chip chip--accent">${escapeHtml(build.ascendancy)}</span>
          ${build.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
        </div>
        <h1>${escapeHtml(build.name)}</h1>
        ${build.summary ? `<p class="build-hero-summary">${escapeHtml(build.summary)}</p>` : ""}
        <div class="actions">
          <a class="button button--primary" href="#leveling">Começar pelo leveling</a>
          ${guide || build.endgame.length ? '<a class="button" href="#endgame">Ir para o endgame</a>' : ""}
        </div>
        <dl class="stat-strip">
          ${stats.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
        </dl>
      </div>
    </header>

    <nav class="chapters" aria-label="Capítulos da build">
      <div class="wrap"><div class="chapters-track">
        ${sections.map((s, i) => `<a href="#${s.id}"><span>${String(i + 1).padStart(2, "0")}</span>${escapeHtml(s.short ?? s.title)}</a>`).join("")}
      </div></div>
      <div class="chapters-progress" aria-hidden="true"><span></span></div>
    </nav>

    <div class="wrap build-body">
      ${sections.map((s, i) => `
        <section class="chapter" id="${s.id}" aria-labelledby="${s.id}-title">
          <header class="chapter-head">
            <span class="chapter-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
            <h2 id="${s.id}-title">${escapeHtml(s.title)}</h2>
          </header>
          <div class="chapter-body">${s.html()}</div>
        </section>`).join("")}
    </div>`;

  // ---------- Componentes interativos ----------
  const levelingRoot = document.getElementById("interactive-leveling");
  const treeRoot = document.getElementById("interactive-tree");
  const equipmentRoot = document.getElementById("endgame-equipment-panel");
  const equipment = equipmentRoot && window.mountPoe2Equipment?.(
    equipmentRoot, guide.equipment, guide.gear, build.plannerEndgameExportUrl,
  );
  const leveling = levelingRoot && window.mountPoe2Leveling(levelingRoot, {
    stages: build.leveling,
    facts: build.levelingFacts,
    storageKey: poe2Progress.checklistKey(build),
  }, (index) => ({
    official: window.getPoe2OfficialTreeUrl?.(treeConfig, index),
    interactive: Boolean(treeConfig?.viewerUrl),
  }));
  const tree = treeRoot && window.mountPoe2PassiveTree(treeRoot, treeConfig);

  const endgameVariants = guide?.variants;
  let currentEndgame = 0;
  if (endgameVariants?.length) {
    const controls = [...root.querySelectorAll("[data-endgame-variant]")];
    const container = document.getElementById("endgame-variant-gems");
    function selectEndgame(index) {
      const variant = endgameVariants[index];
      currentEndgame = index;
      controls.forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
      });
      equipment?.selectVariant(variant.equipment, treeConfig?.stages[variant.treeIndex]?.mobalyticsUrl);
      container.innerHTML = `<p>${escapeHtml(variant.description)}</p>${gemGroups(variant.skills)}`;
    }
    controls.forEach((button, index) => button.addEventListener("click", () => {
      selectEndgame(index);
      tree?.select(endgameVariants[index].treeIndex);
    }));
    treeRoot?.addEventListener("tree-stage-change", event => {
      const index = endgameVariants.findIndex(v => v.treeIndex === event.detail);
      if (index >= 0 && index !== currentEndgame) selectEndgame(index);
    });
    selectEndgame(0);
  }

  const rewards = document.getElementById("campaign-rewards");
  if (rewards) {
    const key = `poebuild:${build.id}:rewards`;
    const checkboxes = [...rewards.querySelectorAll("input[data-reward]")];
    let checked = [];
    try { checked = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
    checkboxes.forEach((input, i) => { input.checked = Array.isArray(checked) && checked.includes(i); });
    rewards.addEventListener("change", () => {
      try { localStorage.setItem(key, JSON.stringify(checkboxes.flatMap((input, i) => input.checked ? [i] : []))); } catch {}
    });
  }

  if (leveling && tree) {
    levelingRoot.addEventListener("leveling-stage-change", (event) => tree.select(event.detail));
    treeRoot.addEventListener("tree-stage-change", (event) => leveling.select(event.detail));
  }

  // Lembra a build aberta e a etapa de leveling; a página inicial mostra "Continuar".
  if (leveling) {
    const saveStage = (index) => {
      if (!Number.isInteger(index) || !build.leveling[index]) return;
      poe2Progress.write(poe2Progress.stageKey(build.id), index);
      poe2Progress.write("poebuild:last", { id: build.id, at: Date.now() });
    };
    const saved = poe2Progress.read(poe2Progress.stageKey(build.id), 0);
    if (Number.isInteger(saved) && saved > 0 && build.leveling[saved]) {
      leveling.select(saved);
      tree?.select(saved);
    }
    saveStage(Number.isInteger(saved) && build.leveling[saved] ? saved : 0);
    levelingRoot.addEventListener("leveling-stage-change", (event) => saveStage(event.detail));
    treeRoot?.addEventListener("tree-stage-change", (event) => saveStage(event.detail));
  }
  document.getElementById("endgame-tree-link")?.addEventListener("click", () => {
    tree?.select(endgameVariants?.[currentEndgame]?.treeIndex ?? treeConfig.stages.length - 1);
  });

  // ---------- Barra de capítulos: capítulo atual e progresso de leitura ----------
  const chapterLinks = new Map([...root.querySelectorAll(".chapters a")].map((a) => [a.hash.slice(1), a]));
  const track = root.querySelector(".chapters-track");
  const progress = root.querySelector(".chapters-progress span");
  const body = root.querySelector(".build-body");
  const visible = new Set();
  let current = "";

  function highlight() {
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const beforeFirst = document.getElementById(sections[0].id).getBoundingClientRect().top > innerHeight * .3;
    const id = atBottom ? sections.at(-1).id
      : beforeFirst ? sections[0].id
      : sections.find((s) => visible.has(s.id))?.id;
    const box = body.getBoundingClientRect();
    const read = Math.min(1, Math.max(0, (innerHeight * .3 - box.top) / box.height));
    progress.style.transform = `scaleX(${atBottom ? 1 : read})`;
    if (!id || id === current) return;
    current = id;
    chapterLinks.forEach((a, key) => {
      a.classList.toggle("is-current", key === id);
      if (key === id) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    const active = chapterLinks.get(id);
    if (track.scrollWidth > track.clientWidth) {
      track.scrollTo({ left: active.offsetLeft - track.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" });
    }
  }
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id));
    highlight();
  }, { rootMargin: "-30% 0px -60% 0px" });
  root.querySelectorAll(".chapter").forEach((section) => spy.observe(section));
  addEventListener("scroll", highlight, { passive: true });
  addEventListener("resize", highlight, { passive: true });
  highlight();

  const copyBtn = document.getElementById("copy-pob");
  copyBtn?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(build.pobCode);
    copyBtn.textContent = "Copiado!";
    setTimeout(() => (copyBtn.textContent = "Copiar código"), 1500);
  });

  // A página é montada depois do carregamento: refaz o salto para a âncora da URL
  // e o mantém enquanto a árvore e as imagens mudam a altura da página,
  // até a pessoa rolar por conta própria.
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    const jump = () => target.scrollIntoView({ behavior: "instant" });
    jump();
    const keep = new ResizeObserver(jump);
    keep.observe(document.body);
    const stop = () => keep.disconnect();
    ["wheel", "touchstart", "keydown", "mousedown"].forEach((type) => addEventListener(type, stop, { once: true, passive: true }));
    setTimeout(stop, 5000);
  }
});
