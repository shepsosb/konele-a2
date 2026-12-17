// Kõnele A2 — Main Application Controller (Path, Practice, Reference, Profile)

(function () {
  let activeTab = 'learn';
  let refSubtab = 'grammar';
  let vocabQuery = '';
  let vocabUnitFilter = 'all';
  let flashcardSession = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function applyTheme() {
    const dark = window.KoneleStore.getState().settings.darkMode;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0f172a' : '#0072ce');
  }

  function getLearnerRank(xp) {
    if (xp >= 1200) return { title: 'A2 Meister', icon: '🏆', next: null };
    if (xp >= 700) return { title: 'A2 Kõneleja', icon: '🦅', next: 1200 };
    if (xp >= 350) return { title: 'A2 Avastaja', icon: '🧭', next: 700 };
    if (xp >= 120) return { title: 'A2 Rändur', icon: '🚆', next: 350 };
    return { title: 'A2 Alustaja', icon: '🌱', next: 120 };
  }

  function renderTopBar() {
    const st = window.KoneleStore.getState();
    const heartsText = st.settings.unlimitedHearts ? '∞' : st.hearts;
    const goalPct = Math.min(100, Math.round((st.todayXp / st.dailyGoal) * 100));

    return `
      <header class="app-header">
        <div class="header-inner">
          <div class="brand-pill">
            <span class="ee-flag" aria-hidden="true"><span></span><span></span><span></span></span>
            <span class="brand-name">Eesti A2</span>
          </div>
          <div class="header-stats">
            <button class="stat-pill streak" id="hdr-streak" title="Daily streak">
              🔥 <span>${st.streak}</span>
            </button>
            <button class="stat-pill xp" id="hdr-xp" title="Today's XP goal (${goalPct}%)">
              ⚡ <span>${st.todayXp}/${st.dailyGoal}</span>
            </button>
            <button class="stat-pill hearts ${!st.settings.unlimitedHearts && st.hearts <= 1 ? 'low' : ''}" id="hdr-hearts" title="Hearts">
              ❤️ <span>${heartsText}</span>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  // =========================================================================
  // TAB 1: LEARN PATH (ÕPI)
  // =========================================================================
  function renderLearnTab() {
    const st = window.KoneleStore.getState();
    const units = window.KoneleStore.getAllUnits();
    const nextActiveId = window.KoneleStore.getNextActiveLessonId();
    const offsets = [0, -52, 48, 0];

    const unitsHtml = units.map((unit) => {
      const doneInUnit = unit.lessons.filter((l) => Boolean(st.completedLessons[l.id])).length;
      const unitComplete = doneInUnit === unit.lessons.length;

      const nodesHtml = unit.lessons.map((lesson, idx) => {
        const rec = st.completedLessons[lesson.id];
        const unlocked = window.KoneleStore.isLessonUnlocked(lesson.id);
        const isCurrent = lesson.id === nextActiveId;
        const offset = offsets[idx % offsets.length];

        let stateCls = 'locked';
        let iconChar = '🔒';
        if (rec) {
          stateCls = rec.bestAccuracy === 100 ? 'perfect' : 'completed';
          iconChar = lesson.isBoss ? '👑' : (rec.bestAccuracy === 100 ? '★' : '✓');
        } else if (unlocked) {
          stateCls = isCurrent ? 'current' : 'unlocked';
          iconChar = lesson.isBoss ? '🏆' : '▶';
        }

        const startCallout = isCurrent
          ? `<div class="start-callout">ALUSTA</div>`
          : '';

        const mascotSpot = idx === 1
          ? `<div class="path-mascot ${offset < 0 ? 'right' : 'left'}">${window.KoneleMascot.render(unitComplete ? 'proud' : 'happy', 68)}</div>`
          : '';

        return `
          <div class="path-node-row">
            ${mascotSpot}
            <div class="path-node-wrap" style="transform: translateX(${offset}px);">
              ${startCallout}
              <button
                class="path-node ${stateCls} ${lesson.isBoss ? 'boss' : ''}"
                data-open-lesson="${lesson.id}"
                data-unit-id="${unit.id}"
                style="--node-color:${unit.color}; --node-dark:${unit.accentDark};"
                aria-label="${escapeHtml(lesson.title)}"
              >
                <span class="node-icon">${iconChar}</span>
              </button>
              <div class="node-label ${unlocked ? '' : 'muted'}">${escapeHtml(lesson.title)}</div>
            </div>
          </div>
        `;
      }).join('');

      return `
        <section class="unit-section" id="unit-${unit.id}">
          <div class="unit-banner" style="background:${unit.color}; border-bottom-color:${unit.accentDark};">
            <div class="unit-banner-main">
              <div class="unit-eyebrow">UNIT ${unit.number} · ${doneInUnit}/${unit.lessons.length} ${unitComplete ? '✓' : ''}</div>
              <h2 class="unit-title">${unit.icon} ${escapeHtml(unit.title)}</h2>
              <div class="unit-sub">${escapeHtml(unit.subtitle)}</div>
            </div>
            <button class="guide-btn" data-open-guide="${unit.id}" title="Unit Grammar Guidebook">
              📖<span>Guide</span>
            </button>
          </div>
          <div class="unit-path">
            ${nodesHtml}
          </div>
        </section>
      `;
    }).join('');

    const goalPct = Math.min(100, Math.round((st.todayXp / st.dailyGoal) * 100));
    const goalBanner = `
      <div class="daily-strip">
        <div class="daily-strip-top">
          <span>${goalPct >= 100 ? '🎉 Daily goal reached!' : '🎯 Daily A2 Goal'}</span>
          <strong>${st.todayXp} / ${st.dailyGoal} XP</strong>
        </div>
        <div class="progress-track thin">
          <div class="progress-fill ${goalPct >= 100 ? '' : 'gold'}" style="width:${goalPct}%"></div>
        </div>
      </div>
    `;

    return `<div class="tab-content learn-tab">${goalBanner}${unitsHtml}</div>`;
  }

  function openLessonSheet(unitId, lessonId) {
    const units = window.KoneleStore.getAllUnits();
    const unit = units.find((u) => u.id === unitId);
    const lesson = unit?.lessons.find((l) => l.id === lessonId);
    if (!unit || !lesson) return;

    const st = window.KoneleStore.getState();
    const unlocked = window.KoneleStore.isLessonUnlocked(lessonId);
    const rec = st.completedLessons[lessonId];

    const sheet = document.getElementById('sheet-overlay');
    sheet.classList.remove('hidden');
    document.body.classList.add('modal-open');

    const statusLine = rec
      ? `<div class="sheet-badge ok">✓ Completed ${rec.completions}× · Best ${rec.bestAccuracy}%</div>`
      : (unlocked
        ? `<div class="sheet-badge ready">Ready · ${lesson.exercises.length} exercises · +${lesson.xp} XP</div>`
        : `<div class="sheet-badge locked">🔒 Complete earlier lessons first — or jump ahead!</div>`);

    const primaryAction = unlocked
      ? `<button class="btn-3d btn-green btn-full" id="sheet-start-btn">${rec ? 'PRACTICE AGAIN' : 'ALUSTA · START LESSON'} (+${lesson.xp} XP)</button>`
      : `<button class="btn-3d btn-blue btn-full" id="sheet-jump-btn">⚡ Jump Ahead &amp; Practice Now</button>`;

    sheet.innerHTML = `
      <div class="sheet-backdrop" id="sheet-backdrop"></div>
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <div class="sheet-unit-tag" style="color:${unit.color}">UNIT ${unit.number} · ${escapeHtml(unit.title)}</div>
        <h2 class="sheet-title">${lesson.isBoss ? '👑 ' : ''}${escapeHtml(lesson.title)}</h2>
        ${statusLine}
        <p class="sheet-desc">${escapeHtml(unit.subtitle)}</p>
        <div class="sheet-actions">
          ${primaryAction}
          <button class="btn-3d btn-ghost btn-full" id="sheet-guide-btn">📖 Read Unit ${unit.number} Grammar Guide</button>
        </div>
      </div>
    `;

    const closeSheet = () => {
      sheet.classList.add('hidden');
      sheet.innerHTML = '';
      document.body.classList.remove('modal-open');
    };

    sheet.querySelector('#sheet-backdrop').onclick = closeSheet;
    sheet.querySelector('#sheet-guide-btn').onclick = () => {
      closeSheet();
      openGuidebook(unitId);
    };

    const launch = () => {
      closeSheet();
      window.KoneleLesson.start({
        mode: 'lesson',
        lessonId: lesson.id,
        title: lesson.title,
        xp: lesson.xp,
        exercises: lesson.exercises,
        onComplete: () => renderApp(),
        onExit: () => renderApp()
      });
    };

    const startBtn = sheet.querySelector('#sheet-start-btn');
    if (startBtn) startBtn.onclick = launch;

    const jumpBtn = sheet.querySelector('#sheet-jump-btn');
    if (jumpBtn) jumpBtn.onclick = launch;
  }

  function openGuidebook(unitId) {
    const unit = window.KoneleStore.getAllUnits().find((u) => u.id === unitId);
    if (!unit || !unit.guide) return;

    const sheet = document.getElementById('sheet-overlay');
    sheet.classList.remove('hidden');
    document.body.classList.add('modal-open');

    const rulesHtml = unit.guide.rules.map((r) => `
      <div class="guide-rule">
        <h3>${escapeHtml(r.heading)}</h3>
        <p>${escapeHtml(r.text)}</p>
        <div class="guide-examples">
          ${r.examples.map(([et, en]) => `
            <div class="guide-ex-row">
              <button class="mini-speak-pill" data-speak="${escapeHtml(et.split('→').pop().split('/')[0].trim())}" aria-label="Listen">🔊</button>
              <div>
                <div class="ex-et">${escapeHtml(et)}</div>
                <div class="ex-en">${escapeHtml(en)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    sheet.innerHTML = `
      <div class="sheet-backdrop" id="sheet-backdrop"></div>
      <div class="bottom-sheet tall">
        <div class="sheet-handle"></div>
        <div class="guide-header">
          <div>
            <div class="sheet-unit-tag" style="color:${unit.color}">UNIT ${unit.number} GUIDEBOOK</div>
            <h2 class="sheet-title">${unit.icon} ${escapeHtml(unit.title)}</h2>
          </div>
          <button class="icon-btn" id="guide-close">✕</button>
        </div>
        <div class="guide-scroll">
          <p class="guide-summary">${escapeHtml(unit.guide.summary)}</p>
          ${rulesHtml}
          <div class="pitfall-box">
            <strong>⚠️ A2 Watch-out:</strong> ${escapeHtml(unit.guide.pitfall)}
          </div>
        </div>
      </div>
    `;

    const closeSheet = () => {
      window.KoneleAudio.stopSpeaking();
      sheet.classList.add('hidden');
      sheet.innerHTML = '';
      document.body.classList.remove('modal-open');
    };
    sheet.querySelector('#sheet-backdrop').onclick = closeSheet;
    sheet.querySelector('#guide-close').onclick = closeSheet;
    sheet.querySelectorAll('[data-speak]').forEach((btn) => {
      btn.onclick = () => window.KoneleAudio.speak(btn.getAttribute('data-speak'), false);
    });
  }

  // =========================================================================
  // TAB 2: PRACTICE HUB (KORDA)
  // =========================================================================
  function renderPracticeTab() {
    const st = window.KoneleStore.getState();
    const mistakesCount = st.mistakes.length;
    const dueInfo = window.KoneleStore.getDueFlashcards('all');
    const drillTopics = ['All Mix', '-ma vs -da', 'Past Tense', 'Location Cases', 'Cases & Objects', 'Comparatives & -ks'];

    const drillChips = drillTopics.map((t) =>
      `<button class="drill-chip" data-grammar-topic="${escapeHtml(t)}">${escapeHtml(t)}</button>`
    ).join('');

    return `
      <div class="tab-content practice-tab">
        <div class="section-hero">
          <div class="hero-copy">
            <h1>Korda ja harjuta</h1>
            <p>Sharpen weak spots, review A2 flashcards, and earn bonus hearts.</p>
          </div>
          ${window.KoneleMascot.render('happy', 76)}
        </div>

        <div class="practice-card accent-red">
          <div class="pc-icon">🎯</div>
          <div class="pc-body">
            <h3>Mistakes Review <span class="count-pill ${mistakesCount ? 'red' : 'green'}">${mistakesCount}</span></h3>
            <p>${mistakesCount ? `Re-practice the ${mistakesCount} exercise${mistakesCount === 1 ? '' : 's'} you missed until they stick.` : 'Zero saved mistakes right now — nice work!'}</p>
            <button class="btn-3d ${mistakesCount ? 'btn-red' : 'btn-ghost'} btn-sm" id="btn-start-mistakes" ${mistakesCount ? '' : 'disabled'}>
              ${mistakesCount ? 'DRILL MY MISTAKES (+15 XP)' : 'ALL CLEAR ✓'}
            </button>
          </div>
        </div>

        <div class="practice-card accent-blue">
          <div class="pc-icon">🃏</div>
          <div class="pc-body">
            <h3>A2 Smart Flashcards <span class="count-pill blue">${dueInfo.due.length} due</span></h3>
            <p>90 essential A2 words &amp; principal verb forms with Estonian audio and spaced repetition.</p>
            <button class="btn-3d btn-blue btn-sm" id="btn-start-flashcards">START FLASHCARDS</button>
          </div>
        </div>

        <div class="practice-card accent-green">
          <div class="pc-icon">⚡</div>
          <div class="pc-body">
            <h3>A2 Quick Blitz</h3>
            <p>7 mixed A2 exercises across your units. Earns +20 XP and refills +1 ❤️!</p>
            <button class="btn-3d btn-green btn-sm" id="btn-start-blitz">START QUICK BLITZ</button>
          </div>
        </div>

        <div class="practice-card accent-purple">
          <div class="pc-icon">🧠</div>
          <div class="pc-body">
            <h3>A2 Grammar Trainer</h3>
            <p>Rapid-fire drills targeting the biggest A1 → A2 Estonian grammar traps:</p>
            <div class="drill-chips">${drillChips}</div>
          </div>
        </div>
      </div>
    `;
  }

  function startMistakesReview() {
    const st = window.KoneleStore.getState();
    const exList = st.mistakes
      .slice(0, 8)
      .map((id) => window.KoneleStore.findExerciseById(id)?.exercise)
      .filter(Boolean);

    if (!exList.length) {
      showToast('No mistakes to review yet!');
      return;
    }

    window.KoneleLesson.start({
      mode: 'mistakes',
      title: 'Mistakes Review',
      xp: 15,
      exercises: exList,
      onComplete: () => renderApp(),
      onExit: () => renderApp()
    });
  }

  function startQuickBlitz() {
    const units = window.KoneleStore.getAllUnits();
    const pool = [];
    units.forEach((u) => {
      u.lessons.forEach((l) => {
        if (window.KoneleStore.isLessonUnlocked(l.id)) {
          l.exercises.forEach((ex) => pool.push(ex));
        }
      });
    });
    // Ensure a great variety even on Day 1 by pulling from Units 1-3 if pool is small
    const finalPool = pool.length >= 12 ? pool : units.slice(0, 3).flatMap((u) => u.lessons.flatMap((l) => l.exercises));
    const chosen = shuffle(finalPool).slice(0, 7);

    window.KoneleLesson.start({
      mode: 'blitz',
      title: 'A2 Quick Blitz',
      xp: 20,
      exercises: chosen,
      onComplete: () => renderApp(),
      onExit: () => renderApp()
    });
  }

  function startHeartRefill() {
    const drills = shuffle(window.KONELE_GRAMMAR_DRILLS || []).slice(0, 3);
    window.KoneleLesson.start({
      mode: 'refill',
      title: 'Heart Refill',
      xp: 10,
      exercises: drills,
      onComplete: () => renderApp(),
      onExit: () => renderApp()
    });
  }

  function startGrammarTrainer(topic) {
    const all = window.KONELE_GRAMMAR_DRILLS || [];
    const filtered = topic === 'All Mix' ? all : all.filter((d) => d.topic === topic);
    const chosen = shuffle(filtered).slice(0, 6);
    if (!chosen.length) return;

    window.KoneleLesson.start({
      mode: 'grammar',
      title: `Grammar: ${topic}`,
      xp: 15,
      exercises: chosen,
      onComplete: () => renderApp(),
      onExit: () => renderApp()
    });
  }

  // Interactive SRS Flashcards Overlay
  function openFlashcards(unitFilter = 'all') {
    const info = window.KoneleStore.getDueFlashcards(unitFilter);
    const deck = shuffle(info.due.length ? info.due : info.later).slice(0, 12);
    flashcardSession = {
      unitFilter,
      deck,
      index: 0,
      flipped: false,
      reviewed: 0
    };
    renderFlashcardOverlay();
  }

  function renderFlashcardOverlay() {
    const overlay = document.getElementById('lesson-overlay');
    if (!flashcardSession) return;
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');

    const { deck, index, flipped, reviewed, unitFilter } = flashcardSession;
    const units = window.KoneleStore.getAllUnits();
    const filterOptions = [
      `<option value="all" ${unitFilter === 'all' ? 'selected' : ''}>All A2 Units (90)</option>`,
      ...units.map((u) => `<option value="${u.id}" ${unitFilter === u.id ? 'selected' : ''}>Unit ${u.number}: ${escapeHtml(u.title)}</option>`)
    ].join('');

    if (index >= deck.length) {
      window.KoneleAudio.playComplete();
      if (reviewed > 0) window.KoneleStore.addXp(Math.min(20, reviewed * 2));
      overlay.innerHTML = `
        <div class="lesson-shell summary-shell">
          <div class="center-stage">
            ${window.KoneleMascot.render('cheer', 110)}
            <h1 class="summary-title">Sõnakaardid tehtud!</h1>
            <p class="muted-text">You reviewed ${reviewed} A2 flashcards and earned +${Math.min(20, reviewed * 2)} XP.</p>
            <div class="stack-actions">
              <button class="btn-3d btn-blue" id="fc-more">Review Another Batch</button>
              <button class="btn-3d btn-green" id="fc-done">Done</button>
            </div>
          </div>
        </div>
      `;
      overlay.querySelector('#fc-more').onclick = () => openFlashcards(unitFilter);
      overlay.querySelector('#fc-done').onclick = closeFlashcards;
      return;
    }

    const card = deck[index];
    const pct = Math.round((index / deck.length) * 100);

    overlay.innerHTML = `
      <div class="lesson-shell fc-shell">
        <div class="lesson-topbar">
          <button class="icon-btn" id="fc-close" aria-label="Close">✕</button>
          <div class="progress-track"><div class="progress-fill blue" style="width:${pct}%"></div></div>
          <div class="fc-counter">${index + 1}/${deck.length}</div>
        </div>

        <div class="fc-filter-row">
          <select id="fc-unit-select" class="select-pill">${filterOptions}</select>
        </div>

        <div class="fc-stage">
          <div class="flashcard ${flipped ? 'flipped' : ''}" id="fc-card" role="button" tabindex="0">
            <div class="fc-front">
              <div class="fc-unit-badge">${card.unit.toUpperCase()}</div>
              <div class="fc-word">${escapeHtml(card.et)}</div>
              <div class="fc-forms">${escapeHtml(card.forms)}</div>
              <div class="fc-audio-row">
                <button class="mini-speak-pill" id="fc-speak" type="button">🔊 Kuula</button>
                <button class="mini-speak-pill" id="fc-speak-slow" type="button">🐢 Aeglaselt</button>
              </div>
              <div class="fc-tap-hint">Tap card to reveal English &amp; example</div>
            </div>
            <div class="fc-back">
              <div class="fc-unit-badge">${card.unit.toUpperCase()}</div>
              <div class="fc-en">${escapeHtml(card.en)}</div>
              <div class="fc-divider"></div>
              <div class="fc-example">“${escapeHtml(card.ex)}”</div>
              <button class="mini-speak-pill" id="fc-speak-ex" type="button">🔊 Hear Example</button>
            </div>
          </div>
        </div>

        <div class="lesson-footer">
          ${flipped
            ? `<div class="fc-rate-row">
                 <button class="btn-3d btn-red" data-rate="again">Uuesti<small>Again</small></button>
                 <button class="btn-3d btn-blue" data-rate="good">Hea<small>Good</small></button>
                 <button class="btn-3d btn-green" data-rate="easy">Lihtne<small>Easy</small></button>
               </div>`
            : `<button class="btn-3d btn-blue btn-full" id="fc-flip-btn">SHOW ANSWER</button>`}
        </div>
      </div>
    `;

    overlay.querySelector('#fc-close').onclick = closeFlashcards;
    overlay.querySelector('#fc-unit-select').onchange = (e) => openFlashcards(e.target.value);

    const doFlip = () => {
      window.KoneleAudio.playTap();
      flashcardSession.flipped = !flashcardSession.flipped;
      renderFlashcardOverlay();
    };

    overlay.querySelector('#fc-card').onclick = (e) => {
      if (e.target.closest('button')) return;
      doFlip();
    };
    const flipBtn = overlay.querySelector('#fc-flip-btn');
    if (flipBtn) flipBtn.onclick = doFlip;

    const spk = overlay.querySelector('#fc-speak');
    if (spk) spk.onclick = (e) => { e.stopPropagation(); window.KoneleAudio.speak(card.et.replace(/\(\+.*\)/, '').trim(), false); };
    const spkSlow = overlay.querySelector('#fc-speak-slow');
    if (spkSlow) spkSlow.onclick = (e) => { e.stopPropagation(); window.KoneleAudio.speak(card.et.replace(/\(\+.*\)/, '').trim(), true); };
    const spkEx = overlay.querySelector('#fc-speak-ex');
    if (spkEx) spkEx.onclick = (e) => { e.stopPropagation(); window.KoneleAudio.speak(card.ex, false); };

    overlay.querySelectorAll('[data-rate]').forEach((btn) => {
      btn.onclick = () => {
        const rating = btn.getAttribute('data-rate');
        window.KoneleAudio.playTap();
        window.KoneleStore.rateFlashcard(card.id, rating);
        if (rating === 'again') {
          flashcardSession.deck.push(card);
        } else {
          flashcardSession.reviewed += 1;
        }
        flashcardSession.index += 1;
        flashcardSession.flipped = false;
        renderFlashcardOverlay();
      };
    });
  }

  function closeFlashcards() {
    window.KoneleAudio.stopSpeaking();
    flashcardSession = null;
    const overlay = document.getElementById('lesson-overlay');
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
    document.body.classList.remove('modal-open');
    renderApp();
  }

  // =========================================================================
  // TAB 3: GRAMMAR & VOCABULARY REFERENCE (SÕNASTIK)
  // =========================================================================
  function renderReferenceTab() {
    const segHtml = `
      <div class="seg-control">
        <button class="seg-btn ${refSubtab === 'grammar' ? 'active' : ''}" data-ref-sub="grammar">📘 A2 Grammar</button>
        <button class="seg-btn ${refSubtab === 'vocab' ? 'active' : ''}" data-ref-sub="vocab">🔤 A2 Vocabulary (90)</button>
      </div>
    `;

    if (refSubtab === 'grammar') {
      const sheets = (window.KONELE_GRAMMAR_SHEETS || []).map((sh, i) => `
        <details class="grammar-card" ${i === 0 ? 'open' : ''}>
          <summary class="grammar-summary">
            <div>
              <div class="g-badge">${escapeHtml(sh.badge)}</div>
              <h3>${escapeHtml(sh.title)}</h3>
              <p>${escapeHtml(sh.summary)}</p>
            </div>
            <span class="chev">▾</span>
          </summary>
          <div class="table-wrap">
            <table class="g-table">
              <thead>
                <tr>${sh.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${sh.rows.map((r) => `<tr>${r.map((cell, ci) => `<td class="${ci === 0 ? 'strong-cell' : ''}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </details>
      `).join('');

      return `<div class="tab-content ref-tab">${segHtml}<div class="grammar-list">${sheets}</div></div>`;
    }

    // Vocab subtab
    const units = window.KoneleStore.getAllUnits();
    const q = vocabQuery.trim().toLowerCase();
    const list = (window.KONELE_VOCAB || []).filter((v) => {
      if (vocabUnitFilter !== 'all' && v.unit !== vocabUnitFilter) return false;
      if (!q) return true;
      return v.et.toLowerCase().includes(q) || v.en.toLowerCase().includes(q) || v.forms.toLowerCase().includes(q);
    });

    const unitChips = [
      `<button class="filter-chip ${vocabUnitFilter === 'all' ? 'active' : ''}" data-vocab-unit="all">All</button>`,
      ...units.map((u) => `<button class="filter-chip ${vocabUnitFilter === u.id ? 'active' : ''}" data-vocab-unit="${u.id}">U${u.number}</button>`)
    ].join('');

    const itemsHtml = list.map((v) => `
      <div class="vocab-row">
        <button class="vocab-audio-btn" data-vocab-speak="${escapeHtml(v.et.replace(/\(\+.*\)/, '').trim())}" aria-label="Listen">🔊</button>
        <div class="vocab-main">
          <div class="vocab-top">
            <strong>${escapeHtml(v.et)}</strong>
            <span class="vocab-unit-tag">${v.unit.toUpperCase()}</span>
          </div>
          <div class="vocab-en">${escapeHtml(v.en)}</div>
          <div class="vocab-forms">${escapeHtml(v.forms)}</div>
          <div class="vocab-ex">“${escapeHtml(v.ex)}”</div>
        </div>
      </div>
    `).join('') || '<div class="empty-note">No matching words found.</div>';

    return `
      <div class="tab-content ref-tab">
        ${segHtml}
        <div class="search-bar">
          <input id="vocab-search" type="search" value="${escapeHtml(vocabQuery)}" placeholder="Search Estonian or English…" />
        </div>
        <div class="chip-scroll">${unitChips}</div>
        <div class="vocab-list">${itemsHtml}</div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 4: PROFILE & SETTINGS (PROFIIL)
  // =========================================================================
  function renderProfileTab() {
    const st = window.KoneleStore.getState();
    const rank = getLearnerRank(st.xp);
    const allLessons = window.KoneleStore.getAllLessonsFlat();
    const completedCount = Object.keys(st.completedLessons).length;
    const coursePct = Math.round((completedCount / allLessons.length) * 100);
    const acc = st.stats.exercisesAnswered > 0
      ? Math.round((st.stats.exercisesCorrect / st.stats.exercisesAnswered) * 100)
      : 100;

    // 28-day activity strip
    const days = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = window.KoneleStore.getTodayStr(d);
      const dayXp = st.activityLog[key] || 0;
      let lvl = 0;
      if (dayXp >= st.dailyGoal) lvl = 3;
      else if (dayXp >= 20) lvl = 2;
      else if (dayXp > 0) lvl = 1;
      days.push(`<div class="cal-cell lvl-${lvl}" title="${key}: ${dayXp} XP"></div>`);
    }

    const goalBtns = [30, 50, 100].map((g) => `
      <button class="goal-chip ${st.dailyGoal === g ? 'active' : ''}" data-set-goal="${g}">
        <strong>${g} XP</strong>
        <span>${g === 30 ? 'Casual' : g === 50 ? 'Regular' : 'Intense'}</span>
      </button>
    `).join('');

    return `
      <div class="tab-content profile-tab">
        <div class="profile-hero">
          ${window.KoneleMascot.render('proud', 86)}
          <div class="profile-hero-text">
            <div class="rank-pill">${rank.icon} ${rank.title}</div>
            <h1>Eesti keel A2</h1>
            <p>${completedCount} of ${allLessons.length} lessons completed (${coursePct}%)</p>
          </div>
        </div>

        <div class="stats-grid">
          <div class="p-stat">
            <div class="p-stat-val">🔥 ${st.streak}</div>
            <div class="p-stat-lbl">Day Streak</div>
          </div>
          <div class="p-stat">
            <div class="p-stat-val">⚡ ${st.xp}</div>
            <div class="p-stat-lbl">Total XP</div>
          </div>
          <div class="p-stat">
            <div class="p-stat-val">🎯 ${acc}%</div>
            <div class="p-stat-lbl">Accuracy</div>
          </div>
          <div class="p-stat">
            <div class="p-stat-val">🏆 ${st.stats.perfectLessons}</div>
            <div class="p-stat-lbl">Perfect Lessons</div>
          </div>
        </div>

        <div class="card-block">
          <h3>Last 28 Days Activity</h3>
          <div class="cal-grid">${days.join('')}</div>
          <div class="cal-legend">
            <span>Less</span>
            <i class="cal-cell lvl-0"></i><i class="cal-cell lvl-1"></i><i class="cal-cell lvl-2"></i><i class="cal-cell lvl-3"></i>
            <span>Goal!</span>
          </div>
        </div>

        <div class="card-block">
          <h3>Daily XP Goal</h3>
          <div class="goal-row">${goalBtns}</div>
        </div>

        <div class="card-block">
          <h3>Preferences</h3>
          <label class="toggle-row">
            <div>
              <strong>Sound Effects</strong>
              <small>Chimes and feedback sounds</small>
            </div>
            <input type="checkbox" data-setting="soundEnabled" ${st.settings.soundEnabled ? 'checked' : ''} />
          </label>
          <label class="toggle-row">
            <div>
              <strong>Auto-Speak Estonian</strong>
              <small>Pronounce Estonian phrases aloud</small>
            </div>
            <input type="checkbox" data-setting="autoTts" ${st.settings.autoTts ? 'checked' : ''} />
          </label>
          <label class="toggle-row">
            <div>
              <strong>Unlimited Hearts (∞)</strong>
              <small>Practice stress-free without losing hearts</small>
            </div>
            <input type="checkbox" data-setting="unlimitedHearts" ${st.settings.unlimitedHearts ? 'checked' : ''} />
          </label>
          <label class="toggle-row">
            <div>
              <strong>Unlock All 10 Units</strong>
              <small>Free Explore Mode — jump into any A2 topic</small>
            </div>
            <input type="checkbox" data-setting="unlockAll" ${st.settings.unlockAll ? 'checked' : ''} />
          </label>
          <label class="toggle-row">
            <div>
              <strong>Dark Mode</strong>
              <small>Nordic night theme</small>
            </div>
            <input type="checkbox" data-setting="darkMode" ${st.settings.darkMode ? 'checked' : ''} />
          </label>
        </div>

        <div class="card-block">
          <h3>Data Backup (iPhone Offline Storage)</h3>
          <div class="backup-row">
            <button class="btn-3d btn-blue btn-sm" id="btn-export">Export Backup</button>
            <button class="btn-3d btn-ghost btn-sm" id="btn-import">Restore Backup</button>
            <input type="file" id="import-file" accept=".json" class="hidden" />
          </div>
          <button class="danger-link" id="btn-reset">Reset All Progress</button>
        </div>
      </div>
    `;
  }

  function renderBottomNav() {
    const tabs = [
      { id: 'learn', icon: '🗺️', label: 'Õpi' },
      { id: 'practice', icon: '🎯', label: 'Korda' },
      { id: 'reference', icon: '📖', label: 'Sõnastik' },
      { id: 'profile', icon: '👤', label: 'Profiil' }
    ];
    return `
      <nav class="bottom-nav" aria-label="Main navigation">
        ${tabs.map((t) => `
          <button class="nav-btn ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
            <span class="nav-icon">${t.icon}</span>
            <span class="nav-label">${t.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  function renderApp() {
    applyTheme();
    const root = document.getElementById('app');
    let mainHtml = '';
    if (activeTab === 'learn') mainHtml = renderLearnTab();
    else if (activeTab === 'practice') mainHtml = renderPracticeTab();
    else if (activeTab === 'reference') mainHtml = renderReferenceTab();
    else if (activeTab === 'profile') mainHtml = renderProfileTab();

    root.innerHTML = `
      ${renderTopBar()}
      <main class="app-main">${mainHtml}</main>
      ${renderBottomNav()}
    `;

    bindAppEvents();
  }

  function bindAppEvents() {
    // Bottom nav
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => {
        window.KoneleAudio.unlock();
        activeTab = btn.getAttribute('data-tab');
        renderApp();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });

    // Header pill info
    const hdrHearts = document.getElementById('hdr-hearts');
    if (hdrHearts) {
      hdrHearts.onclick = () => {
        const st = window.KoneleStore.getState();
        if (st.settings.unlimitedHearts) {
          showToast('∞ Unlimited Hearts is ON!');
        } else if (st.hearts >= window.KoneleStore.MAX_HEARTS) {
          showToast('❤️ Full hearts! Ready to learn!');
        } else {
          const mins = Math.max(1, Math.ceil(window.KoneleStore.getNextHeartMs() / 60000));
          showToast(`❤️ ${st.hearts}/5 hearts · Next heart in ~${mins} min (or run Quick Blitz!)`);
        }
      };
    }

    const hdrStreak = document.getElementById('hdr-streak');
    if (hdrStreak) {
      hdrStreak.onclick = () => {
        const st = window.KoneleStore.getState();
        showToast(st.streak > 0 ? `🔥 ${st.streak}-day Estonian streak! Keep it going!` : 'Finish 1 lesson today to start your streak!');
      };
    }

    const hdrXp = document.getElementById('hdr-xp');
    if (hdrXp) {
      hdrXp.onclick = () => {
        const st = window.KoneleStore.getState();
        showToast(`⚡ ${st.todayXp} / ${st.dailyGoal} XP earned today`);
      };
    }

    // Learn tab
    document.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.onclick = () => {
        window.KoneleAudio.unlock();
        window.KoneleAudio.playTap();
        openLessonSheet(btn.getAttribute('data-unit-id'), btn.getAttribute('data-open-lesson'));
      };
    });

    document.querySelectorAll('[data-open-guide]').forEach((btn) => {
      btn.onclick = () => {
        window.KoneleAudio.unlock();
        openGuidebook(btn.getAttribute('data-open-guide'));
      };
    });

    // Practice tab
    const btnMistakes = document.getElementById('btn-start-mistakes');
    if (btnMistakes) btnMistakes.onclick = startMistakesReview;

    const btnFlashcards = document.getElementById('btn-start-flashcards');
    if (btnFlashcards) btnFlashcards.onclick = () => openFlashcards('all');

    const btnBlitz = document.getElementById('btn-start-blitz');
    if (btnBlitz) btnBlitz.onclick = startQuickBlitz;

    document.querySelectorAll('[data-grammar-topic]').forEach((btn) => {
      btn.onclick = () => startGrammarTrainer(btn.getAttribute('data-grammar-topic'));
    });

    // Reference tab
    document.querySelectorAll('[data-ref-sub]').forEach((btn) => {
      btn.onclick = () => {
        refSubtab = btn.getAttribute('data-ref-sub');
        renderApp();
      };
    });

    const vSearch = document.getElementById('vocab-search');
    if (vSearch) {
      vSearch.oninput = (e) => {
        vocabQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderApp();
        const fresh = document.getElementById('vocab-search');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      };
    }

    document.querySelectorAll('[data-vocab-unit]').forEach((btn) => {
      btn.onclick = () => {
        vocabUnitFilter = btn.getAttribute('data-vocab-unit');
        renderApp();
      };
    });

    document.querySelectorAll('[data-vocab-speak]').forEach((btn) => {
      btn.onclick = () => {
        window.KoneleAudio.unlock();
        window.KoneleAudio.speak(btn.getAttribute('data-vocab-speak'), false);
      };
    });

    // Profile tab
    document.querySelectorAll('[data-set-goal]').forEach((btn) => {
      btn.onclick = () => {
        window.KoneleStore.setDailyGoal(Number(btn.getAttribute('data-set-goal')));
        showToast('Daily XP goal updated!');
        renderApp();
      };
    });

    document.querySelectorAll('[data-setting]').forEach((inp) => {
      inp.onchange = () => {
        const key = inp.getAttribute('data-setting');
        window.KoneleStore.updateSetting(key, inp.checked);
        renderApp();
      };
    });

    const btnExport = document.getElementById('btn-export');
    if (btnExport) {
      btnExport.onclick = () => {
        const blob = new Blob([window.KoneleStore.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `konele-a2-backup-${window.KoneleStore.getTodayStr()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Backup file downloaded!');
      };
    }

    const btnImport = document.getElementById('btn-import');
    const importFile = document.getElementById('import-file');
    if (btnImport && importFile) {
      btnImport.onclick = () => importFile.click();
      importFile.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            window.KoneleStore.importJSON(String(reader.result));
            showToast('Progress restored!');
            renderApp();
          } catch {
            showToast('Could not read backup file.');
          }
        };
        reader.readAsText(file);
      };
    }

    const btnReset = document.getElementById('btn-reset');
    if (btnReset) {
      btnReset.onclick = () => {
        if (window.confirm('Reset all XP, streak, and lesson progress? This cannot be undone.')) {
          window.KoneleStore.resetProgress();
          showToast('Progress reset.');
          renderApp();
        }
      };
    }
  }

  window.KoneleApp = {
    init() {
      renderApp();
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    },
    startHeartRefill,
    renderApp
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.KoneleApp.init();
  });
})();
