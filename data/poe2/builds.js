// Lista de builds do Path of Exile 2.
// Cada objeto é uma build. Para adicionar uma nova, copie o exemplo abaixo,
// troque o "id" (usado na URL: build.html?id=...) e preencha os campos.
// Campos vazios aparecem na página como "Conteúdo em breve".
window.POE2_BUILDS = [
  {
    id: "exemplo-build",
    name: "Build de Exemplo",
    class: "sorceress",            // id da classe (ver classes.js)
    ascendancy: "Stormweaver",
    mainSkill: "Habilidade principal",
    patch: "0.x",
    updated: "2026-12-15",
    tags: ["Iniciante", "League Starter"],
    playstyle: "Ranged",            // Ranged | Melee | Minion | Híbrido
    budget: "Baixo",                // Baixo | Médio | Alto
    summary: "Resumo curto da build que aparece no card da listagem.",

    overview: "",                    // texto livre da visão geral
    pros: [],
    cons: [],

    // Grupos de gemas: { name: "Skill principal", gems: ["Gema", "Suporte 1", ...] }
    skills: [],

    // Ordem das ascendências: ["Nó 1", "Nó 2", ...]
    ascendancyOrder: [],
    passiveTreeUrl: "",

    // Equipamentos: { slot: "Arma", item: "Nome/descrição", notes: "" }
    gear: [],

    // Etapas de leveling: { title: "Ato 1", text: "..." }
    leveling: [],

    pobCode: "",

    // Histórico: { date: "2026-12-15", text: "Build criada" }
    changelog: []
  }
];
