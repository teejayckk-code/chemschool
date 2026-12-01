// База тривиальных названий химических веществ для 8–9 (ОГЭ), 10 (Органика) и 11 (ЕГЭ) классов
// Каждое вещество имеет уникальный id и однозначную формулу.

const SUBSTANCES = [
  // =========================================================================
  // НЕОРГАНИЧЕСКИЕ СОЕДИНЕНИЯ — БАЗА 8–9 КЛАССА (ОГЭ) И 11 КЛАССА (ЕГЭ)
  // =========================================================================

  // --- Оксиды и бинарные соединения (ОГЭ + ЕГЭ) ---
  {
    id: 'cao',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'CaO',
    names: ['Негашёная известь', 'Кипелка'],
    systematic: 'Оксид кальция',
    note: 'Бурно реагирует с водой («гашение извести») с образованием Ca(OH)₂.'
  },
  {
    id: 'co',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'CO',
    names: ['Угарный газ'],
    systematic: 'Оксид углерода(II)',
    note: 'Несолеобразующий ядовитый газ без цвета и запаха, сильный восстановитель.'
  },
  {
    id: 'co2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'CO₂',
    names: ['Углекислый газ', 'Сухой лёд'],
    systematic: 'Оксид углерода(IV)',
    note: 'Кислотный оксид; в твёрдом состоянии называется «сухой лёд».'
  },
  {
    id: 'so2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'SO₂',
    names: ['Сернистый газ', 'Сернистый ангидрид'],
    systematic: 'Оксид серы(IV)',
    note: 'Бесцветный газ с резким запахом загорающейся спички.'
  },
  {
    id: 'so3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'SO₃',
    names: ['Серный ангидрид'],
    systematic: 'Оксид серы(VI)',
    note: 'Летучая бесцветная жидкость, при растворении в H₂SO₄ образует олеум.'
  },
  {
    id: 'sio2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'SiO₂',
    names: ['Кремнезём', 'Кварц'],
    systematic: 'Оксид кремния(IV)',
    note: 'Тугоплавкое вещество атомного строения, основа песка и горного хрусталя.'
  },
  {
    id: 'al2o3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'Al₂O₃',
    names: ['Глинозём', 'Корунд'],
    systematic: 'Оксид алюминия',
    note: 'Амфотерный оксид; сырьё для промышленного получения алюминия.'
  },
  {
    id: 'fe3o4',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'Fe₃O₄',
    names: ['Железная окалина', 'Магнетит'],
    systematic: 'Оксид железа(II, III)',
    note: 'Смешанный оксид FeO·Fe₂O₃, обладает магнитными свойствами.'
  },
  {
    id: 'fe2o3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'Fe₂O₃',
    names: ['Красный железняк', 'Гематит'],
    systematic: 'Оксид железа(III)',
    note: 'Важнейшая железная руда буро-красного цвета.'
  },
  {
    id: 'no2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'NO₂',
    names: ['Бурый газ', '«Лисий хвост»'],
    systematic: 'Оксид азота(IV)',
    note: 'Ядовитый газ бурого цвета, при растворении в воде даёт HNO₃ и HNO₂.'
  },
  {
    id: 'n2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'N₂O',
    names: ['Веселящий газ', 'Закись азота'],
    systematic: 'Оксид азота(I)',
    note: 'Несолеобразующий оксид со слабым сладковатым запахом.'
  },
  {
    id: 'mgo',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'MgO',
    names: ['Жжёная магнезия'],
    systematic: 'Оксид магния',
    note: 'Белый огнеупорный порошок основного характера.'
  },
  {
    id: 'zno',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Оксиды',
    formula: 'ZnO',
    names: ['Цинковые белила'],
    systematic: 'Оксид цинка',
    note: 'Белый амфотерный оксид, применяется в красках и медицине.'
  },
  {
    id: 'h2o2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Бинарные соединения',
    formula: 'H₂O₂',
    names: ['Перекись водорода'],
    systematic: 'Пероксид водорода',
    note: 'Кислород имеет степень окисления −1; проявляет и окислительные, и восстановительные свойства.'
  },

  // --- Основания и щёлочи (ОГЭ + ЕГЭ) ---
  {
    id: 'naoh',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Основания',
    formula: 'NaOH',
    names: ['Едкий натр', 'Каустическая сода'],
    systematic: 'Гидроксид натрия',
    note: 'Сильная щёлочь, гигроскопична, применяется в производстве мыла и бумаги.'
  },
  {
    id: 'koh',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Основания',
    formula: 'KOH',
    names: ['Едкое кали'],
    systematic: 'Гидроксид калия',
    note: 'Сильная щёлочь, используется в жидком мыле и щелочных аккумуляторах.'
  },
  {
    id: 'caoh2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Основания',
    formula: 'Ca(OH)₂',
    names: ['Гашёная известь', 'Известковая вода'],
    systematic: 'Гидроксид кальция',
    note: 'Прозрачный раствор — известковая вода (реактив на CO₂), взвесь — известковое молоко.'
  },
  {
    id: 'baoh2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Основания',
    formula: 'Ba(OH)₂',
    names: ['Баритовая вода', 'Едкий барит'],
    systematic: 'Гидроксид бария',
    note: 'Растворимое основание (щёлочь), качественный реактив на сульфат- и карбонат-ионы.'
  },
  {
    id: 'nh3_h2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Основания',
    formula: 'NH₃·H₂O',
    names: ['Нашатырный спирт', 'Аммиачная вода'],
    systematic: 'Гидрат аммиака',
    note: 'Водный раствор аммиака со слабощелочной средой (не путать с нашатырём NH₄Cl!).'
  },

  // --- Кислоты (ОГЭ + ЕГЭ) ---
  {
    id: 'hcl',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кислоты',
    formula: 'HCl',
    names: ['Соляная кислота'],
    systematic: 'Хлороводородная кислота',
    note: 'Сильная одноосновная бескислородная кислота, раствор хлороводорода в воде.'
  },
  {
    id: 'hf',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кислоты',
    formula: 'HF',
    names: ['Плавиковая кислота'],
    systematic: 'Фтороводородная кислота',
    note: 'Слабая кислота, единственная разъедающая силикатное стекло (SiO₂).'
  },
  {
    id: 'h2so4',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кислоты',
    formula: 'H₂SO₄',
    names: ['Купоросное масло'],
    systematic: 'Серная кислота (конц.)',
    note: 'Тяжёлая маслянистая жидкость, сильный окислитель и водоотнимающее средство.'
  },
  {
    id: 'hno3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кислоты',
    formula: 'HNO₃',
    names: ['Селитряная кислота', 'Крепкая водка'],
    systematic: 'Азотная кислота',
    note: 'Кислота-окислитель: при реакции с металлами никогда не выделяет водород H₂.'
  },

  // --- Соли и кристаллогидраты (ОГЭ + ЕГЭ) ---
  {
    id: 'nacl',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'NaCl',
    names: ['Поваренная соль', 'Каменная соль', 'Галит'],
    systematic: 'Хлорид натрия',
    note: 'Пищевая приправа и важнейшее сырьё для получения хлора, водорода и NaOH.'
  },
  {
    id: 'nahco3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'NaHCO₃',
    names: ['Питьевая сода', 'Пищевая сода'],
    systematic: 'Гидрокарбонат натрия',
    note: 'Кислая соль, применяется в кулинарии и медицине; разлагается при нагревании.'
  },
  {
    id: 'na2co3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'Na₂CO₃',
    names: ['Кальцинированная сода'],
    systematic: 'Карбонат натрия',
    note: 'Применяется в варке стекла, производстве моющих средств и смягчении воды.'
  },
  {
    id: 'na2co3_10h2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кристаллогидраты',
    formula: 'Na₂CO₃·10H₂O',
    names: ['Кристаллическая сода'],
    systematic: 'Декагидрат карбоната натрия',
    note: 'Кристаллогидрат карбоната натрия, выветривающийся на сухом воздухе.'
  },
  {
    id: 'k2co3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'K₂CO₃',
    names: ['Поташ'],
    systematic: 'Карбонат калия',
    note: 'Содержится в древесной золе, используется в производстве жидкого мыла и тугоплавкого стекла.'
  },
  {
    id: 'caco3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'CaCO₃',
    names: ['Известняк', 'Мел', 'Мрамор'],
    systematic: 'Карбонат кальция',
    note: 'Нерастворимая в воде соль, растворяется в кислотах с бурным выделением CO₂.'
  },
  {
    id: 'mgco3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'MgCO₃',
    names: ['Магнезит'],
    systematic: 'Карбонат магния',
    note: 'Природный минерал, при прокаливании даёт жжёную магнезию MgO.'
  },
  {
    id: 'nh4cl',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'NH₄Cl',
    names: ['Нашатырь'],
    systematic: 'Хлорид аммония',
    note: 'Твёрдая белая соль, используется при пайке металлов для очистки от оксидной плёнки.'
  },
  {
    id: 'agno3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'AgNO₃',
    names: ['Ляпис'],
    systematic: 'Нитрат серебра(I)',
    note: 'Качественный реактив на галогенид-ионы (Cl⁻, Br⁻, I⁻); обладает антисептическим действием.'
  },
  {
    id: 'nano3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'NaNO₃',
    names: ['Чилийская селитра', 'Натриевая селитра'],
    systematic: 'Нитрат натрия',
    note: 'Азотное удобрение; при прокаливании разлагается до нитрита NaNO₂ и кислорода O₂.'
  },
  {
    id: 'kno3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'KNO₃',
    names: ['Индийская селитра', 'Калийная селитра'],
    systematic: 'Нитрат калия',
    note: 'Ценное двойное удобрение (K и N), компонент чёрного пороха.'
  },
  {
    id: 'nh4no3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'NH₄NO₃',
    names: ['Аммиачная селитра'],
    systematic: 'Нитрат аммония',
    note: 'Высокоэффективное азотное удобрение; при осторожном нагревании даёт N₂O и H₂O.'
  },
  {
    id: 'cano3_2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'Ca(NO₃)₂',
    names: ['Норвежская селитра', 'Кальциевая селитра'],
    systematic: 'Нитрат кальция',
    note: 'Щелочное азотное удобрение, хорошо усваиваемое на кислых почвах.'
  },
  {
    id: 'kclo3',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'KClO₃',
    names: ['Бертолетова соль'],
    systematic: 'Хлорат калия',
    note: 'Сильный окислитель, входит в состав спичечных головок; в присутствии MnO₂ даёт O₂.'
  },
  {
    id: 'cuso4_5h2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кристаллогидраты',
    formula: 'CuSO₄·5H₂O',
    names: ['Медный купорос'],
    systematic: 'Пентагидрат сульфата меди(II)',
    note: 'Ярко-синие кристаллы, применяются для борьбы с вредителями растений.'
  },
  {
    id: 'feso4_7h2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кристаллогидраты',
    formula: 'FeSO₄·7H₂O',
    names: ['Железный купорос'],
    systematic: 'Гептагидрат сульфата железа(II)',
    note: 'Светло-зелёные кристаллы, применяются в садоводстве и получении пигментов.'
  },
  {
    id: 'caso4_2h2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кристаллогидраты',
    formula: 'CaSO₄·2H₂O',
    names: ['Гипс'],
    systematic: 'Дигидрат сульфата кальция',
    note: 'Природный минерал; при нагревании до 150–180 °C превращается в алебастр.'
  },
  {
    id: 'na2so4_10h2o',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Кристаллогидраты',
    formula: 'Na₂SO₄·10H₂O',
    names: ['Глауберова соль', 'Мирабилит'],
    systematic: 'Декагидрат сульфата натрия',
    note: 'Применяется в стекольной промышленности и медицине.'
  },
  {
    id: 'malachite',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: '(CuOH)₂CO₃',
    names: ['Малахит'],
    systematic: 'Гидроксокарбонат меди(II)',
    note: 'Основная соль изумрудно-зелёного цвета; при нагревании распадается на CuO, CO₂ и H₂O.'
  },
  {
    id: 'ca3po4_2',
    type: 'inorganic',
    grades: ['oge', 'ege'],
    category: 'Соли',
    formula: 'Ca₃(PO₄)₂',
    names: ['Фосфорит'],
    systematic: 'Ортофосфат кальция',
    note: 'Основа минералов фосфоритов и апатитов, а также костной ткани.'
  },

  // =========================================================================
  // УГЛУБЛЁННАЯ НЕОРГАНИКА — СПЕЦИАЛЬНО ДЛЯ 11 КЛАССА (ЕГЭ)
  // =========================================================================
  {
    id: 'fes2',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Бинарные соединения',
    formula: 'FeS₂',
    names: ['Пирит', 'Серный колчедан', 'Железный колчедан'],
    systematic: 'Дисульфид железа(II)',
    note: 'Сырьё для обжига при промышленном производстве серной кислоты (степень окисления S равна −1).'
  },
  {
    id: 'mno2',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Оксиды',
    formula: 'MnO₂',
    names: ['Пиролюзит'],
    systematic: 'Оксид марганца(IV)',
    note: 'Чёрно-бурый амфотерный оксид, окислитель для получения Cl₂ из конц. HCl и катализатор.'
  },
  {
    id: 'sic',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Бинарные соединения',
    formula: 'SiC',
    names: ['Карборунд'],
    systematic: 'Карбид кремния',
    note: 'Вещество с атомной кристаллической решёткой, по твёрдости близкое к алмазу.'
  },
  {
    id: 'na3alf6',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Комплексные соли',
    formula: 'Na₃[AlF₆]',
    names: ['Криолит'],
    systematic: 'Гексафтороалюминат натрия',
    note: 'Расплав криолита служит растворителем для Al₂O₃ при электролизе получения алюминия.'
  },
  {
    id: 'k3fecn6',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Комплексные соли',
    formula: 'K₃[Fe(CN)₆]',
    names: ['Красная кровяная соль'],
    systematic: 'Гексацианоферрат(III) калия',
    note: 'Качественный реактив на катионы Fe²⁺ (образует тёмно-синий осадок — турнбулеву синь).'
  },
  {
    id: 'k4fecn6',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Комплексные соли',
    formula: 'K₄[Fe(CN)₆]',
    names: ['Жёлтая кровяная соль'],
    systematic: 'Гексацианоферрат(II) калия',
    note: 'Качественный реактив на катионы Fe³⁺ (образует тёмно-синий осадок — берлинскую лазурь).'
  },
  {
    id: 'kmno4',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'KMnO₄',
    names: ['Марганцовка'],
    systematic: 'Перманганат калия',
    note: 'Важнейший окислитель в ЕГЭ по химии (в кислой среде переходит в Mn²⁺, в нейтральной — в MnO₂, в щелочной — в MnO₄²⁻).'
  },
  {
    id: 'k2cr2o7',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'K₂Cr₂O₇',
    names: ['Калиевый хромпик'],
    systematic: 'Дихромат калия',
    note: 'Оранжевые кристаллы, сильный окислитель; в щелочной среде жёлтеет (переходит в хромат K₂CrO₄).'
  },
  {
    id: 'ph3',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Бинарные соединения',
    formula: 'PH₃',
    names: ['Фосфин'],
    systematic: 'Фосфазан (гидрид фосфора)',
    note: 'Бесцветный ядовитый газ с чесночным запахом, слабее по основным свойствам, чем аммиак.'
  },
  {
    id: 'sih4',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Бинарные соединения',
    formula: 'SiH₄',
    names: ['Силан'],
    systematic: 'Тетрагидрид кремния',
    note: 'Летучее водородное соединение кремния, самовоспламеняется на воздухе.'
  },
  {
    id: 'hcn',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Кислоты',
    formula: 'HCN',
    names: ['Синильная кислота'],
    systematic: 'Циановодородная кислота',
    note: 'Очень слабая одноосновная кислота с запахом горького миндаля, крайне ядовита.'
  },
  {
    id: 'alabaster',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Кристаллогидраты',
    formula: '(CaSO₄)₂·H₂O',
    names: ['Алебастр', 'Жжёный гипс'],
    systematic: 'Гемигидрат сульфата кальция',
    note: 'Быстро затвердевает при смешивании с водой, превращаясь обратно в гипс CaSO₄·2H₂O.'
  },
  {
    id: 'borax',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Кристаллогидраты',
    formula: 'Na₂B₄O₇·10H₂O',
    names: ['Бура'],
    systematic: 'Декагидрат тетрабората натрия',
    note: 'Используется при пайке, производстве эмалей и специальных оптических стёкол.'
  },
  {
    id: 'mgso4_7h2o',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Кристаллогидраты',
    formula: 'MgSO₄·7H₂O',
    names: ['Горькая соль', 'Английская соль'],
    systematic: 'Гептагидрат сульфата магния',
    note: 'Бесцветные кристаллы горько-солёного вкуса, применяются в медицине.'
  },
  {
    id: 'zns',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'ZnS',
    names: ['Цинковая обманка', 'Сфалерит'],
    systematic: 'Сульфид цинка',
    note: 'Важнейшая цинковая руда; при обжиге образует ZnO и SO₂.'
  },
  {
    id: 'hgs',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'HgS',
    names: ['Киноварь'],
    systematic: 'Сульфид ртути(II)',
    note: 'Ярко-красный минерал, основная руда для получения ртути.'
  },
  {
    id: 'pbs',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'PbS',
    names: ['Свинцовый блеск', 'Галенит'],
    systematic: 'Сульфид свинца(II)',
    note: 'Чёрный осадок с металлическим блеском; качественная реакция на ионы Pb²⁺ и S²⁻.'
  },
  {
    id: 'cu2s',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'Cu₂S',
    names: ['Медный блеск', 'Халькозин'],
    systematic: 'Сульфид меди(I)',
    note: 'Важная медная руда, содержащая медь в степени окисления +1.'
  },
  {
    id: 'caf2',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'CaF₂',
    names: ['Плавиковый шпат', 'Флюорит'],
    systematic: 'Фторид кальция',
    note: 'Природный минерал, из которого действием конц. H₂SO₄ получают плавиковую кислоту HF.'
  },
  {
    id: 'kcl',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'KCl',
    names: ['Сильвин'],
    systematic: 'Хлорид калия',
    note: 'Природный минерал и важнейшее калийное удобрение.'
  },
  {
    id: 'dolomite',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'CaCO₃·MgCO₃',
    names: ['Доломит'],
    systematic: 'Двойной карбонат кальция и магния',
    note: 'Горная порода и огнеупорный строительный материал (двойная соль).'
  },
  {
    id: 'bleaching_powder',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'Ca(ClO)Cl',
    names: ['Хлорная известь'],
    systematic: 'Хлорид-гипохлорит кальция',
    note: 'Смешанная соль двух кислот (HCl и HClO), сильное отбеливающее и дезинфицирующее средство.'
  },
  {
    id: 'naclo',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'NaClO',
    names: ['Белизна', 'Лабарракова вода'],
    systematic: 'Гипохлорит натрия',
    note: 'Образуется при пропускании хлора через холодный раствор NaOH.'
  },
  {
    id: 'pb3o4',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Оксиды',
    formula: 'Pb₃O₄',
    names: ['Свинцовый сурик'],
    systematic: 'Оксид свинца(II, IV)',
    note: 'Ярко-красно-оранжевый пигмент смешанного состава 2PbO·PbO₂.'
  },
  {
    id: 'feco3',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'FeCO₃',
    names: ['Сидерит', 'Шпатовый железняк'],
    systematic: 'Карбонат железа(II)',
    note: 'Природная железная руда.'
  },
  {
    id: 'baso4',
    type: 'inorganic',
    grades: ['ege'],
    category: 'Соли',
    formula: 'BaSO₄',
    names: ['Барит', 'Тяжёлый шпат'],
    systematic: 'Сульфат бария',
    note: 'Белый осадок, нерастворимый в кислотах; применяется при рентгеноскопии ЖКТ.'
  },

  // =========================================================================
  // ОРГАНИЧЕСКИЕ СОЕДИНЕНИЯ — 10 КЛАСС И 11 КЛАСС (ЕГЭ)
  // =========================================================================

  // --- Углеводороды ---
  {
    id: 'ch4',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₄',
    names: ['Болотный газ', 'Рудничный газ'],
    systematic: 'Метан',
    note: 'Простейший алкан, основная составная часть природного газа (до 98%).'
  },
  {
    id: 'c2h4',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₂=CH₂',
    names: ['Этилен'],
    systematic: 'Этен',
    note: 'Первый представитель алкенов, фитогормон созревания плодов и сырьё для полиэтилена.'
  },
  {
    id: 'c3h6',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₂=CH–CH₃',
    names: ['Пропилен'],
    systematic: 'Пропен',
    note: 'Непредельный углеводород, мономер для производства полипропилена.'
  },
  {
    id: 'isobutane',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₃–CH(CH₃)–CH₃',
    names: ['Изобутан'],
    systematic: '2-метилпропан',
    note: 'Простейший разветвлённый алкан, изомер н-бутана.'
  },
  {
    id: 'isobutylene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₂=C(CH₃)₂',
    names: ['Изобутилен'],
    systematic: '2-метилпропен',
    note: 'Разветвлённый алкен, применяется для синтеза бутилкаучука.'
  },
  {
    id: 'c2h2',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'HC≡CH',
    names: ['Ацетилен'],
    systematic: 'Этин',
    note: 'Простейший алкин; получают гидролизом карбида кальция CaC₂ или пиролизом метана.'
  },
  {
    id: 'vinylacetylene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₂=CH–C≡CH',
    names: ['Винилацетилен'],
    systematic: 'Бутен-1-ин-3',
    note: 'Линейный димер ацетилена, исходное вещество для получения хлоропрена.'
  },
  {
    id: 'divinyl',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₂=CH–CH=CH₂',
    names: ['Дивинил'],
    systematic: 'Бутадиен-1,3',
    note: 'Сопряжённый алкадиен; синтезируется из этанола по реакции С. В. Лебедева.'
  },
  {
    id: 'isoprene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводороды',
    formula: 'CH₂=C(CH₃)–CH=CH₂',
    names: ['Изопрен'],
    systematic: '2-метилбутадиен-1,3',
    note: 'Мономер натурального каучука.'
  },
  {
    id: 'chloroprene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Галогенпроизводные',
    formula: 'CH₂=CCl–CH=CH₂',
    names: ['Хлоропрен'],
    systematic: '2-хлорбутадиен-1,3',
    note: 'Мономер для получения негорючего хлоропренового каучука (неопрена).'
  },
  {
    id: 'toluene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Арены',
    formula: 'C₆H₅–CH₃',
    names: ['Толуол'],
    systematic: 'Метилбензол',
    note: 'Ближайший гомолог бензола; легко окисляется KMnO₄ до бензойной кислоты.'
  },
  {
    id: 'styrene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Арены',
    formula: 'C₆H₅–CH=CH₂',
    names: ['Стирол', 'Винилбензол'],
    systematic: 'Фенилэтен',
    note: 'Ароматический алкен, обесцвечивает бромную воду и полимеризуется в полистирол.'
  },
  {
    id: 'cumene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Арены',
    formula: 'C₆H₅–CH(CH₃)₂',
    names: ['Кумол'],
    systematic: 'Изопропилбензол',
    note: 'Промышленное сырьё для одновременного получения фенола и ацетона (кумольный метод).'
  },
  {
    id: 'xylene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Арены',
    formula: 'C₆H₄(CH₃)₂',
    names: ['Ксилол'],
    systematic: 'Диметилбензол',
    note: 'Существует в виде орто-, мета- и пара-изомеров; растворитель и сырьё для кислот.'
  },

  // --- Галогенпроизводные ---
  {
    id: 'chloroform',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Галогенпроизводные',
    formula: 'CHCl₃',
    names: ['Хлороформ'],
    systematic: 'Трихлорметан',
    note: 'Летучая жидкость со сладковатым запахом, важный органический растворитель.'
  },
  {
    id: 'iodoform',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Галогенпроизводные',
    formula: 'CHI₃',
    names: ['Йодоформ'],
    systematic: 'Трийодметан',
    note: 'Жёлтый кристаллический антисептик с характерным запахом.'
  },
  {
    id: 'phosgene',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Галогенпроизводные',
    formula: 'COCl₂',
    names: ['Фосген'],
    systematic: 'Дихлорангидрид угольной кислоты',
    note: 'Токсичный газ с запахом прелого сена, реагент в производстве поликарбонатов.'
  },

  // --- Спирты и фенолы ---
  {
    id: 'methanol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'CH₃OH',
    names: ['Древесный спирт', 'Карбинол'],
    systematic: 'Метанол',
    note: 'Простейший одноатомный спирт, сильнейший яд; получают из синтез-газа (CO + 2H₂).'
  },
  {
    id: 'ethanol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'C₂H₅OH',
    names: ['Винный спирт'],
    systematic: 'Этанол',
    note: 'Получают гидратацией этилена или спиртовым брожением глюкозы.'
  },
  {
    id: 'glycol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'HO–CH₂–CH₂–OH',
    names: ['Этиленгликоль'],
    systematic: 'Этандиол-1,2',
    note: 'Двухатомный спирт, даёт ярко-синее окрашивание со свежеосаждённым Cu(OH)₂; компонент антифризов.'
  },
  {
    id: 'glycerol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'HOCH₂–CH(OH)–CH₂OH',
    names: ['Глицерин'],
    systematic: 'Пропантриол-1,2,3',
    note: 'Трёхатомный спирт вязкой консистенции, структурная основа природных жиров.'
  },
  {
    id: 'phenol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'C₆H₅OH',
    names: ['Карболовая кислота', 'Фенол'],
    systematic: 'Гидроксибензол',
    note: 'Проявляет слабые кислотные свойства (реагирует с NaOH); даёт фиолетовое окрашивание с FeCl₃.'
  },
  {
    id: 'cresol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'CH₃–C₆H₄–OH',
    names: ['Крезол'],
    systematic: 'Метилфенол',
    note: 'Ближайший гомолог фенола (орто-, мета- и пара-изомеры), антисептик.'
  },
  {
    id: 'pyrocatechol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: '1,2-C₆H₄(OH)₂',
    names: ['Пирокатехин'],
    systematic: 'Бензолдиол-1,2',
    note: 'Орто-изомер двухатомного фенола.'
  },
  {
    id: 'resorcinol',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: '1,3-C₆H₄(OH)₂',
    names: ['Резорцин'],
    systematic: 'Бензолдиол-1,3',
    note: 'Мета-изомер двухатомного фенола, применяется в медицине и синтезе красителей.'
  },
  {
    id: 'hydroquinone',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: '1,4-C₆H₄(OH)₂',
    names: ['Гидрохинон'],
    systematic: 'Бензолдиол-1,4',
    note: 'Пара-изомер двухатомного фенола, сильный восстановитель (фотопроявитель).'
  },
  {
    id: 'picric_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Спирты и фенолы',
    formula: 'C₆H₂(NO₂)₃OH',
    names: ['Пикриновая кислота'],
    systematic: '2,4,6-тринитрофенол',
    note: 'Продукт исчерпывающего нитрования фенола жёлтого цвета, проявляет сильные кислотные свойства.'
  },

  // --- Альдегиды и кетоны ---
  {
    id: 'formaldehyde',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Альдегиды и кетоны',
    formula: 'HCHO',
    names: ['Формальдегид', 'Муравьиный альдегид'],
    systematic: 'Метаналь',
    note: 'Газ с резким запахом; 40%-ный водный раствор называется формалином.'
  },
  {
    id: 'acetaldehyde',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Альдегиды и кетоны',
    formula: 'CH₃CHO',
    names: ['Ацетальдегид', 'Уксусный альдегид'],
    systematic: 'Этаналь',
    note: 'Получают гидратацией ацетилена по реакции М. Г. Кучерова (Hg²⁺, H⁺) или окислением этилена.'
  },
  {
    id: 'acrolein',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Альдегиды и кетоны',
    formula: 'CH₂=CH–CHO',
    names: ['Акролеин', 'Акриловый альдегид'],
    systematic: 'Пропеналь',
    note: 'Простейший непредельный альдегид с едким запахом пригоревшего жира.'
  },
  {
    id: 'acetone',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Альдегиды и кетоны',
    formula: 'CH₃–CO–CH₃',
    names: ['Ацетон', 'Диметилкетон'],
    systematic: 'Пропанон',
    note: 'Простейший кетон; НЕ вступает в реакцию «серебряного зеркала».'
  },

  // --- Карбоновые кислоты ---
  {
    id: 'formic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'HCOOH',
    names: ['Муравьиная кислота'],
    systematic: 'Метановая кислота',
    note: 'Совмещает свойства кислоты и альдегида — даёт реакцию «серебряного зеркала». Соли — формиаты.'
  },
  {
    id: 'acetic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₃COOH',
    names: ['Уксусная кислота'],
    systematic: 'Этановая кислота',
    note: '100%-ная безводная кислота замерзает при +16,6 °C и называется «ледяной». Соли — ацетаты.'
  },
  {
    id: 'propionic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₃CH₂COOH',
    names: ['Пропионовая кислота'],
    systematic: 'Пропановая кислота',
    note: 'Одноосновная предельная кислота (C₃). Соли и эфиры — пропионаты.'
  },
  {
    id: 'butyric_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₃(CH₂)₂COOH',
    names: ['Масляная кислота'],
    systematic: 'Бутановая кислота',
    note: 'Содержится в прогорклом сливочном масле. Соли и эфиры — бутираты.'
  },
  {
    id: 'valeric_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₃(CH₂)₃COOH',
    names: ['Валериановая кислота'],
    systematic: 'Пентановая кислота',
    note: 'Содержится в корнях валерианы. Соли и эфиры — валераты.'
  },
  {
    id: 'caproic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₃(CH₂)₄COOH',
    names: ['Капроновая кислота'],
    systematic: 'Гексановая кислота',
    note: 'Одноосновная карбоновая кислота с 6 атомами углерода.'
  },
  {
    id: 'palmitic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'C₁₅H₃₁COOH',
    names: ['Пальмитиновая кислота'],
    systematic: 'Гексадекановая кислота',
    note: 'Высшая предельная жирная кислота (16 атомов C). Натриевые соли — твёрдое мыло.'
  },
  {
    id: 'stearic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'C₁₇H₃₅COOH',
    names: ['Стеариновая кислота'],
    systematic: 'Октадекановая кислота',
    note: 'Высшая предельная твёрдая жирная кислота (18 атомов C). Соли — стеараты.'
  },
  {
    id: 'oleic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'C₁₇H₃₃COOH',
    names: ['Олеиновая кислота'],
    systematic: 'цис-Октадецен-9-овая кислота',
    note: 'Высшая НЕпредельная жидкая кислота (1 двойная связь C=C), обесцвечивает бромную воду.'
  },
  {
    id: 'linoleic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'C₁₇H₃₁COOH',
    names: ['Линолевая кислота'],
    systematic: 'Октадекадиен-9,12-овая кислота',
    note: 'Высшая непредельная жирная кислота с двумя двойными связями C=C.'
  },
  {
    id: 'linolenic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'C₁₇H₂₉COOH',
    names: ['Линоленовая кислота'],
    systematic: 'Октадекатриен-9,12,15-овая кислота',
    note: 'Высшая непредельная жирная кислота с тремя двойными связями C=C.'
  },
  {
    id: 'acrylic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₂=CH–COOH',
    names: ['Акриловая кислота'],
    systematic: 'Пропеновая кислота',
    note: 'Простейшая непредельная одноосновная карбоновая кислота. Соли — акрилаты.'
  },
  {
    id: 'methacrylic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₂=C(CH₃)–COOH',
    names: ['Метакриловая кислота'],
    systematic: '2-метилпропеновая кислота',
    note: 'Её метиловый эфир даёт органическое стекло (плексиглас).'
  },
  {
    id: 'benzoic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'C₆H₅COOH',
    names: ['Бензойная кислота'],
    systematic: 'Бензолкарбоновая кислота',
    note: 'Простейшая ароматическая кислота, природный консервант (в бруснике и клюкве). Соли — бензоаты.'
  },
  {
    id: 'oxalic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'HOOC–COOH',
    names: ['Щавелевая кислота'],
    systematic: 'Этандиовая кислота',
    note: 'Простейшая двухосновная карбоновая кислота; легко окисляется перманганатом калия до CO₂. Соли — оксалаты.'
  },
  {
    id: 'succinic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'HOOC–(CH₂)₂–COOH',
    names: ['Янтарная кислота'],
    systematic: 'Бутандиовая кислота',
    note: 'Двухосновная предельная кислота (4 атома C). Соли — сукцинаты.'
  },
  {
    id: 'phthalic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: '1,2-C₆H₄(COOH)₂',
    names: ['Фталевая кислота'],
    systematic: 'Бензол-1,2-дикарбоновая кислота',
    note: 'Получают окислением орто-ксилола или нафталина.'
  },
  {
    id: 'terephthalic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: '1,4-C₆H₄(COOH)₂',
    names: ['Терефталевая кислота'],
    systematic: 'Бензол-1,4-дикарбоновая кислота',
    note: 'Мономер (вместе с этиленгликолем) для получения лавсана (ПЭТФ).'
  },
  {
    id: 'lactic_acid',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Карбоновые кислоты',
    formula: 'CH₃–CH(OH)–COOH',
    names: ['Молочная кислота'],
    systematic: '2-гидроксипропановая кислота',
    note: 'Бифункциональная гидроксикислота, образуется при молочнокислом брожении глюкозы. Соли — лактаты.'
  },

  // --- Азотсодержащие соединения и углеводы ---
  {
    id: 'aniline',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Азотсодержащие',
    formula: 'C₆H₅NH₂',
    names: ['Анилин'],
    systematic: 'Фениламин',
    note: 'Ароматический амин (слабее аммиака); получают восстановлением нитробензола (реакция Н. Н. Зинина).'
  },
  {
    id: 'glycine',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Азотсодержащие',
    formula: 'H₂N–CH₂–COOH',
    names: ['Глицин'],
    systematic: 'Аминоуксусная кислота',
    note: 'Простейшая протеиногенная альфа-аминокислота, амфотерное органическое соединение.'
  },
  {
    id: 'alanine',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Азотсодержащие',
    formula: 'CH₃–CH(NH₂)–COOH',
    names: ['Аланин'],
    systematic: '2-аминопропионовая кислота',
    note: 'Природная альфа-аминокислота, гомолог глицина.'
  },
  {
    id: 'urea',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Азотсодержащие',
    formula: '(NH₂)₂CO',
    names: ['Мочевина', 'Карбамид'],
    systematic: 'Диамид угольной кислоты',
    note: 'Первое органическое вещество, синтезированное Ф. Вёлером в 1828 г. из неорганического цианата аммония.'
  },
  {
    id: 'tnt',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Азотсодержащие',
    formula: 'C₆H₂(NO₂)₃CH₃',
    names: ['Тротил', 'Тол'],
    systematic: '2,4,6-тринитротолуол',
    note: 'Продукт исчерпывающего нитрования толуола нитрующей смесью.'
  },
  {
    id: 'glucose',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводы',
    formula: 'C₆H₁₂O₆',
    names: ['Виноградный сахар', 'Декстроза'],
    systematic: 'Глюкоза (альдогексоза)',
    note: 'Моносахарид-альдегидоспирт: даёт и реакцию «серебряного зеркала», и ярко-синий раствор с Cu(OH)₂.'
  },
  {
    id: 'sucrose',
    type: 'organic',
    grades: ['org10', 'ege'],
    category: 'Углеводы',
    formula: 'C₁₂H₂₂O₁₁',
    names: ['Тростниковый сахар', 'Свекловичный сахар'],
    systematic: 'Сахароза',
    note: 'Невосстанавливающий дисахарид, при гидролизе даёт глюкозу и фруктозу.'
  }
];

if (typeof window !== 'undefined') {
  window.SUBSTANCES = SUBSTANCES;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SUBSTANCES };
}
