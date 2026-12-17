// Painel de equipamento por conjunto de armas, no layout de inventário do jogo.
// Não há item selecionado: a ficha aparece ao passar o mouse, ao focar pelo teclado
// ou ao tocar no item em telas de toque.
(function () {
  const armorSlots = {
    main: "Mão principal", helmet: "Elmo", amulet: "Amuleto", off: "Mão secundária",
    body: "Peitoral", gloves: "Luvas", boots: "Botas",
    ring1: "Anel 1", ring2: "Anel 2", belt: "Cinto",
  };
  const utilitySlots = {
    life: "Frasco de vida", thawing: "Charm 1", axe: "Charm 2", dousing: "Charm 3", mana: "Frasco de mana",
  };
  const slotLabels = { ...armorSlots, ...utilitySlots };
  const itemArt = "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/";

  const runeSocketArt = "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/uiimages/ingame/runesocketfilled.avif";

  // Cor da borda pela raridade, como no jogo. O campo "rarity" do item tem prioridade.
  function rarityOf(slot, item) {
    if (item.rarity) return item.rarity;
    if (/único/i.test(item.kind ?? "")) return "unique";
    if (slot in utilitySlots) return "magic";
    return "rare";
  }

  function renderItemStats(item) {
    if (!item?.requires && !item?.mods?.length && !item?.implicit?.length && !item?.stats?.length) return "";
    return `<div class="equipment-item-stats">
      ${item.stats?.length ? `<dl>${item.stats.map(([label, value]) =>
        `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`).join("")}</dl>` : ""}
      ${item.requires ? `<p class="equipment-requirement"><strong>Requisitos</strong> ${escapeHtml(item.requires)}</p>` : ""}
      ${[item.implicit, item.mods].filter(lines => lines?.length).map(lines => `<ul>
        ${lines.map(line => `<li>${escapeHtml(line)}</li>`).join("")}
      </ul>`).join("")}
    </div>`;
  }

  function mount(root, equipment, gear, sourceUrl) {
    let { sets, shared, items, runes = {}, sourceSection } = equipment;
    let plannerUrl = sourceUrl;
    const gearBySlot = new Map(gear.map(({ slot, notes }) => [slot, notes]));
    let setIndex = 0;
    const getItem = (slot) => items[sets[setIndex].weapons[slot] ?? shared[slot]];

    root.innerHTML = `
      <div class="equipment-panel">
        <div class="equipment-sets" role="group" aria-label="Conjunto de armas">
          ${sets.map(({ label, role }, index) => `
            <button type="button" data-set="${index}" aria-pressed="${index === 0}" title="${escapeHtml(role)}">${escapeHtml(label)}</button>`).join("")}
        </div>
        <p class="equipment-set-role" aria-live="polite"></p>
        <div class="equipment-board" role="group" aria-label="Armas, armadura e acessórios"></div>
        <div class="equipment-utility" role="group" aria-label="Frascos e Charms"></div>
        <p class="equipment-hint"><span class="hint-mouse">Passe o mouse sobre um item ou uma runa para ver os atributos.</span><span class="hint-touch">Toque em um item ou numa runa para ver os atributos.</span> <a data-equipment-source target="_blank" rel="noopener">Ver conjunto no Mobalytics</a></p>
      </div>
      <div class="equipment-tooltip" id="equipment-item-tooltip" role="tooltip" hidden></div>`;

    const setButtons = [...root.querySelectorAll("button[data-set]")];
    const roleText = root.querySelector(".equipment-set-role");
    const board = root.querySelector(".equipment-board");
    const utility = root.querySelector(".equipment-utility");
    const source = root.querySelector("[data-equipment-source]");
    const tooltip = root.querySelector(".equipment-tooltip");

    let tooltipAnchor;
    function hideTooltip() {
      tooltipAnchor?.removeAttribute("aria-describedby");
      tooltipAnchor = null;
      tooltip.hidden = true;
    }

    function showTooltip(anchor) {
      const slot = anchor.dataset.slot;
      const runeId = anchor.dataset.rune;
      const item = runeId ? runes[runeId] : getItem(slot);
      if (!item || tooltipAnchor === anchor) return;
      hideTooltip();
      const notes = item.notes ?? gearBySlot.get(item.gearSlot);
      tooltip.dataset.rarity = runeId ? "rune" : rarityOf(slot, item);
      tooltip.innerHTML = `<header><strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.kind ?? slotLabels[slot])}</span></header>
        ${renderItemStats(item)}
        ${notes ? `<p class="equipment-notes">${escapeHtml(notes)}</p>` : ""}`;
      tooltip.hidden = false;
      // Ao lado do item: à direita se couber, senão à esquerda, senão abaixo.
      const bounds = anchor.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = tooltip;
      const margin = 8;
      let x = bounds.right + margin;
      let y = bounds.top;
      if (x + width > innerWidth - margin) x = bounds.left - width - margin;
      if (x < margin) {
        x = Math.min(Math.max(margin, bounds.left), innerWidth - width - margin);
        y = bounds.bottom + margin;
        if (y + height > innerHeight - margin) y = bounds.top - height - margin;
      }
      tooltip.style.left = `${Math.max(margin, x)}px`;
      tooltip.style.top = `${Math.max(margin, Math.min(y, innerHeight - height - margin))}px`;
      anchor.setAttribute("aria-describedby", tooltip.id);
      tooltipAnchor = anchor;
    }

    const anchorFrom = target => target.closest?.("[data-rune], [data-slot]");

    root.addEventListener("pointerover", event => {
      if (event.pointerType === "touch") return;
      const anchor = anchorFrom(event.target);
      if (anchor) showTooltip(anchor);
    });
    root.addEventListener("pointerout", event => {
      if (event.pointerType === "touch" || !tooltipAnchor || tooltipAnchor.contains(event.relatedTarget)) return;
      hideTooltip();
    });
    // Em telas de toque não existe "passar o mouse": um toque abre a ficha e outro fecha.
    root.addEventListener("pointerup", event => {
      if (event.pointerType !== "touch") return;
      const anchor = anchorFrom(event.target);
      if (anchor && anchor === tooltipAnchor) hideTooltip();
      else if (anchor) showTooltip(anchor);
    });
    document.addEventListener("pointerdown", event => {
      if (tooltipAnchor && !anchorFrom(event.target)) hideTooltip();
    });
    root.addEventListener("focusin", event => {
      const anchor = anchorFrom(event.target);
      if (anchor?.matches(":focus-visible")) showTooltip(anchor);
    });
    root.addEventListener("focusout", event => {
      if (tooltipAnchor && !tooltipAnchor.contains(event.relatedTarget)) hideTooltip();
    });
    root.addEventListener("keydown", event => {
      if (event.key === "Escape") hideTooltip();
    });
    window.addEventListener("resize", hideTooltip);
    window.addEventListener("scroll", hideTooltip, { passive: true, capture: true });

    function renderSlot(slot) {
      const label = slotLabels[slot];
      const item = getItem(slot);
      if (!item) {
        return `<div class="equipment-slot slot-${slot} is-empty" aria-label="${escapeHtml(`${label}: vazio`)}" role="img"></div>`;
      }
      return `<div class="equipment-slot slot-${slot} rarity-${rarityOf(slot, item)}" data-slot="${slot}" tabindex="0"
        role="${item.sockets?.length ? "group" : "img"}" aria-label="${escapeHtml(`${label}: ${item.name}`)}">
        <img src="${escapeHtml(itemArt + item.art)}" alt="" loading="lazy" decoding="async">
        ${item.sockets?.length ? `<div class="equipment-sockets">${item.sockets.map((id, i) =>
          `<button type="button" class="equipment-rune" data-rune="${escapeHtml(id)}" aria-label="${escapeHtml(`Encaixe ${i + 1}: ${runes[id].name}`)}">
            <img src="${runeSocketArt}" alt="" loading="lazy" decoding="async">
          </button>`).join("")}</div>` : ""}
      </div>`;
    }

    function renderSet(index) {
      hideTooltip();
      setIndex = index;
      setButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
      roleText.textContent = sets[index].role ?? "";
      board.innerHTML = Object.keys(armorSlots).map(renderSlot).join("");
      utility.innerHTML = Object.keys(utilitySlots).map(renderSlot).join("");
      const url = new URL(plannerUrl);
      if (index > 0) url.searchParams.set("weaponSet", `set${index + 1}`);
      url.hash = sourceSection;
      source.href = url.href;
    }

    setButtons.forEach((button, index) => button.addEventListener("click", () => renderSet(index)));
    renderSet(0);
    return {
      selectVariant(override, url) {
        sets = override?.sets ?? equipment.sets;
        shared = { ...equipment.shared, ...override?.shared };
        items = { ...equipment.items, ...override?.items };
        sourceSection = override?.sourceSection ?? equipment.sourceSection;
        plannerUrl = url ?? sourceUrl;
        renderSet(setIndex);
      },
    };
  }

  window.mountPoe2Equipment = mount;
})();
