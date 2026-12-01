// Банк игры «Слепой синтез»: схемы с неизвестными X/Y.
window.CHEM_SYNTHESIS_DATA = [
  {
    "id": "s_oge_01",
    "level": "oge",
    "title": "Медь и концентрированная кислота",
    "equation": "Cu + X(конц.) → CuSO₄ + Y↑ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X нужно взять?",
        "answer": "h2so4_conc",
        "choices": [
          {
            "id": "h2so4_conc",
            "label": "H₂SO₄ (конц.)"
          },
          {
            "id": "h2so4_dil",
            "label": "H₂SO₄ (разб.)"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "hno3",
            "label": "HNO₃ (разб.)"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Какой газ Y выделяется?",
        "answer": "so2",
        "choices": [
          {
            "id": "so2",
            "label": "SO₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          },
          {
            "id": "no2",
            "label": "NO₂"
          }
        ]
      }
    ],
    "explanation": "Медь не вытесняет водород из разбавленной кислоты. Концентрированная H₂SO₄ выступает окислителем: Cu⁰ → Cu²⁺, а S(+6) восстанавливается до SO₂.",
    "topic": "ОВР · кислоты"
  },
  {
    "id": "s_oge_02",
    "level": "oge",
    "title": "Цинк и соляная кислота",
    "equation": "Zn + X → ZnCl₂ + Y↑",
    "slots": [
      {
        "key": "X",
        "prompt": "Какую кислоту обозначает X?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄ (разб.)"
          },
          {
            "id": "hno3",
            "label": "HNO₃"
          },
          {
            "id": "h2co3",
            "label": "H₂CO₃"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Какой газ Y выделяется?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "Цинк стоит левее водорода в ряду активности и вытесняет его из неокисляющей соляной кислоты: Zn + 2HCl → ZnCl₂ + H₂.",
    "topic": "Металлы · кислоты"
  },
  {
    "id": "s_oge_03",
    "level": "oge",
    "title": "Мрамор и кислота",
    "equation": "CaCO₃ + X → CaCl₂ + Y↑ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X подходит?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "hno3",
            "label": "HNO₃"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Что обозначает газ Y?",
        "answer": "co2",
        "choices": [
          {
            "id": "co2",
            "label": "CO₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "so2",
            "label": "SO₂"
          },
          {
            "id": "nh3",
            "label": "NH₃"
          }
        ]
      }
    ],
    "explanation": "Карбонаты реагируют с кислотами с выделением CO₂. Для получения растворимого CaCl₂ нужна соляная кислота: CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.",
    "topic": "Карбонаты"
  },
  {
    "id": "s_oge_04",
    "level": "oge",
    "title": "Карбонат натрия и кислота",
    "equation": "Na₂CO₃ + X → 2NaCl + Y↑ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какую кислоту обозначает X?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "hno3",
            "label": "HNO₃"
          },
          {
            "id": "h3po4",
            "label": "H₃PO₄"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Какой газ выделяется?",
        "answer": "co2",
        "choices": [
          {
            "id": "co2",
            "label": "CO₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "so2",
            "label": "SO₂"
          }
        ]
      }
    ],
    "explanation": "Карбонат натрия с соляной кислотой даёт хлорид натрия, воду и углекислый газ. Это качественная реакция на карбонат-ион.",
    "topic": "Карбонаты"
  },
  {
    "id": "s_oge_05",
    "level": "oge",
    "title": "Железо и кислота",
    "equation": "Fe + X → FeCl₂ + Y↑",
    "slots": [
      {
        "key": "X",
        "prompt": "Выберите кислоту X.",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "hno3",
            "label": "HNO₃ (конц.)"
          },
          {
            "id": "h2so4c",
            "label": "H₂SO₄ (конц.)"
          },
          {
            "id": "h2co3",
            "label": "H₂CO₃"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Определите газ Y.",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "so2",
            "label": "SO₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "Железо с разбавленной HCl образует соль Fe(II) и водород: Fe + 2HCl → FeCl₂ + H₂.",
    "topic": "Металлы · ряд активности"
  },
  {
    "id": "s_oge_06",
    "level": "oge",
    "title": "Разложение известняка",
    "equation": "CaCO₃ —t→ X + Y↑",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое твёрдое вещество X образуется?",
        "answer": "cao",
        "choices": [
          {
            "id": "cao",
            "label": "CaO"
          },
          {
            "id": "caoh2",
            "label": "Ca(OH)₂"
          },
          {
            "id": "cacl2",
            "label": "CaCl₂"
          },
          {
            "id": "cao2",
            "label": "CaO₂"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Какой газ Y выделяется?",
        "answer": "co2",
        "choices": [
          {
            "id": "co2",
            "label": "CO₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "co",
            "label": "CO"
          },
          {
            "id": "so2",
            "label": "SO₂"
          }
        ]
      }
    ],
    "explanation": "При прокаливании карбонат кальция разлагается: CaCO₃ → CaO + CO₂. CaO называют негашёной известью.",
    "topic": "Термическое разложение"
  },
  {
    "id": "s_oge_07",
    "level": "oge",
    "title": "Получение гашёной извести",
    "equation": "CaO + X → Ca(OH)₂",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X нужно добавить?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "Оксид кальция реагирует с водой с большим выделением теплоты: CaO + H₂O → Ca(OH)₂.",
    "topic": "Оксиды · основания"
  },
  {
    "id": "s_oge_08",
    "level": "oge",
    "title": "Аммиак и кислота",
    "equation": "NH₃ + X → NH₄Cl",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X реагирует с аммиаком?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          }
        ]
      }
    ],
    "explanation": "Аммиак как основание соединяется с хлороводородом: NH₃ + HCl → NH₄Cl. В опыте наблюдают белый дым хлорида аммония.",
    "topic": "Аммиак · соли аммония"
  },
  {
    "id": "s_oge_09",
    "level": "oge",
    "title": "Хлор вытесняет бром",
    "equation": "Cl₂ + X → 2KCl + Y",
    "slots": [
      {
        "key": "X",
        "prompt": "Какую соль обозначает X?",
        "answer": "kbr",
        "choices": [
          {
            "id": "kbr",
            "label": "KBr"
          },
          {
            "id": "kcl",
            "label": "KCl"
          },
          {
            "id": "ki",
            "label": "KI"
          },
          {
            "id": "kno3",
            "label": "KNO₃"
          }
        ]
      },
      {
        "key": "Y",
        "prompt": "Какое простое вещество Y образуется?",
        "answer": "br2",
        "choices": [
          {
            "id": "br2",
            "label": "Br₂"
          },
          {
            "id": "i2",
            "label": "I₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          }
        ]
      }
    ],
    "explanation": "Хлор активнее брома и вытесняет его из бромида калия: Cl₂ + 2KBr → 2KCl + Br₂.",
    "topic": "Галогены"
  },
  {
    "id": "s_oge_10",
    "level": "oge",
    "title": "Осадок гидроксида меди",
    "equation": "CuSO₄ + X → Cu(OH)₂↓ + Na₂SO₄",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой раствор X добавляют?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "nacl",
            "label": "NaCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          }
        ]
      }
    ],
    "explanation": "Ионы Cu²⁺ с гидроксид-ионами образуют голубой осадок Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.",
    "topic": "Качественные реакции"
  },
  {
    "id": "s_oge_11",
    "level": "oge",
    "title": "Качественная реакция на сульфат",
    "equation": "BaCl₂ + X → BaSO₄↓ + 2HCl",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой раствор содержит сульфат-ион?",
        "answer": "h2so4",
        "choices": [
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "hno3",
            "label": "HNO₃"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          }
        ]
      }
    ],
    "explanation": "Ионы Ba²⁺ и SO₄²⁻ образуют белый нерастворимый BaSO₄. Это качественная реакция на сульфат-ион.",
    "topic": "Качественные реакции"
  },
  {
    "id": "s_oge_12",
    "level": "oge",
    "title": "Оксид меди и кислота",
    "equation": "CuO + X → CuSO₄ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X нужен?",
        "answer": "h2so4",
        "choices": [
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "h2o",
            "label": "H₂O"
          }
        ]
      }
    ],
    "explanation": "Основный оксид реагирует с кислотой. CuO + H₂SO₄ → CuSO₄ + H₂O — реакция нейтрализации.",
    "topic": "Оксиды · нейтрализация"
  },
  {
    "id": "s_oge_13",
    "level": "oge",
    "title": "Получение кислорода",
    "equation": "2KClO₃ —MnO₂,t→ 2X + 3O₂↑",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X остаётся в твёрдом остатке?",
        "answer": "kcl",
        "choices": [
          {
            "id": "kcl",
            "label": "KCl"
          },
          {
            "id": "kno3",
            "label": "KNO₃"
          },
          {
            "id": "kclo4",
            "label": "KClO₄"
          },
          {
            "id": "kmno4",
            "label": "KMnO₄"
          }
        ]
      }
    ],
    "explanation": "При нагревании хлорат калия в присутствии MnO₂ разлагается на хлорид калия и кислород.",
    "topic": "Кислород · разложение"
  },
  {
    "id": "s_oge_14",
    "level": "oge",
    "title": "Углекислый газ и щёлочь",
    "equation": "CO₂ + X → Na₂CO₃ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой раствор поглощает CO₂?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "nacl",
            "label": "NaCl"
          },
          {
            "id": "cacl2",
            "label": "CaCl₂"
          }
        ]
      }
    ],
    "explanation": "Кислотный оксид CO₂ реагирует со щёлочью: CO₂ + 2NaOH → Na₂CO₃ + H₂O.",
    "topic": "Кислотные оксиды"
  },
  {
    "id": "s_oge_15",
    "level": "oge",
    "title": "Серная кислота и щёлочь",
    "equation": "H₂SO₄ + 2X → Na₂SO₄ + 2H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Выберите щёлочь X.",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "koh",
            "label": "KOH"
          },
          {
            "id": "nh3",
            "label": "NH₃"
          },
          {
            "id": "cao",
            "label": "CaO"
          }
        ]
      }
    ],
    "explanation": "Двухосновная серная кислота нейтрализуется двумя молями NaOH: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.",
    "topic": "Нейтрализация"
  },
  {
    "id": "s_oge_16",
    "level": "oge",
    "title": "Сернистый газ и вода",
    "equation": "SO₂ + X → H₂SO₃",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X образует кислоту?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          }
        ]
      }
    ],
    "explanation": "Кислотный оксид SO₂ при растворении в воде образует сернистую кислоту: SO₂ + H₂O ⇄ H₂SO₃.",
    "topic": "Кислотные оксиды"
  },
  {
    "id": "s_oge_17",
    "level": "oge",
    "title": "Алюминий и щёлочь",
    "equation": "2Al + 2NaOH + 6X → 2Na[Al(OH)₄] + 3H₂↑",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X необходимо?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "Алюминий амфотерен и растворяется в щёлочи в присутствии воды с выделением водорода.",
    "topic": "Амфотерность"
  },
  {
    "id": "s_oge_18",
    "level": "oge",
    "title": "Получение хлора",
    "equation": "MnO₂ + 4HCl → MnCl₂ + X + 2H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой газ X выделяется?",
        "answer": "cl2",
        "choices": [
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "so2",
            "label": "SO₂"
          }
        ]
      }
    ],
    "explanation": "Диоксид марганца окисляет хлорид-ионы концентрированной HCl до хлора: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O.",
    "topic": "Галогены · ОВР"
  },
  {
    "id": "s_oge_19",
    "level": "oge",
    "title": "Взаимодействие фосфора с кислородом",
    "equation": "4P + 5X → 2P₂O₅",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой газ X поддерживает горение фосфора?",
        "answer": "o2",
        "choices": [
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "n2",
            "label": "N₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "Фосфор горит в кислороде с образованием оксида фосфора(V): 4P + 5O₂ → 2P₂O₅.",
    "topic": "Простые вещества"
  },
  {
    "id": "s_oge_20",
    "level": "oge",
    "title": "Получение аммиака",
    "equation": "N₂ + 3X ⇄ 2NH₃",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой газ X участвует в синтезе?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "co",
            "label": "CO"
          }
        ]
      }
    ],
    "explanation": "В промышленном синтезе аммиака азот реагирует с водородом при повышенных температуре и давлении в присутствии катализатора.",
    "topic": "Азот · равновесие"
  },
  {
    "id": "s_oge_21",
    "level": "oge",
    "title": "Вытеснение меди цинком",
    "equation": "Zn + X → ZnSO₄ + Cu",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой раствор X содержит ионы меди?",
        "answer": "cuso4",
        "choices": [
          {
            "id": "cuso4",
            "label": "CuSO₄"
          },
          {
            "id": "znso4",
            "label": "ZnSO₄"
          },
          {
            "id": "fecl3",
            "label": "FeCl₃"
          },
          {
            "id": "nacl",
            "label": "NaCl"
          }
        ]
      }
    ],
    "explanation": "Цинк активнее меди и вытесняет её из раствора соли: Zn + CuSO₄ → ZnSO₄ + Cu.",
    "topic": "Ряд активности"
  },
  {
    "id": "s_oge_22",
    "level": "oge",
    "title": "Сода и кислота",
    "equation": "NaHCO₃ + X → CH₃COONa + CO₂ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какая кислота X используется в реакции с содой?",
        "answer": "ch3cooh",
        "choices": [
          {
            "id": "ch3cooh",
            "label": "CH₃COOH"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "hno3",
            "label": "HNO₃"
          }
        ]
      }
    ],
    "explanation": "Гидрокарбонат реагирует с уксусной кислотой с выделением CO₂. Реакция лежит в основе «шипучего» опыта с содой и уксусом.",
    "topic": "Карбонаты · органика"
  },
  {
    "id": "s_oge_23",
    "level": "oge",
    "title": "Взаимодействие железа с серой",
    "equation": "Fe + X → FeS",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое простое вещество X соединяется с железом?",
        "answer": "s",
        "choices": [
          {
            "id": "s",
            "label": "S"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "c",
            "label": "C"
          }
        ]
      }
    ],
    "explanation": "При нагревании железо непосредственно соединяется с серой с образованием сульфида железа(II).",
    "topic": "Простые вещества"
  },
  {
    "id": "s_oge_24",
    "level": "oge",
    "title": "Получение меди из оксида",
    "equation": "CuO + X → Cu + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X восстанавливает CuO?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          }
        ]
      }
    ],
    "explanation": "Водород восстанавливает чёрный CuO до красной меди: CuO + H₂ → Cu + H₂O.",
    "topic": "ОВР · восстановление"
  },
  {
    "id": "s_ege_01",
    "level": "ege",
    "title": "Этанол: мягкое окисление",
    "equation": "C₂H₅OH —[O]→ X —[O]→ CH₃COOH",
    "slots": [
      {
        "key": "X",
        "prompt": "Промежуточный продукт X?",
        "answer": "ch3cho",
        "choices": [
          {
            "id": "ch3cho",
            "label": "CH₃CHO (этаналь)"
          },
          {
            "id": "ch3coch3",
            "label": "CH₃COCH₃ (ацетон)"
          },
          {
            "id": "hcho",
            "label": "HCHO"
          },
          {
            "id": "ch3cooh",
            "label": "CH₃COOH"
          }
        ]
      }
    ],
    "explanation": "Первичный спирт сначала окисляется до альдегида, а затем до карбоновой кислоты: этанол → этаналь → уксусная кислота.",
    "topic": "Органика · окисление"
  },
  {
    "id": "s_ege_02",
    "level": "ege",
    "title": "Дегидратация этанола",
    "equation": "C₂H₅OH —H₂SO₄,170°C→ X + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой алкен X образуется?",
        "answer": "c2h4",
        "choices": [
          {
            "id": "c2h4",
            "label": "C₂H₄"
          },
          {
            "id": "c2h6",
            "label": "C₂H₆"
          },
          {
            "id": "c2h2",
            "label": "C₂H₂"
          },
          {
            "id": "ch3cho",
            "label": "CH₃CHO"
          }
        ]
      }
    ],
    "explanation": "Внутримолекулярная дегидратация этанола при 170 °C даёт этилен: C₂H₅OH → C₂H₄ + H₂O.",
    "topic": "Органика · спирты"
  },
  {
    "id": "s_ege_03",
    "level": "ege",
    "title": "Синтез сложного эфира",
    "equation": "CH₃COOH + X ⇄ CH₃COOC₂H₅ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой спирт X нужен?",
        "answer": "c2h5oh",
        "choices": [
          {
            "id": "c2h5oh",
            "label": "C₂H₅OH"
          },
          {
            "id": "ch3oh",
            "label": "CH₃OH"
          },
          {
            "id": "c3h7oh",
            "label": "C₃H₇OH"
          },
          {
            "id": "c6h5oh",
            "label": "C₆H₅OH"
          }
        ]
      }
    ],
    "explanation": "Уксусная кислота этерифицируется этанолом с образованием этилацетата и воды.",
    "topic": "Органика · этерификация"
  },
  {
    "id": "s_ege_04",
    "level": "ege",
    "title": "Гидратация этилена",
    "equation": "C₂H₄ + X → C₂H₅OH",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество присоединяется к этилену?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "br2",
            "label": "Br₂"
          }
        ]
      }
    ],
    "explanation": "Гидратация этилена — присоединение воды по двойной связи в присутствии кислоты — приводит к этанолу.",
    "topic": "Органика · алкены"
  },
  {
    "id": "s_ege_05",
    "level": "ege",
    "title": "Гидрирование ацетилена",
    "equation": "C₂H₂ + X —Ni→ C₂H₆",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X нужен для полного гидрирования?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          }
        ]
      }
    ],
    "explanation": "Тройная связь присоединяет две молекулы водорода: C₂H₂ + 2H₂ → C₂H₆.",
    "topic": "Органика · алкины"
  },
  {
    "id": "s_ege_06",
    "level": "ege",
    "title": "Бромирование бензола",
    "equation": "C₆H₆ + X —FeBr₃→ C₆H₅Br + HBr",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X вступает в замещение?",
        "answer": "br2",
        "choices": [
          {
            "id": "br2",
            "label": "Br₂"
          },
          {
            "id": "hbr",
            "label": "HBr"
          },
          {
            "id": "brcl",
            "label": "BrCl"
          },
          {
            "id": "h2",
            "label": "H₂"
          }
        ]
      }
    ],
    "explanation": "Бензол с бромом в присутствии FeBr₃ вступает в реакцию электрофильного замещения с образованием бромбензола.",
    "topic": "Органика · арены"
  },
  {
    "id": "s_ege_07",
    "level": "ege",
    "title": "Нитрование бензола",
    "equation": "C₆H₆ + X → C₆H₅NO₂ + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какую смесь кислот обозначает X?",
        "answer": "hno3_h2so4",
        "choices": [
          {
            "id": "hno3_h2so4",
            "label": "HNO₃ + H₂SO₄ (конц.)"
          },
          {
            "id": "hcl_h2so4",
            "label": "HCl + H₂SO₄"
          },
          {
            "id": "hno3_h2o",
            "label": "HNO₃ + H₂O"
          },
          {
            "id": "naoh_hno3",
            "label": "NaOH + HNO₃"
          }
        ]
      }
    ],
    "explanation": "Нитрование бензола проводят смесью концентрированных азотной и серной кислот; образуется нитробензол.",
    "topic": "Органика · арены"
  },
  {
    "id": "s_ege_08",
    "level": "ege",
    "title": "Окисление толуола",
    "equation": "C₆H₅CH₃ + X → C₆H₅COOH",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой окислитель X подходит?",
        "answer": "kmno4",
        "choices": [
          {
            "id": "kmno4",
            "label": "KMnO₄ (раствор)"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "nabr",
            "label": "NaBr"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          }
        ]
      }
    ],
    "explanation": "Боковая цепь алкилбензола окисляется до карбоксильной группы сильными окислителями, например KMnO₄.",
    "topic": "Органика · арены"
  },
  {
    "id": "s_ege_09",
    "level": "ege",
    "title": "Реакция серебряного зеркала",
    "equation": "CH₃CHO + X → CH₃COOH + 2Ag↓",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реактив X окисляет альдегид?",
        "answer": "tollens",
        "choices": [
          {
            "id": "tollens",
            "label": "[Ag(NH₃)₂]OH"
          },
          {
            "id": "cuoh2",
            "label": "Cu(OH)₂ при нагревании"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "br2",
            "label": "Br₂"
          }
        ]
      }
    ],
    "explanation": "Этаналь восстанавливает ионы серебра в аммиачном растворе до Ag, а сам окисляется до уксусной кислоты.",
    "topic": "Органика · альдегиды"
  },
  {
    "id": "s_ege_10",
    "level": "ege",
    "title": "Многоатомный спирт и медь(II)",
    "equation": "C₃H₅(OH)₃ + X → ярко-синий раствор",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой осадок растворяется в многоатомном спирте?",
        "answer": "cuoh2",
        "choices": [
          {
            "id": "cuoh2",
            "label": "Cu(OH)₂"
          },
          {
            "id": "feoh3",
            "label": "Fe(OH)₃"
          },
          {
            "id": "agcl",
            "label": "AgCl"
          },
          {
            "id": "baso4",
            "label": "BaSO₄"
          }
        ]
      }
    ],
    "explanation": "Глицерин образует с Cu(OH)₂ ярко-синий комплексный раствор — качественная реакция на многоатомные спирты.",
    "topic": "Органика · спирты"
  },
  {
    "id": "s_ege_11",
    "level": "ege",
    "title": "Фенол и бромная вода",
    "equation": "C₆H₅OH + 3X → C₆H₂Br₃OH↓ + 3HBr",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X реагирует с фенолом?",
        "answer": "br2",
        "choices": [
          {
            "id": "br2",
            "label": "Br₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "hno3",
            "label": "HNO₃"
          }
        ]
      }
    ],
    "explanation": "Фенол активирует бензольное кольцо, поэтому с бромной водой быстро образует белый осадок 2,4,6-трибромфенола.",
    "topic": "Органика · фенолы"
  },
  {
    "id": "s_ege_12",
    "level": "ege",
    "title": "Получение полимера",
    "equation": "nCH₂=CHCl → X",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой полимер X образуется?",
        "answer": "pvc",
        "choices": [
          {
            "id": "pvc",
            "label": "поливинилхлорид (ПВХ)"
          },
          {
            "id": "polyethylene",
            "label": "полиэтилен"
          },
          {
            "id": "polystyrene",
            "label": "полистирол"
          },
          {
            "id": "teflon",
            "label": "политетрафторэтилен"
          }
        ]
      }
    ],
    "explanation": "Полимеризация винилхлорида приводит к ПВХ с повторяющимся звеном –CH₂–CHCl–.",
    "topic": "Органика · полимеры"
  },
  {
    "id": "s_ege_13",
    "level": "ege",
    "title": "Получение анилина",
    "equation": "C₆H₅NO₂ + 3X → C₆H₅NH₂ + 2H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое восстановительное вещество X используют?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "br2",
            "label": "Br₂"
          },
          {
            "id": "h2o",
            "label": "H₂O"
          }
        ]
      }
    ],
    "explanation": "Нитробензол восстанавливается водородом до анилина: C₆H₅NO₂ + 3H₂ → C₆H₅NH₂ + 2H₂O.",
    "topic": "Органика · амины"
  },
  {
    "id": "s_ege_14",
    "level": "ege",
    "title": "Щелочной гидролиз эфира",
    "equation": "CH₃COOC₂H₅ + X → CH₃COONa + C₂H₅OH",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой раствор X вызывает омыление?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "nh3",
            "label": "NH₃"
          }
        ]
      }
    ],
    "explanation": "Щелочной гидролиз сложного эфира называют омылением; образуются соль кислоты и спирт.",
    "topic": "Органика · эфиры"
  },
  {
    "id": "s_ege_15",
    "level": "ege",
    "title": "Разложение перманганата",
    "equation": "2KMnO₄ —t→ K₂MnO₄ + MnO₂ + X↑",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой газ X выделяется?",
        "answer": "o2",
        "choices": [
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "При нагревании перманганат калия разлагается с выделением кислорода, образованием манганата и диоксида марганца.",
    "topic": "Неорганика · ОВР"
  },
  {
    "id": "s_ege_16",
    "level": "ege",
    "title": "Дихромат и восстановитель",
    "equation": "K₂Cr₂O₇ + X + H₂SO₄ → Cr₂(SO₄)₃ + ...",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой восстановитель X превращает Cr(VI) в Cr(III)?",
        "answer": "fe2so4",
        "choices": [
          {
            "id": "fe2so4",
            "label": "FeSO₄"
          },
          {
            "id": "kmno4",
            "label": "KMnO₄"
          },
          {
            "id": "h2o2",
            "label": "H₂O₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          }
        ]
      }
    ],
    "explanation": "Fe²⁺ окисляется до Fe³⁺, а оранжевый Cr(VI) восстанавливается до зелёного Cr(III).",
    "topic": "Неорганика · ОВР"
  },
  {
    "id": "s_ege_17",
    "level": "ege",
    "title": "Гидролиз карбида",
    "equation": "CaC₂ + X → C₂H₂ + Ca(OH)₂",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X необходим?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "o2",
            "label": "O₂"
          }
        ]
      }
    ],
    "explanation": "Карбид кальция гидролизуется водой с образованием ацетилена и гидроксида кальция.",
    "topic": "Неорганика · углеводороды"
  },
  {
    "id": "s_ege_18",
    "level": "ege",
    "title": "Амфотерный гидроксид в щёлочи",
    "equation": "Zn(OH)₂ + 2X → Na₂[Zn(OH)₄]",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой раствор X растворяет гидроксид цинка?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "nacl",
            "label": "NaCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          }
        ]
      }
    ],
    "explanation": "Амфотерный Zn(OH)₂ растворяется в избытке щёлочи с образованием тетрагидроксоцинката натрия.",
    "topic": "Неорганика · амфотерность"
  },
  {
    "id": "s_ege_19",
    "level": "ege",
    "title": "Тиоcульфат и кислота",
    "equation": "Na₂S₂O₃ + X → SO₂ + S↓ + H₂O + 2NaCl",
    "slots": [
      {
        "key": "X",
        "prompt": "Какая кислота X разлагает тиосульфат?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "nh3",
            "label": "NH₃"
          }
        ]
      }
    ],
    "explanation": "Под действием кислоты тиосульфат распадается с выделением серы и SO₂; раствор мутнеет.",
    "topic": "Неорганика · соли"
  },
  {
    "id": "s_ege_20",
    "level": "ege",
    "title": "Аммиак и гипохлорит",
    "equation": "2NH₃ + 3X → N₂ + 3NaCl + 3H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой окислитель X участвует?",
        "answer": "naclo",
        "choices": [
          {
            "id": "naclo",
            "label": "NaClO"
          },
          {
            "id": "nacl",
            "label": "NaCl"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "hcl",
            "label": "HCl"
          }
        ]
      }
    ],
    "explanation": "Гипохлорит окисляет аммиак до азота; реакция используется в задачах на ОВР и обезвреживание.",
    "topic": "Неорганика · ОВР"
  },
  {
    "id": "s_ege_21",
    "level": "ege",
    "title": "Спирт и галогеноводород",
    "equation": "C₂H₅OH + X → C₂H₅Cl + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X замещает гидроксильную группу?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "HCl"
          },
          {
            "id": "h2so4",
            "label": "H₂SO₄"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "br2",
            "label": "Br₂"
          }
        ]
      }
    ],
    "explanation": "Этанол при нагревании с хлороводородом превращается в хлорэтан: гидроксильная группа замещается атомом хлора.",
    "topic": "Органика · галогенпроизводные"
  },
  {
    "id": "s_ege_22",
    "level": "ege",
    "title": "Этанол и натрий",
    "equation": "2C₂H₅OH + 2X → 2C₂H₅ONa + H₂",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой металл X реагирует со спиртом?",
        "answer": "na",
        "choices": [
          {
            "id": "na",
            "label": "Na"
          },
          {
            "id": "cu",
            "label": "Cu"
          },
          {
            "id": "ag",
            "label": "Ag"
          },
          {
            "id": "fe",
            "label": "Fe"
          }
        ]
      }
    ],
    "explanation": "Активный натрий замещает атом водорода гидроксильной группы этанола с выделением водорода.",
    "topic": "Органика · спирты"
  },
  {
    "id": "s_ege_23",
    "level": "ege",
    "title": "Горение органического вещества",
    "equation": "C₂H₅OH + 3X → 2CO₂ + 3H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой окислитель X нужен для полного горения?",
        "answer": "o2",
        "choices": [
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "cl2",
            "label": "Cl₂"
          },
          {
            "id": "n2",
            "label": "N₂"
          }
        ]
      }
    ],
    "explanation": "Полное горение этанола в кислороде даёт углекислый газ и воду.",
    "topic": "Органика · горение"
  },
  {
    "id": "s_ege_24",
    "level": "ege",
    "title": "Гидролиз крахмала",
    "equation": "(C₆H₁₀O₅)ₙ + nX → nC₆H₁₂O₆",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой реагент X нужен для гидролиза?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          }
        ]
      }
    ],
    "explanation": "При гидролизе полисахарида вода расходуется на разрыв гликозидных связей; конечный продукт — глюкоза.",
    "topic": "Органика · углеводы"
  },
  {
    "id": "s_ege_25",
    "level": "ege",
    "title": "Окисление метанола",
    "equation": "2CH₃OH + X → 2HCHO + 2H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой окислитель X подходит?",
        "answer": "o2",
        "choices": [
          {
            "id": "o2",
            "label": "O₂"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "n2",
            "label": "N₂"
          },
          {
            "id": "naoh",
            "label": "NaOH"
          }
        ]
      }
    ],
    "explanation": "Метанол окисляется кислородом до формальдегида и воды; в промышленности используют катализатор.",
    "topic": "Органика · спирты"
  },
  {
    "id": "s_ege_26",
    "level": "ege",
    "title": "Фенол и щёлочь",
    "equation": "C₆H₅OH + X → C₆H₅ONa + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Какая щёлочь X реагирует с фенолом?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "NaOH"
          },
          {
            "id": "nh3",
            "label": "NH₃"
          },
          {
            "id": "nacl",
            "label": "NaCl"
          },
          {
            "id": "cao",
            "label": "CaO"
          }
        ]
      }
    ],
    "explanation": "Фенол проявляет слабые кислотные свойства и реагирует со щёлочью с образованием фенолята натрия.",
    "topic": "Органика · фенолы"
  },
  {
    "id": "s_ege_27",
    "level": "ege",
    "title": "Получение уксусной кислоты",
    "equation": "CH₃CHO + X → CH₃COOH",
    "slots": [
      {
        "key": "X",
        "prompt": "Какой процесс обозначен X?",
        "answer": "oxidation",
        "choices": [
          {
            "id": "oxidation",
            "label": "окисление"
          },
          {
            "id": "reduction",
            "label": "восстановление"
          },
          {
            "id": "hydration",
            "label": "гидратация"
          },
          {
            "id": "dehydration",
            "label": "дегидратация"
          }
        ]
      }
    ],
    "explanation": "Альдегид при окислении превращается в соответствующую карбоновую кислоту.",
    "topic": "Органика · альдегиды"
  },
  {
    "id": "s_ege_28",
    "level": "ege",
    "title": "Получение этаналя из этанола",
    "equation": "C₂H₅OH + X → CH₃CHO + H₂O",
    "slots": [
      {
        "key": "X",
        "prompt": "Что обозначает X в схеме?",
        "answer": "oxidation",
        "choices": [
          {
            "id": "oxidation",
            "label": "мягкое окисление"
          },
          {
            "id": "hydrogenation",
            "label": "гидрирование"
          },
          {
            "id": "esterification",
            "label": "этерификация"
          },
          {
            "id": "polymerization",
            "label": "полимеризация"
          }
        ]
      }
    ],
    "explanation": "Мягкое окисление первичного спирта отщепляет два атома водорода и даёт альдегид.",
    "topic": "Органика · альдегиды"
  },
  {
    "id": "s_ege_29",
    "level": "ege",
    "title": "Алкен и бром",
    "equation": "C₂H₄ + X → BrCH₂CH₂Br",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое вещество X присоединяется по двойной связи?",
        "answer": "br2",
        "choices": [
          {
            "id": "br2",
            "label": "Br₂"
          },
          {
            "id": "hbr",
            "label": "HBr"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "h2o",
            "label": "H₂O"
          }
        ]
      }
    ],
    "explanation": "Этилен обесцвечивает бромную воду: атомы брома присоединяются по двойной связи.",
    "topic": "Органика · качественные реакции"
  },
  {
    "id": "s_ege_30",
    "level": "ege",
    "title": "Поликонденсация аминокислоты",
    "equation": "nH₂N–R–COOH → [–NH–R–CO–]ₙ + nX",
    "slots": [
      {
        "key": "X",
        "prompt": "Какое малое вещество X выделяется?",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "H₂O"
          },
          {
            "id": "h2",
            "label": "H₂"
          },
          {
            "id": "co2",
            "label": "CO₂"
          },
          {
            "id": "nh3",
            "label": "NH₃"
          }
        ]
      }
    ],
    "explanation": "При образовании пептидных связей между аминокислотами отщепляются молекулы воды.",
    "topic": "Органика · аминокислоты"
  }
];
