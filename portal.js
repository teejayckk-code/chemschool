(function () {
  'use strict';

  const SUBSTANCES_LIST = Array.isArray(window.SUBSTANCES) ? window.SUBSTANCES : [];
  const SUBSTANCES_IDS_SET = new Set(SUBSTANCES_LIST.map((s) => s.id));
  const PROBLEMS_LIST = Array.isArray(window.CHEM_PROBLEMS) ? window.CHEM_PROBLEMS : [];
  const TRUTH_LIES_LIST = Array.isArray(window.CHEM_TRUTH_LIES) ? window.CHEM_TRUTH_LIES : [];
  const WORDLE_LIST = Array.isArray(window.CHEM_WORDLE_DATA) ? window.CHEM_WORDLE_DATA : [];
  const SYNTHESIS_LIST = Array.isArray(window.CHEM_SYNTHESIS_DATA) ? window.CHEM_SYNTHESIS_DATA : [];
  const CRAFT_LIST = Array.isArray(window.CHEM_CRAFT_DATA) ? window.CHEM_CRAFT_DATA : [];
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
      badges: ['Лёгкий уровень (14)', 'Среднетяжёлый (6)', 'Без повторов'],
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
      slug: 'redox-trainer',
      title: 'Метод электронного баланса и ОВР',
      icon: '⚡',
      status: 'upcoming',
      badges: ['9 ОГЭ (№20)', '11 ЕГЭ (№29)'],
      description:
        'Интерактивный тренажёр по определению степеней окисления, выбору окислителя и восстановителя и расстановке коэффициентов. Готовится к публикации.'
    },
    {
      slug: 'qualitative-lab',
      title: 'Качественные реакции: Лабораторный детектив',
      icon: '🧪',
      status: 'upcoming',
      badges: ['8–9 ОГЭ', '10–11 ЕГЭ'],
      description:
        'Виртуальные пробирки: распознайте вещества по цвету осадка, выделению газа и запаху. Слот зарезервирован под следующую игру курса.'
    },
    {
      slug: 'reaction-chains',
      title: 'Цепочки превращений: Неорганика и Органика',
      icon: '🔗',
      status: 'upcoming',
      badges: ['10 класс', '11 ЕГЭ (№31–32)'],
      description:
        'Пошаговая сборка реагентов и условий для неорганических и органических цепочек превращений. Слот зарезервирован.'
    }
  ];

  // ==================== БЕЗОПАСНОЕ ХРАНИЛИЩЕ ====================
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

    teacherTab: 'students', // 'students' | 'materials' | 'settings'
    teacherStudentSearch: '',
    teacherAlert: null,
    pendingUpload: null, // { name, size, base64 }

    // Модальные окна
    modal: null // { type: 'material'|'student-detail'|'reset-password'|'confirm-delete-student', data: ... }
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

  function getStudentRank(xp) {
    const v = Math.max(0, Number(xp) || 0);
    const level = Math.floor(v / 100) + 1;
    const levelStart = (level - 1) * 100;
    const levelNext = level * 100;
    const titles = [
      '🌱 Юный химик',
      '🧪 Практик лаборатории',
      '🔬 Исследователь',
      '⚗️ Мастер синтеза',
      '🏆 Стобалльник ЕГЭ'
    ];
    const title = titles[Math.min(titles.length - 1, level - 1)] || '🌟 Легенда лаборатории';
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
      return supabaseRpc(sb, 'portal_teacher_student_action', {
        p_token: State.token || '',
        p_action: b.action,
        p_student_id: b.studentId,
        p_new_password: b.newPassword || ''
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
          <div class="brand-mark">⚗️</div>
          <div>
            <div class="brand-name">${escapeHTML(s.siteTitle)}</div>
            <div class="brand-tutor">${escapeHTML(s.tutorName)}</div>
          </div>
        </div>
        <div class="header-right">
          ${rightUserHTML}
          <button type="button" class="btn btn-icon" data-action="toggle-theme" title="Переключить тему оформления">
            ${State.theme === 'light' ? '🌙' : '☀️'}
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
                ${State.showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-lg btn-block" data-action="submit-register">
            🚀 Зарегистрироваться и войти в кабинет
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
                ${State.showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-lg btn-block" data-action="submit-login">
            🔑 Войти в личный кабинет
          </button>
        </form>
      `;
    } else {
      formHTML = `
        <h2 style="margin:0 0 6px; font-size:1.3rem;">🔒 Вход для преподавателя</h2>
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
                ${State.showPassword ? '🙈' : '👁'}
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
            <div class="hero-eyebrow">✨ Подготовка к ОГЭ, 10 классу и ЕГЭ по химии</div>
            <h1 class="hero-title">${escapeHTML(s.siteTitle)}</h1>
            <p class="hero-subtitle">${escapeHTML(s.subtitle)}</p>

            <div class="hero-features">
              <div class="hero-feat">
                <div class="hero-feat-title">🎮 4 игры и тренажёра</div>
                <div class="hero-feat-desc">«Правда / Ложь» (ОГЭ и ЕГЭ), «Расчётные задачи», «Классификатор веществ» и «Химическое домино» с автосохранением опыта.</div>
              </div>
              <div class="hero-feat">
                <div class="hero-feat-title">📐 Задачи без повторов</div>
                <div class="hero-feat-desc">Решённые расчётные задачи сохраняются в личный кабинет ученика и больше не попадаются второй раз.</div>
              </div>
              <div class="hero-feat">
                <div class="hero-feat-title">📚 Конспекты и 126 веществ</div>
                <div class="hero-feat-desc">Методички и файлы от преподавателя плюс интерактивный справочник тривиальных названий для ОГЭ и ЕГЭ.</div>
              </div>
              <div class="hero-feat">
                <div class="hero-feat-title">📈 Личный кабинет</div>
                <div class="hero-feat-desc">Вход по Имени и Фамилии: прогресс по уровням задач, точность ответов, история игр и ранг ученика.</div>
              </div>
            </div>

            <div class="tutor-contact-bar">
              <span>👨‍🏫 <b>${escapeHTML(s.tutorName)}</b></span>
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
                🔒 Учитель
              </button>
            </div>
            ${formHTML}
          </section>
        </div>
      </main>
    `;
  }

  // ==================== ЛИЧНЫЙ КАБИНЕТ УЧЕНИКА ====================
  function renderStudentCabinet() {
    const st = State.student;
    const gMeta = GRADE_META[st.gradeKey] || GRADE_META.oge;
    const rank = getStudentRank(st.stats.xp || 0);
    const gradePool = getSubstancesForGrade(st.gradeKey);
    const masteredSet = getMasteredCompoundsSet(st.stats.masteredSubstances);
    const probProg = getProblemsProgress(st.stats.masteredSubstances);
    const truthStats = getTruthLiesStats(st);
    const wordleStats = getGameStats(st, 'chem-wordle', { oge: WORDLE_LIST.filter((x) => x.level === 'oge').length || 50, ege: WORDLE_LIST.filter((x) => x.level === 'ege').length || 60 });
    const synthesisStats = getGameStats(st, 'chem-synthesis', { oge: SYNTHESIS_LIST.filter((x) => x.level === 'oge').length || 24, ege: SYNTHESIS_LIST.filter((x) => x.level === 'ege').length || 30 });
    const craftStats = getGameStats(st, 'chem-craft', { oge: CRAFT_LIST.filter((x) => x.level === 'oge').length || 16, ege: CRAFT_LIST.filter((x) => x.level === 'ege').length || 24 });
    const achievementProgress = getAchievementProgress(st);
    const levelMeta = ACHIEVEMENT_API ? ACHIEVEMENT_API.levelFromXp(st.stats.xp || 0) : { level: rank.level, current: rank.levelCurrent, next: rank.levelNext, progress: rank.levelProgress };
    const masteredInGrade = gradePool.filter((item) => masteredSet.has(item.id)).length;
    const masteredPct = gradePool.length > 0 ? Math.min(100, Math.round((masteredInGrade / gradePool.length) * 100)) : 0;
    const xpPct = levelMeta.progress;

    const navHTML = `
      <nav class="cabinet-nav">
        <button type="button" class="nav-tab ${State.studentTab === 'dashboard' ? 'active' : ''}" data-action="switch-student-tab" data-tab="dashboard">
          🏠 Мой кабинет
        </button>
        <button type="button" class="nav-tab ${State.studentTab === 'games' ? 'active' : ''}" data-action="switch-student-tab" data-tab="games">
          🎮 Игры и тренажёры
        </button>
        <button type="button" class="nav-tab ${State.studentTab === 'materials' ? 'active' : ''}" data-action="switch-student-tab" data-tab="materials">
          📚 Справочные материалы (${State.materials.length})
        </button>
        <button type="button" class="nav-tab ${State.studentTab === 'directory' ? 'active' : ''}" data-action="switch-student-tab" data-tab="directory">
          🧪 База 126 веществ
        </button>
        <button type="button" class="nav-tab ${State.studentTab === 'achievements' ? 'active' : ''}" data-action="switch-student-tab" data-tab="achievements">
          🏆 Достижения (${achievementProgress.unlocked.length}/${achievementProgress.list.length})
        </button>
      </nav>
    `;

    let bodyHTML = '';

    if (State.studentTab === 'dashboard') {
      const history = st.gameHistory || [];
      bodyHTML = `
        <div class="welcome-banner">
          <div>
            <div style="margin-bottom:6px;">
              <span class="badge ${gMeta.badgeClass}">${escapeHTML(gMeta.badge)}</span>
              <span class="badge badge-all" style="margin-left:6px;">Уровень ${levelMeta.level}</span>
              <span class="badge badge-all" style="margin-left:6px;">${escapeHTML(rank.title)}</span>
            </div>
            <h1 class="welcome-title">Привет, ${escapeHTML(st.firstName)}! 👋</h1>
            <p class="welcome-note">${escapeHTML(State.settings.welcomeNote)}</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-lg" data-action="launch-truth-lies" style="background:linear-gradient(135deg, #84cc16, #4d7c0f); color:#fff;">
              ⚡ «Правда / Ложь»${truthStats.best ? ' · рекорд ' + truthStats.best + '%' : ''}
            </button>
            <button type="button" class="btn btn-primary btn-lg" data-action="launch-problems" style="background:linear-gradient(135deg, #10b981, #059669);">
              📐 «Расчётные задачи» (${probProg.totalSolved}/${probProg.totalCount})
            </button>
            <button type="button" class="btn btn-primary btn-lg" data-action="launch-classifier" style="background:linear-gradient(135deg, var(--accent-indigo), #4338ca);">
              🧪 «Классификатор веществ»
            </button>
            <button type="button" class="btn btn-lg" data-action="launch-domino" data-grade="${escapeHTML(st.gradeKey)}">
              🎲 «Химическое домино»
            </button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Сыграно партий</div>
            <div class="kpi-value">${st.stats.gamesPlayed || 0}</div>
            <div class="kpi-sub">Побед: <b>${st.stats.wins || 0}</b></div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Решено задач</div>
            <div class="kpi-value">${probProg.totalSolved} <span style="font-size:1rem; color:var(--text-secondary);">/ ${probProg.totalCount}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${probProg.totalPct}%;"></div></div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Освоено веществ</div>
            <div class="kpi-value">${masteredInGrade} <span style="font-size:1rem; color:var(--text-secondary);">/ ${gradePool.length}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${masteredPct}%;"></div></div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Уровень ученика</div>
            <div class="kpi-value">${levelMeta.level} <span style="font-size:1rem; color:var(--text-secondary);">ур.</span></div>
            <div class="kpi-sub">${levelMeta.current} / 100 XP до следующего уровня</div>
            <div class="progress-track"><div class="progress-fill" style="width:${xpPct}%;"></div></div>
          </div>
        </div>

        <div class="section-card" style="border-color:rgba(245,158,11,0.34);">
          <div class="section-header" style="margin-bottom:12px;">
            <div>
              <h2 class="section-title">🏆 Достижения (${achievementProgress.unlocked.length} из ${achievementProgress.list.length})</h2>
              <div style="font-size:0.84rem; color:var(--text-secondary);">Новые ачивки открываются прямо во время игр за правильные ответы и личный прогресс.</div>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-action="switch-student-tab" data-tab="achievements">Открыть все →</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${(achievementProgress.unlocked.length ? achievementProgress.unlocked.slice(-4) : achievementProgress.list.slice(0, 4)).map((item) => `<span class="badge ${achievementProgress.unlockedSet.has(item.id) ? 'badge-oge' : 'badge-all'}" title="${escapeHTML(item.description)}">${item.icon} ${escapeHTML(item.title)}</span>`).join('')}
          </div>
        </div>

        <div class="section-card" style="border-color:rgba(16, 185, 129, 0.35);">
          <div class="section-header" style="margin-bottom:14px;">
            <div>
              <h2 class="section-title">📐 Прогресс по расчётным задачам (${probProg.totalSolved} из ${probProg.totalCount})</h2>
              <div style="font-size:0.84rem; color:var(--text-secondary);">Уже решённые вами задачи запоминаются в профиле и больше не выпадают повторно.</div>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-action="launch-problems">
              📐 Открыть тренажёр задач
            </button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
            <div style="padding:14px 16px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(16,185,129,0.3);">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                <b style="color:#6ee7b7;">🟢 Лёгкий уровень</b>
                <span class="badge badge-oge">${probProg.easySolved} / ${probProg.easyTotal} (${probProg.easyPct}%)</span>
              </div>
              <div class="progress-track" style="margin-bottom:10px;">
                <div class="progress-fill" style="width:${probProg.easyPct}%; background:linear-gradient(90deg, #10b981, #34d399);"></div>
              </div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:10px;">
                ${
                  probProg.easySolved === 0
                    ? 'Ещё не решено ни одной задачи этого уровня.'
                    : probProg.easySolved >= probProg.easyTotal
                    ? '🏆 Все 14 задач лёгкого уровня успешно решены!'
                    : 'Решены задачи: ' + probProg.easySolvedList.map((p) => '№' + p.num).join(', ')
                }
              </div>
              <button type="button" class="btn btn-sm btn-block" data-action="launch-problems" data-level="easy" style="border-color:rgba(16,185,129,0.45); color:#a7f3d0;">
                ${probProg.easySolved >= probProg.easyTotal ? '✓ Уровень полностью пройден' : 'Решать лёгкий уровень →'}
              </button>
            </div>

            <div style="padding:14px 16px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(245,158,11,0.3);">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                <b style="color:#fcd34d;">🟠 Среднетяжёлый уровень</b>
                <span class="badge badge-org10">${probProg.medSolved} / ${probProg.medTotal} (${probProg.medPct}%)</span>
              </div>
              <div class="progress-track" style="margin-bottom:10px;">
                <div class="progress-fill" style="width:${probProg.medPct}%; background:linear-gradient(90deg, #f59e0b, #fbbf24);"></div>
              </div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:10px;">
                ${
                  probProg.medSolved === 0
                    ? 'Ещё не решено ни одной задачи этого уровня.'
                    : probProg.medSolved >= probProg.medTotal
                    ? '🏆 Все 6 задач среднетяжёлого уровня успешно решены!'
                    : 'Решены задачи: ' + probProg.medSolvedList.map((p) => '№' + p.num).join(', ')
                }
              </div>
              <button type="button" class="btn btn-sm btn-block" data-action="launch-problems" data-level="medium" style="border-color:rgba(245,158,11,0.45); color:#fde68a;">
                ${probProg.medSolved >= probProg.medTotal ? '✓ Уровень полностью пройден' : 'Решать среднетяжёлый уровень →'}
              </button>
            </div>
          </div>
        </div>

        <div class="section-card" style="border-color:rgba(132, 204, 22, 0.34);">
          <div class="section-header" style="margin-bottom:14px;">
            <div>
              <h2 class="section-title">⚡ Правда / Ложь · ОГЭ и ЕГЭ</h2>
              <div style="font-size:0.84rem; color:var(--text-secondary);">Короткие раунды по 10 утверждений с объяснениями. Здесь — результаты последних сохранённых раундов, а ошибки для повторения хранятся в самой игре.</div>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-action="launch-truth-lies" style="background:linear-gradient(135deg, #84cc16, #4d7c0f);">⚡ Выбрать уровень</button>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
            <div style="padding:16px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(82,217,189,0.28);">
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
                <b style="color:#99f6e4;">ОГЭ · 8–9 класс</b><span class="badge badge-oge">40 утверждений</span>
              </div>
              <div style="display:flex; gap:24px; margin:14px 0;">
                <div><b style="font-size:1.4rem;">${truthStats.oge.best ? truthStats.oge.best + '%' : '—'}</b><div style="font-size:0.72rem; color:var(--text-secondary);">Лучшая точность</div></div>
                <div><b style="font-size:1.4rem;">${truthStats.oge.rounds}</b><div style="font-size:0.72rem; color:var(--text-secondary);">Раундов в истории</div></div>
              </div>
              <button type="button" class="btn btn-sm btn-block" data-action="launch-truth-lies" data-level="oge" style="border-color:rgba(82,217,189,0.42); color:#a7f3d0;">Начать раунд ОГЭ →</button>
            </div>
            <div style="padding:16px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(181,163,255,0.3);">
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
                <b style="color:#ddd6fe;">ЕГЭ · 10–11 класс</b><span class="badge badge-ege">40 утверждений</span>
              </div>
              <div style="display:flex; gap:24px; margin:14px 0;">
                <div><b style="font-size:1.4rem;">${truthStats.ege.best ? truthStats.ege.best + '%' : '—'}</b><div style="font-size:0.72rem; color:var(--text-secondary);">Лучшая точность</div></div>
                <div><b style="font-size:1.4rem;">${truthStats.ege.rounds}</b><div style="font-size:0.72rem; color:var(--text-secondary);">Раундов в истории</div></div>
              </div>
              <button type="button" class="btn btn-sm btn-block" data-action="launch-truth-lies" data-level="ege" style="border-color:rgba(181,163,255,0.45); color:#ddd6fe;">Начать раунд ЕГЭ →</button>
            </div>
          </div>
        </div>

        <div class="section-card" style="border-color:rgba(14,165,233,0.34);">
          <div class="section-header" style="margin-bottom:14px;">
            <div>
              <h2 class="section-title">🧬 Новые лаборатории · ОГЭ и ЕГЭ</h2>
              <div style="font-size:0.84rem; color:var(--text-secondary);">Три новых формата уже доступны в каталоге игр. В каждом есть отдельные уровни, локальный прогресс и сохранение результата в кабинет.</div>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-action="switch-student-tab" data-tab="games">Открыть все игры →</button>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
            <div style="padding:14px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(132,204,22,0.28);">
              <b style="color:#d9f99d;">⌕ ХимВордл</b><div style="font-size:0.78rem; color:var(--text-secondary); margin:5px 0 10px;">50 ОГЭ · 60 ЕГЭ, включая органику</div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:9px;">Рекорд: ОГЭ <b>${wordleStats.oge.best || '—'}${wordleStats.oge.best ? '%' : ''}</b> · ЕГЭ <b>${wordleStats.ege.best || '—'}${wordleStats.ege.best ? '%' : ''}</b></div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;"><button type="button" class="btn btn-sm" data-action="launch-wordle" data-level="oge">ОГЭ</button><button type="button" class="btn btn-sm" data-action="launch-wordle" data-level="ege">ЕГЭ</button></div>
            </div>
            <div style="padding:14px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(14,165,233,0.28);">
              <b style="color:#bae6fd;">X Слепой синтез</b><div style="font-size:0.78rem; color:var(--text-secondary); margin:5px 0 10px;">24 ОГЭ · 30 ЕГЭ схем</div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:9px;">Раунды: ОГЭ <b>${synthesisStats.oge.rounds}</b> · ЕГЭ <b>${synthesisStats.ege.rounds}</b></div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;"><button type="button" class="btn btn-sm" data-action="launch-synthesis" data-level="oge">ОГЭ</button><button type="button" class="btn btn-sm" data-action="launch-synthesis" data-level="ege">ЕГЭ</button></div>
            </div>
            <div style="padding:14px; border-radius:12px; background:var(--bg-elevated); border:1px solid rgba(249,115,22,0.28);">
              <b style="color:#fed7aa;">⚗ Алхимик-технолог</b><div style="font-size:0.78rem; color:var(--text-secondary); margin:5px 0 10px;">16 ОГЭ · 24 ЕГЭ цепочки</div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:9px;">Раунды: ОГЭ <b>${craftStats.oge.rounds}</b> · ЕГЭ <b>${craftStats.ege.rounds}</b></div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;"><button type="button" class="btn btn-sm" data-action="launch-craft" data-level="oge">ОГЭ</button><button type="button" class="btn btn-sm" data-action="launch-craft" data-level="ege">ЕГЭ</button></div>
            </div>
          </div>
        </div>

        <div class="section-card">
          <div class="section-header">
            <div>
              <h2 class="section-title">🎯 Мой текущий курс подготовки</h2>
              <div style="font-size:0.84rem; color:var(--text-secondary);">Вы всегда можете переключить активный класс — игры и материалы подстроятся автоматически.</div>
            </div>
            <div class="filter-pills">
              ${['oge', 'org10', 'ege']
                .map((gk) => {
                  const m = GRADE_META[gk];
                  return `<button type="button" class="pill-btn ${st.gradeKey === gk ? 'active' : ''}" data-action="change-student-grade" data-grade="${gk}">${escapeHTML(
                    m.short
                  )}</button>`;
                })
                .join('')}
            </div>
          </div>
        </div>

        <div class="section-card">
          <div class="section-header">
            <h2 class="section-title">🕹 История ваших игр</h2>
            <button type="button" class="btn btn-sm btn-primary" data-action="launch-domino" data-grade="${escapeHTML(st.gradeKey)}">
              + Новая партия
            </button>
          </div>
          ${
            history.length === 0
              ? `<div style="padding:20px; text-align:center; color:var(--text-secondary);">
                  У вас пока нет завершённых партий. Сыграйте первую партию в <b>«Химическое домино»</b> — результат автоматически появится здесь!
                </div>`
              : `<div class="table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Дата</th>
                        <th>Игра</th>
                        <th>Уровень</th>
                        <th>Исход</th>
                        <th>Ходов</th>
                        <th>Точность</th>
                        <th>Награда</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${history
                        .slice(0, 15)
                        .map((h) => {
                          const gm = GRADE_META[h.gradeKey] || GRADE_META.oge;
                          return `
                            <tr>
                              <td>${escapeHTML(formatDateShort(h.playedAt))}</td>
                              <td><b>${escapeHTML(h.gameTitle)}</b></td>
                              <td><span class="badge ${gm.badgeClass}">${escapeHTML(gm.short)}</span></td>
                              <td>${h.won ? '<b style="color:var(--accent-emerald);">🏆 Победа</b>' : '🐟 Партия завершена'}</td>
                              <td>${h.movesPlayed}</td>
                              <td><b>${h.accuracy}%</b></td>
                              <td>+${h.earnedXp || 0} XP</td>
                            </tr>
                          `;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>`
          }
        </div>
      `;
    } else if (State.studentTab === 'games') {
      bodyHTML = `
        <div class="section-header">
          <div>
            <h1 style="margin:0 0 4px; font-size:1.45rem;">🎮 Химические игры и тренажёры</h1>
            <div style="color:var(--text-secondary); font-size:0.9rem;">Все результаты завершённых игр автоматически сохраняются в ваш личный кабинет.</div>
          </div>
        </div>

        <div class="games-grid">
          ${GAMES_CATALOG.map((g) => {
            if (g.status === 'active') {
              if (g.slug === 'chem-truth-lies') {
                return `
                  <article class="game-card featured" style="border-color:rgba(132, 204, 22, 0.48); box-shadow:0 8px 28px rgba(132,204,22,0.12);">
                    <div>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div class="game-icon" style="background:rgba(185,246,93,0.13); color:#d9f99d;">${g.icon}</div>
                        <span class="badge badge-oge" style="background:rgba(132,204,22,0.16); color:#d9f99d; border:1px solid rgba(132,204,22,0.3);">● Новая игра · ОГЭ + ЕГЭ</span>
                      </div>
                      <h2 class="game-title">${escapeHTML(g.title)}</h2>
                      <p class="game-desc">${escapeHTML(g.description)}</p>
                      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">
                        ${g.badges.map((b) => `<span class="badge badge-all">${escapeHTML(b)}</span>`).join('')}
                      </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:8px;">
                      <button type="button" class="btn btn-primary btn-lg btn-block" data-action="launch-truth-lies" style="background:linear-gradient(135deg, #84cc16, #4d7c0f);">
                        ⚡ Играть «Правда / Ложь»
                      </button>
                      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">
                        <button type="button" class="btn btn-sm" data-action="launch-truth-lies" data-level="oge">ОГЭ · рекорд ${truthStats.oge.best || '—'}${truthStats.oge.best ? '%' : ''}</button>
                        <button type="button" class="btn btn-sm" data-action="launch-truth-lies" data-level="ege">ЕГЭ · рекорд ${truthStats.ege.best || '—'}${truthStats.ege.best ? '%' : ''}</button>
                      </div>
                    </div>
                  </article>
                `;
              }
              if (g.slug === 'chem-problems') {
                return `
                  <article class="game-card featured" style="border-color:rgba(16, 185, 129, 0.45); box-shadow:0 8px 24px rgba(16,185,129,0.12);">
                    <div>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div class="game-icon" style="background:rgba(16,185,129,0.15); color:#6ee7b7;">${g.icon}</div>
                        <span class="badge badge-oge">● Решено вами: ${probProg.totalSolved} из ${probProg.totalCount}</span>
                      </div>
                      <h2 class="game-title">${escapeHTML(g.title)}</h2>
                      <p class="game-desc">${escapeHTML(g.description)}</p>
                      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">
                        ${g.badges.map((b) => `<span class="badge badge-all">${escapeHTML(b)}</span>`).join('')}
                      </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:8px;">
                      <button type="button" class="btn btn-primary btn-lg btn-block" data-action="launch-problems" style="background:linear-gradient(135deg, #10b981, #059669);">
                        📐 Выбрать уровень и решать задачи
                      </button>
                      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">
                        <button type="button" class="btn btn-sm" data-action="launch-problems" data-level="easy">🟢 Лёгкий (${probProg.easySolved}/${probProg.easyTotal})</button>
                        <button type="button" class="btn btn-sm" data-action="launch-problems" data-level="medium">🟠 Среднетяжёлый (${probProg.medSolved}/${probProg.medTotal})</button>
                      </div>
                    </div>
                  </article>
                `;
              }
              if (g.slug === 'chem-classifier') {
                return `
                  <article class="game-card featured" style="border-color:rgba(99, 102, 241, 0.45); box-shadow:0 8px 24px rgba(99,102,241,0.12);">
                    <div>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div class="game-icon" style="background:rgba(99,102,241,0.15); color:#a5b4fc;">${g.icon}</div>
                        <span class="badge badge-all" style="background:rgba(99,102,241,0.2); color:#c7d2fe; border:1px solid rgba(99,102,241,0.35);">● Все классы · 177 формул · Авто-XP</span>
                      </div>
                      <h2 class="game-title">${escapeHTML(g.title)}</h2>
                      <p class="game-desc">${escapeHTML(g.description)}</p>
                      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">
                        ${g.badges.map((b) => `<span class="badge badge-all">${escapeHTML(b)}</span>`).join('')}
                      </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:8px;">
                      <button type="button" class="btn btn-primary btn-lg btn-block" data-action="launch-classifier" style="background:linear-gradient(135deg, var(--accent-indigo), #4338ca);">
                        🧪 Играть в «Классификатор» (177 формул)
                      </button>
                    </div>
                  </article>
                `;
              }
              if (g.slug === 'chem-wordle' || g.slug === 'chem-synthesis' || g.slug === 'chem-craft') {
                const advancedMeta = {
                  'chem-wordle': { action: 'launch-wordle', color: '#d9f99d', border: 'rgba(132,204,22,0.44)', gradient: 'linear-gradient(135deg,#84cc16,#4d7c0f)', counts: { oge: WORDLE_LIST.filter((x) => x.level === 'oge').length || 50, ege: WORDLE_LIST.filter((x) => x.level === 'ege').length || 60 }, label: '⌕ Играть в «ХимВордл»', round: 'Раунд из 10 веществ' },
                  'chem-synthesis': { action: 'launch-synthesis', color: '#bae6fd', border: 'rgba(14,165,233,0.44)', gradient: 'linear-gradient(135deg,#0ea5e9,#2563eb)', counts: { oge: SYNTHESIS_LIST.filter((x) => x.level === 'oge').length || 24, ege: SYNTHESIS_LIST.filter((x) => x.level === 'ege').length || 30 }, label: 'X Собрать «Слепой синтез»', round: 'Раунд из 8 схем' },
                  'chem-craft': { action: 'launch-craft', color: '#fed7aa', border: 'rgba(249,115,22,0.44)', gradient: 'linear-gradient(135deg,#f97316,#c2410c)', counts: { oge: CRAFT_LIST.filter((x) => x.level === 'oge').length || 16, ege: CRAFT_LIST.filter((x) => x.level === 'ege').length || 24 }, label: '⚗ Открыть лабораторию «Крафт»', round: 'Раунд из 7 цепочек' }
                }[g.slug];
                const advancedStats = getGameStats(st, g.slug, advancedMeta.counts);
                return `
                  <article class="game-card featured" style="border-color:${advancedMeta.border}; box-shadow:0 8px 24px rgba(14,165,233,0.10);">
                    <div>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div class="game-icon" style="background:rgba(255,255,255,0.08); color:${advancedMeta.color};">${g.icon}</div>
                        <span class="badge badge-ege" style="color:${advancedMeta.color}; border-color:${advancedMeta.border};">● Новая игра · ОГЭ + ЕГЭ</span>
                      </div>
                      <h2 class="game-title">${escapeHTML(g.title)}</h2>
                      <p class="game-desc">${escapeHTML(g.description)}</p>
                      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">
                        ${g.badges.map((b) => `<span class="badge badge-all">${escapeHTML(b)}</span>`).join('')}
                      </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:8px;">
                      <button type="button" class="btn btn-primary btn-lg btn-block" data-action="${advancedMeta.action}" style="background:${advancedMeta.gradient}; color:#fff;">
                        ${advancedMeta.label}
                      </button>
                      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">
                        <button type="button" class="btn btn-sm" data-action="${advancedMeta.action}" data-level="oge">ОГЭ · ${advancedStats.oge.best || '—'}${advancedStats.oge.best ? '%' : ''}</button>
                        <button type="button" class="btn btn-sm" data-action="${advancedMeta.action}" data-level="ege">ЕГЭ · ${advancedStats.ege.best || '—'}${advancedStats.ege.best ? '%' : ''}</button>
                      </div>
                      <div style="font-size:0.75rem; color:var(--text-secondary); text-align:center;">${advancedMeta.round} · ОГЭ ${advancedStats.oge.rounds} / ЕГЭ ${advancedStats.ege.rounds} раундов</div>
                    </div>
                  </article>
                `;
              }
              return `
                <article class="game-card featured">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                      <div class="game-icon">${g.icon}</div>
                      <span class="badge badge-oge">● Доступно · Автосохранение XP</span>
                    </div>
                    <h2 class="game-title">${escapeHTML(g.title)}</h2>
                    <p class="game-desc">${escapeHTML(g.description)}</p>
                    <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">
                      ${g.badges.map((b) => `<span class="badge badge-all">${escapeHTML(b)}</span>`).join('')}
                    </div>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:8px;">
                    <button type="button" class="btn btn-primary btn-lg btn-block" data-action="launch-domino" data-grade="${escapeHTML(st.gradeKey)}">
                      🎲 Играть за мой класс (${escapeHTML(gMeta.short)})
                    </button>
                    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px;">
                      <button type="button" class="btn btn-sm" data-action="launch-domino" data-grade="oge">8–9 ОГЭ</button>
                      <button type="button" class="btn btn-sm" data-action="launch-domino" data-grade="org10">10 кл.</button>
                      <button type="button" class="btn btn-sm" data-action="launch-domino" data-grade="ege">11 ЕГЭ</button>
                    </div>
                  </div>
                </article>
              `;
            }
            return `
              <article class="game-card upcoming">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <div class="game-icon" style="background:var(--bg-elevated);">${g.icon}</div>
                    <span class="badge badge-ege">Скоро на портале</span>
                  </div>
                  <h2 class="game-title">${escapeHTML(g.title)}</h2>
                  <p class="game-desc">${escapeHTML(g.description)}</p>
                  <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">
                    ${g.badges.map((b) => `<span class="badge badge-all">${escapeHTML(b)}</span>`).join('')}
                  </div>
                </div>
                <button type="button" class="btn btn-block" disabled style="opacity:0.55; cursor:default;">
                  Готовится преподавателем
                </button>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (State.studentTab === 'achievements') {
      const achievementStats = achievementProgress.stats || {};
      const unlockedSet = achievementProgress.unlockedSet;
      bodyHTML = `
        <div class="section-header">
          <div>
            <h1 style="margin:0 0 4px; font-size:1.45rem;">🏆 Достижения ученика</h1>
            <div style="color:var(--text-secondary); font-size:0.9rem;">Получайте ачивки за правильные ответы, новые игры, рекорды и накопленный опыт.</div>
          </div>
          <div class="badge badge-oge">${achievementProgress.unlocked.length} / ${achievementProgress.list.length} получено</div>
        </div>

        <div class="section-card" style="border-color:rgba(132,204,22,0.36);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:18px; flex-wrap:wrap;">
            <div>
              <div class="kpi-label">Текущий уровень</div>
              <div style="font-size:2.2rem; font-weight:900; line-height:1.05; margin-top:4px;">Уровень ${levelMeta.level}</div>
              <div style="color:var(--text-secondary); margin-top:7px;">${st.stats.xp || 0} XP всего · ${levelMeta.current} / 100 XP до уровня ${levelMeta.level + 1}</div>
            </div>
            <div style="font-size:2.5rem;">${escapeHTML(rank.title.split(' ')[0] || '🧪')}</div>
          </div>
          <div class="progress-track" style="height:10px; margin-top:18px;"><div class="progress-fill" style="width:${xpPct}%; background:linear-gradient(90deg,#84cc16,#facc15);"></div></div>
          <div style="display:flex; justify-content:space-between; gap:10px; color:var(--text-secondary); font-size:0.78rem; margin-top:7px;"><span>Уровень ${levelMeta.level}</span><span>${xpPct}%</span><span>Уровень ${levelMeta.level + 1}</span></div>
        </div>

        <div class="achievement-grid" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:12px;">
          ${achievementProgress.list.map((item) => {
            const done = unlockedSet.has(item.id);
            let hint = item.hint;
            if (item.id === 'problem_solver') hint = `Решено задач: ${achievementStats.problemCount || 0} из 5`;
            if (item.id === 'substance_hunter') hint = `Освоено веществ: ${achievementStats.compoundCount || 0} из 20`;
            if (item.id === 'xp_100') hint = `Опыт: ${st.stats.xp || 0} из 100 XP`;
            if (item.id === 'xp_500') hint = `Опыт: ${st.stats.xp || 0} из 500 XP`;
            return `<article style="padding:16px; border-radius:14px; border:1px solid ${done ? 'rgba(132,204,22,0.42)' : 'var(--border-strong)'}; background:${done ? 'linear-gradient(145deg,rgba(132,204,22,0.12),var(--bg-elevated))' : 'var(--bg-elevated)'}; opacity:${done ? '1' : '0.7'};">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;"><div style="font-size:2rem; filter:${done ? 'none' : 'grayscale(1)'};">${item.icon}</div><span class="badge ${done ? 'badge-oge' : 'badge-all'}">${done ? '✓ Получено' : '🔒 Не получено'}</span></div>
              <h3 style="margin:10px 0 4px; font-size:1rem;">${escapeHTML(item.title)}</h3>
              <p style="font-size:0.82rem; color:var(--text-secondary); min-height:38px;">${escapeHTML(item.description)}</p>
              <div style="font-size:0.74rem; color:${done ? '#bef264' : 'var(--text-secondary)'}; margin-top:10px;">${escapeHTML(done ? 'Достижение открыто!' : hint)}</div>
            </article>`;
          }).join('')}
        </div>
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
            <h1 style="margin:0 0 4px; font-size:1.45rem;">📚 Справочные материалы и конспекты</h1>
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
          <input class="form-input" id="mat-search-input" type="search" value="${escapeHTML(State.matSearch)}" placeholder="🔍 Поиск по конспектам..." style="max-width:280px;" />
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
                                  <span class="file-attachment-chip">📎 ${escapeHTML(m.attachment.originalName)} (${formatBytes(
                                  m.attachment.sizeBytes
                                )})</span>
                                </div>`
                              : ''
                          }
                        </div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                          <button type="button" class="btn btn-primary btn-sm" data-action="open-material" data-id="${escapeHTML(m.id)}">
                            📖 Открыть материал
                          </button>
                          ${
                            m.attachment
                              ? `<a class="btn btn-sm" href="${escapeHTML(m.attachment.url)}" download="${escapeHTML(
                                  m.attachment.originalName
                                )}" target="_blank" rel="noopener">📥 Скачать файл</a>`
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
            <h1 style="margin:0 0 4px; font-size:1.45rem;">🧪 Интерактивный справочник (126 тривиальных названий)</h1>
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
          <input class="form-input" id="dir-search-input" type="search" value="${escapeHTML(State.dirSearch)}" placeholder="🔍 Название или формула..." style="max-width:250px;" />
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
                    ${isM ? '✓ Отработано в игре' : '○ Ещё не встречалось в партиях'}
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
          👩‍🎓 Ученики и результаты (${students.length})
        </button>
        <button type="button" class="nav-tab ${State.teacherTab === 'materials' ? 'active' : ''}" data-action="switch-teacher-tab" data-tab="materials">
          📂 Справочные материалы и загрузка (${materials.length})
        </button>
        <button type="button" class="nav-tab ${State.teacherTab === 'settings' ? 'active' : ''}" data-action="switch-teacher-tab" data-tab="settings">
          ⚙️ Настройки сайта и пароля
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
            <h2 class="section-title">👩‍🎓 Список учеников и статистика подготовки</h2>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <input class="form-input" id="teacher-student-search" type="search" value="${escapeHTML(
                State.teacherStudentSearch
              )}" placeholder="🔍 Имя или фамилия..." style="max-width:240px;" />
              <button type="button" class="btn btn-sm" data-action="refresh-teacher">🔄 Обновить</button>
            </div>
          </div>

          ${
            filteredStudents.length === 0
              ? `<div style="padding:22px; text-align:center; color:var(--text-secondary);">
                  Пока ни один ученик не зарегистрировался (или не найден по запросу). Как только ученик введёт Имя и Фамилию на главной странице, он сразу появится в этой таблице.
                </div>`
              : `<div class="table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Ученик (Имя Фамилия)</th>
                        <th>Класс</th>
                        <th>Партий / Побед</th>
                        <th>Задачи</th>
                        <th>Правда / Ложь</th>
                        <th>Новые игры</th>
                        <th>Точность</th>
                        <th>Изучено веществ</th>
                        <th>Опыт</th>
                        <th>Последний визит</th>
                        <th>Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${filteredStudents
                        .map((st) => {
                          const gm = GRADE_META[st.gradeKey] || GRADE_META.oge;
                          const compSet = getMasteredCompoundsSet(st.stats.masteredSubstances);
                          const pp = getProblemsProgress(st.stats.masteredSubstances);
                          const tp = getTruthLiesStats(st);
                          const advancedRounds = (st.gameHistory || []).filter((game) => ['chem-wordle', 'chem-synthesis', 'chem-craft'].includes(game.gameSlug)).length;
                          return `
                            <tr>
                              <td><b>${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)}</b></td>
                              <td><span class="badge ${gm.badgeClass}">${escapeHTML(gm.short)}</span></td>
                              <td>${st.stats.gamesPlayed || 0} / <b>${st.stats.wins || 0}</b></td>
                              <td><b>${pp.totalSolved} из ${pp.totalCount}</b> <span style="font-size:0.76rem; color:var(--text-secondary);">(Л:${pp.easySolved}/${pp.easyTotal} · С:${pp.medSolved}/${pp.medTotal})</span></td>
                              <td><b>${tp.totalRounds}</b> раундов <span style="font-size:0.76rem; color:var(--text-secondary);">(ОГЭ: ${tp.oge.best || '—'}${tp.oge.best ? '%' : ''} · ЕГЭ: ${tp.ege.best || '—'}${tp.ege.best ? '%' : ''})</span></td>
                              <td><b>${advancedRounds}</b> раундов <span style="font-size:0.76rem; color:var(--text-secondary);">ХимВордл · Синтез · Крафт</span></td>
                              <td>${st.stats.gamesPlayed ? st.stats.avgAccuracy + '%' : '—'}</td>
                              <td>${compSet.size} из 126</td>
                              <td>${st.stats.xp || 0} XP</td>
                              <td>${escapeHTML(formatDateShort(st.lastSeenAt))}</td>
                              <td>
                                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                  <button type="button" class="btn btn-sm" data-action="view-student-detail" data-id="${escapeHTML(st.id)}">
                                    📊 Игры
                                  </button>
                                  <button type="button" class="btn btn-sm" data-action="open-reset-pass" data-id="${escapeHTML(st.id)}">
                                    🔑 Пароль
                                  </button>
                                  <button type="button" class="btn btn-sm btn-danger" data-action="open-delete-student" data-id="${escapeHTML(st.id)}">
                                    🗑
                                  </button>
                                </div>
                              </td>
                            </tr>
                          `;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>`
          }
        </div>
      `;
    } else if (State.teacherTab === 'materials') {
      bodyHTML = `
        ${alertHTML}
        <div class="section-card">
          <h2 class="section-title" style="margin-bottom:6px;">➕ Добавить новый конспект или загрузить файл</h2>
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
                    ? `<b>📎 Выбран файл: ${escapeHTML(State.pendingUpload.name)}</b> (${formatBytes(State.pendingUpload.size)})`
                    : `<span>Нажмите здесь, чтобы выбрать файл на компьютере или телефоне</span>`
                }
              </label>
              ${
                State.pendingUpload
                  ? `<div style="margin-top:6px;"><button type="button" class="btn btn-sm" data-action="clear-upload">✕ Убрать прикреплённый файл</button></div>`
                  : ''
              }
            </div>

            <button type="button" class="btn btn-primary btn-lg" data-action="submit-material">
              📤 Опубликовать материал для учеников
            </button>
          </form>
        </div>

        <div class="section-card">
          <h2 class="section-title" style="margin-bottom:14px;">📚 Опубликованные материалы (${materials.length})</h2>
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
                          ? `<div style="margin-top:8px;"><span class="file-attachment-chip">📎 ${escapeHTML(
                              m.attachment.originalName
                            )} (${formatBytes(m.attachment.sizeBytes)})</span></div>`
                          : ''
                      }
                    </div>
                    <div style="display:flex; justify-content:space-between; gap:8px;">
                      <button type="button" class="btn btn-sm" data-action="open-material" data-id="${escapeHTML(m.id)}">👁 Просмотр</button>
                      <button type="button" class="btn btn-sm btn-danger" data-action="delete-material" data-id="${escapeHTML(m.id)}">🗑 Удалить</button>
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
          <h2 class="section-title" style="margin-bottom:6px;">⚙️ Настройка названия школы, контактов и пароля</h2>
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
              💾 Сохранить настройки портала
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
              <button type="button" class="btn btn-icon" data-action="close-modal">✕</button>
            </div>
            <div class="modal-body">
              ${
                m.attachment
                  ? `<div style="margin-bottom:16px; padding:14px; border-radius:12px; background:var(--bg-elevated); border:1px solid var(--border-strong); display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                      <div>
                        <div style="font-weight:700;">📎 Прикреплённый файл: ${escapeHTML(m.attachment.originalName)}</div>
                        <div style="font-size:0.8rem; color:var(--text-secondary);">Размер: ${formatBytes(m.attachment.sizeBytes)}</div>
                      </div>
                      <a class="btn btn-primary btn-sm" href="${escapeHTML(m.attachment.url)}" download="${escapeHTML(
                      m.attachment.originalName
                    )}" target="_blank" rel="noopener">📥 Скачать / Открыть</a>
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
      return `
        <div class="modal-backdrop" data-action="backdrop-close">
          <div class="modal-window">
            <div class="modal-head">
              <h2 style="margin:0; font-size:1.2rem;">📊 История игр: ${escapeHTML(st.firstName)} ${escapeHTML(st.lastName)}</h2>
              <button type="button" class="btn btn-icon" data-action="close-modal">✕</button>
            </div>
            <div class="modal-body">
              <p style="margin-top:0; color:var(--text-secondary);">
                Партий: <b>${st.stats.gamesPlayed || 0}</b> · Побед: <b>${st.stats.wins || 0}</b> · Средняя точность: <b>${
        st.stats.avgAccuracy || 0
      }%</b> · Изучено веществ: <b>${compSet.size} из 126</b>
              </p>
              <div style="margin-bottom:10px; padding:12px 14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-strong); font-size:0.86rem;">
                <b>📐 Расчётные задачи:</b> решено <b>${pp.totalSolved} из ${pp.totalCount}</b>
                (🟢 Лёгкий: <b>${pp.easySolved}/${pp.easyTotal}</b> · 🟠 Среднетяжёлый: <b>${pp.medSolved}/${pp.medTotal}</b>)
              </div>
              <div style="margin-bottom:10px; padding:12px 14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-strong); font-size:0.86rem;">
                <b>⚡ Правда / Ложь:</b> в последней истории <b>${tp.totalRounds}</b> раундов
                (ОГЭ: лучший результат <b>${tp.oge.best ? tp.oge.best + '%' : '—'}</b> · ЕГЭ: <b>${tp.ege.best ? tp.ege.best + '%' : '—'}</b>)
              </div>
              <div style="margin-bottom:14px; padding:12px 14px; border-radius:10px; background:var(--bg-elevated); border:1px solid var(--border-strong); font-size:0.86rem;">
                <b>🧬 Новые лаборатории:</b> ХимВордл <b>${ws.totalRounds}</b> · Слепой синтез <b>${ss.totalRounds}</b> · Крафт <b>${cs.totalRounds}</b> раундов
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
                                  <td>${h.won ? '🏆 Победа' : '🐟 Рыба'}</td>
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
              <h2 style="margin:0; font-size:1.15rem;">🔑 Новый пароль для ученика</h2>
              <button type="button" class="btn btn-icon" data-action="close-modal">✕</button>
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
              <h2 style="margin:0; font-size:1.15rem;">🗑 Удалить профиль ученика?</h2>
              <button type="button" class="btn btn-icon" data-action="close-modal">✕</button>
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
          ☁️ <b>Остался 1 шаг для подключения облачной базы:</b> вставьте ваши <code>url</code> и <code>key</code> из Supabase в файл <code>supabase-config.js</code> (сейчас сайт открыт в локальном демо-режиме).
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
    const allowed = levelKey === 'oge' || levelKey === 'ege';
    const lvl = allowed ? '&level=' + encodeURIComponent(levelKey) : '';
    const qs = '?portal=1&player=' + encodeURIComponent(player) + lvl + (token ? '&token=' + encodeURIComponent(token) : '');
    const paths = {
      'chem-wordle': './games/chem-wordle/index.html',
      'chem-synthesis': './games/chem-synthesis/index.html',
      'chem-craft': './games/chem-craft/index.html'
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

      case 'switch-teacher-tab':
        State.teacherTab = el.getAttribute('data-tab') || 'students';
        State.teacherAlert = null;
        render();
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
