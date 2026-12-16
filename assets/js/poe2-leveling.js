// Painel de leveling da build de Shadow. Os nomes das gemas seguem o jogo em inglês.
(function () {
  const stages = [
    {
      range: "1–5", key: "1-5",
      tasks: [
        "Pegue Shroud na praia, equipe uma adaga no conjunto II e mantenha a arma de armadilhas no I.",
        "Corte Viper Strike ao chegar à cidade e Ethereal Knives com a gema de Clearfell.",
        "Use a gema do Devourer para Freezing Trap. Separe uma gema extra para Frost Bomb.",
        "Passe por Beira e Areagne. No nível 5, melhore uma Clay Trap e enfrente o Rust King."
      ],
      clear: ["Shroud", "Ethereal Knives", "Freezing Trap"],
      boss: ["Shroud", "Ethereal Knives", "Freezing Trap"],
      timing: "Use Ethereal Knives em furtividade para aplicar Impale. Enquanto Freezing Trap recarrega, use Viper Strike no alvo empalado. Se não houver Impales, use Shrapnel Trap.",
      changes: "Primeiros suportes, em ordem: Brutality I, Ice Bite I, Concentrated Area e Elemental Armament I. Reserve os dois últimos para Concussive Trap."
    },
    {
      range: "6–14", key: "6-14",
      tasks: [
        "Com a gema de habilidade de nível 3 do Rust King, corte Concussive Trap e equipe-a no nível 6.",
        "Transfira Brutality I de Viper Strike para Shrapnel Trap. Use Concentrated Area e Elemental Armament I em Concussive Trap.",
        "Pegue 30 Spirit no King in the Mists para ativar Herald of Ice. A habilidade fica disponível no nível 10.",
        "Compre uma Clamping Trap de bom DPS no nível 11. No nível 14, corte Thunderstorm com gema de habilidade de nível 5."
      ],
      clear: ["Shrapnel Trap", "Freezing Trap"],
      boss: ["4× Shrapnel Trap", "Thunderstorm, quando disponível", "Frost Bomb", "Até 2× Freezing Trap", "Congelou? Concussive Trap", "Shroud"],
      timing: "Acione as Shrapnel na posição do chefe para aplicar Impale. Thunderstorm ajuda a acumular gelo, e Frost Bomb aplica Exposure. Gaste as cargas de Concussive enquanto o chefe estiver congelado.",
      changes: "Se a vida do chefe cair pouco, priorize dano adicionado a ataques nas luvas e nos anéis e atualize a arma. Antes do nível 14, faça a mesma rotação sem Thunderstorm."
    },
    {
      range: "15–30", key: "15-30",
      tasks: [
        "No nível 16, priorize uma Urn Trap com dois encaixes. Use as runas e moedas que guardou.",
        "Faça a primeira ascendência e pegue Expert Planning. Tire Ethereal Knives quando Shrapnel já sustentar os Impales.",
        "No nível 22, corte Freezing Mark e Elemental Weakness com gemas de habilidade de nível 7. A marca substitui Thunderstorm.",
        "Use Potent Exposure em Frost Bomb. Reserve a Lesser Jeweller’s Orb de Buried Shrines para o terceiro suporte de Concussive Trap."
      ],
      clear: ["Shrapnel Trap", "Freezing Trap ou Fire Trap"],
      boss: ["4× Shrapnel Trap", "Frost Bomb", "Freezing Mark", "Elemental Weakness", "Até 2× Freezing Trap", "Congelou? Até 3× Concussive Trap", "Shroud"],
      timing: "Espere o acerto das Shrapnel antes da primeira Freezing. Se o gelo subir pouco, acrescente 2 Shrapnel, deixe que acertem e jogue a segunda Freezing. Se ainda faltar gelo, repita Impale e Freezing. Use Shroud depois da janela de dano para devolver uma carga.",
      changes: "O planner inclui suportes de chegada posterior. Magnified Area II e Elemental Focus são de tier 3. Rapid Attacks II é de tier 4. Continue com os suportes anteriores até obter as gemas brutas correspondentes."
    },
    {
      range: "31–51", key: "31-51",
      tasks: [
        "Olhe a Spike Trap no nível 33 e compare o dano físico com sua Urn Trap. Compare novamente as bases no nível 46.",
        "Na segunda ascendência, pegue Target: The Lord’s Labyrinth. Dart Traps entram como habilidade concedida.",
        "Tenha dano de raio adicionado a ataques para ativar Living Lightning II em Dart Traps.",
        "Com 60 Spirit, mantenha Herald of Ice e Scrap Collector. Adicione Deep Freeze à Freezing Trap para alongar a janela de gelo."
      ],
      clear: ["Shrapnel Trap", "Freezing Trap ou Fire Trap"],
      boss: ["4× Shrapnel Trap", "Frost Bomb", "Freezing Mark", "Elemental Weakness", "Freezing Trap até congelar", "Shroud", "Até 4× Concussive Trap", "Detonate, se equipada"],
      timing: "Use Detonate somente se conseguiu manter a furtividade e acumular as armadilhas. Se a janela estiver acabando, solte as Concussive disponíveis assim que congelar.",
      changes: "Ice Bite II usa suporte de tier 3. Adicione os demais suportes à medida que aparecerem. Detonate é a opção da rotação avançada e não entra na lista de gemas exportada."
    },
    {
      range: "52+", key: "52",
      tasks: [
        "Substitua Fire Trap por Null Trap. A gema já pode ser cortada no nível 41.",
        "Marque o conjunto I para as armadilhas, Freezing Mark e Elemental Weakness. Marque II para Frost Bomb e Shroud.",
        "Adicione Cold Attunement em Concussive Trap. Use Efficiency I e Prolonged Duration I em Elemental Weakness.",
        "Continue de Concussive até ter seis pontos de ascendência e Target: Maligaro’s Workshop para jogar de Cluster Trap."
      ],
      clear: ["Shrapnel Trap", "Null Trap"],
      boss: ["4× Shrapnel Trap", "Frost Bomb", "Freezing Mark", "Elemental Weakness", "Freezing Trap até congelar", "Concussive Trap"],
      timing: "Use Shroud para recuperar uma carga. Se a furtividade e a duração do congelamento permitirem, acumule Concussive antes de Detonate.",
      changes: "A aba 52+ mostra o snapshot de Concussive. Se estiver migrando para Cluster Trap, confira a alocação de Mapas na árvore."
    }
  ];

  const facts = {
    "Shrapnel Trap": ["Aplicar Impale", "Concedida pela arma", "Abra o combate. As outras armadilhas aproveitam os Impales que acertaram o alvo."],
    "Viper Strike": ["Preencher recarga", "Primeira cidade", "Use no alvo já empalado enquanto sua armadilha de gelo recarrega."],
    "Freezing Trap": ["Congelar", "Início · gema do Devourer na rota", "Aumente a gema ao longo da campanha. Dê prioridade a ela quando demorar para congelar."],
    "Ethereal Knives": ["Aplicar Impale", "Clearfell na rota", "Use enquanto está furtivo pelo Shroud. Sai após Expert Planning."],
    "Frost Bomb": ["Exposure de frio", "Início · gema extra", "Mantenha a gema atualizada e use antes de congelar o chefe."],
    "Shroud": ["Mobilidade e recarga", "Praia · precisa de adaga", "Ao usar, devolve uma carga das armadilhas. Abates renovam a recarga de Shroud."],
    "Concussive Trap": ["Dano no chefe congelado", "Nível 6 · gema de habilidade 3", "Solte as cargas na janela de gelo. Antes de Elemental Focus, use os dois primeiros suportes."],
    "Thunderstorm": ["Acelerar congelamento", "Nível 14 · gema de habilidade 5", "Drenched ajuda a encher a barra de gelo. Retire ao liberar Freezing Mark."],
    "Herald of Ice": ["Limpeza", "Nível 10 · 30 Spirit", "Pegue Spirit no King in the Mists."],
    "Freezing Mark": ["Acelerar congelamento", "Nível 22 · gema de habilidade 7", "Marque o chefe ou raro antes de jogar Freezing Trap."],
    "Elemental Weakness": ["Maldição elemental", "Nível 22 · gema de habilidade 7", "Use antes da Freezing Trap no chefe."],
    "Fire Trap": ["Limpeza", "Nível 14 · gema de habilidade 5", "Use após Shrapnel nos grupos. A lista do autor passa a usar Fire a partir da etapa 15–30."],
    "Scrap Collector": ["Remanescentes", "Gema de Spirit · reserva 30", "A etapa 31–51 começa a usá-la junto de Herald of Ice quando há 60 Spirit."],
    "Dart Traps": ["Dano automático", "Segunda ascendência", "Ganhe a habilidade por Target: The Lord’s Labyrinth. Inclua dano de raio para Living Lightning II."],
    "Null Trap": ["Limpeza tardia", "Nível 41 · gema de habilidade 11", "O setup 52+ usa Null Trap no lugar de Fire Trap."],
  };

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

  function mount(root, leveling, getTreeLinks) {
    const storageKey = "poebuild:shadow-fubgun-1.0:checklist";
    const progress = loadProgress(storageKey);
    const buttons = stages.map((stage, index) => `
      <button type="button" data-stage="${index}" aria-pressed="false">Níveis ${stage.range}</button>`).join("");
    root.innerHTML = `
      <div class="guide-controls" role="group" aria-label="Etapa de leveling">${buttons}</div>
      <div id="leveling-stage"></div>`;
    const panel = root.querySelector("#leveling-stage");
    const stageButtons = [...root.querySelectorAll("[data-stage]")];
    let active = -1;

    const flow = (items) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    function renderStage(index) {
      if (index === active || !stages[index]) return;
      active = index;
      const stage = stages[index];
      const entry = leveling[index];
      const treeLinks = getTreeLinks?.(index) || {};
      const previous = new Map((leveling[index - 1]?.skills || []).map(group => [skillName(group), group]));
      const stageCounts = stage.tasks.filter((task, position) => progress.has(`${stage.key}:${position}`)).length;
      stageButtons.forEach((button, pos) => button.setAttribute("aria-pressed", pos === index));
      const rows = entry.skills.map(group => {
        const name = skillName(group);
        const [role, unlock, use] = facts[name];
        const before = previous.get(name);
        const state = index === 0 ? "" : !before ? "Entra nesta etapa" : before.gems.join() !== group.gems.join() ? "Suportes atualizados" : "";
        const supports = group.gems.map(support => `<li>${renderPoe2GemLabel(support, true)}${before && !before.gems.includes(support) ? ' <strong>Novo</strong>' : ''}</li>`).join("");
        return `<article class="level-gem">
          <h4>${renderPoe2GemLabel(name)}</h4>
          <p class="level-gem-role">${escapeHtml(role)} <span>· ${escapeHtml(unlock)}</span></p>
          ${state ? `<span class="level-gem-update">${state}</span>` : ""}
          <p>${escapeHtml(use)}</p>
          <div class="gem-supports"><strong>Suportes</strong>
          ${supports ? `<ul class="gem-support-list">${supports}</ul>` : '<span>Sem suporte nesta etapa</span>'}</div>
        </article>`;
      }).join("");

      panel.innerHTML = `
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.text)}</p>
        <div class="level-navigation">
          <a href="#gemas-da-etapa" class="btn">Gemas e suportes</a>
          ${treeLinks.interactive ? '<a href="#arvore" class="btn" data-level-tree>Árvore interativa desta etapa</a>' : ""}
          <a href="${treeLinks.official ? escapeHtml(treeLinks.official) : "#arvore"}" class="btn" data-level-tree
            ${treeLinks.official ? 'target="_blank" rel="noopener"' : ""}>Árvore oficial desta etapa</a>
        </div>
        <fieldset class="level-checklist">
          <legend>O que fazer nesta etapa</legend>
          ${stage.tasks.map((task, position) => {
            const key = `${stage.key}:${position}`;
            return `<label><input type="checkbox" data-task="${key}" ${progress.has(key) ? "checked" : ""}><span>${escapeHtml(task)}</span></label>`;
          }).join("")}
          <small id="level-progress" aria-live="polite">${stageCounts} de ${stage.tasks.length} tarefas marcadas</small>
        </fieldset>
        <div class="level-rotations">
          <div><h4>Grupos</h4><ol class="rotation-flow">${flow(stage.clear)}</ol></div>
          <div><h4>Chefes</h4><ol class="rotation-flow">${flow(stage.boss)}</ol><p>${escapeHtml(stage.timing)}</p></div>
        </div>
        <h4 id="gemas-da-etapa" class="stage-anchor">Gemas e suportes</h4>
        <p>${escapeHtml(stage.changes)}</p>
        <div class="level-gems">${rows}</div>
        <div class="level-navigation">
          ${index > 0 ? `<button type="button" class="btn" data-next="${index - 1}">Voltar · ${stages[index - 1].range}</button>` : ""}
          ${index < stages.length - 1 ? `<button type="button" class="btn" data-next="${index + 1}">Avançar · ${stages[index + 1].range}</button>` : '<a href="#endgame" class="btn">Ir para mapas</a>'}
        </div>`;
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
      panel.querySelector("#level-progress").textContent = `${checked} de ${stages[active].tasks.length} tarefas marcadas`;
    });
    renderStage(0);
    return { select: renderStage, labels: stages.map(stage => stage.range) };
  }

  window.mountPoe2Leveling = mount;
})();
