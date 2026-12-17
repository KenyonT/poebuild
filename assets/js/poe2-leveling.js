// Painel de leveling interativo. Os dados vêm da build:
// stages = build.leveling (range, key, title, text, tasks, clear, boss, timing, changes, skills)
// facts  = build.levelingFacts ({ "Gema": [papel, quando libera, como usar] })
// Os nomes das gemas seguem o jogo em inglês.
(function () {
  function skillName(group) {
    return group.name.split(" (")[0];
  }

  function loadProgress(storageKey) {
    try {
      return new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
    } catch {
      return new Set();
    }
  }

  function mount(root, { stages, facts = {}, storageKey }, getTreeLinks) {
    const leveling = stages;
    const progress = loadProgress(storageKey);
    const doneIn = (stage) => stage.tasks.filter((task, position) => progress.has(`${stage.key}:${position}`)).length;
    root.innerHTML = `
      <ol class="stepper" aria-label="Etapas de leveling">${stages.map((stage, index) => `
        <li><button type="button" data-stage="${index}" aria-pressed="false">
          <span class="stepper-dot" aria-hidden="true">${index + 1}</span>
          <span class="stepper-label"><small>Níveis</small>${stage.range}</span>
        </button></li>`).join("")}
      </ol>
      <div id="leveling-stage" class="stage"></div>`;
    const panel = root.querySelector("#leveling-stage");
    const stageButtons = [...root.querySelectorAll("[data-stage]")];
    let active = -1;

    const flow = (items) => `<ol class="flow">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;

    function markDone() {
      stageButtons.forEach((button, pos) => button.classList.toggle("is-done", doneIn(stages[pos]) === stages[pos].tasks.length));
    }

    function renderStage(index) {
      if (index === active || !stages[index]) return;
      active = index;
      const stage = stages[index];
      const entry = leveling[index];
      const treeLinks = getTreeLinks?.(index) || {};
      const previous = new Map((leveling[index - 1]?.skills || []).map(group => [skillName(group), group]));
      stageButtons.forEach((button, pos) => button.setAttribute("aria-pressed", String(pos === index)));
      const cards = entry.skills.map(group => {
        const name = skillName(group);
        const [role, unlock, use] = facts[name] ?? ["Habilidade", "", ""];
        const before = previous.get(name);
        const state = index === 0 ? "" : !before ? "Nova nesta etapa" : before.gems.join() !== group.gems.join() ? "Suportes mudaram" : "";
        const supports = group.gems.map(support => `<li>${renderPoe2GemLabel(support, true)}${before && !before.gems.includes(support) ? '<span class="tag-new">Novo</span>' : ""}</li>`).join("");
        return `<article class="skill-card${state ? " skill-card--changed" : ""}">
          <header>
            <h4>${renderPoe2GemLabel(name)}</h4>
            ${state ? `<span class="tag-new">${state}</span>` : ""}
          </header>
          <p class="skill-card-role">${escapeHtml(role)}<span>${escapeHtml(unlock)}</span></p>
          <p>${escapeHtml(use)}</p>
          <div class="skill-card-supports">
            <h5>Suportes</h5>
            ${supports ? `<ul class="gem-support-list">${supports}</ul>` : '<p class="muted">Sem suporte nesta etapa.</p>'}
          </div>
        </article>`;
      }).join("");
      const done = doneIn(stage);

      panel.innerHTML = `
        <header class="stage-head">
          <div>
            <p class="eyebrow">Etapa ${index + 1} de ${stages.length}</p>
            <h3>${escapeHtml(entry.title)}</h3>
            <p>${escapeHtml(entry.text)}</p>
          </div>
          <div class="actions">
            ${treeLinks.interactive ? '<a href="#arvore" class="button" data-level-tree>Árvore desta etapa</a>' : ""}
            ${treeLinks.official ? `<a href="${escapeHtml(treeLinks.official)}" class="button" target="_blank" rel="noopener">Planner da GGG</a>` : ""}
          </div>
        </header>

        <div class="stage-grid">
          <fieldset class="checklist">
            <legend>O que fazer</legend>
            <div class="checklist-meter" aria-hidden="true"><span style="--done:${done / stage.tasks.length}"></span></div>
            ${stage.tasks.map((task, position) => {
              const key = `${stage.key}:${position}`;
              return `<label><input type="checkbox" data-task="${key}" ${progress.has(key) ? "checked" : ""}><span>${escapeHtml(task)}</span></label>`;
            }).join("")}
            <p class="checklist-count" id="level-progress" aria-live="polite">${done} de ${stage.tasks.length} tarefas feitas</p>
          </fieldset>

          <div class="stage-rotations">
            <article class="rotation"><h4>Grupos</h4>${flow(stage.clear)}</article>
            <article class="rotation"><h4>Chefes</h4>${flow(stage.boss)}<p>${escapeHtml(stage.timing)}</p></article>
          </div>
        </div>

        <h4 id="gemas-da-etapa" class="stage-subhead">Gemas e suportes</h4>
        <p class="muted">${escapeHtml(stage.changes)}</p>
        <div class="skill-grid">${cards}</div>

        <nav class="stage-pager" aria-label="Outras etapas">
          ${index > 0 ? `<button type="button" class="button" data-next="${index - 1}">← Níveis ${stages[index - 1].range}</button>` : "<span></span>"}
          ${index < stages.length - 1
            ? `<button type="button" class="button button--primary" data-next="${index + 1}">Níveis ${stages[index + 1].range} →</button>`
            : '<a href="#endgame" class="button button--primary">Ir para o endgame →</a>'}
        </nav>`;
    }

    function choose(index, focus = false) {
      renderStage(index);
      if (focus) {
        stageButtons[index].focus();
        stageButtons[index].scrollIntoView({ block: "nearest" });
      }
      root.dispatchEvent(new CustomEvent("leveling-stage-change", { detail: index, bubbles: true }));
    }

    root.addEventListener("click", event => {
      const button = event.target.closest("[data-stage], [data-next]");
      if (button) choose(Number(button.dataset.stage ?? button.dataset.next), button.hasAttribute("data-next"));
      if (event.target.closest("[data-level-tree]")) choose(active);
    });
    root.addEventListener("change", event => {
      const key = event.target.dataset.task;
      if (!key) return;
      if (event.target.checked) progress.add(key);
      else progress.delete(key);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...progress]));
      } catch {
        // A marcação continua disponível nesta página quando o navegador bloqueia armazenamento.
      }
      const checked = panel.querySelectorAll("[data-task]:checked").length;
      const total = stages[active].tasks.length;
      panel.querySelector("#level-progress").textContent = `${checked} de ${total} tarefas feitas`;
      panel.querySelector(".checklist-meter span").style.setProperty("--done", checked / total);
      markDone();
    });
    renderStage(0);
    markDone();
    return { select: renderStage, labels: stages.map(stage => stage.range) };
  }

  window.mountPoe2Leveling = mount;
})();
