(function () {
  const allocationLabels = {
    1: "Árvore principal", 2: "Conjunto I", 4: "Conjunto II", 6: "Ambos os conjuntos"
  };

  function fitBounds(points) {
    const xs = points.map(node => node.x);
    const ys = points.map(node => node.y);
    const left = Math.min(...xs) - 22;
    const top = Math.min(...ys) - 22;
    return { x: left, y: top, width: Math.max(...xs) - left + 22, height: Math.max(...ys) - top + 22 };
  }

  function mount(root, data, labels) {
    root.innerHTML = `
      <div class="tree-filters">
        <label>Etapa <select data-tree-stage>
          ${labels.map((label, index) => `<option value="${index}">${escapeHtml(label)}</option>`).join("")}
        </select></label>
        <div class="guide-controls" role="group" aria-label="Área da árvore">
          <button type="button" data-area="passives" aria-pressed="true">Passivas</button>
          <button type="button" data-area="ascendancy" aria-pressed="false">Infiltrator</button>
        </div>
        <label data-weapon-filter>Alocações <select data-tree-set>
          <option value="7">Principal e conjuntos</option>
          <option value="1">Somente principal</option>
          <option value="3">Principal + conjunto I</option>
          <option value="5">Principal + conjunto II</option>
        </select></label>
      </div>
      <p class="tree-summary" aria-live="polite"></p>
      <p class="tree-legend"><span data-allocation="main">Principal</span><span data-allocation="set1">Conjunto I</span><span data-allocation="set2">Conjunto II</span><span data-allocation="both">Ambos</span><span data-allocation="context">Nós próximos</span></p>
      <div class="tree-viewport">
        <div class="tree-tools" role="group" aria-label="Zoom da árvore">
          <button type="button" class="btn" data-zoom="0.75" aria-label="Aproximar">+</button>
          <button type="button" class="btn" data-zoom="1.333333" aria-label="Afastar">−</button>
          <button type="button" class="btn" data-fit>Enquadrar</button>
        </div>
        <svg class="passive-graph" role="img" aria-label="Mapa de nós. Clique em um nó para inspecionar ou use o seletor abaixo."></svg>
      </div>
      <div class="tree-inspector">
        <label>Buscar nó pelo nome <input type="search" data-tree-search placeholder="Ex.: Engineering Enigma"></label>
        <label>Nó selecionado <select data-tree-node></select></label>
        <div class="tree-node-description" aria-live="polite"></div>
      </div>
      <p class="tree-attribution">Alocações dos exports .build do Fubgun e conexões do <a href="https://github.com/grindinggear/poe2-skilltree-export" target="_blank" rel="noopener">export oficial da GGG</a>. As variantes são snapshots e podem mostrar pontos previstos para depois.</p>`;

    const graph = root.querySelector("svg");
    const stageSelect = root.querySelector("[data-tree-stage]");
    const setSelect = root.querySelector("[data-tree-set]");
    const areaButtons = [...root.querySelectorAll("[data-area]")];
    const search = root.querySelector("[data-tree-search]");
    const nodeSelect = root.querySelector("[data-tree-node]");
    const description = root.querySelector(".tree-node-description");
    const summary = root.querySelector(".tree-summary");
    const nodes = data.nodes;
    let stage = 0;
    let ascendancy = false;
    let view;
    let home;
    let visibleNodes = [];
    let selectedId = "";
    let drag;

    function setView(bounds) {
      view = bounds;
      graph.setAttribute("viewBox", [bounds.x, bounds.y, bounds.width, bounds.height].join(" "));
    }

    function zoom(factor) {
      const width = Math.min(home.width * 3, Math.max(home.width / 12, view.width * factor));
      const height = view.height * width / view.width;
      setView({ x: view.x + (view.width - width) / 2, y: view.y + (view.height - height) / 2, width, height });
    }

    function allocation(mask) {
      if (mask & 1) return "main";
      if (mask === 6) return "both";
      if (mask === 2) return "set1";
      if (mask === 4) return "set2";
      return "context";
    }

    function updateInspector(shouldCenter) {
      const current = nodes[selectedId];
      const mask = data.stages[stage][selectedId] || 0;
      for (const point of graph.querySelectorAll("[data-node]")) {
        point.classList.toggle("tree-node-selected", point.dataset.node === selectedId);
      }
      if (!current) {
        description.textContent = "Selecione um nó para ver seu efeito.";
        return;
      }
      const label = current.kind === "start" ? "Ponto inicial" : allocationLabels[mask] || "Fora da rota desta etapa";
      description.innerHTML = `<strong>${escapeHtml(current.name)}</strong><span class="tree-node-allocation">${label}</span>
        ${current.stats.length ? `<ul>${current.stats.map(stat => `<li>${escapeHtml(stat)}</li>`).join("")}</ul>` : ""}`;
      if (shouldCenter) {
        setView({ ...view, x: current.x - view.width / 2, y: current.y - view.height / 2 });
      }
    }

    function filterNodes() {
      const term = search.value.trim().toLocaleLowerCase();
      const options = visibleNodes.filter(id => nodes[id].name.toLocaleLowerCase().includes(term));
      options.sort((a, b) => nodes[a].name.localeCompare(nodes[b].name) || Number(a) - Number(b));
      nodeSelect.replaceChildren(new Option(options.length ? "Selecionar um nó" : "Nenhum nó encontrado", ""));
      for (const id of options) {
        const node = nodes[id];
        nodeSelect.add(new Option(`${node.name}${data.stages[stage][id] ? "" : " · fora da rota"}`, id));
      }
      nodeSelect.value = options.includes(selectedId) ? selectedId : "";
      for (const point of graph.querySelectorAll("[data-node]")) {
        point.classList.toggle("tree-search-match", Boolean(term) && nodes[point.dataset.node].name.toLocaleLowerCase().includes(term));
      }
      return options;
    }

    function render() {
      const mask = data.stages[stage];
      const filter = Number(setSelect.value);
      const inView = id => nodes[id].ascendancy === ascendancy;
      const active = new Set(Object.keys(mask).filter(id => inView(id) && (ascendancy || mask[id] & filter)));
      const shown = new Set(active);
      for (const [id, node] of Object.entries(nodes)) {
        if (inView(id) && (node.kind === "start" || ascendancy)) shown.add(id);
      }
      for (const [from, to] of data.edges) {
        if (!inView(from) || !inView(to)) continue;
        if (active.has(from) || active.has(to)) {
          shown.add(from);
          shown.add(to);
        }
      }
      visibleNodes = [...shown];
      const marked = id => active.has(id) || nodes[id].kind === "start";
      const drawnEdges = data.edges.filter(([from, to]) => shown.has(from) && shown.has(to));
      const drawEdge = ([from, to]) => {
        const a = nodes[from];
        const b = nodes[to];
        const aMask = mask[from] || Number(a.kind === "start");
        const bMask = mask[to] || Number(b.kind === "start");
        const sharedSets = (aMask & 1 ? 7 : aMask) & (bMask & 1 ? 7 : bMask);
        const connection = marked(from) && marked(to) && sharedSets;
        const color = connection ? allocation(sharedSets === 7 ? 1 : sharedSets) : "context";
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" data-allocation="${color}"/>`;
      };
      graph.innerHTML = `
        <g class="tree-links">${drawnEdges.map(drawEdge).join("")}</g>
        <g>${visibleNodes.map(id => {
          const node = nodes[id];
          const kind = node.kind;
          const color = marked(id) ? allocation(mask[id] || 1) : "context";
          const radius = { start: 5.6, major: 4.4, minor: 2.8 }[kind];
          return `<g data-node="${id}" data-allocation="${color}" class="tree-point tree-point-${kind}" transform="translate(${node.x},${node.y})">
            <title>${escapeHtml(node.name)}</title>
            <circle class="tree-hit" r="${Math.max(radius + 2.7, 6)}"/>
            <circle class="tree-dot" r="${radius}"/>
          </g>`;
        }).join("")}</g>`;
      const counts = [1, 2, 4].map(bit => Object.keys(mask).filter(id => inView(id) && (mask[id] & bit)).length);
      summary.textContent = ascendancy
        ? `${counts[0]} pontos de ascendência no snapshot`
        : `${counts[0]} nós principais · ${counts[1]} marcados no conjunto I · ${counts[2]} no conjunto II`;
      root.querySelector("[data-weapon-filter]").hidden = ascendancy;
      areaButtons.forEach(button => button.setAttribute("aria-pressed", (button.dataset.area === "ascendancy") === ascendancy));
      if (!shown.has(selectedId)) selectedId = visibleNodes.find(id => nodes[id].kind === "start") || "";
      home = fitBounds(visibleNodes.filter(id => ascendancy || marked(id)).map(id => nodes[id]));
      setView(home);
      filterNodes();
      updateInspector(false);
    }

    function selectStage(index) {
      if (!data.stages[index]) return;
      stage = index;
      stageSelect.value = index;
      search.value = "";
      selectedId = "";
      render();
    }

    stageSelect.addEventListener("change", () => {
      const index = Number(stageSelect.value);
      selectStage(index);
      root.dispatchEvent(new CustomEvent("tree-stage-change", { detail: index, bubbles: true }));
    });
    setSelect.addEventListener("change", render);
    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.area) {
        ascendancy = button.dataset.area === "ascendancy";
        search.value = "";
        render();
      } else if (button.dataset.zoom) {
        zoom(Number(button.dataset.zoom));
      } else if (button.hasAttribute("data-fit")) {
        setView(home);
      }
    });
    search.addEventListener("input", filterNodes);
    search.addEventListener("keydown", event => {
      if (event.key !== "Enter") return;
      const [match] = filterNodes();
      if (!match || !search.value.trim()) return;
      selectedId = match;
      nodeSelect.value = match;
      updateInspector(true);
    });
    nodeSelect.addEventListener("change", () => {
      selectedId = nodeSelect.value;
      updateInspector(true);
    });
    graph.addEventListener("click", event => {
      const target = event.target.closest("[data-node]");
      if (!target || drag?.moved) return;
      selectedId = target.dataset.node;
      search.value = "";
      filterNodes();
      updateInspector(false);
    });

    graph.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, view, moved: false };
    });
    graph.addEventListener("pointermove", event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        graph.setPointerCapture(event.pointerId);
      }
      const box = graph.getBoundingClientRect();
      const scale = Math.max(drag.view.width / box.width, drag.view.height / box.height);
      setView({ ...drag.view, x: drag.view.x - dx * scale, y: drag.view.y - dy * scale });
    });
    const endDrag = event => {
      if (drag?.id === event.pointerId) drag.id = null;
    };
    graph.addEventListener("pointerup", endDrag);
    graph.addEventListener("pointercancel", endDrag);
    graph.addEventListener("wheel", event => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      zoom(event.deltaY > 0 ? 1.15 : 0.87);
    }, { passive: false });

    render();
    return { select: selectStage };
  }

  window.mountPoe2PassiveTree = mount;
})();
