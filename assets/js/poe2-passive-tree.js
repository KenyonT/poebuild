(function () {
  const cachedLayouts = new Map();
  const masks = { main: 1, first: 2, second: 4, both: 6, all: 7 };

  function loadLayout(version) {
    if (!cachedLayouts.has(version)) {
      const encoded = window.POE2_TREE_LAYOUTS?.[version];
      if (!encoded) return Promise.reject(new Error("Versão da árvore indisponível"));
      const bytes = Uint8Array.from(atob(encoded), byte => byte.charCodeAt(0));
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      const layout = new Response(stream).json();
      cachedLayouts.set(version, layout);
    }
    return cachedLayouts.get(version);
  }

  function prepareMap(layout, config) {
    const [className, start, ascendancies, overrides] = layout.classes[config.classId];
    const [ascendancyName, ascendancyStart] = ascendancies[config.ascendancyId] || [];
    const nodeIndex = new Map();
    for (const [key, item] of Object.entries(layout.nodes)) {
      const id = Number(key);
      const [x, y, name, rank, family, ascendancy, stats] = item;
      const override = overrides[key];
      nodeIndex.set(id, {
        id, x, y, rank, ascendancy,
        name: id === start ? className : override?.[1] || name,
        family: override?.[2] ?? family,
        stats: override?.[3] || stats
      });
    }

    const edges = layout.edges.map(([from, to, x, y]) => {
      const first = nodeIndex.get(from);
      const second = nodeIndex.get(to);
      const edge = { first, second };
      if (x === undefined || y === undefined) return edge;
      const radius = Math.hypot(first.x - x, first.y - y);
      const endRadius = Math.hypot(second.x - x, second.y - y);
      if (Math.abs(radius - endRadius) > 1.4) return edge;
      const start = Math.atan2(first.y - y, first.x - x);
      const stop = Math.atan2(second.y - y, second.x - x);
      const turn = (stop - start + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      edge.arc = { x, y, radius, start, turn };
      return edge;
    });
    return { nodes: [...nodeIndex.values()], nodeIndex, edges, className, start, ascendancyName, ascendancyStart };
  }

  function mount(root, config) {
    const entries = config.stages;
    root.innerHTML = `
      <div class="passive-workspace">
        <div class="passive-toolbar">
          <div>
            <p class="passive-kicker" data-class-caption>PASSIVAS · POE 2 ${escapeHtml(config.version)}</p>
            <label for="tree-stage">Etapa da build</label>
            <select id="tree-stage" data-tree-stage>${entries.map((entry, index) => `<option value="${index}">${escapeHtml(entry.label)}</option>`).join("")}</select>
          </div>
          <label class="passive-search">Buscar nó <input type="search" data-tree-search placeholder="Nome ou efeito da passiva"></label>
        </div>
        <div class="passive-totals" aria-live="polite"></div>
        <div class="passive-actions">
          <div class="passive-switch" role="group" aria-label="Área da árvore">
            <button type="button" data-area="main" aria-pressed="true">Passivas</button>
            <button type="button" data-area="ascendancy" aria-pressed="false" hidden>Ascendência</button>
          </div>
          <div class="passive-switch" role="group" aria-label="Enquadramento">
            <button type="button" data-view="route" aria-pressed="true">Rota da build</button>
            <button type="button" data-view="all" aria-pressed="false">Mapa inteiro</button>
          </div>
          <label data-weapon-filter>Alocações <select data-tree-set>
            <option value="all">Todos os conjuntos</option>
            <option value="main">Só a principal</option>
            <option value="first">Principal + arma I</option>
            <option value="second">Principal + arma II</option>
          </select></label>
        </div>
        <div class="passive-board">
          <canvas class="passive-map" tabindex="0" aria-label="Árvore passiva. Arraste para mover, use as setas do teclado ou selecione um nó abaixo."></canvas>
          <div class="passive-loading" role="status">Carregando o mapa de passivas…</div>
          <div class="passive-map-buttons" role="group" aria-label="Controles do mapa">
            <button type="button" data-zoom="1.35" aria-label="Aproximar">+</button>
            <button type="button" data-zoom=".74" aria-label="Afastar">−</button>
            <button type="button" data-fullscreen aria-label="Tela cheia">⤢</button>
          </div>
          <div class="passive-tooltip" aria-hidden="true" hidden></div>
        </div>
        <div class="passive-inspector">
          <div>
            <label for="tree-node">Inspecionar nó</label>
            <select id="tree-node" data-tree-node></select>
          </div>
          <div class="passive-node-info" aria-live="polite">Selecione um nó para ver seu efeito.</div>
        </div>
        <p class="passive-credit">Geometria da <a href="https://github.com/grindinggear/poe2-skilltree-export" target="_blank" rel="noopener">árvore oficial da GGG</a>. A etapa mostra as alocações indicadas pelo guia.</p>
      </div>`;

    const workspace = root.querySelector(".passive-workspace");
    const stagePicker = root.querySelector("[data-tree-stage]");
    const setPicker = root.querySelector("[data-tree-set]");
    const search = root.querySelector("[data-tree-search]");
    const nodePicker = root.querySelector("[data-tree-node]");
    const resultPanel = root.querySelector(".passive-node-info");
    const tooltip = root.querySelector(".passive-tooltip");
    const status = root.querySelector(".passive-loading");
    const canvas = root.querySelector("canvas");
    const areaButtons = [...root.querySelectorAll("[data-area]")];
    const viewButtons = [...root.querySelectorAll("[data-view]")];
    let map;
    let renderer;
    let stage = 0;
    let asc = false;
    let selection;
    let results = [];
    const visibleNodes = () => map.nodes.filter(node => asc ? node.ascendancy === config.ascendancyId : !node.ascendancy);

    function marker(mask) {
      if (mask & masks.main) return "Principal";
      return ({ 2: "Arma I", 4: "Arma II", 6: "Armas I e II" })[mask] || "Fora da rota";
    }

    function nodeInfo(node) {
      const badge = node.rank === 5 ? "Ponto inicial" : marker(entries[stage].nodes[node.id] || 0);
      return `<strong>${escapeHtml(node.name)}</strong><span>${badge}</span>
        ${node.stats.length ? `<ul>${node.stats.map(stat => `<li>${escapeHtml(stat)}</li>`).join("")}</ul>` : ""}`;
    }

    function updateMatches() {
      if (!map) return;
      const term = search.value.trim().toLowerCase();
      const mask = entries[stage].nodes;
      results = visibleNodes().filter(node => term
        ? [node.name, ...node.stats].join(" ").toLowerCase().includes(term)
        : Boolean(mask[node.id]) && node.rank > 1);
      results.sort((a, b) => Number(Boolean(mask[b.id])) - Number(Boolean(mask[a.id])) || a.name.localeCompare(b.name));
      const count = results.length;
      nodePicker.replaceChildren(new Option(count ? term ? `${count} resultados` : "Notáveis desta etapa" : "Nenhum nó encontrado", ""));
      for (const node of results.slice(0, 100)) {
        nodePicker.add(new Option(`${node.name} · ${marker(mask[node.id] || 0)}`, node.id));
      }
      if (selection && !results.slice(0, 100).some(node => node.id === selection.id)) {
        nodePicker.add(new Option(selection.name, selection.id));
      }
      nodePicker.value = selection?.id || "";
      renderer.highlight(term ? results.map(node => node.id) : []);
    }

    function selectNode(node, center) {
      selection = node;
      renderer.select(node, center);
      resultPanel.innerHTML = node ? nodeInfo(node) : "Selecione um nó para ver seu efeito.";
      updateMatches();
    }

    function inspect(node, point, clicked) {
      if (clicked && node) selectNode(node, false);
      tooltip.hidden = !node || clicked;
      if (tooltip.hidden) return;
      tooltip.innerHTML = nodeInfo(node);
      tooltip.style.left = `${Math.max(8, Math.min(point.x + 12, canvas.clientWidth - tooltip.offsetWidth - 8))}px`;
      tooltip.style.top = `${Math.max(8, Math.min(point.y + 12, canvas.clientHeight - tooltip.offsetHeight - 8))}px`;
    }

    function renderScene() {
      if (!map) return;
      const nodes = visibleNodes();
      const ids = new Set(nodes.map(node => node.id));
      const edges = map.edges.filter(edge => ids.has(edge.first.id) && ids.has(edge.second.id));
      const mask = entries[stage].nodes;
      renderer.scene(nodes, edges, mask, asc ? masks.all : masks[setPicker.value],
        asc ? map.ascendancyStart : map.start);
      const count = (ascendancy, bit) => Object.entries(mask).filter(([id, bits]) =>
        Boolean(map.nodeIndex.get(Number(id))?.ascendancy) === ascendancy && bits & bit).length;
      root.querySelector(".passive-totals").innerHTML = [
        ["Principal", count(false, masks.main), "main"],
        ["Arma I", count(false, masks.first), "first"],
        ["Arma II", count(false, masks.second), "second"],
        ["Ascendência", count(true, masks.main), "asc"]
      ].map(([label, value, key]) => `<span class="passive-total ${key}"><strong>${value}</strong> ${label}</span>`).join("");
      root.querySelector("[data-weapon-filter]").hidden = asc;
      areaButtons.forEach(button => button.setAttribute("aria-pressed", (button.dataset.area === "ascendancy") === asc));
      selectNode(selection && ids.has(selection.id) ? selection : undefined, false);
    }

    function select(index) {
      if (!entries[index]) return;
      stage = index;
      stagePicker.value = index;
      search.value = "";
      selection = undefined;
      renderScene();
    }

    stagePicker.addEventListener("change", () => {
      const index = Number(stagePicker.value);
      select(index);
      root.dispatchEvent(new CustomEvent("tree-stage-change", { detail: index, bubbles: true }));
    });
    setPicker.addEventListener("change", renderScene);
    search.addEventListener("input", updateMatches);
    search.addEventListener("keydown", event => {
      if (event.key === "Enter" && results.length && search.value.trim()) {
        event.preventDefault();
        selectNode(results[0], true);
      }
    });
    nodePicker.addEventListener("change", () => {
      if (renderer) selectNode(map.nodeIndex.get(Number(nodePicker.value)), true);
    });
    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || !renderer) return;
      if (button.dataset.area) {
        asc = button.dataset.area === "ascendancy";
        search.value = "";
        renderScene();
      } else if (button.dataset.view) {
        viewButtons.forEach(item => item.setAttribute("aria-pressed", item === button));
        renderer.show(button.dataset.view);
      } else if (button.dataset.zoom) {
        renderer.zoom(Number(button.dataset.zoom));
      } else if (button.hasAttribute("data-fullscreen")) {
        const expanded = workspace.classList.contains("passive-expanded");
        if (document.fullscreenElement === workspace) document.exitFullscreen().catch(() => {});
        else if (expanded || !workspace.requestFullscreen) expand(!expanded);
        else workspace.requestFullscreen().catch(() => expand(true));
      }
    });

    const fullscreenButton = root.querySelector("[data-fullscreen]");
    function expand(value) {
      workspace.classList.toggle("passive-expanded", value);
      fullscreenButton.setAttribute("aria-label", value ? "Sair da tela cheia" : "Tela cheia");
      renderer?.size();
    }
    document.addEventListener("fullscreenchange", () => {
      const value = document.fullscreenElement === workspace;
      fullscreenButton.setAttribute("aria-label", value ? "Sair da tela cheia" : "Tela cheia");
      renderer?.size();
    });
    workspace.addEventListener("keydown", event => {
      if (event.key === "Escape" && workspace.classList.contains("passive-expanded")) expand(false);
    });

    Promise.resolve().then(() => loadLayout(config.version)).then(layout => {
      map = prepareMap(layout, config);
      renderer = window.mountPoe2PassiveMap(canvas, map, inspect);
      root.querySelector("[data-class-caption]").textContent =
        [map.className, map.ascendancyName, `PoE 2 ${config.version}`].filter(Boolean).join(" · ");
      if (map.ascendancyName) {
        areaButtons[1].textContent = map.ascendancyName;
        areaButtons[1].hidden = false;
      }
      status.hidden = true;
      renderScene();
    }).catch(() => {
      status.innerHTML = 'Não foi possível carregar o mapa. <a href="https://pathofexile2.com/game/passive-skill-tree/" target="_blank" rel="noopener">Abrir a árvore oficial</a>.';
    });
    return { select };
  }

  window.mountPoe2PassiveTree = mount;
})();
