// Página de listagem de builds do PoE 2: filtros e renderização dos cards.

(function () {
  const builds = window.POE2_BUILDS || [];
  const classes = window.POE2_CLASSES || [];

  const ascendancyArt = {
    Infiltrator: "https://cdn.poe2db.tw/image/Art/2DArt/BaseClassIllustrations/ShadowInfiltratorAscendancy.webp",
  };

  const els = {
    search: document.getElementById("filter-search"),
    cls: document.getElementById("filter-class"),
    asc: document.getElementById("filter-ascendancy"),
    style: document.getElementById("filter-playstyle"),
    grid: document.getElementById("build-grid"),
    count: document.getElementById("build-count"),
  };

  // Popula selects
  classes.forEach((c) => els.cls.add(new Option(c.name, c.id)));

  function fillAscendancies() {
    const current = els.asc.value;
    els.asc.length = 1; // mantém "Todas"
    const list = els.cls.value
      ? (classes.find((c) => c.id === els.cls.value)?.ascendancies || [])
      : classes.flatMap((c) => c.ascendancies);
    list.forEach((a) => els.asc.add(new Option(a, a)));
    if (list.includes(current)) els.asc.value = current;
  }

  const playstyles = [...new Set(builds.map((b) => b.playstyle).filter(Boolean))];
  playstyles.forEach((p) => els.style.add(new Option(p, p)));

  function matches(b) {
    const q = els.search.value.trim().toLowerCase();
    if (q) {
      const haystack = [b.name, b.mainSkill, b.ascendancy, getClassName(b.class), ...(b.tags || [])]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (els.cls.value && b.class !== els.cls.value) return false;
    if (els.asc.value && b.ascendancy !== els.asc.value) return false;
    if (els.style.value && b.playstyle !== els.style.value) return false;
    return true;
  }

  function card(b) {
    const tags = (b.tags || []).map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join("");
    const portrait = Object.hasOwn(ascendancyArt, b.ascendancy) ? ascendancyArt[b.ascendancy] : "";
    return `
      <a class="build-card" href="build.html?id=${encodeURIComponent(b.id)}">
        <div class="tags"><span class="badge accent">${escapeHtml(b.ascendancy)}</span>${tags}</div>
        <div class="card-main">
          <div class="card-text">
            <h3>${escapeHtml(b.name)}</h3>
            <div class="meta">${escapeHtml(getClassName(b.class))} · ${escapeHtml(b.mainSkill)}</div>
          </div>
          ${portrait ? `
            <div class="ascendancy-thumbnail">
              <img src="${escapeHtml(portrait)}" alt="" width="1500" height="1500" loading="lazy">
            </div>` : ""}
        </div>
        ${portrait ? "" : `<p class="summary">${escapeHtml(b.summary)}</p>`}
        <div class="card-foot"><span>Patch ${escapeHtml(b.patch)}${b.updated ? ` · ${formatDate(b.updated)}` : ""}</span><strong>Ver guia</strong></div>
      </a>`;
  }

  function render() {
    const list = builds.filter(matches);
    els.count.textContent = `${list.length} build${list.length === 1 ? "" : "s"}`;
    els.grid.innerHTML = list.length
      ? list.map(card).join("")
      : `<div class="empty-state">Nenhuma build encontrada com esses filtros.</div>`;
  }

  els.cls.addEventListener("change", () => { fillAscendancies(); render(); });
  [els.search, els.asc, els.style].forEach((el) => el.addEventListener("input", render));

  fillAscendancies();
  render();
})();
