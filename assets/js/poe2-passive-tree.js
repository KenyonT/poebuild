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
    const hasMobalytics = entries.some(entry => entry.mobalyticsUrl);
    root.innerHTML = `
      <div class="toolbar">
        <label class="field">
          <span>Etapa da build</span>
          <select id="tree-stage" data-tree-stage>${entries.map((entry, index) =>
            `<option value="${index}">${escapeHtml(entry.label)}</option>`).join("")}</select>
        </label>
        <div class="toolbar-links">
          ${config.viewerUrl ? '<a class="button" data-tree-full target="_blank" rel="noopener">Abrir em nova aba</a>' : ""}
          ${hasMobalytics ? '<a class="button" data-mobalytics-tree target="_blank" rel="noopener">Mobalytics</a>' : ""}
          <a class="button" data-official-tree target="_blank" rel="noopener">Planner da GGG</a>
        </div>
      </div>
      ${config.viewerUrl ? '<iframe class="tree-frame" title="Árvore interativa da build" loading="lazy"></iframe>' : ""}`;

    const stage = root.querySelector("[data-tree-stage]");
    const link = root.querySelector("[data-official-tree]");
    const mobalytics = root.querySelector("[data-mobalytics-tree]");
    const full = root.querySelector("[data-tree-full]");
    const frame = root.querySelector(".tree-frame");
    let ready = false;

    function notifyFrame(index) {
      frame.contentWindow.postMessage({ type: "poebuild-shadow-tree-select", index }, location.origin);
    }

    function select(index, fromFrame = false) {
      if (!entries[index]) return;
      const url = getUrl(config, index);
      stage.value = index;
      link.hidden = !url;
      if (url) link.href = url;
      if (mobalytics) {
        mobalytics.hidden = !entries[index].mobalyticsUrl;
        if (!mobalytics.hidden) mobalytics.href = entries[index].mobalyticsUrl;
      }
      if (frame) {
        const viewer = new URL(config.viewerUrl, document.baseURI);
        viewer.searchParams.set("variante", index);
        full.href = viewer.href;
        if (!frame.hasAttribute("src")) frame.src = viewer.href;
        else if (ready && !fromFrame) notifyFrame(index);
      }
    }

    function publishStage(index) {
      root.dispatchEvent(new CustomEvent("tree-stage-change", { detail: index, bubbles: true }));
    }

    stage.addEventListener("change", () => {
      const index = Number(stage.value);
      select(index);
      publishStage(index);
      root.closest("#arvore")?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    if (frame) {
      frame.addEventListener("load", () => {
        ready = true;
        notifyFrame(Number(stage.value));
      });
      window.addEventListener("message", event => {
        if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
        if (event.data?.type === "poebuild-shadow-tree-height") {
          const height = Number(event.data.height);
          if (height > 200) frame.style.height = `${height + 2}px`;
          return;
        }
        if (event.data?.type !== "poebuild-shadow-tree-changed") return;
        const index = event.data.index;
        if (!Number.isInteger(index) || !entries[index]) return;
        select(index, true);
        publishStage(index);
      });
    }
    select(0);
    return { select };
  }

  window.getPoe2OfficialTreeUrl = getUrl;
  window.mountPoe2PassiveTree = mount;
})();
