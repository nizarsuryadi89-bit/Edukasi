/* =========================================================
   Calistung TK — Level 12: Susun Kata Sehari-hari
   Menyusun huruf menjadi kata benda, hewan, buah, dan tanaman
   yang sering ditemui anak TK, lengkap dengan suara & petunjuk.
   ========================================================= */

(() => {
  'use strict';

  const WORD_BANK = [
    // Hewan (🐾)
    { word: 'SAPI', cat: 'hewan', catLabel: 'Hewan', emoji: '🐄', hint: 'Hewan yang menghasilkan susu' },
    { word: 'IKAN', cat: 'hewan', catLabel: 'Hewan', emoji: '🐟', hint: 'Hewan yang berenang di air' },
    { word: 'AYAM', cat: 'hewan', catLabel: 'Hewan', emoji: '🐔', hint: 'Hewan yang berkokok dan bertelur' },
    { word: 'KUDA', cat: 'hewan', catLabel: 'Hewan', emoji: '🐴', hint: 'Hewan yang suka berlari kencang' },
    { word: 'BEBEK', cat: 'hewan', catLabel: 'Hewan', emoji: '🦆', hint: 'Hewan yang berbunyi wek wek' },
    { word: 'GAJAH', cat: 'hewan', catLabel: 'Hewan', emoji: '🐘', hint: 'Hewan besar berbelalai panjang' },
    { word: 'KUCING', cat: 'hewan', catLabel: 'Hewan', emoji: '🐱', hint: 'Hewan lucu yang mengeong meong' },
    { word: 'RUSA', cat: 'hewan', catLabel: 'Hewan', emoji: '🦌', hint: 'Hewan bertanduk cabang yang lincah' },

    // Buah (🍓)
    { word: 'APEL', cat: 'buah', catLabel: 'Buah', emoji: '🍎', hint: 'Buah merah yang renyah dan manis' },
    { word: 'CERI', cat: 'buah', catLabel: 'Buah', emoji: '🍒', hint: 'Buah kecil berwarna merah cerah' },
    { word: 'JERUK', cat: 'buah', catLabel: 'Buah', emoji: '🍊', hint: 'Buah bulat berwarna oranye segar' },
    { word: 'NANAS', cat: 'buah', catLabel: 'Buah', emoji: '🍍', hint: 'Buah kuning bermahkota daun' },
    { word: 'MELON', cat: 'buah', catLabel: 'Buah', emoji: '🍈', hint: 'Buah bulat hijau yang manis' },
    { word: 'PISANG', cat: 'buah', catLabel: 'Buah', emoji: '🍌', hint: 'Buah kuning panjang kesukaan monyet' },
    { word: 'MANGGA', cat: 'buah', catLabel: 'Buah', emoji: '🥭', hint: 'Buah manis harum berwarna kuning' },
    { word: 'ANGGUR', cat: 'buah', catLabel: 'Buah', emoji: '🍇', hint: 'Buah kecil ungu yang bergerombol' },

    // Tanaman (🌿)
    { word: 'DAUN', cat: 'tanaman', catLabel: 'Tanaman', emoji: '🍃', hint: 'Bagian tanaman yang berwarna hijau' },
    { word: 'AKAR', cat: 'tanaman', catLabel: 'Tanaman', emoji: '🌱', hint: 'Bagian tanaman di dalam tanah' },
    { word: 'PADI', cat: 'tanaman', catLabel: 'Tanaman', emoji: '🌾', hint: 'Tanaman di sawah penghasil beras' },
    { word: 'BUNGA', cat: 'tanaman', catLabel: 'Tanaman', emoji: '🌸', hint: 'Bagian tanaman yang indah dan harum' },
    { word: 'POHON', cat: 'tanaman', catLabel: 'Tanaman', emoji: '🌳', hint: 'Tumbuhan besar berbatang kayu' },
    { word: 'MAWAR', cat: 'tanaman', catLabel: 'Tanaman', emoji: '🌹', hint: 'Bunga merah yang wangi' },

    // Benda & Alam Sehari-hari (🏠)
    { word: 'BOLA', cat: 'benda', catLabel: 'Benda', emoji: '⚽', hint: 'Mainan bulat untuk ditendang' },
    { word: 'BUKU', cat: 'benda', catLabel: 'Benda', emoji: '📖', hint: 'Teman untuk membaca dan belajar' },
    { word: 'TOPI', cat: 'benda', catLabel: 'Benda', emoji: '🎩', hint: 'Dipakai di kepala saat panas' },
    { word: 'MEJA', cat: 'benda', catLabel: 'Benda', emoji: '🪑', hint: 'Tempat menaruh buku dan makanan' },
    { word: 'RUMAH', cat: 'benda', catLabel: 'Benda', emoji: '🏠', hint: 'Tempat tinggal bersama keluarga' },
    { word: 'BULAN', cat: 'benda', catLabel: 'Alam', emoji: '🌙', hint: 'Bercahaya di langit malam hari' }
  ];

  const LETTER_SPEECH = {
    A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'ef', G: 'ge', H: 'ha',
    I: 'i', J: 'je', K: 'ka', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pe',
    Q: 'ki', R: 'er', S: 'es', T: 'te', U: 'u', V: 've', W: 'we', X: 'eks',
    Y: 'ye', Z: 'zet'
  };

  const ROUND_SIZE = 8;

  const wState = {
    cat: 'all',
    deck: [],
    index: 0,
    score: 0,
    solvedCurrent: false,
    tiles: [],   // [{ id, letter, used }]
    slots: []    // [tileId | null]
  };

  const $ = (id) => document.getElementById(id);

  function api() {
    return window.CalistungApp || {
      speakIndonesian: () => {},
      playClick: () => {},
      playCorrect: () => {},
      playWrong: () => {},
      playFanfare: () => {},
      launchConfetti: () => {},
      unlockMobileAudio: () => {},
      showScreen: () => {}
    };
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildDeck() {
    const pool = wState.cat === 'all'
      ? WORD_BANK
      : WORD_BANK.filter((item) => item.cat === wState.cat);
    const chosen = shuffle(pool).slice(0, Math.min(ROUND_SIZE, pool.length));
    wState.deck = chosen;
    wState.index = 0;
    wState.score = 0;
  }

  function setupCurrentWord(shouldSpeak = true) {
    const item = wState.deck[wState.index];
    if (!item) return;

    wState.solvedCurrent = false;
    const letters = item.word.split('');
    let scrambled = shuffle(letters);
    // Avoid giving the exact unscrambled order when length > 1
    if (letters.length > 1 && scrambled.join('') === item.word) {
      scrambled = scrambled.slice(1).concat(scrambled[0]);
    }

    wState.tiles = scrambled.map((ch, idx) => ({
      id: idx,
      letter: ch,
      used: false
    }));
    wState.slots = new Array(letters.length).fill(null);

    renderWordUI();
    if (shouldSpeak) {
      api().speakIndonesian(`Susun huruf menjadi kata ${item.word.toLowerCase()}!`);
    }
  }

  function renderWordUI() {
    const item = wState.deck[wState.index];
    if (!item) return;

    const emojiEl = $('wb-emoji');
    const catEl = $('wb-cat-tag');
    const hintEl = $('wb-hint-text');
    const progEl = $('wb-counter');
    const scoreEl = $('wb-score');
    const slotsEl = $('wb-slots');
    const bankEl = $('wb-bank');
    const feedbackEl = $('wb-feedback');
    const nextBtn = $('btn-wb-next');
    const resetBtn = $('btn-wb-reset');

    if (emojiEl) emojiEl.textContent = item.emoji;
    if (catEl) catEl.textContent = item.catLabel;
    if (hintEl) hintEl.textContent = item.hint;
    if (progEl) progEl.textContent = `${wState.index + 1} / ${wState.deck.length}`;
    if (scoreEl) scoreEl.textContent = String(wState.score);

    if (slotsEl) {
      slotsEl.innerHTML = '';
      wState.slots.forEach((tileId, slotIdx) => {
        const slotBtn = document.createElement('button');
        slotBtn.type = 'button';
        slotBtn.className = 'wb-slot';
        if (tileId !== null) {
          const tile = wState.tiles.find((t) => t.id === tileId);
          slotBtn.textContent = tile ? tile.letter : '';
          slotBtn.classList.add('filled');
          if (wState.solvedCurrent) slotBtn.classList.add('correct');
          slotBtn.setAttribute('aria-label', `Kotak ${slotIdx + 1}: ${tile ? tile.letter : ''}`);
        } else {
          slotBtn.textContent = '';
          slotBtn.setAttribute('aria-label', `Kotak ${slotIdx + 1} kosong`);
        }
        slotBtn.addEventListener('click', () => handleSlotTap(slotIdx));
        slotsEl.appendChild(slotBtn);
      });
    }

    if (bankEl) {
      bankEl.innerHTML = '';
      wState.tiles.forEach((tile) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wb-tile';
        btn.textContent = tile.letter;
        btn.disabled = tile.used || wState.solvedCurrent;
        if (tile.used) btn.classList.add('used');
        btn.setAttribute('aria-label', `Huruf ${tile.letter}`);
        btn.addEventListener('click', () => handleTileTap(tile.id));
        bankEl.appendChild(btn);
      });
    }

    if (feedbackEl && !wState.solvedCurrent) {
      const filledCount = wState.slots.filter((x) => x !== null).length;
      if (filledCount === 0) {
        feedbackEl.className = 'wb-feedback';
        feedbackEl.textContent = 'Ketuk huruf di bawah untuk menyusun kata!';
      }
    }

    if (nextBtn) {
      nextBtn.classList.toggle('hidden', !wState.solvedCurrent);
      nextBtn.textContent = wState.index >= wState.deck.length - 1
        ? 'Selesai & Simpan ⭐'
        : 'Kata Berikutnya →';
    }
    if (resetBtn) {
      resetBtn.classList.toggle('hidden', wState.solvedCurrent);
    }
  }

  function handleTileTap(tileId) {
    if (wState.solvedCurrent) return;
    api().unlockMobileAudio();
    const tile = wState.tiles.find((t) => t.id === tileId);
    if (!tile || tile.used) return;

    const emptyIdx = wState.slots.indexOf(null);
    if (emptyIdx === -1) return;

    api().playClick();
    tile.used = true;
    wState.slots[emptyIdx] = tile.id;

    const spokenLetter = LETTER_SPEECH[tile.letter] || tile.letter;
    api().speakIndonesian(spokenLetter);

    renderWordUI();
    checkWordCompletion();
  }

  function handleSlotTap(slotIdx) {
    if (wState.solvedCurrent) return;
    const tileId = wState.slots[slotIdx];
    if (tileId === null) return;

    api().unlockMobileAudio();
    api().playClick();
    const tile = wState.tiles.find((t) => t.id === tileId);
    if (tile) tile.used = false;
    wState.slots[slotIdx] = null;

    const feedbackEl = $('wb-feedback');
    if (feedbackEl) {
      feedbackEl.className = 'wb-feedback';
      feedbackEl.textContent = 'Ketuk huruf di bawah untuk menyusun kata!';
    }
    renderWordUI();
  }

  function checkWordCompletion() {
    if (wState.slots.some((x) => x === null)) return;
    const item = wState.deck[wState.index];
    if (!item) return;

    const formed = wState.slots
      .map((id) => {
        const t = wState.tiles.find((x) => x.id === id);
        return t ? t.letter : '';
      })
      .join('');

    const feedbackEl = $('wb-feedback');
    const slotsEl = $('wb-slots');

    if (formed === item.word) {
      wState.solvedCurrent = true;
      wState.score += 1;
      api().playCorrect();
      api().launchConfetti(48);
      if (feedbackEl) {
        feedbackEl.className = 'wb-feedback ok';
        feedbackEl.textContent = `🎉 Hebat! ${item.word.split('').join('-')} dibaca ${item.word}! ⭐`;
      }
      const spelled = item.word.split('').map((ch) => LETTER_SPEECH[ch] || ch).join(' ');
      api().speakIndonesian(`Hebat sekali! ${spelled}, dibaca ${item.word.toLowerCase()}!`);
      renderWordUI();
    } else {
      api().playWrong();
      if (slotsEl) {
        slotsEl.classList.remove('shake');
        void slotsEl.offsetWidth;
        slotsEl.classList.add('shake');
      }
      if (feedbackEl) {
        feedbackEl.className = 'wb-feedback warn';
        feedbackEl.textContent = `🦉 Hampir tepat! Yuk ketuk huruf untuk perbaiki atau tekan Ulang.`;
      }
      api().speakIndonesian(`Belum tepat, ayo susun lagi menjadi kata ${item.word.toLowerCase()}!`);
    }
  }

  function resetCurrentWord() {
    if (wState.solvedCurrent) return;
    api().playClick();
    wState.tiles.forEach((t) => { t.used = false; });
    wState.slots.fill(null);
    const feedbackEl = $('wb-feedback');
    if (feedbackEl) {
      feedbackEl.className = 'wb-feedback';
      feedbackEl.textContent = 'Ketuk huruf di bawah untuk menyusun kata!';
    }
    renderWordUI();
  }

  function giveHint() {
    if (wState.solvedCurrent) return;
    api().unlockMobileAudio();
    const item = wState.deck[wState.index];
    if (!item) return;

    const targetIdx = wState.slots.findIndex((id, idx) => {
      if (id === null) return true;
      const t = wState.tiles.find((x) => x.id === id);
      return !t || t.letter !== item.word[idx];
    });
    if (targetIdx === -1) return;

    const neededLetter = item.word[targetIdx];
    // Free wrong tile in targetIdx if occupied
    const existingId = wState.slots[targetIdx];
    if (existingId !== null) {
      const existingTile = wState.tiles.find((x) => x.id === existingId);
      if (existingTile) existingTile.used = false;
      wState.slots[targetIdx] = null;
    }

    // Find an unused tile with neededLetter, or free one from a later wrong slot
    let chosenTile = wState.tiles.find((t) => !t.used && t.letter === neededLetter);
    if (!chosenTile) {
      const wrongSlotIdx = wState.slots.findIndex((id, idx) => {
        if (id === null) return false;
        const t = wState.tiles.find((x) => x.id === id);
        return t && t.letter === neededLetter && item.word[idx] !== neededLetter;
      });
      if (wrongSlotIdx !== -1) {
        const freedId = wState.slots[wrongSlotIdx];
        wState.slots[wrongSlotIdx] = null;
        chosenTile = wState.tiles.find((t) => t.id === freedId);
        if (chosenTile) chosenTile.used = false;
      }
    }

    if (chosenTile) {
      api().playClick();
      chosenTile.used = true;
      wState.slots[targetIdx] = chosenTile.id;
      api().speakIndonesian(`Petunjuk: huruf ${LETTER_SPEECH[neededLetter] || neededLetter}`);
      renderWordUI();
      checkWordCompletion();
    }
  }

  function nextWordOrFinish() {
    api().unlockMobileAudio();
    api().playClick();
    if (wState.index < wState.deck.length - 1) {
      wState.index += 1;
      setupCurrentWord(true);
    } else {
      const total = wState.deck.length;
      const score = wState.score;
      api().playFanfare();
      api().launchConfetti(90);
      api().speakIndonesian(`Luar biasa! Kamu berhasil menyusun ${score} kata sehari-hari!`);

      if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
        window.CalistungAuth.recordActivity({
          level: 12,
          mode: 'wordbuilder',
          title: 'Susun Kata Sehari-hari',
          category: 'baca',
          score,
          total,
          stars: score,
          summary: `Menyusun ${score} dari ${total} kata (${wState.cat === 'all' ? 'Semua' : wState.cat})`
        });
      }

      const feedbackEl = $('wb-feedback');
      if (feedbackEl) {
        feedbackEl.className = 'wb-feedback ok';
        feedbackEl.textContent = `🎉 Selesai! Kamu menyusun ${score} kata! Memulai ronde baru...`;
      }
      setTimeout(() => {
        buildDeck();
        setupCurrentWord(true);
      }, 1700);
    }
  }

  function openWordBuilderScreen(shouldSpeak = true) {
    const run = () => {
      api().unlockMobileAudio();
      api().playClick();
      api().showScreen('wordbuilder');
      buildDeck();
      setupCurrentWord(shouldSpeak);
    };
    if (window.CalistungAuth && window.CalistungAuth.requireAuthForLevel) {
      window.CalistungAuth.requireAuthForLevel(12, 'Susun Kata Sehari-hari', run);
    } else {
      run();
    }
  }

  function bindWordBuilderEvents() {
    const btnOpen = $('btn-open-wordbuilder');
    if (btnOpen) btnOpen.addEventListener('click', () => openWordBuilderScreen(true));

    const btnBack = $('btn-wb-back');
    if (btnBack) {
      btnBack.addEventListener('click', () => {
        api().playClick();
        api().showScreen('home');
      });
    }

    const btnSpeak = $('btn-wb-speak');
    if (btnSpeak) {
      btnSpeak.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        const item = wState.deck[wState.index];
        if (item) api().speakIndonesian(`${item.word.toLowerCase()}. ${item.hint}`);
      });
    }

    const btnReset = $('btn-wb-reset');
    if (btnReset) btnReset.addEventListener('click', resetCurrentWord);

    const btnHint = $('btn-wb-hint');
    if (btnHint) btnHint.addEventListener('click', giveHint);

    const btnNext = $('btn-wb-next');
    if (btnNext) btnNext.addEventListener('click', nextWordOrFinish);

    document.querySelectorAll('[data-wb-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        wState.cat = btn.dataset.wbCat || 'all';
        document.querySelectorAll('[data-wb-cat]').forEach((b) => b.classList.toggle('active', b === btn));
        buildDeck();
        setupCurrentWord(true);
      });
    });
  }

  window.CalistungWordBuilder = { openWordBuilderScreen };
  bindWordBuilderEvents();
})();
