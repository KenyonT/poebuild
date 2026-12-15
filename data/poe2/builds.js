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
  },
  {
    "id": "shadow-infiltrator-fubgun-1-0",
    "name": "Shadow Infiltrator de Armadilhas — Fubgun",
    "class": "shadow",
    "ascendancy": "Infiltrator",
    "mainSkill": "Freezing Trap / Concussive Trap / Cluster Trap",
    "patch": "1.0",
    "updated": "2026-12-15",
    "tags": [
      "League Starter",
      "Armadilhas",
      "Endgame"
    ],
    "playstyle": "Ranged",
    "budget": "Baixo",
    "summary": "Leveling de Shadow com gelo e Impale, seguido de Cluster Trap para chefes e Null Trap para mapas.",
    "overview": "Na campanha, Shrapnel Trap prepara Impales, Freezing Trap acumula congelamento e Concussive Trap é o golpe forte contra o chefe congelado. Nos mapas, a versão de armadilhas muda para Cluster Trap com Maligaro’s Workshop. A opção de arco do Fubgun é uma transição posterior e tem um planner próprio.",
    "pros": [
      "Começa com equipamento raro comum e tem upgrades de arma definidos na campanha.",
      "Freezing Trap controla inimigos e abre a janela de dano de Concussive Trap.",
      "O mesmo Shadow pode continuar de armadilhas ou migrar para a versão de Gas Arrow."
    ],
    "cons": [
      "A rotação de chefes tem vários botões e depende de acertar a janela de congelamento.",
      "Arma atrasada ou Freezing Trap subnivelada podem exigir mais ciclos para congelar.",
      "Cluster Trap de endgame pede pelo menos seis pontos de ascendência."
    ],
    "leveling": [
      {
        "title": "Níveis 1–5 · Praia e início do Ato 1",
        "text": "Equipe uma arma de armadilha no conjunto I e mantenha uma adaga no II para Shroud. Shrapnel Trap já vem da arma.",
        "steps": [
          "Praia: pegue Shroud. Na cidade, corte Viper Strike. Em Clearfell, pegue Ethereal Knives. Use a gema de nível 2 do Devourer para Freezing Trap. Corte Frost Bomb com uma gema extra.",
          "Rota inicial: Devourer (Mud Burrow) → Beira (Clearfell) → Areagne (cabana em Grelwood) → Rust King (Red Vale). Chegue ao nível 5 e pegue uma Clay Trap antes do Rust King. Use Transmutation e Augmentation nela.",
          "Corte os primeiros suportes nesta ordem: Brutality I → Ice Bite I → Concentrated Area → Elemental Armament I. A gema de nível 3 do Rust King libera Concussive Trap quando você chega ao nível 6.",
          "Rotação: Shroud → Ethereal Knives ainda em furtividade para preparar os Impales → Freezing Trap para extraí-los. Se Freezing estiver recarregando, use Viper Strike em alvo já empalado ou Shrapnel Trap para aplicar os Impales."
        ],
        "skills": [
          {
            "name": "Shrapnel Trap (da arma)",
            "gems": []
          },
          {
            "name": "Viper Strike",
            "gems": [
              "Brutality I"
            ]
          },
          {
            "name": "Freezing Trap",
            "gems": [
              "Ice Bite I"
            ]
          },
          {
            "name": "Ethereal Knives",
            "gems": []
          },
          {
            "name": "Frost Bomb",
            "gems": []
          },
          {
            "name": "Shroud",
            "gems": []
          }
        ]
      },
      {
        "title": "Níveis 6–14 · Concussive Trap e primeira aura",
        "text": "Concussive Trap entra no nível 6. Pegue os 30 de Spirit de King in the Mists para Herald of Ice e troque a arma por Clamping Trap no nível 11.",
        "steps": [
          "Em grupos, Freezing Trap costuma bastar. Em alvos resistentes, use Shrapnel ou o preparo com Shroud → Ethereal Knives antes da Freezing Trap.",
          "Chefe: pré-coloque 4 Shrapnel Trap → Thunderstorm → Frost Bomb → até 2 Freezing Trap → quando congelar, 3 Concussive Trap conforme as cargas disponíveis → Shroud para devolver uma carga das armadilhas. Repita.",
          "Thunderstorm aplica Drenched e ajuda a encher a barra de congelamento. Use-a até Freezing Mark entrar. Atualize Frost Bomb para que a Exposure continue funcionando.",
          "Compre ou pegue a Clamping Trap de maior DPS que encontrar. Guarde moedas de craft, encaixes e runas para a Urn Trap."
        ],
        "skills": [
          {
            "name": "Shrapnel Trap",
            "gems": [
              "Brutality I",
              "Rearm I"
            ]
          },
          {
            "name": "Freezing Trap",
            "gems": [
              "Ice Bite I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Concussive Trap",
            "gems": [
              "Concentrated Area",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Frost Bomb",
            "gems": []
          },
          {
            "name": "Shroud",
            "gems": []
          },
          {
            "name": "Thunderstorm",
            "gems": []
          },
          {
            "name": "Ethereal Knives",
            "gems": []
          },
          {
            "name": "Herald of Ice (30 Spirit)",
            "gems": []
          }
        ]
      },
      {
        "title": "Níveis 15–30 · Rotação de chefe com Freezing Mark",
        "text": "Prepare uma Urn Trap de seis mods e dois encaixes no nível 16. A primeira ascendência, Expert Planning, é o momento de tirar Ethereal Knives. Até a marca entrar no nível 22, continue com Thunderstorm.",
        "steps": [
          "Pré-coloque 4 Shrapnel Trap onde o chefe vai ficar. A abertura mira 12 Impales com as quatro armadilhas acertando.",
          "Use Frost Bomb → Freezing Mark → Elemental Weakness. Mantenha Frost Bomb atualizada e aplique os três antes das armadilhas de gelo, assim que as gemas estiverem disponíveis.",
          "Jogue a primeira Freezing Trap depois que as Shrapnel acertarem. Se a barra de congelamento estiver baixa, lance mais 2 Shrapnel Trap, espere o acerto e jogue a segunda Freezing Trap.",
          "Assim que o chefe congelar, descarregue até 3 Concussive Trap. Use Shroud depois para recuperar uma carga das armadilhas e refaça a abertura quando as recargas permitirem.",
          "Se duas Freezing Trap não congelarem, faça outra rodada de Impale e gelo. Confira se os debuffs acertaram, se a Freezing Trap acompanha seu nível e se sua arma está atualizada.",
          "Para grupos, use Freezing Trap ou Shrapnel → Fire Trap. O terceiro encaixe de Concussive Trap recebe Elemental Focus. Priorize a Lesser Jeweller’s Orb de Buried Shrines para esse encaixe."
        ],
        "skills": [
          {
            "name": "Shrapnel Trap",
            "gems": [
              "Brutality I",
              "Rearm I"
            ]
          },
          {
            "name": "Freezing Trap",
            "gems": [
              "Ice Bite I",
              "Elemental Armament I",
              "Magnified Area II"
            ]
          },
          {
            "name": "Concussive Trap",
            "gems": [
              "Concentrated Area",
              "Elemental Armament II",
              "Elemental Focus"
            ]
          },
          {
            "name": "Frost Bomb",
            "gems": [
              "Potent Exposure"
            ]
          },
          {
            "name": "Shroud",
            "gems": [
              "Rapid Attacks II"
            ]
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Prolonged Duration I"
            ]
          },
          {
            "name": "Elemental Weakness",
            "gems": [
              "Prolonged Duration I"
            ]
          },
          {
            "name": "Herald of Ice (30 Spirit)",
            "gems": [
              "Magnified Area I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Fire Trap",
            "gems": [
              "Wildfire",
              "Elemental Armament II"
            ]
          }
        ]
      },
      {
        "title": "Níveis 31–51 · Dart Traps e janela de Detonate",
        "text": "Pegue Target: The Lord’s Labyrinth na segunda ascendência para liberar Dart Traps. Com 60 Spirit, mantenha Herald of Ice e Scrap Collector.",
        "steps": [
          "Reserve as runas da arma para os upgrades dos níveis 33 e 46. Compare o DPS físico das bases e o ganho de níveis de gemas.",
          "Use a mesma abertura de chefe do nível 15–30 até congelar. Na janela de gelo, a sequência avançada é Shroud → até 4 Concussive Trap em furtividade → Detonate, se estiver equipada. Deep Freeze dá mais tempo para encaixar a sequência.",
          "Se perder a furtividade ou a janela for curta, jogue as Concussive disponíveis enquanto o chefe estiver congelado. Detonate aparece na rotação do autor como opção e fica fora da lista de gemas do planner.",
          "Para Dart Traps acionar Living Lightning II, obtenha dano de raio adicionado aos ataques em um anel, na arma ou via Lightning Attunement."
        ],
        "skills": [
          {
            "name": "Shrapnel Trap",
            "gems": [
              "Brutality II",
              "Rearm I",
              "Concentrated Area"
            ]
          },
          {
            "name": "Freezing Trap",
            "gems": [
              "Ice Bite II",
              "Elemental Armament II",
              "Deep Freeze"
            ]
          },
          {
            "name": "Concussive Trap",
            "gems": [
              "Concentrated Area",
              "Elemental Armament II",
              "Elemental Focus"
            ]
          },
          {
            "name": "Frost Bomb",
            "gems": [
              "Potent Exposure"
            ]
          },
          {
            "name": "Shroud",
            "gems": [
              "Conceal"
            ]
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Prolonged Duration I",
              "Eternal Mark"
            ]
          },
          {
            "name": "Elemental Weakness",
            "gems": [
              "Heightened Curse",
              "Efficiency I"
            ]
          },
          {
            "name": "Herald of Ice (30 Spirit)",
            "gems": [
              "Magnified Area I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Fire Trap",
            "gems": [
              "Wildfire",
              "Ignite II",
              "Elemental Armament II"
            ]
          },
          {
            "name": "Scrap Collector (30 Spirit)",
            "gems": [
              "Harmonic Remnants II"
            ]
          },
          {
            "name": "Dart Traps",
            "gems": [
              "Living Lightning II",
              "Chain II",
              "Fork"
            ]
          }
        ]
      },
      {
        "title": "Nível 52+ · Concussive até a troca para os mapas",
        "text": "Null Trap ocupa o lugar da Fire Trap para limpar grupos. Mantenha Freezing Trap e Concussive Trap para chefes até liberar a configuração de endgame.",
        "steps": [
          "No planner, conjunto I: Shrapnel Trap, Freezing Trap, Concussive Trap, Null Trap, Freezing Mark e Elemental Weakness. Conjunto II: adaga com Frost Bomb e Shroud. Marque I ou II nos detalhes de cada gema para a troca automática.",
          "Limpeza: Freezing Trap em grupos comuns ou Shrapnel Trap → Null Trap quando precisar de mais dano. Em chefes, renove Exposure, marca e maldição, congele e descarregue Concussive.",
          "A aba 52+ do leveling mostra The Grand Heist com Cadigan’s Masterwork para continuar de Concussive. Se for trocar para Cluster Trap, siga a ascendência do endgame e pegue Target: Maligaro’s Workshop antes de mudar as gemas."
        ],
        "skills": [
          {
            "name": "Shrapnel Trap",
            "gems": [
              "Brutality II",
              "Rearm I",
              "Concentrated Area"
            ]
          },
          {
            "name": "Freezing Trap",
            "gems": [
              "Ice Bite II",
              "Elemental Armament II",
              "Deep Freeze"
            ]
          },
          {
            "name": "Concussive Trap",
            "gems": [
              "Concentrated Area",
              "Elemental Armament II",
              "Elemental Focus",
              "Cold Attunement"
            ]
          },
          {
            "name": "Frost Bomb",
            "gems": [
              "Potent Exposure"
            ]
          },
          {
            "name": "Shroud",
            "gems": [
              "Conceal"
            ]
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Prolonged Duration I",
              "Eternal Mark"
            ]
          },
          {
            "name": "Elemental Weakness",
            "gems": [
              "Prolonged Duration I",
              "Efficiency I"
            ]
          },
          {
            "name": "Herald of Ice (30 Spirit)",
            "gems": [
              "Magnified Area I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Null Trap",
            "gems": [
              "Chaos Attunement",
              "Magnified Area II",
              "Rearm II"
            ]
          },
          {
            "name": "Scrap Collector (30 Spirit)",
            "gems": [
              "Harmonic Remnants II"
            ]
          },
          {
            "name": "Dart Traps",
            "gems": [
              "Living Lightning II",
              "Chain II",
              "Fork"
            ]
          }
        ]
      }
    ],
    "passiveTrees": [
      {
        "label": "Árvore de campanha · 5 variantes",
        "url": "https://mobalytics.gg/poe-2/builds/shadow-league-starter-leveling-guide",
        "notes": "Na seção Passive Tree, escolha a faixa 1–5, 6–14, 15–30, 31–51 ou 52+ Concussive. As linhas coloridas indicam os pontos dos conjuntos I e II."
      },
      {
        "label": "Árvore de mapas · Cluster Trap",
        "url": "https://mobalytics.gg/poe-2/builds/fubgun-shadow-endgame-build-guide",
        "notes": "Use a seção Passive Tree do guia de endgame para o respec, incluindo as rotas de cada conjunto de armas."
      }
    ],
    "treeStages": [
      "Níveis 1–5: saia pelo lado do Shadow. Use os nós curtos do planner e coloque nos nós de atributo o que faltar para equipar suas gemas. Destreza é o padrão quando os requisitos já estão cobertos.",
      "Níveis 6–14: avance na direção de Concussive Attack. Use a variante correspondente para conferir os pequenos nós e as conexões.",
      "Níveis 15–30: priorize Killer Instinct e o grupo de armadilhas com Engineering Enigma, Specialty Sapper e Catalytic Trigger. Comece a usar os pontos dos conjuntos de armas que as missões liberam.",
      "Níveis 31–51: expanda pelos grupos de Devastating Devices, Clever Construction, Dizzying Sweep, Frantic Reach e Blighted Barbs.",
      "Nível 52+ de gelo: confira Thin Ice e Heavy Frost para congelamento, além de Overexposure e Stripped Defences no caminho de debuffs.",
      "Mapas de Cluster Trap: siga a árvore específica do endgame. Subterfuge Mask dá valor a um elmo de Energy Shield alto e Spectral Ward valoriza o peitoral de Evasion ou híbrido."
    ],
    "ascendancyOrder": [
      "2 pontos · Expert Planning. Aumenta os usos das habilidades com recarga e melhora a recuperação de recarga.",
      "4 pontos · Target: The Lord’s Labyrinth. Libera Dart Traps para dispararem a partir das detonações dos seus Hazards.",
      "6 pontos · Target: Maligaro’s Workshop para migrar para Cluster Trap.",
      "8 pontos · Maligaro’s Perfection na configuração final de armadilhas."
    ],
    "gear": [
      {
        "slot": "Arma I · campanha",
        "item": "Clay Trap → Clamping Trap → Urn Trap",
        "notes": "Níveis 5, 11 e 16. Faça dois encaixes na Urn e guarde recursos para 16, 33 e 46. Compare % físico, físico adicionado e níveis de Trap Skills."
      },
      {
        "slot": "Arma I · mapas",
        "item": "Arma de armadilha rara de alto DPS físico",
        "notes": "Prioridade: % físico alto, físico adicionado, níveis de Trap Skills e crítico. Use Iron Runes, mantendo uma fonte de raio para Living Lightning."
      },
      {
        "slot": "Arma II",
        "item": "Adaga",
        "notes": "Necessária para Shroud. Na campanha avançada, use o conjunto II para Frost Bomb. No endgame, atribua Despair a esse conjunto."
      },
      {
        "slot": "Botas",
        "item": "Velocidade de movimento",
        "notes": "Cheque o vendedor ao voltar à cidade. Depois busque resistências, vida ou Evasion/ES."
      },
      {
        "slot": "Luvas e anéis",
        "item": "Dano adicionado a ataques",
        "notes": "Muito valioso no Ato 1. Luvas também podem ter velocidade de ataque. Complete vida e resistências. Guarde anéis de resistências para chefes específicos."
      },
      {
        "slot": "Elmo",
        "item": "Vida e resistências na campanha; alto ES nos mapas",
        "notes": "No endgame, o autor mira 400+ de ES no elmo para Subterfuge Mask. Inteligência ajuda a fechar os requisitos."
      },
      {
        "slot": "Peitoral",
        "item": "Evasion ou Evasion/ES",
        "notes": "Na campanha, vida e resistências têm prioridade nas primeiras peças. Nos mapas, busque valores defensivos altos para Spectral Ward."
      },
      {
        "slot": "Cinto",
        "item": "Vida, Força e resistências",
        "notes": "Força ajuda a equipar gemas. Pegue o encaixe extra de Charm no Ato 2."
      },
      {
        "slot": "Amuleto",
        "item": "+ níveis de armadilhas",
        "notes": "Depois busque atributos, vida e resistências. Spirit pode liberar uma aura adicional. Anointment do endgame: Honed Blade."
      },
      {
        "slot": "Frascos",
        "item": "Vida e mana",
        "notes": "Atualize nos níveis 10, 16, 23, 30, 40, 50 e 60. Procure recuperação parcial instantânea no de vida e recuperação ou geração de cargas no de mana."
      }
    ],
    "endgame": [
      "Troque quando tiver 6 pontos de ascendência e Target: Maligaro’s Workshop. Até lá, mantenha a rotação de Freezing e Concussive do leveling.",
      "Mapas: jogue 1 Shrapnel Trap → 1 Null Trap. Shrapnel prepara Impale, e Null entra para limpar o grupo.",
      "Chefes: Despair no conjunto II → Contingency Plan → alterne Cluster Trap e Shrapnel Trap. Use os remanescentes de Scrap Collector em Cluster Trap.",
      "Se Dart Traps com Living Lightning II estiverem sem acionar, confirme que há dano de raio adicionado. Um anel, uma runa na arma ou o suporte Lightning Attunement resolvem a fonte de raio.",
      "Depois de farmar, Gas Arrow é a opção de arco publicada pelo Fubgun. A troca envolve equipamento e respec próprios, com The Flame of Hope como peça central."
    ],
    "skills": [
      {
        "name": "Shrapnel Trap",
        "gems": [
          "Brutality II",
          "Heft",
          "Magnified Area II",
          "Rearm II",
          "Longshot II"
        ]
      },
      {
        "name": "Cluster Trap",
        "gems": [
          "Brutality II",
          "Rearm II",
          "Concentrated Area",
          "Heft",
          "Close Combat II"
        ]
      },
      {
        "name": "Null Trap",
        "gems": [
          "Chaos Attunement",
          "Magnified Area II",
          "Rearm II",
          "Brutality II"
        ]
      },
      {
        "name": "Dart Traps",
        "gems": [
          "Living Lightning II",
          "Ricochet II",
          "Excision",
          "Chain III",
          "Multishot II"
        ]
      },
      {
        "name": "Scrap Collector",
        "gems": [
          "Harmonic Remnants II",
          "Abundant Remnants II"
        ]
      },
      {
        "name": "Ghost Dance (nível 17 no planner)",
        "gems": [
          "Cooldown Recovery I"
        ]
      },
      {
        "name": "Wind Dancer (nível 12 no planner)",
        "gems": [
          "Knockback"
        ]
      },
      {
        "name": "Shroud",
        "gems": [
          "Rapid Attacks II",
          "Rage III"
        ]
      },
      {
        "name": "Despair (conjunto II, nível 18 no planner)",
        "gems": [
          "Efficiency II",
          "Prolonged Duration II",
          "Heightened Curse"
        ]
      },
      {
        "name": "Contingency Plan",
        "gems": [
          "Prolonged Duration II",
          "Cooldown Recovery II"
        ]
      }
    ],
    "questRewards": [
      "Ato 1 · Beira: +10% resistência a frio. Crowbell e cabana da Una: pontos de arma. King in the Mists: +30 Spirit. Candlemass: +20 vida máxima.",
      "Ato 2 · Kabala e Final Letter: pontos de arma. Valley of the Titans: escolha +1 encaixe de Charm. Sisters of Garukhan: +10% resistência a raio. Buried Shrines: Lesser Jeweller’s Orb.",
      "Ato 3 · Mighty Silverfist e Blood Sacrifice de Aggorat: pontos de arma. Venom Draught: 25% de Stun Threshold. Blackjaw: +10% resistência a fogo. Ignagduk: +30 Spirit. Molten Vault: libera Reforging Bench.",
      "Ato 4 · Captain Hartlin e Yama the White: pontos de arma. Great White One e Tribal Medicine: defesas globais. Navali’s Rest: +5% mana máxima. Goddess of Justice: recuperação de vida por frasco. Testes de Tawhoa, Tasalio e Ngamahu: +5% para raio, frio e fogo.",
      "Interlúdios · Oswin, Akthi e Anundr, e Abominable Yeti: pontos de arma. Molten Shrine: +5% vida máxima. Tabana’s Pillar: 12% de recuperação de recarga. Lythara: +40 Spirit."
    ],
    "plannerExportUrl": "https://mobalytics.gg/poe-2/builds/shadow-league-starter-leveling-guide",
    "plannerEndgameExportUrl": "https://mobalytics.gg/poe-2/builds/fubgun-shadow-endgame-build-guide",
    "sources": [
      {
        "label": "Fubgun · leveling de armadilhas",
        "url": "https://mobalytics.gg/poe-2/builds/shadow-league-starter-leveling-guide"
      },
      {
        "label": "Fubgun · endgame com Cluster Trap",
        "url": "https://mobalytics.gg/poe-2/builds/fubgun-shadow-endgame-build-guide"
      },
      {
        "label": "Fubgun · opção de endgame com Gas Arrow",
        "url": "https://mobalytics.gg/poe-2/builds/gas-arrow-shadow"
      },
      {
        "label": "Filtro de itens da campanha",
        "url": "https://www.pathofexile.com/item-filter/LNrnWKcB"
      },
      {
        "label": "Referência de passivas na campanha · ARPGDB",
        "url": "https://arpgdb.com/path-of-exile-2/guides/trap-infiltrator-build/"
      },
      {
        "label": "Referência de passivas no 52+ · Metaroad",
        "url": "https://metaroad.gg/poe2/build-guides/shadow-trapper-leveling-guide-infiltrator-poe2-10"
      }
    ],
    "changelog": [
      {
        "date": "2026-12-15",
        "text": "Guia 1.0 integrado ao catálogo com cinco variantes de campanha e a configuração de mapas."
      }
    ]
  }
];
