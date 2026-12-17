// Página inicial: "Continuar de onde parei" e a lista de builds.
loadPoe2Data().then(function () {
  const builds = [...(window.POE2_BUILDS || [])].sort((a, b) => (b.updated || "").localeCompare(a.updated || ""));
  const grid = document.getElementById("recent-builds");
  if (grid) grid.innerHTML = builds.slice(0, 6).map((b) => renderBuildCard(b, "poe2/")).join("");
  if (builds.length <= 6) document.getElementById("all-builds")?.remove();
  renderContinue(builds);
});

// Mostra a última build aberta, a etapa de leveling e as tarefas feitas.
function renderContinue(builds) {
  const box = document.getElementById("continue");
  const last = poe2Progress.read("poebuild:last", null);
  const build = last && builds.find((b) => b.id === last.id);
  if (!box || !build?.leveling?.length) return;

  const stages = build.leveling;
  const saved = poe2Progress.read(poe2Progress.stageKey(build.id), 0);
  const index = Number.isInteger(saved) && stages[saved] ? saved : 0;
  const done = new Set(poe2Progress.read(poe2Progress.checklistKey(build), []));
  const count = (stage) => stage.tasks.filter((task, i) => done.has(`${stage.key}:${i}`)).length;
  const total = stages.reduce((sum, stage) => sum + stage.tasks.length, 0);
  const totalDone = stages.reduce((sum, stage) => sum + count(stage), 0);
  const stage = stages[index];
  const stageDone = count(stage);
  const finished = totalDone === total;
  const href = buildHref(build, "poe2/");
  const art = build.cardArt ? `<img class="continue-art" src="${escapeHtml(build.cardArt)}" alt="" width="760" height="760" decoding="async">` : "";

  box.innerHTML = `
    <a class="continue-card" href="${href}#${finished ? "endgame" : "leveling"}">
      ${art}
      <div class="continue-body">
        <p class="eyebrow" id="continue-title">Continuar de onde parei</p>
        <h2>${escapeHtml(build.name)}</h2>
        <p class="continue-stage">${finished
          ? "Leveling concluído · próximo passo: endgame"
          : `Leveling · Etapa ${index + 1} de ${stages.length} · Níveis ${escapeHtml(stage.range)}`}</p>
        ${finished ? "" : `<p class="continue-task">${escapeHtml(stage.title.replace(/^N[íi]ve(?:l|is)\s[^·]*·\s*/, ""))} · ${stageDone} de ${stage.tasks.length} tarefas nesta etapa</p>`}
        <div class="continue-meter" role="img" aria-label="${totalDone} de ${total} tarefas de leveling feitas">
          <span style="--done:${total ? totalDone / total : 0}"></span>
        </div>
        <p class="continue-total">${totalDone} de ${total} tarefas de leveling feitas</p>
      </div>
      <span class="button button--primary continue-cta">${finished ? "Ir para o endgame" : "Continuar"}</span>
    </a>`;
  box.hidden = false;
}
