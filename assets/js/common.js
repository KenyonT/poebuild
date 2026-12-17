// Utilitários compartilhados entre as páginas.

// Carrega os arquivos listados em data/poe2/manifest.js, na ordem.
function loadPoe2Data({ trees = false } = {}) {
  const data = window.POE2_DATA;
  if (!data) return Promise.resolve();
  const files = [...data.builds, ...(trees ? data.trees : [])];
  return Promise.all(files.map((file) => new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = data.base + file;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => { console.error(`Não foi possível carregar ${file}`); resolve(); };
    document.head.append(script);
  })));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClassName(classId) {
  const found = (window.POE2_CLASSES || []).find((c) => c.id === classId);
  return found ? found.name : classId;
}

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// Card de build usado na lista do PoE 2 e na página inicial.
// "base" é o caminho até a pasta poe2/ a partir da página atual ("" ou "poe2/").
// Link da build: página própria (prévia de link) ou o modelo build.html?id=.
function buildHref(b, base) {
  return `${base}${(window.POE2_STATIC_PAGES || []).includes(b.id) ? `${b.id}.html` : `build.html?id=${encodeURIComponent(b.id)}`}`;
}

// Progresso guardado no navegador: última build aberta e etapa de leveling de cada uma.
const poe2Progress = {
  stageKey: (id) => `poebuild:${id}:stage`,
  checklistKey: (b) => b.checklistKey ?? `poebuild:${b.id}:checklist`,
  read(key, fallback) {
    try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* navegador sem armazenamento */ }
  },
};

function renderBuildCard(b, base) {
  const root = base ? "" : "../";
  const art = b.cardArt ? `${root}${b.cardArt}` : "";
  return `
    <a class="build-card${art ? " build-card--art" : ""}${art && b.cardArtFit === "cover" ? " build-card--cover" : ""}" href="${buildHref(b, base)}">
      ${art ? `<div class="build-card-art" aria-hidden="true"><img src="${escapeHtml(art)}" alt="" width="760" height="760" loading="lazy" decoding="async"></div>` : ""}
      <div class="chips">
        <span class="chip chip--accent">${escapeHtml(b.ascendancy)}</span>
        ${(b.tags || []).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
      </div>
      <h3>${escapeHtml(b.name)}</h3>
      <p class="build-card-skill">${escapeHtml(getClassName(b.class))} · ${escapeHtml(b.mainSkill)}</p>
      ${b.summary ? `<p class="build-card-summary">${escapeHtml(b.summary)}</p>` : ""}
      <footer><span>Patch ${escapeHtml(b.patch)}${b.updated ? ` · ${formatDate(b.updated)}` : ""}</span><span class="build-card-cta">Abrir guia</span></footer>
    </a>`;
}

// Ano no rodapé
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
