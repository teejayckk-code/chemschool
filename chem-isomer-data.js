window.CHEM_ISOMER_DATA = [
  {
    "id": "iso_org_01",
    "level": "org10",
    "mode": "find",
    "topic": "Алканы",
    "prompt": "Какое вещество является изомером бутана C₄H₁₀?",
    "answer": "methylpropane",
    "choices": [
      {
        "id": "methylpropane",
        "label": "2-метилпропан"
      },
      {
        "id": "butanol",
        "label": "бутан-1-ол"
      },
      {
        "id": "propane",
        "label": "пропан"
      }
    ],
    "explanation": "У бутана и 2-метилпропана одна формула C₄H₁₀, но разное строение углеродного скелета."
  },
  {
    "id": "iso_org_02",
    "level": "org10",
    "mode": "find",
    "topic": "Карбонильные соединения",
    "prompt": "Найдите изомер с формулой C₃H₆O среди вариантов.",
    "answer": "propanal",
    "choices": [
      {
        "id": "propanal",
        "label": "пропаналь CH₃CH₂CHO"
      },
      {
        "id": "propanol",
        "label": "пропан-1-ол"
      },
      {
        "id": "propene",
        "label": "пропен CH₃CH=CH₂"
      }
    ],
    "explanation": "Пропаналь и пропанон имеют формулу C₃H₆O; спирт и алкен имеют другие формулы."
  },
  {
    "id": "iso_org_03",
    "level": "org10",
    "mode": "type",
    "topic": "Спирты",
    "prompt": "Какой тип изомерии наблюдается у бутан-1-ола и бутан-2-ола?",
    "answer": "position",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения функциональной группы"
      },
      {
        "id": "interclass",
        "label": "межклассовая"
      }
    ],
    "explanation": "Гидроксильная группа находится у разных атомов углерода одной цепи: это изомерия положения.",
    "left": "бутан-1-ол",
    "right": "бутан-2-ол"
  },
  {
    "id": "iso_org_04",
    "level": "org10",
    "mode": "type",
    "topic": "Простые эфиры",
    "prompt": "Этанол и диметиловый эфир имеют одну формулу C₂H₆O. Какой это тип изомерии?",
    "answer": "interclass",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "interclass",
        "label": "межклассовая"
      }
    ],
    "explanation": "Это межклассовая изомерия: спирт и простой эфир относятся к разным классам.",
    "left": "этанол",
    "right": "диметиловый эфир"
  },
  {
    "id": "iso_org_05",
    "level": "org10",
    "mode": "formula",
    "topic": "Алканы",
    "prompt": "Выберите структурную формулу изомера C₅H₁₂.",
    "answer": "methylbutane",
    "choices": [
      {
        "id": "methylbutane",
        "label": "CH₃–CH(CH₃)–CH₂–CH₃"
      },
      {
        "id": "pentene",
        "label": "CH₂=CH–CH₂–CH₂–CH₃"
      },
      {
        "id": "cyclopentane",
        "label": "циклопентан"
      }
    ],
    "explanation": "2-метилбутан имеет пять атомов углерода и только одинарные связи, поэтому его формула C₅H₁₂."
  },
  {
    "id": "iso_org_06",
    "level": "org10",
    "mode": "find",
    "topic": "Циклоалканы и алкены",
    "prompt": "Какое вещество из списка изомерно бутену C₄H₈?",
    "answer": "cyclobutane",
    "choices": [
      {
        "id": "cyclobutane",
        "label": "циклобутан"
      },
      {
        "id": "butane",
        "label": "бутан"
      },
      {
        "id": "butyne",
        "label": "бутин-1"
      }
    ],
    "explanation": "Циклобутан и бутен имеют общую формулу C₄H₈: одно кольцо и одна двойная связь дают одинаковую степень ненасыщенности."
  },
  {
    "id": "iso_org_07",
    "level": "org10",
    "mode": "type",
    "topic": "Алкены",
    "prompt": "Цис-бут-2-ен и транс-бут-2-ен — это…",
    "answer": "geometric",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "geometric",
        "label": "геометрическая"
      }
    ],
    "explanation": "Разное взаимное расположение заместителей у двойной связи — геометрическая изомерия.",
    "left": "цис-бут-2-ен",
    "right": "транс-бут-2-ен"
  },
  {
    "id": "iso_org_08",
    "level": "org10",
    "mode": "find",
    "topic": "Карбоновые кислоты и эфиры",
    "prompt": "Найдите изомер пропановой кислоты C₃H₆O₂.",
    "answer": "methylacetate",
    "choices": [
      {
        "id": "methylacetate",
        "label": "метилацетат CH₃COOCH₃"
      },
      {
        "id": "ethanol",
        "label": "этанол"
      },
      {
        "id": "acetone",
        "label": "пропанон"
      }
    ],
    "explanation": "Метилацетат — сложный эфир с той же формулой C₃H₆O₂, что и пропановая кислота."
  },
  {
    "id": "iso_org_09",
    "level": "org10",
    "mode": "formula",
    "topic": "Карбонильные соединения",
    "prompt": "Какая формула соответствует бутан-2-ону C₄H₈O?",
    "answer": "butanone",
    "choices": [
      {
        "id": "butanone",
        "label": "CH₃–CO–CH₂–CH₃"
      },
      {
        "id": "butanol",
        "label": "CH₃–CH₂–CH₂–CH₂OH"
      },
      {
        "id": "butadiene",
        "label": "CH₂=CH–CH=CH₂"
      }
    ],
    "explanation": "Бутан-2-он содержит карбонильную группу и имеет молекулярную формулу C₄H₈O."
  },
  {
    "id": "iso_org_10",
    "level": "org10",
    "mode": "type",
    "topic": "Алканы",
    "prompt": "Пентан и 2-метилбутан — какой тип изомерии?",
    "answer": "skeletal",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "geometric",
        "label": "геометрическая"
      }
    ],
    "explanation": "Меняется разветвление углеродной цепи при сохранении формулы C₅H₁₂: это скелетная изомерия.",
    "left": "пентан",
    "right": "2-метилбутан"
  },
  {
    "id": "iso_org_11",
    "level": "org10",
    "mode": "find",
    "topic": "Простые эфиры",
    "prompt": "Какое вещество изомерно этанолу C₂H₆O?",
    "answer": "dimethylether",
    "choices": [
      {
        "id": "dimethylether",
        "label": "диметиловый эфир CH₃–O–CH₃"
      },
      {
        "id": "ethene",
        "label": "этен"
      },
      {
        "id": "aceticacid",
        "label": "уксусная кислота"
      }
    ],
    "explanation": "Этанол и диметиловый эфир имеют общую формулу C₂H₆O, но разные функциональные группы."
  },
  {
    "id": "iso_org_12",
    "level": "org10",
    "mode": "formula",
    "topic": "Спирты",
    "prompt": "Выберите изомер бутан-1-ола C₄H₁₀O.",
    "answer": "tertbutanol",
    "choices": [
      {
        "id": "tertbutanol",
        "label": "(CH₃)₃C–OH"
      },
      {
        "id": "butene",
        "label": "CH₂=CH–CH₂–CH₃"
      },
      {
        "id": "butanone",
        "label": "CH₃–CO–CH₂–CH₃"
      }
    ],
    "explanation": "Трет-бутанол и бутан-1-ол имеют формулу C₄H₁₀O и являются спиртами с разным строением скелета."
  },
  {
    "id": "iso_ege_01",
    "level": "ege",
    "mode": "find",
    "topic": "Арены",
    "prompt": "Какое вещество изомерно этилбензолу C₈H₁₀?",
    "answer": "xylene",
    "choices": [
      {
        "id": "xylene",
        "label": "о-ксилол (1,2-диметилбензол)"
      },
      {
        "id": "styrene",
        "label": "стирол C₆H₅CH=CH₂"
      },
      {
        "id": "phenol",
        "label": "фенол"
      }
    ],
    "explanation": "Этилбензол и ксилолы имеют общую формулу C₈H₁₀ и отличаются строением боковых заместителей."
  },
  {
    "id": "iso_ege_02",
    "level": "ege",
    "mode": "find",
    "topic": "Алкины и диены",
    "prompt": "Найдите изомер пропина C₃H₄.",
    "answer": "allene",
    "choices": [
      {
        "id": "allene",
        "label": "пропадиен CH₂=C=CH₂"
      },
      {
        "id": "propane",
        "label": "пропан"
      },
      {
        "id": "propene",
        "label": "пропен"
      }
    ],
    "explanation": "Пропин и пропадиен имеют формулу C₃H₄, но разные системы кратных связей."
  },
  {
    "id": "iso_ege_03",
    "level": "ege",
    "mode": "type",
    "topic": "Альдегиды и кетоны",
    "prompt": "Пропаналь и пропанон — это…",
    "answer": "interclass",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "interclass",
        "label": "межклассовая"
      }
    ],
    "explanation": "Альдегид и кетон относятся к разным классам карбонильных соединений, но имеют формулу C₃H₆O.",
    "left": "пропаналь",
    "right": "пропанон"
  },
  {
    "id": "iso_ege_04",
    "level": "ege",
    "mode": "type",
    "topic": "Алкены",
    "prompt": "Малеиновая и фумаровая кислоты демонстрируют…",
    "answer": "geometric",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетную"
      },
      {
        "id": "geometric",
        "label": "геометрическую"
      },
      {
        "id": "interclass",
        "label": "межклассовую"
      }
    ],
    "explanation": "Цис- и транс-расположение заместителей у двойной связи даёт геометрические изомеры.",
    "left": "малеиновая кислота",
    "right": "фумаровая кислота"
  },
  {
    "id": "iso_ege_05",
    "level": "ege",
    "mode": "type",
    "topic": "Углеводы",
    "prompt": "Глюкоза и фруктоза с формулой C₆H₁₂O₆ — это…",
    "answer": "interclass",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "interclass",
        "label": "межклассовая"
      }
    ],
    "explanation": "Глюкоза — альдегидоспирт, фруктоза — кетоспирт; это межклассовая изомерия.",
    "left": "глюкоза",
    "right": "фруктоза"
  },
  {
    "id": "iso_ege_06",
    "level": "ege",
    "mode": "formula",
    "topic": "Циклические соединения",
    "prompt": "Выберите циклоалкан, изомерный гексену C₆H₁₂.",
    "answer": "cyclohexane",
    "choices": [
      {
        "id": "cyclohexane",
        "label": "циклогексан"
      },
      {
        "id": "benzene",
        "label": "бензол"
      },
      {
        "id": "hexane",
        "label": "гексан"
      }
    ],
    "explanation": "Циклогексан имеет одну циклическую связь и формулу C₆H₁₂, как и ациклический алкен."
  },
  {
    "id": "iso_ege_07",
    "level": "ege",
    "mode": "find",
    "topic": "Сложные эфиры",
    "prompt": "Какое вещество изомерно бутановой кислоте C₄H₈O₂?",
    "answer": "ethylacetate",
    "choices": [
      {
        "id": "ethylacetate",
        "label": "этилацетат CH₃COOCH₂CH₃"
      },
      {
        "id": "ethylalcohol",
        "label": "этанол"
      },
      {
        "id": "butanal",
        "label": "бутаналь"
      }
    ],
    "explanation": "Бутановая кислота и этилацетат имеют формулу C₄H₈O₂ и относятся к разным классам."
  },
  {
    "id": "iso_ege_08",
    "level": "ege",
    "mode": "type",
    "topic": "Фенолы и спирты",
    "prompt": "Фенол и циклогексанол — это…",
    "answer": "interclass",
    "choices": [
      {
        "id": "skeletal",
        "label": "скелетная"
      },
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "interclass",
        "label": "межклассовая"
      }
    ],
    "explanation": "Фенол и спирт с циклическим скелетом имеют разные функциональные группы и относятся к разным классам.",
    "left": "фенол",
    "right": "циклогексанол"
  },
  {
    "id": "iso_ege_09",
    "level": "ege",
    "mode": "formula",
    "topic": "Алкадиены и циклоалкены",
    "prompt": "Какая формула соответствует циклобутену C₄H₆?",
    "answer": "cyclobutene",
    "choices": [
      {
        "id": "cyclobutene",
        "label": "циклобутен"
      },
      {
        "id": "butane",
        "label": "бутан"
      },
      {
        "id": "butanol",
        "label": "бутанол"
      }
    ],
    "explanation": "Циклобутен содержит цикл и двойную связь, поэтому его формула C₄H₆."
  },
  {
    "id": "iso_ege_10",
    "level": "ege",
    "mode": "type",
    "topic": "Галогенпроизводные",
    "prompt": "Цис- и транс-1,2-дихлорэтен — это…",
    "answer": "geometric",
    "choices": [
      {
        "id": "position",
        "label": "положения"
      },
      {
        "id": "geometric",
        "label": "геометрическая"
      },
      {
        "id": "skeletal",
        "label": "скелетная"
      }
    ],
    "explanation": "Различное расположение атомов хлора у двойной связи — геометрическая изомерия.",
    "left": "цис-1,2-дихлорэтен",
    "right": "транс-1,2-дихлорэтен"
  },
  {
    "id": "iso_ege_11",
    "level": "ege",
    "mode": "find",
    "topic": "Амины",
    "prompt": "Какое вещество изомерно пропиламину C₃H₉N?",
    "answer": "trimethylamine",
    "choices": [
      {
        "id": "trimethylamine",
        "label": "триметиламин (CH₃)₃N"
      },
      {
        "id": "propene",
        "label": "пропен"
      },
      {
        "id": "nitropropane",
        "label": "1-нитропропан"
      }
    ],
    "explanation": "Пропиламин и триметиламин имеют формулу C₃H₉N и являются аминами разного строения."
  },
  {
    "id": "iso_ege_12",
    "level": "ege",
    "mode": "formula",
    "topic": "Карбоновые кислоты",
    "prompt": "Выберите изомер молочной кислоты C₃H₆O₃.",
    "answer": "hydroxyacetone",
    "choices": [
      {
        "id": "hydroxyacetone",
        "label": "гидроксиацетон CH₃COCH₂OH"
      },
      {
        "id": "acetone",
        "label": "пропанон"
      },
      {
        "id": "propionic",
        "label": "пропановая кислота"
      }
    ],
    "explanation": "Молочная кислота и гидроксиацетон имеют формулу C₃H₆O₃, но различное расположение функциональных групп."
  },
  {
    "id": "iso_ege_14",
    "level": "ege",
    "mode": "type",
    "topic": "Проверка формулы",
    "prompt": "Этиламин C₂H₇N и нитроэтан C₂H₅NO₂ — это…",
    "answer": "not_isomers",
    "choices": [
      {
        "id": "interclass",
        "label": "межклассовая"
      },
      {
        "id": "not_isomers",
        "label": "не изомеры"
      },
      {
        "id": "position",
        "label": "положения"
      }
    ],
    "explanation": "У веществ разные молекулярные формулы, поэтому называть их изомерами нельзя.",
    "left": "этиламин C₂H₇N",
    "right": "нитроэтан C₂H₅NO₂"
  }
];
