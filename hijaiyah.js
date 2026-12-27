/* =========================================================
   Calistung TK — Belajar Huruf Hijaiyah (Level 11 · v10)
   30 Huruf Hijaiyah (Alif–Ya), 4 Mode Harakat (Asli, Fathah,
   Kasrah, Dhammah), Kuis Tebak 4 Kartu, & Papan Tulis Hijaiyah.
   ========================================================= */

(() => {
  'use strict';

  const HIJAIYAH = [
    { id: 'alif', glyph: 'ا', name: 'Alif', speechName: 'Alif', fathah: 'أَ', kasrah: 'إِ', dhammah: 'أُ', fRead: 'A', kRead: 'I', dRead: 'U', word: 'Asad', meaning: 'Singa', emoji: '🦁', lookalikes: ['lam', 'lamalif', 'dal', 'ro'] },
    { id: 'ba', glyph: 'ب', name: 'Ba', speechName: 'Ba', fathah: 'بَ', kasrah: 'بِ', dhammah: 'بُ', fRead: 'Ba', kRead: 'Bi', dRead: 'Bu', word: 'Baitun', meaning: 'Rumah', emoji: '🏠', lookalikes: ['ta', 'tsa', 'nun', 'ya'] },
    { id: 'ta', glyph: 'ت', name: 'Ta', speechName: 'Ta', fathah: 'تَ', kasrah: 'تِ', dhammah: 'تُ', fRead: 'Ta', kRead: 'Ti', dRead: 'Tu', word: 'Tuffahun', meaning: 'Apel', emoji: '🍎', lookalikes: ['ba', 'tsa', 'nun', 'ya'] },
    { id: 'tsa', glyph: 'ث', name: 'Tsa', speechName: 'Tsa', fathah: 'ثَ', kasrah: 'ثِ', dhammah: 'ثُ', fRead: 'Tsa', kRead: 'Tsi', dRead: 'Tsu', word: "Tsa'lab", meaning: 'Rubah', emoji: '🦊', lookalikes: ['ba', 'ta', 'nun', 'syin'] },
    { id: 'jim', glyph: 'ج', name: 'Jim', speechName: 'Jim', fathah: 'جَ', kasrah: 'جِ', dhammah: 'جُ', fRead: 'Ja', kRead: 'Ji', dRead: 'Ju', word: 'Jamalun', meaning: 'Unta', emoji: '🐪', lookalikes: ['ha', 'kho', 'ain', 'ghoin'] },
    { id: 'ha', glyph: 'ح', name: 'Ha', speechName: 'Ha', fathah: 'حَ', kasrah: 'حِ', dhammah: 'حُ', fRead: 'Ha', kRead: 'Hi', dRead: 'Hu', word: 'Hutun', meaning: 'Ikan Paus', emoji: '🐳', lookalikes: ['jim', 'kho', 'ain', 'ghoin'] },
    { id: 'kho', glyph: 'خ', name: 'Kho', speechName: 'Kho', fathah: 'خَ', kasrah: 'خِ', dhammah: 'خُ', fRead: 'Kho', kRead: 'Khi', dRead: 'Khu', word: 'Khubzun', meaning: 'Roti', emoji: '🍞', lookalikes: ['jim', 'ha', 'ghoin', 'ain'] },
    { id: 'dal', glyph: 'د', name: 'Dal', speechName: 'Dal', fathah: 'دَ', kasrah: 'دِ', dhammah: 'دُ', fRead: 'Da', kRead: 'Di', dRead: 'Du', word: 'Dikun', meaning: 'Ayam Jago', emoji: '🐓', lookalikes: ['dzal', 'ro', 'zai', 'wawu'] },
    { id: 'dzal', glyph: 'ذ', name: 'Dzal', speechName: 'Dzal', fathah: 'ذَ', kasrah: 'ذِ', dhammah: 'ذُ', fRead: 'Dza', kRead: 'Dzi', dRead: 'Dzu', word: 'Dzuratun', meaning: 'Jagung', emoji: '🌽', lookalikes: ['dal', 'zai', 'ro', 'nun'] },
    { id: 'ro', glyph: 'ر', name: 'Ro', speechName: 'Ro', fathah: 'رَ', kasrah: 'رِ', dhammah: 'رُ', fRead: 'Ro', kRead: 'Ri', dRead: 'Ru', word: 'Rumman', meaning: 'Delima', emoji: '🍒', lookalikes: ['zai', 'dal', 'dzal', 'wawu'] },
    { id: 'zai', glyph: 'ز', name: 'Zai', speechName: 'Zai', fathah: 'زَ', kasrah: 'زِ', dhammah: 'زُ', fRead: 'Za', kRead: 'Zi', dRead: 'Zu', word: 'Zarofah', meaning: 'Jerapah', emoji: '🦒', lookalikes: ['ro', 'dzal', 'dal', 'wawu'] },
    { id: 'sin', glyph: 'س', name: 'Sin', speechName: 'Sin', fathah: 'سَ', kasrah: 'سِ', dhammah: 'سُ', fRead: 'Sa', kRead: 'Si', dRead: 'Su', word: 'Samakun', meaning: 'Ikan', emoji: '🐟', lookalikes: ['syin', 'shod', 'dhod', 'tsa'] },
    { id: 'syin', glyph: 'ش', name: 'Syin', speechName: 'Syin', fathah: 'شَ', kasrah: 'شِ', dhammah: 'شُ', fRead: 'Sya', kRead: 'Syi', dRead: 'Syu', word: 'Syamsun', meaning: 'Matahari', emoji: '☀️', lookalikes: ['sin', 'tsa', 'shod', 'dhod'] },
    { id: 'shod', glyph: 'ص', name: 'Shod', speechName: 'Shod', fathah: 'صَ', kasrah: 'صِ', dhammah: 'صُ', fRead: 'Sho', kRead: 'Shi', dRead: 'Shu', word: 'Shohun', meaning: 'Piring', emoji: '🍽️', lookalikes: ['dhod', 'sin', 'tho', 'syin'] },
    { id: 'dhod', glyph: 'ض', name: 'Dhod', speechName: 'Dhod', fathah: 'ضَ', kasrah: 'ضِ', dhammah: 'ضُ', fRead: 'Dho', kRead: 'Dhi', dRead: 'Dhu', word: "Dhifda'", meaning: 'Katak', emoji: '🐸', lookalikes: ['shod', 'zho', 'tho', 'syin'] },
    { id: 'tho', glyph: 'ط', name: 'Tho', speechName: 'Tho', fathah: 'طَ', kasrah: 'طِ', dhammah: 'طُ', fRead: 'Tho', kRead: 'Thi', dRead: 'Thu', word: 'Thoirun', meaning: 'Burung', emoji: '🐦', lookalikes: ['zho', 'shod', 'dhod', 'lam'] },
    { id: 'zho', glyph: 'ظ', name: 'Zho', speechName: 'Zho', fathah: 'ظَ', kasrah: 'ظِ', dhammah: 'ظُ', fRead: 'Zho', kRead: 'Zhi', dRead: 'Zhu', word: 'Zhorfun', meaning: 'Amplop', emoji: '✉️', lookalikes: ['tho', 'dhod', 'dzal', 'shod'] },
    { id: 'ain', glyph: 'ع', name: "'Ain", speechName: 'Ain', fathah: 'عَ', kasrah: 'عِ', dhammah: 'عُ', fRead: 'A', kRead: 'I', dRead: 'U', word: "'Inabun", meaning: 'Anggur', emoji: '🍇', lookalikes: ['ghoin', 'ha', 'jim', 'hamzah'] },
    { id: 'ghoin', glyph: 'غ', name: 'Ghoin', speechName: 'Ghoin', fathah: 'غَ', kasrah: 'غِ', dhammah: 'غُ', fRead: 'Gho', kRead: 'Ghi', dRead: 'Ghu', word: 'Ghozal', meaning: 'Rusa', emoji: '🦌', lookalikes: ['ain', 'kho', 'fa', 'qof'] },
    { id: 'fa', glyph: 'ف', name: 'Fa', speechName: 'Fa', fathah: 'فَ', kasrah: 'فِ', dhammah: 'فُ', fRead: 'Fa', kRead: 'Fi', dRead: 'Fu', word: 'Fiilun', meaning: 'Gajah', emoji: '🐘', lookalikes: ['qof', 'wawu', 'ghoin', 'nun'] },
    { id: 'qof', glyph: 'ق', name: 'Qof', speechName: 'Qof', fathah: 'قَ', kasrah: 'قِ', dhammah: 'قُ', fRead: 'Qo', kRead: 'Qi', dRead: 'Qu', word: 'Qomarun', meaning: 'Bulan', emoji: '🌙', lookalikes: ['fa', 'wawu', 'ghoin', 'kaf'] },
    { id: 'kaf', glyph: 'ك', name: 'Kaf', speechName: 'Kaf', fathah: 'كَ', kasrah: 'كِ', dhammah: 'كُ', fRead: 'Ka', kRead: 'Ki', dRead: 'Ku', word: 'Kitabun', meaning: 'Buku', emoji: '📖', lookalikes: ['lam', 'qof', 'dal', 'alif'] },
    { id: 'lam', glyph: 'ل', name: 'Lam', speechName: 'Lam', fathah: 'لَ', kasrah: 'لِ', dhammah: 'لُ', fRead: 'La', kRead: 'Li', dRead: 'Lu', word: 'Laimun', meaning: 'Lemon', emoji: '🍋', lookalikes: ['alif', 'kaf', 'lamalif', 'nun'] },
    { id: 'mim', glyph: 'م', name: 'Mim', speechName: 'Mim', fathah: 'مَ', kasrah: 'مِ', dhammah: 'مُ', fRead: 'Ma', kRead: 'Mi', dRead: 'Mu', word: 'Mauzun', meaning: 'Pisang', emoji: '🍌', lookalikes: ['ha_besar', 'wawu', 'fa', 'qof'] },
    { id: 'nun', glyph: 'ن', name: 'Nun', speechName: 'Nun', fathah: 'نَ', kasrah: 'نِ', dhammah: 'نُ', fRead: 'Na', kRead: 'Ni', dRead: 'Nu', word: 'Najmun', meaning: 'Bintang', emoji: '⭐', lookalikes: ['ba', 'ta', 'tsa', 'dzal'] },
    { id: 'wawu', glyph: 'و', name: 'Wawu', speechName: 'Wau', fathah: 'وَ', kasrah: 'وِ', dhammah: 'وُ', fRead: 'Wa', kRead: 'Wi', dRead: 'Wu', word: 'Wardatun', meaning: 'Mawar', emoji: '🌹', lookalikes: ['ro', 'zai', 'fa', 'dal'] },
    { id: 'ha_besar', glyph: 'ه', name: 'Ha Besar', speechName: 'Ha besar', fathah: 'هَ', kasrah: 'هِ', dhammah: 'هُ', fRead: 'Ha', kRead: 'Hi', dRead: 'Hu', word: 'Hilalun', meaning: 'Bulan Sabit', emoji: '🌙', lookalikes: ['mim', 'wawu', 'hamzah', 'fa'] },
    { id: 'lamalif', glyph: 'لا', name: 'Lam Alif', speechName: 'Lam Alif', fathah: 'لَا', kasrah: 'لِي', dhammah: 'لُو', fRead: 'Laa', kRead: 'Lii', dRead: 'Luu', word: 'Lailun', meaning: 'Malam', emoji: '🌃', lookalikes: ['lam', 'alif', 'kaf', 'tho'] },
    { id: 'hamzah', glyph: 'ء', name: 'Hamzah', speechName: 'Hamzah', fathah: 'ءَ', kasrah: 'ءِ', dhammah: 'ءُ', fRead: 'A', kRead: 'I', dRead: 'U', word: 'Arnabun', meaning: 'Kelinci', emoji: '🐰', lookalikes: ['ain', 'ha_besar', 'dal', 'ro'] },
    { id: 'ya', glyph: 'ي', name: 'Ya', speechName: 'Ya', fathah: 'يَ', kasrah: 'يِ', dhammah: 'يُ', fRead: 'Ya', kRead: 'Yi', dRead: 'Yu', word: 'Yadun', meaning: 'Tangan', emoji: '✋', lookalikes: ['ba', 'ta', 'tsa', 'nun'] }
  ];

  const HARAKAT_META = {
    asli: { label: 'Asli', mark: 'ا ب ت', desc: 'Nama huruf asli' },
    fathah: { label: 'Fathah', mark: 'ـَ (a)', desc: 'Bunyi vokal A' },
    kasrah: { label: 'Kasrah', mark: 'ـِ (i)', desc: 'Bunyi vokal I' },
    dhammah: { label: 'Dhammah', mark: 'ـُ (u)', desc: 'Bunyi vokal U' }
  };

  const PRAISE = ['Masya Allah, hebat!', 'Pintar sekali!', 'Keren banget!', 'Alhamdulillah, betul!', 'Bagus sekali!'];
  const QUIZ_LENGTH = 10;

  const hState = {
    tab: 'board', // 'board' | 'quiz' | 'write'
    harakat: 'asli', // 'asli' | 'fathah' | 'kasrah' | 'dhammah'
    selectedId: 'alif',

    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizResults: [],
    quizHarakat: 'asli', // 'asli' | 'fathah' | 'kasrah' | 'dhammah'

    writeIndex: 0,
    writeColor: '#0F766E',
    writeStrokePoints: 0
  };

  const $ = (id) => document.getElementById(id);

  function api() {
    return window.CalistungApp || {
      speakIndonesian: () => {},
      stopSpeaking: () => {},
      playClick: () => {},
      playCorrect: () => {},
      playWrong: () => {},
      playFanfare: () => {},
      launchConfetti: () => {},
      unlockMobileAudio: () => {},
      showScreen: () => {}
    };
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function getById(id) {
    return HIJAIYAH.find((item) => item.id === id) || HIJAIYAH[0];
  }

  function getGlyphForHarakat(item, harakat) {
    if (harakat === 'fathah') return item.fathah;
    if (harakat === 'kasrah') return item.kasrah;
    if (harakat === 'dhammah') return item.dhammah;
    return item.glyph;
  }

  function getReadForHarakat(item, harakat) {
    if (harakat === 'fathah') return item.fRead;
    if (harakat === 'kasrah') return item.kRead;
    if (harakat === 'dhammah') return item.dRead;
    return item.name;
  }

  function getSpeechForItem(item, harakat) {
    if (harakat === 'fathah') {
      return `Huruf ${item.speechName} berharakat fathah, dibaca ${item.fRead}!`;
    }
    if (harakat === 'kasrah') {
      return `Huruf ${item.speechName} berharakat kasrah, dibaca ${item.kRead}!`;
    }
    if (harakat === 'dhammah') {
      return `Huruf ${item.speechName} berharakat dhammah, dibaca ${item.dRead}!`;
    }
    return `Huruf ${item.speechName}! ${item.word}, artinya ${item.meaning}.`;
  }

  // --- Toast Helper ---
  let toastTimer = null;
  function showToast(targetId, msg, isHint = false) {
    const node = $(targetId);
    if (!node) return;
    if (toastTimer) clearTimeout(toastTimer);
    node.textContent = msg;
    node.classList.remove('hidden', 'is-hint');
    if (isHint) node.classList.add('is-hint');
    toastTimer = setTimeout(() => node.classList.add('hidden'), 2100);
  }

  // --- Tab Switching ---
  function switchHijaiyahTab(tabName, shouldSpeak = false) {
    hState.tab = tabName;
    document.querySelectorAll('[data-hijaiyah-tab]').forEach((btn) => {
      const active = btn.dataset.hijaiyahTab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const pBoard = $('hijaiyah-panel-board');
    const pQuiz = $('hijaiyah-panel-quiz');
    const pWrite = $('hijaiyah-panel-write');
    if (pBoard) pBoard.classList.toggle('hidden', tabName !== 'board');
    if (pQuiz) pQuiz.classList.toggle('hidden', tabName !== 'quiz');
    if (pWrite) pWrite.classList.toggle('hidden', tabName !== 'write');

    if (tabName === 'board') {
      renderBoard();
      if (shouldSpeak) {
        const cur = getById(hState.selectedId);
        api().speakIndonesian(getSpeechForItem(cur, hState.harakat));
      }
    } else if (tabName === 'quiz') {
      if (!hState.quizQuestions.length || hState.quizIndex >= hState.quizQuestions.length) {
        startQuiz(shouldSpeak);
      } else {
        renderQuizQuestion(shouldSpeak);
      }
    } else if (tabName === 'write') {
      requestAnimationFrame(() => resizeHijaiyahCanvas());
      if (shouldSpeak) {
        const cur = HIJAIYAH[hState.writeIndex] || HIJAIYAH[0];
        api().speakIndonesian(`Ayo tebalkan huruf hijaiyah ${cur.speechName}!`);
      }
    }
  }

  // --- TAB 1: PAPAN KENAL & HARAKAT ---
  function renderSpotlight(item, shouldSpeak) {
    hState.selectedId = item.id;
    const glyphEl = $('hijaiyah-spot-glyph');
    const nameEl = $('hijaiyah-spot-name');
    const wordEl = $('hijaiyah-spot-word');
    const harakatRow = $('hijaiyah-spot-harakat-preview');

    if (glyphEl) glyphEl.textContent = getGlyphForHarakat(item, hState.harakat);
    if (nameEl) {
      if (hState.harakat === 'asli') {
        nameEl.innerHTML = `<strong>${item.name}</strong> <span class="hijaiyah-badge-pill">Huruf ke-${HIJAIYAH.indexOf(item) + 1}</span>`;
      } else {
        const hMeta = HARAKAT_META[hState.harakat];
        nameEl.innerHTML = `<strong>${getReadForHarakat(item, hState.harakat)}</strong> <span class="hijaiyah-badge-pill">${item.name} · ${hMeta.label}</span>`;
      }
    }
    if (wordEl) {
      wordEl.innerHTML = `<span aria-hidden="true">${item.emoji}</span> <strong>${item.word}</strong> (${item.meaning})`;
    }
    if (harakatRow) {
      harakatRow.innerHTML = `
        <span class="hk-chip${hState.harakat === 'fathah' ? ' active' : ''}" data-hk-quick="fathah"><b class="ar-inline">${item.fathah}</b> ${item.fRead}</span>
        <span class="hk-chip${hState.harakat === 'kasrah' ? ' active' : ''}" data-hk-quick="kasrah"><b class="ar-inline">${item.kasrah}</b> ${item.kRead}</span>
        <span class="hk-chip${hState.harakat === 'dhammah' ? ' active' : ''}" data-hk-quick="dhammah"><b class="ar-inline">${item.dhammah}</b> ${item.dRead}</span>
      `;
      harakatRow.querySelectorAll('[data-hk-quick]').forEach((chip) => {
        chip.addEventListener('click', () => {
          api().unlockMobileAudio();
          api().playClick();
          const hk = chip.dataset.hkQuick;
          hState.harakat = hk;
          syncHarakatButtons();
          renderBoard();
          api().speakIndonesian(getSpeechForItem(item, hk));
        });
      });
    }

    const grid = $('hijaiyah-grid');
    if (grid) {
      grid.querySelectorAll('.hijaiyah-key').forEach((btn) => {
        btn.classList.toggle('active-letter', btn.dataset.id === item.id);
      });
    }

    if (shouldSpeak) {
      api().speakIndonesian(getSpeechForItem(item, hState.harakat));
    }
  }

  function syncHarakatButtons() {
    document.querySelectorAll('[data-hijaiyah-harakat]').forEach((btn) => {
      const active = btn.dataset.hijaiyahHarakat === hState.harakat;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderBoard() {
    const grid = $('hijaiyah-grid');
    if (!grid) return;
    syncHarakatButtons();
    grid.innerHTML = '';

    HIJAIYAH.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hijaiyah-key' + (item.id === hState.selectedId ? ' active-letter' : '');
      btn.dataset.id = item.id;
      btn.setAttribute('role', 'listitem');
      btn.innerHTML = `
        <span class="hijaiyah-key-ar" lang="ar" dir="rtl">${getGlyphForHarakat(item, hState.harakat)}</span>
        <span class="hijaiyah-key-latin">${getReadForHarakat(item, hState.harakat)}</span>
      `;
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        renderSpotlight(item, true);
      });
      grid.appendChild(btn);
    });

    renderSpotlight(getById(hState.selectedId), false);
  }

  // --- TAB 2: KUIS TEBAK HIJAIYAH (4 PILIHAN KARTU) ---
  function buildQuizQuestions() {
    const hk = hState.quizHarakat;
    // Avoid ambiguous duplicates when harakat is active (e.g. Ha & Ha Besar, Alif & Hamzah/Ain)
    const pool = hk === 'asli'
      ? HIJAIYAH
      : HIJAIYAH.filter((x) => x.id !== 'ha_besar' && x.id !== 'hamzah' && x.id !== 'ain' && x.id !== 'lamalif');

    return shuffle(pool).slice(0, QUIZ_LENGTH).map((target) => {
      const targetRead = getReadForHarakat(target, hk).toLowerCase();
      const decoys = [];
      const candidates = shuffle(target.lookalikes.map(getById).concat(shuffle(pool)));
      for (const c of candidates) {
        if (c.id === target.id) continue;
        if (decoys.some((d) => d.id === c.id)) continue;
        if (getReadForHarakat(c, hk).toLowerCase() === targetRead) continue;
        if (hk === 'asli' && ((target.id === 'ha' && c.id === 'ha_besar') || (target.id === 'ha_besar' && c.id === 'ha'))) continue;
        decoys.push(c);
        if (decoys.length === 3) break;
      }

      const choices = shuffle([target, ...decoys]);
      const askedLabel = getReadForHarakat(target, hk);
      const speechPrompt = hk === 'asli'
        ? `Yang mana huruf ${target.speechName}?`
        : `Yang mana huruf yang dibaca ${askedLabel}?`;

      return {
        target,
        harakat: hk,
        choices,
        askedLabel,
        speechPrompt,
        explainCorrect: hk === 'asli'
          ? `Betul! Ini huruf ${target.name} (${target.word} — ${target.meaning}).`
          : `Betul! ${getGlyphForHarakat(target, hk)} adalah huruf ${target.name} dibaca ${askedLabel}!`,
        explainWrong: hk === 'asli'
          ? `Huruf ${target.name} adalah yang bertanda hijau (${target.glyph}).`
          : `Yang dibaca ${askedLabel} adalah huruf ${target.name} (${getGlyphForHarakat(target, hk)}).`
      };
    });
  }

  function startQuiz(shouldSpeak = true) {
    hState.quizQuestions = buildQuizQuestions();
    hState.quizIndex = 0;
    hState.quizScore = 0;
    hState.quizAnswered = false;
    hState.quizResults = [];

    const resultBox = $('hijaiyah-quiz-result');
    const playBox = $('hijaiyah-quiz-play');
    if (resultBox) resultBox.classList.add('hidden');
    if (playBox) playBox.classList.remove('hidden');

    renderQuizQuestion(shouldSpeak);
  }

  function renderQuizDots() {
    const dots = $('hijaiyah-quiz-dots');
    if (!dots) return;
    dots.innerHTML = '';
    for (let i = 0; i < hState.quizQuestions.length; i++) {
      const d = document.createElement('span');
      d.className = 'prog-dot';
      if (hState.quizResults[i] === 'correct') d.classList.add('correct');
      else if (hState.quizResults[i] === 'wrong') d.classList.add('wrong');
      else if (i === hState.quizIndex) d.classList.add('current');
      dots.appendChild(d);
    }
  }

  function renderQuizQuestion(shouldSpeak = true) {
    const q = hState.quizQuestions[hState.quizIndex];
    if (!q) return;

    hState.quizAnswered = false;
    renderQuizDots();

    const counter = $('hijaiyah-quiz-counter');
    const scoreEl = $('hijaiyah-quiz-score');
    const promptEl = $('hijaiyah-quiz-prompt');
    const choicesGrid = $('hijaiyah-quiz-choices');
    const feedback = $('hijaiyah-quiz-feedback');

    if (counter) counter.textContent = `${hState.quizIndex + 1} / ${hState.quizQuestions.length}`;
    if (scoreEl) scoreEl.textContent = String(hState.quizScore);
    if (promptEl) {
      promptEl.innerHTML = q.harakat === 'asli'
        ? `Ketuk huruf <span class="prompt-highlight">${q.askedLabel}</span> !`
        : `Ketuk yang dibaca <span class="prompt-highlight">${q.askedLabel}</span> !`;
    }
    if (feedback) {
      feedback.classList.add('hidden');
      feedback.classList.remove('correct', 'wrong');
    }

    if (choicesGrid) {
      choicesGrid.innerHTML = '';
      q.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hijaiyah-choice-card';
        btn.dataset.id = choice.id;
        btn.innerHTML = `
          <span class="hijaiyah-choice-ar" lang="ar" dir="rtl">${getGlyphForHarakat(choice, q.harakat)}</span>
          <span class="hijaiyah-choice-reveal hidden">${getReadForHarakat(choice, q.harakat)}</span>
        `;
        btn.addEventListener('click', () => handleQuizChoice(choice, btn));
        choicesGrid.appendChild(btn);
      });
    }

    if (shouldSpeak) {
      api().speakIndonesian(q.speechPrompt);
    }
  }

  function handleQuizChoice(choice, clickedBtn) {
    if (hState.quizAnswered) return;
    const q = hState.quizQuestions[hState.quizIndex];
    if (!q) return;

    api().unlockMobileAudio();
    hState.quizAnswered = true;

    const ok = choice.id === q.target.id;
    const choicesGrid = $('hijaiyah-quiz-choices');
    if (choicesGrid) {
      choicesGrid.querySelectorAll('.hijaiyah-choice-card').forEach((btn) => {
        const reveal = btn.querySelector('.hijaiyah-choice-reveal');
        if (reveal) reveal.classList.remove('hidden');
        if (btn.dataset.id === q.target.id) btn.classList.add('is-correct');
        else if (btn === clickedBtn && !ok) btn.classList.add('is-wrong');
        btn.disabled = true;
      });
    }

    const fb = $('hijaiyah-quiz-feedback');
    const fbIcon = $('hijaiyah-fb-icon');
    const fbTitle = $('hijaiyah-fb-title');
    const fbDetail = $('hijaiyah-fb-detail');
    const btnNext = $('btn-hijaiyah-next');

    if (ok) {
      hState.quizScore += 1;
      hState.quizResults[hState.quizIndex] = 'correct';
      const scoreEl = $('hijaiyah-quiz-score');
      if (scoreEl) scoreEl.textContent = String(hState.quizScore);

      const praise = pickRandom(PRAISE);
      if (fbIcon) fbIcon.textContent = '🎉';
      if (fbTitle) fbTitle.textContent = praise;
      if (fbDetail) fbDetail.textContent = q.explainCorrect;
      if (fb) { fb.classList.add('correct'); fb.classList.remove('hidden'); }

      api().playCorrect();
      api().launchConfetti(40);
      api().speakIndonesian(`${praise} ${q.explainCorrect}`);
    } else {
      hState.quizResults[hState.quizIndex] = 'wrong';
      if (fbIcon) fbIcon.textContent = '🦉';
      if (fbTitle) fbTitle.textContent = 'Yuk lihat yang benar!';
      if (fbDetail) fbDetail.textContent = q.explainWrong;
      if (fb) { fb.classList.add('wrong'); fb.classList.remove('hidden'); }

      api().playWrong();
      api().speakIndonesian(`Belum tepat, tidak apa-apa! ${q.explainWrong}`);
    }

    renderQuizDots();
    if (btnNext) {
      const isLast = hState.quizIndex === hState.quizQuestions.length - 1;
      btnNext.textContent = isLast ? 'Lihat Hasil ⭐' : 'Soal Berikutnya →';
    }
  }

  function nextQuizQuestion() {
    api().unlockMobileAudio();
    api().playClick();
    if (hState.quizIndex < hState.quizQuestions.length - 1) {
      hState.quizIndex += 1;
      renderQuizQuestion(true);
    } else {
      showQuizResult();
    }
  }

  function showQuizResult() {
    const playBox = $('hijaiyah-quiz-play');
    const resultBox = $('hijaiyah-quiz-result');
    if (playBox) playBox.classList.add('hidden');
    if (resultBox) resultBox.classList.remove('hidden');

    const total = hState.quizQuestions.length;
    const c = hState.quizScore;
    const stars = c >= 9 ? 3 : c >= 6 ? 2 : 1;

    const starsEl = $('hijaiyah-res-stars');
    const titleEl = $('hijaiyah-res-title');
    const subEl = $('hijaiyah-res-sub');

    if (starsEl) {
      starsEl.innerHTML = [0, 1, 2]
        .map((i) => `<span class="star-big${i >= stars ? ' dim' : ''}">⭐</span>`)
        .join('');
    }
    const title = c === total ? 'Masya Allah! Juara Hijaiyah!' : c >= 7 ? 'Hebat Sekali!' : 'Bagus! Ayo Latihan Lagi!';
    if (titleEl) titleEl.textContent = title;
    if (subEl) subEl.textContent = `Kamu berhasil menjawab ${c} dari ${total} soal Hijaiyah dengan benar!`;

    api().playFanfare();
    api().launchConfetti(85);
    api().speakIndonesian(`${title} Kamu berhasil menjawab ${c} dari ${total} soal hijaiyah dengan benar!`);

    if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
      window.CalistungAuth.recordActivity({
        level: 10,
        mode: 'hijaiyah-quiz',
        title: `Kuis Hijaiyah (${HARAKAT_META[hState.quizHarakat]?.label || 'Asli'})`,
        category: 'baca',
        score: c,
        total,
        stars,
        summary: `Menjawab ${c} dari ${total} soal Kuis Hijaiyah`
      });
    }
  }

  // --- TAB 3: PAPAN TULIS HIJAIYAH ---
  let hCtx = null;
  let isDrawing = false;
  let lastPt = null;

  function resizeHijaiyahCanvas() {
    const frame = $('hijaiyah-canvas-frame');
    const cv = $('hijaiyah-canvas');
    if (!frame || !cv) return;
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(rect.width * dpr);
    cv.height = Math.round(rect.height * dpr);
    hCtx = cv.getContext('2d');
    hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawHijaiyahGuide();
  }

  function drawHijaiyahGuide() {
    const frame = $('hijaiyah-canvas-frame');
    if (!hCtx || !frame) return;
    const rect = frame.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const cur = HIJAIYAH[hState.writeIndex] || HIJAIYAH[0];

    hState.writeStrokePoints = 0;
    hCtx.clearRect(0, 0, w, h);

    // Notebook lines
    hCtx.save();
    hCtx.strokeStyle = 'rgba(15, 118, 110, 0.22)';
    hCtx.lineWidth = 1.5;
    hCtx.setLineDash([6, 6]);
    [0.24, 0.54, 0.78].forEach((ratio) => {
      hCtx.beginPath();
      hCtx.moveTo(18, h * ratio);
      hCtx.lineTo(w - 18, h * ratio);
      hCtx.stroke();
    });
    hCtx.restore();

    // Giant guide Arabic glyph
    const fontSize = Math.min(w * 0.56, h * 0.64);
    hCtx.save();
    hCtx.font = `700 ${fontSize}px 'Noto Naskh Arabic', 'Amiri', 'Geeza Pro', serif`;
    hCtx.textAlign = 'center';
    hCtx.textBaseline = 'middle';
    hCtx.fillStyle = 'rgba(15, 118, 110, 0.14)';
    hCtx.fillText(cur.glyph, w / 2, h / 2 + fontSize * 0.02);
    hCtx.strokeStyle = 'rgba(15, 118, 110, 0.48)';
    hCtx.lineWidth = 2.6;
    hCtx.setLineDash([7, 7]);
    hCtx.strokeText(cur.glyph, w / 2, h / 2 + fontSize * 0.02);
    hCtx.restore();

    const titleEl = $('hijaiyah-write-title');
    const countEl = $('hijaiyah-write-counter');
    if (titleEl) {
      titleEl.innerHTML = `Tebalkan <strong>${cur.name}</strong> (<span class="ar-inline" lang="ar">${cur.glyph}</span> · ${cur.meaning} ${cur.emoji})`;
    }
    if (countEl) {
      countEl.textContent = `${hState.writeIndex + 1} / ${HIJAIYAH.length}`;
    }
  }

  function initHijaiyahCanvas() {
    const cv = $('hijaiyah-canvas');
    const frame = $('hijaiyah-canvas-frame');
    if (!cv || !frame) return;

    const getPt = (e) => {
      const rect = cv.getBoundingClientRect();
      const src = e.touches && e.touches[0] ? e.touches[0] : e;
      return { x: src.clientX - rect.left, y: src.clientY - rect.top };
    };

    const getStrokeWidth = () => {
      const rect = frame.getBoundingClientRect();
      const base = Math.min(rect.width || 320, rect.height || 320);
      return Math.max(18, Math.min(30, Math.round(base * 0.058)));
    };

    cv.addEventListener('pointerdown', (e) => {
      if (!hCtx) resizeHijaiyahCanvas();
      if (!hCtx) return;
      api().unlockMobileAudio();
      isDrawing = true;
      lastPt = getPt(e);
      hState.writeStrokePoints += 1;

      const width = getStrokeWidth();
      hCtx.save();
      hCtx.fillStyle = hState.writeColor;
      hCtx.beginPath();
      hCtx.arc(lastPt.x, lastPt.y, width / 2, 0, Math.PI * 2);
      hCtx.fill();
      hCtx.restore();
    });

    cv.addEventListener('pointermove', (e) => {
      if (!isDrawing || !hCtx) return;
      if (e.cancelable) e.preventDefault();
      const pt = getPt(e);
      hCtx.save();
      hCtx.strokeStyle = hState.writeColor;
      hCtx.lineWidth = getStrokeWidth();
      hCtx.lineCap = 'round';
      hCtx.lineJoin = 'round';
      hCtx.beginPath();
      hCtx.moveTo(lastPt.x, lastPt.y);
      hCtx.lineTo(pt.x, pt.y);
      hCtx.stroke();
      hCtx.restore();
      lastPt = pt;
      hState.writeStrokePoints += 1;
    });

    const endDraw = () => { isDrawing = false; lastPt = null; };
    window.addEventListener('pointerup', endDraw);
    window.addEventListener('pointercancel', endDraw);
  }

  // --- Public Entry ---
  function openHijaiyahScreen(initialTab = 'board', shouldSpeak = true) {
    api().unlockMobileAudio();
    api().playClick();
    api().showScreen('hijaiyah');
    switchHijaiyahTab(initialTab, shouldSpeak);
  }

  function onResize() {
    if (hState.tab === 'write') {
      requestAnimationFrame(() => resizeHijaiyahCanvas());
    }
  }

  // --- Bind Events ---
  function bindHijaiyahEvents() {
    const btnOpen = $('btn-open-hijaiyah');
    if (btnOpen) btnOpen.addEventListener('click', () => openHijaiyahScreen('board', true));

    const btnOpenQuiz = $('btn-open-hijaiyah-quiz');
    if (btnOpenQuiz) btnOpenQuiz.addEventListener('click', () => openHijaiyahScreen('quiz', true));

    const btnBack = $('btn-hijaiyah-back');
    if (btnBack) btnBack.addEventListener('click', () => { api().playClick(); api().showScreen('home'); });

    document.querySelectorAll('[data-hijaiyah-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        switchHijaiyahTab(btn.dataset.hijaiyahTab, true);
      });
    });

    // Top speaker button
    const btnTopSpeak = $('btn-hijaiyah-speak');
    if (btnTopSpeak) {
      btnTopSpeak.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        if (hState.tab === 'board') {
          api().speakIndonesian(getSpeechForItem(getById(hState.selectedId), hState.harakat));
        } else if (hState.tab === 'quiz') {
          const q = hState.quizQuestions[hState.quizIndex];
          if (q) api().speakIndonesian(q.speechPrompt);
        } else if (hState.tab === 'write') {
          const cur = HIJAIYAH[hState.writeIndex] || HIJAIYAH[0];
          api().speakIndonesian(`Ayo tebalkan huruf hijaiyah ${cur.speechName}!`);
        }
      });
    }

    // Board harakat filter chips
    document.querySelectorAll('[data-hijaiyah-harakat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        hState.harakat = btn.dataset.hijaiyahHarakat;
        renderBoard();
        const cur = getById(hState.selectedId);
        api().speakIndonesian(getSpeechForItem(cur, hState.harakat));
      });
    });

    const btnSpotSpeak = $('btn-hijaiyah-spot-speak');
    if (btnSpotSpeak) {
      btnSpotSpeak.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        api().speakIndonesian(getSpeechForItem(getById(hState.selectedId), hState.harakat));
      });
    }

    const btnToWrite = $('btn-hijaiyah-trace-this');
    if (btnToWrite) {
      btnToWrite.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        const idx = HIJAIYAH.findIndex((x) => x.id === hState.selectedId);
        hState.writeIndex = idx >= 0 ? idx : 0;
        switchHijaiyahTab('write', true);
      });
    }

    // Quiz controls
    document.querySelectorAll('[data-hijaiyah-quiz-hk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        hState.quizHarakat = btn.dataset.hijaiyahQuizHk;
        document.querySelectorAll('[data-hijaiyah-quiz-hk]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        startQuiz(true);
      });
    });

    const btnQuizSpeak = $('btn-hijaiyah-quiz-speak');
    if (btnQuizSpeak) {
      btnQuizSpeak.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        const q = hState.quizQuestions[hState.quizIndex];
        if (q) api().speakIndonesian(q.speechPrompt);
      });
    }

    const btnNext = $('btn-hijaiyah-next');
    if (btnNext) btnNext.addEventListener('click', nextQuizQuestion);

    const btnReplay = $('btn-hijaiyah-replay');
    if (btnReplay) {
      btnReplay.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        startQuiz(true);
      });
    }

    // Write controls
    document.querySelectorAll('[data-hijaiyah-color]').forEach((dot) => {
      dot.addEventListener('click', () => {
        api().playClick();
        hState.writeColor = dot.dataset.hijaiyahColor;
        document.querySelectorAll('[data-hijaiyah-color]').forEach((d) => {
          d.classList.toggle('active', d === dot);
        });
      });
    });

    const btnWPrev = $('btn-hijaiyah-wprev');
    if (btnWPrev) {
      btnWPrev.addEventListener('click', () => {
        api().playClick();
        hState.writeIndex = (hState.writeIndex - 1 + HIJAIYAH.length) % HIJAIYAH.length;
        drawHijaiyahGuide();
        api().speakIndonesian(`Ayo tebalkan huruf ${HIJAIYAH[hState.writeIndex].speechName}!`);
      });
    }

    const btnWNext = $('btn-hijaiyah-wnext');
    if (btnWNext) {
      btnWNext.addEventListener('click', () => {
        api().playClick();
        hState.writeIndex = (hState.writeIndex + 1) % HIJAIYAH.length;
        drawHijaiyahGuide();
        api().speakIndonesian(`Ayo tebalkan huruf ${HIJAIYAH[hState.writeIndex].speechName}!`);
      });
    }

    const btnWClear = $('btn-hijaiyah-wclear');
    if (btnWClear) {
      btnWClear.addEventListener('click', () => {
        api().playClick();
        drawHijaiyahGuide();
      });
    }

    const btnWCheck = $('btn-hijaiyah-wcheck');
    if (btnWCheck) {
      btnWCheck.addEventListener('click', () => {
        api().unlockMobileAudio();
        const cur = HIJAIYAH[hState.writeIndex] || HIJAIYAH[0];
        if (hState.writeStrokePoints < 5) {
          api().playWrong();
          showToast('hijaiyah-write-toast', '✏️ Ayo tebalkan dulu pakai jari ya!', true);
          api().speakIndonesian('Ayo coba tebalkan dulu hurufnya pakai jarimu ya!');
          return;
        }
        api().playCorrect();
        api().launchConfetti(55);
        showToast('hijaiyah-write-toast', `🎉 Masya Allah! Huruf ${cur.name} bagus sekali! ⭐`);
        api().speakIndonesian(`Masya Allah, tulisan huruf ${cur.speechName} kamu bagus sekali!`);
        if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
          window.CalistungAuth.recordActivity({
            level: 10,
            mode: 'hijaiyah-write',
            title: `Menulis Hijaiyah: ${cur.name}`,
            category: 'tulis',
            score: 1,
            total: 1,
            stars: 1,
            summary: `Menebalkan huruf Hijaiyah ${cur.name} (${cur.glyph})`
          });
        }
      });
    }
  }

  window.CalistungHijaiyah = {
    HIJAIYAH,
    openHijaiyahScreen,
    onResize
  };

  initHijaiyahCanvas();
  bindHijaiyahEvents();
})();
