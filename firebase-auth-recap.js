/* =========================================================
   Calistung TK — Firebase Auth (Google Sign-In),
   Level 4-10 Gate, & Firestore Activity Recap
   ========================================================= */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  collection,
  query,
  where,
  limit,
  getDocs,
  increment,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

const ADMIN_EMAIL = 'nizarsuryadi89@gmail.com';

let app = null;
let auth = null;
let db = null;
let initPromise = null;
let currentUser = null;
let userProfile = null;
let activities = [];
let adminUsers = [];
let adminActivities = [];
let adminSuggestions = [];
let adminLoaded = false;
let selectedSuggestCat = 'fitur';
let pendingAction = null;

function isAdminUser(user) {
  return Boolean(user && user.email === ADMIN_EMAIL && user.emailVerified);
}

const $ = (id) => document.getElementById(id);

// Normalize 127.0.0.1 -> localhost for Firebase Auth authorized domains
const standaloneUrl = new URL(window.location.href);
if (standaloneUrl.hostname === '127.0.0.1') {
  standaloneUrl.hostname = 'localhost';
  window.location.replace(standaloneUrl.toString());
}

function handleFirestoreError(error, operationType, path) {
  const u = auth ? auth.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      email: u?.email || null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId || null,
      providerInfo: u?.providerData?.map((p) => ({
        providerId: p.providerId,
        email: p.email
      })) || []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function ensureFirebase() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const res = await fetch('./firebase-applet-config.json');
    if (!res.ok) throw new Error('Gagal memuat konfigurasi Firebase');
    const config = await res.json();
    app = initializeApp(config);
    auth = getAuth(app);
    db = config.firestoreDatabaseId
      ? getFirestore(app, config.firestoreDatabaseId)
      : getFirestore(app);

    onAuthStateChanged(auth, async (user) => {
      currentUser = user || null;
      document.body.classList.toggle('auth-signed-in', Boolean(currentUser));
      updateAuthUI();

      if (currentUser) {
        try {
          await syncUserProfile(currentUser);
          await loadUserActivities(currentUser.uid);
          if (isAdminUser(currentUser)) {
            await loadAdminDashboard();
          } else {
            adminUsers = [];
            adminActivities = [];
            adminLoaded = false;
          }
        } catch (err) {
          console.warn('Sync profile/activities error:', err);
        }
        updateAuthUI();
        renderRecapScreen();

        if (pendingAction) {
          const fn = pendingAction;
          pendingAction = null;
          closeAuthModal();
          fn();
        }
      } else {
        userProfile = null;
        activities = [];
        adminUsers = [];
        adminActivities = [];
        adminLoaded = false;
        updateAuthUI();
        renderRecapScreen();
      }
    });
  })();
  return initPromise;
}

