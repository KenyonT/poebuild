// Página de detalhe de uma build do PoE 2 (build.html?id=...).

(function () {
  const id = new URLSearchParams(location.search).get("id");
  const build = (window.POE2_BUILDS || []).find((b) => b.id === id);
  const root = document.getElementById("build-root");

  if (!build) {
    root.innerHTML = `
      <div class="empty-state">
        Build não encontrada. <a href="index.html">Voltar para a lista de builds</a>.
      </div>`;
    return;
  }

  // Garante que campos de lista omitidos não quebrem a página
  ["pros", "cons", "skills", "ascendancyOrder", "gear", "leveling", "changelog", "tags"]
    .forEach((key) => { if (!Array.isArray(build[key])) build[key] = []; });

  document.title = `${build.name} — PoE 2 Builds`;
  const soon = `<p class="placeholder">Conteúdo em breve.</p>`;
  const list = (items) => items.map((i) => `<li>${escapeHtml(i)}</li>`).join("");

  const sections = [
    {
      id: "visao-geral",
      title: "Visão geral",
      html: () => {
        const overview = build.overview ? `<p>${escapeHtml(build.overview)}</p>` : soon;
        const proscons = build.pros.length || build.cons.length
          ? `<div class="pros-cons">
               <div class="pros"><h3>Prós</h3><ul>${list(build.pros)}</ul></div>
               <div class="cons"><h3>Contras</h3><ul>${list(build.cons)}</ul></div>
             </div>`
          : "";
        return overview + proscons;
      },
    },
    {
      id: "habilidades",
      title: "Habilidades e gemas",
      html: () => build.skills.length
        ? build.skills.map((g) => `
            <div class="gem-group">
              <h4>${escapeHtml(g.name)}</h4>
              <ul>${list(g.gems || [])}</ul>
            </div>`).join("")
        : soon,
    },
    {
      id: "arvore",
      title: "Árvore passiva",
      html: () => build.passiveTreeUrl
        ? `<a class="btn" href="${escapeHtml(build.passiveTreeUrl)}" target="_blank" rel="noopener">Abrir árvore passiva</a>`
        : soon,
    },
    {
      id: "ascendencia",
      title: "Ascendência",
      html: () => build.ascendancyOrder.length
        ? `<ol>${list(build.ascendancyOrder)}</ol>`
        : soon,
    },
    {
      id: "equipamentos",
      title: "Equipamentos",
      html: () => build.gear.length
        ? `<table class="data">
             <thead><tr><th>Slot</th><th>Item</th><th>Notas</th></tr></thead>
             <tbody>${build.gear.map((g) => `
               <tr><td>${escapeHtml(g.slot)}</td><td>${escapeHtml(g.item)}</td><td>${escapeHtml(g.notes)}</td></tr>`).join("")}
             </tbody>
           </table>`
        : soon,
    },
    {
      id: "leveling",
      title: "Leveling",
      html: () => build.leveling.length
        ? build.leveling.map((s) => `<h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.text)}</p>`).join("")
        : soon,
    },
    {
      id: "pob",
      title: "Path of Building",
      html: () => build.pobCode
        ? `<div class="code-box">
             <textarea id="pob-code" readonly>${escapeHtml(build.pobCode)}</textarea>
             <button class="btn" id="copy-pob" type="button">Copiar</button>
           </div>`
        : soon,
    },
    {
      id: "changelog",
      title: "Histórico de alterações",
      html: () => build.changelog.length
        ? `<ul>${build.changelog.map((c) => `<li><strong>${formatDate(c.date)}</strong> — ${escapeHtml(c.text)}</li>`).join("")}</ul>`
        : soon,
    },
  ];

  const tags = (build.tags || []).map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join("");

  root.innerHTML = `
    <div class="page-header">
      <div class="breadcrumb"><a href="index.html">PoE 2</a> / ${escapeHtml(build.name)}</div>
      <div class="tags"><span class="badge accent">${escapeHtml(build.ascendancy)}</span>${tags}</div>
      <h1 style="margin-top:12px">${escapeHtml(build.name)}</h1>
      <p>${escapeHtml(getClassName(build.class))} · ${escapeHtml(build.mainSkill)} ·
         Patch ${escapeHtml(build.patch)} · Orçamento ${escapeHtml(build.budget)} ·
         Atualizada em ${formatDate(build.updated)}</p>
    </div>
    <div class="build-layout">
      <nav class="build-toc">
        ${sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("")}
      </nav>
      <div>
        ${sections.map((s) => `
          <section class="section" id="${s.id}">
            <h2>${s.title}</h2>
            ${s.html()}
          </section>`).join("")}
      </div>
    </div>`;

  const copyBtn = document.getElementById("copy-pob");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(build.pobCode);
      copyBtn.textContent = "Copiado!";
      setTimeout(() => (copyBtn.textContent = "Copiar"), 1500);
    });
  }
})();
