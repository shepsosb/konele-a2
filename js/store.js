// Kõnele A2 — Persistent LocalStorage Store & SRS Engine

(function () {
  const STORAGE_KEY = 'konele_a2_state_v1';
  const MAX_HEARTS = 5;
  const HEART_REGEN_MS = 30 * 60 * 1000; // 30 minutes per heart

  function getTodayStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getYesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getTodayStr(d);
  }

  function defaultState() {
    return {
      version: 1,
      xp: 0,
      todayXp: 0,
      todayDate: getTodayStr(),
      dailyGoal: 50,
      streak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      activityLog: {},
      hearts: MAX_HEARTS,
      lastHeartLostAt: null,
      completedLessons: {},
      mistakes: [],
      srs: {},
      stats: {
        lessonsFinished: 0,
        perfectLessons: 0,
        exercisesAnswered: 0,
        exercisesCorrect: 0
      },
      settings: {
        soundEnabled: true,
        autoTts: true,
        unlimitedHearts: false,
        unlockAll: false,
        darkMode: false
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = {
        ...base,
        ...parsed,
        stats: { ...base.stats, ...(parsed.stats || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
      return normalizeState(merged);
    } catch {
      return defaultState();
    }
  }

  function normalizeState(st) {
    const today = getTodayStr();
    const yesterday = getYesterdayStr();

    if (st.todayDate !== today) {
      st.todayDate = today;
      st.todayXp = st.activityLog[today] || 0;
    }

    // Check streak continuity
    if (st.lastActiveDate && st.lastActiveDate !== today && st.lastActiveDate !== yesterday) {
      st.streak = 0;
    }

    // Regenerate hearts over time
    if (st.hearts < MAX_HEARTS && st.lastHeartLostAt) {
      const elapsed = Date.now() - st.lastHeartLostAt;
      const gained = Math.floor(elapsed / HEART_REGEN_MS);
      if (gained > 0) {
        st.hearts = Math.min(MAX_HEARTS, st.hearts + gained);
        st.lastHeartLostAt = st.hearts >= MAX_HEARTS ? null : (st.lastHeartLostAt + gained * HEART_REGEN_MS);
      }
    }
    return st;
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
    listeners.forEach((fn) => fn(state));
  }

  function getAllUnits() {
    return [...(window.KONELE_UNITS_PART1 || []), ...(window.KONELE_UNITS_PART2 || [])];
  }

  function getAllLessonsFlat() {
    const list = [];
    getAllUnits().forEach((u) => {
      u.lessons.forEach((l) => list.push({ unit: u, lesson: l }));
    });
    return list;
  }

  function findExerciseById(exId) {
    for (const u of getAllUnits()) {
      for (const l of u.lessons) {
        for (const ex of l.exercises) {
          if (ex.id === exId) return { exercise: ex, unit: u, lesson: l };
        }
      }
    }
    for (const gd of (window.KONELE_GRAMMAR_DRILLS || [])) {
      if (gd.id === exId) return { exercise: gd, unit: null, lesson: null };
    }
    return null;
  }

  window.KoneleStore = {
    MAX_HEARTS,
    HEART_REGEN_MS,

    getState() {
      state = normalizeState(state);
      return state;
    },

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    getAllUnits,
    getAllLessonsFlat,
    findExerciseById,
    getTodayStr,

    isLessonUnlocked(lessonId) {
      if (state.settings.unlockAll) return true;
      const flat = getAllLessonsFlat();
      const idx = flat.findIndex((item) => item.lesson.id === lessonId);
      if (idx <= 0) return true;
      // Unlocked if previous lesson is completed OR this lesson was already completed
      if (state.completedLessons[lessonId]) return true;
      const prevId = flat[idx - 1].lesson.id;
      return Boolean(state.completedLessons[prevId]);
    },

    getNextActiveLessonId() {
      const flat = getAllLessonsFlat();
      for (const item of flat) {
        if (!state.completedLessons[item.lesson.id]) {
          return item.lesson.id;
        }
      }
      return flat[0]?.lesson.id || null;
    },

    addXp(amount) {
      const today = getTodayStr();
      const yesterday = getYesterdayStr();
      if (state.todayDate !== today) {
        state.todayDate = today;
        state.todayXp = 0;
      }
      state.xp += amount;
      state.todayXp += amount;
      state.activityLog[today] = (state.activityLog[today] || 0) + amount;

      if (state.lastActiveDate !== today) {
        if (state.lastActiveDate === yesterday) {
          state.streak += 1;
        } else {
          state.streak = 1;
        }
        state.lastActiveDate = today;
        if (state.streak > state.longestStreak) {
          state.longestStreak = state.streak;
        }
      }
      save();
    },

    loseHeart() {
      if (state.settings.unlimitedHearts) return state.hearts;
      if (state.hearts > 0) {
        if (state.hearts === MAX_HEARTS) {
          state.lastHeartLostAt = Date.now();
        }
        state.hearts -= 1;
        save();
      }
      return state.hearts;
    },

    gainHeart(count = 1) {
      state.hearts = Math.min(MAX_HEARTS, state.hearts + count);
      if (state.hearts >= MAX_HEARTS) {
        state.lastHeartLostAt = null;
      }
      save();
      return state.hearts;
    },

    getNextHeartMs() {
      if (state.hearts >= MAX_HEARTS || !state.lastHeartLostAt) return 0;
      const elapsed = Date.now() - state.lastHeartLostAt;
      return Math.max(0, HEART_REGEN_MS - (elapsed % HEART_REGEN_MS));
    },

    recordAnswer(exerciseId, isCorrect) {
      state.stats.exercisesAnswered += 1;
      if (isCorrect) {
        state.stats.exercisesCorrect += 1;
      } else if (exerciseId && !state.mistakes.includes(exerciseId)) {
        state.mistakes.unshift(exerciseId);
        if (state.mistakes.length > 40) state.mistakes.pop();
      }
      save();
    },

    clearMistake(exerciseId) {
      const idx = state.mistakes.indexOf(exerciseId);
      if (idx !== -1) {
        state.mistakes.splice(idx, 1);
        save();
      }
    },

    completeLesson(lessonId, accuracy, xpEarned) {
      const prev = state.completedLessons[lessonId] || {
        completions: 0,
        bestAccuracy: 0,
        xpEarned: 0
      };
      state.completedLessons[lessonId] = {
        completions: prev.completions + 1,
        bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
        xpEarned: prev.xpEarned + xpEarned,
        lastCompleted: getTodayStr()
      };
      state.stats.lessonsFinished += 1;
      if (accuracy === 100) {
        state.stats.perfectLessons += 1;
      }
      this.addXp(xpEarned);
    },

    // Spaced Repetition for Flashcards (boxes 0..4)
    rateFlashcard(vocabId, rating) {
      // rating: 'again' (0 days), 'good' (1->3->7->14 days), 'easy' (3->7->21->30 days)
      const cur = state.srs[vocabId] || { box: 0, reviews: 0, nextReviewDate: getTodayStr() };
      let nextBox = cur.box;
      let days = 0;
      if (rating === 'again') {
        nextBox = 0;
        days = 0;
      } else if (rating === 'good') {
        nextBox = Math.min(4, cur.box + 1);
        days = [1, 2, 5, 10, 21][nextBox];
      } else if (rating === 'easy') {
        nextBox = Math.min(4, cur.box + 2);
        days = [2, 4, 10, 21, 35][nextBox];
      }
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + days);
      state.srs[vocabId] = {
        box: nextBox,
        reviews: cur.reviews + 1,
        nextReviewDate: getTodayStr(nextDate)
      };
      save();
    },

    getDueFlashcards(unitFilter = 'all') {
      const today = getTodayStr();
      const all = (window.KONELE_VOCAB || []).filter((v) => unitFilter === 'all' || v.unit === unitFilter);
      const due = [];
      const later = [];
      all.forEach((v) => {
        const rec = state.srs[v.id];
        if (!rec || rec.nextReviewDate <= today) {
          due.push({ ...v, srs: rec || { box: 0, reviews: 0 } });
        } else {
          later.push({ ...v, srs: rec });
        }
      });
      return { due, later, total: all.length };
    },

    updateSetting(key, value) {
      state.settings[key] = value;
      save();
    },

    setDailyGoal(xp) {
      state.dailyGoal = xp;
      save();
    },

    exportJSON() {
      return JSON.stringify(state, null, 2);
    },

    importJSON(text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || typeof parsed.xp !== 'number') {
        throw new Error('Invalid Kõnele A2 backup file');
      }
      const base = defaultState();
      state = normalizeState({
        ...base,
        ...parsed,
        stats: { ...base.stats, ...(parsed.stats || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) }
      });
      save();
      return state;
    },

    resetProgress() {
      const keepSettings = { ...state.settings };
      state = defaultState();
      state.settings = keepSettings;
      save();
    }
  };
})();
