(function () {
  const planner = "https://pathofexile2.com/game/passive-skill-tree/";

  function getUrl(config, index) {
    const nodes = config?.stages[index]?.nodes;
    if (!nodes) return "";
    // O link v7 guarda classe e ascendência, seguidas dos nós e suas opções.
    const data = [0, 0, 0, 7, config.classIndex, config.ascendancyIndex];
    const appendId = value => data.push(value >> 8, value & 255);
    appendId(nodes.length);
    for (const [id, allocation = 0, override] of nodes) {
      appendId(id);
      appendId((allocation ? 1 : 0) | (override ? 2 : 0));
      if (allocation) data.push(allocation);
      if (override) appendId(override);
    }
    return planner + btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_");
  }

  function mount(root, config) {
    const entries = config.stages;
    root.innerHTML = `
      <div class="official-tree">
        <label for="tree-stage">Etapa da build</label>
        <select id="tree-stage" data-tree-stage>${entries.map((entry, index) =>
          `<option value="${index}">${escapeHtml(entry.label)}</option>`).join("")}</select>
        <a class="btn" data-official-tree target="_blank" rel="noopener">Abrir no planner oficial</a>
      </div>
      <p class="official-tree-note">O site da GGG abre em outra aba com os nós da etapa selecionada.</p>`;

    const stage = root.querySelector("[data-tree-stage]");
    const link = root.querySelector("[data-official-tree]");
    function select(index) {
      const url = getUrl(config, index);
      if (!url) return;
      stage.value = index;
      link.href = url;
    }
    stage.addEventListener("change", () => {
      const index = Number(stage.value);
      select(index);
      root.dispatchEvent(new CustomEvent("tree-stage-change", { detail: index, bubbles: true }));
    });
    select(0);
    return { select };
  }

  window.getPoe2OfficialTreeUrl = getUrl;
  window.mountPoe2PassiveTree = mount;
})();
