/* =========================================================
   Calistung TK — Studio Avatar & Seragam (Level 10 · v8)
   Bongkar pasang karakter, rambut/hijab, baju & seragam profesi,
   topi, dan sepatu, lengkap dengan suara Google Indonesia,
   tombol Acak, mode Bebas & mode Misi Profesi.
   ========================================================= */

(() => {
  'use strict';

  const SKIN_TONES = [
    { id: 'cerah', name: 'Cerah', hex: '#FDE0C8', shadow: '#F3C39D' },
    { id: 'langsat', name: 'Kuning Langsat', hex: '#F6CCA4', shadow: '#E2AC7C' },
    { id: 'sawo', name: 'Sawo Matang', hex: '#D89E6F', shadow: '#BA7E50' },
    { id: 'manis', name: 'Cokelat Manis', hex: '#A96E44', shadow: '#89522D' }
  ];

  const HAIRS = [
    { id: 'pendek', name: 'Pendek', emoji: '👦', color: '#2E231D' },
    { id: 'kuncir', name: 'Kuncir Dua', emoji: '👧', color: '#3B281E' },
    { id: 'poni', name: 'Poni Manis', emoji: '🧒', color: '#4A3122' },
    { id: 'keriting', name: 'Keriting', emoji: '🧑', color: '#2B1F1A' },
    { id: 'hijab', name: 'Hijab Pink', emoji: '🧕', color: '#EC4899' },
    { id: 'peci', name: 'Rambut Peci', emoji: '🧢', color: '#2E231D' }
  ];

  const FACES = [
    { id: 'ceria', name: 'Senyum', emoji: '😊' },
    { id: 'tawa', name: 'Tertawa', emoji: '😄' },
    { id: 'kacamata', name: 'Kacamata', emoji: '🤓' },
    { id: 'malu', name: 'Pipi Merah', emoji: '☺️' }
  ];

  const OUTFITS = [
    { id: 'tk', name: 'Seragam TK', emoji: '🏫', speech: 'Seragam anak TK' },
    { id: 'dokter', name: 'Dokter Cilik', emoji: '👩‍⚕️', speech: 'Seragam Dokter Cilik' },
    { id: 'polisi', name: 'Polisi Cilik', emoji: '👮', speech: 'Seragam Polisi Cilik' },
    { id: 'pemadam', name: 'Pemadam', emoji: '🚒', speech: 'Seragam Pemadam Kebakaran' },
    { id: 'astronot', name: 'Astronot', emoji: '👨‍🚀', speech: 'Baju Astronot' },
    { id: 'koki', name: 'Koki Cilik', emoji: '👩‍🍳', speech: 'Seragam Koki Cilik' },
    { id: 'batik', name: 'Batik Indah', emoji: '🇮🇩', speech: 'Baju Batik Nusantara' },
    { id: 'super', name: 'Pahlawan', emoji: '🦸', speech: 'Kostum Pahlawan Super' }
  ];

  const HATS = [
    { id: 'none', name: 'Tanpa Topi', emoji: '🚫' },
    { id: 'tk', name: 'Topi TK', emoji: '🎓' },
    { id: 'dokter', name: 'Topi Dokter', emoji: '🧢' },
    { id: 'polisi', name: 'Topi Polisi', emoji: '👮' },
    { id: 'pemadam', name: 'Helm Api', emoji: '⛑️' },
    { id: 'astronot', name: 'Helm Bulan', emoji: '🪐' },
    { id: 'koki', name: 'Topi Koki', emoji: '👨‍🍳' },
    { id: 'mahkota', name: 'Mahkota', emoji: '👑' }
  ];

  const SHOES = [
    { id: 'hitam', name: 'Sepatu Sekolah', emoji: '👞', color: '#2B2523' },
    { id: 'merah', name: 'Kets Merah', emoji: '👟', color: '#EF4444' },
    { id: 'biru', name: 'Kets Biru', emoji: '🥿', color: '#3B82F6' },
    { id: 'kuning', name: 'Bot Kuning', emoji: '🥾', color: '#F59E0B' },
    { id: 'putih', name: 'Bot Astronot', emoji: '🥾', color: '#E2E8F0' }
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
    { id: 'hat', label: '🎩 Topi' },
    { id: 'hair', label: '💇 Rambut' },
    { id: 'face', label: '😊 Wajah' },
    { id: 'shoes', label: '👟 Sepatu' }
  ];

  const aState = {
    mode: 'free', // 'free' | 'mission'
    activeTab: 'outfit',
    missionIndex: 0,
    missionDone: false,
    skin: 'cerah',
    hair: 'pendek',
    face: 'ceria',
    outfit: 'tk',
    hat: 'none',
    shoes: 'hitam'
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

    // Back Hair (behind head)
    let backHair = '';
    if (aState.hair === 'kuncir') {
      backHair = `
        <circle cx="84" cy="116" r="24" fill="${hc}" stroke="#2A1F18" stroke-width="4" />
        <circle cx="216" cy="116" r="24" fill="${hc}" stroke="#2A1F18" stroke-width="4" />
        <circle cx="102" cy="108" r="7" fill="#EC4899" />
        <circle cx="198" cy="108" r="7" fill="#EC4899" />
      `;
    } else if (aState.hair === 'keriting') {
      backHair = `
        <circle cx="96" cy="100" r="26" fill="${hc}" />
        <circle cx="204" cy="100" r="26" fill="${hc}" />
        <circle cx="116" cy="72" r="26" fill="${hc}" />
        <circle cx="184" cy="72" r="26" fill="${hc}" />
        <circle cx="150" cy="64" r="28" fill="${hc}" />
      `;
    } else if (aState.hair === 'hijab') {
      backHair = `
        <path d="M90 112 C90 54 210 54 210 112 L218 188 C218 202 188 212 150 212 C112 212 82 202 82 188 Z" fill="#F472B6" stroke="#9D174D" stroke-width="4.5" />
      `;
    }

    // Front Hair (above forehead)
    let frontHair = '';
    if (aState.hair === 'pendek') {
      frontHair = `<path d="M98 104 C98 58 202 58 202 104 C186 82 162 80 150 86 C134 78 112 84 98 104 Z" fill="${hc}" />`;
    } else if (aState.hair === 'kuncir') {
      frontHair = `<path d="M98 106 C100 58 200 58 202 106 C182 88 164 82 150 92 C136 82 118 88 98 106 Z" fill="${hc}" />`;
    } else if (aState.hair === 'poni') {
      frontHair = `<path d="M96 108 C98 58 202 58 204 108 L184 98 L166 106 L150 96 L134 106 L116 98 Z" fill="${hc}" />`;
    } else if (aState.hair === 'keriting') {
      frontHair = `<path d="M100 100 C114 78 134 86 150 80 C166 86 186 78 200 100 C186 68 114 68 100 100 Z" fill="${hc}" />`;
    } else if (aState.hair === 'hijab') {
      frontHair = `<path d="M94 114 C94 52 206 52 206 114 C190 88 170 80 150 80 C130 80 110 88 94 114 Z" fill="#EC4899" stroke="#9D174D" stroke-width="4" />`;
    } else if (aState.hair === 'peci') {
      frontHair = `
        <path d="M98 104 C98 64 202 64 202 104 C180 86 120 86 98 104 Z" fill="${hc}" />
        <path d="M106 86 L106 58 C106 50 194 50 194 58 L194 86 Z" fill="#1F2937" stroke="#111827" stroke-width="4" />
        <line x1="110" y1="78" x2="190" y2="78" stroke="#FBBF24" stroke-width="3" />
      `;
    }

    // Face Expression
    let faceMarkup = '';
    if (aState.face === 'ceria') {
      faceMarkup = `
        <circle cx="130" cy="118" r="6" fill="#2A1F18" />
        <circle cx="170" cy="118" r="6" fill="#2A1F18" />
        <circle cx="132" cy="116" r="2" fill="#FFFFFF" />
        <circle cx="172" cy="116" r="2" fill="#FFFFFF" />
        <path d="M136 136 Q150 148 164 136" fill="none" stroke="#2A1F18" stroke-width="4" stroke-linecap="round" />
      `;
    } else if (aState.face === 'tawa') {
      faceMarkup = `
        <path d="M123 118 Q130 110 137 118" fill="none" stroke="#2A1F18" stroke-width="4" stroke-linecap="round" />
        <path d="M163 118 Q170 110 177 118" fill="none" stroke="#2A1F18" stroke-width="4" stroke-linecap="round" />
        <path d="M134 133 Q150 152 166 133 Z" fill="#EF4444" stroke="#2A1F18" stroke-width="3.5" stroke-linejoin="round" />
      `;
    } else if (aState.face === 'kacamata') {
      faceMarkup = `
        <circle cx="130" cy="118" r="5" fill="#2A1F18" />
        <circle cx="170" cy="118" r="5" fill="#2A1F18" />
        <circle cx="130" cy="118" r="14" fill="rgba(186, 230, 253, 0.35)" stroke="#1E293B" stroke-width="3.5" />
        <circle cx="170" cy="118" r="14" fill="rgba(186, 230, 253, 0.35)" stroke="#1E293B" stroke-width="3.5" />
        <line x1="144" y1="118" x2="156" y2="118" stroke="#1E293B" stroke-width="3.5" />
        <path d="M138 138 Q150 146 162 138" fill="none" stroke="#2A1F18" stroke-width="3.5" stroke-linecap="round" />
      `;
    } else {
      faceMarkup = `
        <circle cx="130" cy="118" r="6" fill="#2A1F18" />
        <circle cx="170" cy="118" r="6" fill="#2A1F18" />
        <ellipse cx="115" cy="130" rx="8" ry="5" fill="#FB7185" opacity="0.7" />
        <ellipse cx="185" cy="130" rx="8" ry="5" fill="#FB7185" opacity="0.7" />
        <path d="M140 137 Q150 145 160 137" fill="none" stroke="#2A1F18" stroke-width="3.8" stroke-linecap="round" />
      `;
    }

    // Outfit & Uniforms
    let outfitMarkup = '';
    if (aState.outfit === 'tk') {
      outfitMarkup = `
        <!-- White Shirt + Blue Vest & Shorts/Skirt -->
        <path d="M104 176 L196 176 L206 254 L94 254 Z" fill="#FFFFFF" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <path d="M114 176 L136 176 L136 246 L100 246 Z" fill="#3B82F6" />
        <path d="M186 176 L164 176 L164 246 L200 246 Z" fill="#3B82F6" />
        <polygon points="150,180 142,202 150,214 158,202" fill="#EF4444" stroke="#2A1F18" stroke-width="2.5" />
        <rect x="100" y="246" width="100" height="44" rx="8" fill="#1D4ED8" stroke="#2A1F18" stroke-width="4.5" />
        <line x1="150" y1="266" x2="150" y2="290" stroke="#2A1F18" stroke-width="4" />
      `;
    } else if (aState.outfit === 'dokter') {
      outfitMarkup = `
        <path d="M100 176 L200 176 L210 286 L90 286 Z" fill="#F8FAFC" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <polygon points="136,176 164,176 150,216" fill="#38BDF8" />
        <line x1="150" y1="216" x2="150" y2="286" stroke="#CBD5E1" stroke-width="3.5" />
        <!-- Stethoscope -->
        <path d="M126 178 C124 214 176 214 174 178" fill="none" stroke="#0F172A" stroke-width="5" stroke-linecap="round" />
        <circle cx="150" cy="218" r="8" fill="#94A3B8" stroke="#0F172A" stroke-width="3" />
        <!-- Red Cross Badge -->
        <rect x="166" y="228" width="20" height="20" rx="4" fill="#FEE2E2" />
        <path d="M176 232 L176 244 M170 238 L182 238" stroke="#EF4444" stroke-width="4" stroke-linecap="round" />
      `;
    } else if (aState.outfit === 'polisi') {
      outfitMarkup = `
        <path d="M104 176 L196 176 L202 252 L98 252 Z" fill="#A17B54" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <rect x="98" y="242" width="104" height="14" fill="#1E293B" />
        <rect x="142" y="241" width="16" height="16" rx="3" fill="#FACC15" />
        <rect x="100" y="254" width="100" height="36" rx="8" fill="#6B4F35" stroke="#2A1F18" stroke-width="4.5" />
        <line x1="150" y1="268" x2="150" y2="290" stroke="#2A1F18" stroke-width="4" />
        <!-- Police Badge -->
        <polygon points="172,196 176,204 184,205 178,211 179,219 172,215 165,219 166,211 160,205 168,204" fill="#FACC15" stroke="#78350F" stroke-width="2" />
      `;
    } else if (aState.outfit === 'pemadam') {
      outfitMarkup = `
        <path d="M100 176 L200 176 L208 260 L92 260 Z" fill="#DC2626" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <rect x="95" y="220" width="110" height="12" fill="#FACC15" />
        <rect x="94" y="238" width="112" height="10" fill="#E2E8F0" />
        <rect x="100" y="256" width="100" height="34" rx="8" fill="#991B1B" stroke="#2A1F18" stroke-width="4.5" />
        <line x1="150" y1="268" x2="150" y2="290" stroke="#2A1F18" stroke-width="4" />
      `;
    } else if (aState.outfit === 'astronot') {
      outfitMarkup = `
        <path d="M98 176 L202 176 L210 288 L90 288 Z" fill="#F1F5F9" stroke="#334155" stroke-width="4.5" stroke-linejoin="round" />
        <rect x="124" y="198" width="52" height="36" rx="8" fill="#E2E8F0" stroke="#475569" stroke-width="3" />
        <circle cx="138" cy="216" r="6" fill="#EF4444" />
        <circle cx="154" cy="216" r="6" fill="#3B82F6" />
        <rect x="95" y="246" width="110" height="12" fill="#F97316" />
        <line x1="150" y1="264" x2="150" y2="288" stroke="#334155" stroke-width="4" />
      `;
    } else if (aState.outfit === 'koki') {
      outfitMarkup = `
        <path d="M104 176 L196 176 L204 282 L96 282 Z" fill="#FFFFFF" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <path d="M112 204 L188 204 L194 282 L106 282 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="3" />
        <path d="M138 176 L150 192 L162 176 Z" fill="#EF4444" />
        <circle cx="150" cy="236" r="14" fill="#FDE68A" />
        <text x="150" y="242" text-anchor="middle" font-size="16">🧁</text>
      `;
    } else if (aState.outfit === 'batik') {
      outfitMarkup = `
        <path d="M104 176 L196 176 L206 258 L94 258 Z" fill="#B45309" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <!-- Batik motifs -->
        <g fill="#FCD34D" opacity="0.85">
          <circle cx="126" cy="202" r="7" /><circle cx="150" cy="218" r="7" /><circle cx="174" cy="202" r="7" />
          <circle cx="126" cy="234" r="7" /><circle cx="174" cy="234" r="7" />
        </g>
        <rect x="100" y="254" width="100" height="36" rx="8" fill="#1E293B" stroke="#2A1F18" stroke-width="4.5" />
        <line x1="150" y1="268" x2="150" y2="290" stroke="#2A1F18" stroke-width="4" />
      `;
    } else {
      // Super hero
      outfitMarkup = `
        <!-- Cape -->
        <path d="M104 178 L72 276 L228 276 L196 178 Z" fill="#EF4444" stroke="#2A1F18" stroke-width="4" />
        <path d="M104 176 L196 176 L202 254 L98 254 Z" fill="#2563EB" stroke="#2A1F18" stroke-width="4.5" stroke-linejoin="round" />
        <polygon points="150,192 156,206 170,208 160,218 162,232 150,225 138,232 140,218 130,208 144,206" fill="#FACC15" stroke="#854D0E" stroke-width="2.5" />
        <rect x="98" y="244" width="104" height="12" fill="#FACC15" />
        <rect x="100" y="254" width="100" height="36" rx="8" fill="#1D4ED8" stroke="#2A1F18" stroke-width="4.5" />
        <line x1="150" y1="268" x2="150" y2="290" stroke="#2A1F18" stroke-width="4" />
      `;
    }

    // Hat / Headgear
    let hatMarkup = '';
    if (aState.hat === 'tk') {
      hatMarkup = `
        <path d="M98 76 C106 42 194 42 202 76 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="4" />
        <path d="M92 76 L216 76 C216 86 190 88 150 86 Z" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="3.5" />
      `;
    } else if (aState.hat === 'dokter') {
      hatMarkup = `
        <rect x="104" y="54" width="92" height="28" rx="8" fill="#FFFFFF" stroke="#334155" stroke-width="4" />
        <circle cx="150" cy="68" r="10" fill="#FEE2E2" />
        <path d="M150 62 L150 74 M144 68 L156 68" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round" />
      `;
    } else if (aState.hat === 'polisi') {
      hatMarkup = `
        <path d="M94 74 L106 44 L194 44 L206 74 Z" fill="#1E3A8A" stroke="#0F172A" stroke-width="4" stroke-linejoin="round" />
        <rect x="96" y="70" width="108" height="10" rx="4" fill="#0F172A" />
        <circle cx="150" cy="59" r="7" fill="#FACC15" />
      `;
    } else if (aState.hat === 'pemadam') {
      hatMarkup = `
        <path d="M94 78 C96 38 204 38 206 78 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4" />
        <path d="M84 78 L216 78 C216 88 190 90 150 88 C110 90 84 88 84 78 Z" fill="#FACC15" stroke="#991B1B" stroke-width="3.5" />
        <rect x="138" y="48" width="24" height="20" rx="5" fill="#FEF08A" stroke="#991B1B" stroke-width="2.5" />
      `;
    } else if (aState.hat === 'astronot') {
      hatMarkup = `
        <circle cx="150" cy="114" r="68" fill="rgba(186, 230, 253, 0.25)" stroke="#64748B" stroke-width="6" />
        <path d="M104 82 Q122 62 146 66" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.7" />
      `;
    } else if (aState.hat === 'koki') {
      hatMarkup = `
        <path d="M104 78 L104 54 C88 46 94 22 120 26 C130 12 170 12 180 26 C206 22 212 46 196 54 L196 78 Z" fill="#FFFFFF" stroke="#475569" stroke-width="4" stroke-linejoin="round" />
      `;
    } else if (aState.hat === 'mahkota') {
      hatMarkup = `
        <polygon points="108,74 114,40 134,58 150,34 166,58 186,40 192,74" fill="#FACC15" stroke="#B45309" stroke-width="4" stroke-linejoin="round" />
        <circle cx="150" cy="60" r="5" fill="#EC4899" />
      `;
    }

    const sleeveColor = aState.outfit === 'dokter' ? '#F8FAFC'
      : aState.outfit === 'polisi' ? '#A17B54'
        : aState.outfit === 'pemadam' ? '#DC2626'
          : aState.outfit === 'astronot' ? '#F1F5F9'
            : aState.outfit === 'batik' ? '#B45309'
              : aState.outfit === 'super' ? '#2563EB' : '#FFFFFF';

    stage.innerHTML = `
      <svg viewBox="0 0 300 326" class="avatar-svg" role="img" aria-label="Karakter Avatar Anak TK">
        <!-- Soft floor shadow -->
        <ellipse cx="150" cy="308" rx="68" ry="12" fill="rgba(139, 94, 52, 0.16)" />

        <!-- Back Hair / Hijab -->
        ${backHair}

        <!-- Arms -->
        <path d="M106 184 C82 198 76 224 84 242" fill="none" stroke="${sleeveColor}" stroke-width="24" stroke-linecap="round" />
        <path d="M106 184 C82 198 76 224 84 242" fill="none" stroke="#2A1F18" stroke-width="4" stroke-linecap="round" opacity="0.2" />
        <circle cx="84" cy="244" r="12" fill="${s}" stroke="#2A1F18" stroke-width="3.5" />

        <path d="M194 184 C218 198 224 224 216 242" fill="none" stroke="${sleeveColor}" stroke-width="24" stroke-linecap="round" />
        <circle cx="216" cy="244" r="12" fill="${s}" stroke="#2A1F18" stroke-width="3.5" />

        <!-- Shoes -->
        <ellipse cx="125" cy="298" rx="22" ry="12" fill="${sc}" stroke="#1E293B" stroke-width="4" />
        <ellipse cx="175" cy="298" rx="22" ry="12" fill="${sc}" stroke="#1E293B" stroke-width="4" />

        <!-- Outfit / Uniform -->
        ${outfitMarkup}

        <!-- Neck -->
        <rect x="136" y="156" width="28" height="24" rx="10" fill="${ss}" />

        <!-- Ears -->
        <circle cx="96" cy="120" r="12" fill="${s}" stroke="#2A1F18" stroke-width="3.5" />
        <circle cx="204" cy="120" r="12" fill="${s}" stroke="#2A1F18" stroke-width="3.5" />

        <!-- Head -->
        <circle cx="150" cy="116" r="52" fill="${s}" stroke="#2A1F18" stroke-width="4.5" />

        <!-- Face Expression -->
        ${faceMarkup}

        <!-- Front Hair -->
        ${frontHair}

        <!-- Hat / Helmet -->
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

    // Show Skin Tone strip when on 'face' or 'hair' tab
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
          // Reset outfit/hat so child picks them
          aState.outfit = 'tk';
          aState.hat = 'none';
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
