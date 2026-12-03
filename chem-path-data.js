// Данные тренажёра «Путь превращений». Собирается скриптом tools/gen_quiz_games.py.
window.CHEM_QUIZ_CONFIG = {
 "slug": "chem-path",
 "title": "Путь превращений",
 "mode": "quiz",
 "roundSize": 6,
 "startLabel": "Начать раунд",
 "items": [
  {
   "id": "path_oge_01",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "S → SO₂ → SO₃ → H₂SO₄",
   "intro": "S → SO₂ → SO₃ → H₂SO₄",
   "steps": [
    {
     "prompt": "Шаг 1. S → SO₂. Что нужно добавить?",
     "options": [
      "O₂",
      "H₂",
      "H₂O",
      "HCl"
     ],
     "correct": 0,
     "explain": "Сера горит в кислороде: S + O₂ → SO₂."
    },
    {
     "prompt": "Шаг 2. SO₂ → SO₃. Что нужно?",
     "options": [
      "O₂ в присутствии катализатора V₂O₅",
      "H₂O",
      "NaOH",
      "H₂"
     ],
     "correct": 0,
     "explain": "Окисление сернистого газа идёт с катализатором: 2SO₂ + O₂ ⇄ 2SO₃."
    },
    {
     "prompt": "Шаг 3. SO₃ → H₂SO₄. Что добавить?",
     "options": [
      "Воду",
      "NaOH",
      "O₂",
      "CaO"
     ],
     "correct": 0,
     "explain": "SO₃ + H₂O → H₂SO₄. В промышленности оксид растворяют в концентрированной кислоте, но схема та же."
    }
   ]
  },
  {
   "id": "path_oge_02",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "Na → Na₂O → NaOH → Na₂SO₄",
   "intro": "Na → Na₂O → NaOH → Na₂SO₄",
   "steps": [
    {
     "prompt": "Шаг 1. Na → Na₂O. Что нужно?",
     "options": [
      "O₂",
      "H₂O",
      "HCl",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Натрий окисляется кислородом: 4Na + O₂ → 2Na₂O."
    },
    {
     "prompt": "Шаг 2. Na₂O → NaOH. Что добавить?",
     "options": [
      "H₂O",
      "O₂",
      "H₂",
      "NaCl"
     ],
     "correct": 0,
     "explain": "Основный оксид с водой даёт щёлочь: Na₂O + H₂O → 2NaOH."
    },
    {
     "prompt": "Шаг 3. NaOH → Na₂SO₄. Какой реагент?",
     "options": [
      "H₂SO₄",
      "SO₂",
      "O₂",
      "NaCl"
     ],
     "correct": 0,
     "explain": "Реакция нейтрализации: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O."
    }
   ]
  },
  {
   "id": "path_oge_03",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "Al → Al₂O₃ → AlCl₃ → Al(OH)₃",
   "intro": "Al → Al₂O₃ → AlCl₃ → Al(OH)₃",
   "steps": [
    {
     "prompt": "Шаг 1. Al → Al₂O₃. Что нужно?",
     "options": [
      "O₂",
      "H₂O",
      "HCl",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Алюминий покрывается оксидной плёнкой: 4Al + 3O₂ → 2Al₂O₃."
    },
    {
     "prompt": "Шаг 2. Al₂O₃ → AlCl₃. Какой реагент?",
     "options": [
      "HCl",
      "NaOH",
      "H₂O",
      "O₂"
     ],
     "correct": 0,
     "explain": "Амфотерный оксид реагирует с кислотой: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O."
    },
    {
     "prompt": "Шаг 3. AlCl₃ → Al(OH)₃. Что добавить?",
     "options": [
      "Раствор NaOH (недостаток)",
      "HCl",
      "H₂SO₄",
      "O₂"
     ],
     "correct": 0,
     "explain": "Щёлочь осаждает гидроксид: AlCl₃ + 3NaOH → Al(OH)₃↓ + 3NaCl. Избыток щёлочи растворит осадок."
    }
   ]
  },
  {
   "id": "path_oge_04",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "CaCO₃ → CaO → Ca(OH)₂ → CaCl₂",
   "intro": "CaCO₃ → CaO → Ca(OH)₂ → CaCl₂",
   "steps": [
    {
     "prompt": "Шаг 1. CaCO₃ → CaO. Что делают?",
     "options": [
      "Прокаливают при высокой температуре",
      "Добавляют воду",
      "Добавляют HCl",
      "Добавляют NaOH"
     ],
     "correct": 0,
     "explain": "Разложение при прокаливании: CaCO₃ → CaO + CO₂."
    },
    {
     "prompt": "Шаг 2. CaO → Ca(OH)₂. Что добавить?",
     "options": [
      "H₂O",
      "O₂",
      "HCl",
      "CO₂"
     ],
     "correct": 0,
     "explain": "Гашение извести: CaO + H₂O → Ca(OH)₂ с сильным разогревом."
    },
    {
     "prompt": "Шаг 3. Ca(OH)₂ → CaCl₂. Какой реагент?",
     "options": [
      "HCl",
      "NaOH",
      "H₂O",
      "CO₂"
     ],
     "correct": 0,
     "explain": "Нейтрализация: Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O."
    }
   ]
  },
  {
   "id": "path_oge_05",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "Cu → CuO → CuSO₄ → Cu(OH)₂",
   "intro": "Cu → CuO → CuSO₄ → Cu(OH)₂",
   "steps": [
    {
     "prompt": "Шаг 1. Cu → CuO. Что нужно?",
     "options": [
      "O₂ при нагревании",
      "H₂O",
      "H₂SO₄",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Медь окисляется только при нагревании: 2Cu + O₂ → 2CuO."
    },
    {
     "prompt": "Шаг 2. CuO → CuSO₄. Какой реагент?",
     "options": [
      "H₂SO₄",
      "H₂O",
      "O₂",
      "NaCl"
     ],
     "correct": 0,
     "explain": "Основный оксид с кислотой: CuO + H₂SO₄ → CuSO₄ + H₂O."
    },
    {
     "prompt": "Шаг 3. CuSO₄ → Cu(OH)₂. Что добавить?",
     "options": [
      "NaOH",
      "HCl",
      "H₂O",
      "BaCl₂"
     ],
     "correct": 0,
     "explain": "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄ — синий осадок."
    }
   ]
  },
  {
   "id": "path_oge_06",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "P → P₂O₅ → H₃PO₄ → Na₃PO₄",
   "intro": "P → P₂O₅ → H₃PO₄ → Na₃PO₄",
   "steps": [
    {
     "prompt": "Шаг 1. P → P₂O₅. Что нужно?",
     "options": [
      "O₂",
      "H₂O",
      "HCl",
      "Na"
     ],
     "correct": 0,
     "explain": "Фосфор горит в избытке кислорода: 4P + 5O₂ → 2P₂O₅."
    },
    {
     "prompt": "Шаг 2. P₂O₅ → H₃PO₄. Что добавить?",
     "options": [
      "H₂O",
      "O₂",
      "NaOH",
      "HCl"
     ],
     "correct": 0,
     "explain": "Кислотный оксид с водой: P₂O₅ + 3H₂O → 2H₃PO₄."
    },
    {
     "prompt": "Шаг 3. H₃PO₄ → Na₃PO₄. Какой реагент?",
     "options": [
      "NaOH (избыток)",
      "HCl",
      "H₂O",
      "CO₂"
     ],
     "correct": 0,
     "explain": "Полная нейтрализация: H₃PO₄ + 3NaOH → Na₃PO₄ + 3H₂O."
    }
   ]
  },
  {
   "id": "path_oge_07",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "CuSO₄ → Cu(OH)₂ → CuO → Cu",
   "intro": "CuSO₄ → Cu(OH)₂ → CuO → Cu",
   "steps": [
    {
     "prompt": "Шаг 1. CuSO₄ → Cu(OH)₂. Какой реагент?",
     "options": [
      "NaOH",
      "HCl",
      "H₂O",
      "O₂"
     ],
     "correct": 0,
     "explain": "Щёлочь осаждает гидроксид: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄."
    },
    {
     "prompt": "Шаг 2. Cu(OH)₂ → CuO. Что нужно?",
     "options": [
      "Нагревание",
      "Вода",
      "Кислота",
      "Щёлочь"
     ],
     "correct": 0,
     "explain": "Нерастворимый гидроксид разлагается при нагревании: Cu(OH)₂ → CuO + H₂O."
    },
    {
     "prompt": "Шаг 3. CuO → Cu. Какой реагент?",
     "options": [
      "Водород",
      "Вода",
      "Кислород",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Восстановление оксида: CuO + H₂ → Cu + H₂O."
    }
   ]
  },
  {
   "id": "path_oge_08",
   "level": "oge",
   "topic": "Цепочка превращений",
   "label": "Ca → CaO → Ca(OH)₂ → CaCO₃",
   "intro": "Ca → CaO → Ca(OH)₂ → CaCO₃",
   "steps": [
    {
     "prompt": "Шаг 1. Ca → CaO. Что нужно?",
     "options": [
      "O₂",
      "H₂O",
      "HCl",
      "CO₂"
     ],
     "correct": 0,
     "explain": "Кальций окисляется кислородом: 2Ca + O₂ → 2CaO."
    },
    {
     "prompt": "Шаг 2. CaO → Ca(OH)₂. Что добавить?",
     "options": [
      "H₂O",
      "O₂",
      "HCl",
      "CO₂"
     ],
     "correct": 0,
     "explain": "Оксид с водой даёт щёлочь: CaO + H₂O → Ca(OH)₂."
    },
    {
     "prompt": "Шаг 3. Ca(OH)₂ → CaCO₃. Какой реагент?",
     "options": [
      "CO₂",
      "O₂",
      "HCl",
      "H₂"
     ],
     "correct": 0,
     "explain": "Известковая вода мутнеет от углекислого газа: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O."
    }
   ]
  },
  {
   "id": "path_ege_01",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "Cl₂ → HCl → NaCl → AgCl",
   "intro": "Cl₂ → HCl → NaCl → AgCl",
   "steps": [
    {
     "prompt": "Шаг 1. Cl₂ → HCl. Что нужно?",
     "options": [
      "H₂ при нагревании",
      "H₂O",
      "Na",
      "O₂"
     ],
     "correct": 0,
     "explain": "Синтез хлороводорода: H₂ + Cl₂ → 2HCl (на свету или при нагревании)."
    },
    {
     "prompt": "Шаг 2. HCl → NaCl. Какой реагент?",
     "options": [
      "NaOH",
      "Cl₂",
      "O₂",
      "H₂O"
     ],
     "correct": 0,
     "explain": "Кислота с щёлочью: HCl + NaOH → NaCl + H₂O."
    },
    {
     "prompt": "Шаг 3. NaCl → AgCl. Что добавить?",
     "options": [
      "AgNO₃",
      "BaCl₂",
      "HCl",
      "NaOH"
     ],
     "correct": 0,
     "explain": "NaCl + AgNO₃ → AgCl↓ + NaNO₃ — белый творожистый осадок."
    }
   ]
  },
  {
   "id": "path_ege_02",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "Fe → FeCl₂ → Fe(OH)₂ → Fe(OH)₃",
   "intro": "Fe → FeCl₂ → Fe(OH)₂ → Fe(OH)₃",
   "steps": [
    {
     "prompt": "Шаг 1. Fe → FeCl₂. Какой реагент?",
     "options": [
      "HCl",
      "Cl₂",
      "O₂",
      "H₂O"
     ],
     "correct": 0,
     "explain": "Железо с соляной кислотой даёт соль железа(II): Fe + 2HCl → FeCl₂ + H₂↑."
    },
    {
     "prompt": "Шаг 2. FeCl₂ → Fe(OH)₂. Что добавить?",
     "options": [
      "NaOH",
      "H₂O",
      "O₂",
      "HCl"
     ],
     "correct": 0,
     "explain": "FeCl₂ + 2NaOH → Fe(OH)₂↓ + 2NaCl — зеленоватый осадок."
    },
    {
     "prompt": "Шаг 3. Fe(OH)₂ → Fe(OH)₃. Что нужно?",
     "options": [
      "Кислород воздуха и вода",
      "HCl",
      "NaOH",
      "H₂"
     ],
     "correct": 0,
     "explain": "Осадок быстро буреет на воздухе: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃."
    }
   ]
  },
  {
   "id": "path_ege_03",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "N₂ → NH₃ → NO → NO₂",
   "intro": "N₂ → NH₃ → NO → NO₂",
   "steps": [
    {
     "prompt": "Шаг 1. N₂ → NH₃. Что нужно?",
     "options": [
      "H₂, катализатор, давление и нагрев",
      "O₂",
      "H₂O",
      "HCl"
     ],
     "correct": 0,
     "explain": "Процесс Габера: N₂ + 3H₂ ⇄ 2NH₃ (Fe-катализатор, 300–500 °C)."
    },
    {
     "prompt": "Шаг 2. NH₃ → NO. Какой реагент?",
     "options": [
      "O₂ с катализатором, ~500 °C",
      "H₂O",
      "H₂",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Каталитическое окисление аммиака: 4NH₃ + 5O₂ → 4NO + 6H₂O."
    },
    {
     "prompt": "Шаг 3. NO → NO₂. Что добавить?",
     "options": [
      "O₂",
      "H₂O",
      "H₂",
      "NaOH"
     ],
     "correct": 0,
     "explain": "NO легко окисляется на воздухе: 2NO + O₂ → 2NO₂."
    }
   ]
  },
  {
   "id": "path_ege_04",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "FeS₂ → SO₂ → SO₃ → H₂SO₄",
   "intro": "FeS₂ → SO₂ → SO₃ → H₂SO₄",
   "steps": [
    {
     "prompt": "Шаг 1. FeS₂ → SO₂. Что делают?",
     "options": [
      "Обжиг в кислороде",
      "Растворяют в воде",
      "Добавляют HCl",
      "Добавляют NaOH"
     ],
     "correct": 0,
     "explain": "Пирит обжигают: 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂."
    },
    {
     "prompt": "Шаг 2. SO₂ → SO₃. Что нужно?",
     "options": [
      "O₂ и катализатор V₂O₅",
      "H₂O",
      "H₂",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Вторая стадия контактного процесса — окисление с катализатором."
    },
    {
     "prompt": "Шаг 3. SO₃ → H₂SO₄. Какой реагент?",
     "options": [
      "H₂O",
      "O₂",
      "HCl",
      "Na₂SO₄"
     ],
     "correct": 0,
     "explain": "SO₃ + H₂O → H₂SO₄; на практике растворяют в олеуме."
    }
   ]
  },
  {
   "id": "path_ege_05",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "Ca₃(PO₄)₂ → P → P₂O₅ → H₃PO₄",
   "intro": "Ca₃(PO₄)₂ → P → P₂O₅ → H₃PO₄",
   "steps": [
    {
     "prompt": "Шаг 1. Ca₃(PO₄)₂ → P. Что нужно?",
     "options": [
      "Уголь и песок при нагревании",
      "H₂",
      "O₂",
      "HCl"
     ],
     "correct": 0,
     "explain": "Фосфор получают восстановлением углём: Ca₃(PO₄)₂ + 5C + 3SiO₂ → 2P + 5CO + 3CaSiO₃."
    },
    {
     "prompt": "Шаг 2. P → P₂O₅. Что добавить?",
     "options": [
      "Избыток O₂",
      "H₂O",
      "NaOH",
      "H₂"
     ],
     "correct": 0,
     "explain": "Горение фосфора: 4P + 5O₂ → 2P₂O₅."
    },
    {
     "prompt": "Шаг 3. P₂O₅ → H₃PO₄. Какой реагент?",
     "options": [
      "H₂O",
      "O₂",
      "HCl",
      "NaOH"
     ],
     "correct": 0,
     "explain": "P₂O₅ + 3H₂O → 2H₃PO₄."
    }
   ]
  },
  {
   "id": "path_ege_06",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "S → H₂S → SO₂ → S",
   "intro": "S → H₂S → SO₂ → S",
   "steps": [
    {
     "prompt": "Шаг 1. S → H₂S. Что нужно?",
     "options": [
      "H₂ при нагревании",
      "O₂",
      "H₂O",
      "HCl"
     ],
     "correct": 0,
     "explain": "Водород присоединяется к сере: H₂ + S → H₂S."
    },
    {
     "prompt": "Шаг 2. H₂S → SO₂. Какой реагент?",
     "options": [
      "Избыток O₂",
      "H₂O",
      "NaOH",
      "H₂"
     ],
     "correct": 0,
     "explain": "Полное окисление: 2H₂S + 3O₂ → 2SO₂ + 2H₂O."
    },
    {
     "prompt": "Шаг 3. SO₂ → S. Что добавить?",
     "options": [
      "H₂S",
      "O₂",
      "H₂O",
      "HCl"
     ],
     "correct": 0,
     "explain": "Сероводород восстанавливает сернистый газ: SO₂ + 2H₂S → 3S↓ + 2H₂O."
    }
   ]
  },
  {
   "id": "path_ege_07",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "Cu → Cu(NO₃)₂ → CuO → Cu",
   "intro": "Cu → Cu(NO₃)₂ → CuO → Cu",
   "steps": [
    {
     "prompt": "Шаг 1. Cu → Cu(NO₃)₂. Какой реагент?",
     "options": [
      "Разбавленная HNO₃",
      "HCl",
      "Разбавленная H₂SO₄",
      "H₂O"
     ],
     "correct": 0,
     "explain": "Медь реагирует с азотной кислотой: 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O."
    },
    {
     "prompt": "Шаг 2. Cu(NO₃)₂ → CuO. Что делают?",
     "options": [
      "Прокаливают",
      "Добавляют NaOH",
      "Растворяют в воде",
      "Окисляют кислородом"
     ],
     "correct": 0,
     "explain": "Нитраты при прокаливании разлагаются: 2Cu(NO₃)₂ → 2CuO + 4NO₂ + O₂."
    },
    {
     "prompt": "Шаг 3. CuO → Cu. Что добавить?",
     "options": [
      "H₂",
      "H₂O",
      "O₂",
      "NaOH"
     ],
     "correct": 0,
     "explain": "Восстановление: CuO + H₂ → Cu + H₂O."
    }
   ]
  },
  {
   "id": "path_ege_08",
   "level": "ege",
   "topic": "Цепочка превращений",
   "label": "SiO₂ → Si → Na₂SiO₃ → H₂SiO₃",
   "intro": "SiO₂ → Si → Na₂SiO₃ → H₂SiO₃",
   "steps": [
    {
     "prompt": "Шаг 1. SiO₂ → Si. Что нужно?",
     "options": [
      "Магний или уголь при нагревании",
      "H₂",
      "O₂",
      "H₂O"
     ],
     "correct": 0,
     "explain": "Кремний получают восстановлением: SiO₂ + 2Mg → Si + 2MgO."
    },
    {
     "prompt": "Шаг 2. Si → Na₂SiO₃. Какой реагент?",
     "options": [
      "Раствор NaOH",
      "HCl",
      "H₂O",
      "O₂"
     ],
     "correct": 0,
     "explain": "Кремний растворяется в щёлочи: Si + 2NaOH + H₂O → Na₂SiO₃ + 2H₂↑."
    },
    {
     "prompt": "Шаг 3. Na₂SiO₃ → H₂SiO₃. Что добавить?",
     "options": [
      "HCl",
      "NaOH",
      "O₂",
      "H₂O"
     ],
     "correct": 0,
     "explain": "Кислота вытесняет кремниевую кислоту: Na₂SiO₃ + 2HCl → H₂SiO₃↓ + 2NaCl."
    }
   ]
  }
 ],
 "brandMark": "▸",
 "brandSub": "Тренажёр 16",
 "eyebrow": "цепочки · реагенты · превращения",
 "heroTitle": "Проведите цепочку <em>до конца</em>",
 "heroText": "A → B → C → D: на каждом шаге выбираем реагент и вспоминаем свойства веществ. Так цепочки из второй части ЕГЭ перестают пугать.",
 "heroStamp": "Цепочка",
 "rulesTitle": "Как играть в «Путь превращений»",
 "rulesIntro": "В карточке — цепочка из трёх превращений. Идём по шагам.",
 "rules": [
  {
   "b": "1. Смотрите на пару",
   "d": "Что превращается в что: класс вещества подсказывает тип реакции."
  },
  {
   "b": "2. Выбирайте реагент",
   "d": "Из четырёх вариантов только один приведёт к нужному продукту."
  },
  {
   "b": "3. Запоминайте шаблон",
   "d": "Основный оксид + кислота, металл + кислота, соль + щёлочь — самые частые ходы."
  }
 ],
 "rulesNote": "Шесть цепочек в раунде, по три шага каждая. Ошибки попадают в «Мои ошибки».",
 "modeTitle": "Режим «Цепочка»",
 "modeSubtitle": "три шага · выбор реагента",
 "levels": [
  {
   "key": "oge",
   "number": "01",
   "title": "ОГЭ",
   "subtitle": "Простые цепочки металлов и неметаллов: оксиды, кислоты, соли.",
   "topics": [
    "металлы",
    "оксиды",
    "кислоты",
    "соли"
   ]
  },
  {
   "key": "ege",
   "number": "02",
   "title": "ЕГЭ",
   "subtitle": "Цепочки с катализом, обжигом, железом и азотом.",
   "topics": [
    "катализ",
    "Габер",
    "обжиг",
    "железо"
   ]
  }
 ]
};
