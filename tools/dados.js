// Lê os dados das builds do mesmo jeito que o navegador (via data/poe2/manifest.js).
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");

function loadBuilds() {
  const manifestPath = path.join(root, "data/poe2/manifest.js");
  const window = {};
  const context = vm.createContext({ window, document: { currentScript: { src: "file://" + manifestPath } }, URL });
  vm.runInContext(fs.readFileSync(manifestPath, "utf8"), context);
  for (const entry of window.POE2_DATA.builds) {
    const file = entry.split("?")[0];
    if (file === "pages.js") continue;
    vm.runInContext(fs.readFileSync(path.join(root, "data/poe2", file), "utf8"), context);
  }
  return { builds: window.POE2_BUILDS || [], classes: window.POE2_CLASSES || [] };
}

module.exports = { loadBuilds, root };
