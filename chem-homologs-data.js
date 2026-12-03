// Данные тренажёра «Гомологи или нет». Собирается скриптом tools/gen_quiz_games.py.
window.CHEM_QUIZ_CONFIG = {
 "slug": "chem-homologs",
 "title": "Гомологи или нет",
 "mode": "binary",
 "roundSize": 10,
 "startLabel": "Начать раунд",
 "items": [
  {
   "id": "hm_c_01",
   "level": "org10",
   "topic": "Алканы",
   "label": "CH₄ (метан) и C₂H₆ (этан)",
   "a": {
    "formula": "CH₄",
    "name": "метан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₂H₆",
    "name": "этан",
    "klass": "алкан"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Оба алканы CₙH₂ₙ₊₂, различаются на одну группу CH₂ — это соседи в гомологическом ряду."
  },
  {
   "id": "hm_c_02",
   "level": "org10",
   "topic": "Алкены",
   "label": "C₂H₄ (этен) и C₃H₆ (пропен)",
   "a": {
    "formula": "C₂H₄",
    "name": "этен",
    "klass": "алкен"
   },
   "b": {
    "formula": "C₃H₆",
    "name": "пропен",
    "klass": "алкен"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Оба алкены CₙH₂ₙ с одной двойной связью, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_03",
   "level": "org10",
   "topic": "Разные классы",
   "label": "C₃H₈ (пропан) и C₄H₈ (бутен)",
   "a": {
    "formula": "C₃H₈",
    "name": "пропан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₄H₈",
    "name": "бутен",
    "klass": "алкен"
   },
   "homologous": false,
   "difference": null,
   "explain": "Разные классы (алкан и алкен) и разные общие формулы — гомологами быть не могут."
  },
  {
   "id": "hm_c_04",
   "level": "org10",
   "topic": "Алканы",
   "label": "C₄H₁₀ (бутан) и C₅H₁₂ (пентан)",
   "a": {
    "formula": "C₄H₁₀",
    "name": "бутан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₅H₁₂",
    "name": "пентан",
    "klass": "алкан"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алканы, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_05",
   "level": "org10",
   "topic": "Алкины",
   "label": "C₅H₈ (пентин) и C₆H₁₀ (гексин)",
   "a": {
    "formula": "C₅H₈",
    "name": "пентин",
    "klass": "алкин"
   },
   "b": {
    "formula": "C₆H₁₀",
    "name": "гексин",
    "klass": "алкин"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алкины CₙH₂ₙ₋₂ с тройной связью, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_06",
   "level": "org10",
   "topic": "Арены",
   "label": "C₆H₆ (бензол) и C₇H₈ (толуол)",
   "a": {
    "formula": "C₆H₆",
    "name": "бензол",
    "klass": "арен"
   },
   "b": {
    "formula": "C₇H₈",
    "name": "толуол",
    "klass": "арен"
   },
   "homologous": false,
   "difference": null,
   "explain": "По вашей таблице — нет: бензол это ароматический углеводород без боковой цепи, толуол — его производное, и гомологический ряд начинается с толуола и далее."
  },
  {
   "id": "hm_c_07",
   "level": "org10",
   "topic": "Разные классы",
   "label": "C₃H₆ (пропен) и C₄H₁₀ (бутан)",
   "a": {
    "formula": "C₃H₆",
    "name": "пропен",
    "klass": "алкен"
   },
   "b": {
    "formula": "C₄H₁₀",
    "name": "бутан",
    "klass": "алкан"
   },
   "homologous": false,
   "difference": null,
   "explain": "Разные классы (алкен и алкан), разные общие формулы — не гомологи."
  },
  {
   "id": "hm_c_08",
   "level": "org10",
   "topic": "Алканы",
   "label": "C₇H₁₆ (гептан) и C₈H₁₈ (октан)",
   "a": {
    "formula": "C₇H₁₆",
    "name": "гептан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₈H₁₈",
    "name": "октан",
    "klass": "алкан"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алканы, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_09",
   "level": "org10",
   "topic": "Алкины",
   "label": "C₂H₂ (ацетилен) и C₃H₄ (пропин)",
   "a": {
    "formula": "C₂H₂",
    "name": "ацетилен",
    "klass": "алкин"
   },
   "b": {
    "formula": "C₃H₄",
    "name": "пропин",
    "klass": "алкин"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Первые члены ряда алкинов, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_10",
   "level": "org10",
   "topic": "Алкены",
   "label": "C₄H₈ (бутен) и C₅H₁₀ (пентен)",
   "a": {
    "formula": "C₄H₈",
    "name": "бутен",
    "klass": "алкен"
   },
   "b": {
    "formula": "C₅H₁₀",
    "name": "пентен",
    "klass": "алкен"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алкены, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_11",
   "level": "org10",
   "topic": "Разные классы",
   "label": "C₆H₁₄ (гексан) и C₇H₁₂ (гептин)",
   "a": {
    "formula": "C₆H₁₄",
    "name": "гексан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₇H₁₂",
    "name": "гептин",
    "klass": "алкин"
   },
   "homologous": false,
   "difference": null,
   "explain": "Разные классы (алкан и алкин): общие формулы CₙH₂ₙ₊₂ и CₙH₂ₙ₋₂ не совпадают."
  },
  {
   "id": "hm_c_12",
   "level": "org10",
   "topic": "Алкены",
   "label": "C₈H₁₆ (октен) и C₉H₁₈ (нонен)",
   "a": {
    "formula": "C₈H₁₆",
    "name": "октен",
    "klass": "алкен"
   },
   "b": {
    "formula": "C₉H₁₈",
    "name": "нонен",
    "klass": "алкен"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алкены, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_13",
   "level": "org10",
   "topic": "Алканы",
   "label": "C₉H₂₀ (нонан) и C₁₀H₂₂ (декан)",
   "a": {
    "formula": "C₉H₂₀",
    "name": "нонан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₁₀H₂₂",
    "name": "декан",
    "klass": "алкан"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алканы, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_14",
   "level": "org10",
   "topic": "Алкины",
   "label": "C₃H₄ (пропин) и C₄H₆ (бутин)",
   "a": {
    "formula": "C₃H₄",
    "name": "пропин",
    "klass": "алкин"
   },
   "b": {
    "formula": "C₄H₆",
    "name": "бутин",
    "klass": "алкин"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алкины, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_15",
   "level": "org10",
   "topic": "Ловушка",
   "label": "C₅H₁₂ (пентан) и C₅H₁₀ (пентен)",
   "a": {
    "formula": "C₅H₁₂",
    "name": "пентан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₅H₁₀",
    "name": "пентен",
    "klass": "алкен"
   },
   "homologous": false,
   "difference": null,
   "explain": "Разные классы, и состав отличается на H₂: пентан C₅H₁₂, пентен C₅H₁₀. Это не изомеры и не гомологи."
  },
  {
   "id": "hm_c_16",
   "level": "org10",
   "topic": "Циклоалканы",
   "label": "C₆H₁₂ (циклогексан) и C₇H₁₄ (метилциклогексан)",
   "a": {
    "formula": "C₆H₁₂",
    "name": "циклогексан",
    "klass": "циклоалкан"
   },
   "b": {
    "formula": "C₇H₁₄",
    "name": "метилциклогексан",
    "klass": "циклоалкан"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Циклоалканы, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_17",
   "level": "org10",
   "topic": "Диены",
   "label": "C₄H₆ (бутадиен) и C₅H₈ (пентадиен)",
   "a": {
    "formula": "C₄H₆",
    "name": "бутадиен",
    "klass": "диен"
   },
   "b": {
    "formula": "C₅H₈",
    "name": "пентадиен",
    "klass": "диен"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Диены CₙH₂ₙ₋₂, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_18",
   "level": "org10",
   "topic": "Арены",
   "label": "C₇H₈ (толуол) и C₈H₁₀ (этилбензол)",
   "a": {
    "formula": "C₇H₈",
    "name": "толуол",
    "klass": "арен"
   },
   "b": {
    "formula": "C₈H₁₀",
    "name": "этилбензол",
    "klass": "арен"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Ароматические углеводороды, разница CH₂ — гомологи."
  },
  {
   "id": "hm_c_19",
   "level": "org10",
   "topic": "Ловушка",
   "label": "C₈H₁₈ (октан) и C₈H₁₆ (октен)",
   "a": {
    "formula": "C₈H₁₈",
    "name": "октан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₈H₁₆",
    "name": "октен",
    "klass": "алкен"
   },
   "homologous": false,
   "difference": null,
   "explain": "Одинаковое число атомов углерода, но разные классы (алкан и алкен) и состав отличается на H₂ — не гомологи."
  },
  {
   "id": "hm_c_20",
   "level": "org10",
   "topic": "Алканы",
   "label": "C₁₀H₂₂ (декан) и C₁₁H₂₄ (ундекан)",
   "a": {
    "formula": "C₁₀H₂₂",
    "name": "декан",
    "klass": "алкан"
   },
   "b": {
    "formula": "C₁₁H₂₄",
    "name": "ундекан",
    "klass": "алкан"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Алканы, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_01",
   "level": "oxy",
   "topic": "Спирты",
   "label": "CH₃OH (метанол) и C₂H₅OH (этанол)",
   "a": {
    "formula": "CH₃OH",
    "name": "метанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "C₂H₅OH",
    "name": "этанол",
    "klass": "спирт"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Одноатомные спирты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_02",
   "level": "oxy",
   "topic": "Спирты",
   "label": "C₂H₅OH (этанол) и C₃H₇OH (пропанол)",
   "a": {
    "formula": "C₂H₅OH",
    "name": "этанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "C₃H₇OH",
    "name": "пропанол",
    "klass": "спирт"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Одноатомные спирты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_03",
   "level": "oxy",
   "topic": "Карбоновые кислоты",
   "label": "CH₃COOH (уксусная кислота) и C₂H₅COOH (пропионовая кислота)",
   "a": {
    "formula": "CH₃COOH",
    "name": "уксусная кислота",
    "klass": "кислота"
   },
   "b": {
    "formula": "C₂H₅COOH",
    "name": "пропионовая кислота",
    "klass": "кислота"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Карбоновые кислоты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_04",
   "level": "oxy",
   "topic": "Карбоновые кислоты",
   "label": "HCOOH (муравьиная кислота) и CH₃COOH (уксусная кислота)",
   "a": {
    "formula": "HCOOH",
    "name": "муравьиная кислота",
    "klass": "кислота"
   },
   "b": {
    "formula": "CH₃COOH",
    "name": "уксусная кислота",
    "klass": "кислота"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Карбоновые кислоты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_05",
   "level": "oxy",
   "topic": "Альдегиды",
   "label": "CH₃CHO (ацетальдегид) и C₂H₅CHO (пропаналь)",
   "a": {
    "formula": "CH₃CHO",
    "name": "ацетальдегид",
    "klass": "альдегид"
   },
   "b": {
    "formula": "C₂H₅CHO",
    "name": "пропаналь",
    "klass": "альдегид"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Альдегиды, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_06",
   "level": "oxy",
   "topic": "Кетоны",
   "label": "CH₃COCH₃ (ацетон) и C₂H₅COCH₃ (бутанон)",
   "a": {
    "formula": "CH₃COCH₃",
    "name": "ацетон",
    "klass": "кетон"
   },
   "b": {
    "formula": "C₂H₅COCH₃",
    "name": "бутанон",
    "klass": "кетон"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Кетоны, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_07",
   "level": "oxy",
   "topic": "Разные классы",
   "label": "CH₃OH (метанол) и CH₃COOH (уксусная кислота)",
   "a": {
    "formula": "CH₃OH",
    "name": "метанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "CH₃COOH",
    "name": "уксусная кислота",
    "klass": "кислота"
   },
   "homologous": false,
   "difference": null,
   "explain": "Разные классы (спирт и карбоновая кислота) — не гомологи."
  },
  {
   "id": "hm_o_08",
   "level": "oxy",
   "topic": "Спирты",
   "label": "C₃H₇OH (пропанол) и C₄H₉OH (бутанол)",
   "a": {
    "formula": "C₃H₇OH",
    "name": "пропанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "C₄H₉OH",
    "name": "бутанол",
    "klass": "спирт"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Одноатомные спирты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_09",
   "level": "oxy",
   "topic": "Карбоновые кислоты",
   "label": "C₄H₉COOH (масляная кислота) и C₅H₁₁COOH (валериановая кислота)",
   "a": {
    "formula": "C₄H₉COOH",
    "name": "масляная кислота",
    "klass": "кислота"
   },
   "b": {
    "formula": "C₅H₁₁COOH",
    "name": "валериановая кислота",
    "klass": "кислота"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Карбоновые кислоты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_10",
   "level": "oxy",
   "topic": "Простые эфиры",
   "label": "CH₃OCH₃ (диметиловый эфир) и C₂H₅OCH₃ (метилэтиловый эфир)",
   "a": {
    "formula": "CH₃OCH₃",
    "name": "диметиловый эфир",
    "klass": "простой эфир"
   },
   "b": {
    "formula": "C₂H₅OCH₃",
    "name": "метилэтиловый эфир",
    "klass": "простой эфир"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Простые эфиры, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_11",
   "level": "oxy",
   "topic": "Сложные эфиры",
   "label": "CH₃COOCH₃ (метилацетат) и CH₃COOC₂H₅ (этилацетат)",
   "a": {
    "formula": "CH₃COOCH₃",
    "name": "метилацетат",
    "klass": "сложный эфир"
   },
   "b": {
    "formula": "CH₃COOC₂H₅",
    "name": "этилацетат",
    "klass": "сложный эфир"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Сложные эфиры, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_12",
   "level": "oxy",
   "topic": "Ловушка",
   "label": "C₂H₅OH (этанол) и CH₃OCH₃ (диметиловый эфир)",
   "a": {
    "formula": "C₂H₅OH",
    "name": "этанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "CH₃OCH₃",
    "name": "диметиловый эфир",
    "klass": "простой эфир"
   },
   "homologous": false,
   "difference": null,
   "explain": "У обоих состав C₂H₆O, но разные классы: это изомеры, а не гомологи."
  },
  {
   "id": "hm_o_13",
   "level": "oxy",
   "topic": "Альдегиды",
   "label": "C₃H₇CHO (бутаналь) и C₄H₉CHO (пентаналь)",
   "a": {
    "formula": "C₃H₇CHO",
    "name": "бутаналь",
    "klass": "альдегид"
   },
   "b": {
    "formula": "C₄H₉CHO",
    "name": "пентаналь",
    "klass": "альдегид"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Альдегиды, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_14",
   "level": "oxy",
   "topic": "Спирты",
   "label": "C₅H₁₁OH (пентанол) и C₆H₁₃OH (гексанол)",
   "a": {
    "formula": "C₅H₁₁OH",
    "name": "пентанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "C₆H₁₃OH",
    "name": "гексанол",
    "klass": "спирт"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Одноатомные спирты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_15",
   "level": "oxy",
   "topic": "Разные классы",
   "label": "CH₃COCH₃ (ацетон) и CH₃CHO (ацетальдегид)",
   "a": {
    "formula": "CH₃COCH₃",
    "name": "ацетон",
    "klass": "кетон"
   },
   "b": {
    "formula": "CH₃CHO",
    "name": "ацетальдегид",
    "klass": "альдегид"
   },
   "homologous": false,
   "difference": null,
   "explain": "Разные классы (кетон и альдегид) — не гомологи."
  },
  {
   "id": "hm_o_16",
   "level": "oxy",
   "topic": "Сложные эфиры",
   "label": "HCOOCH₃ (метилформиат) и HCOOC₂H₅ (этилформиат)",
   "a": {
    "formula": "HCOOCH₃",
    "name": "метилформиат",
    "klass": "сложный эфир"
   },
   "b": {
    "formula": "HCOOC₂H₅",
    "name": "этилформиат",
    "klass": "сложный эфир"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Сложные эфиры, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_17",
   "level": "oxy",
   "topic": "Спирты",
   "label": "C₇H₁₅OH (гептанол) и C₈H₁₇OH (октанол)",
   "a": {
    "formula": "C₇H₁₅OH",
    "name": "гептанол",
    "klass": "спирт"
   },
   "b": {
    "formula": "C₈H₁₇OH",
    "name": "октанол",
    "klass": "спирт"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Одноатомные спирты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_18",
   "level": "oxy",
   "topic": "Карбоновые кислоты",
   "label": "C₆H₁₃COOH (энантовая кислота) и C₇H₁₅COOH (каприловая кислота)",
   "a": {
    "formula": "C₆H₁₃COOH",
    "name": "энантовая кислота",
    "klass": "кислота"
   },
   "b": {
    "formula": "C₇H₁₅COOH",
    "name": "каприловая кислота",
    "klass": "кислота"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Карбоновые кислоты, разница CH₂ — гомологи."
  },
  {
   "id": "hm_o_19",
   "level": "oxy",
   "topic": "Ловушка",
   "label": "CH₃CH₂CH₂OH (пропанол-1) и CH₃CH(OH)CH₃ (пропанол-2)",
   "a": {
    "formula": "CH₃CH₂CH₂OH",
    "name": "пропанол-1",
    "klass": "спирт"
   },
   "b": {
    "formula": "CH₃CH(OH)CH₃",
    "name": "пропанол-2",
    "klass": "спирт"
   },
   "homologous": false,
   "difference": null,
   "explain": "Одинаковый состав C₃H₈O и один класс, но это изомеры (разное положение группы OH) — не гомологи."
  },
  {
   "id": "hm_o_20",
   "level": "oxy",
   "topic": "Альдегиды",
   "label": "C₈H₁₇CHO (нонаналь) и C₉H₁₉CHO (деканаль)",
   "a": {
    "formula": "C₈H₁₇CHO",
    "name": "нонаналь",
    "klass": "альдегид"
   },
   "b": {
    "formula": "C₉H₁₉CHO",
    "name": "деканаль",
    "klass": "альдегид"
   },
   "homologous": true,
   "difference": "CH₂",
   "explain": "Альдегиды, разница CH₂ — гомологи."
  }
 ],
 "brandMark": "≈",
 "brandSub": "Тренажёр 18",
 "eyebrow": "две формулы · один вопрос · разбор",
 "heroTitle": "Гомологи <em>или нет?</em>",
 "heroText": "На экране две формулы с названиями. Ответьте одним нажатием: гомологи это или нет. После ответа — короткое объяснение, на чём именно сходятся или расходятся вещества.",
 "heroStamp": "10 класс",
 "heroStampClass": "stamp10",
 "modePill": "Да / Нет",
 "unitNoun": [
  "пара",
  "пары",
  "пар"
 ],
 "rulesTitle": "Как играть в «Гомологи или нет»",
 "rulesIntro": "Гомологи — вещества одного класса, сходные по строению и отличающиеся на одну или несколько групп CH₂.",
 "rules": [
  {
   "b": "1. Посмотрите на обе формулы",
   "d": "Под формулой подписано название и класс вещества."
  },
  {
   "b": "2. Нажмите «Гомологи» или «Не гомологи»",
   "d": "С клавиатуры работают клавиши 1 и 2 — на ноутбуке это быстрее."
  },
  {
   "b": "3. Прочитайте разбор",
   "d": "Объяснение показывает, что именно отличает пару: CH₂, другой класс или одинаковый состав (изомеры)."
  }
 ],
 "rulesNote": "Раунд — десять пар. Ошибки попадают в «Мои ошибки», результат сохраняется в кабинете.",
 "modeTitle": "Режим «Да / Нет»",
 "modeSubtitle": "две формулы · два ответа · без таймера",
 "taskTopic": "Пара веществ",
 "taskPrompt": "Гомологи или нет?",
 "levels": [
  {
   "key": "org10",
   "number": "01",
   "title": "Углеводороды",
   "exam": "10 класс",
   "subtitle": "20 пар: алканы, алкены, алкины, диены, циклоалканы, арены и ловушки с изомерами.",
   "topics": [
    "алканы",
    "алкены",
    "алкины",
    "арены",
    "диены"
   ]
  },
  {
   "key": "oxy",
   "number": "02",
   "title": "Кислородсодержащие",
   "exam": "10 класс",
   "subtitle": "20 пар: спирты, альдегиды, кетоны, карбоновые кислоты, простые и сложные эфиры.",
   "topics": [
    "спирты",
    "альдегиды",
    "кетоны",
    "кислоты",
    "эфиры"
   ]
  }
 ]
};
