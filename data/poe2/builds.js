// Lista de builds do Path of Exile 2.
// Cada objeto é uma build. Para adicionar uma nova, copie uma build existente,
// troque o "id" (usado na URL: build.html?id=...) e preencha os campos.
// Campos vazios aparecem na página como "Conteúdo em breve".
// "cardArt" (opcional): arte de fundo do card na lista, caminho a partir da raiz do site.
// Guarde a imagem em assets/img/ em WebP, quadrada e com uns 760 px.
window.POE2_BUILDS = [
  {
    "id": "shadow-infiltrator-fubgun-1-0",
    "name": "Shadow Infiltrator de Armadilhas — Fubgun",
    "class": "shadow",
    "ascendancy": "Infiltrator",
    "cardArt": "assets/img/ascendancies/infiltrator.webp",
    "mainSkill": "Freezing Trap / Concussive Trap / Cluster Trap",
    "patch": "1.0",
    "updated": "2026-12-16",
    "tags": [
      "League Starter",
      "Armadilhas",
      "Endgame"
    ],
    "playstyle": "À distância",
    "budget": "baixo",
    "summary": "Leveling de Shadow com gelo e Impale, seguido de Cluster Trap para chefes e Null Trap para mapas.",
    "overview": "Na campanha, Shrapnel Trap prepara Impales, Freezing Trap acumula congelamento e Concussive Trap é o golpe forte contra o chefe congelado. Nos mapas, a versão de armadilhas muda para Cluster Trap com Maligaro’s Workshop. A opção de arco do Fubgun é uma transição posterior e tem um planner próprio.",
    "pros": [
      "Funciona com raros simples e tem upgrades de arma bem definidos na campanha.",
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
      "6 pontos · Target: Maligaro’s Workshop. Libera a migração para Cluster Trap nos mapas.",
      "8 pontos · Maligaro’s Perfection. Fecha a configuração final de armadilhas."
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
    "endgameGuide": {
      "intro": "Passe para Cluster Trap e Null Trap ao pegar 6 pontos de ascendência e alocar Target: Maligaro’s Workshop. Até lá, mantenha Freezing Trap e Concussive Trap.",
      "transition": [
        "Na árvore de endgame, confira os pontos do conjunto principal e as duas rotas específicas de arma.",
        "Monte Cluster Trap para chefes e Null Trap para mapas. Mantenha Shrapnel Trap nas duas rotações.",
        "Vincule Despair ao conjunto II. Confira se você consegue voltar ao conjunto I e usar as armadilhas de dano."
      ],
      "rotations": [
        {
          "title": "Mapas",
          "steps": [
            "Shrapnel Trap",
            "Null Trap"
          ],
          "detail": "Uma de cada por grupo. Jogue Shrapnel para preparar Impale e use Null em seguida para limpar."
        },
        {
          "title": "Chefes e raros resistentes",
          "steps": [
            "Despair · conjunto II",
            "Contingency Plan",
            "Cluster Trap / Shrapnel Trap"
          ],
          "detail": "Depois da maldição, volte ao conjunto de armadilhas. Alterne Cluster e Shrapnel e use os remanescentes de Scrap Collector para lançar mais Cluster Trap."
        }
      ],
      "lightning": "Dart Traps precisa causar dano de raio para acionar Living Lightning II. Coloque dano de raio adicionado a ataques em um anel, use uma runa de raio na arma ou troque um dos cinco suportes de Dart Traps por Lightning Attunement.",
      "gear": [
        {
          "slot": "Conjunto I",
          "item": "Masterwork Trap rara ou a arma de maior DPS físico disponível",
          "notes": "Compare nesta ordem: % de dano físico, físico adicionado, níveis de Trap Skills e crítico. Use Iron Runes para aumentar o dano físico."
        },
        {
          "slot": "Conjunto II",
          "item": "Duas adagas para Shroud e Despair",
          "notes": "Equipe as duas adagas mostradas no planner e vincule Despair ao conjunto II. Volte ao I para lançar as armadilhas de dano."
        },
        {
          "slot": "Elmo",
          "item": "Alto Energy Shield",
          "notes": "A meta do Fubgun é 400+ de ES local com Subterfuge Mask. Depois confira resistências e Inteligência."
        },
        {
          "slot": "Peitoral",
          "item": "Evasion alta ou híbrido Evasion/ES",
          "notes": "Priorize os valores defensivos da própria peça para aproveitar Spectral Ward."
        },
        {
          "slot": "Botas",
          "item": "Velocidade de movimento",
          "notes": "Depois procure resistências, vida ou uma boa base híbrida de Evasion e ES."
        },
        {
          "slot": "Luvas",
          "item": "Dano adicionado a ataques",
          "notes": "Procure físico ou elemental, depois velocidade de ataque, vida e resistências."
        },
        {
          "slot": "Anéis",
          "item": "Dano adicionado a ataques",
          "notes": "Um anel com dano de raio adicionado pode resolver Living Lightning II. Complete vida e resistências."
        },
        {
          "slot": "Cinto",
          "item": "Vida e Força",
          "notes": "Complete resistências e use os encaixes de Charm disponíveis."
        },
        {
          "slot": "Amuleto",
          "item": "+ níveis de Trap Skills",
          "notes": "Em seguida busque atributos, vida e resistências. A unção do planner é Honed Blade."
        },
        {
          "slot": "Frascos e Charms",
          "item": "Vida, mana e proteção contra afecções",
          "notes": "O planner mostra Thawing Charm, Dousing Charm e The Fall of the Axe como exemplos de Charms."
        }
      ],
      "equipment": {
        "sourceSection": "4b46748c-2c9b-4cb5-b49e-7d4dddb609b6-equipment-0",
        "sets": [
          {
            "label": "Set 1",
            "role": "Armadilhas",
            "weapons": {
              "main": "trap"
            }
          },
          {
            "label": "Set 2",
            "role": "Shroud e Despair",
            "weapons": {
              "main": "daggerMain",
              "off": "daggerOff"
            }
          }
        ],
        "shared": {
          "helmet": "helmet",
          "amulet": "amulet",
          "body": "body",
          "gloves": "gloves",
          "boots": "boots",
          "ring1": "ring",
          "ring2": "ring2",
          "belt": "belt",
          "life": "life",
          "thawing": "thawing",
          "axe": "axe",
          "dousing": "dousing",
          "mana": "mana"
        },
        "items": {
          "trap": {
            "name": "Masterwork Trap",
            "art": "Weapons/TwoHandWeapons/Traps/Trap13.webp",
            "gearSlot": "Conjunto I",
            "kind": "Armadilha",
            "requires": "Nível 78 · 100 Int · 86 Des",
            "stats": [
              [
                "Dano físico",
                "170–287"
              ],
              [
                "Chance de crítico",
                "10%"
              ],
              [
                "Velocidade da arma",
                "2,02"
              ],
              [
                "Alcance mín. / máx.",
                "120 / 120"
              ]
            ],
            "implicit": [
              "+1 ao limite de armadilhas"
            ],
            "mods": [
              "135–154% de aumento de dano físico",
              "Adiciona 16–24 a 28–42 de dano físico",
              "+4 ao nível de todas as habilidades de armadilha",
              "17–19% de aumento de velocidade de ataque"
            ]
          },
          "daggerMain": {
            "name": "Mail Breaker",
            "art": "Weapons/OneHandWeapons/Daggers/Basetypes/Dagger09.webp",
            "notes": "O Set 2 do Fubgun usa duas adagas. Use esse conjunto para Shroud e mantenha Despair vinculado a ele.",
            "kind": "Adaga",
            "requires": "Nível 45 · 37 Int · 52 Des",
            "stats": [
              [
                "Dano físico",
                "17–35"
              ],
              [
                "Chance de crítico",
                "15%"
              ],
              [
                "Velocidade da arma",
                "2,09"
              ],
              [
                "Alcance mín. / máx.",
                "14 / 14"
              ],
              [
                "Nível do item",
                "60"
              ]
            ],
            "implicit": [
              "Acertos de emboscada com esta arma quebram 400–500 de armadura"
            ],
            "mods": [
              "+85–123 de precisão",
              "14–16% de aumento de velocidade de ataque",
              "Recupera 19–28 de vida por inimigo morto",
              "Drena 7–7,9% do dano físico como vida"
            ]
          },
          "daggerOff": {
            "name": "Crone Knife",
            "art": "Weapons/OneHandWeapons/Daggers/Basetypes/Dagger02.webp",
            "notes": "Segunda adaga do conjunto de utilidade. Volte ao Set 1 para usar a arma de armadilhas.",
            "kind": "Adaga",
            "requires": "Nível 5 · 8 Int · 9 Des",
            "stats": [
              [
                "Dano físico",
                "6–13"
              ],
              [
                "Dano de raio",
                "1–6"
              ],
              [
                "Chance de crítico",
                "17%"
              ],
              [
                "Velocidade da arma",
                "1,93"
              ],
              [
                "Alcance mín. / máx.",
                "14 / 14"
              ],
              [
                "Nível do item",
                "7"
              ]
            ],
            "implicit": [],
            "mods": [
              "Adiciona 1 a 4–6 de dano de raio",
              "5–7% de aumento de velocidade de ataque"
            ]
          },
          "helmet": {
            "name": "Sorcerous Tiara",
            "art": "Armours/Helmets/Basetypes/HelmetInt04.webp",
            "gearSlot": "Elmo",
            "kind": "Elmo",
            "requires": "Nível 70 · 99 Int",
            "stats": [
              [
                "Escudo de energia",
                "379"
              ],
              [
                "Nível do item",
                "74"
              ],
              [
                "Qualidade",
                "20%"
              ]
            ],
            "implicit": [],
            "mods": [
              "+18% de resistência a fogo",
              "+42–51 de escudo de energia máximo",
              "21–26% de aumento de escudo de energia",
              "+20–25 de vida máxima",
              "92–100% de aumento de escudo de energia",
              "+31–35% de resistência a fogo",
              "+31–33 de Inteligência",
              "15% de redução nos requisitos de atributos"
            ],
            "sockets": [
              "greater-desert"
            ]
          },
          "amulet": {
            "name": "Stellar Amulet",
            "art": "Amulets/Basetypes/StellarAmulet.webp",
            "gearSlot": "Amuleto",
            "kind": "Amuleto",
            "requires": "Nível 24",
            "stats": [],
            "implicit": [
              "+5–7 a todos os atributos"
            ],
            "mods": [
              "21–26% de aumento de escudo de energia máximo",
              "12–15% de aumento de raridade dos itens encontrados",
              "9–14% de aumento de dano mágico",
              "20–24% de aumento de bônus de dano crítico",
              "+13–16 de Destreza",
              "+2 ao nível de todas as habilidades de armadilha"
            ]
          },
          "body": {
            "name": "Falconer’s Jacket",
            "art": "Armours/BodyArmours/Basetypes/BodyDexInt06.webp",
            "gearSlot": "Peitoral",
            "kind": "Peitoral",
            "requires": "Nível 75 · 67 Int · 67 Des",
            "stats": [
              [
                "Evasão",
                "1.388"
              ],
              [
                "Escudo de energia",
                "427"
              ],
              [
                "Nível do item",
                "78"
              ],
              [
                "Qualidade",
                "20%"
              ]
            ],
            "implicit": [],
            "mods": [
              "14% de aumento de armadura, evasão e escudo de energia (×2)",
              "5% de aumento de velocidade de movimento",
              "+142–161 de evasão",
              "+43–48 de escudo de energia máximo",
              "101–110% de aumento de evasão e escudo de energia",
              "39–42% de aumento de evasão e escudo de energia",
              "+40–50 de evasão",
              "+13–15 de escudo de energia máximo",
              "+21–24 de Destreza",
              "+26–30% de resistência a raio"
            ],
            "sockets": [
              "lesser-iron",
              "lesser-iron"
            ]
          },
          "ring": {
            "name": "Ruby Ring",
            "art": "Rings/Basetypes/RubyRing.webp",
            "gearSlot": "Anéis",
            "kind": "Anel 1",
            "requires": "Nível 8",
            "stats": [],
            "implicit": [
              "+20–30% de resistência a fogo"
            ],
            "mods": [
              "Adiciona 4–6 a 8–11 de dano físico a ataques",
              "+60–79 de vida máxima",
              "+168–236 de precisão",
              "+25–27 de Destreza",
              "15–18% de aumento de raridade dos itens encontrados",
              "+11–15% de resistência a raio"
            ]
          },
          "gloves": {
            "name": "Adherent Cuffs",
            "art": "Armours/Gloves/Basetypes/GlovesIntStr04.webp",
            "gearSlot": "Luvas",
            "kind": "Luvas",
            "requires": "Nível 80 · 55 For · 55 Int",
            "stats": [
              [
                "Armadura",
                "177"
              ],
              [
                "Escudo de energia",
                "49"
              ],
              [
                "Nível do item",
                "81"
              ]
            ],
            "implicit": [],
            "mods": [
              "+18% de resistência a frio",
              "Adiciona 10–15 a 18–26 de dano físico a ataques",
              "+100–119 de vida máxima",
              "+72–85 de armadura",
              "+22–25 de escudo de energia máximo",
              "+6–10% de resistência a fogo",
              "8–10% de aumento de velocidade de ataque",
              "+11–15% de resistência a raio"
            ],
            "sockets": [
              "greater-glacial"
            ]
          },
          "boots": {
            "name": "Quickslip Shoes",
            "art": "Armours/Boots/Basetypes/BootsDexInt03.webp",
            "gearSlot": "Botas",
            "kind": "Botas",
            "requires": "Nível 75 · 56 Int · 56 Des",
            "stats": [
              [
                "Evasão",
                "150"
              ],
              [
                "Escudo de energia",
                "46"
              ],
              [
                "Nível do item",
                "80"
              ],
              [
                "Qualidade",
                "12%"
              ]
            ],
            "implicit": [],
            "mods": [
              "+18% de resistência a frio",
              "+100–119 de vida máxima",
              "+105–124 de mana máxima",
              "25% de aumento de velocidade de movimento",
              "+31–35% de resistência a frio",
              "13,1–18 de regeneração de vida por segundo",
              "+31–35% de resistência a raio"
            ],
            "sockets": [
              "greater-glacial"
            ]
          },
          "belt": {
            "name": "Ornate Belt",
            "art": "Belts/Basetypes/Belt06.webp",
            "gearSlot": "Cinto",
            "kind": "Cinto",
            "requires": "Nível 31",
            "stats": [],
            "implicit": [
              "10–15% de redução nas cargas gastas por Charms",
              "1–3 encaixes de Charm"
            ],
            "mods": [
              "+80–99 de vida máxima",
              "+6–10% de resistência a frio",
              "+31–35% de resistência a raio",
              "+25–27 de Força"
            ]
          },
          "life": {
            "name": "Ultimate Life Flask",
            "art": "Flasks/Basetypes/FlaskLife09.webp",
            "notes": "Use um frasco de vida para recuperação durante o combate.",
            "kind": "Frasco de vida",
            "requires": "Nível 60",
            "stats": [],
            "implicit": [],
            "mods": [
              "28–30% da recuperação é instantânea",
              "31–35% de chance de ganhar uma carga ao matar um inimigo"
            ]
          },
          "mana": {
            "name": "Ultimate Mana Flask",
            "art": "Flasks/Basetypes/FlaskMana09.webp",
            "notes": "Use um frasco de mana para sustentar o lançamento de armadilhas.",
            "kind": "Frasco de mana",
            "requires": "Nível 60",
            "stats": [],
            "implicit": [],
            "mods": [
              "61–65% de aumento da quantidade recuperada",
              "55–62% de aumento das cargas máximas"
            ]
          },
          "thawing": {
            "name": "Thawing Charm",
            "art": "Charms/Basetypes/ThawingCharm.webp",
            "notes": "Charm de proteção contra congelamento.",
            "kind": "Charm",
            "requires": "Nível 12",
            "stats": [],
            "implicit": [
              "Ativa ao ser congelado"
            ],
            "mods": [
              "Recupera 96–130 de vida ao ativar",
              "31–38% de aumento das cargas máximas"
            ]
          },
          "axe": {
            "name": "The Fall of the Axe",
            "art": "Charms/Uniques/SilverUniqueCharm.webp",
            "notes": "Charm único mostrado no planner, entre Thawing Charm e Dousing Charm.",
            "kind": "Silver Charm · Único",
            "requires": "Nível 10",
            "stats": [],
            "implicit": [
              "Ativa ao sofrer lentidão"
            ],
            "mods": [
              "Concede Onslaught durante o efeito"
            ]
          },
          "dousing": {
            "name": "Dousing Charm",
            "art": "Charms/Basetypes/DousingCharm.webp",
            "notes": "Charm de proteção contra Ignite.",
            "kind": "Charm",
            "requires": "Nível 32",
            "stats": [],
            "implicit": [
              "Ativa ao sofrer Ignite"
            ],
            "mods": [
              "31–38% de aumento das cargas máximas"
            ]
          },
          "ring2": {
            "name": "Ruby Ring",
            "art": "Rings/Basetypes/RubyRing.webp",
            "gearSlot": "Anéis",
            "kind": "Anel 2",
            "requires": "Nível 8",
            "stats": [],
            "implicit": [
              "+20–30% de resistência a fogo"
            ],
            "mods": [
              "Adiciona 1 a 28–32 de dano de raio a ataques",
              "Adiciona 4–6 a 8–11 de dano físico a ataques",
              "8–12% de aumento de dano de caos",
              "+11–15% de resistência a frio",
              "+6–10% de resistência a fogo",
              "+11–15% de resistência a raio"
            ]
          }
        },
        "runes": {
          "greater-desert": {
            "name": "Greater Desert Rune",
            "kind": "Runa",
            "requires": "Nível 52",
            "stats": [],
            "mods": [
              "Arma marcial · adiciona 13–16 de dano de fogo",
              "Varinha ou cajado · ganha 16% do dano como fogo extra",
              "Armadura · +18% de resistência a fogo"
            ]
          },
          "lesser-iron": {
            "name": "Lesser Iron Rune",
            "kind": "Runa",
            "requires": "Nível 5",
            "stats": [],
            "mods": [
              "Arma marcial · 14% de aumento de dano físico",
              "Varinha ou cajado · 25% de aumento de dano mágico",
              "Armadura · 14% de aumento de armadura, evasão e escudo de energia"
            ]
          },
          "greater-glacial": {
            "name": "Greater Glacial Rune",
            "kind": "Runa",
            "requires": "Nível 52",
            "stats": [],
            "mods": [
              "Arma marcial · adiciona 9–15 de dano de frio",
              "Varinha ou cajado · ganha 16% do dano como frio extra",
              "Armadura · +18% de resistência a frio"
            ]
          }
        }
      },
      "gemCapacity": "Capacidade de suportes exibida no planner · Força 50 · Destreza 60 · Inteligência 40.",
      "treeNotes": "Confira a alocação principal e as rotas dos conjuntos I e II na variante Mapas · Cluster Trap. Priorize a transição da ascendência antes de trocar o set de gemas.",
      "later": {
        "label": "Ver a variante separada de Gas Arrow",
        "url": "https://mobalytics.gg/poe-2/builds/gas-arrow-shadow"
      },
      "laterNotes": "Com mais moeda, o Fubgun sugere uma transição opcional para Gas Arrow, com equipamento e respec próprios. The Flame of Hope é a peça central da variante de arco."
    },
    "skills": [
      {
        "name": "Shrapnel Trap",
        "gems": [
          "Brutality II",
          "Heft",
          "Magnified Area II",
          "Rearm II",
          "Longshot II"
        ],
        "purpose": "Prepara Impale nos grupos de inimigos e complementa o dano contra chefes."
      },
      {
        "name": "Cluster Trap",
        "gems": [
          "Brutality II",
          "Rearm II",
          "Concentrated Area",
          "Heft",
          "Close Combat II"
        ],
        "purpose": "Armadilha principal contra raros resistentes e chefes. Gaste aqui os usos extras de Scrap Collector."
      },
      {
        "name": "Null Trap",
        "gems": [
          "Chaos Attunement",
          "Magnified Area II",
          "Rearm II",
          "Brutality II"
        ],
        "purpose": "Segunda armadilha da rotação de mapas. A explosão de caos acerta o grupo preparado por Shrapnel Trap."
      },
      {
        "name": "Ghost Dance (nível 17 no planner)",
        "gems": [
          "Cooldown Recovery I"
        ],
        "purpose": "Defesa baseada em Evasion e Energy Shield. Cooldown Recovery I acelera a geração de Ghost Shrouds."
      },
      {
        "name": "Wind Dancer (nível 12 no planner)",
        "gems": [
          "Knockback"
        ],
        "purpose": "Camada de defesa para mapas. Knockback afasta inimigos atingidos pela rajada."
      },
      {
        "name": "Dart Traps",
        "gems": [
          "Living Lightning II",
          "Ricochet II",
          "Excision",
          "Chain III",
          "Multishot II"
        ],
        "purpose": "Habilidade concedida por Target: The Lord’s Labyrinth. Para acionar Living Lightning II, inclua dano de raio adicionado."
      },
      {
        "name": "Scrap Collector",
        "gems": [
          "Harmonic Remnants II",
          "Abundant Remnants II"
        ],
        "purpose": "Recolha os restos deixados pelas detonações para ganhar usos extras de armadilhas."
      },
      {
        "name": "Shroud",
        "gems": [
          "Rapid Attacks II",
          "Rage III"
        ],
        "purpose": "Use para se deslocar e entrar em Stealth. Precisa de uma adaga equipada."
      },
      {
        "name": "Despair (conjunto II, nível 18 no planner)",
        "gems": [
          "Efficiency II",
          "Prolonged Duration II",
          "Heightened Curse"
        ],
        "purpose": "Maldição da abertura contra chefes. Vincule ao conjunto II e volte ao conjunto de armadilhas após aplicar."
      },
      {
        "name": "Contingency Plan",
        "gems": [
          "Prolonged Duration II",
          "Cooldown Recovery II"
        ],
        "purpose": "Ative após Despair para lançar mais armadilhas na janela inicial de dano."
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
        "date": "2026-12-16",
        "text": "Guia de endgame do Fubgun integrado à página, da troca de build à configuração de mapas e chefes."
      },
      {
        "date": "2026-12-15",
        "text": "Cinco etapas interativas com gemas e checklist. Os links abrem o planner da GGG com os nós da campanha e dos mapas já alocados."
      }
    ]
  }
];
