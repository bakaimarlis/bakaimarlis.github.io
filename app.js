(function () {
  const { Sound, Storage, Generators, Hints, RewardsArt } = window.MathApp;

  const SESSION_LENGTH = 10;
  const OK_MESSAGES = [
    'Молодец! ⭐',
    'Отлично! ✨',
    'Супер! Так держать! ✨',
    'Точно в цель! 🎯',
    'Умница! 🌟'
  ];

  const state = {
    data: Storage.load(),
    mode: 'add_sub',
    sessionIndex: 0,
    sessionResults: [], // 'ok' | 'retry'
    sessionStars: 0,
    currentTask: null,
    attemptsOnCurrent: 0,
    locked: false,
    // Input state
    inputText: '',
    // Column state
    colOnes: '',
    colTens: '',
    colActive: 'auto', // 'auto' | 'ones' | 'tens'
    colCarry: false
  };

  // DOM shortcuts
  const $ = (id) => document.getElementById(id);

  const screens = {
    home: $('screen-home'),
    game: $('screen-game'),
    result: $('screen-result'),
    rewards: $('screen-rewards'),
    stats: $('screen-stats')
  };

  function showScreen(name) {
    Object.keys(screens).forEach((k) => {
      screens[k].classList.toggle('active', k === name);
    });
    if (name === 'home') renderHome();
    if (name === 'rewards') renderRewards();
    if (name === 'stats') renderStats();
  }

  function updateSoundIcons() {
    Sound.setEnabled(state.data.sound);
    document.querySelectorAll('.sound-icon').forEach((el) => {
      el.textContent = state.data.sound ? '🔊' : '🔇';
    });
  }

  function toggleSound() {
    state.data.sound = !state.data.sound;
    Storage.save(state.data);
    updateSoundIcons();
    if (state.data.sound) Sound.click();
  }

  function renderHeroArtOrFallback(sizeClass, fallbackEmoji) {
    const heroId = Storage.getActiveHeroId(state.data);
    if (!heroId) return fallbackEmoji;
    return `<div class="${sizeClass}">${RewardsArt.getSvg(heroId)}</div>`;
  }

  function renderHome() {
    $('home-stars-count').textContent = state.data.stars;
    $('home-brand-icon').innerHTML = renderHeroArtOrFallback('brand-hero-art', '🚀');
    updateSoundIcons();
    syncSegmented('seg-max-range', state.data.maxRange);
    syncSegmented('seg-column-range', state.data.columnRange);
  }

  function syncSegmented(containerId, activeValue) {
    const container = $(containerId);
    container.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.value) === activeValue);
    });
  }

  function startSession(mode) {
    state.mode = mode;
    state.sessionIndex = 0;
    state.sessionResults = [];
    state.sessionStars = 0;
    $('session-stars-count').textContent = '0';
    showScreen('game');
    nextTask();
  }

  function nextTask() {
    if (state.sessionIndex >= SESSION_LENGTH) {
      finishSession();
      return;
    }

    state.currentTask = Generators.createTask(
      state.mode,
      {
        maxRange: state.data.maxRange,
        columnRange: state.data.columnRange
      },
      state.sessionIndex
    );
    state.attemptsOnCurrent = 0;
    state.locked = false;
    state.inputText = '';
    state.colOnes = '';
    state.colTens = '';
    state.colActive = 'auto';
    state.colCarry = false;

    renderProgress();
    renderTask();
  }

  function renderProgress() {
    const dotsEl = $('progress-dots');
    dotsEl.innerHTML = '';
    for (let i = 0; i < SESSION_LENGTH; i++) {
      const dot = document.createElement('div');
      dot.className = 'prog-dot';
      if (i < state.sessionResults.length) {
        const res = state.sessionResults[i];
        dot.classList.add(res === 'ok' ? 'done-ok' : 'done-retry');
        dot.textContent = '✓';
      } else if (i === state.sessionIndex) {
        dot.classList.add('current');
      }
      dotsEl.appendChild(dot);
    }
    $('progress-text').textContent = `Задание ${state.sessionIndex + 1} из ${SESSION_LENGTH}`;
  }

  function renderTask() {
    const task = state.currentTask;
    $('task-tag').textContent = task.tag;
    $('task-instruction').textContent = task.instruction;

    const feedback = $('feedback-banner');
    feedback.textContent = '';
    feedback.className = 'feedback-banner';

    const hintPanel = $('hint-panel');
    hintPanel.classList.add('hidden');
    hintPanel.innerHTML = '';

    const isCompare = task.type === 'compare';
    $('keypad-num').classList.toggle('hidden', isCompare);
    $('keypad-compare').classList.toggle('hidden', !isCompare);

    const stage = $('problem-stage');
    stage.innerHTML = '';

    if (task.type === 'add_sub') {
      stage.innerHTML = `
        <div class="eq-row">
          <span>${task.a}</span>
          <span>${task.op === '-' ? '−' : '+'}</span>
          <span>${task.b}</span>
          <span>=</span>
          <span class="eq-box" id="answer-box">?</span>
        </div>
      `;
    } else if (task.type === 'compare') {
      stage.innerHTML = `
        <div class="eq-row">
          <span class="compare-num">${task.left}</span>
          <span class="eq-box" id="compare-box">?</span>
          <span class="compare-num">${task.right}</span>
        </div>
      `;
    } else if (task.type === 'missing') {
      const leftPart = task.a === null ? '<span class="eq-box" id="answer-box">?</span>' : `<span>${task.a}</span>`;
      const rightPart = task.b === null ? '<span class="eq-box" id="answer-box">?</span>' : `<span>${task.b}</span>`;
      stage.innerHTML = `
        <div class="eq-row">
          ${leftPart}
          <span>${task.op === '-' ? '−' : '+'}</span>
          ${rightPart}
          <span>=</span>
          <span>${task.total}</span>
        </div>
      `;
    } else if (task.type === 'sequence') {
      const cellsHtml = task.items
        .map((num, idx) =>
          idx === task.blankIndex
            ? '<span class="eq-box seq-blank" id="answer-box">?</span>'
            : `<span class="seq-cell">${num}</span>`
        )
        .join('');
      stage.innerHTML = `<div class="seq-row">${cellsHtml}</div>`;
    } else if (task.type === 'column') {
      renderColumnStage(stage, task);
    }
  }

  function splitDigits(num) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    return {
      tens: tens > 0 ? String(tens) : '',
      ones: String(ones)
    };
  }

  function renderColumnStage(stage, task) {
    const topD = splitDigits(task.top);
    const botD = splitDigits(task.bottom);
    const opSign = task.op === '-' ? '−' : '+';
    const helperSymbol = task.op === '+' ? '+1' : '•';

    stage.innerHTML = `
      <div class="col-notebook">
        <div class="col-grid">
          <span></span>
          <span class="col-place-label place-tens">Д</span>
          <span class="col-place-label place-ones">Е</span>

          <span></span>
          <button type="button" class="col-carry-btn" id="btn-col-carry" title="Пометка для десятков">${helperSymbol}</button>
          <span></span>

          <span></span>
          <span class="col-digit">${topD.tens}</span>
          <span class="col-digit">${topD.ones}</span>

          <span class="col-op">${opSign}</span>
          <span class="col-digit">${botD.tens}</span>
          <span class="col-digit">${botD.ones}</span>

          <div class="col-divider"></div>

          <span></span>
          <div class="col-ans-cell active-cell" id="col-cell-tens" data-cell="tens"></div>
          <div class="col-ans-cell active-cell" id="col-cell-ones" data-cell="ones"></div>
        </div>
      </div>
    `;

    $('btn-col-carry').addEventListener('click', () => {
      if (state.locked) return;
      Sound.click();
      state.colCarry = !state.colCarry;
      $('btn-col-carry').classList.toggle('active', state.colCarry);
    });

    $('col-cell-tens').addEventListener('click', () => setColumnActive('tens'));
    $('col-cell-ones').addEventListener('click', () => setColumnActive('ones'));
    updateColumnCellsUI();
  }

  function setColumnActive(cell) {
    if (state.locked) return;
    Sound.click();
    state.colActive = state.colActive === cell ? 'auto' : cell;
    updateColumnCellsUI();
  }

  function updateColumnCellsUI() {
    const tensEl = $('col-cell-tens');
    const onesEl = $('col-cell-ones');
    if (!tensEl || !onesEl) return;
    tensEl.textContent = state.colTens;
    onesEl.textContent = state.colOnes;
    if (state.colActive === 'auto') {
      const hasTwo = state.colTens !== '';
      tensEl.classList.toggle('active-cell', hasTwo);
      onesEl.classList.toggle('active-cell', !hasTwo || state.colOnes !== '');
    } else {
      tensEl.classList.toggle('active-cell', state.colActive === 'tens');
      onesEl.classList.toggle('active-cell', state.colActive === 'ones');
    }
  }

  function updateInlineBoxUI() {
    const box = $('answer-box');
    if (!box) return;
    if (state.inputText.length > 0) {
      box.textContent = state.inputText;
      box.classList.add('filled');
    } else {
      box.textContent = '?';
      box.classList.remove('filled');
    }
  }

  function handleNumKey(key) {
    if (state.locked || !state.currentTask) return;
    if (state.currentTask.type === 'compare') return;

    Sound.click();

    if (state.currentTask.type === 'column') {
      if (key === 'backspace') {
        if (state.colActive === 'auto') {
          if (state.colTens !== '') {
            state.colOnes = state.colTens;
            state.colTens = '';
          } else {
            state.colOnes = '';
          }
        } else if (state.colActive === 'tens') {
          state.colTens = '';
        } else {
          state.colOnes = '';
        }
        updateColumnCellsUI();
        return;
      }
      if (key === 'submit') {
        submitColumnAnswer();
        return;
      }
      // Digit 0-9
      if (state.colActive === 'auto') {
        if (state.colOnes === '') {
          state.colOnes = key;
        } else if (state.colTens === '') {
          if (state.colOnes === '0') {
            state.colOnes = key;
          } else {
            state.colTens = state.colOnes;
            state.colOnes = key;
          }
        } else {
          state.colTens = '';
          state.colOnes = key;
        }
      } else if (state.colActive === 'ones') {
        state.colOnes = key;
      } else {
        state.colTens = key;
      }
      updateColumnCellsUI();
      return;
    }

    // Inline numeric input (add_sub / missing)
    if (key === 'backspace') {
      state.inputText = state.inputText.slice(0, -1);
      updateInlineBoxUI();
      return;
    }
    if (key === 'submit') {
      submitInlineAnswer();
      return;
    }
    if (state.inputText.length >= 2) {
      state.inputText = key;
    } else if (state.inputText === '0') {
      state.inputText = key;
    } else {
      state.inputText += key;
    }
    updateInlineBoxUI();
  }

  function submitInlineAnswer() {
    if (state.inputText === '') return;
    const val = Number(state.inputText);
    const box = $('answer-box');
    if (val === state.currentTask.answer) {
      box.classList.add('correct');
      handleCorrect();
    } else {
      box.classList.remove('wrong');
      void box.offsetWidth;
      box.classList.add('wrong');
      handleWrong(() => {
        state.inputText = '';
        updateInlineBoxUI();
        box.classList.remove('wrong');
      });
    }
  }

  function submitColumnAnswer() {
    if (state.colOnes === '' && state.colTens === '') return;
    const tensVal = state.colTens === '' ? 0 : Number(state.colTens);
    const onesVal = state.colOnes === '' ? 0 : Number(state.colOnes);
    const userVal = tensVal * 10 + onesVal;

    const tensEl = $('col-cell-tens');
    const onesEl = $('col-cell-ones');

    if (userVal === state.currentTask.answer && state.colOnes !== '') {
      onesEl.classList.add('correct');
      if (tensEl.textContent !== '') tensEl.classList.add('correct');
      handleCorrect();
    } else {
      [onesEl, tensEl].forEach((el) => {
        el.classList.remove('wrong');
        void el.offsetWidth;
        el.classList.add('wrong');
      });
      handleWrong(() => {
        state.colTens = '';
        state.colOnes = '';
        state.colActive = 'auto';
        updateColumnCellsUI();
        [onesEl, tensEl].forEach((el) => el.classList.remove('wrong'));
      });
    }
  }

  function handleCompareChoice(sign) {
    if (state.locked || !state.currentTask || state.currentTask.type !== 'compare') return;
    const box = $('compare-box');
    box.textContent = sign;
    box.classList.add('filled');

    if (sign === state.currentTask.answer) {
      box.classList.add('correct');
      handleCorrect();
    } else {
      box.classList.remove('wrong');
      void box.offsetWidth;
      box.classList.add('wrong');
      handleWrong(() => {
        box.textContent = '?';
        box.classList.remove('filled', 'wrong');
      });
    }
  }

  function handleCorrect() {
    state.locked = true;
    Sound.correct();

    const firstTry = state.attemptsOnCurrent === 0;
    const earned = firstTry ? 1 : 0;
    const prevStars = state.data.stars;
    state.sessionStars += earned;
    state.data.stars += earned;

    if (!state.data.selectedHero) {
      const firstUnlocked = Storage.REWARDS.find((r) => state.data.stars >= r.cost);
      if (firstUnlocked && prevStars < firstUnlocked.cost) {
        state.data.selectedHero = firstUnlocked.id;
      }
    }

    const topicKey = state.currentTask.type;
    state.data.stats[topicKey].solved += 1;
    if (firstTry) state.data.stats[topicKey].firstTry += 1;
    Storage.save(state.data);

    $('session-stars-count').textContent = state.sessionStars;
    state.sessionResults.push(firstTry ? 'ok' : 'retry');

    const feedback = $('feedback-banner');
    feedback.className = 'feedback-banner ok';
    const heroBadge = renderHeroArtOrFallback('feedback-hero-art', '⭐');
    const feedbackMsg = firstTry
      ? `${Generators.pick(OK_MESSAGES)} (+1 ⭐)`
      : 'Верно! Решай без ошибки с 1-го раза, чтобы получить ⭐';
    feedback.innerHTML = `
      <div class="feedback-hero-wrap">
        <div class="feedback-hero-pop">${heroBadge}</div>
        <span>${feedbackMsg}</span>
      </div>
    `;

    setTimeout(() => {
      state.sessionIndex += 1;
      nextTask();
    }, 1100);
  }

  function handleWrong(resetVisualCb) {
    state.attemptsOnCurrent += 1;
    Sound.wrong();

    const feedback = $('feedback-banner');
    feedback.className = 'feedback-banner err';
    feedback.textContent = state.attemptsOnCurrent === 1
      ? 'Попробуй ещё разок! Можно нажать «Подсказка 💡»'
      : 'Ничего страшного! Посмотри на подсказку ниже 👇';

    if (state.attemptsOnCurrent >= 2) {
      showHint();
    }
    setTimeout(resetVisualCb, 550);
  }

  function showHint() {
    if (!state.currentTask) return;
    const panel = $('hint-panel');
    panel.innerHTML = Hints.render(state.currentTask);
    panel.classList.remove('hidden');
  }

  function finishSession() {
    Sound.fanfare();
    $('result-hero-icon').innerHTML = renderHeroArtOrFallback('result-hero-art', '🛸');
    const firstTryCount = state.sessionResults.filter((r) => r === 'ok').length;
    $('res-correct').textContent = `${firstTryCount} / ${SESSION_LENGTH}`;
    $('res-stars').textContent = `+${state.sessionStars} ⭐`;

    const subtitle = firstTryCount >= 9
      ? 'Блестящий результат! Настоящий капитан!'
      : firstTryCount >= 6
        ? 'Очень здорово! Ракета летит всё быстрее!'
        : 'Ты справился со всеми заданиями! Молодец!';
    $('result-subtitle').textContent = subtitle;

    const prevStars = state.data.stars - state.sessionStars;
    const newlyUnlocked = Storage.REWARDS.filter(
      (r) => prevStars < r.cost && state.data.stars >= r.cost
    );
    const banner = $('res-new-sticker');
    if (newlyUnlocked.length > 0) {
      const latest = newlyUnlocked[newlyUnlocked.length - 1];
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div class="new-sticker-inner">
          <div class="new-sticker-art">${RewardsArt.getSvg(latest.id)}</div>
          <div>🎉 Открыта награда (${latest.universe}): <strong>${latest.name}</strong>!</div>
        </div>
      `;
    } else {
      banner.classList.add('hidden');
    }

    showScreen('result');
  }

  function renderRewards() {
    $('rewards-stars-count').textContent = state.data.stars;
    const activeHeroId = Storage.getActiveHeroId(state.data);
    const grid = $('rewards-grid');
    grid.innerHTML = '';

    Storage.REWARDS.forEach((item) => {
      const unlocked = state.data.stars >= item.cost;
      const isSelected = unlocked && item.id === activeHeroId;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `reward-item ${unlocked ? 'unlocked' : 'locked'}${isSelected ? ' selected' : ''}`;
      card.innerHTML = `
        ${unlocked ? '' : '<span class="reward-lock" aria-hidden="true">🔒</span>'}
        ${isSelected ? '<span class="reward-selected-badge">Моя иконка ★</span>' : ''}
        <span class="reward-universe uni-${item.universeKey}">${item.universe}</span>
        <div class="reward-art">${RewardsArt.getSvg(item.id)}</div>
        <div class="reward-name">${item.name}</div>
        <div class="reward-cost">${isSelected ? 'Выбрано ✓' : unlocked ? 'Нажми, чтобы выбрать' : `Нужно ${item.cost} ⭐`}</div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => {
          state.data.selectedHero = item.id;
          Storage.save(state.data);
          Sound.correct();
          renderRewards();
          const selectedEl = grid.querySelector('.reward-item.selected');
          if (selectedEl) {
            selectedEl.classList.add('pop');
          }
        });
      }
      grid.appendChild(card);
    });
  }

  function renderStats() {
    const s = state.data.stats;
    const topics = [
      { key: 'add_sub', title: 'Сложение и вычитание' },
      { key: 'compare', title: 'Сравнение чисел' },
      { key: 'missing', title: 'Пропущенные числа' },
      { key: 'column', title: 'Примеры столбиком' },
      { key: 'sequence', title: 'Числовой ряд' }
    ];

    const totalSolved = topics.reduce((acc, t) => acc + s[t.key].solved, 0);
    const totalFirst = topics.reduce((acc, t) => acc + s[t.key].firstTry, 0);
    const pct = totalSolved > 0 ? Math.round((totalFirst / totalSolved) * 100) : 0;

    $('stats-summary').innerHTML = `
      <div class="stat-box">
        <span class="stat-val">${totalSolved}</span>
        <span class="stat-lbl">Всего решено примеров</span>
      </div>
      <div class="stat-box">
        <span class="stat-val">${pct}%</span>
        <span class="stat-lbl">С первой попытки</span>
      </div>
      <div class="stat-box gold-box">
        <span class="stat-val">${state.data.stars} ⭐</span>
        <span class="stat-lbl">Накоплено звёзд</span>
      </div>
    `;

    const topicsEl = $('stats-topics');
    topicsEl.innerHTML = '';
    topics.forEach((t) => {
      const item = s[t.key];
      const topicPct = item.solved > 0 ? Math.round((item.firstTry / item.solved) * 100) : 0;
      const card = document.createElement('div');
      card.className = 'topic-stat-card';
      card.innerHTML = `
        <h4>${t.title}</h4>
        <div class="topic-stat-row"><span>Решено:</span><strong>${item.solved}</strong></div>
        <div class="topic-stat-row"><span>С первого раза:</span><strong>${item.firstTry} (${topicPct}%)</strong></div>
      `;
      topicsEl.appendChild(card);
    });
  }

  // EVENT WIRING
  function bindEvents() {
    document.querySelectorAll('.mode-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.click();
        startSession(btn.dataset.mode);
      });
    });

    $('seg-max-range').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      Sound.click();
      state.data.maxRange = Number(btn.dataset.value);
      Storage.save(state.data);
      syncSegmented('seg-max-range', state.data.maxRange);
    });

    $('seg-column-range').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      Sound.click();
      state.data.columnRange = Number(btn.dataset.value);
      Storage.save(state.data);
      syncSegmented('seg-column-range', state.data.columnRange);
    });

    $('btn-sound-home').addEventListener('click', toggleSound);
    $('btn-sound-game').addEventListener('click', toggleSound);

    $('btn-open-rewards').addEventListener('click', () => {
      Sound.click();
      showScreen('rewards');
    });
    $('btn-rewards-back').addEventListener('click', () => {
      Sound.click();
      showScreen('home');
    });

    $('btn-open-stats').addEventListener('click', () => {
      Sound.click();
      showScreen('stats');
    });
    $('btn-stats-back').addEventListener('click', () => {
      Sound.click();
      showScreen('home');
    });

    $('btn-reset-stats').addEventListener('click', () => {
      if (window.confirm('Точно сбросить все звёздочки и статистику?')) {
        state.data = Storage.reset();
        renderStats();
        updateSoundIcons();
      }
    });

    $('btn-back-home').addEventListener('click', () => {
      Sound.click();
      showScreen('home');
    });

    $('btn-hint').addEventListener('click', () => {
      Sound.click();
      showHint();
    });

    $('keypad-num').addEventListener('click', (e) => {
      const btn = e.target.closest('.key-btn');
      if (!btn) return;
      handleNumKey(btn.dataset.key);
    });

    $('keypad-compare').addEventListener('click', (e) => {
      const btn = e.target.closest('.compare-btn');
      if (!btn) return;
      handleCompareChoice(btn.dataset.sign);
    });

    $('btn-play-again').addEventListener('click', () => {
      Sound.click();
      startSession(state.mode);
    });
    $('btn-result-home').addEventListener('click', () => {
      Sound.click();
      showScreen('home');
    });

    // Поддержка физической клавиатуры (удобно при проверке и на планшете с клавиатурой)
    document.addEventListener('keydown', (e) => {
      if (!screens.game.classList.contains('active')) return;
      if (state.currentTask && state.currentTask.type === 'compare') {
        if (e.key === '<' || e.key === ',') handleCompareChoice('<');
        if (e.key === '>' || e.key === '.') handleCompareChoice('>');
        if (e.key === '=') handleCompareChoice('=');
        return;
      }
      if (/^[0-9]$/.test(e.key)) handleNumKey(e.key);
      else if (e.key === 'Backspace') handleNumKey('backspace');
      else if (e.key === 'Enter') handleNumKey('submit');
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  bindEvents();
  renderHome();
  registerSW();
})();
