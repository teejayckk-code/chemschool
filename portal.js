(function () {
  'use strict';

// portal.js собирается из src/portal/*.js скриптом build_portal.py — не правьте этот файл вручную.

  // ==================== ФЛАГИ ФУНКЦИЙ ====================
  // Платный доступ и промокоды отключены на время обкатки сайта: все тренажёры
  // открыты всем ученикам. Чтобы вернуть функцию, поставьте true и пересоберите
  // portal.js (подробности — ПРОМОКОДЫ_ИНСТРУКЦИЯ.md).
  const ACCESS_FEATURE = false;

  // ==================== ДАННЫЕ И СПРАВОЧНИКИ ====================
  const SUBSTANCES_LIST = Array.isArray(window.SUBSTANCES) ? window.SUBSTANCES : [];
  const SUBSTANCES_IDS_SET = new Set(SUBSTANCES_LIST.map((s) => s.id));
  const PROBLEMS_LIST = Array.isArray(window.CHEM_PROBLEMS) ? window.CHEM_PROBLEMS : [];
  const TRUTH_LIES_LIST = Array.isArray(window.CHEM_TRUTH_LIES) ? window.CHEM_TRUTH_LIES : [];
  const WORDLE_LIST = Array.isArray(window.CHEM_WORDLE_DATA) ? window.CHEM_WORDLE_DATA : [];
  const SYNTHESIS_LIST = Array.isArray(window.CHEM_SYNTHESIS_DATA) ? window.CHEM_SYNTHESIS_DATA : [];
  const CRAFT_LIST = Array.isArray(window.CHEM_CRAFT_DATA) ? window.CHEM_CRAFT_DATA : [];
  const LIFE_LIST = Array.isArray(window.CHEM_ORGANIC_LIFE_DATA) ? window.CHEM_ORGANIC_LIFE_DATA : [];
  const ACHIEVEMENTS = Array.isArray(window.CHEM_ACHIEVEMENTS) ? window.CHEM_ACHIEVEMENTS : [];
  const ACHIEVEMENT_API = window.CHEM_ACHIEVEMENT_API || null;

  function getAchievementProgress(student) {
    if (!ACHIEVEMENT_API) return { list: [], unlocked: [], unlockedSet: new Set(), stats: {}, level: getStudentRank(student && student.stats ? student.stats.xp : 0) };
    const list = ACHIEVEMENTS.slice();
    const unlocked = ACHIEVEMENT_API.unlocked(student);
    return {
      list,
      unlocked,
      unlockedSet: new Set(unlocked.map((item) => item.id)),
      stats: ACHIEVEMENT_API.statsOf(student),
      level: ACHIEVEMENT_API.levelFromXp(student && student.stats ? student.stats.xp : 0)
    };
  }

  function getGameStats(student, slug, counts) {
    const history = (student && (student.gameHistory || student.recentResults)) || [];
    const makeLevel = (level) => ({
      total: Number(counts && counts[level]) || 0,
      rounds: 0,
      best: 0,
      lastAccuracy: null
    });
    const result = { oge: makeLevel('oge'), ege: makeLevel('ege') };
    history.forEach((game) => {
      if (!game || game.gameSlug !== slug) return;
      const level = game.gradeKey === 'ege' ? 'ege' : game.gradeKey === 'oge' ? 'oge' : '';
      if (!level) return;
      const accuracy = Math.max(0, Math.min(100, Number(game.accuracy) || 0));
      result[level].rounds += 1;
      result[level].best = Math.max(result[level].best, accuracy);
      if (result[level].lastAccuracy === null) result[level].lastAccuracy = accuracy;
    });
    result.totalRounds = result.oge.rounds + result.ege.rounds;
    result.best = Math.max(result.oge.best, result.ege.best);
    return result;
  }

  // Ошибки, которые игры сохраняют в этом браузере (ХимВордл, Синтез, Крафт)
  function getLocalMistakes() {
    const result = [];
    const sources = [
      { re: /^chem_wordle_.*_progress$/, slug: 'chem-wordle', title: 'ХимВордл', get list() { return window.CHEM_WORDLE_DATA || []; } },
      { re: /^chem_synthesis_.*_progress$/, slug: 'chem-synthesis', title: 'Слепой синтез', get list() { return window.CHEM_SYNTHESIS_DATA || []; } },
      { re: /^chem_craft_.*_progress$/, slug: 'chem-craft', title: 'Алхимик-технолог', get list() { return window.CHEM_CRAFT_DATA || []; } },
      { re: /^chem_memo_.*_progress$/, slug: 'chem-memo', title: 'ХимМемо', useLabels: true },
      { re: /^chem_error_hunt_.*_progress$/, slug: 'chem-error-hunt', title: 'Найди ошибку', useLabels: true },
      { re: /^chem_redox_.*_progress$/, slug: 'chem-redox', title: 'ОВР-баланс', useLabels: true },
      { re: /^chem_lab_tube_.*_progress$/, slug: 'chem-lab-tube', title: 'Пробирка', useLabels: true },
      { re: /^chem_solutions_.*_progress$/, slug: 'chem-solutions', title: 'Растворы', useLabels: true },
      { re: /^chem_electrolysis_.*_progress$/, slug: 'chem-electrolysis', title: 'Электролизёр', useLabels: true },
      { re: /^chem_path_.*_progress$/, slug: 'chem-path', title: 'Путь превращений', useLabels: true },
      { re: /^chem_guess_element_.*_progress$/, slug: 'chem-guess-element', title: 'Угадай элемент', useLabels: true },
      { re: /^chem_homologs_.*_progress$/, slug: 'chem-homologs', title: 'Гомологи или нет', useLabels: true }
    ];
    sources.forEach((src) => {
      const ids = new Set();
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (!key || !src.re.test(key)) continue;
        try {
          const raw = JSON.parse(localStorage.getItem(key) || '{}');
          const mistakes = raw && raw.mistakes;
          if (!mistakes || typeof mistakes !== 'object') continue;
          Object.keys(mistakes).forEach((level) => {
            if (Array.isArray(mistakes[level])) mistakes[level].forEach((id) => ids.add(id));
          });
        } catch (_) {}
      }
      if (!ids.size) return;
      if (src.useLabels) {
        const labels = new Set();
        for (let i = 0; i < localStorage.length; i += 1) {
          const key = localStorage.key(i);
          if (!key || !src.re.test(key)) continue;
          try {
            const raw = JSON.parse(localStorage.getItem(key) || '{}');
            const map = raw && raw.labels;
            if (!map || typeof map !== 'object') continue;
            Object.keys(map).forEach((level) => {
              const levelMap = map[level];
              if (!levelMap || typeof levelMap !== 'object') return;
              ids.forEach((id) => {
                if (levelMap[id]) labels.add(String(levelMap[id]));
              });
            });
          } catch (_) {}
        }
        if (labels.size) result.push({ slug: src.slug, title: src.title, items: Array.from(labels) });
        return;
      }
      const items = Array.from(ids).map((id) => {
        const found = src.list.find((item) => item && item.id === id);
        return found ? (found.name || found.title || found.formula || found.prompt || id) : null;
      }).filter(Boolean);
      if (items.length) result.push({ slug: src.slug, title: src.title, items });
    });
    return result;
  }

  function getMasteredCompoundsSet(masteredArr) {
    const out = new Set();
    (masteredArr || []).forEach((id) => {
      if (SUBSTANCES_IDS_SET.has(id)) out.add(id);
    });
    return out;
  }

  function getProblemsProgress(masteredArr) {
    const rawSet = new Set(masteredArr || []);
    const easyPool = PROBLEMS_LIST.filter((p) => p.level === 'easy');
    const medPool = PROBLEMS_LIST.filter((p) => p.level === 'medium');
    const easySolvedList = easyPool.filter((p) => rawSet.has(p.id));
    const medSolvedList = medPool.filter((p) => rawSet.has(p.id));

    const easyTotal = easyPool.length || 14;
    const medTotal = medPool.length || 6;
    const easySolved = easySolvedList.length;
    const medSolved = medSolvedList.length;
    const totalCount = easyTotal + medTotal;
    const totalSolved = easySolved + medSolved;

    return {
      totalCount,
      totalSolved,
      totalPct: totalCount ? Math.min(100, Math.round((totalSolved / totalCount) * 100)) : 0,
      easyTotal,
      easySolved,
      easyPct: easyTotal ? Math.min(100, Math.round((easySolved / easyTotal) * 100)) : 0,
      medTotal,
      medSolved,
      medPct: medTotal ? Math.min(100, Math.round((medSolved / medTotal) * 100)) : 0,
      easySolvedList,
      medSolvedList
    };
  }

  function getTruthLiesStats(student) {
    const history = (student && (student.gameHistory || student.recentResults)) || [];
    const makeLevel = (level) => ({
      total: TRUTH_LIES_LIST.filter((item) => item.level === level).length || 40,
      rounds: 0,
      best: 0,
      lastAccuracy: null
    });
    const result = { oge: makeLevel('oge'), ege: makeLevel('ege') };
    history.forEach((game) => {
      if (!game || game.gameSlug !== 'chem-truth-lies') return;
      const level = game.gradeKey === 'ege' ? 'ege' : game.gradeKey === 'oge' ? 'oge' : '';
      if (!level) return;
      const accuracy = Math.max(0, Math.min(100, Number(game.accuracy) || 0));
      result[level].rounds += 1;
      result[level].best = Math.max(result[level].best, accuracy);
      if (result[level].lastAccuracy === null) result[level].lastAccuracy = accuracy;
    });
    result.totalRounds = result.oge.rounds + result.ege.rounds;
    result.best = Math.max(result.oge.best, result.ege.best);
    result.totalCount = result.oge.total + result.ege.total;
    return result;
  }
  // ==================== КЛАССЫ И КАТАЛОГ ТРЕНАЖЁРОВ ====================
  const GRADE_META = {
    oge: {
      key: 'oge',
      short: '8–9 класс (ОГЭ)',
      badge: '8–9 ОГЭ · Неорганика',
      sub: 'Только неорганические вещества',
      badgeClass: 'badge-oge'
    },
    org10: {
      key: 'org10',
      short: '10 класс (Органика)',
      badge: '10 кл. · Органика',
      sub: 'Органическая химия',
      badgeClass: 'badge-org10'
    },
    ege: {
      key: 'ege',
      short: '11 класс (ЕГЭ)',
      badge: '11 ЕГЭ · Полный курс',
      sub: 'Органика + Неорганика',
      badgeClass: 'badge-ege'
    },
    all: {
      key: 'all',
      short: 'Все классы',
      badge: 'Общий материал',
      sub: 'Для 8–11 классов',
      badgeClass: 'badge-all'
    }
  };

  // Каталог игр (легко расширяется добавлением новых папок в /public/games/<slug>/)
  const GAMES_CATALOG = [
    {
      slug: 'chem-truth-lies',
      title: 'Правда / Ложь: Химические ловушки',
      icon: '⚡',
      status: 'active',
      url: './games/chem-truth-lies/index.html',
      badges: ['ОГЭ · 40', 'ЕГЭ · 40', 'Мои ловушки', 'Блиц 20 сек'],
      description:
        'Отдельные уровни ОГЭ и ЕГЭ: оценивайте короткие утверждения, сразу читайте объяснение и повторяйте собственные ошибки. Можно играть на время или спокойно, а результат раунда сохраняется в кабинет.'
    },
    {
      slug: 'chem-problems',
      title: 'Расчётные задачи по химии',
      icon: '📐',
      status: 'active',
      url: './games/chem-problems/index.html',
      badges: ['Лёгкий уровень (22)', 'Среднетяжёлый (6)', 'Без повторов'],
      description:
        'Решайте расчётные задачи по уравнениям реакций двух уровней сложности и вводите ответ в числовое окошко. Решённые задачи сохраняются в ваш кабинет и больше не попадаются повторно!'
    },
    {
      slug: 'chem-classifier',
      title: 'Классификатор веществ: Классы и подклассы',
      icon: '🧪',
      status: 'active',
      url: './games/chem-classifier/index.html',
      badges: ['Все классы (8–11)', 'ОГЭ и ЕГЭ', '177 формул'],
      description:
        'Интерактивный двухэтапный тренажёр: определите сначала класс соединения (оксид, гидроксид, кислота, соль), а затем его точный подкласс. 177 формул, режимы блиц, марафон, выживание и автосохранение XP!'
    },
    {
      slug: 'chemical-domino',
      title: 'Химическое домино: Тривиальные названия',
      icon: '🎲',
      status: 'active',
      url: './games/chemical-domino/index.html',
      badges: ['8–9 ОГЭ', '10 Органика', '11 ЕГЭ'],
      description:
        'Настольная химическая игра по правилам классического домино: соединяйте тривиальные названия веществ с их формулами на студийном столе, играйте против умного бота или вдвоём и зарабатывайте XP в личный кабинет!'
    },
    {
      slug: 'chem-wordle',
      title: 'ХимВордл: Угадай вещество за 5 улик',
      icon: '⌕',
      status: 'active',
      url: './games/chem-wordle/index.html',
      badges: ['ОГЭ · 50 веществ', 'ЕГЭ · 60 веществ', 'Органика ЕГЭ', 'Повтор ошибок'],
      description:
        'Дедуктивный тренажёр: открывайте пять улик по очереди и угадывайте формулу или название. В ЕГЭ-блоке есть арены, спирты, альдегиды, кислоты, эфиры, амины и полимеры.'
    },
    {
      slug: 'chem-synthesis',
      title: 'Слепой синтез: Найди X и Y',
      icon: 'X',
      status: 'active',
      url: './games/chem-synthesis/index.html',
      badges: ['ОГЭ · 24 схемы', 'ЕГЭ · 30 схем', 'Органические реакции', 'Мои ошибки'],
      description:
        'Подбирайте неизвестные реагенты и продукты в уравнениях. От качественных реакций и ОВР ОГЭ — до этерификации, полимеризации, аренов и аминокислот в ЕГЭ.'
    },
    {
      slug: 'chem-craft',
      title: 'Алхимик-технолог: Крафт веществ',
      icon: '⚗',
      status: 'active',
      url: './games/chem-craft/index.html',
      badges: ['ОГЭ · 16 цепочек', 'ЕГЭ · 24 цепочки', 'Органический крафт', 'Лаборатория'],
      description:
        'Собирайте целевое вещество по технологическим станциям: сырьё, реагент, условие и продукт. Ошибочные цепочки сохраняются для повторной сборки.'
    },
    {
      slug: 'chem-isomer-detective',
      title: 'Изомерный детектив',
      icon: '⌘',
      status: 'active',
      url: './games/chem-isomer-detective/index.html',
      badges: ['10 класс', 'ЕГЭ', 'Смешанный режим'],
      description: 'Ищите изомеры, определяйте тип изомерии и проверяйте структурные формулы. Объяснение появляется после ответа.'
    },
    {
      slug: 'chem-organic-life',
      title: 'Органика в жизни',
      icon: '🌿',
      status: 'active',
      url: './games/chem-organic-life/index.html',
      badges: ['10 класс', 'ЕГЭ', 'Топливо · лекарства · пластмассы'],
      description: 'Сценарии из повседневной жизни: топливо, лекарства, косметика, пищевые добавки и пластмассы. Определяйте класс вещества, находите вещество по применению и выбирайте верное свойство.'
    },
    {
      slug: 'chem-memo',
      title: 'ХимМемо: Пары формул и названий',
      icon: '▦',
      status: 'active',
      url: './games/chem-memo/index.html',
      badges: ['ОГЭ · 43 пары', 'ЕГЭ · 126 пар', 'Память', 'Без таймера'],
      description:
        'Мемо-тренажёр по номенклатуре: откройте формулу и её тривиальное название. Каждая ошибка уходит в «Мои ошибки», чтобы вещество запомнилось со второго раза.'
    },
    {
      slug: 'chem-error-hunt',
      title: 'Найди ошибку: Проверь решение',
      icon: '≠',
      status: 'active',
      url: './games/chem-error-hunt/index.html',
      badges: ['ОГЭ · 9 решений', 'ЕГЭ · 10 решений', 'Разбор', 'Внимательность'],
      description:
        'Готовое решение из четырёх строк, и ровно в одной — ошибка: единицы, коэффициенты, формула или вывод. Клик по строке и подробное объяснение правила.'
    },
    {
      slug: 'chem-redox',
      title: 'ОВР-баланс: Окислитель и восстановитель',
      icon: '⇄',
      status: 'active',
      url: './games/chem-redox/index.html',
      badges: ['ОГЭ · 8 уравнений', 'ЕГЭ · 10 уравнений', 'Электронный баланс', 'Коэффициенты'],
      description:
        'Два шага на каждое уравнение: определить роли веществ и найти коэффициент. Тренирует №20 ОГЭ и №29 ЕГЭ без зубрёжки.'
    },
    {
      slug: 'chem-lab-tube',
      title: 'Пробирка: Качественные реакции',
      icon: '⚗',
      status: 'active',
      url: './games/chem-lab-tube/index.html',
      badges: ['ОГЭ · 8 опытов', 'ЕГЭ · 12 опытов', 'Осадки · газ · запах', 'Аналитика'],
      description:
        'Четыре безымянных раствора и один реактив: определяйте вещества по осадку, газу и окраске пламени, а в ЕГЭ — ещё и по органическим качественным реакциям.'
    },
    {
      slug: 'chem-solutions',
      title: 'Растворы: Приготовь по расчёту',
      icon: '◐',
      status: 'active',
      url: './games/chem-solutions/index.html',
      badges: ['ОГЭ · 8 задач', 'ЕГЭ · 10 задач', 'ω и C = n/V', 'Расчётный ввод'],
      description:
        'Лаборатория растворов: массовая доля, молярная концентрация, плотность, кристаллогидраты. Ответ вводится числом, после проверки — полная цепочка расчёта.'
    },
    {
      slug: 'chem-electrolysis',
      title: 'Электролизёр: Катод и анод',
      icon: '⌁',
      status: 'active',
      url: './games/chem-electrolysis/index.html',
      badges: ['ОГЭ · 8 установок', 'ЕГЭ · 8 установок', 'Растворы и расплавы', 'Продукты'],
      description:
        'Предсказывайте продукты электролиза: металл или водород на катоде, кислород или галоген на аноде. Правила для растворов, расплавов и производства алюминия.'
    },
    {
      slug: 'chem-path',
      title: 'Путь превращений: Цепочки реакций',
      icon: '▸',
      status: 'active',
      url: './games/chem-path/index.html',
      badges: ['ОГЭ · 6 цепочек', 'ЕГЭ · 6 цепочек', 'Три шага', 'Реагенты'],
      description:
        'Цепочки A → B → C → D по шагам: выбирайте реагент и вспоминайте свойства классов. Прямая тренировка заданий с превращениями.'
    },
    {
      slug: 'chem-guess-element',
      title: 'Угадай элемент: Подсказки атома',
      icon: '◈',
      status: 'active',
      url: './games/chem-guess-element/index.html',
      badges: ['ОГЭ · 14 элементов', 'ЕГЭ · 16 элементов', 'Строение атома', 'Логика'],
      description:
        'Три улики — период, строение атома и химическое свойство — и один правильный элемент. Связывает теорию строения атома со свойствами веществ.'
    },
    {
      slug: 'chem-homologs',
      title: 'Гомологи или нет: Сравни формулы',
      icon: '≈',
      status: 'active',
      url: './games/chem-homologs/index.html',
      badges: ['10 класс · 20 пар', 'Кислородсодержащие · 20 пар', 'Органика', 'Да / Нет'],
      description:
        'На экране две формулы с названиями — нужно решить, гомологи это или нет. Один клик, сразу разбор: разница CH₂, изомеры или разные классы. Углеводороды и кислородсодержащие соединения.'
    }
  ];
  // ==================== БЕЗОПАСНОЕ ХРАНИЛИЩЕ ====================
  // Иконки игр: инлайн-SVG, чтобы не зависеть от эмодзи-шрифтов
  const GAME_ICONS = {
    'chem-truth-lies': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12z"/></svg>',
    'chem-problems': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8.5h8M8 12h5M8 15.5h3"/></svg>',
    'chem-classifier': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5.2L5.4 17a2.6 2.6 0 0 0 2.3 3.9h8.6A2.6 2.6 0 0 0 18.6 17L14 8.2V3"/><path d="M7.4 14.5h9.2"/></svg>',
    'chemical-domino': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M12 6v12"/><circle cx="7.8" cy="10" r="1"/><circle cx="16.2" cy="14" r="1"/></svg>',
    'chem-wordle': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    'chem-synthesis': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h13"/><path d="M14 4l3 3-3 3"/><path d="M20 17H7"/><path d="M10 14l-3 3 3 3"/></svg>',
    'chem-craft': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4"/><path d="M12 3v5"/><path d="M8.5 8h7l3.2 8.2A2.6 2.6 0 0 1 16.2 20H7.8a2.6 2.6 0 0 1-2.5-3.8z"/><path d="M6.8 15.5h10.4"/></svg>',
    'chem-isomer-detective': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 19 7.2v9.6L12 20.8 5 16.8V7.2z"/><path d="M12 7.6 15.4 9.6v4L12 15.6 8.6 13.6v-4z"/></svg>',
    'chem-organic-life': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4.5c0 8-5 12-11 12H5.5c0-7.5 5-12 11-12z"/><path d="M4 20c3-6 7-9 12-11"/></svg>',
    'chem-memo': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="3" y="13" width="7" height="7" rx="1.5"/><rect x="14" y="13" width="7" height="7" rx="1.5"/></svg>',
    'chem-homologs': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M10 8h4"/><path d="M5 17h14"/><path d="M5 20h14"/></svg>',
    'chem-error-hunt': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14"/><path d="M5 12h9"/><path d="M5 18h7"/><path d="M16 15l5 5"/><path d="M21 15l-5 5"/></svg>',
    'chem-redox': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3"/><path d="M20 16H7l3 3"/></svg>',
    'chem-lab-tube': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v13a2 2 0 0 0 4 0V3"/><path d="M10 12h4"/></svg>',
    'chem-solutions': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10"/><path d="M8 3v15a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V3"/><path d="M8 13h8"/></svg>',
    'chem-electrolysis': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v6a4 4 0 0 0 8 0V3"/><path d="M4 21h16"/><path d="M12 13v8"/><path d="M6.5 6.5h3"/><path d="M14.5 6.5h3"/></svg>',
    'chem-path': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="18" r="2"/><path d="M7 6h6a4 4 0 0 1 4 4v0"/><path d="M7 18h6a4 4 0 0 0 4-4v0"/></svg>',
    'chem-guess-element': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 8v4"/><circle cx="12" cy="16" r="1"/></svg>',
  };
  function gameIcon(slug) {
    return GAME_ICONS[slug] || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7"/></svg>';
  }

  const ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12z"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14.5" r="5.5"/><path d="M9 3.5 7 9M15 3.5 17 9M9 8.5h6"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5.2L5.4 17a2.6 2.6 0 0 0 2.3 3.9h8.6A2.6 2.6 0 0 0 18.6 17L14 8.2V3"/><path d="M7.4 14.5h9.2"/></svg>',
    stairs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h4v-4h4v-4h4V7h4"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5M4 19h16"/><path d="M8 15l3.5-4 3 2.5L20 7"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4.5c0 8-5 12-11 12H5.5c0-7.5 5-12 11-12z"/><path d="M4 20c3-6 7-9 12-11"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="10.5" rx="3.5"/><path d="M8 11v3.5M6.2 12.7h3.6"/><circle cx="16" cy="12.2" r="1.1"/><circle cx="17.8" cy="14.6" r="1.1"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.5 1.5M17.3 17.3l1.5 1.5M18.8 5.2l-1.5 1.5M6.7 17.3l-1.5 1.5"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16"/><path d="M9.5 5.9A9.8 9.8 0 0 1 12 5.6c6 0 9.5 6.2 9.5 6.2a17 17 0 0 1-2.7 3.4"/><path d="M6.4 7.7A17.6 17.6 0 0 0 2.5 11.8S6 18 12 18a9.6 9.6 0 0 0 3.6-.7"/><path d="M10.2 10.2a2.8 2.8 0 0 0 3.7 3.7"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 3.5c3.6 1 5.9 3.4 7 7l-4.6 4.6-7-7z"/><path d="M9 11 5.5 14.5l4 4L13 15"/><path d="M6 18.5 4 21"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="15.5" r="3.8"/><path d="M11.2 12.8 20 4M16.5 7.5 19 10M14.5 9.5 17 12"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    teacher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/><path d="M17.5 4.5 21 6l-3.5 1.5"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V11h-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4.5M7.5 9 12 4.5 16.5 9"/><path d="M4.5 15.5V18a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.5"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5V16M7.5 11.5 12 16l4.5-4.5"/><path d="M4.5 15.5V18a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z"/><path d="M14 3.5V8h4.5"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h10.5L19.5 8.5V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V6A1.5 1.5 0 0 1 6 4.5z"/><path d="M8 4.5v5h7v-5M8 20v-5h8v5"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5V7a3 3 0 0 0 3 3M16 5.5h2.5V7a3 3 0 0 1-3 3"/><path d="M12 13v3.5M9 20h6"/></svg>',
    fish: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12c3-4.5 6.5-6 10-4.5 2.5 1 4.3 3 5.5 4.5-1.2 1.5-3 3.5-5.5 4.5-3.5 1.5-7 0-10-4.5z"/><path d="M19 12l2.5-2.5v5z"/><circle cx="9" cy="11" r=".9"/></svg>',
    dna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3c0 5 10 6 10 11s-10 6-10 7"/><path d="M17 3c0 5-10 6-10 11s10 6 10 7"/><path d="M8.5 8.5h7M8.5 15.5h7"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="8.5" width="19" height="7" rx="1.8" transform="rotate(-8 12 12)"/><path d="M7 9.5v2M10.5 9v2M14 8.5v2M17.5 8v2"/></svg>',
    dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="8.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="8.5" cy="15.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 3.5h5v16H6a2 2 0 0 0-2 1.5z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 1.5z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.4 3.4 0 0 1 0 6.6M17.5 14.5a5.5 5.5 0 0 1 3 5"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 12H2M22 12h-2.2M5.6 5.6 7.2 7.2M16.8 16.8l1.6 1.6M18.4 5.6 16.8 7.2M7.2 16.8 5.6 18.4"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12.5 6 5h12l2.5 7.5v5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 12.5H9l1 2.5h4l1-2.5h5.5"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13.5 6.5 20 12l-6.5 5.5"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M10.5 6.5 4 12l6.5 5.5"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5V21"/><path d="M6 4.5h11l-2 4 2 4H6z"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17.5h6M10 20.5h4"/><path d="M12 3.5a6 6 0 0 1 3.6 10.8V17h-7.2v-2.7A6 6 0 0 1 12 3.5z"/></svg>'
  };

  const memStore = {};
  function safeGet(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (_) {
      return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : fallback;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      memStore[key] = value;
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_) {
      delete memStore[key];
    }
  }
  // ==================== СОСТОЯНИЕ ПРИЛОЖЕНИЯ ====================
  const State = {
    loading: true,
    offlineDemoMode: false,
    theme: safeGet('chem_portal_theme', 'dark'),
    token: safeGet('chem_portal_token', ''),

    settings: {
      siteTitle: 'Школа химии · ОГЭ и ЕГЭ',
      tutorName: 'Ваш репетитор по химии',
      subtitle: 'Образовательный портал: интерактивные тренажёры, химические игры и авторские конспекты',
      welcomeNote:
        'Добро пожаловать! Выбирайте свой класс, тренируйте формулы и тривиальные названия в играх и изучайте справочные материалы к занятиям.',
      contactText: 'Вопросы по домашним заданиям и занятиям задавайте преподавателю на уроке или в чате.'
    },
    role: 'guest', // 'guest' | 'student' | 'teacher'
    student: null,
    materials: [],
    teacherOverview: null,

    // UI вкладки
    authTab: 'register', // 'register' | 'login' | 'teacher'
    regGradeKey: 'oge',
    showPassword: false,
    authAlert: null, // { kind: 'error'|'success', text: '' }

    studentTab: 'dashboard', // 'dashboard' | 'games' | 'materials' | 'directory' | 'achievements'
    matFilterGrade: 'mine', // 'mine' | 'all' | 'oge' | 'org10' | 'ege'
    matSearch: '',
    dirFilterGrade: 'mine', // 'mine' | 'all' | 'oge' | 'org10' | 'ege'
    dirFilterStatus: 'all', // 'all' | 'mastered' | 'unseen'
    dirSearch: '',

    teacherTab: 'students', // 'students' | 'access' | 'materials' | 'settings'
    teacherStudentSearch: '',
    teacherAlert: null,
    pendingUpload: null, // { name, size, base64 }

    // Доступ по подписке (Premium) и промокоды
    teacherPromos: [],
    promoForm: { code: '', months: 3, maxUses: 25, note: '' },
    promoAlert: null, // { kind, text } — сообщение в кабинете ученика
    accessAlert: null, // { kind, text } — сообщение в панели преподавателя
    accessMonths: 3, // выбранный срок при ручной выдаче доступа

    // Модальные окна
    modal: null // { type: 'material'|'student-detail'|'reset-password'|'confirm-delete-student'|'promo'|'grant-access', data: ... }
  };

  function applyTheme() {
    if (State.theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    safeSet('chem_portal_theme', State.theme);
  }
  // ==================== УТИЛИТЫ ФОРМАТИРОВАНИЯ ====================
  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_) {
      return String(iso);
    }
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + ' Б';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' КБ';
    return (n / (1024 * 1024)).toFixed(1) + ' МБ';
  }

  function formatAccessUntil(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function accessBadge(student) {
    if (!ACCESS_FEATURE) return '';
    if (student && student.accessActive) {
      return `<span class="badge badge-premium">Доступ до ${escapeHTML(formatAccessUntil(student.accessUntil))}</span>`;
    }
    return '<span class="badge">Бесплатный</span>';
  }

  function getStudentRank(xp) {
    const v = Math.max(0, Number(xp) || 0);
    const level = Math.floor(v / 100) + 1;
    const levelStart = (level - 1) * 100;
    const levelNext = level * 100;
    const titles = [
      'Первый опыт',
      'Практикант',
      'Лаборант',
      'Исследователь',
      'Аналитик',
      'Синтетик',
      'Экспериментатор',
      'Технолог',
      'Инженер реакций',
      'Магистр химии',
      'Хранитель лаборатории',
      'Легенда лаборатории'
    ];
    const title = titles[Math.min(titles.length - 1, Math.floor((level - 1) / 2))] || 'Легенда лаборатории';
    const rank = { title, next: levelNext, prev: levelStart };
    return Object.assign(rank, {
      level,
      levelStart,
      levelNext,
      levelCurrent: v - levelStart,
      levelProgress: Math.min(100, Math.round(((v - levelStart) / 100) * 100))
    });
  }

  function getSubstancesForGrade(gradeKey) {
    if (gradeKey === 'oge') {
      return SUBSTANCES_LIST.filter((s) => s.type === 'inorganic' && s.levels && s.levels.includes('oge'));
    }
    if (gradeKey === 'org10') {
      return SUBSTANCES_LIST.filter((s) => s.type === 'organic' && s.levels && s.levels.includes('org10'));
    }
    return SUBSTANCES_LIST;
  }

  function renderSimpleMarkdown(md) {
    const lines = String(md || '').split(/\r?\n/);
    const html = [];
    let inList = false;

    function formatInline(text) {
      return escapeHTML(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    }

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i].trim();
      if (!raw) {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        continue;
      }
      if (raw.startsWith('### ')) {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        html.push('<h3>' + formatInline(raw.slice(4)) + '</h3>');
      } else if (raw.startsWith('## ')) {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        html.push('<h3>' + formatInline(raw.slice(3)) + '</h3>');
      } else if (raw.startsWith('- ') || raw.startsWith('• ')) {
        if (!inList) {
          html.push('<ul>');
          inList = true;
        }
        html.push('<li>' + formatInline(raw.slice(2)) + '</li>');
      } else {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        html.push('<p>' + formatInline(raw) + '</p>');
      }
    }
    if (inList) html.push('</ul>');
    return html.join('\n');
  }
  // ==================== ОБЛАЧНЫЙ АДАПТЕР SUPABASE + СЕРВЕРНЫЙ / ОФЛАЙН API ====================
  function getSupabaseCfg() {
    const cfg = window.SUPABASE_CONFIG;
    if (cfg && typeof cfg.url === 'string' && cfg.url.trim() && typeof cfg.key === 'string' && cfg.key.trim()) {
      return {
        url: cfg.url.trim().replace(/\/+$/, ''),
        key: cfg.key.trim(),
        bucket: (cfg.storageBucket || 'portal-materials').trim()
      };
    }
    return null;
  }

  function buildSupabaseHeaders(sbKey, extra) {
    const h = Object.assign({ apikey: sbKey }, extra || {});
    // Legacy anon JWT keys start with "eyJ"; 2026 sb_publishable_ keys go only in `apikey`
    if (sbKey.indexOf('eyJ') === 0) {
      h.Authorization = 'Bearer ' + sbKey;
    }
    return h;
  }

  function base64ToUint8Array(dataUrl) {
    const raw = String(dataUrl || '').replace(/^data:[^;]+;base64,/, '');
    const bin = window.atob(raw);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  async function supabaseRpc(sb, fnName, params) {
    const res = await window.fetch(sb.url + '/rest/v1/rpc/' + fnName, {
      method: 'POST',
      headers: buildSupabaseHeaders(sb.key, { 'Content-Type': 'application/json' }),
      body: JSON.stringify(params || {})
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error((data && (data.message || data.error)) || 'Ошибка обращения к базе Supabase');
    }
    if (data && data.ok === false) {
      throw new Error(data.error || 'Ошибка выполнения запроса');
    }
    return data;
  }

  async function supabaseApiDispatch(sb, path, bodyObj) {
    const b = bodyObj || {};
    if (path === '/api/bootstrap') {
      return supabaseRpc(sb, 'portal_bootstrap', { p_token: State.token || '' });
    }
    if (path === '/api/auth/register') {
      return supabaseRpc(sb, 'portal_register_student', {
        p_first_name: b.firstName,
        p_last_name: b.lastName,
        p_grade_key: b.gradeKey,
        p_password: b.password
      });
    }
    if (path === '/api/auth/login') {
      return supabaseRpc(sb, 'portal_login_student', {
        p_first_name: b.firstName,
        p_last_name: b.lastName,
        p_password: b.password
      });
    }
    if (path === '/api/auth/teacher-login') {
      return supabaseRpc(sb, 'portal_teacher_login', { p_password: b.password });
    }
    if (path === '/api/auth/logout') {
      return supabaseRpc(sb, 'portal_logout', { p_token: State.token || '' });
    }
    if (path === '/api/student/grade') {
      return supabaseRpc(sb, 'portal_set_student_grade', {
        p_token: State.token || '',
        p_grade_key: b.gradeKey
      });
    }
    if (path === '/api/teacher/overview') {
      return supabaseRpc(sb, 'portal_teacher_overview', { p_token: State.token || '' });
    }
    if (path === '/api/teacher/student-action') {
      if (!ACCESS_FEATURE && (b.action === 'grant-access' || b.action === 'revoke-access')) {
        return Promise.reject(new Error('Платный доступ временно отключён — все игры открыты.'));
      }
      if (b.action === 'grant-access' || b.action === 'revoke-access') {
        return supabaseRpc(sb, 'portal_teacher_grant_access', {
          p_token: State.token || '',
          p_student_id: b.studentId,
          p_action: b.action === 'revoke-access' ? 'revoke' : 'grant',
          p_months: Math.max(1, Math.round(Number(b.months) || 1))
        });
      }
      return supabaseRpc(sb, 'portal_teacher_student_action', {
        p_token: State.token || '',
        p_action: b.action,
        p_student_id: b.studentId,
        p_new_password: b.newPassword || ''
      });
    }
    if (!ACCESS_FEATURE && (path === '/api/promo/redeem' || path === '/api/teacher/promos')) {
      return Promise.reject(new Error('Платный доступ временно отключён — все игры открыты.'));
    }
    if (path === '/api/promo/redeem') {
      return supabaseRpc(sb, 'portal_redeem_promo', {
        p_token: State.token || '',
        p_code: String(b.code || '')
      });
    }
    if (path === '/api/teacher/promos') {
      const action = String(b.action || 'list');
      if (action === 'list') {
        return supabaseRpc(sb, 'portal_teacher_promos', { p_token: State.token || '' });
      }
      return supabaseRpc(sb, 'portal_teacher_promo_action', {
        p_token: State.token || '',
        p_action: action,
        p_promo_id: b.promoId || '',
        p_code: b.code || '',
        p_months: Math.max(1, Math.round(Number(b.months) || 1)),
        p_max_uses: Math.max(1, Math.round(Number(b.maxUses) || 1)),
        p_note: b.note || ''
      });
    }
    if (path === '/api/teacher/materials') {
      let attachment = null;
      if (b.fileName && (b.rawFile || b.fileDataBase64)) {
        const dotIdx = b.fileName.lastIndexOf('.');
        const ext = dotIdx !== -1 ? b.fileName.slice(dotIdx).toLowerCase().replace(/[^.a-z0-9]/g, '') : '.bin';
        const storedName = 'file_' + Date.now() + '_' + Math.random().toString(16).slice(2, 10) + (ext || '.bin');
        const uploadBody = b.rawFile ? b.rawFile : base64ToUint8Array(b.fileDataBase64);
        const mimeType = b.mimeType || (b.rawFile && b.rawFile.type) || 'application/octet-stream';

        const upRes = await window.fetch(
          sb.url + '/storage/v1/object/' + encodeURIComponent(sb.bucket) + '/' + encodeURIComponent(storedName),
          {
            method: 'POST',
            headers: buildSupabaseHeaders(sb.key, {
              'Content-Type': mimeType,
              'x-upsert': 'true'
            }),
            body: uploadBody
          }
        );
        if (!upRes.ok) {
          let errText = 'Не удалось загрузить файл в Supabase Storage.';
          try {
            const ej = await upRes.json();
            if (ej && (ej.message || ej.error)) errText = ej.message || ej.error;
          } catch (_) {}
          throw new Error(errText);
        }
        const sizeBytes = b.fileSize || (uploadBody && uploadBody.byteLength) || (uploadBody && uploadBody.size) || 0;
        attachment = {
          fileName: b.fileName,
          originalName: b.fileName,
          storedName,
          sizeBytes,
          url: sb.url + '/storage/v1/object/public/' + encodeURIComponent(sb.bucket) + '/' + encodeURIComponent(storedName)
        };
      }
      return supabaseRpc(sb, 'portal_teacher_add_material', {
        p_token: State.token || '',
        p_title: b.title,
        p_grade_key: b.gradeKey,
        p_category: b.category,
        p_summary: b.summary,
        p_content: b.content,
        p_attachment: attachment
      });
    }
    if (path === '/api/teacher/materials/delete') {
      const delData = await supabaseRpc(sb, 'portal_teacher_delete_material', {
        p_token: State.token || '',
        p_material_id: b.materialId
      });
      if (delData && delData.storedName) {
        window
          .fetch(
            sb.url + '/storage/v1/object/' + encodeURIComponent(sb.bucket) + '/' + encodeURIComponent(delData.storedName),
            {
              method: 'DELETE',
              headers: buildSupabaseHeaders(sb.key)
            }
          )
          .catch(() => {});
      }
      return delData;
    }
    if (path === '/api/teacher/settings') {
      return supabaseRpc(sb, 'portal_teacher_save_settings', {
        p_token: State.token || '',
        p_site_title: b.siteTitle,
        p_tutor_name: b.tutorName,
        p_subtitle: b.subtitle,
        p_welcome_note: b.welcomeNote,
        p_contact_text: b.contactText,
        p_new_teacher_password: b.newTeacherPassword || ''
      });
    }
    throw new Error('Неизвестный маршрут: ' + path);
  }

  async function apiRequest(path, method, bodyObj) {
    const sb = getSupabaseCfg();
    if (sb) {
      return supabaseApiDispatch(sb, path, bodyObj);
    }

    const headers = { 'Content-Type': 'application/json' };
    if (State.token) {
      headers.Authorization = 'Bearer ' + State.token;
    }
    const cleanPayload = bodyObj ? Object.assign({}, bodyObj) : undefined;
    if (cleanPayload && cleanPayload.rawFile) {
      delete cleanPayload.rawFile;
    }
    const opts = { method: method || 'GET', headers };
    if (cleanPayload !== undefined) {
      opts.body = JSON.stringify(cleanPayload);
    }
    const relPath = path.startsWith('/') ? '.' + path : path;
    const res = await window.fetch(relPath, opts);
    const data = await res.json();
    if (!res.ok || data.error) {
      throw new Error(data.error || 'Ошибка запроса к серверу');
    }
    return data;
  }

  // На случай открытия файла напрямую без запущенного Node-сервера
  function getOfflineDB() {
    try {
      const raw = safeGet('chem_portal_offline_db', '');
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const seed = {
      settings: Object.assign({}, State.settings),
      students: [],
      materials: [
        {
          id: 'mat-demo-1',
          title: 'Топ тривиальных названий для ОГЭ (8–9 класс)',
          gradeKey: 'oge',
          category: 'Неорганика · Шпаргалка',
          summary: 'Главные тривиальные названия щелочей, соды и купоросов.',
          content:
            '### Обязательные названия ОГЭ\n- **Каустическая сода** — NaOH\n- **Кальцинированная сода** — Na₂CO₃\n- **Питьевая сода** — NaHCO₃\n- **Гашёная известь** — Ca(OH)₂\n- **Медный купорос** — CuSO₄·5H₂O',
          attachment: null,
          createdAt: new Date().toISOString()
        }
      ]
    };
    safeSet('chem_portal_offline_db', JSON.stringify(seed));
    return seed;
  }

  async function loadBootstrap() {
    State.loading = true;
    render();
    try {
      const data = await apiRequest('/api/bootstrap', 'GET');
      State.offlineDemoMode = false;
      State.settings = data.settings || State.settings;
      State.role = data.role || 'guest';
      State.student = data.student || null;
      State.materials = data.materials || [];
      if (State.role === 'teacher') {
        const ov = await apiRequest('/api/teacher/overview', 'GET');
        State.teacherOverview = ov;
        await loadTeacherPromos(true);
      }
    } catch (_) {
      State.offlineDemoMode = true;
      const db = getOfflineDB();
      State.settings = db.settings;
      State.materials = db.materials;
      State.role = 'guest';
      State.student = null;
    }
    State.loading = false;
    document.title = State.settings.siteTitle || 'Школа химии · ОГЭ и ЕГЭ';
    render();
  }
  // ==================== РЕНДЕР ШАПКИ ====================
  function renderHeader() {
    const s = State.settings;
    let rightUserHTML = '';

    if (State.role === 'student' && State.student) {
      const st = State.student;
      const initials =
        (st.firstName ? st.firstName[0] : 'У').toUpperCase() +
        (st.lastName ? st.lastName[0] : '').toUpperCase();
      const gMeta = GRADE_META[st.gradeKey] || GRADE_META.oge;
      const rankMeta = getStudentRank(st.stats.xp || 0);
      rightUserHTML = `
        <div class="user-chip">
          <div class="user-avatar">${escapeHTML(initials)}</div>
          <div>
            <div class="user-chip-name">${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)}</div>
            <div class="user-chip-sub">Ур. ${rankMeta.level} · ${st.stats.xp || 0} XP · ${escapeHTML(gMeta.short)}</div>
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-action="logout">Выйти</button>
      `;
    } else if (State.role === 'teacher') {
      rightUserHTML = `
        <div class="user-chip">
          <div class="user-avatar">ПР</div>
          <div>
            <div class="user-chip-name">Панель репетитора</div>
            <div class="user-chip-sub">Администратор портала</div>
          </div>
        </div>
        <button type="button" class="btn btn-sm" data-action="logout">Выйти</button>
      `;
    }

    return `
      <header class="portal-header">
        <div class="brand-wrap" data-action="brand-home" role="button" tabindex="0">
          <div class="brand-mark">${ICONS.flask}</div>
          <div>
            <div class="brand-name">${escapeHTML(s.siteTitle)}</div>
            <div class="brand-tutor">${escapeHTML(s.tutorName)}</div>
          </div>
        </div>
        <div class="header-right">
          ${rightUserHTML}
          <button type="button" class="btn btn-icon" data-action="toggle-theme" title="Переключить тему оформления">
            ${State.theme === 'light' ? ICONS.moon : ICONS.sun}
          </button>
        </div>
      </header>
    `;
  }
  // ==================== ЭКРАН ВХОДА И РЕГИСТРАЦИИ ====================
  function renderAuthGate() {
    const s = State.settings;
    const alertHTML = State.authAlert
      ? `<div class="alert-box ${State.authAlert.kind === 'error' ? 'alert-error' : 'alert-success'}">${escapeHTML(
          State.authAlert.text
        )}</div>`
      : '';

    let formHTML = '';
    if (State.authTab === 'register') {
      formHTML = `
        <h2 style="margin:0 0 6px; font-size:1.3rem;">Создание личного кабинета ученика</h2>
        <p style="margin:0 0 16px; font-size:0.86rem; color:var(--text-secondary);">
          Введите ваши <b>Имя</b> и <b>Фамилию</b>, выберите класс — и получите доступ к играм, материалам и статистике подготовки.
        </p>
        ${alertHTML}
        <form id="form-register" onsubmit="return false;">
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label" for="reg-first-name">Имя *</label>
              <input class="form-input" id="reg-first-name" type="text" placeholder="Например: Анна" autocomplete="given-name" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="reg-last-name">Фамилия *</label>
              <input class="form-input" id="reg-last-name" type="text" placeholder="Например: Смирнова" autocomplete="family-name" required />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Ваш класс / направление подготовки *</label>
            <div class="grade-selector">
              ${['oge', 'org10', 'ege']
                .map((gk) => {
                  const m = GRADE_META[gk];
                  return `
                    <button type="button" class="grade-option ${State.regGradeKey === gk ? 'active' : ''}" data-action="select-reg-grade" data-grade="${gk}">
                      <div class="grade-option-title">${escapeHTML(m.short)}</div>
                      <div class="grade-option-sub">${escapeHTML(m.sub)}</div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-password">Придумайте пароль или PIN-код (от 3 символов) *</label>
            <div style="display:flex; gap:8px;">
              <input class="form-input" id="reg-password" type="${State.showPassword ? 'text' : 'password'}" placeholder="Личный пароль для входа с любого устройства" required />
              <button type="button" class="btn btn-icon" data-action="toggle-show-pass" title="Показать / скрыть пароль">
                ${State.showPassword ? ICONS.eyeOff : ICONS.eye}
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-lg btn-block" data-action="submit-register">
            ${ICONS.rocket}<span>Зарегистрироваться и войти в кабинет</span>
          </button>
        </form>
      `;
    } else if (State.authTab === 'login') {
      formHTML = `
        <h2 style="margin:0 0 6px; font-size:1.3rem;">Вход в личный кабинет</h2>
        <p style="margin:0 0 16px; font-size:0.86rem; color:var(--text-secondary);">
          Введите ваши <b>Имя</b>, <b>Фамилию</b> и пароль, указанные при регистрации.
        </p>
        ${alertHTML}
        <form id="form-login" onsubmit="return false;">
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label" for="login-first-name">Имя *</label>
              <input class="form-input" id="login-first-name" type="text" placeholder="Анна" autocomplete="given-name" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="login-last-name">Фамилия *</label>
              <input class="form-input" id="login-last-name" type="text" placeholder="Смирнова" autocomplete="family-name" required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="login-password">Пароль *</label>
            <div style="display:flex; gap:8px;">
              <input class="form-input" id="login-password" type="${State.showPassword ? 'text' : 'password'}" placeholder="Ваш пароль" required />
              <button type="button" class="btn btn-icon" data-action="toggle-show-pass" title="Показать / скрыть пароль">
                ${State.showPassword ? ICONS.eyeOff : ICONS.eye}
              </button>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-lg btn-block" data-action="submit-login">
            ${ICONS.key}<span>Войти в личный кабинет</span>
          </button>
        </form>
      `;
    } else {
      formHTML = `
        <h2 style="margin:0 0 6px; font-size:1.3rem;">${ICONS.lock}<span>Вход для преподавателя</span></h2>
        <p style="margin:0 0 16px; font-size:0.86rem; color:var(--text-secondary);">
          Закрытая панель управления: статистика учеников, загрузка файлов/конспектов и настройка сайта.
        </p>
        ${alertHTML}
        <form id="form-teacher" onsubmit="return false;">
          <div class="form-group">
            <label class="form-label" for="teacher-password">Пароль преподавателя *</label>
            <div style="display:flex; gap:8px;">
              <input class="form-input" id="teacher-password" type="${State.showPassword ? 'text' : 'password'}" placeholder="Введите пароль администратора" required />
              <button type="button" class="btn btn-icon" data-action="toggle-show-pass" title="Показать / скрыть пароль">
                ${State.showPassword ? ICONS.eyeOff : ICONS.eye}
              </button>
            </div>
          </div>
          <button type="button" class="btn btn-indigo btn-lg btn-block" data-action="submit-teacher-login">
            Открыть панель управления →
          </button>
        </form>
      `;
    }

    return `
      <main class="portal-container">
        <div class="auth-layout">
          <section class="hero-panel">
            <div class="hero-eyebrow">${ICONS.spark}<span>Подготовка к ОГЭ, 10 классу и ЕГЭ по химии</span></div>
            <h1 class="hero-title">${escapeHTML(s.siteTitle)}</h1>
            <p class="hero-subtitle">${escapeHTML(s.subtitle)}</p>

            <div class="hero-features">
              <div class="hero-feat">
                <div class="hero-feat-title">${ICONS.game}<span>18 игр и тренажёров</span></div>
                <div class="hero-feat-desc">«ХимМемо», «Найди ошибку», «ОВР-баланс», «Пробирка», «Растворы», «Электролизёр», «Путь превращений», «Угадай элемент» и ещё девять тренажёров — с автосохранением XP и достижениями.</div>
              </div>
              <div class="hero-feat">
                <div class="hero-feat-title">${ICONS.ruler}<span>Задачи без повторов</span></div>
                <div class="hero-feat-desc">Решённые расчётные задачи сохраняются в личный кабинет ученика и больше не попадаются второй раз.</div>
              </div>
              <div class="hero-feat">
                <div class="hero-feat-title">${ICONS.book}<span>Конспекты и справочник веществ</span></div>
                <div class="hero-feat-desc">Методички и файлы от преподавателя плюс интерактивный справочник тривиальных названий для ОГЭ и ЕГЭ.</div>
              </div>
              <div class="hero-feat">
                <div class="hero-feat-title">${ICONS.chart}<span>Личный кабинет</span></div>
                <div class="hero-feat-desc">Вход по Имени и Фамилии: прогресс по уровням задач, точность ответов, история игр и ранг ученика.</div>
              </div>
            </div>

            <div class="tutor-contact-bar">
              <span>${ICONS.teacher} <b>${escapeHTML(s.tutorName)}</b></span>
              <span>${escapeHTML(s.contactText)}</span>
            </div>
          </section>

          <section class="auth-card">
            <div class="auth-tabs">
              <button type="button" class="auth-tab ${State.authTab === 'register' ? 'active' : ''}" data-action="switch-auth-tab" data-tab="register">
                Регистрация
              </button>
              <button type="button" class="auth-tab ${State.authTab === 'login' ? 'active' : ''}" data-action="switch-auth-tab" data-tab="login">
                Вход ученика
              </button>
              <button type="button" class="auth-tab ${State.authTab === 'teacher' ? 'active' : ''}" data-action="switch-auth-tab" data-tab="teacher" title="Панель репетитора">
                ${ICONS.lock}<span>Учитель</span>
              </button>
            </div>
            ${formHTML}
          </section>
        </div>
      </main>
    `;
  }
  // ==================== ЛИЧНЫЙ КАБИНЕТ УЧЕНИКА ====================
  // Новые тренажёры на общем движке quiz-core.js: у них только уровни ОГЭ и ЕГЭ.
  const NEW_QUIZ_SLUGS = ['chem-memo', 'chem-error-hunt', 'chem-redox', 'chem-lab-tube', 'chem-solutions', 'chem-electrolysis', 'chem-path', 'chem-guess-element', 'chem-homologs'];

  function renderStudentCabinet() {
    const st = State.student;
    const gMeta = GRADE_META[st.gradeKey] || GRADE_META.oge;
    const rank = getStudentRank(st.stats.xp || 0);
    const gradePool = getSubstancesForGrade(st.gradeKey);
    const masteredSet = getMasteredCompoundsSet(st.stats.masteredSubstances);
    const probProg = getProblemsProgress(st.stats.masteredSubstances);
    const achievementProgress = getAchievementProgress(st);
    const levelMeta = ACHIEVEMENT_API ? ACHIEVEMENT_API.levelFromXp(st.stats.xp || 0) : { level: rank.level, current: rank.levelCurrent, next: rank.levelNext, progress: rank.levelProgress };
    const masteredInGrade = gradePool.filter((item) => masteredSet.has(item.id)).length;
    const masteredPct = gradePool.length > 0 ? Math.min(100, Math.round((masteredInGrade / gradePool.length) * 100)) : 0;
    const xpPct = levelMeta.progress;

    const navHTML = `
      <nav class="cabinet-nav" role="tablist" aria-label="Разделы кабинета">
        <button type="button" role="tab" aria-selected="${State.studentTab === 'dashboard'}" class="nav-tab ${State.studentTab === 'dashboard' ? 'active' : ''}" data-action="switch-student-tab" data-tab="dashboard">
          Мой кабинет
        </button>
        <button type="button" role="tab" aria-selected="${State.studentTab === 'games'}" class="nav-tab ${State.studentTab === 'games' ? 'active' : ''}" data-action="switch-student-tab" data-tab="games">
          Тренажёры
        </button>
        <button type="button" role="tab" aria-selected="${State.studentTab === 'mistakes'}" class="nav-tab ${State.studentTab === 'mistakes' ? 'active' : ''}" data-action="switch-student-tab" data-tab="mistakes">
          Мои ошибки
        </button>
        <button type="button" role="tab" aria-selected="${State.studentTab === 'materials'}" class="nav-tab ${State.studentTab === 'materials' ? 'active' : ''}" data-action="switch-student-tab" data-tab="materials">
          Материалы (${State.materials.length})
        </button>
        <button type="button" role="tab" aria-selected="${State.studentTab === 'directory'}" class="nav-tab ${State.studentTab === 'directory' ? 'active' : ''}" data-action="switch-student-tab" data-tab="directory">
          Справочник (${SUBSTANCES_LIST.length})
        </button>
        <button type="button" role="tab" aria-selected="${State.studentTab === 'achievements'}" class="nav-tab ${State.studentTab === 'achievements' ? 'active' : ''}" data-action="switch-student-tab" data-tab="achievements">
          Достижения (${achievementProgress.unlocked.length}/${achievementProgress.list.length})
        </button>
      </nav>

      <nav class="mobile-tabbar" aria-label="Быстрая навигация">
        <button type="button" class="${State.studentTab === 'dashboard' ? 'on' : ''}" data-action="switch-student-tab" data-tab="dashboard"><span>${ICONS.chart}</span>Кабинет</button>
        <button type="button" class="${State.studentTab === 'games' ? 'on' : ''}" data-action="switch-student-tab" data-tab="games"><span>${ICONS.game}</span>Игры</button>
        <button type="button" class="${State.studentTab === 'mistakes' ? 'on' : ''}" data-action="switch-student-tab" data-tab="mistakes"><span>${ICONS.flag}</span>Ошибки</button>
        <button type="button" class="${State.studentTab === 'achievements' ? 'on' : ''}" data-action="switch-student-tab" data-tab="achievements"><span>${ICONS.medal}</span>Награды</button>
      </nav>
    `;

    const achIcon = (item) => {
      if (item.done) return ICONS.check;
      const map = {
        'Старт': ICONS.bolt,
        'Результаты': ICONS.medal,
        'Исследование': ICONS.flask,
        'Уровни': ICONS.stairs,
        'Прогресс': ICONS.chart,
        'Органика': ICONS.leaf,
        'Опыт': ICONS.spark,
        'Активность': ICONS.calendar,
        'Игры': ICONS.game
      };
      return map[item.category] || ICONS.spark;
    };
    const actionBySlug = {
      'chem-truth-lies': 'launch-truth-lies',
      'chem-problems': 'launch-problems',
      'chem-classifier': 'launch-classifier',
      'chemical-domino': 'launch-domino',
      'chem-wordle': 'launch-wordle',
      'chem-synthesis': 'launch-synthesis',
      'chem-craft': 'launch-craft',
      'chem-isomer-detective': 'launch-isomer',
      'chem-organic-life': 'launch-life',
      'chem-memo': 'launch-quiz-game',
      'chem-error-hunt': 'launch-quiz-game',
      'chem-redox': 'launch-quiz-game',
      'chem-lab-tube': 'launch-quiz-game',
      'chem-solutions': 'launch-quiz-game',
      'chem-electrolysis': 'launch-quiz-game',
      'chem-path': 'launch-quiz-game',
      'chem-guess-element': 'launch-quiz-game',
      'chem-homologs': 'launch-quiz-game'
    };
    const levelFor = (slug) => {
      if (slug === 'chem-truth-lies') return st.gradeKey === 'ege' ? 'ege' : 'oge';
      if (slug === 'chemical-domino') return st.gradeKey;
      if (slug === 'chem-homologs') return 'org10';
      if (slug === 'chem-isomer-detective' || slug === 'chem-organic-life') return st.gradeKey === 'ege' ? 'ege' : 'org10';
      if (NEW_QUIZ_SLUGS.indexOf(slug) !== -1) return st.gradeKey === 'oge' ? 'oge' : 'ege';
      return st.gradeKey === 'ege' ? 'ege' : 'oge';
    };
    const activeGames = GAMES_CATALOG.filter((game) => game.status === 'active');
    const LEVEL_MAP = {
      'chem-truth-lies': ['oge', 'ege'],
      'chem-problems': ['oge', 'ege'],
      'chem-classifier': ['oge', 'org10', 'ege'],
      'chemical-domino': ['oge', 'org10', 'ege'],
      'chem-wordle': ['oge', 'ege'],
      'chem-synthesis': ['oge', 'ege'],
      'chem-craft': ['oge', 'ege'],
      'chem-isomer-detective': ['org10', 'ege'],
      'chem-organic-life': ['org10', 'ege'],
      'chem-memo': ['oge', 'ege'],
      'chem-error-hunt': ['oge', 'ege'],
      'chem-redox': ['oge', 'ege'],
      'chem-lab-tube': ['oge', 'ege'],
      'chem-solutions': ['oge', 'ege'],
      'chem-electrolysis': ['oge', 'ege'],
      'chem-path': ['oge', 'ege'],
      'chem-guess-element': ['oge', 'ege'],
      'chem-homologs': ['org10', 'oxy']
    };
    const countFor = (key) => activeGames.filter((game) => (LEVEL_MAP[game.slug] || []).includes(key)).length;
    const gameState = (game) => {
      if (game.slug === 'chem-problems') return probProg.totalSolved + ' / ' + probProg.totalCount;
      const gs = getGameStats(st, game.slug, {});
      return gs.best ? gs.best + '%' : 'новая';
    };
    const gameRow = (game, opts) => {
      const o = opts || {};
      const sub = o.sub || game.badges.slice(0, 2).join(' · ');
      return `<button type="button" class="qp-row${o.done ? ' done' : ''}" data-action="${actionBySlug[game.slug]}" data-slug="${game.slug}" data-level="${escapeHTML(levelFor(game.slug))}">
        <span class="i">${gameIcon(game.slug)}</span>
        <span class="t">${escapeHTML(game.title)}<small>${escapeHTML(sub)}</small></span>
        <span class="tag">${escapeHTML(game.badges[0] || '')}</span>
        <span class="st">${gameState(game)}</span>
      </button>`;
    };

    let bodyHTML = '';

    if (State.studentTab === 'dashboard') {
      const history = st.gameHistory || [];
      const recent = history.slice(0, 3);
      const unlockedAch = achievementProgress.unlocked.slice(0, 3);
      const dotFilled = Math.round(probProg.totalPct / 10);
      const dots = Array.from({ length: 10 }, (_, i) => `<i class="${i < dotFilled ? 'f' : ''}"></i>`).join('');
      const isNewbie = history.length === 0 && !(Number(st.stats.xp) > 0);
      const lastGame = history.find((item) => item && actionBySlug[item.gameSlug]);
      const contSlug = lastGame ? lastGame.gameSlug : 'chem-problems';
      const contGame = activeGames.find((game) => game.slug === contSlug) || activeGames[0];
      const contIsProblems = contGame.slug === 'chem-problems';
      const contAction = actionBySlug[contGame.slug] || 'launch-problems';
      const contLevel = levelFor(contGame.slug);
      const contNote = contIsProblems
        ? `${probProg.totalSolved} из ${probProg.totalCount} решено · ${probProg.totalPct}%`
        : lastGame
          ? `${lastGame.accuracy || 0}% точности в прошлый раз · ${formatDateShort(lastGame.playedAt)}`
          : 'первый запуск';
      const restGames = activeGames.filter((game) => game.slug !== contGame.slug).slice(0, 5);

      const startCard = `
        <section class="qp-continue qp-start">
          <div>
            <div class="k">С чего начать</div>
            <h2>Первая задача — за две минуты</h2>
            <p>28 задач с проверкой и разбором: одна решённая задача открывает первое достижение, а прогресс сохраняется само.</p>
          </div>
          <div class="qp-go qp-go-row">
            <button type="button" class="btn btn-primary" data-action="launch-problems">Решать задачу →</button>
            <button type="button" class="btn" data-action="switch-student-tab" data-tab="games">Выбрать игру</button>
          </div>
        </section>`;

      const continueCard = `
        <section class="qp-continue">
          <div>
            <div class="k">Продолжить</div>
            <h2>${escapeHTML(contGame.title)}</h2>
            <p>${escapeHTML(contNote)}</p>
            ${contIsProblems ? `<div class="qp-dots">${dots}</div>` : ''}
          </div>
          <div class="qp-go"><button type="button" class="btn btn-primary" data-action="${contAction}" data-level="${escapeHTML(contLevel)}">${contIsProblems ? 'Решать →' : 'Продолжить →'}</button></div>
        </section>`;

      const accessUntilText = ACCESS_FEATURE && st.accessActive ? formatAccessUntil(st.accessUntil) : '';
      const accessCard = !ACCESS_FEATURE ? '' : st.accessActive
        ? `<section class="qp-access qp-access-on">
            <div class="qp-access-main">
              <span class="qp-access-badge">${ICONS.medal} Полный доступ</span>
              <b>Открыты все тренажёры и «Мои ошибки»</b>
              <small>Действует до ${escapeHTML(accessUntilText)}${st.accessSource === 'promo' ? ' · активирован промокод' : ''}</small>
            </div>
          </section>`
        : `<section class="qp-access">
            <div class="qp-access-main">
              <span class="qp-access-badge muted">${ICONS.key} Бесплатный доступ</span>
              <b>Есть промокод от преподавателя?</b>
              <small>Введите код — и откроется полный доступ к тренажёрам на весь срок.</small>
            </div>
            <button type="button" class="btn" data-action="open-promo">Ввести промокод</button>
          </section>`;

      bodyHTML = `
        <section class="qp-hi">
          <div class="kicker">${escapeHTML(gMeta.short)} · уровень ${levelMeta.level} · ${escapeHTML(rank.title)}</div>
          <h1>${escapeHTML(st.firstName)}, продолжим?</h1>
          <p>Решено ${probProg.totalSolved} из ${probProg.totalCount} задач, открыто ${achievementProgress.unlocked.length} из ${achievementProgress.list.length} достижений. Ниже — то, что стоит открыть первым.</p>
        </section>

        ${isNewbie ? startCard : continueCard}

        ${accessCard}

        <section class="qp-levels">
          <button type="button" class="qp-lv ${st.gradeKey === 'oge' ? 'current' : ''}" data-action="change-student-grade" data-grade="oge">
            <span class="n">8–9 класс</span><span class="c">${countFor('oge')} игр · ОГЭ</span><span class="g">Открыть игры →</span>
          </button>
          <button type="button" class="qp-lv ${st.gradeKey === 'org10' ? 'current' : ''}" data-action="change-student-grade" data-grade="org10">
            <span class="n">10 класс</span><span class="c">${countFor('org10')} игры · органика</span><span class="g">Изомеры, органика →</span>
          </button>
          <button type="button" class="qp-lv ${st.gradeKey === 'ege' ? 'current' : ''}" data-action="change-student-grade" data-grade="ege">
            <span class="n">11 класс</span><span class="c">${countFor('ege')} игр · ЕГЭ</span><span class="g">ЕГЭ-уровни →</span>
          </button>
        </section>

        <div class="qp-sec"><h2>Ещё игры</h2><button type="button" data-action="switch-student-tab" data-tab="games">Все ${activeGames.length} →</button></div>
        <section class="qp-list">${restGames.map((game) => gameRow(game)).join('')}</section>

        <section class="qp-strip">
          ${unlockedAch.length ? unlockedAch.map((a) => `<span class="s"><i>${ICONS.check}</i>${escapeHTML(a.title)}</span>`).join('') : '<span class="s">Пока нет достижений — откройте любую игру</span>'}
          <span class="more">${achievementProgress.unlocked.length} из ${achievementProgress.list.length} · <button type="button" data-action="switch-student-tab" data-tab="achievements">все</button></span>
        </section>

        <div class="qp-sec"><h2>Последняя активность</h2><button type="button" data-action="switch-student-tab" data-tab="mistakes">Мои ошибки →</button></div>
        <section class="qp-hist">
          ${recent.length ? recent.map((item) => `<div class="row"><span class="ok">${item.won ? '✓' : '·'}</span><div><b>${escapeHTML(item.gameTitle)}</b><small>${formatDateShort(item.playedAt)} · ${item.accuracy}% точности</small></div><strong>+${item.earnedXp || 0} XP</strong></div>`).join('') : '<div class="empty-state">Пока нет завершённых игр. Начните с любого тренажёра.</div>'}
        </section>
      `;
    } else if (State.studentTab === 'games') {
      const activeGames = GAMES_CATALOG.filter((game) => game.status === 'active');
      const actionBySlug = {
        'chem-truth-lies': 'launch-truth-lies',
        'chem-problems': 'launch-problems',
        'chem-classifier': 'launch-classifier',
        'chemical-domino': 'launch-domino',
        'chem-wordle': 'launch-wordle',
        'chem-synthesis': 'launch-synthesis',
        'chem-craft': 'launch-craft',
        'chem-isomer-detective': 'launch-isomer',
        'chem-organic-life': 'launch-life',
        'chem-memo': 'launch-quiz-game',
        'chem-error-hunt': 'launch-quiz-game',
        'chem-redox': 'launch-quiz-game',
        'chem-lab-tube': 'launch-quiz-game',
        'chem-solutions': 'launch-quiz-game',
        'chem-electrolysis': 'launch-quiz-game',
        'chem-path': 'launch-quiz-game',
        'chem-guess-element': 'launch-quiz-game',
        'chem-homologs': 'launch-quiz-game'
      };
      const levelFor = (slug) => {
        if (slug === 'chem-truth-lies') return st.gradeKey === 'ege' ? 'ege' : 'oge';
        if (slug === 'chemical-domino') return st.gradeKey;
        if (slug === 'chem-homologs') return 'org10';
      if (slug === 'chem-isomer-detective' || slug === 'chem-organic-life') return st.gradeKey === 'ege' ? 'ege' : 'org10';
        return st.gradeKey === 'ege' ? 'ege' : 'oge';
      };
      bodyHTML = `
        <div class="qp-cat-head">
          <div>
            <div class="student-home-kicker">Каталог</div>
            <h1>Все тренажёры</h1>
            <p>${activeGames.length} игр: правила показываются до старта, разбор — после ответа. Результаты сохраняются в XP.</p>
          </div>
        </div>
        <div class="qp-chips">
          ${['oge', 'org10', 'ege'].map((gk) => `<button type="button" class="pill-btn ${st.gradeKey === gk ? 'active' : ''}" data-action="change-student-grade" data-grade="${gk}">${escapeHTML(GRADE_META[gk].short)}</button>`).join('')}
        </div>
        <section class="qp-list">${activeGames.map((game) => gameRow(game)).join('')}</section>
      `;
    } else if (State.studentTab === 'achievements') {
      const astats = achievementProgress.stats || {};
      const unlockedSet = achievementProgress.unlockedSet;
      const ctx = {
        games: (astats.gameSlugs && astats.gameSlugs.size) || 0,
        xp: Number(st.stats.xp) || 0,
        solved: probProg.totalSolved,
        mastered: masteredInGrade,
        rounds: Number(st.stats.gamesPlayed) || (astats.history || []).length,
        wins: Number(st.stats.wins) || 0
      };
      const goalOf = (id) => {
        if (id === 'collector_3') return { have: ctx.games, need: 3 };
        if (id === 'collector_4') return { have: ctx.games, need: 4 };
        if (id === 'collector_7') return { have: ctx.games, need: 7 };
        if (id === 'collector_8') return { have: ctx.games, need: 8 };
        if (id === 'collector_9') return { have: ctx.games, need: 9 };
        if (id === 'xp_100') return { have: ctx.xp, need: 100 };
        if (id === 'xp_500') return { have: ctx.xp, need: 500 };
        if (id === 'xp_1000') return { have: ctx.xp, need: 1000 };
        if (id === 'problem_solver') return { have: ctx.solved, need: 5 };
        if (id === 'problem_solver_10') return { have: ctx.solved, need: 10 };
        if (id === 'substance_hunter') return { have: ctx.mastered, need: 20 };
        if (id === 'substance_hunter_50') return { have: ctx.mastered, need: 50 };
        if (id === 'three_rounds') return { have: ctx.rounds, need: 3 };
        if (id === 'ten_rounds') return { have: ctx.rounds, need: 10 };
        if (id === 'five_wins') return { have: ctx.wins, need: 5 };
        if (id === 'ten_wins') return { have: ctx.wins, need: 10 };
        return null;
      };
      const withGoal = achievementProgress.list.map((item) => {
        const goal = goalOf(item.id);
        const done = unlockedSet.has(item.id);
        const pct = goal ? Math.min(100, Math.round((Math.min(goal.have, goal.need) / goal.need) * 100)) : (done ? 100 : 0);
        return Object.assign({}, item, { done, goal, pct });
      });
      const nearest = withGoal
        .filter((item) => !item.done && item.goal && item.goal.have > 0)
        .sort((a, b) => b.pct - a.pct)
        .slice(0, 3);
      const categories = [];
      withGoal.forEach((item) => {
        const cat = item.category || 'Общее';
        let bucket = categories.find((c) => c.name === cat);
        if (!bucket) { bucket = { name: cat, items: [] }; categories.push(bucket); }
        bucket.items.push(item);
      });

      bodyHTML = `
        <div class="qp-cat-head">
          <div>
            <div class="student-home-kicker">Прогресс</div>
            <h1>Достижения</h1>
            <p>Открыто ${achievementProgress.unlocked.length} из ${achievementProgress.list.length}. Уровень ${levelMeta.level} · ${escapeHTML(rank.title)} · ${ctx.xp} XP.</p>
          </div>
        </div>
        <div class="bar"><i style="width:${xpPct}%"></i></div>
        <div class="barcap"><span>${levelMeta.current} / 100 XP до уровня ${levelMeta.level + 1}</span><span>${xpPct}%</span></div>

        ${nearest.length ? `<div class="qp-sec"><h2>Ближайшие цели</h2></div>
        <section class="qp-near">
          ${nearest.map((item) => `<div class="qp-near-item">
            <div class="qp-near-top"><b>${escapeHTML(item.title)}</b><span>${item.goal.have} из ${item.goal.need}</span></div>
            <div class="bar"><i style="width:${item.pct}%"></i></div>
          </div>`).join('')}
        </section>` : ''}

        <div class="qp-sec"><h2>Все достижения</h2><span class="muted" style="font-size:.78rem">${achievementProgress.unlocked.length} / ${achievementProgress.list.length}</span></div>
        ${categories.map((cat) => `
          <div class="qp-ach-group">
            <h3>${escapeHTML(cat.name)} <span>${cat.items.filter((i) => i.done).length}/${cat.items.length}</span></h3>
            <div class="qp-ach-grid">
              ${cat.items.map((item) => `<div class="qp-ach${item.done ? ' done' : ''}">
                <div class="qp-ach-ic">${achIcon(item)}</div>
                <div class="qp-ach-body">
                  <b>${escapeHTML(item.title)}</b>
                  <span>${escapeHTML(item.done ? 'Получено' : (item.goal ? item.goal.have + ' из ' + item.goal.need : item.hint))}</span>
                  ${item.done ? '' : `<div class="bar"><i style="width:${item.pct}%"></i></div>`}
                </div>
              </div>`).join('')}
            </div>
          </div>`).join('')}
      `;
    } else if (State.studentTab === 'mistakes') {
      const history = st.gameHistory || [];
      const byGame = {};
      history.forEach((item) => {
        if (!item || !item.gameSlug) return;
        const slug = item.gameSlug;
        if (!byGame[slug]) byGame[slug] = { slug, rounds: 0, accSum: 0, best: 0, last: item.playedAt };
        byGame[slug].rounds += 1;
        byGame[slug].accSum += Number(item.accuracy) || 0;
        byGame[slug].best = Math.max(byGame[slug].best, Number(item.accuracy) || 0);
      });
      const weakGames = Object.keys(byGame)
        .map((slug) => {
          const g = byGame[slug];
          const game = activeGames.find((item) => item.slug === slug);
          return Object.assign({}, g, {
            title: game ? game.title : slug,
            avg: Math.round(g.accSum / Math.max(1, g.rounds))
          });
        })
        .sort((a, b) => a.avg - b.avg)
        .filter((g) => g.avg < 80)
        .slice(0, 4);

      const solvedSet = new Set(st.stats.masteredSubstances || []);
      const unsolvedProblems = PROBLEMS_LIST.filter((p) => !solvedSet.has(p.id));
      const localMistakes = getLocalMistakes();

      bodyHTML = `
        <div class="qp-cat-head">
          <div>
            <div class="student-home-kicker">Разбор полётов</div>
            <h1>Мои ошибки</h1>
            <p>Что стоит повторить: слабые игры по точности, нерешённые задачи и вещества, на которых вы спотыкались в тренажёрах.</p>
          </div>
        </div>

        <div class="qp-sec"><h2>Слабые места по играм</h2></div>
        ${weakGames.length ? `<section class="qp-weak">
          ${weakGames.map((g) => `<div class="qp-weak-item">
            <div class="qp-weak-top"><b>${escapeHTML(g.title)}</b><span>${g.avg}% · ${g.rounds} ${g.rounds === 1 ? 'раунд' : 'раундов'}</span></div>
            <div class="bar"><i style="width:${g.avg}%"></i></div>
          </div>`).join('')}
        </section>` : `<div class="empty-state">${Object.keys(byGame).length ? 'Все игры проходят с точностью 80% и выше — так держать.' : 'Пока нет сыгранных раундов — точность появится после первой игры.'}</div>`}

        <div class="qp-sec"><h2>Нерешённые задачи</h2><span class="muted" style="font-size:.78rem">${unsolvedProblems.length} из ${PROBLEMS_LIST.length}</span></div>
        ${unsolvedProblems.length ? `<section class="qp-list">
          ${unsolvedProblems.slice(0, 6).map((p) => `<button type="button" class="qp-row" data-action="launch-problems">
            <span class="i">№${p.num}</span>
            <span class="t">${escapeHTML(p.text.slice(0, 80))}${p.text.length > 80 ? '…' : ''}<small>${p.level === 'easy' ? 'лёгкая' : 'среднетяжёлая'} · ${p.fields.length} ${p.fields.length === 1 ? 'поле' : 'поля'}</small></span>
            <span class="tag">${p.level === 'easy' ? 'лёгкий' : 'средний'}</span>
            <span class="st">решать →</span>
          </button>`).join('')}
        </section>` : '<div class="empty-state">Все задачи решены — отличная работа.</div>'}

        <div class="qp-sec"><h2>Вещества для повторения</h2></div>
        ${localMistakes.length ? localMistakes.map((group) => `<div class="qp-mist-group">
          <h3>${escapeHTML(group.title)} <span>${group.items.length}</span></h3>
          <div class="qp-chips">${group.items.slice(0, 12).map((name) => `<span class="tag">${escapeHTML(name)}</span>`).join('')}</div>
        </div>`).join('') : '<div class="empty-state">Ошибок из ХимВордла, Синтеза и Крафта пока нет. Они появятся здесь автоматически.</div>'}
      `;
    } else if (State.studentTab === 'materials') {
      const targetGrade = State.matFilterGrade === 'mine' ? st.gradeKey : State.matFilterGrade;
      const q = State.matSearch.trim().toLowerCase();
      const filtered = State.materials.filter((m) => {
        if (targetGrade !== 'all' && m.gradeKey !== 'all' && m.gradeKey !== targetGrade) {
          return false;
        }
        if (!q) return true;
        const hay = (m.title + ' ' + m.category + ' ' + m.summary + ' ' + m.content).toLowerCase();
        return hay.includes(q);
      });

      bodyHTML = `
        <div class="section-header">
          <div>
            <h1 style="margin:0 0 4px; font-size:1.45rem;">${ICONS.book}<span>Справочные материалы и конспекты</span></h1>
            <div style="color:var(--text-secondary); font-size:0.9rem;">Памятки, таблицы и файлы для скачивания, опубликованные вашим преподавателем.</div>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">
            <button type="button" class="pill-btn ${State.matFilterGrade === 'mine' ? 'active' : ''}" data-action="set-mat-grade" data-grade="mine">
              Мой класс (${escapeHTML(gMeta.short)})
            </button>
            <button type="button" class="pill-btn ${State.matFilterGrade === 'all' ? 'active' : ''}" data-action="set-mat-grade" data-grade="all">Все материалы</button>
            <button type="button" class="pill-btn ${State.matFilterGrade === 'oge' ? 'active' : ''}" data-action="set-mat-grade" data-grade="oge">8–9 ОГЭ</button>
            <button type="button" class="pill-btn ${State.matFilterGrade === 'org10' ? 'active' : ''}" data-action="set-mat-grade" data-grade="org10">10 Органика</button>
            <button type="button" class="pill-btn ${State.matFilterGrade === 'ege' ? 'active' : ''}" data-action="set-mat-grade" data-grade="ege">11 ЕГЭ</button>
          </div>
          <input class="form-input" id="mat-search-input" type="search" value="${escapeHTML(State.matSearch)}" placeholder="Поиск по конспектам..." style="max-width:280px;" />
        </div>

        ${
          filtered.length === 0
            ? `<div class="section-card" style="text-align:center; color:var(--text-secondary);">
                По выбранному фильтру материалов пока нет. Переключите вкладку на «Все материалы»!
              </div>`
            : `<div class="materials-grid">
                ${filtered
                  .map((m) => {
                    const gm = GRADE_META[m.gradeKey] || GRADE_META.all;
                    return `
                      <article class="material-card">
                        <div>
                          <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap;">
                            <span class="badge ${gm.badgeClass}">${escapeHTML(gm.short)}</span>
                            <span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHTML(m.category || 'Конспект')}</span>
                          </div>
                          <h3 class="material-title">${escapeHTML(m.title)}</h3>
                          <p class="material-summary">${escapeHTML(m.summary || 'Откройте материал для чтения или скачивания файла.')}</p>
                          ${
                            m.attachment
                              ? `<div style="margin-top:10px;">
                                  <span class="file-attachment-chip">${ICONS.file} ${escapeHTML(m.attachment.originalName)} (${formatBytes(
                                  m.attachment.sizeBytes
                                )})</span>
                                </div>`
                              : ''
                          }
                        </div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                          <button type="button" class="btn btn-primary btn-sm" data-action="open-material" data-id="${escapeHTML(m.id)}">
                            ${ICONS.book}<span>Открыть материал</span>
                          </button>
                          ${
                            m.attachment
                              ? `<a class="btn btn-sm" href="${escapeHTML(m.attachment.url)}" download="${escapeHTML(
                                  m.attachment.originalName
                                )}" target="_blank" rel="noopener">${ICONS.download}<span>Скачать файл</span></a>`
                              : ''
                          }
                        </div>
                      </article>
                    `;
                  })
                  .join('')}
              </div>`
        }
      `;
    } else if (State.studentTab === 'directory') {
      const targetGrade = State.dirFilterGrade === 'mine' ? st.gradeKey : State.dirFilterGrade;
      const pool = targetGrade === 'all' ? SUBSTANCES_LIST : getSubstancesForGrade(targetGrade);
      const q = State.dirSearch.trim().toLowerCase();

      const filtered = pool.filter((s) => {
        const isMastered = masteredSet.has(s.id);
        if (State.dirFilterStatus === 'mastered' && !isMastered) return false;
        if (State.dirFilterStatus === 'unseen' && isMastered) return false;
        if (!q) return true;
        const hay = (s.names.join(' ') + ' ' + s.formula + ' ' + s.systematic + ' ' + s.category).toLowerCase();
        return hay.includes(q);
      });

      bodyHTML = `
        <div class="section-header">
          <div>
            <h1 style="margin:0 0 4px; font-size:1.45rem;">${ICONS.flask}<span>Интерактивный справочник: 126 тривиальных названий</span></h1>
            <div style="color:var(--text-secondary); font-size:0.9rem;">Зелёной рамкой отмечены вещества, которые вы уже отработали в партиях «Химического домино».</div>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">
            <button type="button" class="pill-btn ${State.dirFilterGrade === 'mine' ? 'active' : ''}" data-action="set-dir-grade" data-grade="mine">Мой класс</button>
            <button type="button" class="pill-btn ${State.dirFilterGrade === 'all' ? 'active' : ''}" data-action="set-dir-grade" data-grade="all">Все (126)</button>
            <button type="button" class="pill-btn ${State.dirFilterGrade === 'oge' ? 'active' : ''}" data-action="set-dir-grade" data-grade="oge">8–9 ОГЭ (43)</button>
            <button type="button" class="pill-btn ${State.dirFilterGrade === 'org10' ? 'active' : ''}" data-action="set-dir-grade" data-grade="org10">10 Органика (57)</button>
          </div>
          <div class="filter-pills">
            <button type="button" class="pill-btn ${State.dirFilterStatus === 'all' ? 'active' : ''}" data-action="set-dir-status" data-status="all">Все</button>
            <button type="button" class="pill-btn ${State.dirFilterStatus === 'mastered' ? 'active' : ''}" data-action="set-dir-status" data-status="mastered">✓ Изучено (${masteredSet.size})</button>
            <button type="button" class="pill-btn ${State.dirFilterStatus === 'unseen' ? 'active' : ''}" data-action="set-dir-status" data-status="unseen">Новые</button>
          </div>
          <input class="form-input" id="dir-search-input" type="search" value="${escapeHTML(State.dirSearch)}" placeholder="Название или формула..." style="max-width:250px;" />
        </div>

        <div class="substances-grid">
          ${filtered
            .map((s) => {
              const isM = masteredSet.has(s.id);
              return `
                <div class="substance-card ${isM ? 'mastered' : ''}">
                  <div style="display:flex; justify-content:space-between; gap:8px; align-items:baseline;">
                    <b>${escapeHTML(s.names.join(' / '))}</b>
                    <span class="substance-formula">${escapeHTML(s.formula)}</span>
                  </div>
                  <div style="font-size:0.78rem; color:var(--text-secondary); margin-top:4px;">
                    ${escapeHTML(s.systematic)} · <i>${escapeHTML(s.category)}</i>
                  </div>
                  <div style="margin-top:6px; font-size:0.74rem; font-weight:700; color:${
                    isM ? 'var(--accent-emerald)' : 'var(--text-muted)'
                  };">
                    ${isM ? 'Отработано в игре' : '○ Ещё не встречалось в партиях'}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    return `
      <main class="portal-container">
        ${navHTML}
        ${bodyHTML}
      </main>
    `;
  }
  // ==================== ПАНЕЛЬ РЕПЕТИТОРА ====================
  function renderTeacherPanel() {
    const ov = State.teacherOverview || { students: [], materials: State.materials, settings: State.settings };
    const students = ov.students || [];
    const materials = ov.materials || [];
    const totalGames = students.reduce((acc, s) => acc + (s.stats.gamesPlayed || 0), 0);
    const activeStudents = students.filter((s) => (s.stats.gamesPlayed || 0) > 0);
    const avgSchoolAcc =
      activeStudents.length > 0
        ? Math.round(activeStudents.reduce((acc, s) => acc + (s.stats.avgAccuracy || 0), 0) / activeStudents.length)
        : 0;

    const alertHTML = State.teacherAlert
      ? `<div class="alert-box ${State.teacherAlert.kind === 'error' ? 'alert-error' : 'alert-success'}">${escapeHTML(
          State.teacherAlert.text
        )}</div>`
      : '';

    const navHTML = `
      <nav class="cabinet-nav">
        <button type="button" class="nav-tab ${State.teacherTab === 'students' ? 'active' : ''}" data-action="switch-teacher-tab" data-tab="students">
          ${ICONS.users}<span>Ученики и результаты (${students.length})</span>
        </button>
        ${ACCESS_FEATURE ? `<button type="button" class="nav-tab ${State.teacherTab === 'access' ? 'active' : ''}" data-action="switch-teacher-tab" data-tab="access">
          ${ICONS.key}<span>Доступ и промокоды (${(State.teacherPromos || []).length})</span>
        </button>` : ''}
        <button type="button" class="nav-tab ${State.teacherTab === 'materials' ? 'active' : ''}" data-action="switch-teacher-tab" data-tab="materials">
          ${ICONS.inbox}<span>Справочные материалы и загрузка (${materials.length})</span>
        </button>
        <button type="button" class="nav-tab ${State.teacherTab === 'settings' ? 'active' : ''}" data-action="switch-teacher-tab" data-tab="settings">
          ${ICONS.settings}<span>Настройки сайта и пароля</span>
        </button>
      </nav>
    `;

    let bodyHTML = '';

    if (State.teacherTab === 'students') {
      const q = State.teacherStudentSearch.trim().toLowerCase();
      const filteredStudents = students.filter((st) => {
        if (!q) return true;
        return (st.firstName + ' ' + st.lastName).toLowerCase().includes(q);
      });

      bodyHTML = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Зарегистрировано учеников</div>
            <div class="kpi-value">${students.length}</div>
            <div class="kpi-sub">Личные кабинеты по Имени и Фамилии</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Сыграно партий всего</div>
            <div class="kpi-value">${totalGames}</div>
            <div class="kpi-sub">Активных игроков: ${activeStudents.length}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Средняя точность</div>
            <div class="kpi-value">${activeStudents.length ? avgSchoolAcc + '%' : '—'}</div>
            <div class="kpi-sub">По всем сыгранным партиям</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Опубликовано материалов</div>
            <div class="kpi-value">${materials.length}</div>
            <div class="kpi-sub">Конспекты и загруженные файлы</div>
          </div>
        </div>

        ${alertHTML}

        <div class="section-card">
          <div class="section-header">
            <h2 class="section-title">${ICONS.users}<span>Список учеников и статистика подготовки</span></h2>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <input class="form-input" id="teacher-student-search" type="search" value="${escapeHTML(
                State.teacherStudentSearch
              )}" placeholder="Имя или фамилия..." style="max-width:240px;" />
              <button type="button" class="btn btn-sm" data-action="refresh-teacher">${ICONS.refresh}<span>Обновить</span></button>
            </div>
          </div>

          ${
            filteredStudents.length === 0
              ? `<div class="empty-state">
                  Пока ни один ученик не зарегистрировался (или не найден по запросу). Как только ученик введёт Имя и Фамилию на главной странице, он сразу появится в этом списке.
                </div>`
              : `<div class="qp-students">
                  ${filteredStudents
                    .map((st) => {
                      const gm = GRADE_META[st.gradeKey] || GRADE_META.oge;
                      const compSet = getMasteredCompoundsSet(st.stats.masteredSubstances);
                      const pp = getProblemsProgress(st.stats.masteredSubstances);
                      const stRounds = (st.gameHistory || []).length;
                      return `
                        <div class="qp-student">
                          <div class="qp-student-main">
                            <div class="qp-student-name">${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)} <span class="badge ${gm.badgeClass}">${escapeHTML(gm.short)}</span>${ACCESS_FEATURE && st.accessActive ? ` <span class="badge badge-premium">до ${escapeHTML(formatAccessUntil(st.accessUntil))}</span>` : ''}</div>
                            <div class="qp-student-sub">${st.stats.xp || 0} XP · ${stRounds} результатов · визит ${escapeHTML(formatDateShort(st.lastSeenAt))}</div>
                          </div>
                          <div class="qp-student-kpis">
                            <div><b>${st.stats.gamesPlayed || 0}</b><span>партий</span></div>
                            <div><b>${st.stats.wins || 0}</b><span>побед</span></div>
                            <div><b>${st.stats.gamesPlayed ? (st.stats.avgAccuracy || 0) + '%' : '—'}</b><span>точность</span></div>
                            <div><b>${pp.totalSolved}<em>/${pp.totalCount}</em></b><span>задачи</span></div>
                            <div><b>${compSet.size}</b><span>веществ</span></div>
                          </div>
                          <div class="qp-student-actions">
                            <button type="button" class="btn btn-sm" data-action="view-student-detail" data-id="${escapeHTML(st.id)}">Игры</button>
                            ${ACCESS_FEATURE ? `<button type="button" class="btn btn-sm" data-action="open-grant-access" data-id="${escapeHTML(st.id)}">Доступ</button>` : ''}
                            <button type="button" class="btn btn-sm" data-action="open-reset-pass" data-id="${escapeHTML(st.id)}">Пароль</button>
                            <button type="button" class="btn btn-sm btn-danger" data-action="open-delete-student" data-id="${escapeHTML(st.id)}">Удалить</button>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </div>
      `;
    } else if (ACCESS_FEATURE && State.teacherTab === 'access') {
      const promos = State.teacherPromos || [];
      const form = State.promoForm || { code: '', months: 3, maxUses: 25, note: '' };
      bodyHTML = `
        ${alertHTML}
        ${State.accessAlert ? `<div class="alert-box ${State.accessAlert.kind === 'error' ? 'alert-error' : 'alert-success'}">${escapeHTML(State.accessAlert.text)}</div>` : ''}
        <div class="qp-cat-head">
          <div>
            <div class="student-home-kicker">Продажи и доступ</div>
            <h1>Доступ и промокоды</h1>
            <p>Промокод открывает ученику полный доступ на выбранный срок. Один код можно выдать классу или отправить родителю.</p>
          </div>
        </div>

        <div class="section-card">
          <h2 class="section-title">${ICONS.plus}<span>Новый промокод</span></h2>
          <div class="promo-form">
            <label class="form-group">
              <span class="label">Код (пусто — сгенерируем сами)</span>
              <input class="form-input" id="promo-code-input" type="text" value="${escapeHTML(form.code)}" placeholder="CHEM-9КЛАСС" />
            </label>
            <label class="form-group">
              <span class="label">Срок доступа</span>
              <select class="form-input" id="promo-months-input">
                ${[1, 3, 6, 9, 12].map((m) => `<option value="${m}" ${Number(form.months) === m ? 'selected' : ''}>${m} мес.</option>`).join('')}
              </select>
            </label>
            <label class="form-group">
              <span class="label">Сколько активаций</span>
              <input class="form-input" id="promo-uses-input" type="number" min="1" max="200" value="${Number(form.maxUses) || 1}" />
            </label>
            <label class="form-group">
              <span class="label">Заметка (для кого)</span>
              <input class="form-input" id="promo-note-input" type="text" value="${escapeHTML(form.note)}" placeholder="Класс 11-А, сентябрь" />
            </label>
          </div>
          <button type="button" class="btn btn-primary" data-action="create-promo">${ICONS.plus}<span>Создать промокод</span></button>
        </div>

        <div class="section-card" style="margin-top:16px;">
          <h2 class="section-title">${ICONS.key}<span>Промокоды (${promos.length})</span></h2>
          ${promos.length ? `<div class="promo-list">
            ${promos.map((promo) => `<div class="promo-item ${promo.active ? '' : 'off'}">
              <div class="promo-code">${escapeHTML(promo.code)}</div>
              <div class="promo-meta">
                <b>${promo.months} мес.</b> · активаций ${promo.usesCount || 0} из ${promo.maxUses}${promo.note ? ' · ' + escapeHTML(promo.note) : ''}
                ${promo.usedBy && promo.usedBy.length ? `<small>${promo.usedBy.map((n) => escapeHTML(n)).join(', ')}</small>` : ''}
              </div>
              <div class="promo-actions">
                <button type="button" class="btn btn-sm" data-action="copy-promo" data-code="${escapeHTML(promo.code)}">Копировать</button>
                <button type="button" class="btn btn-sm" data-action="toggle-promo" data-id="${escapeHTML(promo.id)}">${promo.active ? 'Отключить' : 'Включить'}</button>
                <button type="button" class="btn btn-sm btn-danger" data-action="delete-promo" data-id="${escapeHTML(promo.id)}">Удалить</button>
              </div>
            </div>`).join('')}
          </div>` : '<div class="empty-state">Промокодов пока нет. Создайте первый — например, на 3 месяца для своего класса.</div>'}
        </div>
      `;
    } else if (State.teacherTab === 'materials') {
      bodyHTML = `
        ${alertHTML}
        <div class="section-card">
          <h2 class="section-title" style="margin-bottom:6px;">${ICONS.plus}<span>Добавить новый конспект или загрузить файл</span></h2>
          <p style="margin:0 0 18px; font-size:0.86rem; color:var(--text-secondary);">
            Вы можете написать текстовую заметку, прикрепить файл (<b>PDF, DOCX, PPTX, XLSX, изображение</b> до 20 МБ) или совместить оба варианта. Материал сразу появится в личных кабинетах учеников выбранного класса.
          </p>

          <form id="form-add-material" onsubmit="return false;">
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="mat-title">Название материала *</label>
                <input class="form-input" id="mat-title" type="text" placeholder="Например: Классификация солей и тривиальные названия" required />
              </div>
              <div class="form-row-2">
                <div class="form-group">
                  <label class="form-label" for="mat-grade">Для какого класса</label>
                  <select class="form-select" id="mat-grade">
                    <option value="all">Все классы (8–11)</option>
                    <option value="oge">8–9 класс (ОГЭ)</option>
                    <option value="org10">10 класс (Органика)</option>
                    <option value="ege">11 класс (ЕГЭ)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="mat-category">Рубрика / Тема</label>
                  <input class="form-input" id="mat-category" type="text" placeholder="Например: Неорганика · Памятка" />
                </div>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="mat-summary">Краткое описание на карточке</label>
              <input class="form-input" id="mat-summary" type="text" placeholder="Коротко: о чём этот файл или конспект" />
            </div>

            <div class="form-group">
              <label class="form-label" for="mat-content">Текст конспекта / заметки (поддерживаются заголовки ### и списки -)</label>
              <textarea class="form-textarea" id="mat-content" placeholder="### Главные правила&#10;- Пункт 1&#10;- Пункт 2 (можно оставить пустым, если вы загружаете готовый PDF/DOCX файл)"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Прикрепить файл с устройства (PDF, Word, презентация, таблица, картинка — до 20 МБ)</label>
              <label class="file-drop" for="mat-file-input">
                <input id="mat-file-input" type="file" style="display:none;" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.txt,.csv,.zip" />
                ${
                  State.pendingUpload
                    ? `<b>${ICONS.file} Выбран файл: ${escapeHTML(State.pendingUpload.name)}</b> (${formatBytes(State.pendingUpload.size)})`
                    : `<span>Нажмите здесь, чтобы выбрать файл на компьютере или телефоне</span>`
                }
              </label>
              ${
                State.pendingUpload
                  ? `<div style="margin-top:6px;"><button type="button" class="btn btn-sm" data-action="clear-upload">${ICONS.close} Убрать прикреплённый файл</button></div>`
                  : ''
              }
            </div>

            <button type="button" class="btn btn-primary btn-lg" data-action="submit-material">
              ${ICONS.upload}<span>Опубликовать материал для учеников</span>
            </button>
          </form>
        </div>

        <div class="section-card">
          <h2 class="section-title" style="margin-bottom:14px;">${ICONS.book}<span>Опубликованные материалы (${materials.length})</h2>
          <div class="materials-grid">
            ${materials
              .map((m) => {
                const gm = GRADE_META[m.gradeKey] || GRADE_META.all;
                return `
                  <article class="material-card">
                    <div>
                      <div style="display:flex; justify-content:space-between; gap:8px;">
                        <span class="badge ${gm.badgeClass}">${escapeHTML(gm.short)}</span>
                        <span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHTML(m.category || 'Конспект')}</span>
                      </div>
                      <h3 class="material-title">${escapeHTML(m.title)}</h3>
                      <p class="material-summary">${escapeHTML(m.summary || '')}</p>
                      ${
                        m.attachment
                          ? `<div style="margin-top:8px;"><span class="file-attachment-chip">${ICONS.file} ${escapeHTML(
                              m.attachment.originalName
                            )} (${formatBytes(m.attachment.sizeBytes)})</span></div>`
                          : ''
                      }
                    </div>
                    <div style="display:flex; justify-content:space-between; gap:8px;">
                      <button type="button" class="btn btn-sm" data-action="open-material" data-id="${escapeHTML(m.id)}">${ICONS.eye}<span>Просмотр</span></button>
                      <button type="button" class="btn btn-sm btn-danger" data-action="delete-material" data-id="${escapeHTML(m.id)}">${ICONS.trash}<span>Удалить</span></button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    } else {
      const s = State.settings;
      bodyHTML = `
        ${alertHTML}
        <div class="section-card" style="max-width:760px;">
          <h2 class="section-title" style="margin-bottom:6px;">${ICONS.settings}<span>Настройка названия школы, контактов и пароля</span></h2>
          <p style="margin:0 0 18px; font-size:0.86rem; color:var(--text-secondary);">
            Укажите ваше имя, название курса, объявление для учеников и при необходимости смените пароль преподавателя.
          </p>

          <form id="form-settings" onsubmit="return false;">
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="set-site-title">Название сайта / школы</label>
                <input class="form-input" id="set-site-title" type="text" value="${escapeHTML(s.siteTitle)}" />
              </div>
              <div class="form-group">
                <label class="form-label" for="set-tutor-name">Имя преподавателя (подпись в шапке)</label>
                <input class="form-input" id="set-tutor-name" type="text" value="${escapeHTML(s.tutorName)}" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="set-subtitle">Подзаголовок на экране входа</label>
              <input class="form-input" id="set-subtitle" type="text" value="${escapeHTML(s.subtitle)}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="set-welcome">Приветственное объявление внутри личного кабинета ученика</label>
              <textarea class="form-textarea" id="set-welcome" style="min-height:80px;">${escapeHTML(s.welcomeNote)}</textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="set-contact">Строка контактов на главной странице (Telegram, телефон, почта)</label>
              <input class="form-input" id="set-contact" type="text" value="${escapeHTML(s.contactText)}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="set-new-pass">Новый пароль преподавателя (оставьте пустым, если менять не нужно)</label>
              <input class="form-input" id="set-new-pass" type="password" placeholder="Минимум 4 символа" />
            </div>

            <button type="button" class="btn btn-primary btn-lg" data-action="save-settings">
              ${ICONS.save}<span>Сохранить настройки портала</span>
            </button>
          </form>
        </div>
      `;
    }

    return `
      <main class="portal-container">
        ${navHTML}
        ${bodyHTML}
      </main>
    `;
  }
  // ==================== МОДАЛЬНЫЕ ОКНА ====================
  function renderModal() {
    if (!State.modal) return '';
    const { type, data } = State.modal;

    if (type === 'material') {
      const m = data;
      const gm = GRADE_META[m.gradeKey] || GRADE_META.all;
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window">
            <div class="modal-head">
              <div>
                <span class="badge ${gm.badgeClass}">${escapeHTML(gm.short)}</span>
                <h2 style="margin:6px 0 0; font-size:1.2rem;">${escapeHTML(m.title)}</h2>
              </div>
              <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Закрыть">${ICONS.close}</button>
            </div>
            <div class="modal-body">
              ${
                m.attachment
                  ? `<div style="margin-bottom:16px; padding:14px; border-radius:12px; background:var(--bg-elevated); border:1px solid var(--border-strong); display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                      <div>
                        <div style="font-weight:700;">${ICONS.file} Прикреплённый файл: ${escapeHTML(m.attachment.originalName)}</div>
                        <div style="font-size:0.8rem; color:var(--text-secondary);">Размер: ${formatBytes(m.attachment.sizeBytes)}</div>
                      </div>
                      <a class="btn btn-primary btn-sm" href="${escapeHTML(m.attachment.url)}" download="${escapeHTML(
                      m.attachment.originalName
                    )}" target="_blank" rel="noopener">${ICONS.download}<span>Скачать / Открыть</span></a>
                    </div>`
                  : ''
              }
              <div class="markdown-content">
                ${m.content ? renderSimpleMarkdown(m.content) : '<p style="color:var(--text-secondary);">Материал представлен в прикреплённом файле выше.</p>'}
              </div>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-primary" data-action="close-modal">Закрыть</button>
            </div>
          </div>
        </div>
      `;
    }

    if (type === 'student-detail') {
      const st = data;
      const history = st.gameHistory || [];
      const compSet = getMasteredCompoundsSet(st.stats.masteredSubstances);
      const pp = getProblemsProgress(st.stats.masteredSubstances);
      const tp = getTruthLiesStats(st);
      const ws = getGameStats(st, 'chem-wordle', { oge: WORDLE_LIST.filter((x) => x.level === 'oge').length || 50, ege: WORDLE_LIST.filter((x) => x.level === 'ege').length || 60 });
      const ss = getGameStats(st, 'chem-synthesis', { oge: SYNTHESIS_LIST.filter((x) => x.level === 'oge').length || 24, ege: SYNTHESIS_LIST.filter((x) => x.level === 'ege').length || 30 });
      const cs = getGameStats(st, 'chem-craft', { oge: CRAFT_LIST.filter((x) => x.level === 'oge').length || 16, ege: CRAFT_LIST.filter((x) => x.level === 'ege').length || 24 });
      const ls = getGameStats(st, 'chem-organic-life', { org10: LIFE_LIST.filter((x) => x.level === 'org10').length || 14, ege: LIFE_LIST.filter((x) => x.level === 'ege').length || 14 });
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window">
            <div class="modal-head">
              <h2 style="margin:0; font-size:1.2rem;">${ICONS.chart} История игр: ${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)}</h2>
              <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Закрыть">${ICONS.close}</button>
            </div>
            <div class="modal-body">
              <p style="margin-top:0; color:var(--text-secondary);">
                Партий: <b>${st.stats.gamesPlayed || 0}</b> · Побед: <b>${st.stats.wins || 0}</b> · Средняя точность: <b>${
        st.stats.avgAccuracy || 0
      }%</b> · Изучено веществ: <b>${compSet.size} из 126</b>
              </p>
              <div style="margin-bottom:10px; padding:12px 14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-strong); font-size:0.86rem;">
                <b>${ICONS.ruler} Расчётные задачи:</b> решено <b>${pp.totalSolved} из ${pp.totalCount}</b>
                (лёгкий: <b>${pp.easySolved}/${pp.easyTotal}</b> · среднетяжёлый: <b>${pp.medSolved}/${pp.medTotal}</b>)
              </div>
              <div style="margin-bottom:10px; padding:12px 14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-strong); font-size:0.86rem;">
                <b>${ICONS.bolt} Правда / Ложь:</b> в последней истории <b>${tp.totalRounds}</b> раундов
                (ОГЭ: лучший результат <b>${tp.oge.best ? tp.oge.best + '%' : '—'}</b> · ЕГЭ: <b>${tp.ege.best ? tp.ege.best + '%' : '—'}</b>)
              </div>
              <div style="margin-bottom:14px; padding:12px 14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-strong); font-size:0.86rem;">
                <b>${ICONS.dna} Новые лаборатории:</b> ХимВордл <b>${ws.totalRounds}</b> · Слепой синтез <b>${ss.totalRounds}</b> · Крафт <b>${cs.totalRounds}</b> · Органика в жизни <b>${ls.totalRounds}</b> раундов
                <span style="color:var(--text-secondary);">(лучшие результаты по ОГЭ/ЕГЭ отображаются внутри карточек игр)</span>
              </div>
              ${
                history.length === 0
                  ? '<p>Ученик ещё не завершил ни одной игры.</p>'
                  : `<div class="table-wrap">
                      <table class="data-table">
                        <thead>
                          <tr>
                            <th>Дата</th>
                            <th>Игра</th>
                            <th>Класс</th>
                            <th>Исход</th>
                            <th>Ходов</th>
                            <th>Точность</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${history
                            .map((h) => {
                              const gm = GRADE_META[h.gradeKey] || GRADE_META.oge;
                              return `
                                <tr>
                                  <td>${escapeHTML(formatDateShort(h.playedAt))}</td>
                                  <td>${escapeHTML(h.gameTitle)}</td>
                                  <td>${escapeHTML(gm.short)}</td>
                                  <td>${h.won ? ICONS.trophy + ' Победа' : ICONS.fish + ' Рыба'}</td>
                                  <td>${h.movesPlayed}</td>
                                  <td><b>${h.accuracy}%</b></td>
                                </tr>
                              `;
                            })
                            .join('')}
                        </tbody>
                      </table>
                    </div>`
              }
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-primary" data-action="close-modal">Закрыть</button>
            </div>
          </div>
        </div>
      `;
    }

    if (type === 'reset-password') {
      const st = data;
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window" style="max-width:440px;">
            <div class="modal-head">
              <h2 style="margin:0; font-size:1.15rem;">${ICONS.key}<span>Новый пароль для ученика</span></h2>
              <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Закрыть">${ICONS.close}</button>
            </div>
            <div class="modal-body">
              <p style="margin-top:0;">Ученик: <b>${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)}</b></p>
              <div class="form-group">
                <label class="form-label" for="reset-pass-input">Укажите новый пароль (от 3 символов)</label>
                <input class="form-input" id="reset-pass-input" type="text" placeholder="Например: 1234" />
              </div>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn" data-action="close-modal">Отмена</button>
              <button type="button" class="btn btn-primary" data-action="confirm-reset-pass" data-id="${escapeHTML(st.id)}">Сохранить пароль</button>
            </div>
          </div>
        </div>
      `;
    }

    if (type === 'confirm-delete-student') {
      const st = data;
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window" style="max-width:440px;">
            <div class="modal-head">
              <h2 style="margin:0; font-size:1.15rem;">${ICONS.trash}<span>Удалить</span> профиль ученика?</h2>
              <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Закрыть">${ICONS.close}</button>
            </div>
            <div class="modal-body">
              <p style="margin:0;">Вы действительно хотите удалить кабинет <b>${escapeHTML(st.firstName)} ${escapeHTML(
        st.lastName
      )}</b> и всю его историю игр?</p>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn" data-action="close-modal">Отмена</button>
              <button type="button" class="btn btn-danger" data-action="confirm-delete-student" data-id="${escapeHTML(st.id)}">Удалить</button>
            </div>
          </div>
        </div>
      `;
    }

    if (!ACCESS_FEATURE && (type === 'promo' || type === 'grant-access')) return '';
    if (type === 'promo') {
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window" style="max-width:460px;">
            <div class="modal-head">
              <h2 style="margin:0; font-size:1.15rem;">${ICONS.key}<span>Ввести промокод</span></h2>
              <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Закрыть">${ICONS.close}</button>
            </div>
            <div class="modal-body">
              <p style="margin-top:0; color:var(--text-secondary); font-size:.88rem;">Код выдаёт преподаватель. После активации откроется полный доступ к тренажёрам на срок, указанный в коде.</p>
              ${State.promoAlert ? `<div class="alert-box ${State.promoAlert.kind === 'error' ? 'alert-error' : 'alert-success'}">${escapeHTML(State.promoAlert.text)}</div>` : ''}
              <div class="form-group">
                <label class="form-label" for="promo-input">Промокод</label>
                <input class="form-input" id="promo-input" type="text" placeholder="CHEM-XXXXXX" autocomplete="off" style="text-transform:uppercase;" />
              </div>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn" data-action="close-modal">Отмена</button>
              <button type="button" class="btn btn-primary" data-action="submit-promo">Активировать</button>
            </div>
          </div>
        </div>
      `;
    }

    if (type === 'grant-access') {
      const st = data;
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window" style="max-width:480px;">
            <div class="modal-head">
              <div>
                <h2 style="margin:0; font-size:1.15rem;">${ICONS.key}<span>Доступ ученика</span></h2>
                <p style="margin:6px 0 0; font-size:.85rem; color:var(--text-secondary);">${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)}</p>
              </div>
              <button type="button" class="btn btn-icon" data-action="close-modal" aria-label="Закрыть">${ICONS.close}</button>
            </div>
            <div class="modal-body">
              <p style="margin-top:0;">${accessBadge(st)}</p>
              ${State.accessAlert ? `<div class="alert-box ${State.accessAlert.kind === 'error' ? 'alert-error' : 'alert-success'}">${escapeHTML(State.accessAlert.text)}</div>` : ''}
              <div class="form-group">
                <label class="form-label" for="access-months">На какой срок выдать доступ</label>
                <select class="form-input" id="access-months">
                  ${[1, 3, 6, 9, 12].map((m) => `<option value="${m}" ${Number(State.accessMonths) === m ? 'selected' : ''}>${m} мес.</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-danger" data-action="revoke-access" data-id="${escapeHTML(st.id)}">Снять доступ</button>
              <button type="button" class="btn btn-primary" data-action="grant-access" data-id="${escapeHTML(st.id)}">Выдать доступ</button>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }
  // ==================== ГЛАВНЫЙ РЕНДЕР ====================
  function render(opts) {
    const root = document.getElementById('portal-root');
    if (!root) return;

    const savedFields = {};
    if (!opts || !opts.resetForms) {
      const inputs = root.querySelectorAll('input[id], textarea[id], select[id]');
      for (let i = 0; i < inputs.length; i++) {
        const el = inputs[i];
        if (el.type === 'file') continue;
        savedFields[el.id] = el.value;
      }
    }

    if (State.loading) {
      root.innerHTML = `
        ${renderHeader()}
        <main class="portal-container" style="text-align:center; padding-top:80px; color:var(--text-secondary);">
          Загрузка образовательного портала...
        </main>
      `;
      return;
    }

    let contentHTML = '';
    if (State.role === 'student' && State.student) {
      contentHTML = renderStudentCabinet();
    } else if (State.role === 'teacher') {
      contentHTML = renderTeacherPanel();
    } else {
      contentHTML = renderAuthGate();
    }

    const cloudHintHTML = State.offlineDemoMode
      ? `<div style="background:var(--accent-indigo-soft); border-bottom:1px solid var(--border-subtle); padding:9px 18px; text-align:center; font-size:0.82rem; color:var(--text-primary);">
          ${ICONS.cloud} <b>Остался 1 шаг для подключения облачной базы:</b> вставьте ваши <code>url</code> и <code>key</code> из Supabase в файл <code>supabase-config.js</code> (сейчас сайт открыт в локальном демо-режиме).
        </div>`
      : '';

    root.innerHTML = renderHeader() + cloudHintHTML + contentHTML + renderModal();

    const restoredKeys = Object.keys(savedFields);
    for (let i = 0; i < restoredKeys.length; i++) {
      const id = restoredKeys[i];
      const nextEl = document.getElementById(id);
      if (nextEl && nextEl.type !== 'file') {
        nextEl.value = savedFields[id];
      }
    }
  }
  // ==================== ОБРАБОТЧИКИ ДЕЙСТВИЙ ====================

  // ==================== ДОСТУП И ПРОМОКОДЫ (отключено, см. ACCESS_FEATURE) ====================
  async function loadTeacherPromos(silent) {
    if (!ACCESS_FEATURE) return;
    try {
      const res = await apiRequest('/api/teacher/promos', 'GET');
      State.teacherPromos = (res && res.promos) || [];
    } catch (err) {
      if (!silent) State.accessAlert = { kind: 'error', text: err.message };
    }
  }

  async function handleSubmitPromo() {
    const input = document.getElementById('promo-input');
    const code = (input ? input.value : '').trim();
    if (!code) {
      State.promoAlert = { kind: 'error', text: 'Введите промокод.' };
      render();
      return;
    }
    try {
      const res = await apiRequest('/api/promo/redeem', 'POST', { code });
      if (res && res.student) State.student = res.student;
      State.promoAlert = null;
      State.modal = null;
      render();
    } catch (err) {
      State.modal = { type: 'promo', data: null };
      State.promoAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleCreatePromo() {
    const code = ((document.getElementById('promo-code-input') || {}).value || '').trim();
    const months = Number(((document.getElementById('promo-months-input') || {}).value) || 3);
    const maxUses = Number(((document.getElementById('promo-uses-input') || {}).value) || 1);
    const note = ((document.getElementById('promo-note-input') || {}).value || '').trim();
    try {
      const res = await apiRequest('/api/teacher/promos', 'POST', { action: 'create', code, months, maxUses, note });
      State.promoForm = { code: '', months: 3, maxUses: 25, note: '' };
      await loadTeacherPromos(true);
      State.accessAlert = {
        kind: 'success',
        text: 'Промокод создан: ' + ((res && res.promo && res.promo.code) || code) + ' — можно передавать ученикам.'
      };
      render();
    } catch (err) {
      State.accessAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handlePromoAction(action, promoId) {
    try {
      await apiRequest('/api/teacher/promos', 'POST', { action, promoId });
      await loadTeacherPromos(true);
      State.accessAlert = {
        kind: 'success',
        text: action === 'delete' ? 'Промокод удалён.' : action === 'toggle' ? 'Статус промокода изменён.' : 'Готово.'
      };
      render();
    } catch (err) {
      State.accessAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  function handleCopyPromo(code) {
    const text = String(code || '');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
    } catch (_) {}
    State.accessAlert = { kind: 'success', text: 'Скопировано: ' + text };
    render();
  }

  async function handleStudentAccess(studentId, action, months) {
    try {
      await apiRequest('/api/teacher/student-action', 'POST', { action, studentId, months });
      const ov = await apiRequest('/api/teacher/overview', 'GET');
      State.teacherOverview = ov;
      const updated = ((ov && ov.students) || []).find((x) => x.id === studentId);
      State.accessAlert = {
        kind: 'success',
        text:
          action === 'revoke-access'
            ? 'Доступ ученика закрыт.'
            : 'Доступ выдан до ' + formatAccessUntil(updated && updated.accessUntil) + '.'
      };
      State.modal = updated ? { type: 'grant-access', data: updated } : null;
      render();
    } catch (err) {
      State.accessAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleRegister() {
    const fnEl = document.getElementById('reg-first-name');
    const lnEl = document.getElementById('reg-last-name');
    const pwEl = document.getElementById('reg-password');
    const firstName = fnEl ? fnEl.value.trim() : '';
    const lastName = lnEl ? lnEl.value.trim() : '';
    const password = pwEl ? pwEl.value : '';

    if (firstName.length < 2 || lastName.length < 2) {
      State.authAlert = { kind: 'error', text: 'Пожалуйста, введите ваши настоящие Имя и Фамилию (минимум по 2 буквы).' };
      render();
      return;
    }
    if (!password || password.trim().length < 3) {
      State.authAlert = { kind: 'error', text: 'Придумайте пароль или PIN-код длиной минимум 3 символа.' };
      render();
      return;
    }

    try {
      if (State.offlineDemoMode) {
        const db = getOfflineDB();
        const st = {
          id: 'st-local-' + Date.now(),
          firstName,
          lastName,
          gradeKey: State.regGradeKey,
          lastSeenAt: new Date().toISOString(),
          stats: { gamesPlayed: 0, wins: 0, xp: 0, avgAccuracy: 0, masteredSubstances: [] },
          gameHistory: []
        };
        db.students.push(st);
        safeSet('chem_portal_offline_db', JSON.stringify(db));
        State.role = 'student';
        State.student = st;
        State.authAlert = null;
        render();
        return;
      }

      const data = await apiRequest('/api/auth/register', 'POST', {
        firstName,
        lastName,
        gradeKey: State.regGradeKey,
        password
      });
      State.token = data.token;
      safeSet('chem_portal_token', data.token);
      State.role = 'student';
      State.student = data.student;
      State.authAlert = null;
      State.studentTab = 'dashboard';
      render();
    } catch (err) {
      State.authAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleLogin() {
    const fnEl = document.getElementById('login-first-name');
    const lnEl = document.getElementById('login-last-name');
    const pwEl = document.getElementById('login-password');
    const firstName = fnEl ? fnEl.value.trim() : '';
    const lastName = lnEl ? lnEl.value.trim() : '';
    const password = pwEl ? pwEl.value : '';

    if (!firstName || !lastName || !password) {
      State.authAlert = { kind: 'error', text: 'Заполните Имя, Фамилию и пароль.' };
      render();
      return;
    }

    try {
      const data = await apiRequest('/api/auth/login', 'POST', { firstName, lastName, password });
      State.token = data.token;
      safeSet('chem_portal_token', data.token);
      State.role = 'student';
      State.student = data.student;
      State.authAlert = null;
      State.studentTab = 'dashboard';
      render();
    } catch (err) {
      State.authAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleTeacherLogin() {
    const pwEl = document.getElementById('teacher-password');
    const password = pwEl ? pwEl.value : '';
    if (!password) {
      State.authAlert = { kind: 'error', text: 'Введите пароль преподавателя.' };
      render();
      return;
    }

    try {
      const data = await apiRequest('/api/auth/teacher-login', 'POST', { password });
      State.token = data.token;
      safeSet('chem_portal_token', data.token);
      State.role = 'teacher';
      State.authAlert = null;
      const ov = await apiRequest('/api/teacher/overview', 'GET');
      State.teacherOverview = ov;
      State.materials = ov.materials || State.materials;
      render();
    } catch (err) {
      State.authAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleLogout() {
    try {
      if (!State.offlineDemoMode && State.token) {
        await apiRequest('/api/auth/logout', 'POST', {});
      }
    } catch (_) {}
    State.token = '';
    safeRemove('chem_portal_token');
    State.role = 'guest';
    State.student = null;
    State.teacherOverview = null;
    State.authAlert = null;
    render();
  }

  async function handleChangeStudentGrade(gradeKey) {
    if (!State.student) return;
    State.student.gradeKey = gradeKey;
    render();
    if (!State.offlineDemoMode) {
      try {
        const res = await apiRequest('/api/student/grade', 'POST', { gradeKey });
        if (res.student) State.student = res.student;
        render();
      } catch (_) {}
    }
  }

  function launchDominoGame(gradeKey) {
    const g = gradeKey || (State.student ? State.student.gradeKey : 'oge');
    const player = State.student ? State.student.firstName : 'Игрок';
    const qs = '?portal=1&grade=' + encodeURIComponent(g) + '&player=' + encodeURIComponent(player);
    window.location.href = './games/chemical-domino/index.html' + qs;
  }

  function launchClassifier() {
    const player = State.student ? State.student.firstName : 'Игрок';
    const token = State.token || '';
    const qs = '?portal=1&player=' + encodeURIComponent(player) + (token ? '&token=' + encodeURIComponent(token) : '');
    window.location.href = './games/chem-classifier/index.html' + qs;
  }

  function launchProblems(levelKey) {
    const player = State.student ? State.student.firstName : 'Игрок';
    const token = State.token || '';
    const lvl = levelKey === 'easy' || levelKey === 'medium' ? '&level=' + encodeURIComponent(levelKey) : '';
    const qs = '?portal=1&player=' + encodeURIComponent(player) + lvl + (token ? '&token=' + encodeURIComponent(token) : '');
    window.location.href = './games/chem-problems/index.html' + qs;
  }

  function launchTruthLies(levelKey) {
    const player = State.student ? State.student.firstName : 'Игрок';
    const token = State.token || '';
    const lvl = levelKey === 'oge' || levelKey === 'ege' ? '&level=' + encodeURIComponent(levelKey) : '';
    const qs = '?portal=1&player=' + encodeURIComponent(player) + lvl + (token ? '&token=' + encodeURIComponent(token) : '');
    window.location.href = './games/chem-truth-lies/index.html' + qs;
  }

  function launchAdvancedGame(slug, levelKey) {
    const player = State.student ? State.student.firstName : 'Игрок';
    const token = State.token || '';
    const allowed = levelKey === 'oge' || levelKey === 'org10' || levelKey === 'ege';
    const lvl = allowed ? '&level=' + encodeURIComponent(levelKey) : '';
    const qs = '?portal=1&player=' + encodeURIComponent(player) + lvl + (token ? '&token=' + encodeURIComponent(token) : '');
    const paths = {
      'chem-wordle': './games/chem-wordle/index.html',
      'chem-synthesis': './games/chem-synthesis/index.html',
      'chem-craft': './games/chem-craft/index.html',
      'chem-isomer-detective': './games/chem-isomer-detective/index.html',
      'chem-organic-life': './games/chem-organic-life/index.html',
      'chem-memo': './games/chem-memo/index.html',
      'chem-error-hunt': './games/chem-error-hunt/index.html',
      'chem-redox': './games/chem-redox/index.html',
      'chem-lab-tube': './games/chem-lab-tube/index.html',
      'chem-solutions': './games/chem-solutions/index.html',
      'chem-electrolysis': './games/chem-electrolysis/index.html',
      'chem-path': './games/chem-path/index.html',
      'chem-guess-element': './games/chem-guess-element/index.html',
      'chem-homologs': './games/chem-homologs/index.html'
    };
    if (paths[slug]) window.location.href = paths[slug] + qs;
  }

  async function handleSubmitMaterial() {
    const titleEl = document.getElementById('mat-title');
    const gradeEl = document.getElementById('mat-grade');
    const catEl = document.getElementById('mat-category');
    const sumEl = document.getElementById('mat-summary');
    const contEl = document.getElementById('mat-content');

    const title = titleEl ? titleEl.value.trim() : '';
    const gradeKey = gradeEl ? gradeEl.value : 'all';
    const category = catEl ? catEl.value.trim() : 'Конспект';
    const summary = sumEl ? sumEl.value.trim() : '';
    const content = contEl ? contEl.value : '';

    if (!title) {
      State.teacherAlert = { kind: 'error', text: 'Укажите название справочного материала.' };
      render();
      return;
    }

    try {
      const payload = { title, gradeKey, category, summary, content };
      if (State.pendingUpload) {
        payload.fileName = State.pendingUpload.name;
        payload.fileSize = State.pendingUpload.size;
        payload.mimeType = State.pendingUpload.mimeType;
        payload.rawFile = State.pendingUpload.rawFile;
        payload.fileDataBase64 = State.pendingUpload.base64;
      }
      const res = await apiRequest('/api/teacher/materials', 'POST', payload);
      State.pendingUpload = null;
      const ov = await apiRequest('/api/teacher/overview', 'GET');
      State.teacherOverview = ov;
      State.materials = ov.materials || [];
      State.teacherAlert = { kind: 'success', text: `Материал «${res.material.title}» успешно опубликован!` };
      render({ resetForms: true });
    } catch (err) {
      State.teacherAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleDeleteMaterial(materialId) {
    try {
      await apiRequest('/api/teacher/materials/delete', 'POST', { materialId });
      const ov = await apiRequest('/api/teacher/overview', 'GET');
      State.teacherOverview = ov;
      State.materials = ov.materials || [];
      State.teacherAlert = { kind: 'success', text: 'Материал удалён.' };
      render();
    } catch (err) {
      State.teacherAlert = { kind: 'error', text: err.message };
      render();
    }
  }

  async function handleSaveSettings() {
    const siteTitle = (document.getElementById('set-site-title') || {}).value || '';
    const tutorName = (document.getElementById('set-tutor-name') || {}).value || '';
    const subtitle = (document.getElementById('set-subtitle') || {}).value || '';
    const welcomeNote = (document.getElementById('set-welcome') || {}).value || '';
    const contactText = (document.getElementById('set-contact') || {}).value || '';
    const newTeacherPassword = (document.getElementById('set-new-pass') || {}).value || '';

    try {
      const res = await apiRequest('/api/teacher/settings', 'POST', {
        siteTitle,
        tutorName,
        subtitle,
        welcomeNote,
        contactText,
        newTeacherPassword
      });
      State.settings = res.settings;
      document.title = State.settings.siteTitle;
      State.teacherAlert = {
        kind: 'success',
        text: newTeacherPassword ? 'Настройки и новый пароль преподавателя сохранены!' : 'Настройки сайта успешно обновлены!'
      };
      render();
    } catch (err) {
      State.teacherAlert = { kind: 'error', text: err.message };
      render();
    }
  }
  // ==================== ДИСПЕТЧЕР СОБЫТИЙ (OPTION 1 MOBILE + DESKTOP) ====================
  function dispatchAction(el, ev) {
    const action = el.getAttribute('data-action');
    if (!action) return;

    // Работают только те действия, которые включены флагом ACCESS_FEATURE.
    const ACCESS_ACTIONS = new Set([
      'open-promo', 'submit-promo', 'create-promo', 'copy-promo', 'toggle-promo', 'delete-promo',
      'open-grant-access', 'grant-access', 'revoke-access'
    ]);
    if (!ACCESS_FEATURE && ACCESS_ACTIONS.has(action)) return;

    switch (action) {
      case 'toggle-theme':
        State.theme = State.theme === 'light' ? 'dark' : 'light';
        applyTheme();
        render();
        break;

      case 'brand-home':
        if (State.role === 'student') State.studentTab = 'dashboard';
        if (State.role === 'teacher') State.teacherTab = 'students';
        render();
        break;

      case 'switch-auth-tab':
        State.authTab = el.getAttribute('data-tab') || 'register';
        State.authAlert = null;
        render();
        break;

      case 'select-reg-grade':
        State.regGradeKey = el.getAttribute('data-grade') || 'oge';
        render();
        break;

      case 'toggle-show-pass':
        State.showPassword = !State.showPassword;
        render();
        break;

      case 'submit-register':
        handleRegister();
        break;

      case 'submit-login':
        handleLogin();
        break;

      case 'submit-teacher-login':
        handleTeacherLogin();
        break;

      case 'logout':
        handleLogout();
        break;

      case 'switch-student-tab':
        State.studentTab = el.getAttribute('data-tab') || 'dashboard';
        render();
        break;

      case 'change-student-grade':
        handleChangeStudentGrade(el.getAttribute('data-grade') || 'oge');
        break;

      case 'launch-domino':
        launchDominoGame(el.getAttribute('data-grade'));
        break;

      case 'launch-classifier':
        launchClassifier();
        break;

      case 'launch-problems':
        launchProblems(el.getAttribute('data-level') || '');
        break;

      case 'launch-truth-lies':
        launchTruthLies(el.getAttribute('data-level') || '');
        break;

      case 'launch-wordle':
        launchAdvancedGame('chem-wordle', el.getAttribute('data-level') || '');
        break;

      case 'launch-synthesis':
        launchAdvancedGame('chem-synthesis', el.getAttribute('data-level') || '');
        break;

      case 'launch-craft':
        launchAdvancedGame('chem-craft', el.getAttribute('data-level') || '');
        break;

      case 'launch-isomer':
        launchAdvancedGame('chem-isomer-detective', el.getAttribute('data-level') || 'org10');
        break;

      case 'launch-life':
        launchAdvancedGame('chem-organic-life', el.getAttribute('data-level') || 'org10');
        break;

      case 'launch-quiz-game':
        launchAdvancedGame(el.getAttribute('data-slug') || '', el.getAttribute('data-level') || '');
        break;


      case 'set-mat-grade':
        State.matFilterGrade = el.getAttribute('data-grade') || 'mine';
        render();
        break;

      case 'set-dir-grade':
        State.dirFilterGrade = el.getAttribute('data-grade') || 'mine';
        render();
        break;

      case 'set-dir-status':
        State.dirFilterStatus = el.getAttribute('data-status') || 'all';
        render();
        break;

      case 'open-material': {
        const id = el.getAttribute('data-id');
        const list = (State.teacherOverview && State.teacherOverview.materials) || State.materials;
        const found = list.find((m) => m.id === id);
        if (found) {
          State.modal = { type: 'material', data: found };
          render();
        }
        break;
      }

      case 'close-modal':
        State.modal = null;
        render();
        break;

      case 'backdrop-close':
        if (ev && ev.target === el) {
          State.modal = null;
          render();
        }
        break;

      case 'switch-teacher-tab': {
        State.teacherTab = el.getAttribute('data-tab') || 'students';
        State.teacherAlert = null;
        State.accessAlert = null;
        if (State.teacherTab === 'access' && !(State.teacherPromos || []).length) {
          loadTeacherPromos().then(() => render());
        }
        render();
        break;
      }

      case 'open-promo':
        State.promoAlert = null;
        State.modal = { type: 'promo', data: null };
        render();
        break;

      case 'submit-promo':
        handleSubmitPromo();
        break;

      case 'create-promo':
        handleCreatePromo();
        break;

      case 'toggle-promo':
        handlePromoAction('toggle', el.getAttribute('data-id'));
        break;

      case 'delete-promo':
        handlePromoAction('delete', el.getAttribute('data-id'));
        break;

      case 'copy-promo':
        handleCopyPromo(el.getAttribute('data-code'));
        break;

      case 'open-grant-access': {
        const id = el.getAttribute('data-id');
        const st = ((State.teacherOverview && State.teacherOverview.students) || []).find((x) => x.id === id);
        if (st) {
          State.accessAlert = null;
          State.modal = { type: 'grant-access', data: st };
          render();
        }
        break;
      }

      case 'grant-access': {
        const months = Number(((document.getElementById('access-months') || {}).value) || State.accessMonths || 3);
        State.accessMonths = months;
        handleStudentAccess(el.getAttribute('data-id'), 'grant-access', months);
        break;
      }

      case 'revoke-access':
        handleStudentAccess(el.getAttribute('data-id'), 'revoke-access');
        break;

      case 'refresh-teacher':
        apiRequest('/api/teacher/overview', 'GET')
          .then((ov) => {
            State.teacherOverview = ov;
            State.materials = ov.materials || [];
            render();
          })
          .catch(() => {});
        break;

      case 'view-student-detail': {
        const id = el.getAttribute('data-id');
        const st = ((State.teacherOverview && State.teacherOverview.students) || []).find((x) => x.id === id);
        if (st) {
          State.modal = { type: 'student-detail', data: st };
          render();
        }
        break;
      }

      case 'open-reset-pass': {
        const id = el.getAttribute('data-id');
        const st = ((State.teacherOverview && State.teacherOverview.students) || []).find((x) => x.id === id);
        if (st) {
          State.modal = { type: 'reset-password', data: st };
          render();
        }
        break;
      }

      case 'confirm-reset-pass': {
        const studentId = el.getAttribute('data-id');
        const inp = document.getElementById('reset-pass-input');
        const newPassword = inp ? inp.value : '';
        apiRequest('/api/teacher/student-action', 'POST', { action: 'reset-password', studentId, newPassword })
          .then(() => {
            State.modal = null;
            State.teacherAlert = { kind: 'success', text: 'Пароль ученика успешно обновлён.' };
            render();
          })
          .catch((err) => {
            State.modal = null;
            State.teacherAlert = { kind: 'error', text: err.message };
            render();
          });
        break;
      }

      case 'open-delete-student': {
        const id = el.getAttribute('data-id');
        const st = ((State.teacherOverview && State.teacherOverview.students) || []).find((x) => x.id === id);
        if (st) {
          State.modal = { type: 'confirm-delete-student', data: st };
          render();
        }
        break;
      }

      case 'confirm-delete-student': {
        const studentId = el.getAttribute('data-id');
        apiRequest('/api/teacher/student-action', 'POST', { action: 'delete', studentId })
          .then(() => apiRequest('/api/teacher/overview', 'GET'))
          .then((ov) => {
            State.teacherOverview = ov;
            State.modal = null;
            State.teacherAlert = { kind: 'success', text: 'Профиль ученика удалён.' };
            render();
          })
          .catch((err) => {
            State.modal = null;
            State.teacherAlert = { kind: 'error', text: err.message };
            render();
          });
        break;
      }

      case 'clear-upload':
        State.pendingUpload = null;
        render();
        break;

      case 'submit-material':
        handleSubmitMaterial();
        break;

      case 'delete-material':
        handleDeleteMaterial(el.getAttribute('data-id'));
        break;

      case 'save-settings':
        handleSaveSettings();
        break;

      default:
        break;
    }
  }

  // Надёжная защита от двойного срабатывания (pointerup/touchend + синтетический click)
  let ghostGuard = { sig: '', time: 0 };
  function actionSig(el) {
    return (
      (el.getAttribute('data-action') || '') +
      '|' +
      (el.getAttribute('data-tab') || '') +
      '|' +
      (el.getAttribute('data-grade') || '') +
      '|' +
      (el.getAttribute('data-level') || '') +
      '|' +
      (el.getAttribute('data-id') || '') +
      '|' +
      (el.getAttribute('data-status') || '')
    );
  }
  function wasJustActivated(el) {
    return Date.now() - ghostGuard.time < 750 && ghostGuard.sig === actionSig(el);
  }
  function activateTouchTarget(el, ev, target) {
    if (target && target.closest && target.closest('input, select, textarea, label, a')) return;
    if (wasJustActivated(el)) return;
    ghostGuard = { sig: actionSig(el), time: Date.now() };
    if (ev.cancelable) ev.preventDefault();
    dispatchAction(el, ev);
  }

  document.addEventListener('click', (ev) => {
    const t = ev.target;
    if (!t || typeof t.closest !== 'function') return;
    const el = t.closest('[data-action]');
    if (!el || wasJustActivated(el)) return;
    dispatchAction(el, ev);
  });

  let pointerTap = null;
  let tapInfo = null;

  document.addEventListener(
    'pointerdown',
    (ev) => {
      if (ev.pointerType !== 'touch' && ev.pointerType !== 'pen') return;
      pointerTap = { x: ev.clientX, y: ev.clientY, time: Date.now(), target: ev.target };
    },
    { passive: true }
  );
  document.addEventListener('pointercancel', () => {
    pointerTap = null;
  }, { passive: true });
  document.addEventListener(
    'pointerup',
    (ev) => {
      if (!pointerTap || (ev.pointerType !== 'touch' && ev.pointerType !== 'pen')) return;
      const info = pointerTap;
      pointerTap = null;
      if (Math.abs(ev.clientX - info.x) > 18 || Math.abs(ev.clientY - info.y) > 18) return;
      if (Date.now() - info.time > 900) return;
      const el = info.target && info.target.closest && info.target.closest('[data-action]');
      if (el) activateTouchTarget(el, ev, info.target);
    },
    { passive: false }
  );

  document.addEventListener(
    'touchstart',
    (ev) => {
      if (ev.touches && ev.touches.length === 1) {
        const t = ev.touches[0];
        tapInfo = { x: t.clientX, y: t.clientY, time: Date.now(), target: ev.target };
      } else {
        tapInfo = null;
      }
    },
    { passive: true }
  );
  document.addEventListener(
    'touchend',
    (ev) => {
      if (!tapInfo) return;
      const info = tapInfo;
      tapInfo = null;
      const t = ev.changedTouches && ev.changedTouches[0];
      if (!t) return;
      if (Math.abs(t.clientX - info.x) > 12 || Math.abs(t.clientY - info.y) > 12) return;
      if (Date.now() - info.time > 600) return;
      const target = info.target;
      if (!target || typeof target.closest !== 'function') return;
      const el = target.closest('[data-action]');
      if (!el) return;
      activateTouchTarget(el, ev, target);
    },
    { passive: false }
  );

  // Поиск без потери фокуса поля ввода
  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (!t) return;
    if (t.id === 'mat-search-input') {
      const pos = t.selectionStart;
      State.matSearch = t.value;
      render();
      const next = document.getElementById('mat-search-input');
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch (_) {}
      }
    } else if (t.id === 'dir-search-input') {
      const pos = t.selectionStart;
      State.dirSearch = t.value;
      render();
      const next = document.getElementById('dir-search-input');
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch (_) {}
      }
    } else if (t.id === 'teacher-student-search') {
      const pos = t.selectionStart;
      State.teacherStudentSearch = t.value;
      render();
      const next = document.getElementById('teacher-student-search');
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch (_) {}
      }
    }
  });

  // Загрузка файла в форме преподавателя
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (!t || t.id !== 'mat-file-input') return;
    const file = t.files && t.files[0];
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      State.teacherAlert = { kind: 'error', text: 'Максимальный размер загружаемого файла — 20 МБ.' };
      render();
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      State.pendingUpload = {
        name: file.name,
        size: file.size,
        mimeType: file.type || 'application/octet-stream',
        rawFile: file,
        base64: String(reader.result || '')
      };
      render();
    };
    reader.readAsDataURL(file);
  });

  // Поддержка Enter в формах авторизации
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter') return;
    const t = ev.target;
    if (!t || t.tagName !== 'INPUT') return;
    if (t.closest('#form-register')) {
      ev.preventDefault();
      handleRegister();
    } else if (t.closest('#form-login')) {
      ev.preventDefault();
      handleLogin();
    } else if (t.closest('#form-teacher')) {
      ev.preventDefault();
      handleTeacherLogin();
    }
  });

  applyTheme();
  loadBootstrap();
})();
