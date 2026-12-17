# Exile Builds

Site de guias de builds de **Path of Exile 2** em português.
A página `poe1/index.html` existe, mas fica fora do menu até haver conteúdo de PoE 1.

O site é de uso próprio e fica fora das buscas: toda página HTML leva
`<meta name="robots" content="noindex, nofollow">`, inclusive as árvores novas
em `poe2/<nome>-tree/index.html`.

Site estático (HTML + CSS + JavaScript puro), sem etapa de build: basta abrir o
`index.html` no navegador ou publicar a pasta no GitHub Pages / Netlify / Vercel.

## Estrutura

```
index.html                 Página inicial (builds mais recentes)
poe1/index.html            "Em breve", fora do menu
poe2/index.html            Lista de builds do PoE 2 com filtros
poe2/build.html            Modelo da página de uma build (build.html?id=<id>)
poe2/<id>.html             Página gerada de cada build, com prévia de link própria
poe2/<nome>-tree/          Árvore interativa de cada build (iframe)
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
data/poe2/<build>-tree.js  Árvore de cada build
data/poe2/gem-info.js      Descrições das gemas para os tooltips
data/poe2/pages.js         Gerado: builds que têm página própria
assets/img/og/<id>.jpg     Gerado: imagem de prévia de cada build
tools/                     Scripts que geram páginas e imagens de prévia
```

## Adicionando uma build

Uma build nova é só dados: não é preciso mexer em JavaScript nem em HTML.

1. Crie `data/poe2/<build>.js` com `window.POE2_BUILDS.push({ ... })`, copiando
   o formato de `cyclone-ronarray.js`. O `id` vira a URL (`poe2/meu-id.html`).
2. Se houver árvore interativa, crie `data/poe2/<build>-tree.js`
   (veja "Árvore passiva" abaixo) e a pasta `poe2/<nome>-tree/`.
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

O modelo base para novas builds é a [árvore da Ice Shot Deadeye](poe2/ice-shot-tree/index.html).
Use a [versão aprovada](https://github.com/KenyonT/poebuild/blob/8b72e87577a07be6f095b23e9a23fa87c05280a4/poe2/ice-shot-tree/index.html)
como referência para o mapa interativo, o desenho dos ícones e o tamanho dos nós
alocados conforme o zoom. A ascendência faz parte do mapa principal.
Para cada build, atualize os nós alocados, as variantes por etapa e a arte da
ascendência com os dados correspondentes do planner.

Cadastre a configuração em `window.POE2_PASSIVE_BUILDS[idDaBuild]` e inclua o
arquivo em `data/poe2/manifest.js` (lista `trees`). Use `classIndex` e `ascendancyIndex` do planner da
GGG. Cada item de `stages` tem um `label` e uma lista `nodes`, onde cada nó é
descrito como `[id, tipo, varianteOpcional]`. Os tipos são `0` para a árvore
principal, `1` para ascendência, `2` para arma I e `3` para arma II. Se o
mesmo nó for principal e aparecer em um conjunto, cadastre-o como principal.

O visualizador do site oficial abre com essas alocações no link de cada etapa.
O campo opcional `mobalyticsUrl` aponta para a aba Passive Tree da variante.
O campo `viewerUrl` indica a página local a incorporar. A página e a árvore
conversam pelas mensagens `poebuild-tree-select`, `poebuild-tree-changed` e
`poebuild-tree-height`; mantenha esses nomes ao criar uma árvore nova.
A build Shadow usa os IDs dos exports .build do Fubgun em
`data/poe2/shadow-fubgun-tree.js`.
