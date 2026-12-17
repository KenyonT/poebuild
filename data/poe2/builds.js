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
    "budget": "Baixo",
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
        "range": "1–5",
        "key": "1-5",
        "tasks": [
          "Pegue Shroud na praia, equipe uma adaga no conjunto II e mantenha a arma de armadilhas no I.",
          "Corte Viper Strike ao chegar à cidade e Ethereal Knives com a gema de Clearfell.",
          "Use a gema do Devourer para Freezing Trap. Separe uma gema extra para Frost Bomb.",
          "Passe por Beira e Areagne. No nível 5, melhore uma Clay Trap e enfrente o Rust King."
        ],
        "clear": [
          "Shroud",
          "Ethereal Knives",
          "Freezing Trap"
        ],
        "boss": [
          "Shroud",
          "Ethereal Knives",
          "Freezing Trap"
        ],
        "timing": "Use Ethereal Knives em furtividade para aplicar Impale. Enquanto Freezing Trap recarrega, use Viper Strike no alvo empalado. Se não houver Impales, use Shrapnel Trap.",
        "changes": "Primeiros suportes, em ordem: Brutality I, Ice Bite I, Concentrated Area e Elemental Armament I. Reserve os dois últimos para Concussive Trap.",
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
        "range": "6–14",
        "key": "6-14",
        "tasks": [
          "Com a gema de habilidade de nível 3 do Rust King, corte Concussive Trap e equipe-a no nível 6.",
          "Transfira Brutality I de Viper Strike para Shrapnel Trap. Use Concentrated Area e Elemental Armament I em Concussive Trap.",
          "Pegue 30 Spirit no King in the Mists para ativar Herald of Ice. A habilidade fica disponível no nível 10.",
          "Compre uma Clamping Trap de bom DPS no nível 11. No nível 14, corte Thunderstorm com gema de habilidade de nível 5."
        ],
        "clear": [
          "Shrapnel Trap",
          "Freezing Trap"
        ],
        "boss": [
          "4× Shrapnel Trap",
          "Thunderstorm, quando disponível",
          "Frost Bomb",
          "Até 2× Freezing Trap",
          "Congelou? Concussive Trap",
          "Shroud"
        ],
        "timing": "Acione as Shrapnel na posição do chefe para aplicar Impale. Thunderstorm ajuda a acumular gelo, e Frost Bomb aplica Exposure. Gaste as cargas de Concussive enquanto o chefe estiver congelado.",
        "changes": "Se a vida do chefe cair pouco, priorize dano adicionado a ataques nas luvas e nos anéis e atualize a arma. Antes do nível 14, faça a mesma rotação sem Thunderstorm.",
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
        "range": "15–30",
        "key": "15-30",
        "tasks": [
          "No nível 16, priorize uma Urn Trap com dois encaixes. Use as runas e moedas que guardou.",
          "Faça a primeira ascendência e pegue Expert Planning. Tire Ethereal Knives quando Shrapnel já sustentar os Impales.",
          "No nível 22, corte Freezing Mark e Elemental Weakness com gemas de habilidade de nível 7. A marca substitui Thunderstorm.",
          "Use Potent Exposure em Frost Bomb. Reserve a Lesser Jeweller’s Orb de Buried Shrines para o terceiro suporte de Concussive Trap."
        ],
        "clear": [
          "Shrapnel Trap",
          "Freezing Trap ou Fire Trap"
        ],
        "boss": [
          "4× Shrapnel Trap",
          "Frost Bomb",
          "Freezing Mark",
          "Elemental Weakness",
          "Até 2× Freezing Trap",
          "Congelou? Até 3× Concussive Trap",
          "Shroud"
        ],
        "timing": "Espere o acerto das Shrapnel antes da primeira Freezing. Se o gelo subir pouco, acrescente 2 Shrapnel, deixe que acertem e jogue a segunda Freezing. Se ainda faltar gelo, repita Impale e Freezing. Use Shroud depois da janela de dano para devolver uma carga.",
        "changes": "O planner inclui suportes de chegada posterior. Magnified Area II e Elemental Focus são de tier 3. Rapid Attacks II é de tier 4. Continue com os suportes anteriores até obter as gemas brutas correspondentes.",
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
        "range": "31–51",
        "key": "31-51",
        "tasks": [
          "Olhe a Spike Trap no nível 33 e compare o dano físico com sua Urn Trap. Compare novamente as bases no nível 46.",
          "Na segunda ascendência, pegue Target: The Lord’s Labyrinth. Dart Traps entram como habilidade concedida.",
          "Tenha dano de raio adicionado a ataques para ativar Living Lightning II em Dart Traps.",
          "Com 60 Spirit, mantenha Herald of Ice e Scrap Collector. Adicione Deep Freeze à Freezing Trap para alongar a janela de gelo."
        ],
        "clear": [
          "Shrapnel Trap",
          "Freezing Trap ou Fire Trap"
        ],
        "boss": [
          "4× Shrapnel Trap",
          "Frost Bomb",
          "Freezing Mark",
          "Elemental Weakness",
          "Freezing Trap até congelar",
          "Shroud",
          "Até 4× Concussive Trap",
          "Detonate, se equipada"
        ],
        "timing": "Use Detonate somente se conseguiu manter a furtividade e acumular as armadilhas. Se a janela estiver acabando, solte as Concussive disponíveis assim que congelar.",
        "changes": "Ice Bite II usa suporte de tier 3. Adicione os demais suportes à medida que aparecerem. Detonate é a opção da rotação avançada e não entra na lista de gemas exportada.",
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
        "range": "52+",
        "key": "52",
        "tasks": [
          "Substitua Fire Trap por Null Trap. A gema já pode ser cortada no nível 41.",
          "Marque o conjunto I para as armadilhas, Freezing Mark e Elemental Weakness. Marque II para Frost Bomb e Shroud.",
          "Adicione Cold Attunement em Concussive Trap. Use Efficiency I e Prolonged Duration I em Elemental Weakness.",
          "Continue de Concussive até ter seis pontos de ascendência e Target: Maligaro’s Workshop para jogar de Cluster Trap."
        ],
        "clear": [
          "Shrapnel Trap",
          "Null Trap"
        ],
        "boss": [
          "4× Shrapnel Trap",
          "Frost Bomb",
          "Freezing Mark",
          "Elemental Weakness",
          "Freezing Trap até congelar",
          "Concussive Trap"
        ],
        "timing": "Use Shroud para recuperar uma carga. Se a furtividade e a duração do congelamento permitirem, acumule Concussive antes de Detonate.",
        "changes": "A aba 52+ mostra o snapshot de Concussive. Se estiver migrando para Cluster Trap, confira a alocação de Mapas na árvore.",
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
    "levelingFacts": {
      "Shrapnel Trap": [
        "Aplicar Impale",
        "Concedida pela arma",
        "Abra o combate. As outras armadilhas aproveitam os Impales que acertaram o alvo."
      ],
      "Viper Strike": [
        "Preencher recarga",
        "Primeira cidade",
        "Use no alvo já empalado enquanto sua armadilha de gelo recarrega."
      ],
      "Freezing Trap": [
        "Congelar",
        "Início · gema do Devourer na rota",
        "Aumente a gema ao longo da campanha. Dê prioridade a ela quando demorar para congelar."
      ],
      "Ethereal Knives": [
        "Aplicar Impale",
        "Clearfell na rota",
        "Use enquanto está furtivo pelo Shroud. Sai após Expert Planning."
      ],
      "Frost Bomb": [
        "Exposure de frio",
        "Início · gema extra",
        "Mantenha a gema atualizada e use antes de congelar o chefe."
      ],
      "Shroud": [
        "Mobilidade e recarga",
        "Praia · precisa de adaga",
        "Ao usar, devolve uma carga das armadilhas. Abates renovam a recarga de Shroud."
      ],
      "Concussive Trap": [
        "Dano no chefe congelado",
        "Nível 6 · gema de habilidade 3",
        "Solte as cargas na janela de gelo. Antes de Elemental Focus, use os dois primeiros suportes."
      ],
      "Thunderstorm": [
        "Acelerar congelamento",
        "Nível 14 · gema de habilidade 5",
        "Drenched ajuda a encher a barra de gelo. Retire ao liberar Freezing Mark."
      ],
      "Herald of Ice": [
        "Limpeza",
        "Nível 10 · 30 Spirit",
        "Pegue Spirit no King in the Mists."
      ],
      "Freezing Mark": [
        "Acelerar congelamento",
        "Nível 22 · gema de habilidade 7",
        "Marque o chefe ou raro antes de jogar Freezing Trap."
      ],
      "Elemental Weakness": [
        "Maldição elemental",
        "Nível 22 · gema de habilidade 7",
        "Use antes da Freezing Trap no chefe."
      ],
      "Fire Trap": [
        "Limpeza",
        "Nível 14 · gema de habilidade 5",
        "Use após Shrapnel nos grupos. A lista do autor passa a usar Fire a partir da etapa 15–30."
      ],
      "Scrap Collector": [
        "Remanescentes",
        "Gema de Spirit · reserva 30",
        "A etapa 31–51 começa a usá-la junto de Herald of Ice quando há 60 Spirit."
      ],
      "Dart Traps": [
        "Dano automático",
        "Segunda ascendência",
        "Ganhe a habilidade por Target: The Lord’s Labyrinth. Inclua dano de raio para Living Lightning II."
      ],
      "Null Trap": [
        "Limpeza tardia",
        "Nível 41 · gema de habilidade 11",
        "O setup 52+ usa Null Trap no lugar de Fire Trap."
      ]
    },
    "checklistKey": "poebuild:shadow-fubgun-1.0:checklist",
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
      "alert": {
        "title": "Living Lightning II",
        "text": "Dart Traps precisa causar dano de raio para acionar Living Lightning II. Coloque dano de raio adicionado a ataques em um anel, use uma runa de raio na arma ou troque um dos cinco suportes de Dart Traps por Lightning Attunement."
      },
      "gearIntro": "Use runas de resistência nas peças defensivas e Iron Runes na armadilha. Se faltar dano de raio adicionado, resolva isso antes de depender de Living Lightning II.",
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
      "laterTitle": "Depois de farmar: variante de arco",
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
  },
  {
    "id": "ice-shot-deadeye-fubgun-1-0",
    "name": "Ice Shot Deadeye — Fubgun",
    "class": "ranger",
    "ascendancy": "Deadeye",
    "cardArt": "assets/img/ascendancies/deadeye.webp",
    "mainSkill": "Ice Shot / Snipe",
    "patch": "1.0",
    "updated": "2026-12-16",
    "tags": [
      "League Starter",
      "Arco",
      "Frio"
    ],
    "playstyle": "À distância",
    "budget": "Baixo na campanha",
    "summary": "Comece com Lightning Arrow, troque para Ice Shot no nível 14 e use Snipe contra chefes congelados. Inclui três variantes de mapas.",
    "overview": "Use Ice Shot para limpar grupos e congelar alvos. Contra inimigos resistentes, prepare Freezing Mark e use Barrage para repetir um Snipe no timing perfeito. Nos mapas, a rota progride de Vida e Evasão para a opção híbrida com Energy Shield.",
    "pros": [
      "Congelamento ajuda a controlar grupos e prepara o dano de Snipe.",
      "Progressão clara dos arcos e dos suportes, da campanha aos mapas.",
      "A versão híbrida acrescenta Energy Shield sem exigir uma transição para crítico."
    ],
    "cons": [
      "Ice Shot só fica disponível no nível 14.",
      "Snipe depende do congelamento e da janela de disparo.",
      "Faça a troca híbrida quando tiver equipamento adequado."
    ],
    "leveling": [
      {
        "range": "1–14",
        "key": "1-14",
        "title": "Níveis 1–14 · Ato 1",
        "text": "Comece com a dupla elétrica. Ice Shot libera no 14, com uma gema de tier 5.",
        "tasks": [
          "Pegue Lightning Arrow e Lightning Rod na abertura.",
          "Pegue Frost Bomb no baú perto do waypoint em Clearfell. Faça Devourer se quiser o suporte cedo para Innervate.",
          "Derrote Beira e Areagne. Reserve Elemental Armament I para aumentar o dano.",
          "Troque para Shortbow no 5 e Warden Bow no 11 se o DPS melhorar. Atualize os frascos no 10."
        ],
        "clear": [
          "Lightning Arrow",
          "Lightning Rod nos resistentes"
        ],
        "boss": [
          "Frost Bomb",
          "3–4 Lightning Rods",
          "Lightning Arrow"
        ],
        "timing": "Se só tiver uma Elemental Armament I, passe-a para Lightning Rod no chefe. A troca para Ice Shot é no 14, assim que tiver as gemas.",
        "changes": "Prioridade de suportes: Innervate, Elemental Armament I, Concentrated Area e uma segunda Elemental Armament I.",
        "skills": [
          {
            "name": "Lightning Arrow",
            "gems": [
              "Innervate",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Lightning Rod",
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
            "name": "Herald of Thunder",
            "gems": [
              "Concentrated Area"
            ]
          },
          {
            "name": "Electrocuting Arrow",
            "gems": []
          }
        ]
      },
      {
        "range": "15–21",
        "key": "15-21",
        "title": "Níveis 15–21 · Primeira configuração de frio",
        "text": "Faça a transição para Ice Shot, Barrage e Snipe. Você pode começar no nível 14.",
        "tasks": [
          "Corte Ice Shot e Barrage com gemas de tier 5.",
          "Equipe Snipe e Freezing Salvo. Ative Herald of Ice quando tiver 30 Spirit.",
          "No 16, compare um Recurve Bow, faça dois encaixes e atualize os frascos."
        ],
        "clear": [
          "Ice Shot",
          "Herald of Ice"
        ],
        "boss": [
          "Frost Bomb",
          "Ice Shot / Freezing Salvo até congelar",
          "Barrage",
          "Snipe perfeito"
        ],
        "timing": "Segure Snipe e solte quando a personagem brilhar. Confirme que o chefe está congelado.",
        "changes": "Priorize um encaixe extra de suporte para Snipe.",
        "skills": [
          {
            "name": "Ice Shot",
            "gems": [
              "Ice Bite I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Snipe",
            "gems": [
              "Concentrated Area",
              "Elemental Armament I",
              "Window of Opportunity I"
            ]
          },
          {
            "name": "Frost Bomb",
            "gems": []
          },
          {
            "name": "Herald of Ice",
            "gems": [
              "Magnified Area I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Barrage",
            "gems": []
          },
          {
            "name": "Freezing Salvo",
            "gems": [
              "Concentrated Area",
              "Freeze"
            ]
          }
        ]
      },
      {
        "range": "22–30",
        "key": "22-30",
        "title": "Níveis 22–30 · Freezing Mark",
        "text": "A marca acelera o congelamento e aumenta o dano de frio após ativar.",
        "tasks": [
          "Corte Freezing Mark no 22. Confira 24 Dex e 24 Int.",
          "Atualize frascos no 23 e no 30. Pegue Combat Frenzy a partir do 26 se tiver gemas e Spirit.",
          "Preserve o nível de Snipe. Deixe Frost Bomb de lado quando não conseguir mais aplicar Exposição."
        ],
        "clear": [
          "Ice Shot",
          "Freezing Mark em raros"
        ],
        "boss": [
          "Freezing Mark",
          "Ice Shot / Freezing Salvo",
          "Barrage",
          "Snipe perfeito"
        ],
        "timing": "Espere o congelamento antes de preparar Barrage. Troque para a barra do próximo estágio assim que desbloquear Ice-Tipped Arrows.",
        "changes": "Prolonged Duration I entra na marca. Snipe recebe Elemental Armament II.",
        "skills": [
          {
            "name": "Ice Shot",
            "gems": [
              "Ice Bite I",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Snipe",
            "gems": [
              "Concentrated Area",
              "Window of Opportunity I",
              "Elemental Armament II"
            ]
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Prolonged Duration I"
            ]
          },
          {
            "name": "Herald of Ice",
            "gems": [
              "Concentrated Area",
              "Elemental Armament I"
            ]
          },
          {
            "name": "Barrage",
            "gems": [
              "Cooldown Recovery I"
            ]
          },
          {
            "name": "Freezing Salvo",
            "gems": [
              "Freeze",
              "Concentrated Area"
            ]
          },
          {
            "name": "Frost Bomb",
            "gems": []
          }
        ]
      },
      {
        "range": "31–41",
        "key": "31-41",
        "title": "Níveis 31–41 · Ice-Tipped Arrows e Weapon Sets",
        "text": "Use Ice-Tipped Arrows no 31 e deixe Freezing Mark no Set 2.",
        "tasks": [
          "Corte Ice-Tipped Arrows no 31. Requer 57 Dex.",
          "Atribua Freezing Mark ao Set 2 e mantenha ataques de dano no Set 1.",
          "No 33, compare Dualstring Bow e Cultist Bow. Atualize os frascos no 40.",
          "Corte Tornado Shot no 41. Requer 74 Dex."
        ],
        "clear": [
          "Ice Shot",
          "Ice-Tipped Arrows em raros"
        ],
        "boss": [
          "Ice-Tipped Arrows",
          "Freezing Mark",
          "Ice Shot até congelar",
          "Barrage",
          "Snipe perfeito"
        ],
        "timing": "Herald of Ice e Combat Frenzy somam 60 Spirit. Posicione Tornado Shot antes de preparar o chefe quando estiver disponível.",
        "changes": "Combat Frenzy usa Lunar Bombardment. Ice Shot recebe Rapid Attacks II.",
        "skills": [
          {
            "name": "Ice Shot",
            "gems": [
              "Rapid Attacks II",
              "Elemental Armament II",
              "Ice Bite I"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Snipe",
            "gems": [
              "Concentrated Area",
              "Window of Opportunity I",
              "Elemental Armament II"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Prolonged Duration I",
              "Eternal Mark"
            ],
            "purpose": "Set 2"
          },
          {
            "name": "Herald of Ice",
            "gems": [
              "Magnified Area I",
              "Elemental Armament II",
              "Elemental Focus"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Barrage",
            "gems": [
              "Cooldown Recovery I"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Ice-Tipped Arrows",
            "gems": [
              "Magnified Area I",
              "Elemental Armament II"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Freezing Salvo",
            "gems": [
              "Freeze",
              "Concentrated Area"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Combat Frenzy",
            "gems": [
              "Lunar Bombardment"
            ],
            "purpose": "30 Spirit"
          }
        ]
      },
      {
        "range": "42–59",
        "key": "42-59",
        "title": "Níveis 42–59 · Caminho para o fim da campanha",
        "text": "Complete os suportes aos poucos. No 46, procure um Artillery Bow com bom DPS.",
        "tasks": [
          "Use Fork em Ice Shot quando abrir o encaixe.",
          "Priorize Charged Mark entre os suportes de tier 5.",
          "Coloque Greater Jeweller’s Orb primeiro em Snipe, depois em Ice Shot.",
          "Atualize os frascos no 50. Adicione Wind Dancer se tiver 90 Spirit totais."
        ],
        "clear": [
          "Ice Shot + Fork",
          "Ice-Tipped Arrows em grupos resistentes"
        ],
        "boss": [
          "Tornado Shot",
          "Ice-Tipped Arrows",
          "Freezing Mark",
          "Ice Shot até congelar",
          "Barrage",
          "Snipe perfeito"
        ],
        "timing": "Renove o tornado antes da janela de dano, se ele acabar. Se errar Snipe com frequência, teste Hourglass ou Elemental Focus no lugar de Window of Opportunity, sem repetir suportes.",
        "changes": "Qualidade primeiro em Freezing Mark, depois Herald of Ice e Snipe.",
        "skills": [
          {
            "name": "Ice Shot",
            "gems": [
              "Rapid Attacks II",
              "Elemental Armament II",
              "Ice Bite II",
              "Fork"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Snipe",
            "gems": [
              "Concentrated Area",
              "Window of Opportunity I",
              "Elemental Armament II",
              "Elemental Focus"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Charged Mark",
              "Prolonged Duration II",
              "Eternal Mark"
            ],
            "purpose": "Set 2"
          },
          {
            "name": "Herald of Ice",
            "gems": [
              "Magnified Area I",
              "Elemental Armament II",
              "Elemental Focus"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Barrage",
            "gems": [
              "Cooldown Recovery I",
              "Rapid Casting II"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Ice-Tipped Arrows",
            "gems": [
              "Short Fuse I",
              "Elemental Armament II",
              "Magnified Area I"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Combat Frenzy",
            "gems": [
              "Charge Profusion I",
              "Lunar Bombardment"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Wind Dancer",
            "gems": [
              "Knockback"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Tornado Shot",
            "gems": [
              "Prolonged Duration II",
              "Overabundance II",
              "Rapid Attacks II"
            ],
            "purpose": "Set 1"
          }
        ]
      },
      {
        "range": "60+",
        "key": "60+",
        "title": "Níveis 60+ · Entrada no Atlas",
        "text": "Finalize os Atos 5 e 6, então abra o primeiro mapa com a variante Early.",
        "tasks": [
          "Atualize os frascos no 60 e confira os livros de pontos e as recompensas permanentes.",
          "Confira vida, Spirit e resistências antes de abrir a primeira Waystone.",
          "Derrote The Beast em Nexus of Nightmare. Fale com Doryani em The Ziggurat Refuge para abrir o Atlas."
        ],
        "clear": [
          "Ice Shot + Fork",
          "Ice-Tipped Arrows quando necessário"
        ],
        "boss": [
          "Tornado Shot",
          "Ice-Tipped Arrows",
          "Freezing Mark",
          "Ice Shot até congelar",
          "Barrage",
          "Snipe perfeito"
        ],
        "timing": "Use a variante Early assim que abrir os mapas e preencha a árvore conforme o orçamento disponível.",
        "changes": "Continue com os links da campanha até ter os suportes e encaixes da variante Early.",
        "skills": [
          {
            "name": "Ice Shot",
            "gems": [
              "Rapid Attacks II",
              "Elemental Armament II",
              "Ice Bite II",
              "Fork"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Snipe",
            "gems": [
              "Concentrated Area",
              "Window of Opportunity I",
              "Elemental Armament II",
              "Elemental Focus"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Freezing Mark",
            "gems": [
              "Charged Mark",
              "Prolonged Duration II",
              "Eternal Mark"
            ],
            "purpose": "Set 2"
          },
          {
            "name": "Herald of Ice",
            "gems": [
              "Magnified Area I",
              "Elemental Armament II",
              "Elemental Focus"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Barrage",
            "gems": [
              "Cooldown Recovery I",
              "Rapid Casting II"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Ice-Tipped Arrows",
            "gems": [
              "Short Fuse I",
              "Elemental Armament II",
              "Magnified Area I"
            ],
            "purpose": "Set 1"
          },
          {
            "name": "Combat Frenzy",
            "gems": [
              "Charge Profusion I",
              "Lunar Bombardment"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Wind Dancer",
            "gems": [
              "Knockback"
            ],
            "purpose": "30 Spirit"
          },
          {
            "name": "Tornado Shot",
            "gems": [
              "Prolonged Duration II",
              "Overabundance II",
              "Rapid Attacks II"
            ],
            "purpose": "Set 1"
          }
        ]
      }
    ],
    "levelingFacts": {
      "Lightning Arrow": [
        "Limpeza",
        "Nível 1",
        "Dispare na direção do grupo. Em alvo resistente, faça os raios encadearem nos Lightning Rods."
      ],
      "Lightning Rod": [
        "Dano em chefe",
        "Nível 1",
        "Plante três ou quatro perto do alvo antes de disparar Lightning Arrow."
      ],
      "Frost Bomb": [
        "Exposição elemental",
        "Clearfell",
        "Use antes do combo enquanto a gema ainda for capaz de afetar o nível do alvo."
      ],
      "Herald of Thunder": [
        "Limpeza suplementar",
        "30 Spirit",
        "Ative quando tiver reserva disponível na fase elétrica."
      ],
      "Electrocuting Arrow": [
        "Controle",
        "Opcional no Ato 1",
        "Use quando precisar de controle extra."
      ],
      "Ice Shot": [
        "Limpeza e congelamento",
        "Nível 14 · gema tier 5",
        "É o disparo principal. Contra chefe, use para encher a barra de congelamento."
      ],
      "Snipe": [
        "Explosão no chefe",
        "Nível 6 · combo a partir do 14",
        "Solte quando a personagem brilhar, com o alvo congelado e Barrage preparado."
      ],
      "Barrage": [
        "Repete o disparo",
        "A partir do 14",
        "Ative antes de Snipe. Deixe a habilidade repetir o disparo com o mesmo timing."
      ],
      "Freezing Salvo": [
        "Acelera congelamento",
        "Nível 6",
        "Use se Ice Shot demorar a completar a barra."
      ],
      "Freezing Mark": [
        "Prepara o congelamento",
        "Nível 22 · Set 2 a partir do 31",
        "Marque antes de atacar. Ativar a marca também concede frio extra."
      ],
      "Herald of Ice": [
        "Limpa grupos ao estilhaçar",
        "30 Spirit",
        "Ative quando houver reserva. Os inimigos congelados espalham o dano ao estilhaçar."
      ],
      "Ice-Tipped Arrows": [
        "Reforça ataques de frio",
        "Nível 31 · Set 1",
        "Use antes de atacar grupos grandes ou de iniciar a rotação de chefe."
      ],
      "Combat Frenzy": [
        "Gera Frenzy Charge",
        "30 Spirit",
        "Congele para gerar cargas que ajudam Barrage."
      ],
      "Tornado Shot": [
        "Prepara o chefe",
        "Nível 41 · Set 1",
        "Posicione o tornado antes do combo e confirme que ele segue ativo antes de soltar Snipe."
      ],
      "Wind Dancer": [
        "Evasão e controle",
        "30 Spirit",
        "Use quando houver Spirit livre após as reservas prioritárias."
      ]
    },
    "gear": [
      {
        "slot": "Arco",
        "item": "Shortbow → Warden → Recurve → Dualstring/Cultist → Artillery",
        "notes": "Compare DPS. Procure % físico alto → dano adicionado → velocidade de ataque → níveis de projéteis. Físico adicionado ganha valor com % físico alto."
      },
      {
        "slot": "Aljava",
        "item": "Raro de campanha",
        "notes": "Dano adicionado, dano com arco, velocidade de ataque e +níveis de projéteis. A diferença de DPS no painel ajuda a decidir na campanha."
      },
      {
        "slot": "Botas",
        "item": "Raro de campanha",
        "notes": "Velocidade de movimento em primeiro lugar, depois Vida e resistências. Veja o vendedor ao passar pela cidade."
      },
      {
        "slot": "Luvas e anéis",
        "item": "Raro de campanha",
        "notes": "Dano adicionado aos ataques cedo. Nas luvas, procure velocidade de ataque, se disponível. Depois Vida e resistências."
      },
      {
        "slot": "Elmo, peitoral e cinto",
        "item": "Raro de campanha",
        "notes": "Vida e resistências cedo. Cinto é um bom lugar para Força. Entre 30–40, tente peitoral com Evasão alta."
      },
      {
        "slot": "Amuleto",
        "item": "Raro de campanha",
        "notes": "Atributos, Vida e resistências. Spirit é útil se aparecer."
      },
      {
        "slot": "Frascos",
        "item": "Raro de campanha",
        "notes": "Vida com uma parte da recuperação instantânea. Mana com recuperação aumentada ou geração de cargas para chefes longos."
      },
      {
        "slot": "Runas",
        "item": "Raro de campanha",
        "notes": "Iron Rune ou dano elemental no arco. Vida ou resistências nas peças defensivas que devem durar."
      }
    ],
    "questRewards": [
      "Ato 1 · Clearfell · Beira — +10% resistência a frio",
      "Ato 1 · Hunting Grounds · The Crowbell — +2 pontos",
      "Ato 1 · Freythorn · The King in the Mists — +30 Spirit",
      "Ato 1 · Ogham Farmlands · Una’s Lute, entregue a Una — +2 pontos",
      "Ato 1 · Ogham Manor · Candlemass — +20 Vida máxima",
      "Ato 2 · Keth · Kabala — +2 pontos",
      "Ato 2 · Deshar · Final Letter — +2 pontos",
      "Ato 2 · The Spires of Deshar · Sisters of Garukhan — +10% resistência a raio",
      "Ato 2 · Valley of the Titans · Ancient Vows, altar das relíquias — +1 slot de charm em ambas as opções. Escolha 30% de aumento nas cargas de charm recebidas ou 30% de aumento na duração do efeito dos charms.",
      "Ato 3 · Jungle Ruins · Mighty Silverfist — +2 pontos",
      "Ato 3 · Aggorat · Blood Sacrifice — +2 pontos",
      "Ato 3 · The Azak Bog · Ignagduk — +30 Spirit",
      "Ato 3 · Jiquani’s Machinarium · Blackjaw — +10% resistência a fogo",
      "Ato 3 · Venom Crypts · Venom Draught, entregue a Servi — Escolha 25% de aumento no limiar de atordoamento, 30% de aumento no limiar de afecções elementais ou 25% de aumento na regeneração de mana. Para esta build, escolha o limiar de atordoamento.",
      "Ato 3 · The Molten Vault — Reforging Bench",
      "Ato 4 · Journey’s End · Omniphobia — +2 pontos",
      "Ato 4 · Trial of the Ancestors · Yama the White — +2 pontos",
      "Ato 4 · Eye of Hinekora · Navali’s Rest — 5% de Mana máxima aumentada",
      "Ato 4 · Whakapanu Island · Great White One, Shark Fin entregue a Kaimana — Kaom’s Lesson: 30% de aumento global de Armadura, Evasão e ES. Rakiata’s Lesson: 15% da Armadura também se aplica ao dano elemental recebido, +Deflection Rating igual a 12% da Evasão e início da recarga de ES 12% mais rápido.",
      "Ato 4 · Halls of the Dead · Tawhoa — Escolha +5 Destreza ou +5% resistência a raio.",
      "Ato 4 · Halls of the Dead · Tasalio — Escolha +5 Inteligência ou +5% resistência a frio.",
      "Ato 4 · Halls of the Dead · Ngamahu — Escolha +5 Força ou +5% resistência a fogo.",
      "Ato 4 · Abandoned Prison · Goddess of Justice — Escolha 30% de aumento na recuperação de Vida por frascos ou 30% de aumento na recuperação de Mana por frascos.",
      "Ato 5 · The Grand Arena · Thrax, depois Veronica para The Hideaway — +2 pontos",
      "Ato 5 · Den of Pleasure · Armando, the Showman — +2 pontos",
      "Ato 5 · Blighted Crypt · Blighted Revulsion e Gemcrust Skull — +40 Spirit",
      "Ato 5 · The Cisterns · Waterwheel e Mysterious Vial — 5% de Vida máxima aumentada",
      "Ato 6 · Oriana — +2 pontos",
      "Pós-campanha · Doryani no Ziggurat — +2 pontos"
    ],
    "ascendancyOrder": [
      "2 pontos · Projectile Proximity Specialisation. Selecione Point Blank.",
      "4 pontos · Endless Munitions.",
      "6 pontos · Gathering Winds.",
      "8 pontos · Mirage Deadeye."
    ],
    "skills": [
      {
        "name": "Ice Shot",
        "gems": [
          "Elemental Armament II",
          "Ice Bite II",
          "Rapid Attacks II",
          "Fork"
        ],
        "purpose": "Set 1"
      },
      {
        "name": "Snipe",
        "gems": [
          "Elemental Armament II",
          "Concentrated Area",
          "Elemental Focus",
          "Window of Opportunity II",
          "Close Combat II"
        ],
        "purpose": "Set 1"
      },
      {
        "name": "Tornado Shot",
        "gems": [
          "Prolonged Duration II",
          "Overabundance II",
          "Durability"
        ],
        "purpose": "Set 1"
      },
      {
        "name": "Ice-Tipped Arrows",
        "gems": [
          "Magnified Area II",
          "Elemental Armament II",
          "Short Fuse I",
          "Longshot II"
        ],
        "purpose": "Set 1"
      },
      {
        "name": "Freezing Mark",
        "gems": [
          "Mark of Siphoning II",
          "Charged Mark",
          "Eternal Mark",
          "Prolonged Duration II"
        ],
        "purpose": "Set 2"
      },
      {
        "name": "Barrage",
        "gems": [
          "Cooldown Recovery II",
          "Perpetual Charge",
          "Rapid Casting II"
        ],
        "purpose": "Set 1"
      },
      {
        "name": "Herald of Ice",
        "gems": [
          "Magnified Area II",
          "Elemental Armament II",
          "Longshot II",
          "Cold Attunement"
        ],
        "purpose": "30 Spirit"
      },
      {
        "name": "Combat Frenzy",
        "gems": [
          "Charge Profusion II",
          "Lunar Bombardment"
        ],
        "purpose": "30 Spirit"
      },
      {
        "name": "Projected Mirage",
        "gems": [
          "Ice Shot",
          "Elemental Armament II",
          "Deliberation",
          "Rapid Attacks II"
        ],
        "purpose": "60 Spirit"
      },
      {
        "name": "Mirage Deadeye",
        "gems": [
          "Ice Shot",
          "Elemental Armament II",
          "Deliberation",
          "Rapid Attacks II"
        ],
        "purpose": "Ascendência"
      }
    ],
    "plannerExportUrl": "https://mobalytics.gg/poe-2/builds/ice-shot-deadeye-leveling-guide",
    "plannerEndgameExportUrl": "https://mobalytics.gg/poe-2/builds/ice-shot-deadeye",
    "endgameGuide": {
      "intro": "Depois de liberar o Atlas, comece com Early. Migre para Midgame conforme evoluir o equipamento e complete a versão Hybrid quando puder sustentar Energy Shield e Ghost Dance.",
      "transition": [
        "Busque 75% de resistência a fogo, frio e raio. O guia trabalha com cerca de 30–50% de resistência a caos durante a progressão.",
        "Monte um arco de bom DPS e separe os encaixes na ordem Snipe → Ice Shot → Herald of Ice. Complete Freezing Mark conforme conseguir.",
        "Use Set 2 para Freezing Mark e Set 1 para as habilidades de dano. Confira seu total de Spirit antes de habilitar todas as reservas."
      ],
      "rotations": [
        {
          "title": "Mapas",
          "steps": [
            "Ice Shot",
            "Ice-Tipped Arrows para grupos resistentes",
            "Freezing Mark em raros"
          ],
          "detail": "Ice Shot é a habilidade de limpeza. Em grupos congelados, Herald of Ice espalha as explosões."
        },
        {
          "title": "Chefes",
          "steps": [
            "Tornado Shot",
            "Ice-Tipped Arrows",
            "Freezing Mark",
            "Ice Shot até congelar",
            "Barrage",
            "Snipe perfeito"
          ],
          "detail": "Use Barrage depois de congelar. Solte Snipe quando a personagem brilhar e confirme que o tornado ainda está ativo."
        }
      ],
      "alert": {
        "title": "Mana e Spirit",
        "text": "Uma joia com 2% de mana ao matar ajuda na limpeza. Se faltar Spirit no Early, use Wind Dancer com Knockback no lugar de Mirage Archer enquanto melhora o equipamento."
      },
      "gear": [
        {
          "slot": "Resistências",
          "item": "Prioridade por espaço",
          "notes": "75% fogo, frio e raio. O autor mira 30–50% caos na progressão."
        },
        {
          "slot": "Arco",
          "item": "Obliterator Bow ou Warmonger Bow",
          "notes": "Melhor DPS físico/elemental no orçamento. Greater Iron Rune é a indicação do guia."
        },
        {
          "slot": "Aljava",
          "item": "Aljava rara",
          "notes": "Busque 3–4 afixos bons entre dano adicionado, dano com arco, velocidade de ataque, nível de projéteis e velocidade de projétil. Com velocidade de projétil, considere Feathered Fletching."
        },
        {
          "slot": "Luvas e anéis",
          "item": "Prioridade por espaço",
          "notes": "Dano adicionado aos ataques, preferencialmente frio ou físico. Use anéis para Inteligência e resistências quando precisar."
        },
        {
          "slot": "Amuleto",
          "item": "Prioridade por espaço",
          "notes": "Níveis de habilidades de projéteis, Spirit, atributos e resistências. Honed Blade para unção de dano. O autor mira 30+ Spirit no amuleto para o setup completo. Some a reserva real do personagem ao testar as gemas."
        },
        {
          "slot": "Elmo",
          "item": "Vida/Evasão → Energy Shield",
          "notes": "Vida/Evasão/resistências no Early. No híbrido, elmo de ES alto para Subterfuge Mask."
        },
        {
          "slot": "Peitoral",
          "item": "Prioridade por espaço",
          "notes": "Evasão alta para aproveitar Beastial Skin e, na variante híbrida, Ghost Dance."
        },
        {
          "slot": "Botas",
          "item": "Prioridade por espaço",
          "notes": "Velocidade de movimento, Vida e resistências. No híbrido, procure Evasão/ES."
        },
        {
          "slot": "Cinto",
          "item": "Prioridade por espaço",
          "notes": "Vida, Força e resistências. Headhunter é upgrade posterior."
        },
        {
          "slot": "Joias",
          "item": "Prioridade por espaço",
          "notes": "Uma com 2% de mana ao matar. Nas demais, dano elemental/ataque/projéteis, velocidade e bônus da aljava. Heart of the Well e Against the Darkness com dois mods de *gain as extra* são alvos avançados."
        }
      ],
      "gearIntro": "Priorize resistências, DPS do arco e Spirit no amuleto. Greater Iron Rune é a indicação para o arco.",
      "treeNotes": "A árvore interativa tem três referências de mapas. Escolha a variante na aba de gemas ou no seletor da árvore. Use o orçamento real do personagem antes de preencher os pontos restantes.",
      "variants": [
        {
          "label": "Early",
          "description": "Primeiros mapas · referência de nível 75. Vida e Evasão. Herald of Ice + Combat Frenzy + Mirage Archer somam 120 Spirit.",
          "treeIndex": 6,
          "skills": [
            {
              "name": "Ice Shot",
              "gems": [
                "Elemental Armament II",
                "Ice Bite II",
                "Rapid Attacks II",
                "Fork"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Snipe",
              "gems": [
                "Elemental Armament II",
                "Concentrated Area",
                "Elemental Focus",
                "Window of Opportunity II",
                "Close Combat II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Tornado Shot",
              "gems": [
                "Prolonged Duration II",
                "Overabundance II",
                "Durability"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Ice-Tipped Arrows",
              "gems": [
                "Magnified Area II",
                "Elemental Armament II",
                "Short Fuse I",
                "Longshot II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Freezing Mark",
              "gems": [
                "Mark of Siphoning II",
                "Charged Mark",
                "Eternal Mark",
                "Prolonged Duration II"
              ],
              "purpose": "Set 2"
            },
            {
              "name": "Barrage",
              "gems": [
                "Cooldown Recovery II",
                "Perpetual Charge",
                "Rapid Casting II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Herald of Ice",
              "gems": [
                "Magnified Area II",
                "Elemental Armament II",
                "Longshot II",
                "Cold Attunement"
              ],
              "purpose": "30 Spirit"
            },
            {
              "name": "Combat Frenzy",
              "gems": [
                "Charge Profusion II",
                "Lunar Bombardment"
              ],
              "purpose": "30 Spirit"
            },
            {
              "name": "Projected Mirage",
              "gems": [
                "Ice Shot",
                "Elemental Armament II",
                "Deliberation",
                "Rapid Attacks II"
              ],
              "purpose": "60 Spirit"
            },
            {
              "name": "Mirage Deadeye",
              "gems": [
                "Ice Shot",
                "Elemental Armament II",
                "Deliberation",
                "Rapid Attacks II"
              ],
              "purpose": "Ascendência"
            }
          ]
        },
        {
          "label": "Non-crit Midgame",
          "description": "Referência de nível 90. Complete Cold Attunement em Ice Shot e Elemental Focus em Herald of Ice. Contra chefes pinnacle, pode trocar Fork por Freeze.",
          "treeIndex": 7,
          "skills": [
            {
              "name": "Ice Shot",
              "gems": [
                "Elemental Armament II",
                "Ice Bite II",
                "Rapid Attacks II",
                "Fork",
                "Cold Attunement"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Snipe",
              "gems": [
                "Elemental Armament II",
                "Concentrated Area",
                "Elemental Focus",
                "Window of Opportunity II",
                "Close Combat II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Tornado Shot",
              "gems": [
                "Prolonged Duration II",
                "Overabundance II",
                "Durability"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Ice-Tipped Arrows",
              "gems": [
                "Magnified Area II",
                "Elemental Armament II",
                "Short Fuse I",
                "Longshot II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Freezing Mark",
              "gems": [
                "Mark of Siphoning II",
                "Charged Mark",
                "Eternal Mark",
                "Prolonged Duration II"
              ],
              "purpose": "Set 2"
            },
            {
              "name": "Barrage",
              "gems": [
                "Cooldown Recovery II",
                "Perpetual Charge",
                "Rapid Casting II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Herald of Ice",
              "gems": [
                "Magnified Area II",
                "Elemental Armament II",
                "Longshot II",
                "Cold Attunement",
                "Elemental Focus"
              ],
              "purpose": "30 Spirit"
            },
            {
              "name": "Combat Frenzy",
              "gems": [
                "Charge Profusion II",
                "Lunar Bombardment"
              ],
              "purpose": "30 Spirit"
            },
            {
              "name": "Projected Mirage",
              "gems": [
                "Ice Shot",
                "Elemental Armament II",
                "Deliberation",
                "Rapid Attacks II"
              ],
              "purpose": "60 Spirit"
            },
            {
              "name": "Mirage Deadeye",
              "gems": [
                "Ice Shot",
                "Elemental Armament II",
                "Rapid Attacks II",
                "Deliberation",
                "Cooldown Recovery II"
              ],
              "purpose": "Ascendência"
            }
          ]
        },
        {
          "label": "Non-crit Hybrid Swap",
          "description": "Referência de nível 95. Use Ghost Dance com 20% de qualidade no lugar de Combat Frenzy. Reserve 120 Spirit para Herald of Ice, Ghost Dance e Mirage Archer.",
          "treeIndex": 8,
          "skills": [
            {
              "name": "Ice Shot",
              "gems": [
                "Elemental Armament II",
                "Ice Bite II",
                "Rapid Attacks II",
                "Fork",
                "Cold Attunement"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Snipe",
              "gems": [
                "Elemental Armament II",
                "Concentrated Area",
                "Elemental Focus",
                "Window of Opportunity II",
                "Close Combat II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Tornado Shot",
              "gems": [
                "Prolonged Duration II",
                "Overabundance II",
                "Durability"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Ice-Tipped Arrows",
              "gems": [
                "Magnified Area II",
                "Elemental Armament II",
                "Short Fuse I",
                "Longshot II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Freezing Mark",
              "gems": [
                "Mark of Siphoning II",
                "Charged Mark",
                "Eternal Mark",
                "Prolonged Duration II"
              ],
              "purpose": "Set 2"
            },
            {
              "name": "Barrage",
              "gems": [
                "Cooldown Recovery II",
                "Perpetual Charge",
                "Rapid Casting II"
              ],
              "purpose": "Set 1"
            },
            {
              "name": "Herald of Ice",
              "gems": [
                "Magnified Area II",
                "Elemental Armament II",
                "Longshot II",
                "Cold Attunement",
                "Elemental Focus"
              ],
              "purpose": "30 Spirit"
            },
            {
              "name": "Ghost Dance",
              "gems": [
                "Cooldown Recovery II"
              ],
              "purpose": "30 Spirit · qualidade 20%"
            },
            {
              "name": "Projected Mirage",
              "gems": [
                "Ice Shot",
                "Elemental Armament II",
                "Deliberation",
                "Rapid Attacks II",
                "Cooldown Recovery II"
              ],
              "purpose": "60 Spirit"
            },
            {
              "name": "Mirage Deadeye",
              "gems": [
                "Ice Shot",
                "Elemental Armament II",
                "Rapid Attacks II",
                "Deliberation",
                "Cooldown Recovery II"
              ],
              "purpose": "Ascendência"
            }
          ],
          "equipment": {
            "shared": {
              "thawing": "nascent",
              "axe": "fall",
              "mana": "lavianga"
            },
            "sets": [
              {
                "label": "Set 1",
                "role": "Limpeza de mapas",
                "weapons": {
                  "main": "bow",
                  "off": "quiver"
                }
              },
              {
                "label": "Set 2",
                "role": "Configuração para alvo único",
                "weapons": {
                  "main": "bowBoss",
                  "off": "quiver"
                }
              }
            ],
            "items": {
              "bow": {
                "name": "Arco raro",
                "kind": "Obliterator Bow ou Warmonger Bow",
                "art": "Weapons/TwoHandWeapons/Bows/Basetypes/Bow12.webp",
                "gearSlot": "Arco",
                "sockets": [
                  "seske",
                  "iron"
                ]
              },
              "bowBoss": {
                "name": "Arco raro",
                "kind": "Obliterator Bow ou Warmonger Bow",
                "art": "Weapons/TwoHandWeapons/Bows/Basetypes/Bow12.webp",
                "gearSlot": "Arco",
                "sockets": []
              },
              "helmet": {
                "name": "Elmo de Energy Shield",
                "kind": "Elmo raro",
                "art": "Armours/Helmets/Basetypes/HelmetInt08.webp",
                "gearSlot": "Elmo",
                "sockets": [
                  "iron"
                ]
              },
              "boots": {
                "name": "Botas de Evasão e Energy Shield",
                "kind": "Botas raras",
                "art": "Armours/Boots/Basetypes/BootsDexInt01.webp",
                "gearSlot": "Botas"
              },
              "nascent": {
                "name": "Nascent Hope",
                "kind": "Charm único",
                "art": "Charms/Uniques/ThawingUniqueCharm.webp",
                "notes": "Pode iniciar a recarga de Energy Shield ao matar."
              },
              "fall": {
                "name": "The Fall of the Axe",
                "kind": "Charm único",
                "art": "Charms/Uniques/SilverUniqueCharm.webp",
                "notes": "Pode conceder Onslaught ao matar."
              },
              "lavianga": {
                "name": "Lavianga’s Spirits",
                "kind": "Frasco de mana único",
                "art": "Flasks/Uniques/LaviangasSpirit.webp"
              }
            },
            "sourceSection": "828234c8-0a6e-4b9f-95d5-eb734590a8ce"
          }
        }
      ],
      "crafting": [
        [
          "Arco físico sem crítico · ilvl 75",
          "Comece com Obliterator Bow ou Warmonger Bow com % físico alto. Greater Essence of Abrasion para físico adicionado. Revele prefixo com Sinistral Necromancy e Jawbone procurando elemental adicionado, de preferência frio. Complete só se os prefixos justificarem."
        ],
        [
          "Aljava · ilvl 75",
          "Busque um prefixo de dano e um sufixo de nível, velocidade ou crítico. Perfect Regal pode encontrar o terceiro bom mod. Revele sufixo com Dextral Necromancy e Jawbone e termine com Exalted conforme o orçamento."
        ],
        [
          "Amuleto · ilvl 80–82",
          "Comece com +3 níveis de projéteis fraturado e procure Spirit T1/T2 com Chaos. Trabalhe sufixos com omens e essências. Use ilvl 82 se quiser acesso às resistências T1 citadas pelo guia."
        ],
        [
          "Elmo híbrido · ilvl 78",
          "Procure uma base de ES com escudo adicionado T1. Greater Essence of Enhancement e Sinistral Necromancy com Preserved Rib ajudam a completar os prefixos. Feche resistências ou atributos nos sufixos."
        ]
      ],
      "equipment": {
        "sets": [
          {
            "label": "Set 1",
            "role": "Limpeza de mapas",
            "weapons": {
              "main": "bow",
              "off": "quiver"
            }
          },
          {
            "label": "Set 2",
            "role": "Configuração para alvo único",
            "weapons": {
              "main": "bow",
              "off": "quiver"
            }
          }
        ],
        "shared": {
          "helmet": "helmet",
          "body": "body",
          "gloves": "gloves",
          "belt": "belt",
          "boots": "boots",
          "ring1": "ring",
          "ring2": "ring",
          "amulet": "amulet",
          "life": "life",
          "thawing": "thawing",
          "axe": "silver",
          "dousing": "dousing",
          "mana": "mana"
        },
        "items": {
          "bow": {
            "name": "Arco raro",
            "kind": "Obliterator Bow ou Warmonger Bow",
            "art": "Weapons/TwoHandWeapons/Bows/Basetypes/Bow12.webp",
            "gearSlot": "Arco",
            "sockets": [
              "iron",
              "iron"
            ]
          },
          "quiver": {
            "name": "Aljava rara",
            "kind": "Aljava",
            "art": "Quivers/Basetypes/QuiverVolant.webp",
            "gearSlot": "Aljava"
          },
          "helmet": {
            "name": "Elmo de Evasão",
            "kind": "Elmo raro",
            "art": "Armours/Helmets/Basetypes/HelmetDex04.webp",
            "gearSlot": "Elmo"
          },
          "body": {
            "name": "Peitoral de Evasão",
            "kind": "Peitoral raro",
            "art": "Armours/BodyArmours/Basetypes/BodyDex10.webp",
            "gearSlot": "Peitoral",
            "sockets": [
              "iron",
              "iron"
            ]
          },
          "gloves": {
            "name": "Luvas de Evasão",
            "kind": "Luvas raras",
            "art": "Armours/Gloves/Basetypes/GlovesDex04.webp",
            "gearSlot": "Luvas e anéis"
          },
          "belt": {
            "name": "Cinto raro",
            "kind": "Cinto",
            "art": "Belts/Basetypes/Belt01.webp",
            "gearSlot": "Cinto"
          },
          "boots": {
            "name": "Botas de Evasão",
            "kind": "Botas raras",
            "art": "Armours/Boots/Basetypes/BootsDex04.webp",
            "gearSlot": "Botas"
          },
          "ring": {
            "name": "Prismatic Ring",
            "kind": "Anel raro",
            "art": "Rings/Basetypes/PrismaticRing.webp",
            "gearSlot": "Luvas e anéis",
            "notes": "Use o implícito de resistências elementais para fechar o limite. Busque dano adicionado aos ataques, atributos e resistências faltantes."
          },
          "amulet": {
            "name": "Stellar Amulet",
            "kind": "Amuleto raro",
            "art": "Amulets/Basetypes/StellarAmulet.webp",
            "gearSlot": "Amuleto"
          },
          "life": {
            "name": "Frasco de vida",
            "kind": "Frasco",
            "art": "Flasks/Basetypes/FlaskLife09.webp",
            "notes": "Tenha uma fonte de recuperação de vida confiável para mapas e chefes."
          },
          "thawing": {
            "name": "Thawing Charm",
            "kind": "Charm",
            "art": "Charms/Basetypes/ThawingCharm.webp",
            "notes": "Protege de Freeze quando ativado."
          },
          "silver": {
            "name": "Silver Charm",
            "kind": "Charm",
            "art": "Charms/Basetypes/SilverCharm.webp",
            "notes": "Protege contra Slow quando ativado."
          },
          "dousing": {
            "name": "Dousing Charm",
            "kind": "Charm",
            "art": "Charms/Basetypes/DousingCharm.webp",
            "notes": "Protege de Ignite quando ativado."
          },
          "mana": {
            "name": "Frasco de mana",
            "kind": "Frasco",
            "art": "Flasks/Basetypes/FlaskMana09.webp",
            "notes": "Ajuda a sustentar Ice Shot enquanto você completa a recuperação de mana no equipamento."
          }
        },
        "runes": {
          "iron": {
            "name": "Greater Iron Rune",
            "kind": "Runa",
            "requires": "Nível 30",
            "stats": [],
            "mods": [
              "Armas marciais: 18% de aumento de dano físico.",
              "Armadura: 18% de aumento de Armadura, Evasão e Energy Shield."
            ]
          },
          "seske": {
            "name": "Countess Seske’s Rune of Archery",
            "kind": "Runa de arco",
            "notes": "Ataques com arco disparam uma flecha adicional. Efeito Bonded no arco: 20% de aumento de velocidade de projétil."
          }
        },
        "sourceSection": "4b46748c-2c9b-4cb5-b49e-7d4dddb609b6-equipment-0"
      }
    },
    "sources": [
      {
        "label": "Fubgun · planner de leveling 1.0",
        "url": "https://mobalytics.gg/poe-2/builds/ice-shot-deadeye-leveling-guide"
      },
      {
        "label": "Fubgun · planner de endgame 1.0",
        "url": "https://mobalytics.gg/poe-2/builds/ice-shot-deadeye"
      },
      {
        "label": "Filtro de itens de campanha",
        "url": "https://www.pathofexile.com/item-filter/orPBmkto"
      },
      {
        "label": "Fubgun · guia em vídeo",
        "url": "https://www.youtube.com/watch?v=OBQQ1RGUwNs"
      }
    ],
    "changelog": [
      {
        "date": "2026-12-16",
        "text": "Publicação do leveling e das três configurações non-crit de endgame."
      }
    ]
  }
];
