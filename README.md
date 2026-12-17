# Exile Builds

Site de guias de builds de **Path of Exile 2** em português.
A página `poe1/index.html` existe, mas fica fora do menu até haver conteúdo de PoE 1.

O site é de uso próprio e fica fora das buscas: toda página HTML leva
`<meta name="robots" content="noindex, nofollow">`, inclusive o visualizador
da árvore (`poe2/tree/index.html`).

Site estático (HTML + CSS + JavaScript puro), sem etapa de build: basta abrir o
`index.html` no navegador ou publicar a pasta no GitHub Pages / Netlify / Vercel.

## Estrutura

```
index.html                 Página inicial (builds mais recentes)
poe1/index.html            "Em breve", fora do menu
poe2/index.html            Lista de builds do PoE 2 com filtros
poe2/build.html            Modelo da página de uma build (build.html?id=<id>)
poe2/<id>.html             Página gerada de cada build, com prévia de link própria
poe2/tree/                 Visualizador único da árvore (tree/index.html?build=<id>)
poe2/tree/builds/<id>.js   Alocações de cada build para o visualizador
assets/css/style.css       Estilos globais
assets/js/common.js        Utilitários e carregamento dos dados
assets/js/home.js          Página inicial
assets/js/poe2-list.js     Listagem e filtros
assets/js/poe2-build.js    Página da build
assets/js/poe2-leveling.js Painel de leveling (genérico)
assets/js/poe2-passive-tree.js  Seletor de etapa + iframe da árvore
assets/js/poe2-equipment.js     Painel de equipamentos
assets/js/poe2-gem-icons.js     Ícones e tooltips das gemas
data/poe2/manifest.js      Lista dos arquivos de dados que as páginas carregam
data/poe2/classes.js       Classes e ascendências
data/poe2/builds.js        Builds (Shadow e Ice Shot)
data/poe2/<build>.js       Builds em arquivo próprio (ex.: cyclone-ronarray.js)
data/poe2/<build>-tree.js  Etapas da árvore e links (planner, Mobalytics)
data/poe2/gem-info.js      Descrições das gemas para os tooltips
data/poe2/pages.js         Gerado: builds que têm página própria
assets/img/og/<id>.jpg     Gerado: imagem de prévia de cada build
tools/                     Scripts que geram páginas e imagens de prévia
```

## Adicionando uma build

Uma build nova é só dados: não é preciso mexer em JavaScript nem em HTML.

1. Crie `data/poe2/<build>.js` com `window.POE2_BUILDS.push({ ... })`, copiando
   o formato de `cyclone-ronarray.js`. O `id` vira a URL (`poe2/meu-id.html`).
2. Se houver árvore interativa, crie `data/poe2/<build>-tree.js` e
   `poe2/tree/builds/<id>.js` (veja "Árvore passiva" abaixo).
3. Acrescente os dois arquivos em `data/poe2/manifest.js`. Pronto: a página
   inicial, a lista e a página da build passam a mostrar a build.
4. Gemas novas: ícone em `assets/js/poe2-gem-icons.js` e descrição em
   `data/poe2/gem-info.js`. Suporte ou habilidade é deduzido do ícone.

Campos da build que ativam cada parte da página:

- `leveling` + `levelingFacts`: painel de leveling interativo. Cada etapa tem
  `range`, `key`, `title`, `text`, `tasks`, `clear`, `boss`, `timing`,
  `changes` e `skills`. `levelingFacts` traz, por gema,
  `[papel, quando libera, como usar]`.
- `checklistKey` (opcional): chave do checklist no navegador. Por padrão,
  `poebuild:<id>:checklist`. Não mude a de uma build publicada, ou o progresso
  das pessoas se perde.
- `endgameGuide`: `intro`, `transition`, `rotations`, `alert` (`title`, `text`),
  `gearIntro`, `gear`, `equipment`, `gemCapacity`, `treeNotes`, `variants`,
  `crafting`, `later` + `laterTitle` + `laterNotes`. Todos opcionais, exceto
  os três primeiros.
