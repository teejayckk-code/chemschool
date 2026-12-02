(function (root) {
  'use strict';

  // База расчётных задач по химии (без подсказок в полях ввода и подписях):
  // Уровень 'easy' — Лёгкий уровень (22 задачи)
  // Уровень 'medium' — Среднетяжёлый уровень (6 уникальных задач)
  const CHEM_PROBLEMS = [
    // ==================== 1. ЛЁГКИЙ УРОВЕНЬ (14 ЗАДАЧ) ====================
    {
      id: 'prob_easy_01',
      level: 'easy',
      num: 1,
      text: 'При разложении 504 г азотной кислоты были получены оксид азота(IV), кислород и вода. Вычислите объём кислорода (н. у.) и массу воды.',
      fields: [
        { key: 'v_o2', label: 'Объём кислорода (н. у.)', unit: 'л', answer: 44.8, min: 44.2, max: 45.4, placeholder: 'Введите число...' },
        { key: 'm_h2o', label: 'Масса воды', unit: 'г', answer: 72, min: 71.1, max: 72.9, placeholder: 'Введите число...' }
      ],
      equationHtml: '4HNO<sub>3</sub> &rarr; 4NO<sub>2</sub>&uarr; + O<sub>2</sub>&uarr; + 2H<sub>2</sub>O',
      solutionNote: 'n(HNO₃) = 504 / 63 = 8 моль. По уравнению n(O₂) = 8 / 4 = 2 моль, V(O₂) = 2 · 22,4 = 44,8 л; n(H₂O) = 8 / 2 = 4 моль, m(H₂O) = 4 · 18 = 72 г.'
    },
    {
      id: 'prob_easy_02',
      level: 'easy',
      num: 2,
      text: 'Какую массу сульфата калия нужно взять для того, чтобы получить 15 г сульфата бария по реакции с хлоридом бария?',
      fields: [
        { key: 'm_k2so4', label: 'Масса сульфата калия', unit: 'г', answer: 11.2, min: 11.0, max: 11.4, placeholder: 'Введите число...' }
      ],
      equationHtml: 'K<sub>2</sub>SO<sub>4</sub> + BaCl<sub>2</sub> &rarr; BaSO<sub>4</sub>&darr; + 2KCl',
      solutionNote: 'n(BaSO₄) = 15 / 233 ≈ 0,0644 моль. n(K₂SO₄) = n(BaSO₄), поэтому m(K₂SO₄) = 0,0644 · 174 = 11,2 г.'
    },
    {
      id: 'prob_easy_03',
      level: 'easy',
      num: 3,
      text: 'При прокаливании кусочка известняка (мела, мрамора) массой 140 г выделился углекислый газ и образовался оксид кальция. Вычислите объём газа (н. у.) и массу оксида кальция.',
      fields: [
        { key: 'v_co2', label: 'Объём выделившегося газа (н. у.)', unit: 'л', answer: 31.36, min: 31.0, max: 31.7, placeholder: 'Введите число...' },
        { key: 'm_cao', label: 'Масса оксида кальция', unit: 'г', answer: 78.4, min: 77.6, max: 79.2, placeholder: 'Введите число...' }
      ],
      equationHtml: 'CaCO<sub>3</sub> &rarr; CaO + CO<sub>2</sub>&uarr;',
      solutionNote: 'n(CaCO₃) = 140 / 100 = 1,4 моль. V(CO₂) = 1,4 · 22,4 = 31,36 л; m(CaO) = 1,4 · 56 = 78,4 г.'
    },
    {
      id: 'prob_easy_04',
      level: 'easy',
      num: 4,
      text: 'При растворении образца натрия в воде было получено 0,112 л водорода (н. у.) и гидроксид натрия. Определите, какую изначально массу натрия взяли для реакции.',
      fields: [
        { key: 'm_na', label: 'Масса натрия', unit: 'г', answer: 0.23, min: 0.225, max: 0.235, placeholder: 'Введите число...' }
      ],
      equationHtml: '2Na + 2H<sub>2</sub>O &rarr; 2NaOH + H<sub>2</sub>&uarr;',
      solutionNote: 'n(H₂) = 0,112 / 22,4 = 0,005 моль. По уравнению n(Na) = 2 · n(H₂) = 0,01 моль, m(Na) = 0,01 · 23 = 0,23 г.'
    },
    {
      id: 'prob_easy_05',
      level: 'easy',
      num: 5,
      text: 'При взаимодействии 300 г хлорида бария с избытком фосфата натрия в растворе был получен осадок. Вычислите его массу.',
      fields: [
        { key: 'm_ppt', label: 'Масса полученного осадка', unit: 'г', answer: 288.9, min: 288.0, max: 289.8, placeholder: 'Введите число...' }
      ],
      equationHtml: '3BaCl<sub>2</sub> + 2Na<sub>3</sub>PO<sub>4</sub> &rarr; Ba<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>&darr; + 6NaCl',
      solutionNote: 'n(BaCl₂) = 300 / 208 ≈ 1,442 моль. n(Ba₃(PO₄)₂) = n(BaCl₂) / 3 ≈ 0,4808 моль. m(Ba₃(PO₄)₂) = 0,4808 · 601 ≈ 288,9 г (при промежуточном округлении — 288,7 г).'
    },
    {
      id: 'prob_easy_06',
      level: 'easy',
      num: 6,
      text: 'При взаимодействии карбоната натрия с соляной кислотой было получено 61,6 л углекислого газа (н. у.). Вычислите массу исходной соляной кислоты (чистого вещества), а также массу соли, которая получилась в результате реакции.',
      fields: [
        { key: 'm_hcl', label: 'Масса исходной соляной кислоты', unit: 'г', answer: 200.75, min: 199.5, max: 202.0, placeholder: 'Введите число...' },
        { key: 'm_nacl', label: 'Масса полученной соли', unit: 'г', answer: 321.75, min: 320.0, max: 323.5, placeholder: 'Введите число...' }
      ],
      equationHtml: 'Na<sub>2</sub>CO<sub>3</sub> + 2HCl &rarr; 2NaCl + H<sub>2</sub>O + CO<sub>2</sub>&uarr;',
      solutionNote: 'n(CO₂) = 61,6 / 22,4 = 2,75 моль. n(HCl) = n(NaCl) = 2 · 2,75 = 5,5 моль. m(HCl) = 5,5 · 36,5 = 200,75 г; m(NaCl) = 5,5 · 58,5 = 321,75 г.'
    },
    {
      id: 'prob_easy_07',
      level: 'easy',
      num: 7,
      text: 'При взаимодействии азота с кислородом в электрическом разряде образуется оксид азота(II). Сколько литров азота потребуется, чтобы получить 100 л оксида азота(II) (при одинаковых условиях)?',
      fields: [
        { key: 'v_n2', label: 'Объём азота', unit: 'л', answer: 50, min: 49.5, max: 50.5, placeholder: 'Введите число...' }
      ],
      equationHtml: 'N<sub>2</sub> + O<sub>2</sub> &rarr; 2NO',
      solutionNote: 'По закону объёмных отношений газов V(N₂) = V(NO) / 2 = 100 / 2 = 50 л.'
    },
    {
      id: 'prob_easy_08',
      level: 'easy',
      num: 8,
      text: 'Чистое железо получают реакцией алюминия с железной окалиной. При этом образуются оксид алюминия и железо. Какую массу железной окалины (в кг) следует взять для того, чтобы получить 1 тонну (1000 кг) чистого железа?',
      fields: [
        { key: 'm_fe3o4', label: 'Масса железной окалины', unit: 'кг', answer: 1381, min: 1374, max: 1388, placeholder: 'Введите число...' }
      ],
      equationHtml: '8Al + 3Fe<sub>3</sub>O<sub>4</sub> &rarr; 4Al<sub>2</sub>O<sub>3</sub> + 9Fe',
      solutionNote: 'n(Fe) = 1000 / 56 ≈ 17,857 кмоль. По уравнению n(Fe₃O₄) = (3/9) · n(Fe) = n(Fe) / 3 ≈ 5,952 кмоль. m(Fe₃O₄) = 5,952 · 232 ≈ 1381 кг.'
    },
    {
      id: 'prob_easy_09',
      level: 'easy',
      num: 9,
      text: 'При пропускании углекислого газа объёмом 44,8 л (н. у.) через избыток раствора гидроксида калия были получены карбонат калия и вода. Вычислите массу полученного карбоната калия.',
      fields: [
        { key: 'm_k2co3', label: 'Масса карбоната калия', unit: 'г', answer: 276, min: 274, max: 278, placeholder: 'Введите число...' }
      ],
      equationHtml: 'CO<sub>2</sub> + 2KOH &rarr; K<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O',
      solutionNote: 'n(CO₂) = 44,8 / 22,4 = 2 моль. n(K₂CO₃) = n(CO₂) = 2 моль. m(K₂CO₃) = 2 · 138 = 276 г.'
    },
    {
      id: 'prob_easy_10',
      level: 'easy',
      num: 10,
      text: 'При взаимодействии нитрата свинца(II) с иодидом натрия в растворе было получено 77 г осадка. Вычислите массу исходного иодида натрия.',
      fields: [
        { key: 'm_nai', label: 'Масса исходного иодида натрия', unit: 'г', answer: 50.1, min: 49.5, max: 50.7, placeholder: 'Введите число...' }
      ],
      equationHtml: 'Pb(NO<sub>3</sub>)<sub>2</sub> + 2NaI &rarr; PbI<sub>2</sub>&darr; + 2NaNO<sub>3</sub>',
      solutionNote: 'M(PbI₂) = 207 + 2 · 127 = 461 г/моль. n(PbI₂) = 77 / 461 ≈ 0,167 моль. n(NaI) = 2 · 0,167 = 0,334 моль. m(NaI) = 0,334 · 150 ≈ 50,1 г.'
    },
    {
      id: 'prob_easy_11',
      level: 'easy',
      num: 11,
      text: 'Аммиак получают по реакции водорода с азотом. Сколько литров водорода (н. у.) следует взять, чтобы получить 1000 г аммиака?',
      fields: [
        { key: 'v_h2', label: 'Объём водорода (н. у.)', unit: 'л', answer: 1976.5, min: 1965, max: 1988, placeholder: 'Введите число...' }
      ],
      equationHtml: 'N<sub>2</sub> + 3H<sub>2</sub> &rightleftarrows; 2NH<sub>3</sub>',
      solutionNote: 'n(NH₃) = 1000 / 17 ≈ 58,824 моль. n(H₂) = 1,5 · n(NH₃) ≈ 88,235 моль. V(H₂) = 88,235 · 22,4 ≈ 1976,5 л.'
    },
    {
      id: 'prob_easy_12',
      level: 'easy',
      num: 12,
      text: 'Какой объём оксида серы(VI) (в пересчёте на газ при н. у.) можно получить при полном окислении 5 г оксида серы(IV)?',
      fields: [
        { key: 'v_so3', label: 'Объём оксида серы(VI) (н. у.)', unit: 'л', answer: 1.75, min: 1.72, max: 1.78, placeholder: 'Введите число...' }
      ],
      equationHtml: '2SO<sub>2</sub> + O<sub>2</sub> &rightleftarrows; 2SO<sub>3</sub>',
      solutionNote: 'n(SO₂) = 5 / 64 = 0,078125 моль. n(SO₃) = n(SO₂), поэтому V(SO₃) = 0,078125 · 22,4 = 1,75 л.'
    },
    {
      id: 'prob_easy_13',
      level: 'easy',
      num: 13,
      text: 'Простейшая реакция получения поваренной соли — это взаимодействие натрия с хлором. Вычислите объём хлора (н. у.), который потребуется для того, чтобы получить 400 г поваренной соли.',
      fields: [
        { key: 'v_cl2', label: 'Объём хлора (н. у.)', unit: 'л', answer: 76.6, min: 75.8, max: 77.4, placeholder: 'Введите число...' }
      ],
      equationHtml: '2Na + Cl<sub>2</sub> &rarr; 2NaCl',
      solutionNote: 'n(NaCl) = 400 / 58,5 ≈ 6,838 моль. n(Cl₂) = n(NaCl) / 2 ≈ 3,419 моль. V(Cl₂) = 3,419 · 22,4 ≈ 76,6 л.'
    },
    {
      id: 'prob_easy_14',
      level: 'easy',
      num: 14,
      text: 'При взаимодействии 686 г серной кислоты с нитратом бария в растворе был получен осадок. Определите его массу, а также вычислите массу нитрата бария, которая потребуется для данной реакции.',
      fields: [
        { key: 'm_baso4', label: 'Масса полученного осадка', unit: 'г', answer: 1631, min: 1620, max: 1642, placeholder: 'Введите число...' },
        { key: 'm_bano32', label: 'Масса нитрата бария', unit: 'г', answer: 1827, min: 1815, max: 1839, placeholder: 'Введите число...' }
      ],
      equationHtml: 'H<sub>2</sub>SO<sub>4</sub> + Ba(NO<sub>3</sub>)<sub>2</sub> &rarr; BaSO<sub>4</sub>&darr; + 2HNO<sub>3</sub>',
      solutionNote: 'n(H₂SO₄) = 686 / 98 = 7 моль. m(BaSO₄) = 7 · 233 = 1631 г; m(Ba(NO₃)₂) = 7 · 261 = 1827 г.'
    },
    {
      id: 'prob_easy_15',
      level: 'easy',
      num: 15,
      text: 'Какой объём водорода (н. у.) потребуется для получения 2500 мл воды? Какая масса кислорода при этом израсходуется?',
      fields: [
        { key: 'v_h2', label: 'Объём водорода (н. у.)', unit: 'л', answer: 3111, min: 3065, max: 3157, placeholder: 'Введите число...' },
        { key: 'm_o2', label: 'Масса кислорода', unit: 'г', answer: 2222, min: 2189, max: 2255, placeholder: 'Введите число...' }
      ],
      equationHtml: '2H<sub>2</sub> + O<sub>2</sub> &rarr; 2H<sub>2</sub>O',
      solutionNote: '2500 мл воды = 2500 г. n(H₂O) = 2500 / 18 ≈ 138,89 моль. По уравнению n(H₂) = n(H₂O) ≈ 138,89 моль, V(H₂) = 138,89 · 22,4 ≈ 3111 л; n(O₂) = n(H₂O) / 2 ≈ 69,44 моль, m(O₂) = 69,44 · 32 ≈ 2222 г.'
    },
    {
      id: 'prob_easy_16',
      level: 'easy',
      num: 16,
      text: 'Рассчитайте массу воды, которую потребуется разложить для получения 174 г кислорода.',
      fields: [
        { key: 'm_h2o', label: 'Масса воды', unit: 'г', answer: 195.75, min: 192.8, max: 198.7, placeholder: 'Введите число...' }
      ],
      equationHtml: '2H<sub>2</sub>O &rarr; 2H<sub>2</sub> + O<sub>2</sub>',
      solutionNote: 'n(O₂) = 174 / 32 = 5,4375 моль. По уравнению n(H₂O) = 2 · n(O₂) = 10,875 моль, m(H₂O) = 10,875 · 18 = 195,75 г.'
    },
    {
      id: 'prob_easy_17',
      level: 'easy',
      num: 17,
      text: 'Какую массу каждого из двух реагентов следует взять для получения 254 г хлорида серебра? Реагенты являются простыми веществами.',
      fields: [
        { key: 'm_ag', label: 'Масса серебра', unit: 'г', answer: 191.2, min: 188.3, max: 194.0, placeholder: 'Введите число...' },
        { key: 'm_cl2', label: 'Масса хлора', unit: 'г', answer: 62.8, min: 61.9, max: 63.7, placeholder: 'Введите число...' }
      ],
      equationHtml: '2Ag + Cl<sub>2</sub> &rarr; 2AgCl',
      solutionNote: 'M(AgCl) = 108 + 35,5 = 143,5 г/моль. n(AgCl) = 254 / 143,5 ≈ 1,77 моль. n(Ag) = n(AgCl) ≈ 1,77 моль, m(Ag) = 1,77 · 108 ≈ 191,2 г; n(Cl₂) = n(AgCl) / 2 ≈ 0,885 моль, m(Cl₂) = 0,885 · 71 ≈ 62,8 г.'
    },
    {
      id: 'prob_easy_18',
      level: 'easy',
      num: 18,
      text: 'При взаимодействии 30 г водорода с натрием образуется гидрид натрия. Найдите его массу.',
      fields: [
        { key: 'm_nah', label: 'Масса гидрида натрия', unit: 'г', answer: 720, min: 709, max: 731, placeholder: 'Введите число...' }
      ],
      equationHtml: '2Na + H<sub>2</sub> &rarr; 2NaH',
      solutionNote: 'n(H₂) = 30 / 2 = 15 моль. По уравнению n(NaH) = 2 · n(H₂) = 30 моль. M(NaH) = 23 + 1 = 24 г/моль, m(NaH) = 30 · 24 = 720 г.'
    },
    {
      id: 'prob_easy_19',
      level: 'easy',
      num: 19,
      text: 'Какая масса меди потребуется для получения 58 г её двухвалентного оксида?',
      fields: [
        { key: 'm_cu', label: 'Масса меди', unit: 'г', answer: 46.4, min: 45.7, max: 47.1, placeholder: 'Введите число...' }
      ],
      equationHtml: '2Cu + O<sub>2</sub> &rarr; 2CuO',
      solutionNote: 'M(CuO) = 64 + 16 = 80 г/моль. n(CuO) = 58 / 80 = 0,725 моль. По уравнению n(Cu) = n(CuO) = 0,725 моль, m(Cu) = 0,725 · 64 = 46,4 г.'
    },
    {
      id: 'prob_easy_20',
      level: 'easy',
      num: 20,
      text: 'Вычислите, какую массу хлора следует взять, чтобы получить 121 г хлороводорода.',
      fields: [
        { key: 'm_cl2', label: 'Масса хлора', unit: 'г', answer: 117.7, min: 115.9, max: 119.5, placeholder: 'Введите число...' }
      ],
      equationHtml: 'H<sub>2</sub> + Cl<sub>2</sub> &rarr; 2HCl',
      solutionNote: 'M(HCl) = 1 + 35,5 = 36,5 г/моль. n(HCl) = 121 / 36,5 ≈ 3,315 моль. По уравнению n(Cl₂) = n(HCl) / 2 ≈ 1,658 моль, m(Cl₂) = 1,658 · 71 ≈ 117,7 г.'
    },
    {
      id: 'prob_easy_21',
      level: 'easy',
      num: 21,
      text: 'При взаимодействии 14 г лития с кислородом образуется его оксид. Вычислите его массу.',
      fields: [
        { key: 'm_li2o', label: 'Масса оксида лития', unit: 'г', answer: 30, min: 29.6, max: 30.4, placeholder: 'Введите число...' }
      ],
      equationHtml: '4Li + O<sub>2</sub> &rarr; 2Li<sub>2</sub>O',
      solutionNote: 'n(Li) = 14 / 7 = 2 моль. По уравнению n(Li₂O) = n(Li) / 2 = 1 моль. M(Li₂O) = 2 · 7 + 16 = 30 г/моль, m(Li₂O) = 1 · 30 = 30 г.'
    },
    {
      id: 'prob_easy_22',
      level: 'easy',
      num: 22,
      text: 'Рассчитайте массу воды, которую потребуется разложить для получения 448 л водорода (н. у.).',
      fields: [
        { key: 'm_h2o', label: 'Масса воды', unit: 'г', answer: 360, min: 354.6, max: 365.4, placeholder: 'Введите число...' }
      ],
      equationHtml: '2H<sub>2</sub>O &rarr; 2H<sub>2</sub> + O<sub>2</sub>',
      solutionNote: 'n(H₂) = 448 / 22,4 = 20 моль. По уравнению n(H₂O) = n(H₂) = 20 моль, m(H₂O) = 20 · 18 = 360 г.'
    },

    // ==================== 2. СРЕДНЕТЯЖЁЛЫЙ УРОВЕНЬ (6 ЗАДАЧ) ====================
    {
      id: 'prob_med_01',
      level: 'medium',
      num: 1,
      text: 'Для опыта требуется получить 100 г оксида алюминия. Сколько граммов алюминия нужно сжечь в кислороде, чтобы получить нужную массу оксида алюминия?',
      fields: [
        { key: 'm_al', label: 'Масса алюминия', unit: 'г', answer: 53, min: 52.4, max: 53.5, placeholder: 'Введите число...' }
      ],
      equationHtml: '4Al + 3O<sub>2</sub> &rarr; 2Al<sub>2</sub>O<sub>3</sub>',
      solutionNote: 'n(Al₂O₃) = 100 / 102 ≈ 0,9804 моль. n(Al) = 2 · n(Al₂O₃) ≈ 1,9608 моль. m(Al) = 1,9608 · 27 ≈ 52,94 г (≈ 53 г).'
    },
    {
      id: 'prob_med_02',
      level: 'medium',
      num: 2,
      text: 'Экспериментатор полностью разложил 81 г воды электрическим током. Вычислите объём выделившегося водорода (н. у.) и массу полученного кислорода.',
      fields: [
        { key: 'v_h2', label: 'Объём водорода (н. у.)', unit: 'л', answer: 100.8, min: 99.8, max: 101.8, placeholder: 'Введите число...' },
        { key: 'm_o2', label: 'Масса кислорода', unit: 'г', answer: 72, min: 71.1, max: 72.9, placeholder: 'Введите число...' }
      ],
      equationHtml: '2H<sub>2</sub>O &rarr; 2H<sub>2</sub>&uarr; + O<sub>2</sub>&uarr;',
      solutionNote: 'n(H₂O) = 81 / 18 = 4,5 моль. n(H₂) = 4,5 моль, V(H₂) = 4,5 · 22,4 = 100,8 л; n(O₂) = 4,5 / 2 = 2,25 моль, m(O₂) = 2,25 · 32 = 72 г.'
    },
    {
      id: 'prob_med_03',
      level: 'medium',
      num: 3,
      text: 'Какую массу серы (в граммах) следует взять, чтобы получить 1 килограмм (1000 г) сульфида натрия из простых веществ?',
      fields: [
        { key: 'm_s', label: 'Масса серы', unit: 'г', answer: 410.3, min: 406, max: 414, placeholder: 'Введите число...' }
      ],
      equationHtml: '2Na + S &rarr; Na<sub>2</sub>S',
      solutionNote: 'M(Na₂S) = 46 + 32 = 78 г/моль. n(Na₂S) = 1000 / 78 ≈ 12,82 моль. m(S) = 12,82 · 32 ≈ 410,3 г.'
    },
    {
      id: 'prob_med_04',
      level: 'medium',
      num: 4,
      text: 'Какую массу железа следует взять, чтобы получить 200 г оксида железа(III) из простых веществ? Какая масса кислорода и какой объём кислорода (н. у.) потребуются для этой реакции?',
      fields: [
        { key: 'm_fe', label: 'Масса железа', unit: 'г', answer: 140, min: 138.5, max: 141.5, placeholder: 'Введите число...' },
        { key: 'm_o2', label: 'Масса кислорода', unit: 'г', answer: 60, min: 59.2, max: 60.8, placeholder: 'Введите число...' },
        { key: 'v_o2', label: 'Объём кислорода (н. у.)', unit: 'л', answer: 42, min: 41.4, max: 42.6, placeholder: 'Введите число...' }
      ],
      equationHtml: '4Fe + 3O<sub>2</sub> &rarr; 2Fe<sub>2</sub>O<sub>3</sub>',
      solutionNote: 'n(Fe₂O₃) = 200 / 160 = 1,25 моль. n(Fe) = 2,5 моль → m(Fe) = 2,5 · 56 = 140 г. n(O₂) = 1,875 моль → m(O₂) = 1,875 · 32 = 60 г, V(O₂) = 1,875 · 22,4 = 42 л.'
    },
    {
      id: 'prob_med_05',
      level: 'medium',
      num: 5,
      text: 'Вычислите массу лития, полностью вступившего в реакцию со 192 г кислорода.',
      fields: [
        { key: 'm_li', label: 'Масса лития', unit: 'г', answer: 168, min: 166, max: 170, placeholder: 'Введите число...' }
      ],
      equationHtml: '4Li + O<sub>2</sub> &rarr; 2Li<sub>2</sub>O',
      solutionNote: 'n(O₂) = 192 / 32 = 6 моль. По уравнению n(Li) = 4 · 6 = 24 моль. m(Li) = 24 · 7 = 168 г.'
    },
    {
      id: 'prob_med_06',
      level: 'medium',
      num: 6,
      text: 'При сгорании 150 г фосфора в избытке кислорода был получен оксид фосфора(V). Вычислите массу полученного оксида, а также объём затраченного на данную реакцию кислорода (н. у.).',
      fields: [
        { key: 'm_p2o5', label: 'Масса оксида фосфора(V)', unit: 'г', answer: 343.5, min: 340, max: 347, placeholder: 'Введите число...' },
        { key: 'v_o2', label: 'Объём затраченного кислорода (н. у.)', unit: 'л', answer: 135.5, min: 134, max: 137, placeholder: 'Введите число...' }
      ],
      equationHtml: '4P + 5O<sub>2</sub> &rarr; 2P<sub>2</sub>O<sub>5</sub>',
      solutionNote: 'n(P) = 150 / 31 ≈ 4,839 моль. n(P₂O₅) = 0,5 · n(P) ≈ 2,419 моль → m(P₂O₅) = 2,419 · 142 ≈ 343,5 г. n(O₂) = 1,25 · n(P) ≈ 6,048 моль → V(O₂) = 6,048 · 22,4 ≈ 135,5 л.'
    }
  ];

  root.CHEM_PROBLEMS = CHEM_PROBLEMS;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CHEM_PROBLEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
