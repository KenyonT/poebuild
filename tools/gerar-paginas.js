// Gera uma página HTML por build (poe2/<id>.html) para a prévia de link
// no Discord e no WhatsApp mostrar o nome, o resumo e a imagem da build.
// Essas páginas são cópias de poe2/build.html com o <head> preenchido.
//
// Rode na raiz do repositório sempre que:
//   - adicionar ou renomear uma build;
//   - mudar o nome, o resumo ou a arte de uma build;
//   - mudar poe2/build.html (scripts, versões, cabeçalho, rodapé).
//   node tools/gerar-paginas.js
//
// Também atualiza data/poe2/pages.js: só as builds listadas ali ganham link
// para a página própria; as outras continuam em build.html?id=<id>.
const fs = require("fs");
const path = require("path");
const { loadBuilds, root } = require("./dados");

const BASE = "https://kenyont.github.io/poebuild/";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const template = fs.readFileSync(path.join(root, "poe2/build.html"), "utf8");
const { builds, classes } = loadBuilds();

// Remove páginas geradas antes (marcadas com poe2-build) para não sobrar build apagada.
for (const f of fs.readdirSync(path.join(root, "poe2"))) {
  const p = path.join(root, "poe2", f);
  if (f.endsWith(".html") && fs.readFileSync(p, "utf8").includes('<meta name="poe2-build"')) fs.unlinkSync(p);
}

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta ${attr}="${key.replace(/[:]/g, "\\$&")}" content=")[^"]*(">)`);
  if (re.test(html)) return html.replace(re, `$1${esc(value)}$2`);
  return html.replace('  <meta name="theme-color"', `  <meta ${attr}="${key}" content="${esc(value)}">\n  <meta name="theme-color"`);
}

const ids = [];
for (const b of builds) {
  if (!/^[a-z0-9-]+$/.test(b.id)) { console.warn(`id inválido, pulei: ${b.id}`); continue; }
  const cls = classes.find((c) => c.id === b.class)?.name ?? b.class;
  const title = `${b.name} — Exile Builds`;
  const description = b.summary || `Guia de ${cls} ${b.ascendancy} para Path of Exile 2.`;
  const ogFile = `assets/img/og/${b.id}.jpg`;
  const hasOg = fs.existsSync(path.join(root, ogFile));
  const image = hasOg ? ogFile : b.cardArt || "assets/img/og-image.jpg";
  const version = hasOg ? `?v=${require("crypto").createHash("md5").update(fs.readFileSync(path.join(root, ogFile))).digest("hex").slice(0, 8)}` : "";

  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace('<meta charset="UTF-8">', `<meta charset="UTF-8">\n  <meta name="poe2-build" content="${b.id}">\n  <!-- Gerado por tools/gerar-paginas.js a partir de poe2/build.html. Não edite à mão. -->`);
  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", `${BASE}poe2/${b.id}.html`);
  html = setMeta(html, "property", "og:image", `${BASE}${image}${version}`);
  html = setMeta(html, "property", "og:image:alt", `${b.name}: guia de Path of Exile 2`);
  if (!hasOg) html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, "");

  fs.writeFileSync(path.join(root, "poe2", `${b.id}.html`), html);
  ids.push(b.id);
  console.log(`página: poe2/${b.id}.html${hasOg ? "" : "  (sem imagem própria: rode tools/gerar-imagens-og.js)"}`);
}

fs.writeFileSync(path.join(root, "data/poe2/pages.js"),
  "// Gerado por tools/gerar-paginas.js. Builds que têm página própria em poe2/<id>.html.\n" +
  `window.POE2_STATIC_PAGES = ${JSON.stringify(ids)};\n`);
console.log("lista: data/poe2/pages.js");
