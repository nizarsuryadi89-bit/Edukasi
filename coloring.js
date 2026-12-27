/* =========================================================
   Calistung TK — Mewarnai Edukasi (Level 9 · v7)
   Real Finger-Brushing ("Kuas Poles" stay-inside-the-lines via
   SVG clipPath) + Instant Tap Fill ("Isi Cepat"), 6 bold-outlined
   educational SVG illustrations, 8 spoken Indonesian colors,
   Bebas (Free) & Tantangan Warna (Voice-Guided Challenge) modes.
   ========================================================= */

(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const COLORS = [
    { id: 'merah', name: 'Merah', hex: '#EF4444' },
    { id: 'oranye', name: 'Oranye', hex: '#F97316' },
    { id: 'kuning', name: 'Kuning', hex: '#FACC15' },
    { id: 'hijau', name: 'Hijau', hex: '#22C55E' },
    { id: 'biru', name: 'Biru', hex: '#3B82F6' },
    { id: 'ungu', name: 'Ungu', hex: '#A855F7' },
    { id: 'pink', name: 'Merah Muda', hex: '#EC4899' },
    { id: 'cokelat', name: 'Cokelat', hex: '#A16207' }
  ];

  const DRAWINGS = [
    {
      id: 'apel',
      letter: 'A',
      title: 'Apel',
      emoji: '🍎',
      introSpeech: 'Ayo mewarnai gambar A untuk Apel!',
      parts: [
        { id: 'body', name: 'Badan Apel', targetColor: 'merah', brushGoal: 14 },
        { id: 'leaf', name: 'Daun Apel', targetColor: 'hijau', brushGoal: 7 },
        { id: 'stem', name: 'Tangkai Apel', targetColor: 'cokelat', brushGoal: 5 },
        { id: 'sun', name: 'Matahari', targetColor: 'kuning', brushGoal: 7 }
      ],
      svg: `
        <svg viewBox="0 0 320 260" class="coloring-svg" role="img" aria-label="Gambar mewarnai Apel">
          <g stroke="#E5A93B" stroke-width="4" stroke-linecap="round" class="decor-layer">
            <line x1="262" y1="14" x2="262" y2="24" />
            <line x1="262" y1="84" x2="262" y2="94" />
            <line x1="222" y1="54" x2="232" y2="54" />
            <line x1="292" y1="54" x2="302" y2="54" />
            <line x1="234" y1="26" x2="241" y2="33" />
            <line x1="283" y1="75" x2="290" y2="82" />
            <line x1="290" y1="26" x2="283" y2="33" />
            <line x1="241" y1="75" x2="234" y2="82" />
          </g>
          <circle data-part="sun" class="color-part" cx="262" cy="54" r="24" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <path data-part="stem" class="color-part" d="M148 76 C148 48 164 36 174 36 C179 44 170 58 164 78 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <path data-part="leaf" class="color-part" d="M164 62 C188 32 228 40 226 68 C206 86 178 82 164 62 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <path data-part="body" class="color-part" d="M156 84 C122 62 66 86 68 148 C70 206 112 242 146 236 C154 234 160 234 168 236 C202 242 244 206 246 148 C248 86 192 62 156 84 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <g pointer-events="none" class="face-layer">
            <circle cx="128" cy="148" r="7.5" fill="#3B2D22" />
            <circle cx="186" cy="148" r="7.5" fill="#3B2D22" />
            <circle cx="131" cy="145" r="2.5" fill="#FFFFFF" />
            <circle cx="189" cy="145" r="2.5" fill="#FFFFFF" />
            <path d="M142 172 Q157 188 172 172" fill="none" stroke="#3B2D22" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="106" cy="162" rx="9" ry="5" fill="#FF9E9E" opacity="0.55" />
            <ellipse cx="208" cy="162" rx="9" ry="5" fill="#FF9E9E" opacity="0.55" />
          </g>
        </svg>`
    },
    {
      id: 'rumah',
      letter: 'R',
      title: 'Rumah',
      emoji: '🏠',
      introSpeech: 'Ayo mewarnai gambar R untuk Rumah!',
      parts: [
        { id: 'roof', name: 'Atap Rumah', targetColor: 'merah', brushGoal: 12 },
        { id: 'wall', name: 'Dinding Rumah', targetColor: 'biru', brushGoal: 14 },
        { id: 'door', name: 'Pintu Rumah', targetColor: 'cokelat', brushGoal: 8 },
        { id: 'window', name: 'Jendela', targetColor: 'kuning', brushGoal: 7 },
        { id: 'sun', name: 'Matahari', targetColor: 'oranye', brushGoal: 7 }
      ],
      svg: `
        <svg viewBox="0 0 320 260" class="coloring-svg" role="img" aria-label="Gambar mewarnai Rumah">
          <line x1="24" y1="238" x2="296" y2="238" stroke="#3B2D22" stroke-width="5" stroke-linecap="round" class="decor-layer" />
          <circle data-part="sun" class="color-part" cx="266" cy="52" r="26" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <rect data-part="wall" class="color-part" x="76" y="122" width="168" height="116" rx="8" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <polygon data-part="roof" class="color-part" points="54,126 160,38 266,126" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <path data-part="door" class="color-part" d="M104 238 L104 166 C104 152 146 152 146 166 L146 238 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <rect data-part="window" class="color-part" x="174" y="154" width="48" height="46" rx="8" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <g pointer-events="none" class="face-layer">
            <circle cx="136" cy="202" r="4" fill="#3B2D22" />
            <line x1="198" y1="154" x2="198" y2="200" stroke="#3B2D22" stroke-width="3.5" />
            <line x1="174" y1="177" x2="222" y2="177" stroke="#3B2D22" stroke-width="3.5" />
          </g>
        </svg>`
    },
    {
      id: 'ikan',
      letter: 'I',
      title: 'Ikan',
      emoji: '🐟',
      introSpeech: 'Ayo mewarnai gambar I untuk Ikan!',
      parts: [
        { id: 'body', name: 'Badan Ikan', targetColor: 'oranye', brushGoal: 14 },
        { id: 'tail', name: 'Ekor Ikan', targetColor: 'kuning', brushGoal: 8 },
        { id: 'topfin', name: 'Sirip Atas', targetColor: 'merah', brushGoal: 7 },
        { id: 'botfin', name: 'Sirip Bawah', targetColor: 'hijau', brushGoal: 7 },
        { id: 'bubble', name: 'Gelembung Air', targetColor: 'biru', brushGoal: 6 }
      ],
      svg: `
        <svg viewBox="0 0 320 260" class="coloring-svg" role="img" aria-label="Gambar mewarnai Ikan">
          <path data-part="tail" class="color-part" d="M214 134 L284 78 C294 114 294 154 284 190 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <path data-part="topfin" class="color-part" d="M112 78 C134 34 184 36 196 82 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <path data-part="botfin" class="color-part" d="M126 190 C142 228 184 228 194 186 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <ellipse data-part="body" class="color-part" cx="138" cy="134" rx="92" ry="64" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <circle data-part="bubble" class="color-part" cx="40" cy="68" r="22" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5" />
          <g pointer-events="none" class="face-layer">
            <circle cx="88" cy="118" r="13" fill="#FFFFFF" stroke="#3B2D22" stroke-width="4" />
            <circle cx="84" cy="118" r="6" fill="#3B2D22" />
            <circle cx="82" cy="115" r="2" fill="#FFFFFF" />
            <path d="M52 146 Q68 160 86 148" fill="none" stroke="#3B2D22" stroke-width="4.5" stroke-linecap="round" />
            <path d="M138 110 Q152 134 138 158 M168 112 Q182 134 168 156" fill="none" stroke="#3B2D22" stroke-width="4" stroke-linecap="round" opacity="0.5" />
          </g>
        </svg>`
    },
    {
      id: 'mobil',
      letter: 'M',
      title: 'Mobil',
      emoji: '🚗',
      introSpeech: 'Ayo mewarnai gambar M untuk Mobil!',
      parts: [
        { id: 'body', name: 'Badan Mobil', targetColor: 'merah', brushGoal: 14 },
        { id: 'top', name: 'Atap Mobil', targetColor: 'biru', brushGoal: 10 },
        { id: 'window', name: 'Kaca Jendela', targetColor: 'kuning', brushGoal: 8 },
        { id: 'wheel1', name: 'Roda Depan', targetColor: 'cokelat', brushGoal: 7 },
        { id: 'wheel2', name: 'Roda Belakang', targetColor: 'cokelat', brushGoal: 7 }
      ],
      svg: `
        <svg viewBox="0 0 320 260" class="coloring-svg" role="img" aria-label="Gambar mewarnai Mobil">
          <line x1="20" y1="224" x2="300" y2="224" stroke="#3B2D22" stroke-width="5" stroke-linecap="round" class="decor-layer" />
          <path data-part="top" class="color-part" d="M84 128 L112 68 C118 58 128 54 140 54 L206 54 C218 54 228 60 234 72 L254 128 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <path data-part="window" class="color-part" d="M110 122 L126 76 L214 76 L228 122 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5" stroke-linejoin="round" />
          <rect data-part="body" class="color-part" x="38" y="124" width="244" height="70" rx="22" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <circle data-part="wheel1" class="color-part" cx="98" cy="196" r="30" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <circle data-part="wheel2" class="color-part" cx="224" cy="196" r="30" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <g pointer-events="none" class="face-layer">
            <line x1="170" y1="76" x2="170" y2="122" stroke="#3B2D22" stroke-width="4.5" />
            <rect x="46" y="142" width="16" height="22" rx="6" fill="#FFE082" stroke="#3B2D22" stroke-width="3.5" />
            <circle cx="98" cy="196" r="11" fill="#FFFDF8" stroke="#3B2D22" stroke-width="4" />
            <circle cx="224" cy="196" r="11" fill="#FFFDF8" stroke="#3B2D22" stroke-width="4" />
          </g>
        </svg>`
    },
    {
      id: 'kupu',
      letter: 'K',
      title: 'Kupu-kupu',
      emoji: '🦋',
      introSpeech: 'Ayo mewarnai gambar K untuk Kupu-kupu!',
      parts: [
        { id: 'wing_tl', name: 'Sayap Kiri Atas', targetColor: 'ungu', brushGoal: 10 },
        { id: 'wing_tr', name: 'Sayap Kanan Atas', targetColor: 'ungu', brushGoal: 10 },
        { id: 'wing_bl', name: 'Sayap Kiri Bawah', targetColor: 'pink', brushGoal: 9 },
        { id: 'wing_br', name: 'Sayap Kanan Bawah', targetColor: 'pink', brushGoal: 9 },
        { id: 'body', name: 'Badan Kupu-kupu', targetColor: 'kuning', brushGoal: 8 }
      ],
      svg: `
        <svg viewBox="0 0 320 260" class="coloring-svg" role="img" aria-label="Gambar mewarnai Kupu-kupu">
          <g class="decor-layer" pointer-events="none">
            <path d="M148 64 C138 36 122 30 116 36 M172 64 C182 36 198 30 204 36" fill="none" stroke="#3B2D22" stroke-width="5" stroke-linecap="round" />
            <circle cx="114" cy="36" r="5" fill="#3B2D22" />
            <circle cx="206" cy="36" r="5" fill="#3B2D22" />
          </g>
          <path data-part="wing_tl" class="color-part" d="M148 118 C118 48 38 42 36 106 C34 148 94 156 146 138 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <path data-part="wing_tr" class="color-part" d="M172 118 C202 48 282 42 284 106 C286 148 226 156 174 138 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <path data-part="wing_bl" class="color-part" d="M146 144 C98 144 52 178 66 216 C80 246 134 226 148 176 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <path data-part="wing_br" class="color-part" d="M174 144 C222 144 268 178 254 216 C240 246 186 226 172 176 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <rect data-part="body" class="color-part" x="142" y="64" width="36" height="148" rx="18" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <g pointer-events="none" class="face-layer">
            <circle cx="153" cy="84" r="3.5" fill="#3B2D22" />
            <circle cx="167" cy="84" r="3.5" fill="#3B2D22" />
            <path d="M153 96 Q160 103 167 96" fill="none" stroke="#3B2D22" stroke-width="3.5" stroke-linecap="round" />
          </g>
        </svg>`
    },
    {
      id: 'bunga',
      letter: 'B',
      title: 'Bunga',
      emoji: '🌸',
      introSpeech: 'Ayo mewarnai gambar B untuk Bunga!',
      parts: [
        { id: 'petal_t', name: 'Kelopak Atas', targetColor: 'pink', brushGoal: 7 },
        { id: 'petal_r', name: 'Kelopak Kanan', targetColor: 'pink', brushGoal: 7 },
        { id: 'petal_b', name: 'Kelopak Bawah', targetColor: 'pink', brushGoal: 7 },
        { id: 'petal_l', name: 'Kelopak Kiri', targetColor: 'pink', brushGoal: 7 },
        { id: 'center', name: 'Tengah Bunga', targetColor: 'kuning', brushGoal: 8 },
        { id: 'leaf_l', name: 'Daun Kiri', targetColor: 'hijau', brushGoal: 7 },
        { id: 'leaf_r', name: 'Daun Kanan', targetColor: 'hijau', brushGoal: 7 },
        { id: 'pot', name: 'Pot Bunga', targetColor: 'oranye', brushGoal: 9 }
      ],
      svg: `
        <svg viewBox="0 0 320 260" class="coloring-svg" role="img" aria-label="Gambar mewarnai Bunga">
          <line x1="160" y1="126" x2="160" y2="196" stroke="#3B2D22" stroke-width="8" stroke-linecap="round" class="decor-layer" />
          <path data-part="leaf_l" class="color-part" d="M158 170 C128 148 98 158 106 180 C116 196 144 190 158 176 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <path data-part="leaf_r" class="color-part" d="M162 170 C192 148 222 158 214 180 C204 196 176 190 162 176 Z" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" stroke-linejoin="round" />
          <polygon data-part="pot" class="color-part" points="116,194 204,194 190,244 130,244" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" stroke-linejoin="round" />
          <circle data-part="petal_t" class="color-part" cx="160" cy="48" r="28" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <circle data-part="petal_r" class="color-part" cx="204" cy="90" r="28" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <circle data-part="petal_b" class="color-part" cx="160" cy="132" r="28" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <circle data-part="petal_l" class="color-part" cx="116" cy="90" r="28" fill="#FFFFFF" stroke="#3B2D22" stroke-width="5.5" />
          <circle data-part="center" class="color-part" cx="160" cy="90" r="30" fill="#FFFFFF" stroke="#3B2D22" stroke-width="6" />
          <g pointer-events="none" class="face-layer">
            <circle cx="150" cy="86" r="4" fill="#3B2D22" />
            <circle cx="170" cy="86" r="4" fill="#3B2D22" />
            <path d="M150 98 Q160 107 170 98" fill="none" stroke="#3B2D22" stroke-width="3.8" stroke-linecap="round" />
          </g>
        </svg>`
    }
  ];

  const cState = {
    mode: 'free', // 'free' | 'mission'
    tool: 'brush', // 'brush' (Poles Kuas) | 'fill' (Isi Cepat)
    drawingIndex: 0,
    selectedColor: COLORS[0],
    filledParts: {}, // { partId: colorId }
    brushProgress: {}, // { partId: number of brush points }
    missionStep: 0,
    completed: false
  };

  // Active brush stroke state
  let activeSvg = null;
  let activePartId = null;
  let activePathEl = null;
  let activePathD = '';
  let isBrushing = false;
  let lastHintTime = 0;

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

  function getColorById(id) {
    return COLORS.find((c) => c.id === id) || COLORS[0];
  }

  function getCurrentDrawing() {
    return DRAWINGS[cState.drawingIndex] || DRAWINGS[0];
  }

  let toastTimer = null;
  function showColorToast(msg, isGood = true) {
    const t = $('color-toast');
    if (!t) return;
    if (toastTimer) clearTimeout(toastTimer);
    t.textContent = msg;
    t.classList.remove('hidden', 'is-hint');
    if (!isGood) t.classList.add('is-hint');
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2100);
  }

  function renderPalette() {
    const wrap = $('color-palette');
    if (!wrap) return;
    wrap.innerHTML = '';

    COLORS.forEach((col) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (cState.selectedColor.id === col.id ? ' active' : '');
      btn.dataset.colorId = col.id;
      btn.setAttribute('aria-label', `Warna ${col.name}`);
      btn.innerHTML = `
        <span class="swatch-circle" style="background:${col.hex}"></span>
        <span class="swatch-name">${col.name}</span>
      `;
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        cState.selectedColor = col;
        updatePaletteSelection();
        api().speakIndonesian(`Warna ${col.name}!`);
      });
      wrap.appendChild(btn);
    });
  }

  function updatePaletteSelection() {
    const wrap = $('color-palette');
    if (!wrap) return;
    wrap.querySelectorAll('.swatch-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.colorId === cState.selectedColor.id);
    });
  }

  function pulseHintColor(colorId) {
    const wrap = $('color-palette');
    if (!wrap) return;
    const btn = wrap.querySelector(`.swatch-btn[data-color-id="${colorId}"]`);
    if (btn) {
      btn.classList.remove('hint-pulse');
      void btn.offsetWidth;
      btn.classList.add('hint-pulse');
    }
  }

  function getCurrentPromptText() {
    const drawing = getCurrentDrawing();
    if (cState.completed) {
      return `🎉 Hebat! Gambar <strong>${drawing.title}</strong> selesai diwarnai!`;
    }
    const verb = cState.tool === 'brush' ? 'Poles' : 'Sentuh';
    if (cState.mode === 'mission') {
      const part = drawing.parts[cState.missionStep];
      if (!part) return '🎉 Selesai!';
      const targetCol = getColorById(part.targetColor);
      return `${verb} <strong>${part.name}</strong> dengan warna <span class="color-pill-hint"><span class="color-dot-mini" style="background:${targetCol.hex}"></span>${targetCol.name}</span>!`;
    }
    return `${drawing.emoji} <strong>${drawing.letter}</strong> untuk <strong>${drawing.title}</strong> — ${verb} gambar dengan jarimu!`;
  }

  function getCurrentPromptSpeech() {
    const drawing = getCurrentDrawing();
    if (cState.completed) {
      return `Hore! Gambar ${drawing.title} kamu sudah selesai diwarnai! Bagus sekali!`;
    }
    if (cState.mode === 'mission') {
      const part = drawing.parts[cState.missionStep];
      if (!part) return drawing.introSpeech;
      const targetCol = getColorById(part.targetColor);
      return `Ayo warnai ${part.name} dengan warna ${targetCol.name}!`;
    }
    return `${drawing.introSpeech} Pilih warna lalu poles gambarnya dengan jarimu.`;
  }

  function updateHeaderAndHighlights() {
    const drawing = getCurrentDrawing();
    const filledCount = Object.keys(cState.filledParts).length;
    const totalParts = drawing.parts.length;

    $('color-title').innerHTML = getCurrentPromptText();
    $('color-counter').textContent = `${cState.drawingIndex + 1} / ${DRAWINGS.length} · ${filledCount}/${totalParts}`;

    const stage = $('color-svg-wrap');
    if (!stage) return;
    stage.querySelectorAll('.outline-part').forEach((el) => {
      el.classList.remove('target-pulse');
    });

    if (cState.mode === 'mission' && !cState.completed) {
      const part = drawing.parts[cState.missionStep];
      if (part) {
        const outline = stage.querySelector(`.outline-part[data-outline-for="${part.id}"]`);
        if (outline) outline.classList.add('target-pulse');
      }
    }
  }

  function clientToSvgPoint(svg, clientX, clientY) {
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 160, y: 130 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const res = pt.matrixTransform(ctm.inverse());
    return { x: Number(res.x.toFixed(1)), y: Number(res.y.toFixed(1)) };
  }

  function findPartUnderClient(clientX, clientY) {
    const hit = document.elementFromPoint(clientX, clientY);
    if (!hit) return null;
    const partEl = hit.closest ? hit.closest('.color-part') : null;
    return partEl ? partEl.dataset.part : null;
  }

  function validateMissionPart(partId, speakHint = true) {
    if (cState.mode !== 'mission' || cState.completed) return true;
    const drawing = getCurrentDrawing();
    const targetPart = drawing.parts[cState.missionStep];
    if (!targetPart) return true;
    const targetCol = getColorById(targetPart.targetColor);
    const chosen = cState.selectedColor;
    const now = Date.now();

    if (partId !== targetPart.id) {
      if (speakHint && now - lastHintTime > 1200) {
        lastHintTime = now;
        api().playWrong();
        showColorToast(`👆 Poles bagian ${targetPart.name} yang berkedip ya!`, false);
        api().speakIndonesian(`Ayo warnai bagian ${targetPart.name} ya!`);
      }
      return false;
    }

    if (chosen.id !== targetCol.id) {
      if (speakHint && now - lastHintTime > 1200) {
        lastHintTime = now;
        api().playWrong();
        pulseHintColor(targetCol.id);
        showColorToast(`🎨 Pilih warna ${targetCol.name} dulu ya!`, false);
        api().speakIndonesian(`Coba pilih warna ${targetCol.name} dulu ya!`);
      }
      return false;
    }

    return true;
  }

  function completePart(partId, colorObj, fillSolid = true) {
    const drawing = getCurrentDrawing();
    const part = drawing.parts.find((p) => p.id === partId);
    if (!part || !activeSvg) return;

    const baseShape = activeSvg.querySelector(`.color-part[data-part="${partId}"]`);
    if (fillSolid && baseShape) {
      baseShape.setAttribute('fill', colorObj.hex);
    }

    const alreadyDone = Boolean(cState.filledParts[partId]);
    cState.filledParts[partId] = colorObj.id;

    if (cState.mode === 'mission' && !cState.completed) {
      const targetPart = drawing.parts[cState.missionStep];
      if (!targetPart || targetPart.id !== partId) return;

      cState.missionStep += 1;
      isBrushing = false;
      activePartId = null;
      activePathEl = null;

      if (cState.missionStep >= drawing.parts.length) {
        cState.completed = true;
        updateHeaderAndHighlights();
        api().playFanfare();
        api().launchConfetti(90);
        showColorToast(`🎉 Sempurna! ${drawing.title} selesai! ⭐`, true);
        api().speakIndonesian(`Sempurna! Semua warna pada gambar ${drawing.title} benar semua! Hebat sekali!`);
        if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
          window.CalistungAuth.recordActivity({
            level: 9,
            mode: 'coloring',
            title: `Mewarnai ${drawing.title}`,
            category: 'warna',
            score: drawing.parts.length,
            total: drawing.parts.length,
            stars: 3,
            summary: `Menyelesaikan Tantangan Mewarnai ${drawing.title}`
          });
        }
      } else {
        updateHeaderAndHighlights();
        const nextPart = drawing.parts[cState.missionStep];
        const nextCol = getColorById(nextPart.targetColor);
        api().playCorrect();
        api().launchConfetti(28);
        showColorToast(`✨ Bagus! ${part.name} warna ${colorObj.name}!`, true);
        api().speakIndonesian(`Hebat! ${part.name} warna ${colorObj.name}. Sekarang warnai ${nextPart.name} dengan warna ${nextCol.name}!`);
      }
      return;
    }

    // Free coloring mode
    const allDone = Object.keys(cState.filledParts).length >= drawing.parts.length;
    if (allDone && !cState.completed) {
      cState.completed = true;
      updateHeaderAndHighlights();
      api().playFanfare();
      api().launchConfetti(85);
      showColorToast(`🎉 Hore! Gambar ${drawing.title} selesai! ⭐`, true);
      api().speakIndonesian(`${part.name} warna ${colorObj.name}! Hore, gambar ${drawing.title} kamu sudah selesai diwarnai! Bagus sekali!`);
      if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
        window.CalistungAuth.recordActivity({
          level: 9,
          mode: 'coloring',
          title: `Mewarnai ${drawing.title}`,
          category: 'warna',
          score: drawing.parts.length,
          total: drawing.parts.length,
          stars: 2,
          summary: `Mewarnai bebas gambar ${drawing.title}`
        });
      }
    } else if (!alreadyDone || fillSolid) {
      updateHeaderAndHighlights();
      api().playClick();
      showColorToast(`🎨 ${part.name} warna ${colorObj.name}!`, true);
      api().speakIndonesian(`${part.name} warna ${colorObj.name}!`);
    }
  }

  function startBrushStroke(partId, clientX, clientY) {
    if (!activeSvg) return;
    if (!validateMissionPart(partId, true)) return;

    const paintGroup = activeSvg.querySelector(`.paint-layer[data-paint-for="${partId}"]`);
    if (!paintGroup) return;

    isBrushing = true;
    activePartId = partId;
    const pt = clientToSvgPoint(activeSvg, clientX, clientY);
    const col = cState.selectedColor;

    // Create a thick crayon/paint stroke clipped strictly inside the part
    const pathEl = document.createElementNS(SVG_NS, 'path');
    pathEl.setAttribute('fill', 'none');
    pathEl.setAttribute('stroke', col.hex);
    pathEl.setAttribute('stroke-width', '34');
    pathEl.setAttribute('stroke-linecap', 'round');
    pathEl.setAttribute('stroke-linejoin', 'round');
    activePathD = `M ${pt.x} ${pt.y} L ${pt.x + 0.1} ${pt.y}`;
    pathEl.setAttribute('d', activePathD);
    paintGroup.appendChild(pathEl);
    activePathEl = pathEl;

    cState.brushProgress[partId] = (cState.brushProgress[partId] || 0) + 1;
    api().playClick();
  }

  function continueBrushStroke(clientX, clientY) {
    if (!isBrushing || !activeSvg || !activePartId || !activePathEl) return;

    const pt = clientToSvgPoint(activeSvg, clientX, clientY);
    activePathD += ` L ${pt.x} ${pt.y}`;
    activePathEl.setAttribute('d', activePathD);

    // Count brushing progress while inside or near the active part
    cState.brushProgress[activePartId] = (cState.brushProgress[activePartId] || 0) + 1;
    const drawing = getCurrentDrawing();
    const part = drawing.parts.find((p) => p.id === activePartId);
    const goal = (part && part.brushGoal) || 10;

    if (cState.brushProgress[activePartId] >= goal && !cState.filledParts[activePartId]) {
      // Smoothly finish filling the brushed part with celebratory audio!
      completePart(activePartId, cState.selectedColor, true);
    }
  }

  function endBrushStroke() {
    if (!isBrushing) return;
    const finishedPart = activePartId;
    isBrushing = false;
    activePartId = null;
    activePathEl = null;
    activePathD = '';

    // In Free mode, even a short dab announces the color & marks progress cleanly
    if (cState.mode === 'free' && finishedPart && !cState.filledParts[finishedPart] && (cState.brushProgress[finishedPart] || 0) >= 3) {
      completePart(finishedPart, cState.selectedColor, false);
    }
  }

  function buildLayeredSvg(svgEl) {
    // 1. Create <defs> with a <clipPath> cloned from every colorable part
    const defs = document.createElementNS(SVG_NS, 'defs');
    const paintContainer = document.createElementNS(SVG_NS, 'g');
    paintContainer.setAttribute('pointer-events', 'none');
    const outlineContainer = document.createElementNS(SVG_NS, 'g');
    outlineContainer.setAttribute('pointer-events', 'none');

    const parts = Array.from(svgEl.querySelectorAll('.color-part'));
    parts.forEach((partEl) => {
      const partId = partEl.dataset.part;
      const clipId = `clip-${cState.drawingIndex}-${partId}`;

      const cp = document.createElementNS(SVG_NS, 'clipPath');
      cp.setAttribute('id', clipId);
      const geomClone = partEl.cloneNode(true);
      geomClone.removeAttribute('class');
      geomClone.removeAttribute('data-part');
      geomClone.removeAttribute('stroke');
      geomClone.removeAttribute('stroke-width');
      cp.appendChild(geomClone);
      defs.appendChild(cp);

      // Paint layer clipped to this part (stays inside the lines!)
      const layer = document.createElementNS(SVG_NS, 'g');
      layer.setAttribute('class', 'paint-layer');
      layer.setAttribute('data-paint-for', partId);
      layer.setAttribute('clip-path', `url(#${clipId})`);
      paintContainer.appendChild(layer);

      // Crisp top outline so brush strokes never cover the cartoon border!
      const outlineClone = partEl.cloneNode(true);
      outlineClone.setAttribute('fill', 'none');
      outlineClone.setAttribute('class', 'outline-part');
      outlineClone.setAttribute('data-outline-for', partId);
      outlineClone.removeAttribute('data-part');
      outlineContainer.appendChild(outlineClone);

      // Base hit-target keeps fill="#FFFFFF" and removes duplicate stroke
      partEl.setAttribute('stroke', 'transparent');
    });

    svgEl.insertBefore(defs, svgEl.firstChild);

    // Place paintContainer and outlineContainer below .face-layer (so eyes/smile stay crisp on top!)
    const faceLayer = svgEl.querySelector('.face-layer');
    if (faceLayer) {
      svgEl.insertBefore(paintContainer, faceLayer);
      svgEl.insertBefore(outlineContainer, faceLayer);
    } else {
      svgEl.appendChild(paintContainer);
      svgEl.appendChild(outlineContainer);
    }

    // Bind unified pointer events directly on the SVG for effortless finger brushing & tapping!
    svgEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      api().unlockMobileAudio();
      const partId = findPartUnderClient(e.clientX, e.clientY);
      if (!partId) return;

      if (cState.tool === 'fill') {
        if (!validateMissionPart(partId, true)) return;
        // Clear any brush strokes on that part and fill cleanly
        const pLayer = svgEl.querySelector(`.paint-layer[data-paint-for="${partId}"]`);
        if (pLayer) pLayer.innerHTML = '';
        completePart(partId, cState.selectedColor, true);
      } else {
        if (svgEl.setPointerCapture) {
          try { svgEl.setPointerCapture(e.pointerId); } catch (_) {}
        }
        startBrushStroke(partId, e.clientX, e.clientY);
      }
    });

    svgEl.addEventListener('pointermove', (e) => {
      if (!isBrushing) return;
      e.preventDefault();
      continueBrushStroke(e.clientX, e.clientY);
    });

    svgEl.addEventListener('pointerup', endBrushStroke);
    svgEl.addEventListener('pointercancel', endBrushStroke);
  }

  function loadDrawing(shouldSpeak = true) {
    const drawing = getCurrentDrawing();
    cState.filledParts = {};
    cState.brushProgress = {};
    cState.missionStep = 0;
    cState.completed = false;
    isBrushing = false;
    activePartId = null;
    activePathEl = null;

    const stage = $('color-svg-wrap');
    if (!stage) return;
    stage.innerHTML = drawing.svg;
    activeSvg = stage.querySelector('svg');
    if (activeSvg) buildLayeredSvg(activeSvg);

    updateHeaderAndHighlights();
    if (shouldSpeak) {
      api().speakIndonesian(getCurrentPromptSpeech());
    }
  }

  function updateToolButtons() {
    document.querySelectorAll('[data-color-tool]').forEach((b) => {
      const active = b.dataset.colorTool === cState.tool;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function openColorScreen(shouldSpeak = true) {
    const run = () => {
      api().unlockMobileAudio();
      api().playClick();
      api().showScreen('color');
      renderPalette();
      updateToolButtons();
      loadDrawing(shouldSpeak);
    };
    if (window.CalistungAuth && window.CalistungAuth.requireAuthForLevel) {
      window.CalistungAuth.requireAuthForLevel(9, 'Mewarnai Gambar & Warna', run);
    } else {
      run();
    }
  }

  function bindColorEvents() {
    const btnOpen = $('btn-open-color');
    if (btnOpen) btnOpen.addEventListener('click', () => openColorScreen(true));

    const btnBack = $('btn-color-back');
    if (btnBack) btnBack.addEventListener('click', () => { api().playClick(); api().showScreen('home'); });

    document.querySelectorAll('[data-color-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        cState.mode = btn.dataset.colorMode;
        document.querySelectorAll('[data-color-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        loadDrawing(true);
      });
    });

    document.querySelectorAll('[data-color-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        cState.tool = btn.dataset.colorTool;
        updateToolButtons();
        updateHeaderAndHighlights();
        const label = cState.tool === 'brush' ? 'Mode kuas poles aktif!' : 'Mode isi cepat aktif!';
        showColorToast(cState.tool === 'brush' ? '🖍️ Kuas Poles aktif!' : '🪣 Isi Cepat aktif!', true);
        api().speakIndonesian(label);
      });
    });

    const btnSpeak = $('btn-color-speak');
    if (btnSpeak) {
      btnSpeak.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        api().speakIndonesian(getCurrentPromptSpeech());
      });
    }

    const btnClear = $('btn-color-clear');
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        api().playClick();
        loadDrawing(false);
        showColorToast('🔄 Gambar dibersihkan!', true);
      });
    }

    const btnPrev = $('btn-color-prev');
    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        cState.drawingIndex = (cState.drawingIndex - 1 + DRAWINGS.length) % DRAWINGS.length;
        loadDrawing(true);
      });
    }

    const btnNext = $('btn-color-next');
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        cState.drawingIndex = (cState.drawingIndex + 1) % DRAWINGS.length;
        loadDrawing(true);
      });
    }
  }

  window.CalistungColoring = { openColorScreen };
  bindColorEvents();
})();