- `cardArt`: ilustração redonda da ascendência, em WebP 760×760, como as do
  poe2db (`BaseClassIllustrations`). Use `"cardArtFit": "cover"` só se não houver
  versão redonda.

Ao alterar um arquivo de dados, aumente o `?v=` dele no `manifest.js`.

## Prévia de link (WhatsApp, Discord)

Cada build tem uma página própria, `poe2/<id>.html`, com título, descrição e
imagem de prévia dela. Essas páginas são cópias geradas de `poe2/build.html`:
não as edite à mão. Depois de adicionar uma build, mudar nome, descrição ou
arte de uma, ou mexer em `poe2/build.html`, rode:

```bash
node tools/gerar-imagens-og.js   # imagens 1200×630 (usa Playwright)
node tools/gerar-paginas.js      # páginas poe2/<id>.html e data/poe2/pages.js
```

Sem rodar, a build nova funciona do mesmo jeito em `build.html?id=<id>`, só
que com a prévia genérica do site. Links antigos `build.html?id=<id>` trocam
o endereço para a página própria sozinhos.

## Rodando localmente

Abra `index.html` direto no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
```

## Árvore passiva de uma build

Todas as builds usam o mesmo visualizador, `poe2/tree/index.html`. Não crie
página nem copie dados da árvore: uma build nova precisa só de dois arquivos.

**1. `poe2/tree/builds/<id>.js`**: as alocações, copiando o formato de
`cyclone-duelist-ronarray-1-0.js`:

```js
window.POE2_TREE_BUILD = {
  title: "Cyclone Duelist",
  subtitle: "Build do Ronarray · Leveling e endgame",
  author: "Ronarray",
  class: "Duelist",               // ativa os nós próprios da classe, se houver
  root: "duelist597",             // nó inicial da classe
  ascRoot: "AscendancyDuelist1Start",
  ascendancy: "Duelist1",         // id do painel (veja asc.panels em tree-data.js)
  groups: ["Geral", "Set 1 · Dano", "", "Ascendência"], // "" esconde o Set 2
  nodeSuffix: { /* id: { text, phase opcional } acrescenta texto ao nome */ },
  variants: [
    { name, url, phase: "Leveling" | "Endgame",
      sets: [[geral], [set 1], [set 2]], ascendancy: [...],
      unconnected: { grupo: [ids] }, note: "opcional" },
  ],
};
```

As variantes seguem a mesma ordem das `stages` do arquivo abaixo. A arte do
disco de cada ascendência fica em `art`, em `poe2/tree/visual-assets.js`. Se a
ascendência ainda não tiver arte, acrescente uma linha ali (imagem redonda e
recorte `[x, y, largura, altura]`). Sem arte, o disco aparece só com a cor.

**2. `data/poe2/<build>-tree.js`**: a configuração da página da build, em
`window.POE2_PASSIVE_BUILDS[id]`, incluída em `data/poe2/manifest.js` (lista
`trees`):

- `viewerUrl`: `"tree/index.html?build=<id>&v=1"`. Aumente o `v` ao alterar
  `poe2/tree/builds/<id>.js`.
- `stages`: um item por variante, com `label` e `mobalyticsUrl` opcional.
  Para o link do planner da GGG, use `classIndex`, `ascendancyIndex` e
  `nodes` por etapa, como em `data/poe2/shadow-fubgun-tree.js`. Cada nó é
  `[id, tipo]`: `0` árvore principal, `1` ascendência, `2` arma I e `3` arma II.

A página e a árvore conversam pelas mensagens `poebuild-tree-select`,
`poebuild-tree-changed` e `poebuild-tree-height`.

`poe2/tree/tree-data.js` e `visual-assets.js` vêm do
[export oficial da GGG](https://github.com/grindinggear/poe2-skilltree-export)
e valem para todas as builds. Em `classNodes` ficam os nós que mudam conforme a
classe (hoje, os da Shadow).