async function syncUserProfile(user) {
  const userRef = doc(db, 'users', user.uid);
  const path = `users/${user.uid}`;
  try {
    const snap = await getDoc(userRef);
    const displayName = (user.displayName || 'Sobat Bubu').slice(0, 100);
    const email = (user.email || '').slice(0, 320);
    const photoURL = (user.photoURL || '').slice(0, 2048);

    if (!snap.exists()) {
      const initialProfile = {
        uid: user.uid,
        displayName,
        email,
        photoURL,
        totalStars: 0,
        totalSessions: 0,
        totalCorrect: 0,
        totalQuestions: 0,
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      await setDoc(userRef, initialProfile);
      userProfile = {
        ...initialProfile,
        totalStars: 0,
        totalSessions: 0,
        totalCorrect: 0,
        totalQuestions: 0
      };
    } else {
      await updateDoc(userRef, {
        displayName,
        email,
        photoURL,
        lastLoginAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      userProfile = snap.data();
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

async function loadUserActivities(uid) {
  const path = 'activities';
  try {
    const q = query(
      collection(db, 'activities'),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    const rows = [];
    snap.forEach((d) => {
      rows.push({ id: d.id, ...d.data() });
    });
    rows.sort((a, b) => {
      const ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
      const tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
      return tb - ta;
    });
    activities = rows;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

async function recordActivity(entry) {
  await ensureFirebase();
  if (!currentUser || !db) return;

  const cleanLevel = Math.max(1, Math.min(20, Number(entry.level) || 1));
  const cleanMode = String(entry.mode || 'game').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'game';
  const cleanTitle = String(entry.title || 'Aktivitas Calistung').slice(0, 80);
  const validCats = ['baca', 'hitung', 'tulis', 'warna'];
  const cleanCategory = validCats.includes(entry.category) ? entry.category : 'baca';
  const cleanScore = Math.max(0, Math.min(10000, Math.round(Number(entry.score) || 0)));
  const cleanTotal = Math.max(0, Math.min(10000, Math.round(Number(entry.total) || 0)));
  const cleanStars = Math.max(0, Math.min(100, Math.round(Number(entry.stars) || 0)));
  const cleanSummary = String(entry.summary || 'Selesai bermain!').slice(0, 200);

  const payload = {
    ownerId: currentUser.uid,
    level: cleanLevel,
    mode: cleanMode,
    title: cleanTitle,
    category: cleanCategory,
    score: cleanScore,
    total: cleanTotal,
    stars: cleanStars,
    summary: cleanSummary,
    createdAt: serverTimestamp()
  };

  try {
    const docRef = await addDoc(collection(db, 'activities'), payload);
    activities.unshift({
      id: docRef.id,
      ...payload,
      createdAt: { toDate: () => new Date(), toMillis: () => Date.now() }
    });

    const userRef = doc(db, 'users', currentUser.uid);
    await updateDoc(userRef, {
      totalStars: increment(cleanStars),
      totalSessions: increment(1),
      totalCorrect: increment(cleanScore),
      totalQuestions: increment(cleanTotal),
      updatedAt: serverTimestamp()
    });

    if (userProfile) {
      userProfile.totalStars = (userProfile.totalStars || 0) + cleanStars;
      userProfile.totalSessions = (userProfile.totalSessions || 0) + 1;
      userProfile.totalCorrect = (userProfile.totalCorrect || 0) + cleanScore;
      userProfile.totalQuestions = (userProfile.totalQuestions || 0) + cleanTotal;
    }
    renderRecapScreen();
  } catch (err) {
    console.warn('Gagal menyimpan rekap aktivitas:', err);
  }
}

function updateAuthUI() {
  const pill = $('btn-auth-pill');
  const pillAvatar = $('auth-pill-avatar');
  const pillText = $('auth-pill-text');
  const homeBannerBtn = $('btn-open-recap');
  const homeBannerSub = $('recap-banner-sub');

  if (pill && pillAvatar && pillText) {
    if (currentUser) {
      pill.classList.add('signed-in');
      const firstName = (currentUser.displayName || 'Akun').split(' ')[0].slice(0, 10);
      pillText.textContent = firstName;
      if (currentUser.photoURL) {
        pillAvatar.innerHTML = `<img src="${escapeHtml(currentUser.photoURL)}" alt="" class="auth-avatar-img" referrerpolicy="no-referrer" />`;
      } else {
        pillAvatar.textContent = firstName.charAt(0).toUpperCase();
      }
    } else {
      pill.classList.remove('signed-in');
      pillText.textContent = 'Masuk';
      pillAvatar.textContent = '👤';
    }
  }

  if (homeBannerBtn && homeBannerSub) {
    if (currentUser) {
      const sessions = userProfile?.totalSessions ?? activities.length ?? 0;
      const stars = userProfile?.totalStars ?? 0;
      homeBannerSub.textContent = `${currentUser.displayName || currentUser.email} · ⭐ ${stars} bintang · ${sessions} kegiatan`;
    } else {
      homeBannerSub.textContent = 'Masuk dengan Google untuk buka Level 4–10 & simpan rekap belajar anak';
    }
  }
}

function openAuthModal(level, levelTitle) {
  const modal = $('auth-gate-modal');
  if (!modal) return;

  const titleEl = $('auth-modal-title');
  const descEl = $('auth-modal-desc');
  const errEl = $('auth-modal-error');
  const openBrowserLink = $('auth-open-browser-link');

  if (titleEl) {
    titleEl.textContent = level >= 4
      ? `Buka Level ${level}: ${levelTitle}`
      : 'Masuk dengan Akun Google';
  }
  if (descEl) {
    descEl.textContent = level >= 4
      ? `Level 1–3 gratis dimainkan langsung! Untuk bermain di Level ${level} dan merekam hasil belajar anak, yuk masuk dulu dengan akun Google.`
      : 'Masuk dengan akun Google untuk menyimpan bintang dan melihat rekap kegiatan belajar anak.';
  }
  if (errEl) {
    errEl.classList.add('hidden');
    errEl.textContent = '';
  }
  if (openBrowserLink) {
    openBrowserLink.href = window.location.href;
    openBrowserLink.classList.toggle('hidden', window.self === window.top);
  }

  modal.classList.remove('hidden');
  if (window.CalistungApp && window.CalistungApp.speakIndonesian) {
    window.CalistungApp.speakIndonesian(
      level >= 4
        ? `Yuk masuk dengan akun Google dulu untuk membuka Level ${level}!`
        : 'Yuk masuk dengan akun Google untuk menyimpan rekap belajar!'
    );
  }
}

function closeAuthModal() {
  const modal = $('auth-gate-modal');
  if (modal) modal.classList.add('hidden');
}

async function signInWithGoogle() {
  const btn = $('btn-google-signin');
  const errEl = $('auth-modal-error');
  const openBrowserLink = $('auth-open-browser-link');
  const recapErrEl = $('recap-signin-error');

  if (btn) {
    btn.disabled = true;
    btn.dataset.origText = btn.textContent;
    btn.textContent = 'Menghubungkan ke Google...';
  }
  if (errEl) errEl.classList.add('hidden');
  if (recapErrEl) recapErrEl.classList.add('hidden');

  try {
    await ensureFirebase();
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
    closeAuthModal();
  } catch (err) {
    const code = err && err.code ? err.code : '';
    let msg = 'Gagal masuk dengan Google. Silakan coba lagi.';
    let showOpenBrowser = false;

    if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
      msg = 'Jendela login Google diblokir oleh browser. Izinkan pop-up atau buka halaman ini langsung di browser.';
      showOpenBrowser = true;
    } else if (code === 'auth/popup-closed-by-user') {
      msg = 'Login dibatalkan sebelum selesai. Klik tombol Masuk dengan Google untuk mencoba lagi.';
    } else if (code === 'auth/unauthorized-domain') {
      msg = 'Domain ini belum diotorisasi atau sedang menyinkronkan (tunggu ~60 detik lalu muat ulang).';
      showOpenBrowser = true;
    }

    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
    if (recapErrEl) {
      recapErrEl.textContent = msg;
      recapErrEl.classList.remove('hidden');
    }
    if (openBrowserLink && showOpenBrowser) {
      openBrowserLink.href = window.location.href;
      openBrowserLink.classList.remove('hidden');
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = btn.dataset.origText || 'Masuk dengan Google';
    }
  }
}

async function signOutUser() {
  await ensureFirebase();
  if (!auth) return;
  await signOut(auth);
}

function requireAuthForLevel(level, levelTitle, onAuthorized) {
  if (Number(level) <= 3 || currentUser) {
    onAuthorized();
    return;
  }
  pendingAction = onAuthorized;
  openAuthModal(level, levelTitle);
}

function openRecapScreen() {
  if (window.CalistungApp && window.CalistungApp.playClick) {
    window.CalistungApp.playClick();
  }
  if (window.CalistungApp && window.CalistungApp.showScreen) {
    window.CalistungApp.showScreen('recap');
  }
  renderRecapScreen();
}

function formatDateTime(ts) {
  try {
    const d = ts && typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts || Date.now());
    return `${new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(d)} WIB`;
  } catch (_) {
    return 'Baru saja';
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getCategoryIcon(cat) {
  if (cat === 'baca') return '📖';
  if (cat === 'hitung') return '🔢';
  if (cat === 'tulis') return '✏️';
  if (cat === 'warna') return '🎨';
  return '⭐';
}

function renderRecapScreen() {
  const guestCard = $('recap-guest-card');
  const contentWrap = $('recap-logged-in');
  if (!guestCard || !contentWrap) return;

  if (!currentUser) {
    guestCard.classList.remove('hidden');
    contentWrap.classList.add('hidden');
    return;
  }

  guestCard.classList.add('hidden');
  contentWrap.classList.remove('hidden');

  const nameEl = $('recap-user-name');
  const emailEl = $('recap-user-email');
  const avatarEl = $('recap-user-avatar');

  if (nameEl) nameEl.textContent = currentUser.displayName || 'Sobat Bubu';
  if (emailEl) emailEl.textContent = currentUser.email || '';
  if (avatarEl) {
    if (currentUser.photoURL) {
      avatarEl.innerHTML = `<img src="${escapeHtml(currentUser.photoURL)}" alt="" referrerpolicy="no-referrer" />`;
    } else {
      avatarEl.textContent = (currentUser.displayName || 'A').charAt(0).toUpperCase();
    }
  }

  const totalStars = userProfile?.totalStars ?? activities.reduce((s, a) => s + (a.stars || 0), 0);
  const totalSessions = userProfile?.totalSessions ?? activities.length;
  const totalCorrect = userProfile?.totalCorrect ?? activities.reduce((s, a) => s + (a.score || 0), 0);
  const totalQuestions = userProfile?.totalQuestions ?? activities.reduce((s, a) => s + (a.total || 0), 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  if ($('recap-stat-stars')) $('recap-stat-stars').textContent = `⭐ ${totalStars}`;
  if ($('recap-stat-sessions')) $('recap-stat-sessions').textContent = String(totalSessions);
  if ($('recap-stat-correct')) $('recap-stat-correct').textContent = String(totalCorrect);
  if ($('recap-stat-accuracy')) $('recap-stat-accuracy').textContent = `${accuracy}%`;

  const catCounts = { baca: 0, hitung: 0, tulis: 0, warna: 0 };
  activities.forEach((a) => {
    if (catCounts[a.category] !== undefined) catCounts[a.category] += 1;
  });
  const catWrap = $('recap-cat-breakdown');
  if (catWrap) {
    catWrap.innerHTML = `
      <span class="recap-cat-pill">📖 Baca: <strong>${catCounts.baca}</strong></span>
      <span class="recap-cat-pill">🔢 Hitung: <strong>${catCounts.hitung}</strong></span>
      <span class="recap-cat-pill">✏️ Tulis: <strong>${catCounts.tulis}</strong></span>
      <span class="recap-cat-pill">🎨 Kreatif: <strong>${catCounts.warna}</strong></span>
    `;
  }

  const listEl = $('recap-activity-list');
  if (listEl) {
    if (activities.length === 0) {
      listEl.innerHTML = `
        <div class="recap-empty">
          <p>Belum ada catatan kegiatan. Yuk selesaikan 1 permainan, menulis, mewarnai, atau buat avatar dulu!</p>
        </div>
      `;
    } else {
      listEl.innerHTML = activities.slice(0, 30).map((a) => `
        <div class="recap-item">
          <div class="recap-item-icon">${getCategoryIcon(a.category)}</div>
          <div class="recap-item-body">
            <div class="recap-item-title">Level ${escapeHtml(a.level)} · ${escapeHtml(a.title)}</div>
            <div class="recap-item-sub">${escapeHtml(a.summary)}</div>
          </div>
          <div class="recap-item-meta">
            <span class="recap-item-stars">⭐ +${escapeHtml(a.stars)}</span>
            <span class="recap-item-time">${escapeHtml(formatDateTime(a.createdAt))}</span>
          </div>
        </div>
      `).join('');
    }
  }

  renderAdminPanel();
}

async function loadAdminDashboard() {
  if (!isAdminUser(currentUser) || !db) return;
  try {
    const usersSnap = await getDocs(query(collection(db, 'users'), limit(200)));
    const uRows = [];
    usersSnap.forEach((d) => uRows.push({ id: d.id, ...d.data() }));
    uRows.sort((a, b) => {
      const ta = a.lastLoginAt && a.lastLoginAt.toMillis ? a.lastLoginAt.toMillis() : 0;
      const tb = b.lastLoginAt && b.lastLoginAt.toMillis ? b.lastLoginAt.toMillis() : 0;
      return tb - ta;
    });
    adminUsers = uRows;

    const actSnap = await getDocs(query(collection(db, 'activities'), limit(200)));
    const aRows = [];
    actSnap.forEach((d) => aRows.push({ id: d.id, ...d.data() }));
    aRows.sort((a, b) => {
      const ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
      const tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
      return tb - ta;
    });
    adminActivities = aRows;

    const sugSnap = await getDocs(query(collection(db, 'suggestions'), limit(200)));
    const sRows = [];
    sugSnap.forEach((d) => sRows.push({ id: d.id, ...d.data() }));
    sRows.sort((a, b) => {
      const ta = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
      const tb = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
      return tb - ta;
    });
    adminSuggestions = sRows;

    adminLoaded = true;
  } catch (err) {
    console.warn('Gagal memuat dashboard admin:', err);
  }
}

function renderAdminPanel() {
  const panel = $('admin-panel');
  if (!panel) return;
  if (!isAdminUser(currentUser)) {
    panel.classList.add('hidden');
    return;
  }

  panel.classList.remove('hidden');
  const summaryEl = $('admin-summary-row');
  const usersEl = $('admin-users-list');
  const actsEl = $('admin-activities-list');
  const sugEl = $('admin-suggestions-list');

  const userMap = new Map();
  adminUsers.forEach((u) => userMap.set(u.uid || u.id, u));

  const totalStarsAll = adminUsers.reduce((s, u) => s + (u.totalStars || 0), 0);
  const totalSessionsAll = adminUsers.reduce((s, u) => s + (u.totalSessions || 0), 0);

  if (summaryEl) {
    summaryEl.innerHTML = `
      <span class="admin-summary-chip">👥 Pengguna: <strong>${adminUsers.length}</strong></span>
      <span class="admin-summary-chip">🎯 Kegiatan: <strong>${totalSessionsAll}</strong></span>
      <span class="admin-summary-chip">⭐ Bintang: <strong>${totalStarsAll}</strong></span>
      <span class="admin-summary-chip">💡 Saran: <strong>${adminSuggestions.length}</strong></span>
    `;
  }

  if (usersEl) {
    if (!adminLoaded) {
      usersEl.innerHTML = `<div class="recap-empty">Memuat daftar pengguna...</div>`;
    } else if (adminUsers.length === 0) {
      usersEl.innerHTML = `<div class="recap-empty">Belum ada pengguna yang login.</div>`;
    } else {
      usersEl.innerHTML = adminUsers.map((u) => {
        const acc = u.totalQuestions > 0 ? Math.round((u.totalCorrect / u.totalQuestions) * 100) : 0;
        const avatarHtml = u.photoURL
          ? `<img src="${escapeHtml(u.photoURL)}" alt="" referrerpolicy="no-referrer" />`
          : escapeHtml((u.displayName || 'U').charAt(0).toUpperCase());
        return `
          <div class="admin-user-row">
            <div class="recap-user-avatar">${avatarHtml}</div>
            <div class="recap-user-info">
              <div class="recap-user-name">${escapeHtml(u.displayName || 'Sobat Bubu')}</div>
              <div class="recap-user-email">${escapeHtml(u.email || u.uid)}</div>
              <div class="recap-item-time">Login: ${escapeHtml(formatDateTime(u.lastLoginAt))}</div>
            </div>
            <div class="admin-user-meta">
              <span>⭐ ${escapeHtml(u.totalStars || 0)}</span>
              <span>${escapeHtml(u.totalSessions || 0)} sesi · ${acc}%</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  if (actsEl) {
    if (adminActivities.length === 0) {
      actsEl.innerHTML = `<div class="recap-empty">Belum ada aktivitas terekam dari pengguna.</div>`;
    } else {
      actsEl.innerHTML = adminActivities.slice(0, 25).map((a) => {
        const owner = userMap.get(a.ownerId);
        const who = owner ? (owner.displayName || owner.email || a.ownerId) : a.ownerId;
        return `
          <div class="recap-item">
            <div class="recap-item-icon">${getCategoryIcon(a.category)}</div>
            <div class="recap-item-body">
              <div class="recap-item-title">${escapeHtml(who)} · Lv.${escapeHtml(a.level)}</div>
              <div class="recap-item-sub">${escapeHtml(a.title)} — ${escapeHtml(a.summary)}</div>
            </div>
            <div class="recap-item-meta">
              <span class="recap-item-stars">⭐ +${escapeHtml(a.stars)}</span>
              <span class="recap-item-time">${escapeHtml(formatDateTime(a.createdAt))}</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  if (sugEl) {
    if (adminSuggestions.length === 0) {
      sugEl.innerHTML = `<div class="recap-empty">Belum ada saran fitur/materi dari pengguna.</div>`;
    } else {
      const catLabel = { fitur: '🎮 Fitur Baru', materi: '📚 Materi Belajar', lainnya: '✨ Lainnya' };
      sugEl.innerHTML = adminSuggestions.slice(0, 30).map((s) => `
        <div class="recap-item">
          <div class="recap-item-icon">💡</div>
          <div class="recap-item-body">
            <div class="recap-item-title">${escapeHtml(s.authorName || s.authorEmail)} · ${escapeHtml(catLabel[s.category] || 'Saran')}</div>
            <div class="recap-item-sub">${escapeHtml(s.message)}</div>
          </div>
          <div class="recap-item-meta">
            <span class="recap-item-time">${escapeHtml(formatDateTime(s.createdAt))}</span>
          </div>
        </div>
      `).join('');
    }
  }
}

function openSuggestionModal() {
  if (!currentUser) {
    pendingAction = () => openSuggestionModal();
    openAuthModal(0, '');
    return;
  }
  const modal = $('suggestion-modal');
  const input = $('suggest-message-input');
  const statusEl = $('suggest-status-msg');
  const countEl = $('suggest-char-count');
  if (!modal) return;

  if (statusEl) {
    statusEl.classList.add('hidden');
    statusEl.className = 'auth-error-msg hidden';
    statusEl.textContent = '';
  }
  if (input) input.value = '';
  if (countEl) countEl.textContent = '0 / 500';
  modal.classList.remove('hidden');
}

function closeSuggestionModal() {
  const modal = $('suggestion-modal');
  if (modal) modal.classList.add('hidden');
}

async function submitSuggestion() {
  const input = $('suggest-message-input');
  const statusEl = $('suggest-status-msg');
  const btn = $('btn-submit-suggestion');
  if (!input || !statusEl) return;

  const text = input.value.trim();
  if (text.length < 3) {
    statusEl.className = 'auth-error-msg';
    statusEl.textContent = 'Tuliskan saran minimal 3 huruf ya!';
    statusEl.classList.remove('hidden');
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Mengirim...';
  }

  try {
    await ensureFirebase();
    if (!currentUser || !db) throw new Error('Silakan masuk dengan Google terlebih dahulu.');

    await addDoc(collection(db, 'suggestions'), {
      ownerId: currentUser.uid,
      authorName: (currentUser.displayName || 'Sobat Bubu').slice(0, 100),
      authorEmail: (currentUser.email || '').slice(0, 320),
      category: ['fitur', 'materi', 'lainnya'].includes(selectedSuggestCat) ? selectedSuggestCat : 'fitur',
      message: text.slice(0, 500),
      createdAt: serverTimestamp()
    });

    if (isAdminUser(currentUser)) {
      await loadAdminDashboard();
      renderAdminPanel();
    }

    input.value = '';
    if ($('suggest-char-count')) $('suggest-char-count').textContent = '0 / 500';
    statusEl.className = 'auth-success-msg';
    statusEl.textContent = '✅ Terima kasih! Saranmu sudah terkirim ke developer.';
    statusEl.classList.remove('hidden');
    if (window.CalistungApp && window.CalistungApp.playCorrect) {
      window.CalistungApp.playCorrect();
    }
  } catch (err) {
    statusEl.className = 'auth-error-msg';
    statusEl.textContent = 'Gagal mengirim saran. Silakan coba lagi.';
    statusEl.classList.remove('hidden');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<span>📨</span><span>Kirim Saran</span>';
    }
  }
}

function bindAuthUI() {
  const pill = $('btn-auth-pill');
  if (pill) {
    pill.addEventListener('click', () => {
      if (currentUser) openRecapScreen();
      else {
        pendingAction = null;
        openAuthModal(0, '');
      }
    });
  }

  const btnOpenRecap = $('btn-open-recap');
  if (btnOpenRecap) {
    btnOpenRecap.addEventListener('click', () => openRecapScreen());
  }

  const btnOpenSuggest = $('btn-open-suggestion');
  if (btnOpenSuggest) {
    btnOpenSuggest.addEventListener('click', () => openSuggestionModal());
  }

  const btnCloseSuggest = $('btn-close-suggestion');
  if (btnCloseSuggest) {
    btnCloseSuggest.addEventListener('click', closeSuggestionModal);
  }

  const suggestBackdrop = $('suggestion-modal');
  if (suggestBackdrop) {
    suggestBackdrop.addEventListener('click', (e) => {
      if (e.target === suggestBackdrop) closeSuggestionModal();
    });
  }

  document.querySelectorAll('.suggest-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSuggestCat = btn.dataset.suggestCat || 'fitur';
      document.querySelectorAll('.suggest-cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  const suggestInput = $('suggest-message-input');
  const suggestCount = $('suggest-char-count');
  if (suggestInput && suggestCount) {
    suggestInput.addEventListener('input', () => {
      suggestCount.textContent = `${suggestInput.value.length} / 500`;
    });
  }

  const btnSubmitSuggest = $('btn-submit-suggestion');
  if (btnSubmitSuggest) {
    btnSubmitSuggest.addEventListener('click', submitSuggestion);
  }

  const btnRecapBack = $('btn-recap-back');
  if (btnRecapBack) {
    btnRecapBack.addEventListener('click', () => {
      if (window.CalistungApp && window.CalistungApp.playClick) window.CalistungApp.playClick();
      if (window.CalistungApp && window.CalistungApp.showScreen) window.CalistungApp.showScreen('home');
    });
  }

  const btnAdminRefresh = $('btn-admin-refresh');
  if (btnAdminRefresh) {
    btnAdminRefresh.addEventListener('click', async () => {
      btnAdminRefresh.disabled = true;
      btnAdminRefresh.textContent = 'Memuat...';
      await loadAdminDashboard();
      renderAdminPanel();
      btnAdminRefresh.disabled = false;
      btnAdminRefresh.textContent = '🔄 Muat Ulang';
    });
  }

  const btnGoogle = $('btn-google-signin');
  if (btnGoogle) btnGoogle.addEventListener('click', signInWithGoogle);

  const btnRecapSignin = $('btn-recap-signin');
  if (btnRecapSignin) btnRecapSignin.addEventListener('click', signInWithGoogle);

  const btnCloseModal = $('btn-auth-modal-close');
  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', () => {
      pendingAction = null;
      closeAuthModal();
    });
  }

  const modalBackdrop = $('auth-gate-modal');
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        pendingAction = null;
        closeAuthModal();
      }
    });
  }

  const btnSignOut = $('btn-recap-signout');
  if (btnSignOut) {
    btnSignOut.addEventListener('click', async () => {
      await signOutUser();
      if (window.CalistungApp && window.CalistungApp.showScreen) {
        window.CalistungApp.showScreen('home');
      }
    });
  }
}

window.CalistungAuth = {
  isSignedIn: () => Boolean(currentUser),
  getUser: () => currentUser,
  requireAuthForLevel,
  openRecapScreen,
  recordActivity,
  signInWithGoogle,
  signOutUser
};

bindAuthUI();
ensureFirebase().catch((err) => {
  console.warn('Firebase initialization failed:', err);
});
