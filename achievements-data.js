// Достижения портала «Школа химии».
// Сервер хранит выданные id достижений в профиле ученика. Критерии ниже
// остаются клиентским fallback для старых локальных данных и офлайн-превью.
(function (root) {
  'use strict';

  const ACHIEVEMENTS = [
    { id: 'first_game', icon: '🌱', title: 'Первый опыт', description: 'Завершить первую игру', hint: 'Завершите любую игру', category: 'Старт' },
    { id: 'perfect_round', icon: '💎', title: 'Без единой ошибки', description: 'Получить 100% точности в раунде', hint: 'Пройдите любой раунд без ошибок', category: 'Результаты' },
    { id: 'three_rounds', icon: '🔥', title: 'В рабочем ритме', description: 'Завершить 3 раунда', hint: 'Сыграйте ещё несколько партий', category: 'Старт' },
    { id: 'five_wins', icon: '🏆', title: 'Пять побед', description: 'Получить 5 успешных результатов', hint: 'Наберите 5 победных результатов', category: 'Результаты' },
    { id: 'collector_3', icon: '🧰', title: 'Собрал коллекцию', description: 'Попробовать 3 разные игры', hint: 'Сыграйте в три разных тренажёра', category: 'Исследование' },
    { id: 'collector_7', icon: '🧪', title: 'Большая лаборатория', description: 'Попробовать 7 разных игр', hint: 'Откройте семь разных тренажёров портала', category: 'Исследование' },
    { id: 'oge_start', icon: '📘', title: 'ОГЭ: старт', description: 'Завершить игру в режиме ОГЭ', hint: 'Сыграйте раунд ОГЭ', category: 'Уровни' },
    { id: 'ege_start', icon: '📕', title: 'ЕГЭ: старт', description: 'Завершить игру в режиме ЕГЭ', hint: 'Сыграйте раунд ЕГЭ', category: 'Уровни' },
    { id: 'problem_solver', icon: '📐', title: 'Расчётчик', description: 'Решить 5 расчётных задач', hint: 'Решено задач: 0 из 5', category: 'Прогресс' },
    { id: 'substance_hunter', icon: '🔬', title: 'Охотник за веществами', description: 'Освоить 20 веществ', hint: 'Освоено веществ: 0 из 20', category: 'Прогресс' },
    { id: 'organic_lab', icon: '🧬', title: 'Органическая лаборатория', description: 'Завершить органический раунд ЕГЭ', hint: 'Сыграйте ЕГЭ-раунд в любой органической лаборатории', category: 'Органика' },
    { id: 'truth_master', icon: '⚡', title: 'Ловушки обезврежены', description: 'Набрать не менее 80% в «Правда / Ложь»', hint: 'Завершите раунд с точностью 80% или выше', category: 'Результаты' },
    { id: 'xp_100', icon: '⭐', title: 'Первые 100 XP', description: 'Набрать 100 XP', hint: 'Опыт: 0 из 100 XP', category: 'Опыт' },
    { id: 'xp_500', icon: '🌟', title: 'Опытный химик', description: 'Набрать 500 XP', hint: 'Опыт: 0 из 500 XP', category: 'Опыт' },
    { id: 'ten_rounds', icon: '🗓️', title: 'Десять тренировок', description: 'Завершить 10 игровых раундов', hint: 'Завершите ещё несколько раундов', category: 'Выносливость' },
    { id: 'ten_wins', icon: '🥇', title: 'Десять побед', description: 'Получить 10 успешных результатов', hint: 'Победные результаты: 0 из 10', category: 'Результаты' },
    { id: 'collector_4', icon: '🧭', title: 'Четыре направления', description: 'Попробовать 4 разные игры', hint: 'Откройте четыре тренажёра', category: 'Исследование' },
    { id: 'collector_8', icon: '🏛️', title: 'Вся школьная лаборатория', description: 'Попробовать 8 разных игр', hint: 'Откройте восемь игр каталога', category: 'Исследование' },
    { id: 'collector_9', icon: '🌍', title: 'Полная коллекция', description: 'Попробовать 9 разных игр', hint: 'Откройте девять тренажёров каталога', category: 'Исследование' },
    { id: 'org10_start', icon: '🧬', title: 'Органика: старт', description: 'Завершить игру в режиме 10 класса', hint: 'Сыграйте органический раунд 10 класса', category: 'Уровни' },
    { id: 'isomer_start', icon: '⌘', title: 'Следователь формул', description: 'Завершить раунд «Изомерного детектива»', hint: 'Найдите первый изомер', category: 'Органика' },
    { id: 'wordle_start', icon: '⌕', title: 'Химический нюх', description: 'Завершить раунд «ХимВордла»', hint: 'Угадайте вещества по уликам', category: 'Игры' },
    { id: 'synthesis_start', icon: 'X', title: 'Синтетик', description: 'Завершить раунд «Слепого синтеза»', hint: 'Соберите цепочку превращений', category: 'Игры' },
    { id: 'craft_start', icon: '⚗', title: 'Технолог', description: 'Завершить раунд «Алхимика-технолога»', hint: 'Соберите технологическую цепочку', category: 'Игры' },
    { id: 'domino_start', icon: '🎲', title: 'Первое домино', description: 'Завершить партию «Химического домино»', hint: 'Сыграйте партию до конца', category: 'Игры' },
    { id: 'classifier_start', icon: '🧪', title: 'Классификатор включён', description: 'Завершить раунд классификатора веществ', hint: 'Определите классы и подклассы', category: 'Игры' },
    { id: 'problems_start', icon: '📐', title: 'Расчётный практик', description: 'Решить хотя бы одну расчётную задачу', hint: 'Решите первую задачу без подсказки', category: 'Игры' },
    { id: 'truth_ege', icon: '⚡', title: 'ЕГЭ без ловушек', description: 'Завершить раунд «Правда / Ложь» в ЕГЭ', hint: 'Пройдите раунд ЕГЭ', category: 'Уровни' },
    { id: 'organic_three', icon: '🌿', title: 'Три лица органики', description: 'Завершить 3 разные органические игры', hint: 'Попробуйте три органических тренажёра', category: 'Органика' },
    { id: 'accuracy_90', icon: '🎯', title: 'Точный прицел', description: 'Получить точность не менее 90% в раунде', hint: 'Завершите раунд с точностью 90% или выше', category: 'Результаты' },
    { id: 'xp_1000', icon: '💫', title: 'Тысяча опыта', description: 'Набрать 1000 XP', hint: 'Опыт: 0 из 1000 XP', category: 'Опыт' },
    { id: 'problem_solver_10', icon: '🧮', title: 'Десять расчётов', description: 'Решить 10 расчётных задач', hint: 'Решено задач: 0 из 10', category: 'Прогресс' },
    { id: 'substance_hunter_50', icon: '🧪', title: 'Коллекционер формул', description: 'Освоить 50 веществ', hint: 'Освоено веществ: 0 из 50', category: 'Прогресс' },
    { id: 'long_runner', icon: '🏃', title: 'Длинная дистанция', description: 'Завершить 20 игровых раундов', hint: 'Раундов завершено: 0 из 20', category: 'Выносливость' },
    { id: 'perfect_isomer', icon: '💎', title: 'Изомер раскрыт идеально', description: 'Получить 100% в «Изомерном детективе»', hint: 'Пройдите раунд без ошибок', category: 'Органика' },
    { id: 'life_start', icon: '🌿', title: 'Органика в жизни', description: 'Завершить раунд «Органики в жизни»', hint: 'Пройдите первую экскурсию по органике', category: 'Органика' },
    { id: 'life_perfect', icon: '🏙️', title: 'Жизнь без ошибок', description: 'Получить 100% в «Органике в жизни»', hint: 'Пройдите раунд без ошибок', category: 'Органика' },
    { id: 'memo_start', icon: '🧩', title: 'Мемо-старт', description: 'Завершить раунд «ХимМемо»', hint: 'Соберите пары формул и названий', category: 'Память' },
    { id: 'memo_perfect', icon: '🧠', title: 'Все пары найдены', description: '100 % в «ХимМемо»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'memo_ege', icon: '🤯', title: 'Мемо-база ЕГЭ', description: 'Раунд ЕГЭ в «ХимМемо»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'err_start', icon: '🔍', title: 'Корректор', description: 'Завершить раунд «Найди ошибку»', hint: 'Найдите первую ошибку в решении', category: 'Игры' },
    { id: 'err_perfect', icon: '✅', title: 'Ни одной пропущенной', description: '100 % в «Найди ошибку»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'err_ege', icon: '📕', title: 'Ревизия ЕГЭ', description: 'ЕГЭ-раунд «Найди ошибку»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'ovr_start', icon: '⚖️', title: 'Балансировщик', description: 'Завершить раунд «ОВР-баланс»', hint: 'Составьте первый электронный баланс', category: 'Игры' },
    { id: 'ovr_perfect', icon: '🧮', title: 'Идеальный баланс', description: '100 % в «ОВР-балансе»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'ovr_ege', icon: '🧪', title: 'ОВР ЕГЭ', description: 'ЕГЭ-раунд «ОВР-баланс»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'lab_start', icon: '🧫', title: 'Лаборант', description: 'Завершить раунд «Пробирки»', hint: 'Проведите первый качественный анализ', category: 'Игры' },
    { id: 'lab_perfect', icon: '💧', title: 'Чистый анализ', description: '100 % в «Пробирке»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'lab_ege', icon: '🎨', title: 'Цветная аналитика', description: 'ЕГЭ-раунд «Пробирки»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'sol_start', icon: '⚗️', title: 'Мерный цилиндр', description: 'Завершить раунд «Растворов»', hint: 'Приготовьте первый раствор по расчёту', category: 'Игры' },
    { id: 'sol_perfect', icon: '🎯', title: 'Точная навеска', description: '100 % в «Растворах»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'sol_ege', icon: '🧴', title: 'Концентрация', description: 'ЕГЭ-раунд «Растворов»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'el_start', icon: '⌁', title: 'Электрод', description: 'Завершить раунд «Электролизёра»', hint: 'Предскажите первый электролиз', category: 'Игры' },
    { id: 'el_perfect', icon: '🔋', title: 'Оба электрода', description: '100 % в «Электролизёре»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'el_ege', icon: '⚡', title: 'Электролиз ЕГЭ', description: 'ЕГЭ-раунд «Электролизёра»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'path_start', icon: '▸', title: 'Первая цепочка', description: 'Завершить раунд «Пути превращений»', hint: 'Пройдите первую цепочку до конца', category: 'Игры' },
    { id: 'path_perfect', icon: '🔗', title: 'Цепочка без разрывов', description: '100 % в «Пути превращений»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'path_ege', icon: '🧭', title: 'Длинный маршрут', description: 'ЕГЭ-раунд «Пути превращений»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'elem_start', icon: '◈', title: 'Юный Менделеев', description: 'Завершить раунд «Угадай элемент»', hint: 'Определите первый элемент по подсказкам', category: 'Игры' },
    { id: 'elem_perfect', icon: '🎓', title: 'Элемент найден', description: '100 % в «Угадай элемент»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'elem_ege', icon: '🧬', title: 'Периодический закон', description: 'ЕГЭ-раунд «Угадай элемент»', hint: 'Сыграйте раунд в режиме ЕГЭ', category: 'Уровни' },
    { id: 'collector_12', icon: '🧭', title: 'Двенадцать направлений', description: 'Попробовать 12 разных игр', hint: 'Откройте двенадцать тренажёров каталога', category: 'Исследование' },
    { id: 'collector_17', icon: '🏆', title: 'Весь каталог', description: 'Попробовать 17 разных игр', hint: 'Откройте почти весь каталог', category: 'Исследование' },
    { id: 'hm_start', icon: '≈', title: 'Гомолог найден', description: 'Завершить раунд «Гомологи или нет»', hint: 'Сравните первые десять пар формул', category: 'Игры' },
    { id: 'hm_perfect', icon: '🧪', title: 'Ряд без разрывов', description: '100 % в «Гомологи или нет»', hint: 'Пройдите раунд без единой ошибки', category: 'Результаты' },
    { id: 'hm_ege', icon: '🔬', title: 'Спирты и кислоты', description: 'Раунд с кислородсодержащими в «Гомологи или нет»', hint: 'Сыграйте блок «Кислородсодержащие»', category: 'Уровни' }
  ];

  function historyOf(student) {
    return (student && (student.gameHistory || student.recentResults)) || [];
  }

  function statsOf(student) {
    const stats = (student && student.stats) || {};
    const history = historyOf(student);
    const mastered = (student && (student.masteredSubstances || stats.masteredSubstances)) || [];
    const gamesPlayed = Number(student && student.gamesPlayed != null ? student.gamesPlayed : stats.gamesPlayed != null ? stats.gamesPlayed : history.length) || 0;
    const wins = Number(student && student.wins != null ? student.wins : stats.wins) || 0;
    const xp = Number(student && student.xp != null ? student.xp : stats.xp) || 0;
    const storedAchievements = Array.isArray(student && student.achievements)
      ? student.achievements.filter((id) => typeof id === 'string')
      : [];
    const activeSlugs = ['chem-truth-lies', 'chem-problems', 'chem-classifier', 'chemical-domino', 'chem-wordle', 'chem-synthesis', 'chem-craft', 'chem-isomer-detective', 'chem-organic-life',
      'chem-memo', 'chem-error-hunt', 'chem-redox', 'chem-lab-tube', 'chem-solutions', 'chem-electrolysis', 'chem-path', 'chem-guess-element'];
    const gameSlugs = new Set(history.map((item) => item && item.gameSlug).filter((slug) => activeSlugs.includes(slug)));
    const organicSlugs = new Set(history.filter((item) => item && ['chem-wordle', 'chem-synthesis', 'chem-craft', 'chem-isomer-detective', 'chem-organic-life'].includes(item.gameSlug)).map((item) => item.gameSlug));
    const problemCount = mastered.filter((id) => String(id).indexOf('prob_') === 0).length;
    const compoundCount = mastered.filter((id) => String(id).indexOf('prob_') !== 0).length;
    return { history, gamesPlayed, wins, xp, storedAchievements, gameSlugs, organicSlugs, mastered, problemCount, compoundCount };
  }

  // Условия для новых тренажёров на общем движке: старт, идеальный раунд, раунд ЕГЭ.
  const GAME_BADGE_RULES = {
    memo_start: { slug: 'chem-memo' },
    memo_perfect: { slug: 'chem-memo', minAccuracy: 100 },
    memo_ege: { slug: 'chem-memo', level: 'ege' },
    err_start: { slug: 'chem-error-hunt' },
    err_perfect: { slug: 'chem-error-hunt', minAccuracy: 100 },
    err_ege: { slug: 'chem-error-hunt', level: 'ege' },
    ovr_start: { slug: 'chem-redox' },
    ovr_perfect: { slug: 'chem-redox', minAccuracy: 100 },
    ovr_ege: { slug: 'chem-redox', level: 'ege' },
    lab_start: { slug: 'chem-lab-tube' },
    lab_perfect: { slug: 'chem-lab-tube', minAccuracy: 100 },
    lab_ege: { slug: 'chem-lab-tube', level: 'ege' },
    sol_start: { slug: 'chem-solutions' },
    sol_perfect: { slug: 'chem-solutions', minAccuracy: 100 },
    sol_ege: { slug: 'chem-solutions', level: 'ege' },
    el_start: { slug: 'chem-electrolysis' },
    el_perfect: { slug: 'chem-electrolysis', minAccuracy: 100 },
    el_ege: { slug: 'chem-electrolysis', level: 'ege' },
    path_start: { slug: 'chem-path' },
    path_perfect: { slug: 'chem-path', minAccuracy: 100 },
    path_ege: { slug: 'chem-path', level: 'ege' },
    elem_start: { slug: 'chem-guess-element' },
    elem_perfect: { slug: 'chem-guess-element', minAccuracy: 100 },
    elem_ege: { slug: 'chem-guess-element', level: 'ege' },
    hm_start: { slug: 'chem-homologs' },
    hm_perfect: { slug: 'chem-homologs', minAccuracy: 100 },
    hm_ege: { slug: 'chem-homologs', level: 'oxy' }
  };

  function isUnlocked(id, student) {
    const s = statsOf(student);
    if (s.storedAchievements.includes(id)) return true;
    const badgeRule = GAME_BADGE_RULES[id];
    if (badgeRule) {
      return s.history.some((item) => item && item.gameSlug === badgeRule.slug
        && (!badgeRule.level || item.gradeKey === badgeRule.level)
        && (badgeRule.minAccuracy == null || Number(item.accuracy) >= badgeRule.minAccuracy));
    }
    if (id === 'first_game') return s.gamesPlayed >= 1;
    if (id === 'perfect_round') return s.history.some((item) => Number(item && item.accuracy) >= 100);
    if (id === 'three_rounds') return s.gamesPlayed >= 3;
    if (id === 'five_wins') return s.wins >= 5;
    if (id === 'collector_3') return s.gameSlugs.size >= 3;
    if (id === 'collector_7') return s.gameSlugs.size >= 7;
    if (id === 'oge_start') return s.history.some((item) => item && item.gradeKey === 'oge');
    if (id === 'ege_start') return s.history.some((item) => item && item.gradeKey === 'ege');
    if (id === 'problem_solver') return s.problemCount >= 5;
    if (id === 'substance_hunter') return s.compoundCount >= 20;
    if (id === 'organic_lab') return s.history.some((item) => item && item.gradeKey === 'ege' && ['chem-wordle', 'chem-synthesis', 'chem-craft', 'chem-isomer-detective', 'chem-organic-life'].includes(item.gameSlug));
    if (id === 'truth_master') return s.history.some((item) => item && item.gameSlug === 'chem-truth-lies' && Number(item.accuracy) >= 80);
    if (id === 'xp_100') return s.xp >= 100;
    if (id === 'xp_500') return s.xp >= 500;
    if (id === 'ten_rounds') return s.gamesPlayed >= 10;
    if (id === 'ten_wins') return s.wins >= 10;
    if (id === 'collector_4') return s.gameSlugs.size >= 4;
    if (id === 'collector_8') return s.gameSlugs.size >= 8;
    if (id === 'org10_start') return s.history.some((item) => item && item.gradeKey === 'org10');
    if (id === 'isomer_start') return s.gameSlugs.has('chem-isomer-detective');
    if (id === 'wordle_start') return s.gameSlugs.has('chem-wordle');
    if (id === 'synthesis_start') return s.gameSlugs.has('chem-synthesis');
    if (id === 'craft_start') return s.gameSlugs.has('chem-craft');
    if (id === 'domino_start') return s.gameSlugs.has('chemical-domino');
    if (id === 'classifier_start') return s.gameSlugs.has('chem-classifier');
    if (id === 'problems_start') return s.gameSlugs.has('chem-problems') || s.problemCount >= 1;
    if (id === 'truth_ege') return s.history.some((item) => item && item.gameSlug === 'chem-truth-lies' && item.gradeKey === 'ege');
    if (id === 'organic_three') return s.organicSlugs.size >= 3;
    if (id === 'accuracy_90') return s.history.some((item) => Number(item && item.accuracy) >= 90);
    if (id === 'xp_1000') return s.xp >= 1000;
    if (id === 'problem_solver_10') return s.problemCount >= 10;
    if (id === 'substance_hunter_50') return s.compoundCount >= 50;
    if (id === 'long_runner') return s.gamesPlayed >= 20;
    if (id === 'perfect_isomer') return s.history.some((item) => item && item.gameSlug === 'chem-isomer-detective' && Number(item.accuracy) >= 100);
    if (id === 'collector_9') return s.gameSlugs.size >= 9;
    if (id === 'collector_12') return s.gameSlugs.size >= 12;
    if (id === 'collector_17') return s.gameSlugs.size >= 17;
    if (id === 'life_start') return s.gameSlugs.has('chem-organic-life');
    if (id === 'life_perfect') return s.history.some((item) => item && item.gameSlug === 'chem-organic-life' && Number(item.accuracy) >= 100);
    return false;
  }

  function unlocked(student) {
    return ACHIEVEMENTS.filter((item) => isUnlocked(item.id, student));
  }

  function notify(items) {
    if (!items.length || !root.document || !root.document.body) return;
    try {
      const toast = root.document.createElement('div');
      toast.className = 'chem-achievement-toast';
      toast.style.cssText = 'position:fixed;z-index:2147483000;right:18px;top:18px;max-width:360px;padding:16px 18px;border-radius:16px;background:linear-gradient(135deg,#172554,#0f766e);color:#fff;box-shadow:0 18px 50px rgba(15,23,42,.35);font:700 15px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;';
      toast.innerHTML = '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.8;margin-bottom:6px;">🏆 Новая ачивка</div>' + items.map((item) => '<div>' + item.icon + ' ' + String(item.title).replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char])) + '</div>').join('');
      root.document.body.appendChild(toast);
      root.setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 5200);
    } catch (_) {}
  }

  function newlyUnlocked(beforeStudent, afterStudent) {
    const before = new Set(unlocked(beforeStudent).map((item) => item.id));
    const result = unlocked(afterStudent).filter((item) => !before.has(item.id));
    notify(result);
    return result;
  }

  function levelFromXp(xp) {
    const value = Math.max(0, Number(xp) || 0);
    const level = Math.floor(value / 100) + 1;
    const start = (level - 1) * 100;
    const next = level * 100;
    return { level, xp: value, start, next, current: value - start, progress: Math.min(100, Math.round(((value - start) / 100) * 100)) };
  }

  root.CHEM_ACHIEVEMENTS = ACHIEVEMENTS;
  root.CHEM_ACHIEVEMENT_API = { historyOf, statsOf, isUnlocked, unlocked, newlyUnlocked, levelFromXp };
})(typeof window !== 'undefined' ? window : globalThis);
