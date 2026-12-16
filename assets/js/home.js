// Página inicial: contagem e builds mais recentes do PoE 2.
(function () {
  const builds = [...(window.POE2_BUILDS || [])].sort((a, b) => (b.updated || "").localeCompare(a.updated || ""));
  const count = document.getElementById("poe2-count");
  if (count) count.textContent = `${builds.length} build${builds.length === 1 ? "" : "s"}`;
  const grid = document.getElementById("recent-builds");
  if (grid) grid.innerHTML = builds.slice(0, 3).map((b) => renderBuildCard(b, "poe2/")).join("");
})();
