/* =========================================================
   Tebak Huruf TK — Mobile-First PWA Logic
   Swipe gestures, haptic feedback, iOS/Android audio unlock,
   Indonesian Web Speech API + Web Audio API SFX + PWA SW.
   ========================================================= */

(() => {
  'use strict';

  const ALPHABET = [
    { letter: 'A', phonetic: 'a', word: 'Apel', emoji: '🍎', lookalikes: ['E', 'H', 'O', 'U'] },
    { letter: 'B', phonetic: 'be', word: 'Bola', emoji: '⚽', lookalikes: ['D', 'P', 'R', 'M'] },
    { letter: 'C', phonetic: 'ce', word: 'Ceri', emoji: '🍒', lookalikes: ['G', 'O', 'S', 'E'] },
    { letter: 'D', phonetic: 'de', word: 'Domba', emoji: '🐑', lookalikes: ['B', 'O', 'P', 'T'] },
    { letter: 'E', phonetic: 'e', word: 'Elang', emoji: '🦅', lookalikes: ['F', 'A', 'I', 'L'] },
    { letter: 'F', phonetic: 'ef', word: 'Foto', emoji: '📷', lookalikes: ['E', 'P', 'T', 'H'] },
    { letter: 'G', phonetic: 'ge', word: 'Gajah', emoji: '🐘', lookalikes: ['C', 'Q', 'O', 'J'] },
    { letter: 'H', phonetic: 'ha', word: 'Harimau', emoji: '🐯', lookalikes: ['N', 'K', 'A', 'M'] },
    { letter: 'I', phonetic: 'i', word: 'Ikan', emoji: '🐟', lookalikes: ['L', 'J', 'T', 'E'] },
    { letter: 'J', phonetic: 'je', word: 'Jeruk', emoji: '🍊', lookalikes: ['I', 'L', 'G', 'U'] },
    { letter: 'K', phonetic: 'ka', word: 'Kucing', emoji: '🐱', lookalikes: ['H', 'R', 'X', 'B'] },
    { letter: 'L', phonetic: 'el', word: 'Lebah', emoji: '🐝', lookalikes: ['I', 'T', 'J', 'E'] },
    { letter: 'M', phonetic: 'em', word: 'Mobil', emoji: '🚗', lookalikes: ['N', 'W', 'H', 'B'] },
    { letter: 'N', phonetic: 'en', word: 'Nanas', emoji: '🍍', lookalikes: ['M', 'H', 'U', 'R'] },
    { letter: 'O', phonetic: 'o', word: 'Obat', emoji: '💊', lookalikes: ['Q', 'C', 'D', 'U'] },
    { letter: 'P', phonetic: 'pe', word: 'Pisang', emoji: '🍌', lookalikes: ['B', 'R', 'D', 'F'] },
    { letter: 'Q', phonetic: 'ki', word: 'Quran', emoji: '📖', lookalikes: ['O', 'G', 'C', 'P'] },
    { letter: 'R', phonetic: 'er', word: 'Rumah', emoji: '🏠', lookalikes: ['P', 'B', 'K', 'N'] },
    { letter: 'S', phonetic: 'es', word: 'Sapi', emoji: '🐄', lookalikes: ['Z', 'C', 'G', 'B'] },
    { letter: 'T', phonetic: 'te', word: 'Topi', emoji: '🎩', lookalikes: ['L', 'I', 'F', 'D'] },
    { letter: 'U', phonetic: 'u', word: 'Ular', emoji: '🐍', lookalikes: ['V', 'O', 'N', 'A'] },
    { letter: 'V', phonetic: 've', word: 'Vas', emoji: '🏺', lookalikes: ['U', 'W', 'Y', 'A'] },
    { letter: 'W', phonetic: 'we', word: 'Wortel', emoji: '🥕', lookalikes: ['M', 'V', 'N', 'U'] },
    { letter: 'X', phonetic: 'eks', word: 'Xilofon', emoji: '🎹', lookalikes: ['K', 'Z', 'Y', 'S'] },
    { letter: 'Y', phonetic: 'ye', word: 'Yoyo', emoji: '🪀', lookalikes: ['V', 'X', 'I', 'U'] },
    { letter: 'Z', phonetic: 'zet', word: 'Zebra', emoji: '🦓', lookalikes: ['S', 'N', 'X', 'E'] }
  ];

  const WORD_ITEMS = [
    { letter: 'A', word: 'Apel', emoji: '🍎' },
    { letter: 'B', word: 'Bola', emoji: '⚽' },
    { letter: 'B', word: 'Balon', emoji: '🎈' },
    { letter: 'B', word: 'Bebek', emoji: '🦆' },
    { letter: 'C', word: 'Ceri', emoji: '🍒' },
    { letter: 'D', word: 'Domba', emoji: '🐑' },
    { letter: 'G', word: 'Gajah', emoji: '🐘' },
    { letter: 'H', word: 'Harimau', emoji: '🐯' },
    { letter: 'I', word: 'Ikan', emoji: '🐟' },
    { letter: 'J', word: 'Jeruk', emoji: '🍊' },
    { letter: 'K', word: 'Kucing', emoji: '🐱' },
    { letter: 'K', word: 'Kura-kura', emoji: '🐢' },
    { letter: 'L', word: 'Lebah', emoji: '🐝' },
    { letter: 'M', word: 'Mobil', emoji: '🚗' },
    { letter: 'M', word: 'Matahari', emoji: '🌞' },
    { letter: 'N', word: 'Nanas', emoji: '🍍' },
    { letter: 'P', word: 'Pisang', emoji: '🍌' },
    { letter: 'P', word: 'Payung', emoji: '☂️' },
    { letter: 'R', word: 'Rumah', emoji: '🏠' },
    { letter: 'S', word: 'Sapi', emoji: '🐄' },
    { letter: 'S', word: 'Stroberi', emoji: '🍓' },
    { letter: 'T', word: 'Topi', emoji: '🎩' },
    { letter: 'U', word: 'Ular', emoji: '🐍' },
    { letter: 'W', word: 'Wortel', emoji: '🥕' },
    { letter: 'Z', word: 'Zebra', emoji: '🦓' }
  ];

  const SYLLABLES = [
    { text: 'BA', read: 'ba', spell: 'be a', decoys: ['BI', 'BU', 'MA', 'DA'] },
    { text: 'BI', read: 'bi', spell: 'be i', decoys: ['BA', 'BU', 'DI', 'MI'] },
    { text: 'BU', read: 'bu', spell: 'be u', decoys: ['BA', 'BI', 'DU', 'KU'] },
    { text: 'CA', read: 'ca', spell: 'ce a', decoys: ['CI', 'CU', 'SA', 'BA'] },
    { text: 'CI', read: 'ci', spell: 'ce i', decoys: ['CA', 'SI', 'DI', 'BI'] },
    { text: 'DA', read: 'da', spell: 'de a', decoys: ['DI', 'DU', 'BA', 'PA'] },
    { text: 'DI', read: 'di', spell: 'de i', decoys: ['DA', 'BI', 'TI', 'MI'] },
    { text: 'KA', read: 'ka', spell: 'ka a', decoys: ['KI', 'KU', 'GA', 'TA'] },
    { text: 'KI', read: 'ki', spell: 'ka i', decoys: ['KA', 'KU', 'TI', 'SI'] },
    { text: 'KU', read: 'ku', spell: 'ka u', decoys: ['KA', 'KI', 'BU', 'SU'] },
    { text: 'MA', read: 'ma', spell: 'em a', decoys: ['MI', 'MU', 'NA', 'BA'] },
    { text: 'MI', read: 'mi', spell: 'em i', decoys: ['MA', 'MU', 'NI', 'BI'] },
    { text: 'MU', read: 'mu', spell: 'em u', decoys: ['MA', 'MI', 'NU', 'BU'] },
    { text: 'PA', read: 'pa', spell: 'pe a', decoys: ['PI', 'PU', 'BA', 'DA'] },
    { text: 'PI', read: 'pi', spell: 'pe i', decoys: ['PA', 'BI', 'DI', 'SI'] },
    { text: 'SA', read: 'sa', spell: 'es a', decoys: ['SI', 'SU', 'CA', 'MA'] },
    { text: 'SI', read: 'si', spell: 'es i', decoys: ['SA', 'SU', 'CI', 'TI'] },
    { text: 'TA', read: 'ta', spell: 'te a', decoys: ['TI', 'TU', 'DA', 'KA'] },
    { text: 'TI', read: 'ti', spell: 'te i', decoys: ['TA', 'DI', 'SI', 'KI'] }
  ];

  const PRAISE = ['Hebat sekali!', 'Pintar!', 'Keren banget!', 'Wah, betul!', 'Bagus sekali!'];
  const ROUND_LENGTH = 10;

  const state = {
    screen: 'home',
    mode: 'letters',
    caseMode: 'both',
    voiceEnabled: true,
    sfxEnabled: true,
    audioOnly: false,
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    results: [],
    activeVoice: null,
    audioUnlocked: false,
    deferredInstall: null
  };

  const $ = (id) => document.getElementById(id);

  const el = {
    shell: $('app-shell'),
    screens: {
      home: $('screen-home'),
      game: $('screen-game'),
      result: $('screen-result'),
      learn: $('screen-learn')
    },
    bottomNav: $('bottom-nav'),
    navTabs: document.querySelectorAll('.nav-tab'),
    btnHome: $('btn-home'),
    btnCaseToggle: $('btn-case-toggle'),
    caseLabel: $('case-label'),
    btnVoiceToggle: $('btn-voice-toggle'),
    btnSfxToggle: $('btn-sfx-toggle'),
    btnQuickStart: $('btn-quick-start'),
    btnTestAudio: $('btn-test-audio'),
    audioStatus: $('audio-status'),
    btnInstallPwa: $('btn-install-pwa'),
    btnOpenLearn: $('btn-open-learn'),
    modeButtons: document.querySelectorAll('.level-item[data-mode]'),

    btnBackMenu: $('btn-back-menu'),
    progressDots: $('progress-dots'),
    scoreValue: $('score-value'),
    gameModeTag: $('game-mode-tag'),
    questionCounter: $('question-counter'),
    gameOwl: $('game-owl'),
    promptText: $('prompt-text'),
    btnSpeakAgain: $('btn-speak-again'),
    btnAudioOnly: $('btn-audio-only'),
    swipeCard: $('swipe-card'),
    stampBenar: $('stamp-benar'),
    stampSalah: $('stamp-salah'),
    swipeHint: $('swipe-hint'),
    wordVisual: $('word-visual'),
    wordEmoji: $('word-emoji'),
    wordCaption: $('word-caption'),
    stimulusTile: $('stimulus-tile'),
    stimulusMain: $('stimulus-main'),
    stimulusSub: $('stimulus-sub'),
    answerActions: $('answer-actions'),
    feedbackSheet: $('feedback-sheet'),
    feedbackIcon: $('feedback-icon'),
    feedbackTitle: $('feedback-title'),
    feedbackDetail: $('feedback-detail'),
    btnTrue: $('btn-true'),
    btnFalse: $('btn-false'),
    btnNext: $('btn-next'),

    resultStars: $('result-stars'),
    resultTitle: $('result-title'),
    resultSubtitle: $('result-subtitle'),
    statCorrect: $('stat-correct'),
    statStars: $('stat-stars'),
    btnPlayAgain: $('btn-play-again'),
    btnChooseMode: $('btn-choose-mode'),

    spotlightLetter: $('spotlight-letter'),
    spotlightEmoji: $('spotlight-emoji'),
    spotlightWord: $('spotlight-word'),
    spotlightPhonetic: $('spotlight-phonetic'),
    btnSpotlightSpeak: $('btn-spotlight-speak'),
    alphabetGrid: $('alphabet-grid'),
    confettiCanvas: $('confetti-canvas')
  };

  // --- Haptic Vibration (Android / Mobile) ---
  function vibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (_) {}
  }

  // --- Web Audio API SFX + Reliable Mobile Unlock ---
  let audioCtx = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    return audioCtx;
  }

  function unlockMobileAudio() {
    const ctx = ensureAudioCtx();
    if (ctx) {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (!state.audioUnlocked) {
        try {
          // iOS Safari hardware audio unlock via silent 1-sample buffer
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch (_) {}
      }
    }
    state.audioUnlocked = true;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
      } catch (_) {}
    }
  }

  function scheduleTone(ctx, freq, duration, type, offset, peak) {
    const now = ctx.currentTime + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playTone(freq, duration, type = 'sine', offset = 0, peak = 0.28) {
    if (!state.sfxEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume()
        .then(() => scheduleTone(ctx, freq, duration, type, offset, peak))
        .catch(() => {});
    } else {
      scheduleTone(ctx, freq, duration, type, offset, peak);
    }
  }

  const playClick = () => { vibrate(14); playTone(560, 0.085, 'triangle', 0, 0.22); };
  const playCorrect = () => {
    vibrate([25, 45, 35]);
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.24, 'triangle', i * 0.075, 0.28));
  };
  const playWrong = () => {
    vibrate(45);
    playTone(349.23, 0.2, 'sine', 0, 0.24);
    playTone(293.66, 0.26, 'sine', 0.14, 0.22);
  };
  const playFanfare = () => {
    vibrate([30, 50, 30, 50, 60]);
    [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((n, i) =>
      playTone(n, i === 4 ? 0.52 : 0.2, 'triangle', [0, 0.11, 0.22, 0.34, 0.45][i], 0.3)
    );
  };

  // --- Indonesian Voice Synthesizer (Fixed Chrome/Safari/Mobile TTS) ---
  // Keep strong reference so Chrome/Safari does not garbage-collect active utterances
  const activeUtterances = [];
  let speakDelayTimer = null;

  function showAudioStatus(message, level) {
    if (!el.audioStatus) return;
    el.audioStatus.textContent = message;
    el.audioStatus.classList.remove('hidden', 'ok', 'warn');
    if (level) el.audioStatus.classList.add(level);
  }

  function pickIndonesianVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    return voices.find((v) => v.lang && v.lang.toLowerCase() === 'id-id' && /google|indonesia/i.test(v.name))
      || voices.find((v) => v.lang && v.lang.toLowerCase() === 'id-id')
      || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id'))
      || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ms'))
      || null;
  }

  function initVoices() {
    if (!('speechSynthesis' in window)) return;
    state.activeVoice = pickIndonesianVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      state.activeVoice = pickIndonesianVoice();
    };
  }

  function stopSpeaking() {
    if (speakDelayTimer) {
      clearTimeout(speakDelayTimer);
      speakDelayTimer = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    el.btnSpeakAgain.classList.remove('speaking');
  }

  function speakIndonesian(text, options = {}) {
    const { onStarted, onFailed } = options;
    if (!state.voiceEnabled) return;

    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      if (onFailed) onFailed('unsupported');
      return;
    }

    const synth = window.speechSynthesis;
    if (speakDelayTimer) {
      clearTimeout(speakDelayTimer);
      speakDelayTimer = null;
    }

    const doSpeak = () => {
      try {
        if (synth.paused) synth.resume();

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'id-ID';
        utter.rate = 0.88;
        utter.pitch = 1.1;
        utter.volume = 1;

        const voice = pickIndonesianVoice();
        if (voice) {
          state.activeVoice = voice;
          utter.voice = voice;
          utter.lang = voice.lang || 'id-ID';
        }

        let started = false;
        let watchdog = null;

        const cleanup = () => {
          if (watchdog) { clearTimeout(watchdog); watchdog = null; }
          el.btnSpeakAgain.classList.remove('speaking');
          const idx = activeUtterances.indexOf(utter);
          if (idx !== -1) activeUtterances.splice(idx, 1);
        };

        utter.onstart = () => {
          started = true;
          if (watchdog) { clearTimeout(watchdog); watchdog = null; }
          el.btnSpeakAgain.classList.add('speaking');
          if (onStarted) onStarted();
        };

        utter.onend = cleanup;
        utter.onerror = (evt) => {
          cleanup();
          if (!started && evt && evt.error !== 'interrupted' && evt.error !== 'canceled') {
            if (onFailed) onFailed(evt.error || 'error');
          }
        };

        activeUtterances.push(utter);
        synth.speak(utter);

        // Watchdog for environments where speechSynthesis silently drops utterances
        if (onFailed) {
          watchdog = setTimeout(() => {
            if (!started && !synth.speaking) {
              cleanup();
              onFailed('silent');
            }
          }, 1200);
        }
      } catch (_) {
        if (onFailed) onFailed('exception');
      }
    };

    // Avoid Chrome/Android WebView silent-drop bug when calling speak() right after cancel()
    if (synth.speaking || synth.pending) {
      try { synth.cancel(); } catch (_) {}
      speakDelayTimer = setTimeout(() => {
        speakDelayTimer = null;
        doSpeak();
      }, 65);
    } else {
      doSpeak();
    }
  }

  // --- Helpers ---
  const shuffle = (list) => {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];
  const getLetterInfo = (l) => ALPHABET.find((x) => x.letter === l.toUpperCase()) || ALPHABET[0];
  const formatDisplay = (txt) => (state.caseMode === 'lower' ? txt.toLowerCase() : txt.toUpperCase());

  // --- Question Generation ---
  function buildQuestions(mode) {
    const truths = shuffle([true, true, true, true, true, false, false, false, false, false]);

    if (mode === 'letters') {
      return shuffle(ALPHABET).slice(0, ROUND_LENGTH).map((t, idx) => {
        const isTrue = truths[idx];
        const shown = isTrue ? t.letter : pickRandom(t.lookalikes);
        const sInfo = getLetterInfo(shown);
        return {
          mode, isTrue, askedText: t.letter, shownText: shown,
          promptHtml: `Apakah ini huruf <span class="prompt-highlight">${formatDisplay(t.letter)}</span> ?`,
          promptSpeech: `Apakah ini huruf ${t.phonetic}?`,
          tileSpeech: `Ini huruf ${sInfo.phonetic}.`,
          explainTrue: `Ini memang huruf ${sInfo.letter} (${sInfo.phonetic}), seperti ${sInfo.word}.`,
          explainFalse: `Ini bukan huruf ${t.letter}, tapi huruf ${sInfo.letter} (${sInfo.phonetic})!`,
          explainWrongGuess: isTrue
            ? `Sebenarnya ini BENAR huruf ${t.letter} (${t.phonetic}) ya!`
            : `Sebenarnya ini SALAH, karena ini adalah huruf ${sInfo.letter} (${sInfo.phonetic}).`
        };
      });
    }

    if (mode === 'words') {
      return shuffle(WORD_ITEMS).slice(0, ROUND_LENGTH).map((item, idx) => {
        const isTrue = truths[idx];
        const tInfo = getLetterInfo(item.letter);
        const shown = isTrue ? item.letter : pickRandom(tInfo.lookalikes);
        const sInfo = getLetterInfo(shown);
        return {
          mode, isTrue, emoji: item.emoji, word: item.word, askedText: shown, shownText: shown,
          promptHtml: `Apakah <strong>${item.word}</strong> diawali huruf <span class="prompt-highlight">${formatDisplay(shown)}</span> ?`,
          promptSpeech: `Apakah kata ${item.word}, diawali huruf ${sInfo.phonetic}?`,
          tileSpeech: `${item.word}. Huruf ${sInfo.phonetic}.`,
          explainTrue: `${item.word} diawali huruf ${item.letter} (${tInfo.phonetic})!`,
          explainFalse: `${item.word} diawali huruf ${item.letter} (${tInfo.phonetic}), bukan ${shown}.`,
          explainWrongGuess: isTrue
            ? `${item.word} memang diawali huruf ${item.letter} (${tInfo.phonetic}) ya!`
            : `${item.word} diawali huruf ${item.letter} (${tInfo.phonetic}), bukan ${shown}.`
        };
      });
    }

    return shuffle(SYLLABLES).slice(0, ROUND_LENGTH).map((t, idx) => {
      const isTrue = truths[idx];
      const shown = isTrue ? t.text : pickRandom(t.decoys);
      const sObj = SYLLABLES.find((s) => s.text === shown) || {
        text: shown,
        read: shown.toLowerCase(),
        spell: shown.split('').map((c) => getLetterInfo(c).phonetic).join(' ')
      };
      return {
        mode, isTrue, askedText: t.text, shownText: shown,
        promptHtml: `Apakah ini dibaca <span class="prompt-highlight">${formatDisplay(t.text)}</span> ?`,
        promptSpeech: `Apakah tulisan ini dibaca ${t.read}?`,
        tileSpeech: `${sObj.spell}, dibaca ${sObj.read}.`,
        explainTrue: `${sObj.spell}, dibaca ${sObj.read}!`,
        explainFalse: `Ini bukan ${t.read}, tapi dibaca ${sObj.read}!`,
        explainWrongGuess: isTrue
          ? `Ini BENAR dibaca ${t.read} (${t.spell}) ya!`
          : `Ini SALAH. Tulisan ini dibaca ${sObj.read} (${sObj.spell}), bukan ${t.read}.`
      };
    });
  }

  // --- Navigation ---
  function showScreen(name) {
    stopSpeaking();
    state.screen = name;
    Object.entries(el.screens).forEach(([key, node]) => {
      node.classList.toggle('screen-active', key === name);
    });

    const isGame = name === 'game';
    el.shell.classList.toggle('in-game', isGame);
    el.bottomNav.classList.toggle('hidden', isGame);

    el.navTabs.forEach((tab) => {
      const t = tab.dataset.tab;
      const active = (name === 'home' && t === 'home')
        || (name === 'learn' && t === 'learn')
        || ((name === 'game' || name === 'result') && t === 'play');
      tab.classList.toggle('active', active);
    });

    if (!isGame) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Gameplay ---
  function startGame(mode) {
    unlockMobileAudio();
    playClick();
    state.mode = mode;
    state.questions = buildQuestions(mode);
    state.currentIndex = 0;
    state.score = 0;
    state.answered = false;
    state.results = [];

    const labels = {
      letters: 'Level 1 · Huruf A–Z',
      words: 'Level 2 · Awal Kata',
      syllables: 'Level 3 · Suku Kata'
    };
    el.gameModeTag.textContent = labels[mode];
    el.scoreValue.textContent = '0';

    showScreen('game');
    renderQuestion();
  }

  function renderProgressDots() {
    el.progressDots.innerHTML = '';
    for (let i = 0; i < state.questions.length; i++) {
      const dot = document.createElement('span');
      dot.className = 'prog-dot';
      if (state.results[i] === 'correct') dot.classList.add('correct');
      else if (state.results[i] === 'wrong') dot.classList.add('wrong');
      else if (i === state.currentIndex) dot.classList.add('current');
      el.progressDots.appendChild(dot);
    }
  }

  function renderPromptText(q) {
    if (state.audioOnly && !state.answered) {
      el.promptText.innerHTML = 'Dengarkan suara Bubu! <span class="prompt-highlight">🔊</span>';
    } else {
      el.promptText.innerHTML = q.promptHtml;
      const hl = el.promptText.querySelector('.prompt-highlight');
      if (hl) hl.textContent = formatDisplay(q.askedText);
    }
  }

  function renderStimulusText(q) {
    el.stimulusMain.classList.toggle('is-syllable', q.mode === 'syllables');
    if (state.caseMode === 'both') {
      el.stimulusMain.textContent = q.shownText.toUpperCase();
      el.stimulusSub.textContent = q.shownText.toLowerCase();
      el.stimulusSub.classList.remove('hidden');
    } else if (state.caseMode === 'upper') {
      el.stimulusMain.textContent = q.shownText.toUpperCase();
      el.stimulusSub.classList.add('hidden');
    } else {
      el.stimulusMain.textContent = q.shownText.toLowerCase();
      el.stimulusSub.classList.add('hidden');
    }
  }

  function resetSwipeCardVisual() {
    el.swipeCard.style.transform = '';
    el.swipeCard.classList.remove('dragging', 'is-correct', 'is-wrong');
    el.stampBenar.style.opacity = '0';
    el.stampSalah.style.opacity = '0';
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.answered = false;
    renderProgressDots();
    el.questionCounter.textContent = `${state.currentIndex + 1} / ${state.questions.length}`;
    renderPromptText(q);

    if (q.mode === 'words') {
      el.wordVisual.classList.remove('hidden');
      el.wordEmoji.textContent = q.emoji;
      el.wordCaption.textContent = q.word;
    } else {
      el.wordVisual.classList.add('hidden');
    }

    resetSwipeCardVisual();
    renderStimulusText(q);
    el.gameOwl.classList.remove('happy', 'encourage');

    // Swap bottom thumb zone back to Benar/Salah buttons
    el.answerActions.classList.remove('hidden');
    el.feedbackSheet.classList.add('hidden');
    el.feedbackSheet.classList.remove('correct', 'wrong');
    el.swipeHint.classList.remove('hidden');

    // Speak synchronously inside the user tap gesture (required by mobile Safari/Chrome)
    speakIndonesian(q.promptSpeech);
  }

  function handleAnswer(guessedTrue) {
    if (state.answered) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;

    unlockMobileAudio();
    state.answered = true;
    renderPromptText(q);
    resetSwipeCardVisual();

    const ok = guessedTrue === q.isTrue;
    el.answerActions.classList.add('hidden');
    el.swipeHint.classList.add('hidden');

    if (ok) {
      state.score += 1;
      state.results[state.currentIndex] = 'correct';
      el.scoreValue.textContent = String(state.score);
      el.swipeCard.classList.add('is-correct');
      el.gameOwl.classList.add('happy');

      const p = pickRandom(PRAISE);
      const detail = q.isTrue ? q.explainTrue : q.explainFalse;
      el.feedbackIcon.textContent = '🎉';
      el.feedbackTitle.textContent = p;
      el.feedbackDetail.textContent = detail;
      el.feedbackSheet.classList.add('correct');
      el.feedbackSheet.classList.remove('hidden');

      playCorrect();
      launchConfetti(42);
      speakIndonesian(`${p} ${detail}`);
    } else {
      state.results[state.currentIndex] = 'wrong';
      el.swipeCard.classList.add('is-wrong');
      el.gameOwl.classList.add('encourage');

      el.feedbackIcon.textContent = '🦉';
      el.feedbackTitle.textContent = 'Yuk belajar bersama!';
      el.feedbackDetail.textContent = q.explainWrongGuess;
      el.feedbackSheet.classList.add('wrong');
      el.feedbackSheet.classList.remove('hidden');

      playWrong();
      speakIndonesian(`Belum tepat, tidak apa-apa! ${q.explainWrongGuess}`);
    }

    renderProgressDots();
    const isLast = state.currentIndex === state.questions.length - 1;
    el.btnNext.querySelector('span:first-child').textContent = isLast ? 'Lihat Hasil ⭐' : 'Soal Berikutnya';
  }

  function nextQuestion() {
    unlockMobileAudio();
    playClick();
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      showResultScreen();
    }
  }

  function showResultScreen() {
    showScreen('result');
    const total = state.questions.length;
    const c = state.score;
    const stars = c >= 9 ? 3 : c >= 6 ? 2 : 1;

    el.resultStars.innerHTML = [0, 1, 2]
      .map((i) => `<span class="star-big${i >= stars ? ' dim' : ''}">⭐</span>`)
      .join('');

    const title = c === total ? 'Sempurna! Juara Membaca!' : c >= 7 ? 'Hebat Sekali!' : 'Bagus! Ayo Latihan Lagi!';
    el.resultTitle.textContent = title;
    el.resultSubtitle.textContent = `Kamu menjawab ${c} dari ${total} soal dengan benar!`;
    el.statCorrect.textContent = `${c} / ${total}`;
    el.statStars.textContent = `⭐ ${c}`;

    playFanfare();
    launchConfetti(90);
    speakIndonesian(`${title} Kamu berhasil menjawab ${c} dari ${total} soal dengan benar!`);
  }

  // --- Touch / Pointer Swipe Gestures on the Letter Card ---
  function initSwipeGestures() {
    let startX = 0;
    let deltaX = 0;
    let dragging = false;
    const THRESHOLD = 68;

    const onStart = (clientX) => {
      if (state.screen !== 'game' || state.answered) return;
      dragging = true;
      startX = clientX;
      deltaX = 0;
      el.swipeCard.classList.add('dragging');
    };

    const onMove = (clientX) => {
      if (!dragging || state.answered) return;
      deltaX = clientX - startX;
      const clamped = Math.max(-130, Math.min(130, deltaX));
      const rotate = clamped * 0.09;
      el.swipeCard.style.transform = `translateX(${clamped}px) rotate(${rotate}deg)`;

      const ratio = Math.min(1, Math.abs(deltaX) / THRESHOLD);
      if (deltaX > 12) {
        el.stampBenar.style.opacity = String(ratio);
        el.stampSalah.style.opacity = '0';
      } else if (deltaX < -12) {
        el.stampSalah.style.opacity = String(ratio);
        el.stampBenar.style.opacity = '0';
      } else {
        el.stampBenar.style.opacity = '0';
        el.stampSalah.style.opacity = '0';
      }
    };

    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      el.swipeCard.classList.remove('dragging');

      if (!state.answered && Math.abs(deltaX) >= THRESHOLD) {
        handleAnswer(deltaX > 0);
      } else {
        el.swipeCard.style.transform = '';
        el.stampBenar.style.opacity = '0';
        el.stampSalah.style.opacity = '0';
      }
      deltaX = 0;
    };

    el.swipeCard.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) onStart(e.touches[0].clientX);
    }, { passive: true });
    el.swipeCard.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1) onMove(e.touches[0].clientX);
    }, { passive: true });
    el.swipeCard.addEventListener('touchend', onEnd);
    el.swipeCard.addEventListener('touchcancel', onEnd);

    // Also support mouse drag for desktop testing
    el.swipeCard.addEventListener('mousedown', (e) => onStart(e.clientX));
    window.addEventListener('mousemove', (e) => { if (dragging) onMove(e.clientX); });
    window.addEventListener('mouseup', onEnd);
  }

  // --- Learn Mode (Papan Suara A-Z) ---
  let currentLearn = ALPHABET[0];

  function renderAlphabetBoard() {
    el.alphabetGrid.innerHTML = '';
    ALPHABET.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'alpha-key';
      btn.dataset.letter = item.letter;
      btn.setAttribute('role', 'listitem');
      btn.innerHTML = `
        <span class="alpha-key-upper">${item.letter}</span>
        <span class="alpha-key-lower">${item.letter.toLowerCase()}</span>
      `;
      btn.addEventListener('click', () => {
        unlockMobileAudio();
        selectLearnLetter(item, true);
      });
      el.alphabetGrid.appendChild(btn);
    });
    selectLearnLetter(ALPHABET[0], false);
  }

  function selectLearnLetter(item, shouldSpeak) {
    currentLearn = item;
    if (shouldSpeak) playClick();
    el.spotlightLetter.textContent = `${item.letter}${item.letter.toLowerCase()}`;
    el.spotlightEmoji.textContent = item.emoji;
    el.spotlightWord.innerHTML = `<strong>${item.word[0]}</strong>${item.word.slice(1)}`;
    el.spotlightPhonetic.textContent = `Dibaca "${item.phonetic}" · ${item.letter} untuk ${item.word}`;

    el.alphabetGrid.querySelectorAll('.alpha-key').forEach((node) => {
      node.classList.toggle('active-letter', node.dataset.letter === item.letter);
    });

    if (shouldSpeak) {
      speakIndonesian(`Huruf ${item.phonetic}. ${item.phonetic} untuk ${item.word}!`);
    }
  }

  // --- Confetti ---
  let pieces = [];
  let rafId = null;

  function launchConfetti(count = 45) {
    const cv = el.confettiCanvas;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    const colors = ['#FFA434', '#2EBD6B', '#F25C54', '#3798E0', '#FFD166', '#FF8FAB'];
    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * cv.width,
        y: -20 - Math.random() * 120,
        w: 8 + Math.random() * 7,
        h: 6 + Math.random() * 7,
        vx: (Math.random() - 0.5) * 4,
        vy: 3 + Math.random() * 4.2,
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 0.2,
        color: pickRandom(colors),
        life: 1
      });
    }
    if (!rafId) {
      const tick = () => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        pieces.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.08;
          p.rot += p.vrot;
          if (p.y > cv.height * 0.78) p.life -= 0.03;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });
        pieces = pieces.filter((p) => p.life > 0 && p.y < cv.height + 30);
        if (pieces.length) rafId = requestAnimationFrame(tick);
        else {
          ctx.clearRect(0, 0, cv.width, cv.height);
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(tick);
    }
  }

  // --- PWA Install & Service Worker ---
  function initPwa() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstall = e;
      el.btnInstallPwa.classList.remove('hidden');
    });

    el.btnInstallPwa.addEventListener('click', async () => {
      if (!state.deferredInstall) return;
      playClick();
      state.deferredInstall.prompt();
      try {
        await state.deferredInstall.userChoice;
      } catch (_) {}
      state.deferredInstall = null;
      el.btnInstallPwa.classList.add('hidden');
    });
  }

  // --- Events ---
  function bindEvents() {
    document.addEventListener('pointerdown', unlockMobileAudio, { once: true });

    el.btnHome.addEventListener('click', () => { playClick(); showScreen('home'); });
    el.btnQuickStart.addEventListener('click', () => startGame('letters'));

    if (el.btnTestAudio) {
      el.btnTestAudio.addEventListener('click', () => {
        unlockMobileAudio();
        state.voiceEnabled = true;
        state.sfxEnabled = true;
        el.btnVoiceToggle.classList.add('active');
        el.btnSfxToggle.classList.add('active');
        el.btnVoiceToggle.setAttribute('aria-pressed', 'true');
        el.btnSfxToggle.setAttribute('aria-pressed', 'true');

        playCorrect();
        showAudioStatus('🔊 Memutar suara uji coba...', '');

        speakIndonesian('Halo! Ini suara Bubu. Ayo belajar membaca!', {
          onStarted: () => {
            showAudioStatus('✅ Suara bicara & efek musik aktif!', 'ok');
          },
          onFailed: () => {
            showAudioStatus(
              '🎵 Efek musik aktif, tetapi suara bicara (TTS) tidak tersedia di browser/pratinjau ini. Buka langsung di Chrome Android / Safari iOS dan naikkan volume media HP.',
              'warn'
            );
          }
        });
      });
    }

    el.modeButtons.forEach((btn) => btn.addEventListener('click', () => startGame(btn.dataset.mode)));
    el.btnOpenLearn.addEventListener('click', () => { playClick(); showScreen('learn'); });
    el.btnBackMenu.addEventListener('click', () => { playClick(); showScreen('home'); });

    el.navTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        if (target === 'home') { playClick(); showScreen('home'); }
        else if (target === 'learn') { playClick(); showScreen('learn'); }
        else if (target === 'play') startGame(state.mode || 'letters');
      });
    });

    el.btnCaseToggle.addEventListener('click', () => {
      playClick();
      const order = ['both', 'upper', 'lower'];
      const labels = { both: 'Aa', upper: 'ABC', lower: 'abc' };
      state.caseMode = order[(order.indexOf(state.caseMode) + 1) % 3];
      el.caseLabel.textContent = labels[state.caseMode];
      if (state.screen === 'game') {
        const q = state.questions[state.currentIndex];
        if (q) { renderStimulusText(q); renderPromptText(q); }
      }
    });

    el.btnVoiceToggle.addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      el.btnVoiceToggle.classList.toggle('active', state.voiceEnabled);
      el.btnVoiceToggle.setAttribute('aria-pressed', String(state.voiceEnabled));
      if (!state.voiceEnabled) stopSpeaking();
      else { playClick(); speakIndonesian('Suara aktif!'); }
    });

    el.btnSfxToggle.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      el.btnSfxToggle.classList.toggle('active', state.sfxEnabled);
      el.btnSfxToggle.setAttribute('aria-pressed', String(state.sfxEnabled));
      if (state.sfxEnabled) playClick();
    });

    el.btnAudioOnly.addEventListener('click', () => {
      playClick();
      state.audioOnly = !state.audioOnly;
      el.btnAudioOnly.classList.toggle('active', state.audioOnly);
      el.btnAudioOnly.setAttribute('aria-pressed', String(state.audioOnly));
      if (state.screen === 'game') {
        const q = state.questions[state.currentIndex];
        if (q) {
          renderPromptText(q);
          if (state.audioOnly) speakIndonesian(q.promptSpeech);
        }
      }
    });

    el.btnSpeakAgain.addEventListener('click', () => {
      playClick();
      const q = state.questions[state.currentIndex];
      if (q) speakIndonesian(q.promptSpeech);
    });

    el.stimulusTile.addEventListener('click', () => {
      playClick();
      const q = state.questions[state.currentIndex];
      if (q) speakIndonesian(state.answered ? q.tileSpeech : q.promptSpeech);
    });

    el.btnTrue.addEventListener('click', () => handleAnswer(true));
    el.btnFalse.addEventListener('click', () => handleAnswer(false));
    el.btnNext.addEventListener('click', nextQuestion);
    el.btnPlayAgain.addEventListener('click', () => startGame(state.mode));
    el.btnChooseMode.addEventListener('click', () => { playClick(); showScreen('home'); });

    el.btnSpotlightSpeak.addEventListener('click', () => {
      unlockMobileAudio();
      playClick();
      speakIndonesian(`Huruf ${currentLearn.phonetic}. ${currentLearn.phonetic} untuk ${currentLearn.word}!`);
    });

    document.addEventListener('keydown', (e) => {
      if (state.screen !== 'game') return;
      const k = e.key.toLowerCase();
      if (k === ' ' || e.code === 'Space') {
        e.preventDefault();
        const q = state.questions[state.currentIndex];
        if (q) speakIndonesian(q.promptSpeech);
      } else if (!state.answered && (k === 'b' || k === 'arrowright')) handleAnswer(true);
      else if (!state.answered && (k === 's' || k === 'arrowleft')) handleAnswer(false);
      else if (state.answered && (k === 'enter' || k === 'n')) nextQuestion();
    });
  }

  initVoices();
  renderAlphabetBoard();
  initSwipeGestures();
  initPwa();
  bindEvents();
})();
