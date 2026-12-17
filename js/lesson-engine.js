// Kõnele A2 — Interactive Duolingo-Style Lesson Engine

(function () {
  const PRAISE = ['Õige!', 'Tubli!', 'Suurepärane!', 'Väga hea!', 'Hästi tehtud!', 'Super!'];

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[.,!?;:"'„“–—-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stripEstonianDiacritics(str) {
    return normalizeText(str)
      .replace(/õ/g, 'o')
      .replace(/ä/g, 'a')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u')
      .replace(/š/g, 's')
      .replace(/ž/g, 'z');
  }

  function evaluateTextAnswer(userInput, canonical, altAnswers = []) {
    const normUser = normalizeText(userInput);
    if (!normUser) return { ok: false, diacriticWarn: false };
    const candidates = [canonical, ...(altAnswers || [])].filter(Boolean);
    for (const c of candidates) {
      if (normUser === normalizeText(c)) {
        return { ok: true, diacriticWarn: false };
      }
    }
    const strippedUser = stripEstonianDiacritics(userInput);
    for (const c of candidates) {
      if (strippedUser === stripEstonianDiacritics(c)) {
        return { ok: true, diacriticWarn: true, exact: c };
      }
    }
    return { ok: false, diacriticWarn: false };
  }

  let session = null;

  function getOverlay() {
    return document.getElementById('lesson-overlay');
  }

  function startSession(config) {
    // config: { mode: 'lesson'|'mistakes'|'blitz'|'grammar'|'refill', lessonId, title, xp, exercises, onComplete }
    window.KoneleAudio.unlock();
    const state = window.KoneleStore.getState();

    // If out of hearts in standard lesson mode
    if (config.mode === 'lesson' && !state.settings.unlimitedHearts && state.hearts <= 0) {
      showOutOfHeartsDialog(config);
      return;
    }

    const queue = config.exercises.map((ex, idx) => ({
      ...ex,
      _origIndex: idx,
      _isRetry: false
    }));

    session = {
      ...config,
      queue,
      totalOriginal: queue.length,
      completedCount: 0,
      firstTryCorrect: 0,
      firstTryTotal: 0,
      seenOriginalIds: new Set(),
      combo: 0,
      maxCombo: 0,
      current: null,
      checked: false,
      lastResult: null,
      // Per-exercise interactive state
      selectedOption: null,
      bankTiles: [],
      placedTileIds: [],
      typedValue: '',
      showTranscript: false,
      matchState: null
    };

    const overlay = getOverlay();
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    loadNextExercise();
  }

  function closeSession() {
    window.KoneleAudio.stopSpeaking();
    const overlay = getOverlay();
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
    document.body.classList.remove('modal-open');
    const cb = session?.onExit;
    session = null;
    if (typeof cb === 'function') cb();
  }

  function showOutOfHeartsDialog(pendingConfig) {
    const overlay = getOverlay();
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    const msLeft = window.KoneleStore.getNextHeartMs();
    const mins = Math.max(1, Math.ceil(msLeft / 60000));
    overlay.innerHTML = `
      <div class="lesson-shell out-of-hearts-shell">
        <div class="lesson-topbar">
          <button class="icon-btn" id="ooh-close" aria-label="Close">✕</button>
          <div class="topbar-title">Out of Hearts</div>
          <div class="heart-pill empty">❤️ 0</div>
        </div>
        <div class="center-stage">
          ${window.KoneleMascot.render('oops', 110)}
          <h2>Südamed said otsa!</h2>
          <p class="muted-text">You ran out of hearts! Your next heart regenerates in ~${mins} min, or you can earn one right now with a quick 3-question review.</p>
          <div class="stack-actions">
            <button class="btn-3d btn-green" id="ooh-refill">❤️ Practice to Earn a Heart</button>
            <button class="btn-3d btn-blue" id="ooh-unlimited">∞ Turn On Unlimited Hearts</button>
            <button class="btn-3d btn-ghost" id="ooh-back">Back to Path</button>
          </div>
        </div>
      </div>
    `;
    overlay.querySelector('#ooh-close').onclick = closeSession;
    overlay.querySelector('#ooh-back').onclick = closeSession;
    overlay.querySelector('#ooh-unlimited').onclick = () => {
      window.KoneleStore.updateSetting('unlimitedHearts', true);
      startSession(pendingConfig);
    };
    overlay.querySelector('#ooh-refill').onclick = () => {
      if (window.KoneleApp && window.KoneleApp.startHeartRefill) {
        window.KoneleApp.startHeartRefill();
      }
    };
  }

  function loadNextExercise() {
    if (!session) return;
    window.KoneleAudio.stopSpeaking();

    if (session.queue.length === 0) {
      finishSession();
      return;
    }

    const ex = session.queue.shift();
    session.current = ex;
    session.checked = false;
    session.lastResult = null;
    session.selectedOption = null;
    session.typedValue = '';
    session.showTranscript = false;
    session.placedTileIds = [];
    session.bankTiles = [];
    session.matchState = null;

    if (ex.type === 'word_bank' || ex.type === 'listening') {
      const raw = [...(ex.answerTokens || []), ...(ex.distractors || [])];
      session.bankTiles = shuffle(raw.map((text, idx) => ({ id: `t${idx}`, text })));
    }

    if (ex.type === 'match_pairs') {
      const pairs = ex.pairs || [];
      session.matchState = {
        left: shuffle(pairs.map((p, i) => ({ id: i, text: p.et }))),
        right: shuffle(pairs.map((p, i) => ({ id: i, text: p.en }))),
        selectedLeft: null,
        selectedRight: null,
        matchedIds: new Set(),
        wrongPair: null,
        mistakes: 0
      };
    }

    renderExercise();

    // Auto-speak for listening exercises (or if autoTts is on for listening)
    const st = window.KoneleStore.getState();
    if (ex.tts && (ex.type === 'listening' || (st.settings.autoTts && ex.type === 'multiple_choice' && !ex.source?.includes('___')))) {
      setTimeout(() => {
        if (session && session.current && session.current.id === ex.id) {
          window.KoneleAudio.speak(ex.tts, false);
        }
      }, 240);
    }
  }

  function canCheckCurrent() {
    if (!session || !session.current || session.checked) return false;
    const ex = session.current;
    if (ex.type === 'multiple_choice' || ex.type === 'fill_blank') {
      return session.selectedOption !== null;
    }
    if (ex.type === 'word_bank' || ex.type === 'listening') {
      return session.placedTileIds.length > 0;
    }
    if (ex.type === 'type_answer') {
      return session.typedValue.trim().length > 0;
    }
    if (ex.type === 'match_pairs') {
      return session.matchState && session.matchState.matchedIds.size === (ex.pairs || []).length;
    }
    return false;
  }

  function renderExercise() {
    const overlay = getOverlay();
    const ex = session.current;
    const state = window.KoneleStore.getState();
    const pct = Math.min(100, Math.round((session.completedCount / session.totalOriginal) * 100));
    const heartLabel = state.settings.unlimitedHearts ? '∞' : state.hearts;

    let bodyHtml = '';

    if (ex.type === 'multiple_choice') {
      bodyHtml = renderMultipleChoice(ex);
    } else if (ex.type === 'fill_blank') {
      bodyHtml = renderFillBlank(ex);
    } else if (ex.type === 'word_bank') {
      bodyHtml = renderWordBank(ex);
    } else if (ex.type === 'listening') {
      bodyHtml = renderListening(ex);
    } else if (ex.type === 'match_pairs') {
      bodyHtml = renderMatchPairs(ex);
    } else if (ex.type === 'type_answer') {
      bodyHtml = renderTypeAnswer(ex);
    }

    const comboBadge = session.combo >= 2
      ? `<div class="combo-pill">🔥 ${session.combo} in a row!</div>`
      : '';

    const retryBadge = ex._isRetry
      ? `<div class="retry-pill">↻ PREVIOUS MISTAKE</div>`
      : '';

    const footerHtml = session.checked
      ? renderFeedbackDrawer(session.lastResult, ex)
      : (ex.type === 'match_pairs'
        ? `<div class="lesson-footer"><div class="match-hint">Tap matching Estonian &amp; English tiles</div></div>`
        : `<div class="lesson-footer">
             <button class="btn-3d btn-green btn-full" id="btn-check" ${canCheckCurrent() ? '' : 'disabled'}>KONTROLLI · CHECK</button>
           </div>`);

    overlay.innerHTML = `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="icon-btn" id="btn-exit-lesson" aria-label="Exit lesson">✕</button>
          <div class="progress-track" aria-label="Lesson progress">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="heart-pill ${!state.settings.unlimitedHearts && state.hearts <= 1 ? 'low' : ''}">
            ❤️ <span>${heartLabel}</span>
          </div>
        </div>

        <div class="lesson-body">
          <div class="exercise-meta">
            ${retryBadge}
            ${comboBadge}
          </div>
          <h2 class="exercise-prompt">${escapeHtml(ex.prompt)}</h2>
          ${bodyHtml}
        </div>

        ${footerHtml}
      </div>
    `;

    bindExerciseEvents();
  }

  function renderMultipleChoice(ex) {
    const showSpeaker = ex.tts && !ex.source?.includes('___');
    const sourceHtml = ex.source
      ? `<div class="prompt-card">
           <div class="prompt-mascot">${window.KoneleMascot.render('happy', 54)}</div>
           <div class="prompt-bubble">
             <div class="prompt-text">${escapeHtml(ex.source)}</div>
             ${showSpeaker ? `<button class="mini-audio-btn" id="btn-speak" title="Listen">🔊</button>` : ''}
           </div>
         </div>`
      : '';

    const opts = (ex.options || []).map((opt, idx) => {
      const isSelected = session.selectedOption === opt;
      let cls = 'choice-card';
      if (session.checked) {
        if (opt === ex.answer) cls += ' is-correct';
        else if (isSelected && opt !== ex.answer) cls += ' is-wrong';
      } else if (isSelected) {
        cls += ' is-selected';
      }
      return `
        <button class="${cls}" data-opt-index="${idx}" ${session.checked ? 'disabled' : ''}>
          <span class="choice-key">${idx + 1}</span>
          <span class="choice-label">${escapeHtml(opt)}</span>
        </button>
      `;
    }).join('');

    return `${sourceHtml}<div class="choices-grid">${opts}</div>`;
  }

  function renderFillBlank(ex) {
    const filledVal = session.selectedOption
      ? `<span class="blank-slot filled">${escapeHtml(session.selectedOption)}</span>`
      : `<span class="blank-slot">_____</span>`;

    // Replace first ___ or multiple ___ neatly
    let formattedSentence = escapeHtml(ex.source || '');
    if (session.selectedOption && session.selectedOption.includes(' ... ')) {
      const parts = session.selectedOption.split(' ... ');
      let i = 0;
      formattedSentence = formattedSentence.replace(/___/g, () => {
        const val = parts[i++] || '___';
        return `<span class="blank-slot filled">${escapeHtml(val)}</span>`;
      });
    } else {
      formattedSentence = formattedSentence.replace(/___/, filledVal);
    }

    const opts = (ex.options || []).map((opt, idx) => {
      const isSelected = session.selectedOption === opt;
      let cls = 'choice-card compact';
      if (session.checked) {
        if (opt === ex.answer) cls += ' is-correct';
        else if (isSelected && opt !== ex.answer) cls += ' is-wrong';
      } else if (isSelected) {
        cls += ' is-selected';
      }
      return `
        <button class="${cls}" data-opt-index="${idx}" ${session.checked ? 'disabled' : ''}>
          <span class="choice-label">${escapeHtml(opt)}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="sentence-stage">
        <div class="sentence-text">${formattedSentence}</div>
      </div>
      <div class="choices-grid two-col">${opts}</div>
    `;
  }

  function renderWordBank(ex) {
    const placedHtml = session.placedTileIds.map((tid) => {
      const tile = session.bankTiles.find((t) => t.id === tid);
      return `<button class="word-tile placed" data-remove-tile="${tid}" ${session.checked ? 'disabled' : ''}>${escapeHtml(tile.text)}</button>`;
    }).join('');

    const bankHtml = session.bankTiles.map((tile) => {
      const used = session.placedTileIds.includes(tile.id);
      return `<button class="word-tile ${used ? 'used' : ''}" data-add-tile="${tile.id}" ${used || session.checked ? 'disabled' : ''}>${escapeHtml(tile.text)}</button>`;
    }).join('');

    return `
      <div class="prompt-card">
        <div class="prompt-mascot">${window.KoneleMascot.render('thinking', 54)}</div>
        <div class="prompt-bubble">
          <div class="prompt-text">${escapeHtml(ex.source)}</div>
        </div>
      </div>
      <div class="answer-tray ${session.placedTileIds.length ? 'has-items' : ''}">
        ${placedHtml || '<span class="tray-placeholder">Tap words below to build your Estonian sentence…</span>'}
      </div>
      <div class="word-bank">${bankHtml}</div>
    `;
  }

  function renderListening(ex) {
    const placedHtml = session.placedTileIds.map((tid) => {
      const tile = session.bankTiles.find((t) => t.id === tid);
      return `<button class="word-tile placed" data-remove-tile="${tid}" ${session.checked ? 'disabled' : ''}>${escapeHtml(tile.text)}</button>`;
    }).join('');

    const bankHtml = session.bankTiles.map((tile) => {
      const used = session.placedTileIds.includes(tile.id);
      return `<button class="word-tile ${used ? 'used' : ''}" data-add-tile="${tile.id}" ${used || session.checked ? 'disabled' : ''}>${escapeHtml(tile.text)}</button>`;
    }).join('');

    const noEstVoiceNote = !window.KoneleAudio.hasNativeEstonianVoice()
      ? `<div class="tts-hint">Tip: Works best with Estonian voice on iPhone Safari (or tap "Show text" below).</div>`
      : '';

    return `
      <div class="listen-stage">
        <div class="listen-buttons">
          <button class="audio-big-btn" id="btn-speak" aria-label="Play Estonian audio">
            <span class="audio-wave">🔊</span>
            <span class="audio-caption">Kuula</span>
          </button>
          <button class="audio-slow-btn" id="btn-speak-slow" aria-label="Play slowly">
            <span>🐢</span>
            <span class="audio-caption">Aeglaselt</span>
          </button>
        </div>
        ${session.showTranscript
          ? `<div class="transcript-pill">“${escapeHtml(ex.tts)}”</div>`
          : `<button class="link-btn" id="btn-show-transcript">Can’t listen right now? Show text</button>`}
        ${noEstVoiceNote}
      </div>
      <div class="answer-tray ${session.placedTileIds.length ? 'has-items' : ''}">
        ${placedHtml || '<span class="tray-placeholder">Tap the words you hear…</span>'}
      </div>
      <div class="word-bank">${bankHtml}</div>
    `;
  }

  function renderMatchPairs() {
    const ms = session.matchState;
    const leftHtml = ms.left.map((item) => {
      const matched = ms.matchedIds.has(item.id);
      const selected = ms.selectedLeft === item.id;
      const wrong = ms.wrongPair && ms.wrongPair.left === item.id;
      return `
        <button class="match-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${wrong ? 'wrong' : ''}"
                data-match-left="${item.id}" ${matched ? 'disabled' : ''}>
          ${escapeHtml(item.text)}
        </button>
      `;
    }).join('');

    const rightHtml = ms.right.map((item) => {
      const matched = ms.matchedIds.has(item.id);
      const selected = ms.selectedRight === item.id;
      const wrong = ms.wrongPair && ms.wrongPair.right === item.id;
      return `
        <button class="match-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${wrong ? 'wrong' : ''}"
                data-match-right="${item.id}" ${matched ? 'disabled' : ''}>
          ${escapeHtml(item.text)}
        </button>
      `;
    }).join('');

    return `
      <div class="match-columns">
        <div class="match-col">${leftHtml}</div>
        <div class="match-col">${rightHtml}</div>
      </div>
    `;
  }

  function renderTypeAnswer(ex) {
    const chars = ['õ', 'ä', 'ö', 'ü', 'š', 'ž'];
    const charBtns = chars.map((ch) =>
      `<button type="button" class="char-pill" data-char="${ch}" ${session.checked ? 'disabled' : ''}>${ch}</button>`
    ).join('');

    return `
      <div class="prompt-card">
        <div class="prompt-mascot">${window.KoneleMascot.render('thinking', 54)}</div>
        <div class="prompt-bubble">
          <div class="prompt-text">${escapeHtml(ex.source)}</div>
          ${ex.hint ? `<div class="prompt-hint">💡 ${escapeHtml(ex.hint)}</div>` : ''}
        </div>
      </div>

      <div class="type-stage">
        <input
          id="type-input"
          class="type-input ${session.checked ? (session.lastResult.ok ? 'is-correct' : 'is-wrong') : ''}"
          type="text"
          value="${escapeHtml(session.typedValue)}"
          placeholder="Kirjuta siia…"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          ${session.checked ? 'disabled' : ''}
        />
        <div class="char-bar" aria-label="Estonian special letters">
          <span class="char-label">Eesti tähed:</span>
          ${charBtns}
        </div>
      </div>
    `;
  }

  function renderFeedbackDrawer(res, ex) {
    const isOk = res.ok;
    const title = isOk
      ? (res.diacriticWarn ? 'Peaaegu täpne! (Õige!)' : PRAISE[Math.floor(Math.random() * PRAISE.length)])
      : 'Mitte päris…';

    const answerLine = !isOk && ex.answer
      ? `<div class="fb-answer">Correct answer: <strong>${escapeHtml(ex.answer)}</strong></div>`
      : (res.diacriticWarn && res.exact
        ? `<div class="fb-answer">Watch the Estonian letter: <strong>${escapeHtml(res.exact)}</strong></div>`
        : '');

    const listenBtn = ex.tts
      ? `<button class="fb-speak-btn" id="btn-fb-speak" title="Listen in Estonian">🔊 Kuula</button>`
      : '';

    return `
      <div class="feedback-drawer ${isOk ? 'ok' : 'err'}">
        <div class="fb-header">
          <div class="fb-title-row">
            <span class="fb-badge">${isOk ? '✓' : '✕'}</span>
            <strong>${title}</strong>
          </div>
          ${listenBtn}
        </div>
        ${answerLine}
        ${ex.tip ? `<div class="fb-tip">💡 ${escapeHtml(ex.tip)}</div>` : ''}
        <button class="btn-3d ${isOk ? 'btn-green' : 'btn-red'} btn-full" id="btn-continue">JÄTKA · CONTINUE</button>
      </div>
    `;
  }

  function bindExerciseEvents() {
    const overlay = getOverlay();
    const ex = session.current;

    const exitBtn = overlay.querySelector('#btn-exit-lesson');
    if (exitBtn) exitBtn.onclick = closeSession;

    const speakBtn = overlay.querySelector('#btn-speak');
    if (speakBtn && ex.tts) {
      speakBtn.onclick = () => window.KoneleAudio.speak(ex.tts, false);
    }

    const slowBtn = overlay.querySelector('#btn-speak-slow');
    if (slowBtn && ex.tts) {
      slowBtn.onclick = () => window.KoneleAudio.speak(ex.tts, true);
    }

    const transcriptBtn = overlay.querySelector('#btn-show-transcript');
    if (transcriptBtn) {
      transcriptBtn.onclick = () => {
        session.showTranscript = true;
        renderExercise();
      };
    }

    const fbSpeak = overlay.querySelector('#btn-fb-speak');
    if (fbSpeak && ex.tts) {
      fbSpeak.onclick = () => window.KoneleAudio.speak(ex.tts, false);
    }

    // Multiple choice & fill_blank
    overlay.querySelectorAll('[data-opt-index]').forEach((btn) => {
      btn.onclick = () => {
        if (session.checked) return;
        window.KoneleAudio.playTap();
        const idx = Number(btn.getAttribute('data-opt-index'));
        session.selectedOption = ex.options[idx];
        renderExercise();
      };
    });

    // Word bank add/remove
    overlay.querySelectorAll('[data-add-tile]').forEach((btn) => {
      btn.onclick = () => {
        if (session.checked) return;
        window.KoneleAudio.playTap();
        const tid = btn.getAttribute('data-add-tile');
        if (!session.placedTileIds.includes(tid)) {
          session.placedTileIds.push(tid);
          renderExercise();
        }
      };
    });

    overlay.querySelectorAll('[data-remove-tile]').forEach((btn) => {
      btn.onclick = () => {
        if (session.checked) return;
        window.KoneleAudio.playTap();
        const tid = btn.getAttribute('data-remove-tile');
        session.placedTileIds = session.placedTileIds.filter((id) => id !== tid);
        renderExercise();
      };
    });

    // Match pairs
    overlay.querySelectorAll('[data-match-left]').forEach((btn) => {
      btn.onclick = () => handleMatchTap('left', Number(btn.getAttribute('data-match-left')));
    });
    overlay.querySelectorAll('[data-match-right]').forEach((btn) => {
      btn.onclick = () => handleMatchTap('right', Number(btn.getAttribute('data-match-right')));
    });

    // Type answer
    const input = overlay.querySelector('#type-input');
    if (input) {
      if (!session.checked) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      input.oninput = (e) => {
        session.typedValue = e.target.value;
        const chk = overlay.querySelector('#btn-check');
        if (chk) chk.disabled = !canCheckCurrent();
      };
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && canCheckCurrent()) {
          e.preventDefault();
          checkAnswer();
        }
      };
    }

    overlay.querySelectorAll('[data-char]').forEach((btn) => {
      btn.onclick = () => {
        if (session.checked) return;
        const ch = btn.getAttribute('data-char');
        const inp = overlay.querySelector('#type-input');
        window.KoneleAudio.playTap();
        if (inp) {
          const start = inp.selectionStart ?? session.typedValue.length;
          const end = inp.selectionEnd ?? session.typedValue.length;
          session.typedValue = session.typedValue.slice(0, start) + ch + session.typedValue.slice(end);
          inp.value = session.typedValue;
          inp.focus();
          inp.setSelectionRange(start + 1, start + 1);
          const chk = overlay.querySelector('#btn-check');
          if (chk) chk.disabled = !canCheckCurrent();
        }
      };
    });

    // Check & Continue buttons
    const checkBtn = overlay.querySelector('#btn-check');
    if (checkBtn) checkBtn.onclick = checkAnswer;

    const contBtn = overlay.querySelector('#btn-continue');
    if (contBtn) {
      contBtn.onclick = () => {
        const st = window.KoneleStore.getState();
        if (session.mode === 'lesson' && !st.settings.unlimitedHearts && st.hearts <= 0) {
          showOutOfHeartsDialog({
            mode: session.mode,
            lessonId: session.lessonId,
            title: session.title,
            xp: session.xp,
            exercises: session.exercises,
            onExit: session.onExit
          });
          return;
        }
        loadNextExercise();
      };
    }
  }

  function handleMatchTap(side, id) {
    const ms = session.matchState;
    if (!ms || ms.matchedIds.has(id) || ms.wrongPair) return;
    window.KoneleAudio.playTap();

    if (side === 'left') {
      ms.selectedLeft = ms.selectedLeft === id ? null : id;
    } else {
      ms.selectedRight = ms.selectedRight === id ? null : id;
    }

    if (ms.selectedLeft !== null && ms.selectedRight !== null) {
      if (ms.selectedLeft === ms.selectedRight) {
        ms.matchedIds.add(ms.selectedLeft);
        ms.selectedLeft = null;
        ms.selectedRight = null;
        window.KoneleAudio.playMatch();

        // Check if all pairs matched!
        if (ms.matchedIds.size === (session.current.pairs || []).length) {
          finalizeExerciseResult({ ok: true, diacriticWarn: false });
          return;
        }
      } else {
        ms.mistakes += 1;
        ms.wrongPair = { left: ms.selectedLeft, right: ms.selectedRight };
        window.KoneleAudio.playWrong();
        renderExercise();
        setTimeout(() => {
          if (!session || !session.matchState) return;
          session.matchState.wrongPair = null;
          session.matchState.selectedLeft = null;
          session.matchState.selectedRight = null;
          renderExercise();
        }, 420);
        return;
      }
    }
    renderExercise();
  }

  function checkAnswer() {
    if (!session || session.checked || !canCheckCurrent()) return;
    const ex = session.current;
    let res = { ok: false, diacriticWarn: false };

    if (ex.type === 'multiple_choice' || ex.type === 'fill_blank') {
      res.ok = session.selectedOption === ex.answer;
    } else if (ex.type === 'word_bank' || ex.type === 'listening') {
      const built = session.placedTileIds
        .map((tid) => session.bankTiles.find((t) => t.id === tid)?.text || '')
        .join(' ');
      res = evaluateTextAnswer(built, ex.answer, ex.altAnswers);
    } else if (ex.type === 'type_answer') {
      res = evaluateTextAnswer(session.typedValue, ex.answer, ex.altAnswers);
    }

    finalizeExerciseResult(res);
  }

  function finalizeExerciseResult(res) {
    const ex = session.current;
    session.checked = true;
    session.lastResult = res;

    const isFirstAttempt = !session.seenOriginalIds.has(ex.id);
    if (isFirstAttempt) {
      session.seenOriginalIds.add(ex.id);
      session.firstTryTotal += 1;
      if (res.ok) session.firstTryCorrect += 1;
    }

    window.KoneleStore.recordAnswer(ex.id, res.ok);

    if (res.ok) {
      session.completedCount += 1;
      session.combo += 1;
      if (session.combo > session.maxCombo) session.maxCombo = session.combo;
      window.KoneleAudio.playCorrect(session.combo);

      // If practicing mistakes, clear this mistake on correct answer!
      if (session.mode === 'mistakes') {
        window.KoneleStore.clearMistake(ex.id);
      }

      // Speak the Estonian sentence on correct answer if autoTts is on
      const st = window.KoneleStore.getState();
      if (st.settings.autoTts && ex.tts && ex.type !== 'listening') {
        setTimeout(() => window.KoneleAudio.speak(ex.tts, false), 180);
      }
    } else {
      session.combo = 0;
      window.KoneleAudio.playWrong();
      if (session.mode === 'lesson') {
        window.KoneleStore.loseHeart();
      }
      // Re-queue for mastery at the end of the lesson!
      session.queue.push({ ...ex, _isRetry: true });
    }

    renderExercise();
  }

  function finishSession() {
    window.KoneleAudio.playComplete();
    const accuracy = session.firstTryTotal > 0
      ? Math.round((session.firstTryCorrect / session.firstTryTotal) * 100)
      : 100;

    const comboBonus = session.maxCombo >= 4 ? 5 : 0;
    const perfectBonus = accuracy === 100 ? 5 : 0;
    const totalXp = (session.xp || 15) + comboBonus + perfectBonus;

    let heartMsg = '';
    if (session.mode === 'lesson' && session.lessonId) {
      window.KoneleStore.completeLesson(session.lessonId, accuracy, totalXp);
    } else if (session.mode === 'refill') {
      window.KoneleStore.gainHeart(1);
      window.KoneleStore.addXp(totalXp);
      heartMsg = '<div class="reward-chip heart">+1 ❤️ Heart Refilled!</div>';
    } else {
      window.KoneleStore.addXp(totalXp);
      if (session.mode === 'blitz' && window.KoneleStore.getState().hearts < window.KoneleStore.MAX_HEARTS) {
        window.KoneleStore.gainHeart(1);
        heartMsg = '<div class="reward-chip heart">+1 ❤️ Bonus Heart!</div>';
      }
    }

    const st = window.KoneleStore.getState();
    const headline = accuracy === 100 ? 'Täiuslik! Perfect!' : 'Hästi tehtud!';
    const subtext = accuracy === 100
      ? 'Zero mistakes! Your A2 Estonian is getting seriously sharp.'
      : 'Great progress! Every review strengthens your Estonian memory.';

    const overlay = getOverlay();
    overlay.innerHTML = `
      <div class="lesson-shell summary-shell">
        <div class="confetti-dots" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="center-stage">
          ${window.KoneleMascot.render('cheer', 124)}
          <h1 class="summary-title">${headline}</h1>
          <p class="muted-text">${subtext}</p>
          ${heartMsg}
          <div class="summary-cards">
            <div class="summary-stat gold">
              <div class="stat-label">TOTAL XP</div>
              <div class="stat-val">+${totalXp}</div>
            </div>
            <div class="summary-stat green">
              <div class="stat-label">ACCURACY</div>
              <div class="stat-val">${accuracy}%</div>
            </div>
            <div class="summary-stat orange">
              <div class="stat-label">STREAK</div>
              <div class="stat-val">🔥 ${st.streak}</div>
            </div>
          </div>
          <div class="daily-goal-card">
            <div class="dg-row">
              <span>Daily Goal</span>
              <strong>${st.todayXp} / ${st.dailyGoal} XP</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill gold" style="width:${Math.min(100, Math.round((st.todayXp / st.dailyGoal) * 100))}%"></div>
            </div>
          </div>
          <button class="btn-3d btn-green btn-full" id="btn-finish-done">JÄTKA · CONTINUE</button>
        </div>
      </div>
    `;

    overlay.querySelector('#btn-finish-done').onclick = () => {
      const doneCb = session?.onComplete;
      closeSession();
      if (typeof doneCb === 'function') doneCb();
    };
  }

  window.KoneleLesson = {
    start: startSession,
    close: closeSession
  };
})();
