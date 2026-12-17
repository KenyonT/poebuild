// Arquivos de dados do PoE 2. Todas as páginas carregam esta lista, na ordem.
// Para publicar uma build em arquivo próprio, acrescente uma linha em "builds"
// (e a árvore dela em "trees"). Não é preciso mexer no HTML.
// Ao alterar um arquivo, aumente o ?v= dele aqui para o navegador baixar de novo.
window.POE2_DATA = {
  base: new URL(".", document.currentScript.src).href,
  builds: [
    "classes.js?v=2",
    "builds.js?v=19",
    "cyclone-ronarray.js?v=4",
    // Gerado por tools/gerar-paginas.js: builds com página própria.
    "pages.js?v=1",
  ],
  // Só a página da build carrega as árvores.
  trees: [
    "shadow-fubgun-tree.js?v=17",
    "ice-shot-fubgun-tree.js?v=5",
    "cyclone-ronarray-tree.js?v=3",
  ],
};
