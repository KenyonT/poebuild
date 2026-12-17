# Exile Builds

Site de guias de builds para **Path of Exile 1** e **Path of Exile 2**.
Por enquanto só a seção de PoE 2 está ativa; PoE 1 aparece como "em breve".

Site estático (HTML + CSS + JavaScript puro), sem etapa de build: basta abrir o
`index.html` no navegador ou publicar a pasta no GitHub Pages / Netlify / Vercel.

## Estrutura

```
index.html              Página inicial (escolha entre PoE 1 e PoE 2)
poe1/index.html         Placeholder "em breve"
poe2/index.html         Lista de builds do PoE 2 com filtros
poe2/build.html         Página de uma build (build.html?id=<id>)
assets/css/style.css    Estilos globais
assets/js/common.js     Funções utilitárias compartilhadas
assets/js/poe2-list.js  Lógica da listagem/filtros
assets/js/poe2-build.js Renderização da página de build
data/poe2/classes.js    Classes e ascendências do PoE 2
data/poe2/builds.js     Dados das builds do PoE 2
```

## Adicionando uma build

Edite `data/poe2/builds.js`, copie o objeto de exemplo e preencha os campos.
O `id` vira a URL da build (`poe2/build.html?id=meu-id`). Seções sem conteúdo
aparecem como "Conteúdo em breve".

## Rodando localmente

Abra `index.html` direto no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
```

## Arquivo de dados próprio

Se a build ficar em um arquivo separado (como `data/poe2/cyclone-ronarray.js`),
inclua o `<script>` logo depois de `builds.js` nas três páginas que listam
builds: `index.html`, `poe2/index.html` e `poe2/build.html`.

Arte de ascendência redonda (o padrão) é esfumada em círculo. Para arte
retangular, use `"cardArtFit": "cover"` na build.

## Árvore passiva de uma build

O modelo base para novas builds é a [árvore da Ice Shot Deadeye](poe2/ice-shot-tree/index.html).
Use a [versão aprovada](https://github.com/KenyonT/poebuild/blob/8b72e87577a07be6f095b23e9a23fa87c05280a4/poe2/ice-shot-tree/index.html)
como referência para o mapa interativo, o desenho dos ícones e o tamanho dos nós
alocados conforme o zoom. A ascendência faz parte do mapa principal.
Para cada build, atualize os nós alocados, as variantes por etapa e a arte da
ascendência com os dados correspondentes do planner.

Cadastre a configuração em `window.POE2_PASSIVE_BUILDS[idDaBuild]` e inclua o
arquivo em `poe2/build.html`. Use `classIndex` e `ascendancyIndex` do planner da
GGG. Cada item de `stages` tem um `label` e uma lista `nodes`, onde cada nó é
descrito como `[id, tipo, varianteOpcional]`. Os tipos são `0` para a árvore
principal, `1` para ascendência, `2` para arma I e `3` para arma II. Se o
mesmo nó for principal e aparecer em um conjunto, cadastre-o como principal.

O visualizador do site oficial abre com essas alocações no link de cada etapa.
O campo opcional `mobalyticsUrl` aponta para a aba Passive Tree da variante.
O campo `viewerUrl` indica a página local a incorporar. O visualizador do
Shadow fica em `poe2/shadow-tree/index.html` com os três sprites distribuídos
junto dela.
A build Shadow usa os IDs dos exports .build do Fubgun em
`data/poe2/shadow-fubgun-tree.js`.
