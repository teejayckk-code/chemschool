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
    { id: 'xp_500', icon: '🌟', title: 'Опытный химик', description: 'Набрать 500 XP', hint: 'Опыт: 0 из 500 XP', category: 'Опыт' }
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
    const gameSlugs = new Set(history.map((item) => item && item.gameSlug).filter(Boolean));
    const problemCount = mastered.filter((id) => String(id).indexOf('prob_') === 0).length;
    const compoundCount = mastered.filter((id) => String(id).indexOf('prob_') !== 0).length;
    return { history, gamesPlayed, wins, xp, storedAchievements, gameSlugs, mastered, problemCount, compoundCount };
  }

  function isUnlocked(id, student) {
    const s = statsOf(student);
    if (s.storedAchievements.includes(id)) return true;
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
    if (id === 'organic_lab') return s.history.some((item) => item && item.gradeKey === 'ege' && ['chem-wordle', 'chem-synthesis', 'chem-craft', 'chem-isomer-detective', 'chem-organic-traffic'].includes(item.gameSlug));
    if (id === 'truth_master') return s.history.some((item) => item && item.gameSlug === 'chem-truth-lies' && Number(item.accuracy) >= 80);
    if (id === 'xp_100') return s.xp >= 100;
    if (id === 'xp_500') return s.xp >= 500;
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
