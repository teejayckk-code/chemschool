// Банк игры «Алхимик-технолог»: цепочки превращений.
window.CHEM_CRAFT_DATA = [
  {
    "id": "c_oge_01",
    "level": "oge",
    "title": "Известковый цикл",
    "target": "Ca(OH)₂",
    "intro": "Из известняка соберите гашёную известь.",
    "steps": [
      {
        "from": "CaCO₃",
        "prompt": "Что сделать с известняком?",
        "answer": "heat",
        "choices": [
          {
            "id": "heat",
            "label": "Прокалить",
            "result": "CaO",
            "condition": "t°"
          },
          {
            "id": "water",
            "label": "Растворить в воде",
            "result": "CaCO₃",
            "condition": "H₂O"
          },
          {
            "id": "acid",
            "label": "Добавить HCl",
            "result": "CaCl₂",
            "condition": "HCl"
          }
        ]
      },
      {
        "from": "CaO",
        "prompt": "Как превратить продукт в цель?",
        "answer": "water",
        "choices": [
          {
            "id": "water",
            "label": "Добавить воду",
            "result": "Ca(OH)₂",
            "condition": "H₂O"
          },
          {
            "id": "co2",
            "label": "Пропустить CO₂",
            "result": "CaCO₃",
            "condition": "CO₂"
          },
          {
            "id": "heat",
            "label": "Снова нагреть",
            "result": "Ca",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Оксиды · основания"
  },
  {
    "id": "c_oge_02",
    "level": "oge",
    "title": "Углекислый газ → сода",
    "target": "Na₂CO₃",
    "intro": "Получите кальцинированную соду через углекислый газ.",
    "steps": [
      {
        "from": "CaCO₃",
        "prompt": "Как выделить CO₂ из известняка?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "CO₂",
            "condition": "HCl"
          },
          {
            "id": "heat",
            "label": "Прокалить",
            "result": "CaO",
            "condition": "t°"
          },
          {
            "id": "water",
            "label": "Добавить воду",
            "result": "CaCO₃",
            "condition": "H₂O"
          }
        ]
      },
      {
        "from": "CO₂",
        "prompt": "Как поглотить газ с образованием соды?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "Пропустить через избыток NaOH",
            "result": "Na₂CO₃",
            "condition": "NaOH"
          },
          {
            "id": "water",
            "label": "Растворить в воде",
            "result": "H₂CO₃",
            "condition": "H₂O"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "нет цели",
            "condition": "HCl"
          }
        ]
      }
    ],
    "topic": "Карбонаты"
  },
  {
    "id": "c_oge_03",
    "level": "oge",
    "title": "Медь из малахита",
    "target": "Cu",
    "intro": "Восстановите соединение меди до металла.",
    "steps": [
      {
        "from": "CuCO₃·Cu(OH)₂",
        "prompt": "Прокаливание малахита даёт…",
        "answer": "heat",
        "choices": [
          {
            "id": "heat",
            "label": "CuO + CO₂ + H₂O",
            "result": "CuO",
            "condition": "t°"
          },
          {
            "id": "hcl",
            "label": "Раствор CuCl₂",
            "result": "CuCl₂",
            "condition": "HCl"
          },
          {
            "id": "water",
            "label": "Раствор Cu(OH)₂",
            "result": "Cu(OH)₂",
            "condition": "H₂O"
          }
        ]
      },
      {
        "from": "CuO",
        "prompt": "Как получить медь?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "Восстановить водородом",
            "result": "Cu",
            "condition": "H₂, t°"
          },
          {
            "id": "hcl",
            "label": "Растворить кислотой",
            "result": "CuSO₄",
            "condition": "H₂SO₄"
          },
          {
            "id": "o2",
            "label": "Окислить кислородом",
            "result": "CuO₂",
            "condition": "O₂"
          }
        ]
      }
    ],
    "topic": "Металлы · ОВР"
  },
  {
    "id": "c_oge_04",
    "level": "oge",
    "title": "Серная кислота из серы",
    "target": "H₂SO₄",
    "intro": "Соберите упрощённую контактную схему.",
    "steps": [
      {
        "from": "S",
        "prompt": "Сначала сожгите серу. Что образуется?",
        "answer": "o2",
        "choices": [
          {
            "id": "o2",
            "label": "Окислить кислородом",
            "result": "SO₂",
            "condition": "O₂"
          },
          {
            "id": "h2",
            "label": "Соединить с водородом",
            "result": "H₂S",
            "condition": "H₂"
          },
          {
            "id": "cl2",
            "label": "Обработать хлором",
            "result": "SCl₂",
            "condition": "Cl₂"
          }
        ]
      },
      {
        "from": "SO₂",
        "prompt": "Как получить SO₃?",
        "answer": "o2_v2o5",
        "choices": [
          {
            "id": "o2_v2o5",
            "label": "Окислить O₂ на V₂O₅",
            "result": "SO₃",
            "condition": "O₂, V₂O₅"
          },
          {
            "id": "water",
            "label": "Растворить в воде",
            "result": "H₂SO₃",
            "condition": "H₂O"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Na₂SO₃",
            "condition": "NaOH"
          }
        ]
      },
      {
        "from": "SO₃",
        "prompt": "Финальный шаг до цели?",
        "answer": "water",
        "choices": [
          {
            "id": "water",
            "label": "Поглотить водой",
            "result": "H₂SO₄",
            "condition": "H₂O"
          },
          {
            "id": "heat",
            "label": "Разложить нагреванием",
            "result": "SO₂",
            "condition": "t°"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Na₂SO₄",
            "condition": "NaOH"
          }
        ]
      }
    ],
    "topic": "Сера · промышленность"
  },
  {
    "id": "c_oge_05",
    "level": "oge",
    "title": "Аммиак и соль аммония",
    "target": "NH₄Cl",
    "intro": "Синтезируйте хлорид аммония из простых веществ.",
    "steps": [
      {
        "from": "N₂",
        "prompt": "Что присоединить к азоту?",
        "answer": "h2",
        "choices": [
          {
            "id": "h2",
            "label": "Добавить H₂",
            "result": "NH₃",
            "condition": "H₂, кат."
          },
          {
            "id": "o2",
            "label": "Добавить O₂",
            "result": "NO",
            "condition": "O₂"
          },
          {
            "id": "cl2",
            "label": "Добавить Cl₂",
            "result": "NCl₃",
            "condition": "Cl₂"
          }
        ]
      },
      {
        "from": "NH₃",
        "prompt": "Чем связать аммиак?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "NH₄Cl",
            "condition": "HCl"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "NaNH₂",
            "condition": "NaOH"
          },
          {
            "id": "o2",
            "label": "Окислить O₂",
            "result": "NO",
            "condition": "O₂"
          }
        ]
      }
    ],
    "topic": "Азот · соли"
  },
  {
    "id": "c_oge_06",
    "level": "oge",
    "title": "Хлор и отбеливатель",
    "target": "NaClO",
    "intro": "Получите гипохлорит натрия из поваренной соли.",
    "steps": [
      {
        "from": "NaCl",
        "prompt": "Что сделать с раствором соли?",
        "answer": "electrolysis",
        "choices": [
          {
            "id": "electrolysis",
            "label": "Провести электролиз раствора",
            "result": "NaOH + Cl₂",
            "condition": "H₂O, электролиз"
          },
          {
            "id": "heat",
            "label": "Прокалить",
            "result": "Na₂O",
            "condition": "t°"
          },
          {
            "id": "acid",
            "label": "Добавить кислоту",
            "result": "HCl",
            "condition": "HCl"
          }
        ]
      },
      {
        "from": "NaOH + Cl₂",
        "prompt": "Как получить гипохлорит?",
        "answer": "cold_cl2",
        "choices": [
          {
            "id": "cold_cl2",
            "label": "Пропустить Cl₂ в холодный NaOH",
            "result": "NaClO",
            "condition": "холодный раствор"
          },
          {
            "id": "hot_cl2",
            "label": "Пропустить Cl₂ в горячий NaOH",
            "result": "NaClO₃",
            "condition": "горячий раствор"
          },
          {
            "id": "h2so4",
            "label": "Добавить H₂SO₄",
            "result": "Na₂SO₄",
            "condition": "H₂SO₄"
          }
        ]
      }
    ],
    "topic": "Галогены · ОВР"
  },
  {
    "id": "c_oge_07",
    "level": "oge",
    "title": "Кислород из перманганата",
    "target": "O₂",
    "intro": "Выделите кислород из твёрдого окислителя.",
    "steps": [
      {
        "from": "KMnO₄",
        "prompt": "Как запустить превращение?",
        "answer": "heat",
        "choices": [
          {
            "id": "heat",
            "label": "Нагреть",
            "result": "K₂MnO₄ + MnO₂ + O₂",
            "condition": "t°"
          },
          {
            "id": "water",
            "label": "Растворить в воде",
            "result": "KMnO₄(aq)",
            "condition": "H₂O"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "Cl₂",
            "condition": "HCl"
          }
        ]
      }
    ],
    "topic": "Кислород · разложение"
  },
  {
    "id": "c_oge_08",
    "level": "oge",
    "title": "Фосфорное удобрение",
    "target": "Ca₃(PO₄)₂",
    "intro": "Превратите малорастворимый фосфат в суперфосфат.",
    "steps": [
      {
        "from": "Ca₃(PO₄)₂",
        "prompt": "Чем обработать фосфат?",
        "answer": "h2so4",
        "choices": [
          {
            "id": "h2so4",
            "label": "Добавить H₂SO₄",
            "result": "Ca(H₂PO₄)₂ + CaSO₄",
            "condition": "H₂SO₄"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Na₃PO₄",
            "condition": "NaOH"
          },
          {
            "id": "heat",
            "label": "Прокалить",
            "result": "CaO + P₂O₅",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Фосфор · удобрения"
  },
  {
    "id": "c_oge_09",
    "level": "oge",
    "title": "Из соли в осадок",
    "target": "BaSO₄",
    "intro": "Получите белый осадок сульфата бария.",
    "steps": [
      {
        "from": "BaCl₂",
        "prompt": "Какой реагент добавить?",
        "answer": "h2so4",
        "choices": [
          {
            "id": "h2so4",
            "label": "Добавить раствор H₂SO₄",
            "result": "BaSO₄↓",
            "condition": "H₂SO₄"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Ba(OH)₂",
            "condition": "NaOH"
          },
          {
            "id": "nacl",
            "label": "Добавить NaCl",
            "result": "смесь без осадка",
            "condition": "NaCl"
          }
        ]
      }
    ],
    "topic": "Качественные реакции"
  },
  {
    "id": "c_oge_10",
    "level": "oge",
    "title": "Цепочка цинка",
    "target": "[Zn(OH)₄]²⁻",
    "intro": "Проведите цинк через амфотерную цепочку.",
    "steps": [
      {
        "from": "Zn",
        "prompt": "Как получить соль цинка?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "Растворить в HCl",
            "result": "ZnCl₂",
            "condition": "HCl"
          },
          {
            "id": "o2",
            "label": "Окислить O₂",
            "result": "ZnO₂",
            "condition": "O₂"
          },
          {
            "id": "water",
            "label": "Добавить воду",
            "result": "Zn(OH)₂",
            "condition": "H₂O"
          }
        ]
      },
      {
        "from": "ZnCl₂",
        "prompt": "Получите осадок гидроксида.",
        "answer": "naoh_limited",
        "choices": [
          {
            "id": "naoh_limited",
            "label": "Добавить немного NaOH",
            "result": "Zn(OH)₂↓",
            "condition": "ограниченный NaOH"
          },
          {
            "id": "naoh_excess",
            "label": "Сразу избыток NaOH",
            "result": "[Zn(OH)₄]²⁻",
            "condition": "избыток NaOH"
          },
          {
            "id": "h2so4",
            "label": "Добавить H₂SO₄",
            "result": "ZnSO₄",
            "condition": "H₂SO₄"
          }
        ]
      },
      {
        "from": "Zn(OH)₂",
        "prompt": "Как завершить цепь?",
        "answer": "naoh_excess",
        "choices": [
          {
            "id": "naoh_excess",
            "label": "Добавить избыток NaOH",
            "result": "[Zn(OH)₄]²⁻",
            "condition": "избыток NaOH"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "ZnCl₂",
            "condition": "HCl"
          },
          {
            "id": "heat",
            "label": "Нагреть",
            "result": "ZnO",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Амфотерность"
  },
  {
    "id": "c_oge_11",
    "level": "oge",
    "title": "Силикатная цепочка",
    "target": "Na₂SiO₃",
    "intro": "Получите жидкое стекло из кремнезёма.",
    "steps": [
      {
        "from": "SiO₂",
        "prompt": "Что сплавить с кремнезёмом?",
        "answer": "na2co3",
        "choices": [
          {
            "id": "na2co3",
            "label": "Na₂CO₃ при нагревании",
            "result": "Na₂SiO₃ + CO₂",
            "condition": "t°"
          },
          {
            "id": "hcl",
            "label": "HCl",
            "result": "SiCl₄",
            "condition": "HCl"
          },
          {
            "id": "h2o",
            "label": "H₂O",
            "result": "H₂SiO₃",
            "condition": "H₂O"
          }
        ]
      }
    ],
    "topic": "Кремний · стекло"
  },
  {
    "id": "c_oge_12",
    "level": "oge",
    "title": "Сульфид и газ",
    "target": "H₂S",
    "intro": "Получите сероводород из сульфида.",
    "steps": [
      {
        "from": "FeS",
        "prompt": "Какое воздействие нужно?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "Добавить разбавленную HCl",
            "result": "H₂S + FeCl₂",
            "condition": "HCl"
          },
          {
            "id": "o2",
            "label": "Окислить O₂",
            "result": "SO₂",
            "condition": "O₂"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Na₂S",
            "condition": "NaOH"
          }
        ]
      }
    ],
    "topic": "Сера · кислоты"
  },
  {
    "id": "c_oge_13",
    "level": "oge",
    "title": "Карбид и ацетилен",
    "target": "C₂H₂",
    "intro": "Соберите ацетилен из карбида кальция.",
    "steps": [
      {
        "from": "CaC₂",
        "prompt": "Какой реагент нужен?",
        "answer": "water",
        "choices": [
          {
            "id": "water",
            "label": "Добавить воду",
            "result": "C₂H₂ + Ca(OH)₂",
            "condition": "H₂O"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "C₂H₂ + CaCl₂",
            "condition": "HCl"
          },
          {
            "id": "heat",
            "label": "Нагреть",
            "result": "Ca + C",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Углеводороды"
  },
  {
    "id": "c_oge_14",
    "level": "oge",
    "title": "Красный осадок меди(I)",
    "target": "Cu₂O",
    "intro": "Восстановите соединение меди(II) глюкозой в щелочной среде.",
    "steps": [
      {
        "from": "Cu(OH)₂",
        "prompt": "Что добавить для восстановления?",
        "answer": "glucose",
        "choices": [
          {
            "id": "glucose",
            "label": "Добавить глюкозу и нагреть",
            "result": "Cu₂O↓",
            "condition": "глюкоза, t°"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "CuCl₂",
            "condition": "HCl"
          },
          {
            "id": "o2",
            "label": "Пропустить O₂",
            "result": "CuO",
            "condition": "O₂"
          }
        ]
      }
    ],
    "topic": "Качественные реакции"
  },
  {
    "id": "c_oge_15",
    "level": "oge",
    "title": "Углекислый газ из соды",
    "target": "CO₂",
    "intro": "Получите CO₂ безопасным лабораторным способом.",
    "steps": [
      {
        "from": "NaHCO₃",
        "prompt": "Что добавить к питьевой соде?",
        "answer": "ch3cooh",
        "choices": [
          {
            "id": "ch3cooh",
            "label": "Добавить уксусную кислоту",
            "result": "CO₂ + CH₃COONa + H₂O",
            "condition": "CH₃COOH"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Na₂CO₃ + H₂O",
            "condition": "NaOH"
          },
          {
            "id": "heat",
            "label": "Прокалить",
            "result": "Na₂CO₃ + CO₂ + H₂O",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Карбонаты"
  },
  {
    "id": "c_oge_16",
    "level": "oge",
    "title": "Железо(III) и бурый осадок",
    "target": "Fe(OH)₃",
    "intro": "Получите гидроксид железа(III) из его соли.",
    "steps": [
      {
        "from": "FeCl₃",
        "prompt": "Какой реагент добавить?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Fe(OH)₃↓ + NaCl",
            "condition": "NaOH"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "раствор без осадка",
            "condition": "HCl"
          },
          {
            "id": "kbr",
            "label": "Добавить KBr",
            "result": "FeBr₃",
            "condition": "KBr"
          }
        ]
      }
    ],
    "topic": "Качественные реакции"
  },
  {
    "id": "c_ege_01",
    "level": "ege",
    "title": "Этен → этанол → этаналь → кислота",
    "target": "CH₃COOH",
    "intro": "Соберите органическую цепочку окисления.",
    "steps": [
      {
        "from": "C₂H₄",
        "prompt": "Гидратация алкена.",
        "answer": "h2o",
        "choices": [
          {
            "id": "h2o",
            "label": "Присоединить воду",
            "result": "C₂H₅OH",
            "condition": "H₃PO₄"
          },
          {
            "id": "h2",
            "label": "Присоединить водород",
            "result": "C₂H₆",
            "condition": "Ni"
          },
          {
            "id": "br2",
            "label": "Присоединить бром",
            "result": "C₂H₄Br₂",
            "condition": "Br₂"
          }
        ]
      },
      {
        "from": "C₂H₅OH",
        "prompt": "Мягко окислить спирт.",
        "answer": "oxidation",
        "choices": [
          {
            "id": "oxidation",
            "label": "Окислить CuO или O₂",
            "result": "CH₃CHO",
            "condition": "окисление"
          },
          {
            "id": "dehydration",
            "label": "Дегидратировать",
            "result": "C₂H₄",
            "condition": "H₂SO₄, 170°C"
          },
          {
            "id": "ester",
            "label": "Этерифицировать",
            "result": "эфир",
            "condition": "CH₃COOH"
          }
        ]
      },
      {
        "from": "CH₃CHO",
        "prompt": "Окислить альдегид.",
        "answer": "oxidation2",
        "choices": [
          {
            "id": "oxidation2",
            "label": "Окислить",
            "result": "CH₃COOH",
            "condition": "[O]"
          },
          {
            "id": "reduction",
            "label": "Восстановить",
            "result": "C₂H₅OH",
            "condition": "H₂"
          },
          {
            "id": "br2",
            "label": "Бромировать",
            "result": "CH₃CHBr₂",
            "condition": "Br₂"
          }
        ]
      }
    ],
    "topic": "Органика · цепочки"
  },
  {
    "id": "c_ege_02",
    "level": "ege",
    "title": "Этанол → этилен → 1,2-дибромэтан",
    "target": "BrCH₂CH₂Br",
    "intro": "Проведите две реакции по двойной связи.",
    "steps": [
      {
        "from": "C₂H₅OH",
        "prompt": "Получите алкен дегидратацией.",
        "answer": "dehydration",
        "choices": [
          {
            "id": "dehydration",
            "label": "Отщепить воду",
            "result": "C₂H₄",
            "condition": "H₂SO₄, 170°C"
          },
          {
            "id": "oxidation",
            "label": "Окислить",
            "result": "CH₃CHO",
            "condition": "CuO"
          },
          {
            "id": "substitution",
            "label": "Заместить OH на Cl",
            "result": "C₂H₅Cl",
            "condition": "HCl"
          }
        ]
      },
      {
        "from": "C₂H₄",
        "prompt": "Добавьте галоген по двойной связи.",
        "answer": "br2",
        "choices": [
          {
            "id": "br2",
            "label": "Присоединить Br₂",
            "result": "BrCH₂CH₂Br",
            "condition": "Br₂"
          },
          {
            "id": "h2",
            "label": "Присоединить H₂",
            "result": "C₂H₆",
            "condition": "Ni"
          },
          {
            "id": "water",
            "label": "Гидратировать",
            "result": "C₂H₅OH",
            "condition": "H₂O"
          }
        ]
      }
    ],
    "topic": "Органика · алкены"
  },
  {
    "id": "c_ege_03",
    "level": "ege",
    "title": "Бензол → нитробензол → анилин",
    "target": "C₆H₅NH₂",
    "intro": "Получите ароматический амин через нитросоединение.",
    "steps": [
      {
        "from": "C₆H₆",
        "prompt": "Провести нитрование.",
        "answer": "nitration",
        "choices": [
          {
            "id": "nitration",
            "label": "Добавить HNO₃ + H₂SO₄",
            "result": "C₆H₅NO₂",
            "condition": "конц. кислоты"
          },
          {
            "id": "br2",
            "label": "Добавить Br₂/FeBr₃",
            "result": "C₆H₅Br",
            "condition": "FeBr₃"
          },
          {
            "id": "h2",
            "label": "Добавить H₂/Ni",
            "result": "C₆H₁₂",
            "condition": "Ni"
          }
        ]
      },
      {
        "from": "C₆H₅NO₂",
        "prompt": "Восстановить нитрогруппу.",
        "answer": "reduction",
        "choices": [
          {
            "id": "reduction",
            "label": "Восстановить H₂ или Fe/HCl",
            "result": "C₆H₅NH₂",
            "condition": "H₂ или Fe/HCl"
          },
          {
            "id": "oxidation",
            "label": "Окислить KMnO₄",
            "result": "C₆H₅COOH",
            "condition": "KMnO₄"
          },
          {
            "id": "br2",
            "label": "Бромировать",
            "result": "C₆H₂Br₃NO₂",
            "condition": "Br₂"
          }
        ]
      }
    ],
    "topic": "Органика · арены"
  },
  {
    "id": "c_ege_04",
    "level": "ege",
    "title": "Толуол → бензойная кислота → соль",
    "target": "C₆H₅COONa",
    "intro": "Используйте окисление боковой цепи и нейтрализацию.",
    "steps": [
      {
        "from": "C₆H₅CH₃",
        "prompt": "Окислите боковую цепь.",
        "answer": "oxidation",
        "choices": [
          {
            "id": "oxidation",
            "label": "Окислить KMnO₄",
            "result": "C₆H₅COOH",
            "condition": "KMnO₄"
          },
          {
            "id": "nitration",
            "label": "Нитровать",
            "result": "C₆H₄(CH₃)NO₂",
            "condition": "HNO₃"
          },
          {
            "id": "hydrogenation",
            "label": "Гидрировать кольцо",
            "result": "метилциклогексан",
            "condition": "H₂"
          }
        ]
      },
      {
        "from": "C₆H₅COOH",
        "prompt": "Получите соль кислоты.",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "Нейтрализовать NaOH",
            "result": "C₆H₅COONa",
            "condition": "NaOH"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "C₆H₅COOH",
            "condition": "HCl"
          },
          {
            "id": "h2",
            "label": "Восстановить",
            "result": "C₆H₅CH₂OH",
            "condition": "H₂"
          }
        ]
      }
    ],
    "topic": "Органика · кислоты"
  },
  {
    "id": "c_ege_05",
    "level": "ege",
    "title": "Этановая кислота → этилацетат",
    "target": "CH₃COOC₂H₅",
    "intro": "Синтезируйте сложный эфир.",
    "steps": [
      {
        "from": "CH₃COOH",
        "prompt": "Какой спирт нужен для этерификации?",
        "answer": "c2h5oh",
        "choices": [
          {
            "id": "c2h5oh",
            "label": "Добавить этанол",
            "result": "CH₃COOC₂H₅",
            "condition": "H₂SO₄, t°"
          },
          {
            "id": "ch3oh",
            "label": "Добавить метанол",
            "result": "CH₃COOCH₃",
            "condition": "H₂SO₄"
          },
          {
            "id": "c3h7oh",
            "label": "Добавить пропанол",
            "result": "пропилацетат",
            "condition": "H₂SO₄"
          }
        ]
      }
    ],
    "topic": "Органика · эфиры"
  },
  {
    "id": "c_ege_06",
    "level": "ege",
    "title": "Пропен → пропан-2-ол",
    "target": "CH₃CHOHCH₃",
    "intro": "Проведите гидратацию по правилу Марковникова.",
    "steps": [
      {
        "from": "C₃H₆",
        "prompt": "Что присоединить?",
        "answer": "water",
        "choices": [
          {
            "id": "water",
            "label": "H₂O в кислой среде",
            "result": "CH₃CHOHCH₃",
            "condition": "H₃PO₄"
          },
          {
            "id": "h2",
            "label": "H₂/Ni",
            "result": "C₃H₈",
            "condition": "Ni"
          },
          {
            "id": "br2",
            "label": "Br₂",
            "result": "CH₃CHBrCH₂Br",
            "condition": "Br₂"
          }
        ]
      }
    ],
    "topic": "Органика · алкены"
  },
  {
    "id": "c_ege_07",
    "level": "ege",
    "title": "Винилхлорид → ПВХ",
    "target": "(–CH₂–CHCl–)ₙ",
    "intro": "Соберите пластмассу полимеризацией.",
    "steps": [
      {
        "from": "CH₂=CHCl",
        "prompt": "Какой процесс выбрать?",
        "answer": "polymerization",
        "choices": [
          {
            "id": "polymerization",
            "label": "Полимеризация",
            "result": "ПВХ",
            "condition": "инициатор"
          },
          {
            "id": "hydrolysis",
            "label": "Гидролиз",
            "result": "этиленгликоль",
            "condition": "H₂O"
          },
          {
            "id": "oxidation",
            "label": "Окисление",
            "result": "CO₂ + H₂O",
            "condition": "O₂"
          }
        ]
      }
    ],
    "topic": "Органика · полимеры"
  },
  {
    "id": "c_ege_08",
    "level": "ege",
    "title": "Аминокислота → пептид",
    "target": "–CO–NH–",
    "intro": "Соберите пептидную связь.",
    "steps": [
      {
        "from": "H₂N–CH₂–COOH",
        "prompt": "Что происходит при соединении двух молекул?",
        "answer": "condensation",
        "choices": [
          {
            "id": "condensation",
            "label": "Конденсация с отщеплением H₂O",
            "result": "пептид + H₂O",
            "condition": "нагревание"
          },
          {
            "id": "oxidation",
            "label": "Окисление",
            "result": "CO₂ + H₂O",
            "condition": "O₂"
          },
          {
            "id": "hydrogenation",
            "label": "Гидрирование",
            "result": "амин + спирт",
            "condition": "H₂"
          }
        ]
      }
    ],
    "topic": "Органика · аминокислоты"
  },
  {
    "id": "c_ege_09",
    "level": "ege",
    "title": "Сера → серная кислота",
    "target": "H₂SO₄",
    "intro": "Соберите промышленный процесс из трёх станций.",
    "steps": [
      {
        "from": "S",
        "prompt": "Сожгите серу.",
        "answer": "burn",
        "choices": [
          {
            "id": "burn",
            "label": "Сжечь в O₂",
            "result": "SO₂",
            "condition": "O₂"
          },
          {
            "id": "water",
            "label": "Растворить в воде",
            "result": "H₂S",
            "condition": "H₂O"
          },
          {
            "id": "cl2",
            "label": "Хлорировать",
            "result": "SCl₂",
            "condition": "Cl₂"
          }
        ]
      },
      {
        "from": "SO₂",
        "prompt": "Каталитически окислите газ.",
        "answer": "contact",
        "choices": [
          {
            "id": "contact",
            "label": "Окислить O₂ на V₂O₅",
            "result": "SO₃",
            "condition": "O₂, V₂O₅"
          },
          {
            "id": "water",
            "label": "Поглотить водой",
            "result": "H₂SO₃",
            "condition": "H₂O"
          },
          {
            "id": "naoh",
            "label": "Поглотить щёлочью",
            "result": "Na₂SO₃",
            "condition": "NaOH"
          }
        ]
      },
      {
        "from": "SO₃",
        "prompt": "Поглотите оксид.",
        "answer": "water",
        "choices": [
          {
            "id": "water",
            "label": "Соединить с водой",
            "result": "H₂SO₄",
            "condition": "H₂O"
          },
          {
            "id": "naoh",
            "label": "Нейтрализовать NaOH",
            "result": "Na₂SO₄",
            "condition": "NaOH"
          },
          {
            "id": "heat",
            "label": "Разложить",
            "result": "SO₂",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Неорганика · производство"
  },
  {
    "id": "c_ege_10",
    "level": "ege",
    "title": "Хромат ↔ дихромат",
    "target": "K₂Cr₂O₇",
    "intro": "Переведите жёлтый хромат в оранжевый дихромат.",
    "steps": [
      {
        "from": "K₂CrO₄",
        "prompt": "Как изменить среду?",
        "answer": "acid",
        "choices": [
          {
            "id": "acid",
            "label": "Добавить кислоту",
            "result": "K₂Cr₂O₇",
            "condition": "H⁺"
          },
          {
            "id": "base",
            "label": "Добавить щёлочь",
            "result": "K₂CrO₄",
            "condition": "OH⁻"
          },
          {
            "id": "h2",
            "label": "Восстановить",
            "result": "Cr(OH)₃",
            "condition": "H₂"
          }
        ]
      }
    ],
    "topic": "Неорганика · равновесие"
  },
  {
    "id": "c_ege_11",
    "level": "ege",
    "title": "Пероксид водорода как окислитель",
    "target": "I₂",
    "intro": "Окислите иодид-ион пероксидом.",
    "steps": [
      {
        "from": "KI",
        "prompt": "Какой реагент добавить?",
        "answer": "h2o2",
        "choices": [
          {
            "id": "h2o2",
            "label": "Добавить H₂O₂ в кислой среде",
            "result": "I₂",
            "condition": "H₂O₂, H⁺"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "KOH",
            "condition": "NaOH"
          },
          {
            "id": "h2",
            "label": "Добавить H₂",
            "result": "нет реакции",
            "condition": "H₂"
          }
        ]
      }
    ],
    "topic": "ОВР · пероксиды"
  },
  {
    "id": "c_ege_12",
    "level": "ege",
    "title": "Хлор → хлорат в щёлочи",
    "target": "NaClO₃",
    "intro": "Покажите зависимость продукта от температуры.",
    "steps": [
      {
        "from": "Cl₂",
        "prompt": "Какой режим щёлочи даёт хлорат?",
        "answer": "hot",
        "choices": [
          {
            "id": "hot",
            "label": "Горячий концентрированный NaOH",
            "result": "NaClO₃",
            "condition": "горячий раствор"
          },
          {
            "id": "cold",
            "label": "Холодный разбавленный NaOH",
            "result": "NaClO",
            "condition": "холодный раствор"
          },
          {
            "id": "acid",
            "label": "Кислая вода",
            "result": "HClO",
            "condition": "H₂O"
          }
        ]
      }
    ],
    "topic": "Галогены · диспропорционирование"
  },
  {
    "id": "c_ege_13",
    "level": "ege",
    "title": "Жёлтая кровяная соль и железо(III)",
    "target": "Fe₄[Fe(CN)₆]₃",
    "intro": "Получите берлинскую лазурь.",
    "steps": [
      {
        "from": "K₄[Fe(CN)₆]",
        "prompt": "Какой ион нужен?",
        "answer": "fe3",
        "choices": [
          {
            "id": "fe3",
            "label": "Добавить Fe³⁺",
            "result": "берлинская лазурь",
            "condition": "FeCl₃"
          },
          {
            "id": "fe2",
            "label": "Добавить Fe²⁺",
            "result": "турнбулева синь",
            "condition": "FeSO₄"
          },
          {
            "id": "ag",
            "label": "Добавить Ag⁺",
            "result": "Ag₄[Fe(CN)₆]",
            "condition": "AgNO₃"
          }
        ]
      }
    ],
    "topic": "Комплексные соединения"
  },
  {
    "id": "c_ege_14",
    "level": "ege",
    "title": "Нитрат аммония → закись азота",
    "target": "N₂O",
    "intro": "Разложите удобрение при умеренном нагревании.",
    "steps": [
      {
        "from": "NH₄NO₃",
        "prompt": "Какой режим выбрать?",
        "answer": "heat",
        "choices": [
          {
            "id": "heat",
            "label": "Осторожно нагреть",
            "result": "N₂O + H₂O",
            "condition": "t°"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "NH₃",
            "condition": "NaOH"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "NH₄Cl",
            "condition": "HCl"
          }
        ]
      }
    ],
    "topic": "Азот · разложение"
  },
  {
    "id": "c_ege_15",
    "level": "ege",
    "title": "Глюкоза и серебро",
    "target": "Ag",
    "intro": "Проведите качественную реакцию на альдегидную группу глюкозы.",
    "steps": [
      {
        "from": "C₆H₁₂O₆",
        "prompt": "Какой реактив выбрать?",
        "answer": "tollens",
        "choices": [
          {
            "id": "tollens",
            "label": "Аммиачный раствор Ag₂O",
            "result": "Ag",
            "condition": "[Ag(NH₃)₂]OH"
          },
          {
            "id": "br2",
            "label": "Бромная вода",
            "result": "глюконовая кислота",
            "condition": "Br₂"
          },
          {
            "id": "naoh",
            "label": "NaOH",
            "result": "глюконат",
            "condition": "NaOH"
          }
        ]
      }
    ],
    "topic": "Органика · углеводы"
  },
  {
    "id": "c_ege_16",
    "level": "ege",
    "title": "Жиры → мыло",
    "target": "RCOONa",
    "intro": "Проведите щелочной гидролиз жира.",
    "steps": [
      {
        "from": "жир",
        "prompt": "Какой реагент нужен?",
        "answer": "naoh",
        "choices": [
          {
            "id": "naoh",
            "label": "Нагреть с NaOH",
            "result": "глицерин + RCOONa",
            "condition": "NaOH, t°"
          },
          {
            "id": "hcl",
            "label": "Гидролизовать HCl",
            "result": "глицерин + RCOOH",
            "condition": "HCl"
          },
          {
            "id": "h2",
            "label": "Гидрировать",
            "result": "твёрдый жир",
            "condition": "H₂"
          }
        ]
      }
    ],
    "topic": "Органика · жиры"
  },
  {
    "id": "c_ege_17",
    "level": "ege",
    "title": "Анилин → триброманилин",
    "target": "C₆H₂Br₃NH₂",
    "intro": "Проведите бромирование активированного кольца.",
    "steps": [
      {
        "from": "C₆H₅NH₂",
        "prompt": "Какой реагент добавить?",
        "answer": "br2",
        "choices": [
          {
            "id": "br2",
            "label": "Добавить бромную воду",
            "result": "2,4,6-триброманилин",
            "condition": "Br₂"
          },
          {
            "id": "h2",
            "label": "Гидрировать",
            "result": "циклогексиламин",
            "condition": "H₂"
          },
          {
            "id": "hno3",
            "label": "Нитровать",
            "result": "нитроанилин",
            "condition": "HNO₃"
          }
        ]
      }
    ],
    "topic": "Органика · амины"
  },
  {
    "id": "c_ege_18",
    "level": "ege",
    "title": "Этан → хлорэтан → этанол",
    "target": "C₂H₅OH",
    "intro": "Соберите цепь радикального замещения и гидролиза.",
    "steps": [
      {
        "from": "C₂H₆",
        "prompt": "Как получить хлорэтан?",
        "answer": "cl2_light",
        "choices": [
          {
            "id": "cl2_light",
            "label": "Хлорировать на свету",
            "result": "C₂H₅Cl",
            "condition": "Cl₂, hν"
          },
          {
            "id": "h2o",
            "label": "Гидратировать",
            "result": "C₂H₅OH",
            "condition": "H₂O"
          },
          {
            "id": "o2",
            "label": "Сжечь",
            "result": "CO₂ + H₂O",
            "condition": "O₂"
          }
        ]
      },
      {
        "from": "C₂H₅Cl",
        "prompt": "Как получить спирт?",
        "answer": "naoh_aq",
        "choices": [
          {
            "id": "naoh_aq",
            "label": "Нагреть с водным NaOH",
            "result": "C₂H₅OH",
            "condition": "NaOH(aq)"
          },
          {
            "id": "naoh_alc",
            "label": "Нагреть со спиртовым NaOH",
            "result": "C₂H₄",
            "condition": "NaOH(спирт.)"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "C₂H₆",
            "condition": "HCl"
          }
        ]
      }
    ],
    "topic": "Органика · галогенпроизводные"
  },
  {
    "id": "c_ege_19",
    "level": "ege",
    "title": "Карбонат → гидрокарбонат",
    "target": "NaHCO₃",
    "intro": "Управьте избытком углекислого газа.",
    "steps": [
      {
        "from": "Na₂CO₃",
        "prompt": "Что пропустить через раствор?",
        "answer": "co2",
        "choices": [
          {
            "id": "co2",
            "label": "Избыток CO₂ и вода",
            "result": "NaHCO₃",
            "condition": "CO₂, H₂O"
          },
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "NaCl",
            "condition": "HCl"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "NaOH excess",
            "condition": "NaOH"
          }
        ]
      }
    ],
    "topic": "Неорганика · равновесие"
  },
  {
    "id": "c_ege_20",
    "level": "ege",
    "title": "Алкен → диол",
    "target": "этиленгликоль",
    "intro": "Выберите мягкое окисление двойной связи.",
    "steps": [
      {
        "from": "C₂H₄",
        "prompt": "Какой окислитель используют в качественной схеме?",
        "answer": "kmno4_cold",
        "choices": [
          {
            "id": "kmno4_cold",
            "label": "Холодный разбавленный KMnO₄",
            "result": "этиленгликоль / диол",
            "condition": "водный раствор"
          },
          {
            "id": "kmno4_hot",
            "label": "Горячий KMnO₄",
            "result": "CO₂ + кислота",
            "condition": "t°"
          },
          {
            "id": "hcl",
            "label": "HCl",
            "result": "хлорэтан",
            "condition": "HCl"
          }
        ]
      }
    ],
    "topic": "Органика · окисление"
  },
  {
    "id": "c_ege_21",
    "level": "ege",
    "title": "Формальдегид → муравьиная кислота",
    "target": "HCOOH",
    "intro": "Окислите альдегид до кислоты.",
    "steps": [
      {
        "from": "HCHO",
        "prompt": "Какое превращение выбрать?",
        "answer": "oxidation",
        "choices": [
          {
            "id": "oxidation",
            "label": "Окислить",
            "result": "HCOOH",
            "condition": "[O]"
          },
          {
            "id": "reduction",
            "label": "Восстановить",
            "result": "CH₃OH",
            "condition": "H₂"
          },
          {
            "id": "polymerization",
            "label": "Полимеризовать",
            "result": "параформальдегид",
            "condition": "катализатор"
          }
        ]
      }
    ],
    "topic": "Органика · альдегиды"
  },
  {
    "id": "c_ege_22",
    "level": "ege",
    "title": "Силикат и кислота",
    "target": "H₂SiO₃",
    "intro": "Получите кремниевую кислоту из жидкого стекла.",
    "steps": [
      {
        "from": "Na₂SiO₃",
        "prompt": "Какой реагент добавить?",
        "answer": "hcl",
        "choices": [
          {
            "id": "hcl",
            "label": "Добавить HCl",
            "result": "H₂SiO₃↓ + NaCl",
            "condition": "HCl"
          },
          {
            "id": "naoh",
            "label": "Добавить NaOH",
            "result": "Na₂SiO₃",
            "condition": "NaOH"
          },
          {
            "id": "heat",
            "label": "Нагреть",
            "result": "SiO₂",
            "condition": "t°"
          }
        ]
      }
    ],
    "topic": "Неорганика · кремний"
  },
  {
    "id": "c_ege_23",
    "level": "ege",
    "title": "Перманганат в кислой среде",
    "target": "Mn²⁺",
    "intro": "Восстановите перманганат до иона марганца(II).",
    "steps": [
      {
        "from": "KMnO₄",
        "prompt": "Какая среда нужна для продукта Mn²⁺?",
        "answer": "acid",
        "choices": [
          {
            "id": "acid",
            "label": "Кислая среда",
            "result": "Mn²⁺",
            "condition": "H⁺"
          },
          {
            "id": "neutral",
            "label": "Нейтральная среда",
            "result": "MnO₂",
            "condition": "H₂O"
          },
          {
            "id": "base",
            "label": "Щелочная среда",
            "result": "MnO₄²⁻",
            "condition": "OH⁻"
          }
        ]
      }
    ],
    "topic": "ОВР · среда"
  },
  {
    "id": "c_ege_24",
    "level": "ege",
    "title": "Этиленгликоль → полиэфир",
    "target": "полиэфир",
    "intro": "Выберите тип реакции между бифункциональными мономерами.",
    "steps": [
      {
        "from": "HOCH₂CH₂OH + дикарбоновая кислота",
        "prompt": "Какой процесс образует полиэфир?",
        "answer": "polycondensation",
        "choices": [
          {
            "id": "polycondensation",
            "label": "Поликонденсация с выделением воды",
            "result": "полиэфир",
            "condition": "нагревание"
          },
          {
            "id": "addition",
            "label": "Полимеризация присоединения",
            "result": "полиэфир без побочного продукта",
            "condition": "инициатор"
          },
          {
            "id": "oxidation",
            "label": "Окисление",
            "result": "кислота",
            "condition": "O₂"
          }
        ]
      }
    ],
    "topic": "Органика · полимеры"
  }
];
