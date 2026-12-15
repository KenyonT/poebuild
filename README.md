# PoE Builds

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

## Árvore passiva de uma build

O visualizador em `assets/js/poe2-passive-map.js` usa um mapa comum por
versão. O mapa 1.0 em `data/poe2/passive-tree-1.0.js` deriva do
[export público da GGG](https://github.com/grindinggear/poe2-skilltree-export).

Cadastre as alocações em `window.POE2_PASSIVE_BUILDS[idDaBuild]` e inclua o
arquivo de alocações em `poe2/build.html`. Use os seguintes campos:

- `version` para escolher a versão do mapa e `classId` para a classe.
- `ascendancyId` para a ascendência do export oficial, quando aplicável.
- `stages` para as etapas. Cada item tem `label` e `nodes`. Use os IDs
  numéricos da GGG como chaves em `nodes`, com valor `1` para passiva
  principal, `2` para arma I, `4` para arma II e `6` para os dois conjuntos.

O arquivo `data/poe2/shadow-fubgun-tree.js` mostra seis alocações reais
obtidas dos arquivos .build do Fubgun.
