// Gera a imagem de prévia de link (1200×630) de cada build em assets/img/og/<id>.jpg.
// Precisa do Playwright com Chromium. Rode na raiz do repositório:
//   node tools/gerar-imagens-og.js            (todas as builds)
//   node tools/gerar-imagens-og.js <id>       (só uma)
// Depois rode tools/gerar-paginas.js para as páginas apontarem para a imagem.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { loadBuilds, root } = require("./dados");

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const file = (p) => "file://" + path.join(root, p);

function html(b, className) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0b0c0f;font-family:Inter,sans-serif;color:#eceef1;position:relative;overflow:hidden}
body::before{content:"";position:absolute;inset:0;background:radial-gradient(55% 80% at 85% 40%,rgba(242,163,58,.14),transparent 70%),linear-gradient(transparent 0 calc(100% - 1px),rgba(38,43,51,.55) 0) 0 0/100% 70px}
.art{position:absolute;right:-60px;top:50%;width:700px;transform:translateY(-50%);opacity:.85;-webkit-mask-image:radial-gradient(closest-side circle,#000 60%,transparent 97%)}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#0b0c0f 40%,rgba(11,12,15,.55) 62%,transparent 82%)}
.txt{position:absolute;left:80px;top:72px;bottom:72px;width:660px;display:flex;flex-direction:column}
.logo{height:44px;width:auto;align-self:flex-start}
.eyebrow{margin-top:auto;color:#f2a33a;font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
h1{margin-top:14px;font-size:${b.name.length > 34 ? 58 : 66}px;font-weight:800;letter-spacing:-.035em;line-height:1.04}
.skill{margin-top:20px;color:#ffc062;font-size:28px;font-weight:600}
.meta{margin-top:26px;color:#6c7480;font-size:22px;font-weight:600}
.bar{position:absolute;left:0;right:0;bottom:0;height:6px;background:#f2a33a}
</style></head><body>
${b.cardArt ? `<img class="art" src="${file(b.cardArt)}">` : ""}
<div class="fade"></div>
<div class="txt">
  <img class="logo" src="${file("assets/img/logo-eb.svg")}">
  <div class="eyebrow">${esc(className)} · ${esc(b.ascendancy)}</div>
  <h1>${esc(b.name)}</h1>
  <div class="skill">${esc(b.mainSkill)}</div>
  <div class="meta">Guia de Path of Exile 2 · Patch ${esc(b.patch)}</div>
</div>
<div class="bar"></div>
</body></html>`;
}

(async () => {
  const { builds, classes } = loadBuilds();
  const only = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const tmp = path.join(require("os").tmpdir(), "og-build.html");
  for (const b of builds.filter((x) => !only || x.id === only)) {
    const className = classes.find((c) => c.id === b.class)?.name ?? b.class;
    fs.writeFileSync(tmp, html(b, className));
    await page.goto("file://" + tmp);
    await page.waitForTimeout(1200);
    const out = path.join(root, "assets/img/og", `${b.id}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 85 });
    console.log("imagem:", path.relative(root, out));
  }
  await browser.close();
})();
