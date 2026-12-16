// Painel de equipamento por conjunto de armas.
(function () {
  const armorSlots = {
    main: "Mão principal", helmet: "Elmo", amulet: "Amuleto", off: "Mão secundária",
    body: "Peitoral", gloves: "Luvas", boots: "Botas",
    ring1: "Anel 1", ring2: "Anel 2", belt: "Cinto",
  };
  const utilitySlots = {
    life: "Vida", thawing: "Charm 1", axe: "Charm 2", dousing: "Charm 3", mana: "Mana",
  };
  const slotLabels = { ...armorSlots, ...utilitySlots };
  const itemArt = "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/";

  function renderItemStats(item) {
    if (!item?.requires) return "";
    return `<div class="equipment-item-stats">
      ${item.stats.length ? `<dl>${item.stats.map(([label, value]) =>
        `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`).join("")}</dl>` : ""}
      <p class="equipment-requirement"><strong>Requisitos</strong> ${escapeHtml(item.requires)}</p>
      ${[item.implicit, item.mods].filter(lines => lines.length).map(lines => `<ul>
        ${lines.map(line => `<li>${escapeHtml(line)}</li>`).join("")}
      </ul>`).join("")}
    </div>`;
  }

  function mount(root, equipment, gear, sourceUrl) {
    const { sets, shared, items, sourceSection } = equipment;
    const gearBySlot = new Map(gear.map(({ slot, notes }) => [slot, notes]));
    let setIndex = 0;
    let activeSlot = "main";
    const getItem = (slot) => items[sets[setIndex].weapons[slot] ?? shared[slot]];

    root.innerHTML = `
      <div class="equipment-setbar">
        <div class="equipment-sets" role="group" aria-label="Conjunto de armas">
          ${sets.map(({ label, role }, index) => `
            <button type="button" data-set="${index}" aria-pressed="${index === 0}">
              <strong>${escapeHtml(label)}</strong><span>${escapeHtml(role)}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="equipment-layout">
        <div>
          <div class="equipment-board" role="group" aria-label="Armas, armadura e acessórios"></div>
          <div class="equipment-utility" role="group" aria-label="Frascos e Charms"></div>
        </div>
        <div class="equipment-inspector">
          <div data-item-detail aria-live="polite" aria-atomic="true"></div>
          <a data-equipment-source target="_blank" rel="noopener">Ver conjunto no Mobalytics</a>
        </div>
      </div>
      <div class="equipment-tooltip" id="equipment-item-tooltip" role="tooltip" hidden></div>`;

    const setButtons = [...root.querySelectorAll("button[data-set]")];
    const board = root.querySelector(".equipment-board");
    const utility = root.querySelector(".equipment-utility");
    const detail = root.querySelector("[data-item-detail]");
    const source = root.querySelector("[data-equipment-source]");
    const tooltip = root.querySelector(".equipment-tooltip");

    let tooltipAnchor;
    function hideTooltip() {
      tooltipAnchor?.removeAttribute("aria-describedby");
      tooltipAnchor = null;
      tooltip.hidden = true;
    }

    function showTooltip(anchor) {
      const item = getItem(anchor.dataset.slot);
      if (!item?.requires || tooltipAnchor === anchor) return;
      hideTooltip();
      tooltip.innerHTML = `<header><strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.kind)}</span></header>${renderItemStats(item)}`;
      tooltip.hidden = false;
      const bounds = anchor.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = tooltip;
      const margin = 8;
      const boardRight = board.getBoundingClientRect().right + margin;
      const right = bounds.right;
      const left = bounds.left - width;
      const x = boardRight + width <= innerWidth - margin ? boardRight
        : right + width <= innerWidth - margin ? right : left;
      tooltip.style.left = `${Math.max(margin, x)}px`;
      tooltip.style.top = `${Math.max(margin, Math.min(bounds.top, innerHeight - height - margin))}px`;
      anchor.setAttribute("aria-describedby", tooltip.id);
      tooltipAnchor = anchor;
    }

    function handleLeave(event) {
      if (!tooltipAnchor || tooltipAnchor.contains(event.relatedTarget)) return;
      hideTooltip();
    }

    root.addEventListener("pointerover", event => {
      if (event.pointerType === "touch") return;
      const anchor = event.target.closest("button[data-slot]");
      if (anchor) showTooltip(anchor);
    });
    root.addEventListener("pointerout", handleLeave);
    root.addEventListener("focusin", event => {
      if (event.target.matches("button[data-slot]:focus-visible")) showTooltip(event.target);
    });
    root.addEventListener("focusout", handleLeave);
    root.addEventListener("keydown", event => {
      if (event.key === "Escape") hideTooltip();
    });
    window.addEventListener("resize", hideTooltip);
    window.addEventListener("scroll", event => {
      if (event.target !== tooltip) hideTooltip();
    }, true);

    function renderSlot(slot) {
      const label = slotLabels[slot];
      const item = getItem(slot);
      return `<button type="button" class="equipment-slot${item ? "" : " is-empty"}"
        data-slot="${slot}" aria-label="${escapeHtml(`${label}: ${item?.name ?? "Vazio"}`)}"
        aria-pressed="${slot === activeSlot}">
        <span class="equipment-slot-art">${item ? `<img src="${escapeHtml(itemArt + item.art)}" alt="" loading="lazy">` : "Vazio"}</span>
        <span class="equipment-slot-label">${escapeHtml(label)}</span>
      </button>`;
    }

    function renderDetail() {
      const item = getItem(activeSlot);
      const notes = item?.notes ?? gearBySlot.get(item?.gearSlot);
      detail.innerHTML = `
        <p class="equipment-detail-slot">${escapeHtml(slotLabels[activeSlot])} · ${escapeHtml(sets[setIndex].label)}</p>
        <h4>${escapeHtml(item?.name ?? "Espaço vazio")}</h4>
        ${renderItemStats(item)}
        ${notes ? `<p>${escapeHtml(notes)}</p>` : item ? "" : "<p>Este espaço está livre no conjunto selecionado.</p>"}`;
    }

    function renderSet(index) {
      hideTooltip();
      setIndex = index;
      setButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      board.innerHTML = Object.keys(armorSlots).map(renderSlot).join("");
      utility.innerHTML = Object.keys(utilitySlots).map(renderSlot).join("");
      const url = new URL(sourceUrl);
      if (index === 1) url.searchParams.set("weaponSet", "set2");
      url.hash = sourceSection;
      source.href = url.href;
      renderDetail();
    }

    setButtons.forEach((button, index) => button.addEventListener("click", () => renderSet(index)));
    root.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-slot]");
      if (!button) return;
      root.querySelector("button[data-slot][aria-pressed=true]")?.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
      activeSlot = button.dataset.slot;
      renderDetail();
    });
    renderSet(0);
  }

  window.mountPoe2Equipment = mount;
})();
