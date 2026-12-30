/* =========================================================
   Calistung TK — Mobile-First PWA Logic
   Membaca (Level 1-4), Berhitung (Level 5-7), Menulis (Level 8),
   Papan Suara A-Z & 1-20, Indonesian Web Speech + Web Audio SFX.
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
    { letter: 'A', word: 'Apel', syllables: 'A · pel', emoji: '🍎', decoys: ['Bola', 'Atap', 'Ikan'] },
    { letter: 'B', word: 'Bola', syllables: 'Bo · la', emoji: '⚽', decoys: ['Balon', 'Baju', 'Roda'] },
    { letter: 'B', word: 'Balon', syllables: 'Ba · lon', emoji: '🎈', decoys: ['Bola', 'Bebek', 'Topi'] },
    { letter: 'B', word: 'Bebek', syllables: 'Be · bek', emoji: '🦆', decoys: ['Bola', 'Ikan', 'Sapi'] },
    { letter: 'C', word: 'Ceri', syllables: 'Ce · ri', emoji: '🍒', decoys: ['Jeruk', 'Apel', 'Sapi'] },
    { letter: 'D', word: 'Domba', syllables: 'Dom · ba', emoji: '🐑', decoys: ['Sapi', 'Gajah', 'Bola'] },
    { letter: 'G', word: 'Gajah', syllables: 'Ga · jah', emoji: '🐘', decoys: ['Sapi', 'Domba', 'Rumah'] },
    { letter: 'I', word: 'Ikan', syllables: 'I · kan', emoji: '🐟', decoys: ['Apel', 'Ular', 'Bebek'] },
    { letter: 'J', word: 'Jeruk', syllables: 'Je · ruk', emoji: '🍊', decoys: ['Apel', 'Ceri', 'Nanas'] },
    { letter: 'K', word: 'Kucing', syllables: 'Ku · cing', emoji: '🐱', decoys: ['Sapi', 'Gajah', 'Bebek'] },
    { letter: 'L', word: 'Lebah', syllables: 'Le · bah', emoji: '🐝', decoys: ['Rumah', 'Ikan', 'Ular'] },
    { letter: 'M', word: 'Mobil', syllables: 'Mo · bil', emoji: '🚗', decoys: ['Bola', 'Rumah', 'Topi'] },
    { letter: 'N', word: 'Nanas', syllables: 'Na · nas', emoji: '🍍', decoys: ['Apel', 'Pisang', 'Jeruk'] },
    { letter: 'P', word: 'Pisang', syllables: 'Pi · sang', emoji: '🍌', decoys: ['Apel', 'Nanas', 'Payung'] },
    { letter: 'P', word: 'Payung', syllables: 'Pa · yung', emoji: '☂️', decoys: ['Pisang', 'Topi', 'Balon'] },
    { letter: 'R', word: 'Rumah', syllables: 'Ru · mah', emoji: '🏠', decoys: ['Mobil', 'Bola', 'Topi'] },
    { letter: 'S', word: 'Sapi', syllables: 'Sa · pi', emoji: '🐄', decoys: ['Domba', 'Kucing', 'Bola'] },
    { letter: 'T', word: 'Topi', syllables: 'To · pi', emoji: '🎩', decoys: ['Bola', 'Sapi', 'Payung'] },
    { letter: 'U', word: 'Ular', syllables: 'U · lar', emoji: '🐍', decoys: ['Ikan', 'Lebah', 'Gajah'] },
    { letter: 'W', word: 'Wortel', syllables: 'Wor · tel', emoji: '🥕', decoys: ['Apel', 'Pisang', 'Nanas'] }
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

  const NUMBERS_ID = [
    { num: 1, name: 'Satu', emoji: '⭐' },
    { num: 2, name: 'Dua', emoji: '🍎' },
    { num: 3, name: 'Tiga', emoji: '🎈' },
    { num: 4, name: 'Empat', emoji: '🦆' },
    { num: 5, name: 'Lima', emoji: '🌸' },
    { num: 6, name: 'Enam', emoji: '🍓' },
    { num: 7, name: 'Tujuh', emoji: '🐟' },
    { num: 8, name: 'Delapan', emoji: '🍊' },
    { num: 9, name: 'Sembilan', emoji: '🦋' },
    { num: 10, name: 'Sepuluh', emoji: '⚽' },
    { num: 11, name: 'Sebelas', emoji: '🌟' },
    { num: 12, name: 'Dua Belas', emoji: '🍒' },
    { num: 13, name: 'Tiga Belas', emoji: '🍌' },
    { num: 14, name: 'Empat Belas', emoji: '🥕' },
    { num: 15, name: 'Lima Belas', emoji: '🎈' },
    { num: 16, name: 'Enam Belas', emoji: '🍎' },
    { num: 17, name: 'Tujuh Belas', emoji: '⭐' },
    { num: 18, name: 'Delapan Belas', emoji: '🐝' },
    { num: 19, name: 'Sembilan Belas', emoji: '🌸' },
    { num: 20, name: 'Dua Puluh', emoji: '🎉' }
  ];

  const COUNT_THEMES = [
    { name: 'Apel', emoji: '🍎' },
    { name: 'Bintang', emoji: '⭐' },
    { name: 'Bola', emoji: '⚽' },
    { name: 'Balon', emoji: '🎈' },
    { name: 'Bebek', emoji: '🦆' },
    { name: 'Ikan', emoji: '🐟' },
    { name: 'Bunga', emoji: '🌸' },
    { name: 'Stroberi', emoji: '🍓' },
    { name: 'Jeruk', emoji: '🍊' },
    { name: 'Kupu-kupu', emoji: '🦋' }
  ];

  const PRAISE = ['Hebat sekali!', 'Pintar!', 'Keren banget!', 'Wah, betul!', 'Bagus sekali!'];
  const ROUND_LENGTH = 10;

  const state = {
    screen: 'home',
    mode: 'letters', // letters | words | syllables | readwords | numbers | counting | math
    caseMode: 'both',
    voiceEnabled: true,
    sfxEnabled: true,
    audioOnly: false,
    learnTab: 'letters', // letters | numbers
    writeSet: 'upper', // upper | lower | numbers
    writeIndex: 0,
    writeColor: '#E87A35',
    writeStrokePoints: 0,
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
      learn: $('screen-learn'),
      write: $('screen-write'),
      color: $('screen-color'),
      avatar: $('screen-avatar'),
      hijaiyah: $('screen-hijaiyah'),
      wordbuilder: $('screen-wordbuilder'),
      recap: $('screen-recap')
    },
    bottomNav: $('bottom-nav'),
    navTabs: document.querySelectorAll('.nav-tab'),
    catChips: document.querySelectorAll('.cat-chip'),
    levelGroups: document.querySelectorAll('.level-group'),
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
    btnOpenWrite: $('btn-open-write'),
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
    visualObjects: $('visual-objects'),
    stimulusTile: $('stimulus-tile'),
    stimulusMain: $('stimulus-main'),
    stimulusSub: $('stimulus-sub'),
    stimulusHelper: $('stimulus-helper'),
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

    btnLearnLetters: $('btn-learn-letters'),
    btnLearnNumbers: $('btn-learn-numbers'),
    btnLearnHijaiyah: $('btn-learn-hijaiyah'),
    spotlightLetter: $('spotlight-letter'),
    spotlightEmoji: $('spotlight-emoji'),
    spotlightWord: $('spotlight-word'),
    spotlightPhonetic: $('spotlight-phonetic'),
    btnSpotlightSpeak: $('btn-spotlight-speak'),
    alphabetGrid: $('alphabet-grid'),

    btnWriteBack: $('btn-write-back'),
    writeSetButtons: document.querySelectorAll('[data-write-set]'),
    btnWriteSpeak: $('btn-write-speak'),
    writeTitle: $('write-title'),
    writeCounter: $('write-counter'),
    canvasFrame: $('canvas-frame'),
    writeCanvas: $('write-canvas'),
    writeToast: $('write-toast'),
    crayonDots: document.querySelectorAll('.crayon-dot'),
    btnWritePrev: $('btn-write-prev'),
    btnWriteNext: $('btn-write-next'),
    btnWriteClear: $('btn-write-clear'),
    btnWriteCheck: $('btn-write-check'),

    confettiCanvas: $('confetti-canvas')
  };

  // --- Haptic Vibration ---
  function vibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) {}
  }

  // --- Web Audio API SFX + Mobile Unlock ---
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
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (!state.audioUnlocked) {
        try {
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
      try { window.speechSynthesis.getVoices(); } catch (_) {}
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
      ctx.resume().then(() => scheduleTone(ctx, freq, duration, type, offset, peak)).catch(() => {});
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

  // --- Dual-Engine Indonesian Voice System (Google MP3 via /api/tts + Browser TTS Fallback) ---
  // Single persistent HTML5 <audio> element works reliably on Android Tablets, Samsung Tab, and iPad Safari
  const ttsAudio = new Audio();
  ttsAudio.preload = 'auto';
  ttsAudio.playsInline = true;

  const activeUtterances = [];
  let speakDelayTimer = null;
  let currentSpeakToken = 0;
  const TTS_API_BASE = location.hostname.endsWith('github.io')
    ? 'https://tebak-huruf-tk-869153583061.asia-south1.run.app'
    : '';
  let serverTtsSupported = location.protocol.startsWith('http');

  function cleanSpeechText(raw) {
    return String(raw || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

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
    currentSpeakToken += 1;
    if (speakDelayTimer) { clearTimeout(speakDelayTimer); speakDelayTimer = null; }
    try {
      ttsAudio.onplaying = null;
      ttsAudio.onended = null;
      ttsAudio.onerror = null;
      ttsAudio.pause();
    } catch (_) {}
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    el.btnSpeakAgain.classList.remove('speaking');
  }

  function speakWithBrowserTTS(cleanText, options, token, allowDefaultFallback = true) {
    const { onStarted, onFailed } = options;
    if (token !== currentSpeakToken) return;
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      if (onFailed) onFailed('unsupported');
      return;
    }

    const synth = window.speechSynthesis;
    if (speakDelayTimer) { clearTimeout(speakDelayTimer); speakDelayTimer = null; }

    const doSpeak = (useSystemDefault = false) => {
      if (token !== currentSpeakToken) return;
      try {
        if (synth.paused) synth.resume();
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = 'id-ID';
        utter.rate = 0.88;
        utter.pitch = 1.08;
        utter.volume = 1;

        const idVoice = pickIndonesianVoice();
        if (!useSystemDefault && idVoice) {
          state.activeVoice = idVoice;
          utter.voice = idVoice;
          utter.lang = idVoice.lang || 'id-ID';
        } else if (useSystemDefault) {
          const allVoices = synth.getVoices() || [];
          const fallbackVoice = allVoices.find((v) => v.default) || allVoices[0];
          if (fallbackVoice) {
            utter.voice = fallbackVoice;
            utter.lang = fallbackVoice.lang;
          }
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
          if (token !== currentSpeakToken) return;
          started = true;
          if (watchdog) { clearTimeout(watchdog); watchdog = null; }
          el.btnSpeakAgain.classList.add('speaking');
          if (onStarted) onStarted('browser-tts');
        };

        utter.onend = cleanup;
        utter.onerror = (evt) => {
          cleanup();
          if (token !== currentSpeakToken) return;
          if (!started && evt && evt.error !== 'interrupted' && evt.error !== 'canceled') {
            // On tablets missing Indonesian TTS pack, retry once with default device voice
            if (!useSystemDefault && allowDefaultFallback && (evt.error === 'language-unavailable' || evt.error === 'voice-unavailable')) {
              doSpeak(true);
              return;
            }
            if (onFailed) onFailed(evt.error || 'error');
          }
        };

        activeUtterances.push(utter);
        synth.speak(utter);

        if (onFailed) {
          watchdog = setTimeout(() => {
            if (token === currentSpeakToken && !started && !synth.speaking) {
              cleanup();
              onFailed('silent');
            }
          }, 1400);
        }
      } catch (_) {
        if (onFailed) onFailed('exception');
      }
    };

    if (synth.speaking || synth.pending) {
      try { synth.cancel(); } catch (_) {}
      speakDelayTimer = setTimeout(() => { speakDelayTimer = null; doSpeak(false); }, 65);
    } else {
      doSpeak(false);
    }
  }

  function speakIndonesian(text, options = {}) {
    const { onStarted, onFailed } = options;
    if (!state.voiceEnabled) return;
    const cleanText = cleanSpeechText(text);
    if (!cleanText) return;

    const token = ++currentSpeakToken;
    if (speakDelayTimer) { clearTimeout(speakDelayTimer); speakDelayTimer = null; }
    if ('speechSynthesis' in window) {
      try { if (window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel(); } catch (_) {}
    }

    // Engine 1: Play real Google Indonesian MP3 via /api/tts (100% reliable on Android Tablets & iPads)
    if (serverTtsSupported && navigator.onLine !== false) {
      let started = false;
      let fellBack = false;

      const triggerFallback = () => {
        if (fellBack || started || token !== currentSpeakToken) return;
        fellBack = true;
        ttsAudio.onplaying = null;
        ttsAudio.onended = null;
        ttsAudio.onerror = null;
        el.btnSpeakAgain.classList.remove('speaking');
        speakWithBrowserTTS(cleanText, options, token);
      };

      try {
        ttsAudio.pause();
        ttsAudio.onplaying = () => {
          if (token !== currentSpeakToken) return;
          started = true;
          el.btnSpeakAgain.classList.add('speaking');
          if (onStarted) onStarted('google-mp3');
        };
        ttsAudio.onended = () => {
          if (token === currentSpeakToken) el.btnSpeakAgain.classList.remove('speaking');
        };
        ttsAudio.onerror = () => {
          triggerFallback();
        };

        ttsAudio.src = `${TTS_API_BASE}/api/tts?text=${encodeURIComponent(cleanText)}`;
        ttsAudio.playbackRate = 0.96;
        const p = ttsAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => triggerFallback());
        }
        return;
      } catch (_) {
        triggerFallback();
        return;
      }
    }

    // Engine 2: Browser Web Speech API fallback (for offline PWA or static GitHub Pages)
    speakWithBrowserTTS(cleanText, options, token);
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
  const getNumName = (n) => {
    if (n === 0) return 'Nol';
    const found = NUMBERS_ID.find((x) => x.num === n);
    return found ? found.name : String(n);
  };
  const formatDisplay = (txt) => (state.caseMode === 'lower' ? txt.toLowerCase() : txt.toUpperCase());

  // --- Question Generation (All 7 Quiz Levels!) ---
  function buildQuestions(mode) {
    const truths = shuffle([true, true, true, true, true, false, false, false, false, false]);

    // Level 1: Tebak Huruf A-Z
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

    // Level 2: Huruf Awal Kata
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

    // Level 3: Tebak Suku Kata
    if (mode === 'syllables') {
      return shuffle(SYLLABLES).slice(0, ROUND_LENGTH).map((t, idx) => {
        const isTrue = truths[idx];
        const shown = isTrue ? t.text : pickRandom(t.decoys);
        const sObj = SYLLABLES.find((s) => s.text === shown) || {
          text: shown, read: shown.toLowerCase(),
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

    // Level 4: Baca Kata Utuh (Picture + Full Word)
    if (mode === 'readwords') {
      return shuffle(WORD_ITEMS).slice(0, ROUND_LENGTH).map((item, idx) => {
        const isTrue = truths[idx];
        const shownWord = isTrue ? item.word : pickRandom(item.decoys);
        const shownItem = WORD_ITEMS.find((w) => w.word.toLowerCase() === shownWord.toLowerCase());
        const shownSyllables = shownItem ? shownItem.syllables : shownWord;
        return {
          mode, isTrue, emoji: item.emoji, word: item.word,
          askedText: shownWord.toUpperCase(),
          shownText: shownWord.toUpperCase(),
          helperText: shownSyllables,
          promptHtml: `Apakah gambar ini <span class="prompt-highlight">${formatDisplay(shownWord)}</span> ?`,
          promptSpeech: `Apakah gambar ini dibaca ${shownWord}?`,
          tileSpeech: `Ini gambar ${item.word}.`,
          explainTrue: `Ini gambar ${item.word} (${item.syllables})!`,
          explainFalse: `Ini bukan ${shownWord}, gambar ini adalah ${item.word}!`,
          explainWrongGuess: isTrue
            ? `Sebenarnya ini BENAR gambar ${item.word} ya!`
            : `Sebenarnya ini SALAH, gambar ini adalah ${item.word}, bukan ${shownWord}.`
        };
      });
    }

    // Level 5: Kenal Angka 1-20
    if (mode === 'numbers') {
      return shuffle(NUMBERS_ID).slice(0, ROUND_LENGTH).map((t, idx) => {
        const isTrue = truths[idx];
        let shownNum = t.num;
        if (!isTrue) {
          const offsets = [-3, -2, -1, 1, 2, 3].map((d) => t.num + d).filter((n) => n >= 1 && n <= 20 && n !== t.num);
          shownNum = pickRandom(offsets);
        }
        const shownName = getNumName(shownNum);
        return {
          mode, isTrue,
          askedText: String(t.num),
          shownText: String(shownNum),
          dotCount: shownNum <= 10 ? shownNum : 0,
          promptHtml: `Apakah ini angka <span class="prompt-highlight">${t.num}</span> (${t.name}) ?`,
          promptSpeech: `Apakah ini angka ${t.name}?`,
          tileSpeech: `Ini angka ${shownName}.`,
          explainTrue: `Ini memang angka ${shownNum}, dibaca ${shownName}!`,
          explainFalse: `Ini bukan angka ${t.num}, tapi angka ${shownNum} (${shownName})!`,
          explainWrongGuess: isTrue
            ? `Sebenarnya ini BENAR angka ${t.num} (${t.name}) ya!`
            : `Sebenarnya ini SALAH, ini adalah angka ${shownNum} (${shownName}).`
        };
      });
    }

    // Level 6: Hitung Gambar (1-10)
    if (mode === 'counting') {
      const counts = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const themes = shuffle(COUNT_THEMES);
      return counts.map((actualCount, idx) => {
        const theme = themes[idx % themes.length];
        const isTrue = truths[idx];
        let claimedCount = actualCount;
        if (!isTrue) {
          const candidates = [actualCount - 2, actualCount - 1, actualCount + 1, actualCount + 2]
            .filter((n) => n >= 1 && n <= 10 && n !== actualCount);
          claimedCount = pickRandom(candidates);
        }
        return {
          mode, isTrue,
          emoji: theme.emoji,
          themeName: theme.name,
          actualCount,
          askedText: String(claimedCount),
          shownText: `= ${claimedCount} ?`,
          promptHtml: `Apakah jumlah <strong>${theme.name}</strong> ada <span class="prompt-highlight">${claimedCount}</span> ?`,
          promptSpeech: `Ayo hitung! Apakah jumlah ${theme.name} ada ${getNumName(claimedCount)}?`,
          tileSpeech: `Jumlah ${theme.name} ada ${getNumName(actualCount)}.`,
          explainTrue: `Jumlah ${theme.name} memang ada ${actualCount} (${getNumName(actualCount)})!`,
          explainFalse: `Jumlah ${theme.name} bukan ${claimedCount}, tapi ada ${actualCount} (${getNumName(actualCount)})!`,
          explainWrongGuess: isTrue
            ? `Kalau dihitung, ${theme.name} memang ada ${actualCount} ya!`
            : `Kalau dihitung, ${theme.name} ada ${actualCount} (${getNumName(actualCount)}), bukan ${claimedCount}.`
        };
      });
    }

    // Level 7: Tambah & Kurang TK (1-10)
    const mathThemes = shuffle(COUNT_THEMES);
    return truths.map((isTrue, idx) => {
      const isAdd = idx % 2 === 0;
      const theme = mathThemes[idx % mathThemes.length];
      let a, b, answer, opSymbol, opWord;

      if (isAdd) {
        a = 1 + Math.floor(Math.random() * 5); // 1..5
        b = 1 + Math.floor(Math.random() * (10 - a)); // sum <= 10
        if (b > 5) b = 1 + Math.floor(Math.random() * 4);
        answer = a + b;
        opSymbol = '+';
        opWord = 'ditambah';
      } else {
        a = 2 + Math.floor(Math.random() * 7); // 2..8
        b = 1 + Math.floor(Math.random() * (a - 1)); // result >= 1
        answer = a - b;
        opSymbol = '−';
        opWord = 'dikurangi';
      }

      let claimed = answer;
      if (!isTrue) {
        const decoys = [answer - 2, answer - 1, answer + 1, answer + 2]
          .filter((n) => n >= 1 && n <= 10 && n !== answer);
        claimed = pickRandom(decoys);
      }

      const eqText = `${a} ${opSymbol} ${b} = ${claimed}`;
      return {
        mode: 'math',
        isTrue,
        isAdd,
        a, b, answer,
        emoji: theme.emoji,
        askedText: String(claimed),
        shownText: eqText,
        promptHtml: `Apakah <strong>${a} ${opSymbol} ${b}</strong> sama dengan <span class="prompt-highlight">${claimed}</span> ?`,
        promptSpeech: `${getNumName(a)} ${opWord} ${getNumName(b)}, apakah sama dengan ${getNumName(claimed)}?`,
        tileSpeech: `${getNumName(a)} ${opWord} ${getNumName(b)} sama dengan ${getNumName(answer)}.`,
        explainTrue: `${a} ${opSymbol} ${b} = ${answer} (${getNumName(answer)})!`,
        explainFalse: `${a} ${opSymbol} ${b} hasilnya ${answer} (${getNumName(answer)}), bukan ${claimed}!`,
        explainWrongGuess: isTrue
          ? `${a} ${opSymbol} ${b} memang sama dengan ${answer} (${getNumName(answer)}) ya!`
          : `${a} ${opSymbol} ${b} hasilnya adalah ${answer} (${getNumName(answer)}), bukan ${claimed}.`
      };
    });
  }

  // --- Screen Navigation ---
  function showScreen(name) {
    stopSpeaking();
    state.screen = name;
    Object.entries(el.screens).forEach(([key, node]) => {
      node.classList.toggle('screen-active', key === name);
    });

    const isFullFit = name === 'game' || name === 'write' || name === 'color' || name === 'avatar' || name === 'hijaiyah' || name === 'wordbuilder';
    el.shell.classList.toggle('full-fit', isFullFit);
    el.bottomNav.classList.toggle('hidden', isFullFit);

    el.navTabs.forEach((tab) => {
      const t = tab.dataset.tab;
      const active = (name === 'home' && t === 'home')
        || (name === 'learn' && t === 'learn')
        || (name === 'write' && t === 'write')
        || (name === 'color' && t === 'color')
        || (name === 'avatar' && t === 'avatar')
        || ((name === 'game' || name === 'result') && t === 'play');
      tab.classList.toggle('active', active);
    });

    if (name === 'write') {
      requestAnimationFrame(() => resizeWriteCanvas());
    }
    if (!isFullFit) window.scrollTo({ top: 0, behavior: 'smooth' });

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'screen_view', {
        screen_name: name === 'game' ? `game_${state.mode || 'letters'}` : name
      });
    }
  }

  const MODE_META = {
    letters: { level: 1, title: 'Tebak Huruf A–Z', category: 'baca' },
    words: { level: 2, title: 'Huruf Awal Kata', category: 'baca' },
    syllables: { level: 3, title: 'Tebak Suku Kata', category: 'baca' },
    readwords: { level: 4, title: 'Baca Kata Utuh', category: 'baca' },
    numbers: { level: 5, title: 'Kenal Angka 1–20', category: 'hitung' },
    counting: { level: 6, title: 'Hitung Gambar (1–10)', category: 'hitung' },
    math: { level: 7, title: 'Tambah & Kurang TK', category: 'hitung' }
  };

  // --- Gameplay ---
  function startGame(mode) {
    const meta = MODE_META[mode] || { level: 1, title: 'Calistung', category: 'baca' };
    const run = () => {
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
        syllables: 'Level 3 · Suku Kata',
        readwords: 'Level 4 · Baca Kata',
        numbers: 'Level 5 · Angka 1–20',
        counting: 'Level 6 · Hitung Gambar',
        math: 'Level 7 · Tambah & Kurang'
      };
      el.gameModeTag.textContent = labels[mode] || 'Calistung';
      el.scoreValue.textContent = '0';

      showScreen('game');
      renderQuestion();
    };

    if (window.CalistungAuth && window.CalistungAuth.requireAuthForLevel) {
      window.CalistungAuth.requireAuthForLevel(meta.level, meta.title, run);
    } else {
      run();
    }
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
      if (hl && (q.mode === 'letters' || q.mode === 'words' || q.mode === 'syllables' || q.mode === 'readwords')) {
        hl.textContent = formatDisplay(q.askedText);
      }
    }
  }

  function renderStimulusVisuals(q) {
    // Reset all visual slots
    el.wordVisual.classList.add('hidden');
    el.wordVisual.classList.remove('emoji-only');
    el.wordCaption.classList.remove('hidden');
    el.visualObjects.classList.add('hidden');
    el.visualObjects.innerHTML = '';
    el.stimulusHelper.classList.add('hidden');
    el.stimulusHelper.innerHTML = '';
    el.stimulusMain.className = 'letter-main';
    el.stimulusSub.classList.add('hidden');

    if (q.mode === 'letters' || q.mode === 'words' || q.mode === 'syllables') {
      if (q.mode === 'words') {
        el.wordVisual.classList.remove('hidden');
        el.wordEmoji.textContent = q.emoji;
        el.wordCaption.textContent = q.word;
      }
      if (q.mode === 'syllables') el.stimulusMain.classList.add('is-syllable');

      if (state.caseMode === 'both') {
        el.stimulusMain.textContent = q.shownText.toUpperCase();
        el.stimulusSub.textContent = q.shownText.toLowerCase();
        el.stimulusSub.classList.remove('hidden');
      } else if (state.caseMode === 'upper') {
        el.stimulusMain.textContent = q.shownText.toUpperCase();
      } else {
        el.stimulusMain.textContent = q.shownText.toLowerCase();
      }
    } else if (q.mode === 'readwords') {
      el.wordVisual.classList.remove('hidden');
      el.wordVisual.classList.add('emoji-only');
      el.wordEmoji.textContent = q.emoji;
      el.wordCaption.classList.add('hidden');

      el.stimulusMain.classList.add('is-word');
      el.stimulusMain.textContent = formatDisplay(q.shownText);
      if (q.helperText) {
        el.stimulusHelper.textContent = q.helperText;
        el.stimulusHelper.classList.remove('hidden');
      }
    } else if (q.mode === 'numbers') {
      el.stimulusMain.textContent = q.shownText;
      if (q.dotCount > 0) {
        el.stimulusHelper.innerHTML = `<div class="dot-strip">${'<span class="count-dot"></span>'.repeat(q.dotCount)}</div>`;
        el.stimulusHelper.classList.remove('hidden');
      }
    } else if (q.mode === 'counting') {
      el.visualObjects.classList.remove('hidden');
      for (let i = 0; i < q.actualCount; i++) {
        const span = document.createElement('span');
        span.className = 'count-item';
        span.textContent = q.emoji;
        el.visualObjects.appendChild(span);
      }
      el.stimulusMain.classList.add('is-count-num');
      el.stimulusMain.textContent = q.shownText;
    } else if (q.mode === 'math') {
      el.visualObjects.classList.remove('hidden');
      if (q.isAdd) {
        for (let i = 0; i < q.a; i++) {
          const s = document.createElement('span');
          s.className = 'count-item';
          s.textContent = q.emoji;
          el.visualObjects.appendChild(s);
        }
        const plus = document.createElement('span');
        plus.className = 'math-op-badge';
        plus.textContent = '+';
        el.visualObjects.appendChild(plus);
        for (let i = 0; i < q.b; i++) {
          const s = document.createElement('span');
          s.className = 'count-item';
          s.textContent = q.emoji;
          el.visualObjects.appendChild(s);
        }
      } else {
        for (let i = 0; i < q.a; i++) {
          const s = document.createElement('span');
          s.className = 'count-item' + (i >= q.a - q.b ? ' crossed' : '');
          s.textContent = q.emoji;
          el.visualObjects.appendChild(s);
        }
      }
      el.stimulusMain.classList.add('is-math');
      el.stimulusMain.textContent = q.shownText;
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
    resetSwipeCardVisual();
    renderStimulusVisuals(q);
    el.gameOwl.classList.remove('happy', 'encourage');

    el.answerActions.classList.remove('hidden');
    el.feedbackSheet.classList.add('hidden');
    el.feedbackSheet.classList.remove('correct', 'wrong');
    el.swipeHint.classList.remove('hidden');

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

    const title = c === total ? 'Sempurna! Juara Calistung!' : c >= 7 ? 'Hebat Sekali!' : 'Bagus! Ayo Latihan Lagi!';
    el.resultTitle.textContent = title;
    el.resultSubtitle.textContent = `Kamu menjawab ${c} dari ${total} soal dengan benar!`;
    el.statCorrect.textContent = `${c} / ${total}`;
    el.statStars.textContent = `⭐ ${c}`;

    playFanfare();
    launchConfetti(90);
    speakIndonesian(`${title} Kamu berhasil menjawab ${c} dari ${total} soal dengan benar!`);

    if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
      const meta = MODE_META[state.mode] || { level: 1, title: 'Calistung', category: 'baca' };
      window.CalistungAuth.recordActivity({
        level: meta.level,
        mode: state.mode,
        title: meta.title,
        category: meta.category,
        score: c,
        total,
        stars: c,
        summary: `Menjawab ${c} dari ${total} soal dengan benar`
      });
    }
  }

  // --- Swipe Gestures ---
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
      el.swipeCard.style.transform = `translateX(${clamped}px) rotate(${clamped * 0.09}deg)`;
      const ratio = Math.min(1, Math.abs(deltaX) / THRESHOLD);
      el.stampBenar.style.opacity = deltaX > 12 ? String(ratio) : '0';
      el.stampSalah.style.opacity = deltaX < -12 ? String(ratio) : '0';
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

    el.swipeCard.addEventListener('touchstart', (e) => { if (e.touches.length === 1) onStart(e.touches[0].clientX); }, { passive: true });
    el.swipeCard.addEventListener('touchmove', (e) => { if (e.touches.length === 1) onMove(e.touches[0].clientX); }, { passive: true });
    el.swipeCard.addEventListener('touchend', onEnd);
    el.swipeCard.addEventListener('touchcancel', onEnd);
    el.swipeCard.addEventListener('mousedown', (e) => onStart(e.clientX));
    window.addEventListener('mousemove', (e) => { if (dragging) onMove(e.clientX); });
    window.addEventListener('mouseup', onEnd);
  }

  // --- Learn Screen (Papan Suara A-Z & 1-20) ---
  let currentLearnSpeech = 'Huruf a. a untuk Apel!';

  function renderLearnBoard() {
    el.alphabetGrid.innerHTML = '';
    el.alphabetGrid.removeAttribute('dir');
    el.spotlightLetter.classList.remove('is-arabic');
    el.btnLearnLetters.classList.toggle('active', state.learnTab === 'letters');
    el.btnLearnNumbers.classList.toggle('active', state.learnTab === 'numbers');
    if (el.btnLearnHijaiyah) el.btnLearnHijaiyah.classList.toggle('active', state.learnTab === 'hijaiyah');
    el.btnLearnLetters.setAttribute('aria-selected', String(state.learnTab === 'letters'));
    el.btnLearnNumbers.setAttribute('aria-selected', String(state.learnTab === 'numbers'));
    if (el.btnLearnHijaiyah) el.btnLearnHijaiyah.setAttribute('aria-selected', String(state.learnTab === 'hijaiyah'));

    if (state.learnTab === 'letters') {
      ALPHABET.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'alpha-key';
        btn.dataset.key = item.letter;
        btn.setAttribute('role', 'listitem');
        btn.innerHTML = `<span class="alpha-key-upper">${item.letter}</span><span class="alpha-key-lower">${item.letter.toLowerCase()}</span>`;
        btn.addEventListener('click', () => { unlockMobileAudio(); selectLearnLetter(item, true); });
        el.alphabetGrid.appendChild(btn);
      });
      selectLearnLetter(ALPHABET[0], false);
    } else if (state.learnTab === 'numbers') {
      NUMBERS_ID.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'alpha-key';
        btn.dataset.key = String(item.num);
        btn.setAttribute('role', 'listitem');
        btn.innerHTML = `<span class="alpha-key-upper">${item.num}</span><span class="alpha-key-lower">${item.name}</span>`;
        btn.addEventListener('click', () => { unlockMobileAudio(); selectLearnNumber(item, true); });
        el.alphabetGrid.appendChild(btn);
      });
      selectLearnNumber(NUMBERS_ID[0], false);
    } else {
      const hList = (window.CalistungHijaiyah && window.CalistungHijaiyah.HIJAIYAH) || [];
      el.alphabetGrid.setAttribute('dir', 'rtl');
      hList.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'alpha-key';
        btn.dataset.key = item.id;
        btn.setAttribute('role', 'listitem');
        btn.innerHTML = `<span class="alpha-key-upper is-arabic" lang="ar">${item.glyph}</span><span class="alpha-key-lower">${item.name}</span>`;
        btn.addEventListener('click', () => { unlockMobileAudio(); selectLearnHijaiyah(item, true); });
        el.alphabetGrid.appendChild(btn);
      });
      if (hList[0]) selectLearnHijaiyah(hList[0], false);
    }
  }

  function selectLearnHijaiyah(item, shouldSpeak) {
    if (shouldSpeak) playClick();
    el.spotlightLetter.classList.add('is-arabic');
    el.spotlightLetter.textContent = item.glyph;
    el.spotlightEmoji.textContent = item.emoji;
    el.spotlightWord.innerHTML = `<strong>${item.name}</strong> · ${item.word}`;
    el.spotlightPhonetic.textContent = `${item.fRead} / ${item.kRead} / ${item.dRead} · ${item.word} (${item.meaning})`;
    currentLearnSpeech = `Huruf hijaiyah ${item.speechName}! ${item.word}, artinya ${item.meaning}.`;

    el.alphabetGrid.querySelectorAll('.alpha-key').forEach((n) => {
      n.classList.toggle('active-letter', n.dataset.key === item.id);
    });
    if (shouldSpeak) speakIndonesian(currentLearnSpeech);
  }

  function selectLearnLetter(item, shouldSpeak) {
    if (shouldSpeak) playClick();
    el.spotlightLetter.textContent = `${item.letter}${item.letter.toLowerCase()}`;
    el.spotlightEmoji.textContent = item.emoji;
    el.spotlightWord.innerHTML = `<strong>${item.word[0]}</strong>${item.word.slice(1)}`;
    el.spotlightPhonetic.textContent = `Dibaca "${item.phonetic}" · ${item.letter} untuk ${item.word}`;
    currentLearnSpeech = `Huruf ${item.phonetic}. ${item.phonetic} untuk ${item.word}!`;

    el.alphabetGrid.querySelectorAll('.alpha-key').forEach((n) => {
      n.classList.toggle('active-letter', n.dataset.key === item.letter);
    });
    if (shouldSpeak) speakIndonesian(currentLearnSpeech);
  }

  function selectLearnNumber(item, shouldSpeak) {
    if (shouldSpeak) playClick();
    el.spotlightLetter.textContent = String(item.num);
    el.spotlightEmoji.textContent = item.emoji;
    el.spotlightWord.innerHTML = `<strong>${item.name}</strong>`;
    el.spotlightPhonetic.textContent = item.num <= 10
      ? item.emoji.repeat(item.num)
      : `Angka ${item.num} dibaca "${item.name}"`;
    currentLearnSpeech = `Angka ${item.name}!`;

    el.alphabetGrid.querySelectorAll('.alpha-key').forEach((n) => {
      n.classList.toggle('active-letter', n.dataset.key === String(item.num));
    });
    if (shouldSpeak) speakIndonesian(currentLearnSpeech);
  }

  // --- LEVEL 8: Interactive Tracing / Writing Canvas ---
  function getWriteItems() {
    if (state.writeSet === 'numbers') {
      return NUMBERS_ID.slice(0, 10).map((n) => ({
        glyph: String(n.num),
        label: `Tebalkan angka <strong>${n.num}</strong> (${n.name} ${n.emoji})`,
        speech: `Ayo tebalkan angka ${n.name}!`,
        praise: `Hebat! Tulisan angka ${n.name} kamu bagus sekali!`
      }));
    }
    return ALPHABET.map((a) => {
      const g = state.writeSet === 'lower' ? a.letter.toLowerCase() : a.letter;
      return {
        glyph: g,
        label: `Tebalkan huruf <strong>${g}</strong> (${a.word} ${a.emoji})`,
        speech: `Ayo tebalkan huruf ${a.phonetic}, seperti ${a.word}!`,
        praise: `Wah, tulisan huruf ${a.phonetic} kamu bagus sekali!`
      };
    });
  }

  let writeCtx = null;
  let isDrawing = false;
  let lastPt = null;
  let toastTimer = null;

  function resizeWriteCanvas() {
    const cv = el.writeCanvas;
    const rect = el.canvasFrame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(rect.width * dpr);
    cv.height = Math.round(rect.height * dpr);
    writeCtx = cv.getContext('2d');
    writeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawWriteGuide();
  }

  function drawWriteGuide() {
    if (!writeCtx) return;
    const rect = el.canvasFrame.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const items = getWriteItems();
    const current = items[state.writeIndex] || items[0];

    state.writeStrokePoints = 0;
    writeCtx.clearRect(0, 0, w, h);

    // Notebook guide lines
    writeCtx.save();
    writeCtx.strokeStyle = 'rgba(223, 188, 135, 0.45)';
    writeCtx.lineWidth = 1.5;
    writeCtx.setLineDash([6, 6]);
    [0.24, 0.5, 0.76].forEach((ratio) => {
      writeCtx.beginPath();
      writeCtx.moveTo(18, h * ratio);
      writeCtx.lineTo(w - 18, h * ratio);
      writeCtx.stroke();
    });
    writeCtx.restore();

    // Giant faint guide character to trace
    const fontSize = Math.min(w * 0.62, h * 0.68);
    writeCtx.save();
    writeCtx.font = `700 ${fontSize}px Fredoka, Nunito, ui-rounded, sans-serif`;
    writeCtx.textAlign = 'center';
    writeCtx.textBaseline = 'middle';
    writeCtx.fillStyle = 'rgba(232, 138, 66, 0.14)';
    writeCtx.fillText(current.glyph, w / 2, h / 2 + fontSize * 0.03);
    writeCtx.strokeStyle = 'rgba(180, 128, 72, 0.42)';
    writeCtx.lineWidth = 3;
    writeCtx.setLineDash([8, 8]);
    writeCtx.strokeText(current.glyph, w / 2, h / 2 + fontSize * 0.03);
    writeCtx.restore();

    el.writeTitle.innerHTML = current.label;
    el.writeCounter.textContent = `${state.writeIndex + 1} / ${items.length}`;
  }

  function getCanvasPoint(e) {
    const rect = el.writeCanvas.getBoundingClientRect();
    const src = e.touches && e.touches[0] ? e.touches[0] : e;
    return { x: src.clientX - rect.left, y: src.clientY - rect.top };
  }

  function initWritingCanvas() {
    const cv = el.writeCanvas;

    const getStrokeWidth = () => {
      const rect = el.canvasFrame.getBoundingClientRect();
      const base = Math.min(rect.width || 340, rect.height || 340);
      return Math.max(20, Math.min(34, Math.round(base * 0.062)));
    };

    const startDraw = (e) => {
      if (!writeCtx) resizeWriteCanvas();
      if (!writeCtx) return;
      unlockMobileAudio();
      isDrawing = true;
      lastPt = getCanvasPoint(e);
      state.writeStrokePoints += 1;

      const width = getStrokeWidth();
      writeCtx.save();
      writeCtx.fillStyle = state.writeColor;
      writeCtx.beginPath();
      writeCtx.arc(lastPt.x, lastPt.y, width / 2, 0, Math.PI * 2);
      writeCtx.fill();
      writeCtx.restore();
    };

    const moveDraw = (e) => {
      if (!isDrawing || !writeCtx) return;
      if (e.cancelable) e.preventDefault();
      const pt = getCanvasPoint(e);
      writeCtx.save();
      writeCtx.strokeStyle = state.writeColor;
      writeCtx.lineWidth = getStrokeWidth();
      writeCtx.lineCap = 'round';
      writeCtx.lineJoin = 'round';
      writeCtx.beginPath();
      writeCtx.moveTo(lastPt.x, lastPt.y);
      writeCtx.lineTo(pt.x, pt.y);
      writeCtx.stroke();
      writeCtx.restore();
      lastPt = pt;
      state.writeStrokePoints += 1;
    };

    const endDraw = () => {
      isDrawing = false;
      lastPt = null;
    };

    cv.addEventListener('pointerdown', startDraw);
    cv.addEventListener('pointermove', moveDraw);
    window.addEventListener('pointerup', endDraw);
    window.addEventListener('pointercancel', endDraw);
    window.addEventListener('resize', () => {
      if (state.screen === 'write') resizeWriteCanvas();
    });
    window.addEventListener('orientationchange', () => {
      if (state.screen === 'write') setTimeout(resizeWriteCanvas, 120);
    });
  }

  function showWriteToast(text) {
    if (toastTimer) clearTimeout(toastTimer);
    el.writeToast.textContent = text;
    el.writeToast.classList.remove('hidden');
    toastTimer = setTimeout(() => el.writeToast.classList.add('hidden'), 2000);
  }

  function openWriteScreen(shouldSpeak = true) {
    const run = () => {
      unlockMobileAudio();
      playClick();
      showScreen('write');
      const items = getWriteItems();
      const cur = items[state.writeIndex] || items[0];
      if (shouldSpeak) speakIndonesian(cur.speech);
    };
    if (window.CalistungAuth && window.CalistungAuth.requireAuthForLevel) {
      window.CalistungAuth.requireAuthForLevel(8, 'Latihan Menulis', run);
    } else {
      run();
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
        x: Math.random() * cv.width, y: -20 - Math.random() * 120,
        w: 8 + Math.random() * 7, h: 6 + Math.random() * 7,
        vx: (Math.random() - 0.5) * 4, vy: 3 + Math.random() * 4.2,
        rot: Math.random() * 6.28, vrot: (Math.random() - 0.5) * 0.2,
        color: pickRandom(colors), life: 1
      });
    }
    if (!rafId) {
      const tick = () => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        pieces.forEach((p) => {
          p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.rot += p.vrot;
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
        else { ctx.clearRect(0, 0, cv.width, cv.height); rafId = null; }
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
      try { await state.deferredInstall.userChoice; } catch (_) {}
      state.deferredInstall = null;
      el.btnInstallPwa.classList.add('hidden');
    });
  }

  // --- Events ---
  function bindEvents() {
    document.addEventListener('pointerdown', unlockMobileAudio, { once: true });

    el.btnHome.addEventListener('click', () => { playClick(); showScreen('home'); });
    el.btnQuickStart.addEventListener('click', () => startGame('letters'));

    // Category filter on Home screen
    el.catChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        playClick();
        const cat = chip.dataset.cat;
        el.catChips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('active', active);
          c.setAttribute('aria-selected', String(active));
        });
        el.levelGroups.forEach((grp) => {
          grp.classList.toggle('hidden', cat !== 'all' && grp.dataset.group !== cat);
        });
      });
    });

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

        speakIndonesian('Halo! Ini suara Bubu. Ayo belajar membaca, menulis, dan berhitung!', {
          onStarted: (engine) => showAudioStatus(
            engine === 'google-mp3'
              ? '✅ Suara Google Bahasa Indonesia & efek musik aktif!'
              : '✅ Suara perangkat & efek musik aktif!',
            'ok'
          ),
          onFailed: () => showAudioStatus(
            '🎵 Efek musik aktif, tetapi suara bicara gagal diputar. Pastikan volume media tablet nyala dan koneksi internet aktif.',
            'warn'
          )
        });
      });
    }

    el.modeButtons.forEach((btn) => btn.addEventListener('click', () => startGame(btn.dataset.mode)));
    el.btnOpenLearn.addEventListener('click', () => { playClick(); showScreen('learn'); });
    el.btnOpenWrite.addEventListener('click', () => openWriteScreen(true));
    el.btnBackMenu.addEventListener('click', () => { playClick(); showScreen('home'); });
    el.btnWriteBack.addEventListener('click', () => { playClick(); showScreen('home'); });

    el.navTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        if (target === 'home') { playClick(); showScreen('home'); }
        else if (target === 'learn') { playClick(); showScreen('learn'); }
        else if (target === 'write') openWriteScreen(true);
        else if (target === 'color' && window.CalistungColoring) window.CalistungColoring.openColorScreen(true);
        else if (target === 'avatar' && window.CalistungAvatar) window.CalistungAvatar.openAvatarScreen(true);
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
        if (q) { renderStimulusVisuals(q); renderPromptText(q); }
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

    // Learn Screen Tabs & Speaker
    el.btnLearnLetters.addEventListener('click', () => {
      playClick();
      state.learnTab = 'letters';
      renderLearnBoard();
    });
    el.btnLearnNumbers.addEventListener('click', () => {
      playClick();
      state.learnTab = 'numbers';
      renderLearnBoard();
    });
    if (el.btnLearnHijaiyah) {
      el.btnLearnHijaiyah.addEventListener('click', () => {
        playClick();
        state.learnTab = 'hijaiyah';
        renderLearnBoard();
      });
    }
    el.btnSpotlightSpeak.addEventListener('click', () => {
      unlockMobileAudio();
      playClick();
      speakIndonesian(currentLearnSpeech);
    });

    // Write Screen Controls
    el.writeSetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        playClick();
        state.writeSet = btn.dataset.writeSet;
        state.writeIndex = 0;
        el.writeSetButtons.forEach((b) => b.classList.toggle('active', b === btn));
        drawWriteGuide();
        const cur = getWriteItems()[0];
        if (cur) speakIndonesian(cur.speech);
      });
    });

    el.crayonDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        playClick();
        state.writeColor = dot.dataset.color;
        el.crayonDots.forEach((d) => d.classList.toggle('active', d === dot));
      });
    });

    el.btnWriteClear.addEventListener('click', () => {
      playClick();
      drawWriteGuide();
    });

    el.btnWriteSpeak.addEventListener('click', () => {
      unlockMobileAudio();
      playClick();
      const cur = getWriteItems()[state.writeIndex];
      if (cur) speakIndonesian(cur.speech);
    });

    el.btnWritePrev.addEventListener('click', () => {
      playClick();
      const items = getWriteItems();
      state.writeIndex = (state.writeIndex - 1 + items.length) % items.length;
      drawWriteGuide();
      speakIndonesian(items[state.writeIndex].speech);
    });

    el.btnWriteNext.addEventListener('click', () => {
      playClick();
      const items = getWriteItems();
      state.writeIndex = (state.writeIndex + 1) % items.length;
      drawWriteGuide();
      speakIndonesian(items[state.writeIndex].speech);
    });

    el.btnWriteCheck.addEventListener('click', () => {
      unlockMobileAudio();
      const items = getWriteItems();
      const cur = items[state.writeIndex];
      if (state.writeStrokePoints < 5) {
        playWrong();
        showWriteToast('✏️ Ayo tebalkan dulu pakai jari ya!');
        speakIndonesian('Ayo coba tebalkan dulu pakai jarimu ya!');
        return;
      }
      playCorrect();
      launchConfetti(55);
      showWriteToast('🎉 Bagus sekali! ⭐');
      speakIndonesian(cur.praise);
      if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
        window.CalistungAuth.recordActivity({
          level: 8,
          mode: 'write',
          title: `Menulis ${cur.label}`,
          category: 'tulis',
          score: 1,
          total: 1,
          stars: 1,
          summary: `Berhasil menebalkan ${cur.label}`
        });
      }
    });

    // Keyboard shortcuts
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

    // Fullscreen & Landscape rotation helper button (great for Android tablets when Auto-Rotate is off)
    const btnFs = $('btn-rotate-fullscreen');
    if (btnFs) {
      btnFs.addEventListener('click', async () => {
        playClick();
        try {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
            if (screen.orientation && screen.orientation.lock) {
              try { await screen.orientation.lock('landscape'); } catch (_) {}
            }
          } else if (document.fullscreenElement && document.exitFullscreen) {
            if (screen.orientation && screen.orientation.unlock) {
              try { screen.orientation.unlock(); } catch (_) {}
            }
            await document.exitFullscreen();
          } else if (screen.orientation && screen.orientation.unlock) {
            try { screen.orientation.unlock(); } catch (_) {}
          }
        } catch (_) {}
        syncOrientationLayout();
      });
    }
  }

  function syncOrientationLayout() {
    const isLand = window.innerWidth > window.innerHeight && window.innerWidth >= 560;
    el.shell.classList.toggle('is-landscape', isLand);
    const btnFs = $('btn-rotate-fullscreen');
    if (btnFs) {
      btnFs.classList.toggle('active', Boolean(document.fullscreenElement));
    }
    if (state.screen === 'write') {
      requestAnimationFrame(() => resizeWriteCanvas());
    } else if (state.screen === 'hijaiyah' && window.CalistungHijaiyah) {
      window.CalistungHijaiyah.onResize();
    }
  }

  function initOrientationSupport() {
    // Ensure no stale orientation lock persists from earlier PWA sessions
    if (screen.orientation && screen.orientation.unlock) {
      try { screen.orientation.unlock(); } catch (_) {}
    }
    syncOrientationLayout();
    window.addEventListener('resize', syncOrientationLayout);
    window.addEventListener('orientationchange', () => setTimeout(syncOrientationLayout, 100));
    if (screen.orientation && screen.orientation.addEventListener) {
      screen.orientation.addEventListener('change', () => setTimeout(syncOrientationLayout, 100));
    }
    document.addEventListener('fullscreenchange', syncOrientationLayout);
  }

  window.CalistungApp = {
    speakIndonesian,
    stopSpeaking,
    playClick,
    playCorrect,
    playWrong,
    playFanfare,
    launchConfetti,
    unlockMobileAudio,
    showScreen
  };

  initVoices();
  renderLearnBoard();
  initSwipeGestures();
  initWritingCanvas();
  initOrientationSupport();
  initPwa();
  bindEvents();
})();
