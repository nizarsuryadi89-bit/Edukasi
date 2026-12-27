/* =========================================================
   Calistung TK — Studio Avatar & Seragam (Level 10 · v9)
   Chibi Pazu-style character with thick outlines, glossy eyes,
   pink podium, sleek black bob hair, round glasses, headphones,
   and mix-and-match uniforms, outfits, hats & shoes!
   ========================================================= */

(() => {
  'use strict';

  const SKIN_TONES = [
    { id: 'cerah', name: 'Cerah', hex: '#FCD5B5', shadow: '#EEB48C' },
    { id: 'langsat', name: 'Kuning Langsat', hex: '#F4C49C', shadow: '#DDA274' },
    { id: 'sawo', name: 'Sawo Matang', hex: '#D89A6C', shadow: '#B97B4E' },
    { id: 'manis', name: 'Cokelat Manis', hex: '#A96E44', shadow: '#89522D' }
  ];

  const HAIRS = [
    { id: 'bob', name: 'Bob Poni', emoji: '👩', color: '#1F1B1C' },
    { id: 'kuncir', name: 'Kuncir Dua', emoji: '👧', color: '#2B211D' },
    { id: 'pendek', name: 'Pendek', emoji: '👦', color: '#1F1B1C' },
    { id: 'keriting', name: 'Keriting', emoji: '🧑', color: '#2B1F1A' },
    { id: 'hijab', name: 'Hijab Pink', emoji: '🧕', color: '#EC4899' },
    { id: 'peci', name: 'Rambut Peci', emoji: '🧢', color: '#1F1B1C' }
  ];

  const FACES = [
    { id: 'bulat', name: 'Kacamata', emoji: '🤓' },
    { id: 'ceria', name: 'Senyum', emoji: '😊' },
    { id: 'tawa', name: 'Tertawa', emoji: '😄' },
    { id: 'malu', name: 'Pipi Merah', emoji: '☺️' }
  ];

  const OUTFITS = [
    { id: 'kasual', name: 'Kasual Jeans', emoji: '👖', speech: 'Baju Kasual dan Celana Jins' },
    { id: 'tk', name: 'Seragam TK', emoji: '🏫', speech: 'Seragam anak TK' },
    { id: 'dokter', name: 'Dokter Cilik', emoji: '👩‍⚕️', speech: 'Seragam Dokter Cilik' },
    { id: 'polisi', name: 'Polisi Cilik', emoji: '👮', speech: 'Seragam Polisi Cilik' },
    { id: 'pemadam', name: 'Pemadam', emoji: '🚒', speech: 'Seragam Pemadam Kebakaran' },
    { id: 'astronot', name: 'Astronot', emoji: '👨‍🚀', speech: 'Baju Astronot' },
    { id: 'koki', name: 'Koki Cilik', emoji: '👩‍🍳', speech: 'Seragam Koki Cilik' },
    { id: 'batik', name: 'Batik Indah', emoji: '🇮🇩', speech: 'Baju Batik Nusantara' }
  ];

  const HATS = [
    { id: 'headphone', name: 'Headphone', emoji: '🎧' },
    { id: 'none', name: 'Tanpa Topi', emoji: '🚫' },
    { id: 'tk', name: 'Topi TK', emoji: '🎓' },
    { id: 'dokter', name: 'Topi Dokter', emoji: '🧢' },
    { id: 'polisi', name: 'Topi Polisi', emoji: '👮' },
    { id: 'pemadam', name: 'Helm Api', emoji: '⛑️' },
    { id: 'astronot', name: 'Helm Bulan', emoji: '🪐' },
    { id: 'koki', name: 'Topi Koki', emoji: '👨‍🍳' }
  ];

  const SHOES = [
    { id: 'krem', name: 'Kets Krem', emoji: '👟', color: '#E8D5B7', sole: '#FFFFFF' },
    { id: 'hitam', name: 'Sepatu TK', emoji: '👞', color: '#262120', sole: '#475569' },
    { id: 'merah', name: 'Kets Merah', emoji: '👟', color: '#EF4444', sole: '#FFFFFF' },
    { id: 'biru', name: 'Kets Biru', emoji: '🥿', color: '#3B82F6', sole: '#FFFFFF' },
    { id: 'kuning', name: 'Bot Kuning', emoji: '🥾', color: '#F59E0B', sole: '#78350F' }
  ];

  const MISSIONS = [
    {
      title: 'Dokter Cilik',
      emoji: '👩‍⚕️',
      outfit: 'dokter',
      hat: 'dokter',
      prompt: 'Pasangkan baju & topi <strong>Dokter Cilik</strong> 👩‍⚕️!',
      speech: 'Ayo pasangkan baju dan topi Dokter Cilik! Dokter membantu menyembuhkan orang sakit.',
      praise: 'Hebat! Dokter Cilik siap memeriksa pasien dengan stetoskop!'
    },
    {
      title: 'Polisi Cilik',
      emoji: '👮',
      outfit: 'polisi',
      hat: 'polisi',
      prompt: 'Pasangkan seragam & topi <strong>Polisi Cilik</strong> 👮!',
      speech: 'Ayo pasangkan seragam dan topi Polisi Cilik! Polisi menjaga keamanan dan lalu lintas.',
      praise: 'Keren! Polisi Cilik siap mengatur lalu lintas dengan tertib!'
    },
    {
      title: 'Pemadam Kebakaran',
      emoji: '🚒',
      outfit: 'pemadam',
      hat: 'pemadam',
      prompt: 'Pasangkan baju & helm <strong>Pemadam</strong> 🚒!',
      speech: 'Ayo pasangkan baju dan helm Pemadam Kebakaran!',
      praise: 'Mantap! Pemadam Kebakaran siap memadamkan api dan menolong!'
    },
    {
      title: 'Astronot',
      emoji: '👨‍🚀',
      outfit: 'astronot',
      hat: 'astronot',
      prompt: 'Pasangkan baju & helm <strong>Astronot</strong> 👨‍🚀!',
      speech: 'Ayo pasangkan baju dan helm Astronot untuk terbang ke bulan!',
      praise: 'Luar biasa! Astronot siap meluncur ke luar angkasa!'
    },
    {
      title: 'Koki Cilik',
      emoji: '👩‍🍳',
      outfit: 'koki',
      hat: 'koki',
      prompt: 'Pasangkan baju & topi <strong>Koki Cilik</strong> 👩‍🍳!',
      speech: 'Ayo pasangkan baju dan topi Koki Cilik!',
      praise: 'Pintar! Koki Cilik siap memasak makanan yang lezat!'
    },
    {
      title: 'Anak Sekolah TK',
      emoji: '🏫',
      outfit: 'tk',
      hat: 'tk',
      prompt: 'Pasangkan seragam & topi <strong>Sekolah TK</strong> 🏫!',
      speech: 'Ayo pasangkan seragam dan topi Anak Sekolah TK!',
      praise: 'Bagus sekali! Ayo semangat berangkat ke sekolah TK!'
    }
  ];

  const TABS = [
    { id: 'outfit', label: '👕 Baju' },
    { id: 'hat', label: '🎧 Topi' },
    { id: 'hair', label: '💇 Rambut' },
    { id: 'face', label: '🤓 Wajah' },
    { id: 'shoes', label: '👟 Sepatu' }
  ];

  // Default matches the user's uploaded chibi character!
  const aState = {
    mode: 'free', // 'free' | 'mission'
    activeTab: 'outfit',
    missionIndex: 0,
    missionDone: false,
    skin: 'cerah',
    hair: 'bob',
    face: 'bulat',
    outfit: 'kasual',
    hat: 'headphone',
    shoes: 'krem'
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

  let toastTimer = null;
  function showAvatarToast(msg, isGood = true) {
    const t = $('avatar-toast');
    if (!t) return;
    if (toastTimer) clearTimeout(toastTimer);
    t.textContent = msg;
    t.classList.remove('hidden', 'is-hint');
    if (!isGood) t.classList.add('is-hint');
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2200);
  }

  function renderAvatarSvg() {
    const stage = $('avatar-svg-wrap');
    if (!stage) return;

    const skinObj = SKIN_TONES.find((s) => s.id === aState.skin) || SKIN_TONES[0];
    const hairObj = HAIRS.find((h) => h.id === aState.hair) || HAIRS[0];
    const shoeObj = SHOES.find((s) => s.id === aState.shoes) || SHOES[0];
    const s = skinObj.hex;
    const ss = skinObj.shadow;
    const hc = hairObj.color;
    const sc = shoeObj.color;
    const sole = shoeObj.sole;
    const ink = '#1E1818';

    // Back Hair (behind head & shoulders)
    let backHair = '';
    if (aState.hair === 'bob') {
      backHair = `
        <path d="M84 94 C78 134 78 176 88 192 C104 198 118 192 124 184 L176 184 C182 192 196 198 212 192 C222 176 222 134 216 94 C210 42 90 42 84 94 Z"
              fill="${hc}" stroke="${ink}" stroke-width="5.5" stroke-linejoin="round" />
      `;
    } else if (aState.hair === 'kuncir') {
      backHair = `
        <circle cx="76" cy="116" r="24" fill="${hc}" stroke="${ink}" stroke-width="5" />
        <circle cx="224" cy="116" r="24" fill="${hc}" stroke="${ink}" stroke-width="5" />
        <circle cx="94" cy="108" r="8" fill="#EC4899" stroke="${ink}" stroke-width="3" />
        <circle cx="206" cy="108" r="8" fill="#EC4899" stroke="${ink}" stroke-width="3" />
      `;
    } else if (aState.hair === 'keriting') {
      backHair = `
        <g fill="${hc}" stroke="${ink}" stroke-width="4.5">
          <circle cx="92" cy="96" r="25" />
          <circle cx="208" cy="96" r="25" />
          <circle cx="114" cy="64" r="25" />
          <circle cx="186" cy="64" r="25" />
          <circle cx="150" cy="54" r="27" />
        </g>
      `;
    } else if (aState.hair === 'hijab') {
      backHair = `
        <path d="M86 106 C86 46 214 46 214 106 L222 188 C222 204 190 214 150 214 C110 214 78 204 78 188 Z"
              fill="#F472B6" stroke="${ink}" stroke-width="5.5" />
      `;
    }

    // Front Hair (forehead & bangs)
    let frontHair = '';
    if (aState.hair === 'bob') {
      frontHair = `
        <!-- Sleek side-swept bob & signature parted bangs -->
        <path d="M90 106 C92 48 208 48 210 106 C202 80 182 68 150 70 C118 68 98 80 90 106 Z" fill="${hc}" />
        <path d="M150 64 C144 80 132 94 120 96 C132 90 142 78 148 64 Z" fill="${hc}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M150 64 C156 80 168 94 180 96 C168 90 158 78 152 64 Z" fill="${hc}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" />
        <line x1="150" y1="54" x2="150" y2="70" stroke="#3B3536" stroke-width="2.5" stroke-dasharray="4 3" />
      `;
    } else if (aState.hair === 'kuncir') {
      frontHair = `<path d="M90 106 C94 50 206 50 210 106 C190 84 168 78 150 88 C132 78 110 84 90 106 Z" fill="${hc}" />`;
    } else if (aState.hair === 'pendek') {
      frontHair = `<path d="M90 104 C92 50 208 50 210 104 C192 80 168 78 150 84 C132 78 108 80 90 104 Z" fill="${hc}" />`;
    } else if (aState.hair === 'keriting') {
      frontHair = `<path d="M94 98 C110 74 132 82 150 76 C168 82 190 74 206 98 C190 62 110 62 94 98 Z" fill="${hc}" />`;
    } else if (aState.hair === 'hijab') {
      frontHair = `<path d="M90 112 C90 48 210 48 210 112 C192 84 170 76 150 76 C130 76 108 84 90 112 Z" fill="#EC4899" stroke="${ink}" stroke-width="5" />`;
    } else if (aState.hair === 'peci') {
      frontHair = `
        <path d="M92 102 C94 58 206 58 208 102 C184 82 116 82 92 102 Z" fill="${hc}" />
        <path d="M104 82 L104 52 C104 44 196 44 196 52 L196 82 Z" fill="#1F2937" stroke="${ink}" stroke-width="5" />
        <line x1="108" y1="74" x2="192" y2="74" stroke="#FBBF24" stroke-width="3.5" />
      `;
    }

    // Chibi Blush + Big Glossy Eyes + Expression
    const bigEyes = `
      <!-- Soft rosy nose-bridge & cheek blush -->
      <ellipse cx="150" cy="126" rx="34" ry="12" fill="#FF7B89" opacity="0.34" />
      <ellipse cx="114" cy="128" rx="11" ry="7" fill="#FF7B89" opacity="0.45" />
      <ellipse cx="186" cy="128" rx="11" ry="7" fill="#FF7B89" opacity="0.45" />
      <!-- Left Eye -->
      <ellipse cx="126" cy="116" rx="16" ry="18" fill="#FFFFFF" stroke="${ink}" stroke-width="4" />
      <circle cx="128" cy="117" r="11" fill="url(#irisGrad)" />
      <circle cx="128" cy="117" r="5.5" fill="#1E1012" />
      <circle cx="133" cy="110" r="4" fill="#FFFFFF" />
      <circle cx="122" cy="123" r="2" fill="#FFFFFF" />
      <path d="M109 109 Q114 102 120 102" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" />
      <!-- Right Eye -->
      <ellipse cx="174" cy="116" rx="16" ry="18" fill="#FFFFFF" stroke="${ink}" stroke-width="4" />
      <circle cx="172" cy="117" r="11" fill="url(#irisGrad)" />
      <circle cx="172" cy="117" r="5.5" fill="#1E1012" />
      <circle cx="177" cy="110" r="4" fill="#FFFFFF" />
      <circle cx="166" cy="123" r="2" fill="#FFFFFF" />
      <path d="M191 109 Q186 102 180 102" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" />
      <!-- Cute tiny nose -->
      <path d="M147 127 Q150 123 153 127" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" />
    `;

    let faceMarkup = '';
    if (aState.face === 'bulat') {
      faceMarkup = `
        ${bigEyes}
        <!-- Tiny cute mouth -->
        <path d="M146 138 L154 138" stroke="#A64B52" stroke-width="3.5" stroke-linecap="round" />
        <!-- Signature Big Round Glasses -->
        <circle cx="124" cy="118" r="24" fill="rgba(255, 255, 255, 0.12)" stroke="${ink}" stroke-width="5" />
        <circle cx="176" cy="118" r="24" fill="rgba(255, 255, 255, 0.12)" stroke="${ink}" stroke-width="5" />
        <path d="M148 117 Q150 114 152 117" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round" />
      `;
    } else if (aState.face === 'ceria') {
      faceMarkup = `
        ${bigEyes}
        <path d="M141 137 Q150 146 159 137" fill="none" stroke="${ink}" stroke-width="3.8" stroke-linecap="round" />
      `;
    } else if (aState.face === 'tawa') {
      faceMarkup = `
        <ellipse cx="114" cy="126" rx="11" ry="7" fill="#FF7B89" opacity="0.5" />
        <ellipse cx="186" cy="126" rx="11" ry="7" fill="#FF7B89" opacity="0.5" />
        <path d="M114 116 Q126 104 138 116" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round" />
        <path d="M162 116 Q174 104 186 116" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round" />
        <path d="M137 132 Q150 150 163 132 Z" fill="#EF4444" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" />
      `;
    } else {
      faceMarkup = `
        ${bigEyes}
        <ellipse cx="114" cy="129" rx="14" ry="8" fill="#FB7185" opacity="0.65" />
        <ellipse cx="186" cy="129" rx="14" ry="8" fill="#FB7185" opacity="0.65" />
        <path d="M144 138 Q150 143 156 138" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" />
      `;
    }

    // Chibi Outfits & Wide-Leg Pants / Uniforms (fitting y: 174..292)
    let outfitMarkup = '';
    let hasBareArms = false;

    if (aState.outfit === 'kasual') {
      hasBareArms = true;
      outfitMarkup = `
        <!-- Cute White Top + Pearl Collar -->
        <path d="M126 174 L174 174 L182 222 L118 222 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <g fill="#FFFFFF" stroke="${ink}" stroke-width="2.5">
          <circle cx="134" cy="178" r="4" /><circle cx="142" cy="182" r="4" /><circle cx="150" cy="183" r="4" />
          <circle cx="158" cy="182" r="4" /><circle cx="166" cy="178" r="4" />
        </g>
        <!-- Belt -->
        <rect x="118" y="220" width="64" height="10" rx="3" fill="#475569" stroke="${ink}" stroke-width="4" />
        <rect x="145" y="220" width="10" height="10" rx="2" fill="#CBD5E1" stroke="${ink}" stroke-width="2.5" />
        <!-- Flared Blue Denim Jeans -->
        <path d="M118 228 L182 228 L198 294 L156 294 L150 256 L144 294 L102 294 Z"
              fill="#6D8CA8" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <!-- Cute denim highlights & knee patch -->
        <ellipse cx="122" cy="256" rx="8" ry="4.5" fill="#F8FAFC" stroke="${ink}" stroke-width="3" />
        <ellipse cx="174" cy="272" rx="10" ry="5.5" fill="#F8FAFC" stroke="${ink}" stroke-width="3" />
        <rect x="128" y="284" width="5" height="8" rx="1" fill="#FACC15" stroke="${ink}" stroke-width="2" />
      `;
    } else if (aState.outfit === 'tk') {
      outfitMarkup = `
        <path d="M118 174 L182 174 L186 232 L114 232 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <path d="M122 174 L138 174 L138 228 L114 228 Z" fill="#3B82F6" />
        <path d="M178 174 L162 174 L162 228 L186 228 Z" fill="#3B82F6" />
        <polygon points="150,178 143,198 150,208 157,198" fill="#EF4444" stroke="${ink}" stroke-width="2.5" />
        <path d="M114 230 L186 230 L194 290 L154 290 L150 258 L146 290 L106 290 Z" fill="#1D4ED8" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
      `;
    } else if (aState.outfit === 'dokter') {
      outfitMarkup = `
        <path d="M114 174 L186 174 L196 286 L104 286 Z" fill="#F8FAFC" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <polygon points="136,174 164,174 150,210" fill="#38BDF8" />
        <line x1="150" y1="210" x2="150" y2="286" stroke="#CBD5E1" stroke-width="3.5" />
        <path d="M128 176 C126 212 174 212 172 176" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="150" cy="214" r="7.5" fill="#94A3B8" stroke="${ink}" stroke-width="3" />
        <rect x="162" y="226" width="18" height="18" rx="4" fill="#FEE2E2" />
        <path d="M171 230 L171 240 M166 235 L176 235" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round" />
      `;
    } else if (aState.outfit === 'polisi') {
      outfitMarkup = `
        <path d="M118 174 L182 174 L186 234 L114 234 Z" fill="#A17B54" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <rect x="114" y="226" width="72" height="12" fill="#1E293B" stroke="${ink}" stroke-width="3" />
        <rect x="143" y="225" width="14" height="14" rx="3" fill="#FACC15" stroke="${ink}" stroke-width="2.5" />
        <polygon points="168,192 171,199 178,200 173,205 174,212 168,208 162,212 163,205 158,200 165,199" fill="#FACC15" stroke="${ink}" stroke-width="2" />
        <path d="M114 238 L186 238 L194 292 L154 292 L150 260 L146 292 L106 292 Z" fill="#6B4F35" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
      `;
    } else if (aState.outfit === 'pemadam') {
      outfitMarkup = `
        <path d="M114 174 L186 174 L190 242 L110 242 Z" fill="#DC2626" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <rect x="112" y="212" width="76" height="10" fill="#FACC15" />
        <rect x="111" y="226" width="78" height="8" fill="#E2E8F0" />
        <path d="M112 242 L188 242 L194 292 L154 292 L150 260 L146 292 L106 292 Z" fill="#991B1B" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
      `;
    } else if (aState.outfit === 'astronot') {
      outfitMarkup = `
        <path d="M112 174 L188 174 L196 290 L104 290 Z" fill="#F1F5F9" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <rect x="128" y="194" width="44" height="32" rx="8" fill="#E2E8F0" stroke="${ink}" stroke-width="3.5" />
        <circle cx="140" cy="210" r="5" fill="#EF4444" />
        <circle cx="156" cy="210" r="5" fill="#3B82F6" />
        <rect x="110" y="238" width="80" height="10" fill="#F97316" />
        <line x1="150" y1="256" x2="150" y2="290" stroke="${ink}" stroke-width="4.5" />
      `;
    } else if (aState.outfit === 'koki') {
      outfitMarkup = `
        <path d="M118 174 L182 174 L188 286 L112 286 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <path d="M122 204 L178 204 L184 286 L116 286 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5" />
        <path d="M140 174 L150 188 L160 174 Z" fill="#EF4444" />
        <text x="150" y="242" text-anchor="middle" font-size="18">🧁</text>
      `;
    } else {
      // Batik Nusantara
      outfitMarkup = `
        <path d="M118 174 L182 174 L188 240 L112 240 Z" fill="#B45309" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
        <g fill="#FCD34D" opacity="0.9">
          <circle cx="132" cy="196" r="6" /><circle cx="150" cy="212" r="6" /><circle cx="168" cy="196" r="6" />
          <circle cx="132" cy="226" r="6" /><circle cx="168" cy="226" r="6" />
        </g>
        <path d="M114 238 L186 238 L194 292 L154 292 L150 260 L146 292 L106 292 Z" fill="#1E293B" stroke="${ink}" stroke-width="5" stroke-linejoin="round" />
      `;
    }

    // Headgear / Headphones / Hats
    let hatMarkup = '';
    if (aState.hat === 'headphone') {
      hatMarkup = `
        <!-- Signature Over-Ear Grey Headphones -->
        <path d="M84 114 C82 40 218 40 216 114" fill="none" stroke="#94A3B8" stroke-width="11" stroke-linecap="round" />
        <path d="M84 114 C82 40 218 40 216 114" fill="none" stroke="${ink}" stroke-width="15" stroke-linecap="round" opacity="0.18" />
        <path d="M84 114 C82 40 218 40 216 114" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" />
        <!-- Left Earcup -->
        <rect x="66" y="102" width="22" height="44" rx="11" fill="#475569" stroke="${ink}" stroke-width="4.5" />
        <ellipse cx="75" cy="124" rx="10" ry="18" fill="#CBD5E1" stroke="${ink}" stroke-width="4" />
        <!-- Right Earcup -->
        <rect x="212" y="102" width="22" height="44" rx="11" fill="#475569" stroke="${ink}" stroke-width="4.5" />
        <ellipse cx="225" cy="124" rx="12" ry="20" fill="#CBD5E1" stroke="${ink}" stroke-width="4" />
      `;
    } else if (aState.hat === 'tk') {
      hatMarkup = `
        <path d="M94 68 C102 36 198 36 206 68 Z" fill="#2563EB" stroke="${ink}" stroke-width="4.5" />
        <path d="M88 68 L218 68 C218 78 190 80 150 78 Z" fill="#1D4ED8" stroke="${ink}" stroke-width="4" />
      `;
    } else if (aState.hat === 'dokter') {
      hatMarkup = `
        <rect x="104" y="46" width="92" height="26" rx="8" fill="#FFFFFF" stroke="${ink}" stroke-width="4.5" />
        <circle cx="150" cy="59" r="9" fill="#FEE2E2" />
        <path d="M150 54 L150 64 M145 59 L155 59" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round" />
      `;
    } else if (aState.hat === 'polisi') {
      hatMarkup = `
        <path d="M92 68 L104 38 L196 38 L208 68 Z" fill="#1E3A8A" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" />
        <rect x="94" y="64" width="112" height="10" rx="4" fill="#0F172A" />
        <circle cx="150" cy="53" r="7" fill="#FACC15" />
      `;
    } else if (aState.hat === 'pemadam') {
      hatMarkup = `
        <path d="M92 70 C94 32 206 32 208 70 Z" fill="#EF4444" stroke="${ink}" stroke-width="4.5" />
        <path d="M82 70 L218 70 C218 80 190 82 150 80 C110 82 82 80 82 70 Z" fill="#FACC15" stroke="${ink}" stroke-width="4" />
        <rect x="138" y="42" width="24" height="18" rx="5" fill="#FEF08A" stroke="${ink}" stroke-width="3" />
      `;
    } else if (aState.hat === 'astronot') {
      hatMarkup = `
        <circle cx="150" cy="112" r="70" fill="rgba(186, 230, 253, 0.24)" stroke="#475569" stroke-width="6" />
        <path d="M102 78 Q122 58 146 62" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.75" />
      `;
    } else if (aState.hat === 'koki') {
      hatMarkup = `
        <path d="M104 70 L104 48 C88 40 94 16 120 20 C130 6 170 6 180 20 C206 16 212 40 196 48 L196 70 Z"
              fill="#FFFFFF" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" />
      `;
    }

    const sleeveColor = hasBareArms ? s
      : aState.outfit === 'dokter' ? '#F8FAFC'
        : aState.outfit === 'polisi' ? '#A17B54'
          : aState.outfit === 'pemadam' ? '#DC2626'
            : aState.outfit === 'astronot' ? '#F1F5F9'
              : aState.outfit === 'batik' ? '#B45309' : '#FFFFFF';

    stage.innerHTML = `
      <svg viewBox="0 0 300 334" class="avatar-svg" role="img" aria-label="Karakter Avatar Chibi Anak TK">
        <defs>
          <radialGradient id="irisGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#881337" />
            <stop offset="100%" stop-color="#3B0A18" />
          </radialGradient>
        </defs>

        <!-- Signature Soft Pink Studio Pedestal -->
        <ellipse cx="150" cy="306" rx="108" ry="20" fill="#F9B8C6" stroke="#F493A8" stroke-width="3" />
        <ellipse cx="150" cy="301" rx="108" ry="18" fill="#FFD6DF" />
        <ellipse cx="150" cy="301" rx="72" ry="11" fill="#F9AFC0" opacity="0.7" />

        <!-- Back Hair / Hijab -->
        ${backHair}

        <!-- Cute Chibi Arms & Rounded Hands -->
        <path d="M122 182 C104 202 96 226 94 246" fill="none" stroke="${ink}" stroke-width="25" stroke-linecap="round" />
        <path d="M122 182 C104 202 96 226 94 246" fill="none" stroke="${sleeveColor}" stroke-width="16" stroke-linecap="round" />
        <circle cx="93" cy="248" r="10.5" fill="${s}" stroke="${ink}" stroke-width="4" />

        <path d="M178 182 C196 202 204 226 206 246" fill="none" stroke="${ink}" stroke-width="25" stroke-linecap="round" />
        <path d="M178 182 C196 202 204 226 206 246" fill="none" stroke="${sleeveColor}" stroke-width="16" stroke-linecap="round" />
        <circle cx="207" cy="248" r="10.5" fill="${s}" stroke="${ink}" stroke-width="4" />

        <!-- Cute Chibi Sneakers / Shoes -->
        <g>
          <path d="M104 298 C104 282 142 282 142 298 L142 303 C142 306 104 306 104 303 Z" fill="${sc}" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" />
          <path d="M106 298 L140 298" stroke="${sole}" stroke-width="5" stroke-linecap="round" />
          <path d="M158 298 C158 282 196 282 196 298 L196 303 C196 306 158 306 158 303 Z" fill="${sc}" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" />
          <path d="M160 298 L194 298" stroke="${sole}" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- Outfit / Uniform -->
        ${outfitMarkup}

        <!-- Neck -->
        <rect x="138" y="156" width="24" height="22" rx="9" fill="${ss}" />

        <!-- Ears -->
        <circle cx="92" cy="118" r="12" fill="${s}" stroke="${ink}" stroke-width="4.5" />
        <circle cx="208" cy="118" r="12" fill="${s}" stroke="${ink}" stroke-width="4.5" />

        <!-- Chibi Head -->
        <ellipse cx="150" cy="114" rx="58" ry="53" fill="${s}" stroke="${ink}" stroke-width="5.5" />

        <!-- Face Expression & Glasses -->
        ${faceMarkup}

        <!-- Front Hair -->
        ${frontHair}

        <!-- Headphones / Hat / Helmet -->
        ${hatMarkup}
      </svg>
    `;
  }

  function renderTabs() {
    const wrap = $('avatar-part-tabs');
    if (!wrap) return;
    wrap.innerHTML = '';
    TABS.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-tab-btn' + (aState.activeTab === tab.id ? ' active' : '');
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        api().playClick();
        aState.activeTab = tab.id;
        renderTabs();
        renderItemGrid();
      });
      wrap.appendChild(btn);
    });
  }

  function renderItemGrid() {
    const grid = $('avatar-item-grid');
    if (!grid) return;
    grid.innerHTML = '';

    if (aState.activeTab === 'face' || aState.activeTab === 'hair') {
      const skinBar = document.createElement('div');
      skinBar.className = 'skin-tone-bar';
      skinBar.innerHTML = '<span class="skin-label">Kulit:</span>';
      SKIN_TONES.forEach((sk) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'skin-dot' + (aState.skin === sk.id ? ' active' : '');
        dot.style.background = sk.hex;
        dot.setAttribute('aria-label', `Warna kulit ${sk.name}`);
        dot.addEventListener('click', () => {
          api().unlockMobileAudio();
          api().playClick();
          aState.skin = sk.id;
          renderAvatarSvg();
          renderItemGrid();
        });
        skinBar.appendChild(dot);
      });
      grid.appendChild(skinBar);
    }

    let list = [];
    let currentVal = '';
    let onSelect = () => {};

    if (aState.activeTab === 'outfit') {
      list = OUTFITS;
      currentVal = aState.outfit;
      onSelect = (item) => {
        aState.outfit = item.id;
        api().speakIndonesian(item.speech);
        showAvatarToast(`👕 ${item.name}!`);
      };
    } else if (aState.activeTab === 'hat') {
      list = HATS;
      currentVal = aState.hat;
      onSelect = (item) => {
        aState.hat = item.id;
        api().speakIndonesian(item.id === 'none' ? 'Topi dilepas' : item.name);
        showAvatarToast(`🎩 ${item.name}!`);
      };
    } else if (aState.activeTab === 'hair') {
      list = HAIRS;
      currentVal = aState.hair;
      onSelect = (item) => {
        aState.hair = item.id;
        api().speakIndonesian(`Gaya ${item.name}`);
        showAvatarToast(`💇 ${item.name}!`);
      };
    } else if (aState.activeTab === 'face') {
      list = FACES;
      currentVal = aState.face;
      onSelect = (item) => {
        aState.face = item.id;
        api().speakIndonesian(item.name);
        showAvatarToast(`${item.emoji} ${item.name}!`);
      };
    } else {
      list = SHOES;
      currentVal = aState.shoes;
      onSelect = (item) => {
        aState.shoes = item.id;
        api().speakIndonesian(item.name);
        showAvatarToast(`👟 ${item.name}!`);
      };
    }

    list.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-item-btn' + (currentVal === item.id ? ' active' : '');
      btn.dataset.itemId = item.id;
      btn.innerHTML = `
        <span class="avatar-item-emoji" aria-hidden="true">${item.emoji}</span>
        <span class="avatar-item-name">${item.name}</span>
      `;
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        onSelect(item);
        renderAvatarSvg();
        renderItemGrid();
        updateHeaderPrompt();
        checkMissionCompletion();
      });
      grid.appendChild(btn);
    });
  }

  function checkMissionCompletion() {
    if (aState.mode !== 'mission' || aState.missionDone) return;
    const m = MISSIONS[aState.missionIndex];
    if (!m) return;

    if (aState.outfit === m.outfit && aState.hat === m.hat) {
      aState.missionDone = true;
      updateHeaderPrompt();
      api().playFanfare();
      api().launchConfetti(85);
      showAvatarToast(`🎉 Hore! ${m.title} siap! ⭐`, true);
      api().speakIndonesian(m.praise);
      if (window.CalistungAuth && window.CalistungAuth.recordActivity) {
        window.CalistungAuth.recordActivity({
          level: 10,
          mode: 'avatar',
          title: `Avatar: ${m.title}`,
          category: 'warna',
          score: 1,
          total: 1,
          stars: 3,
          summary: `Menyelesaikan Misi Profesi ${m.title}`
        });
      }
    }
  }

  function updateHeaderPrompt() {
    const promptEl = $('avatar-prompt');
    const countEl = $('avatar-counter');
    if (!promptEl || !countEl) return;

    if (aState.mode === 'mission') {
      const m = MISSIONS[aState.missionIndex];
      promptEl.innerHTML = aState.missionDone
        ? `🎉 Hebat! <strong>${m.title}</strong> selesai dipasangkan!`
        : m.prompt;
      countEl.textContent = `Misi ${aState.missionIndex + 1} / ${MISSIONS.length}`;
    } else {
      const outObj = OUTFITS.find((o) => o.id === aState.outfit) || OUTFITS[0];
      promptEl.innerHTML = `${outObj.emoji} Avatarmu memakai <strong>${outObj.name}</strong>!`;
      countEl.textContent = 'Bebas';
    }
  }

  function randomizeAvatar() {
    api().unlockMobileAudio();
    api().playCorrect();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    aState.skin = pick(SKIN_TONES).id;
    aState.hair = pick(HAIRS).id;
    aState.face = pick(FACES).id;
    const chosenOutfit = pick(OUTFITS);
    aState.outfit = chosenOutfit.id;
    aState.hat = pick(HATS).id;
    aState.shoes = pick(SHOES).id;

    renderAvatarSvg();
    renderItemGrid();
    updateHeaderPrompt();
    api().launchConfetti(35);
    showAvatarToast(`🎲 Keren! ${chosenOutfit.name}!`);
    api().speakIndonesian(`Wah, keren! Memakai ${chosenOutfit.speech}!`);
  }

  function openAvatarScreen(shouldSpeak = true) {
    const run = () => {
      api().unlockMobileAudio();
      api().playClick();
      api().showScreen('avatar');
      renderAvatarSvg();
      renderTabs();
      renderItemGrid();
      updateHeaderPrompt();
      if (shouldSpeak) {
        if (aState.mode === 'mission') {
          api().speakIndonesian(MISSIONS[aState.missionIndex].speech);
        } else {
          api().speakIndonesian('Ayo bongkar pasang baju dan seragam avatarmu!');
        }
      }
    };
    if (window.CalistungAuth && window.CalistungAuth.requireAuthForLevel) {
      window.CalistungAuth.requireAuthForLevel(10, 'Studio Avatar & Seragam', run);
    } else {
      run();
    }
  }

  function bindAvatarEvents() {
    const btnOpen = $('btn-open-avatar');
    if (btnOpen) btnOpen.addEventListener('click', () => openAvatarScreen(true));

    const btnBack = $('btn-avatar-back');
    if (btnBack) btnBack.addEventListener('click', () => { api().playClick(); api().showScreen('home'); });

    document.querySelectorAll('[data-avatar-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        aState.mode = btn.dataset.avatarMode;
        aState.missionDone = false;
        document.querySelectorAll('[data-avatar-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        const btnNextMission = $('btn-avatar-next-mission');
        const btnRandom = $('btn-avatar-random');
        if (aState.mode === 'mission') {
          if (btnNextMission) btnNextMission.classList.remove('hidden');
          if (btnRandom) btnRandom.classList.add('hidden');
          aState.outfit = 'kasual';
          aState.hat = 'headphone';
          aState.activeTab = 'outfit';
          renderAvatarSvg();
          renderTabs();
          renderItemGrid();
          updateHeaderPrompt();
          api().speakIndonesian(MISSIONS[aState.missionIndex].speech);
        } else {
          if (btnNextMission) btnNextMission.classList.add('hidden');
          if (btnRandom) btnRandom.classList.remove('hidden');
          updateHeaderPrompt();
          api().speakIndonesian('Mode bebas! Ayo pilih baju dan topi kesukaanmu!');
        }
      });
    });

    const btnSpeak = $('btn-avatar-speak');
    if (btnSpeak) {
      btnSpeak.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        if (aState.mode === 'mission') {
          api().speakIndonesian(MISSIONS[aState.missionIndex].speech);
        } else {
          const outObj = OUTFITS.find((o) => o.id === aState.outfit) || OUTFITS[0];
          api().speakIndonesian(`Avatarmu memakai ${outObj.speech}!`);
        }
      });
    }

    const btnRandom = $('btn-avatar-random');
    if (btnRandom) btnRandom.addEventListener('click', randomizeAvatar);

    const btnNextMission = $('btn-avatar-next-mission');
    if (btnNextMission) {
      btnNextMission.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playClick();
        aState.missionIndex = (aState.missionIndex + 1) % MISSIONS.length;
        aState.missionDone = false;
        aState.activeTab = 'outfit';
        renderTabs();
        renderItemGrid();
        updateHeaderPrompt();
        api().speakIndonesian(MISSIONS[aState.missionIndex].speech);
      });
    }

    const btnDone = $('btn-avatar-pose');
    if (btnDone) {
      btnDone.addEventListener('click', () => {
        api().unlockMobileAudio();
        api().playFanfare();
        api().launchConfetti(70);
        const outObj = OUTFITS.find((o) => o.id === aState.outfit) || OUTFITS[0];
        showAvatarToast(`⭐ Keren sekali! ${outObj.name}!`);
        api().speakIndonesian(`Wah, avatarmu keren sekali memakai ${outObj.speech}!`);
      });
    }
  }

  window.CalistungAvatar = { openAvatarScreen };
  bindAvatarEvents();
})();
