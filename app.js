(() => {
  const books = window.BOOKS_DATA || [];
  window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};

  const PARAGRAPHS_PER_PAGE = 5;

  const STORAGE_KEYS = {
    theme: 'wattpad_regalo_theme',
    fontSize: 'wattpad_regalo_font_size',
    readingFont: 'wattpad_regalo_reading_font',
    readingLeading: 'wattpad_regalo_reading_leading',
    pageSound: 'wattpad_regalo_page_sound',
    lastBookId: 'wattpad_regalo_last_book',
    readingProgress: 'wattpad_regalo_reading_progress_v2',
    bookmarks: 'wattpad_regalo_bookmarks_v1',
    favorites: 'wattpad_regalo_favorites_v1',
    bookNotes: 'wattpad_regalo_book_notes_v1',
    letterSeen: 'wattpad_regalo_letter_seen_v1',
    bannerDismissed: 'wattpad_regalo_banner_dismissed'
  };

  // Referencias DOM
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById('meta-theme-color');
  const viewHome = document.getElementById('view-home');
  const viewReader = document.getElementById('view-reader');
  const booksGrid = document.getElementById('books-grid');
  const progressTrack = document.getElementById('reading-progress-track');
  const progressBar = document.getElementById('reading-progress-bar');

  // Overlay de apertura 3D
  const bookOpenOverlay = document.getElementById('book-open-overlay');
  const book3dCover = document.getElementById('book-3d-cover');
  const book3dCoverImg = document.getElementById('book-3d-cover-img');

  // Botón continuar leyendo y carta
  const btnContinue = document.getElementById('btn-continue-reading');
  const continueLabel = document.getElementById('continue-label');
  const btnOpenGiftLetter = document.getElementById('btn-open-gift-letter');
  const giftLetterModal = document.getElementById('gift-letter-modal');
  const btnCloseGiftLetter = document.getElementById('btn-close-gift-letter');
  const btnEnterLibrary = document.getElementById('btn-enter-library');

  // Filtros y offline
  const libraryFilters = document.getElementById('library-filters');
  const btnOfflineDownload = document.getElementById('btn-offline-download');
  const offlineStatus = document.getElementById('offline-status');

  // Banner Safari
  const safariBanner = document.getElementById('safari-banner');
  const btnDismissBanner = document.getElementById('btn-dismiss-banner');

  // Controles de lector
  const btnBackIndex = document.getElementById('btn-back-index');
  const btnBackHomeBottom = document.getElementById('btn-back-home-bottom');
  const btnOpenSwitcher = document.getElementById('btn-open-switcher');
  const readerBookNum = document.getElementById('reader-book-num');
  const readerBookTitle = document.getElementById('reader-book-title');
  const btnImmersiveTop = document.getElementById('btn-immersive-top');
  const btnExitImmersive = document.getElementById('btn-exit-immersive');

  // Presentación y canción
  const presCoverImg = document.getElementById('pres-cover-img');
  const presBadge = document.getElementById('pres-badge');
  const presTitle = document.getElementById('pres-title');
  const presSubtitle = document.getElementById('pres-subtitle');
  const presDedication = document.getElementById('pres-dedication');
  const presSynopsis = document.getElementById('pres-synopsis');
  const presContext = document.getElementById('pres-context');

  const songTitle = document.getElementById('song-title');
  const songArtist = document.getElementById('song-artist');
  const songNote = document.getElementById('song-note');
  const songVinyl = document.getElementById('song-vinyl');
  const songEq = document.getElementById('song-eq');
  const btnSongToggle = document.getElementById('btn-song-toggle');
  const songPlayIcon = document.getElementById('song-play-icon');
  const songPlayLabel = document.getElementById('song-play-label');
  const btnMusicTop = document.getElementById('btn-music-top');

  // Separadores y frases favoritas
  const bookmarkStatusText = document.getElementById('bookmark-status-text');
  const btnGoBookmark = document.getElementById('btn-go-bookmark');
  const btnSaveBookmark = document.getElementById('btn-save-bookmark');
  const btnOpenBookmarksHome = document.getElementById('btn-open-bookmarks-home');
  const btnBookmarkTop = document.getElementById('btn-bookmark-top');
  const bookmarksModal = document.getElementById('bookmarks-modal');
  const btnCloseBookmarks = document.getElementById('btn-close-bookmarks');
  const tabBookmarks = document.getElementById('tab-bookmarks');
  const tabFavorites = document.getElementById('tab-favorites');
  const bookmarkCreateBox = document.getElementById('bookmark-create-box');
  const bookmarkNoteInput = document.getElementById('bookmark-note-input');
  const btnConfirmBookmark = document.getElementById('btn-confirm-bookmark');
  const bookmarksList = document.getElementById('bookmarks-list');

  const chapterPillsNav = document.getElementById('chapter-pills-nav');
  const chaptersContainer = document.getElementById('chapters-container');

  // Notas decorables por libro
  const btnNotesTop = document.getElementById('btn-notes-top');
  const bookNotesSection = document.getElementById('book-notes-section');
  const notePaperCard = document.getElementById('note-paper-card');
  const noteStickerDisplay = document.getElementById('note-sticker-display');
  const notePaperBook = document.getElementById('note-paper-book');
  const bookNoteTextarea = document.getElementById('book-note-textarea');
  const noteDateLabel = document.getElementById('note-date-label');
  const notesSavedBadge = document.getElementById('notes-saved-badge');
  const btnShareNoteImage = document.getElementById('btn-share-note-image');
  const btnShareNoteText = document.getElementById('btn-share-note-text');

  const btnPrevBook = document.getElementById('btn-prev-book');
  const btnNextBook = document.getElementById('btn-next-book');
  const prevBookName = document.getElementById('prev-book-name');
  const nextBookName = document.getElementById('next-book-name');

  // Ajustes (Aa)
  const btnOpenSettings = document.getElementById('btn-open-settings');
  const settingsPopover = document.getElementById('settings-popover');
  const btnThemeHome = document.getElementById('btn-theme-home');
  const btnTogglePageSound = document.getElementById('btn-toggle-page-sound');

  // Modales
  const switcherModal = document.getElementById('switcher-modal');
  const switcherList = document.getElementById('switcher-list');
  const btnCloseSwitcher = document.getElementById('btn-close-switcher');
  const btnSwitcherToIndex = document.getElementById('btn-switcher-to-index');

  const safariModal = document.getElementById('safari-modal');
  const btnOpenSafariTop = document.getElementById('btn-safari-guide-top');
  const btnOpenSafariModal = document.getElementById('btn-open-safari-modal');
  const btnCloseSafari = document.getElementById('btn-close-safari');
  const btnSafariOk = document.getElementById('btn-safari-ok');

  let currentBookIndex = 0;
  let currentChapterIndex = 0;
  let currentPageIndex = 0;
  let currentChapters = [];
  let activeLibraryFilter = 'all';
  let activeModalTab = 'bookmarks';
  let pageSoundEnabled = true;

  // =========================================================
  // MOTOR DE MÚSICA Y SONIDO DE PASO DE PÁGINA
  // =========================================================
  const BOOK_MELODIES = [
    { tempo: 520, notes: [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 329.63, 392.00] },
    { tempo: 560, notes: [261.63, 311.13, 392.00, 466.16, 392.00, 311.13, 293.66, 349.23] },
    { tempo: 480, notes: [246.94, 293.66, 369.99, 440.00, 369.99, 293.66, 329.63, 392.00] },
    { tempo: 600, notes: [220.00, 261.63, 329.63, 415.30, 329.63, 261.63, 246.94, 329.63] },
    { tempo: 490, notes: [293.66, 369.99, 440.00, 554.37, 440.00, 369.99, 329.63, 440.00] },
    { tempo: 540, notes: [277.18, 329.63, 415.30, 493.88, 415.30, 329.63, 293.66, 369.99] },
    { tempo: 430, notes: [261.63, 311.13, 392.00, 493.88, 392.00, 311.13, 349.23, 440.00] },
    { tempo: 570, notes: [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 349.23] },
    { tempo: 460, notes: [329.63, 392.00, 493.88, 587.33, 493.88, 392.00, 349.23, 440.00] },
    { tempo: 470, notes: [220.00, 293.66, 349.23, 440.00, 349.23, 293.66, 261.63, 329.63] },
    { tempo: 510, notes: [246.94, 311.13, 369.99, 493.88, 369.99, 311.13, 293.66, 369.99] },
    { tempo: 550, notes: [261.63, 329.63, 415.30, 523.25, 415.30, 329.63, 293.66, 392.00] }
  ];

  const musicPlayer = {
    ctx: null,
    timer: null,
    audioEl: null,
    isPlaying: false,
    currentBookIdx: -1,
    step: 0,

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    playPageTurnSound() {
      if (!pageSoundEnabled) return;
      this.ensureContext();
      if (!this.ctx) return;
      const dur = 0.085;
      const bufferSize = Math.floor(this.ctx.sampleRate * dur);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 0.9;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start();
    },

    playNote(freq, durationSec) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.08, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + durationSec + 0.02);
      osc2.stop(now + durationSec + 0.02);
    },

    start(bookIdx) {
      this.stop();
      this.currentBookIdx = bookIdx;
      this.step = 0;
      this.isPlaying = true;
      updateMusicUI();

      const book = books[bookIdx];
      if (book) {
        const audio = new Audio(`audio/${book.id}.mp3`);
        audio.loop = true;
        audio.volume = 0.35;
        this.audioEl = audio;
        audio.play().catch(() => {
          if (this.audioEl === audio) {
            this.audioEl = null;
            this.startSynth(bookIdx);
          }
        });
      } else {
        this.startSynth(bookIdx);
      }
    },

    startSynth(bookIdx) {
      if (!this.isPlaying) return;
      this.ensureContext();
      const melody = BOOK_MELODIES[bookIdx % BOOK_MELODIES.length];
      const playTick = () => {
        if (!this.isPlaying) return;
        const freq = melody.notes[this.step % melody.notes.length];
        this.playNote(freq, melody.tempo / 1000 * 1.45);
        this.step += 1;
      };
      playTick();
      this.timer = setInterval(playTick, melody.tempo);
    },

    stop() {
      this.isPlaying = false;
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (this.audioEl) {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
        this.audioEl = null;
      }
      updateMusicUI();
    },

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else if (this.currentBookIdx >= 0) {
        this.start(this.currentBookIdx);
      } else {
        this.start(currentBookIndex);
      }
    }
  };

  function updateMusicUI() {
    const playing = musicPlayer.isPlaying;
    if (songPlayIcon) songPlayIcon.textContent = playing ? '❚❚' : '▶';
    if (songPlayLabel) songPlayLabel.textContent = playing ? 'Pausar música' : 'Reproducir música';
    if (songEq) songEq.classList.toggle('active', playing);
    if (songVinyl) songVinyl.classList.toggle('spinning', playing);
    if (btnMusicTop) btnMusicTop.classList.toggle('playing', playing);
  }

  // =========================================================
  // SEPARADORES Y FRASES FAVORITAS
  // =========================================================
  function getBookmarksMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks) || '{}');
    } catch {
      return {};
    }
  }

  function saveBookmarksMap(map) {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(map));
  }

  function saveBookmarkForCurrentPage(note = '') {
    const book = books[currentBookIndex];
    if (!book || !currentChapters.length) return;
    const ch = currentChapters[currentChapterIndex];
    const map = getBookmarksMap();
    map[book.id] = {
      bookId: book.id,
      bookNumber: book.number,
      bookTitle: book.title,
      chapterIndex: currentChapterIndex,
      chapterTitle: ch ? ch.title : `Capítulo ${currentChapterIndex + 1}`,
      pageIndex: currentPageIndex,
      note: note.trim(),
      updatedAt: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })
    };
    saveBookmarksMap(map);
    updateBookmarkBar();
    renderHomeIndex();
  }

  function removeBookmark(bookId) {
    const map = getBookmarksMap();
    delete map[bookId];
    saveBookmarksMap(map);
    updateBookmarkBar();
    renderHomeIndex();
    renderModalTabContent();
  }

  function updateBookmarkBar() {
    const book = books[currentBookIndex];
    if (!book || !bookmarkStatusText) return;
    const bm = getBookmarksMap()[book.id];
    if (bm) {
      const noteSuffix = bm.note ? ` · "${bm.note}"` : '';
      bookmarkStatusText.textContent = `🔖 Separador guardado: ${bm.chapterTitle}, Pág. ${bm.pageIndex + 1}${noteSuffix}`;
      if (btnGoBookmark) btnGoBookmark.style.display = 'inline-flex';
    } else {
      bookmarkStatusText.textContent = 'Guarda un separador o toca un párrafo para subrayar una frase favorita.';
      if (btnGoBookmark) btnGoBookmark.style.display = 'none';
    }
  }

  function getFavoritesList() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || '[]');
    } catch {
      return [];
    }
  }

  function saveFavoritesList(list) {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(list));
  }

  function makeFavoriteKey(bookId, chapIdx, pageIdx, paraIdx) {
    return `${bookId}|${chapIdx}|${pageIdx}|${paraIdx}`;
  }

  function toggleFavoriteParagraph(book, chapIdx, pageIdx, paraIdx, text) {
    const key = makeFavoriteKey(book.id, chapIdx, pageIdx, paraIdx);
    const list = getFavoritesList();
    const existingIdx = list.findIndex((item) => item.key === key);
    if (existingIdx !== -1) {
      list.splice(existingIdx, 1);
      saveFavoritesList(list);
      return false;
    }
    const ch = currentChapters[chapIdx];
    list.unshift({
      key,
      bookId: book.id,
      bookNumber: book.number,
      bookTitle: book.title,
      chapterIndex: chapIdx,
      chapterTitle: ch ? ch.title : `Capítulo ${chapIdx + 1}`,
      pageIndex: pageIdx,
      text: text.slice(0, 220) + (text.length > 220 ? '…' : '')
    });
    saveFavoritesList(list);
    return true;
  }

  function removeFavorite(key) {
    const list = getFavoritesList().filter((item) => item.key !== key);
    saveFavoritesList(list);
    renderModalTabContent();
    if (viewReader.classList.contains('active') && currentChapters.length) {
      renderPhysicalPage(books[currentBookIndex], currentChapterIndex, currentPageIndex, null, false);
    }
  }

  function setModalTab(tab) {
    activeModalTab = tab === 'favorites' ? 'favorites' : 'bookmarks';
    tabBookmarks.classList.toggle('active', activeModalTab === 'bookmarks');
    tabFavorites.classList.toggle('active', activeModalTab === 'favorites');
    if (activeModalTab === 'favorites') {
      bookmarkCreateBox.style.display = 'none';
    } else if (viewReader.classList.contains('active')) {
      bookmarkCreateBox.style.display = 'block';
    }
    renderModalTabContent();
  }

  function renderModalTabContent() {
    bookmarksList.innerHTML = '';

    if (activeModalTab === 'favorites') {
      const favs = getFavoritesList();
      if (favs.length === 0) {
        bookmarksList.innerHTML = '<div class="bookmark-empty">Aún no tienes frases favoritas. Toca cualquier párrafo mientras lees para subrayarlo.</div>';
        return;
      }
      favs.forEach((fav) => {
        const row = document.createElement('div');
        row.className = 'bookmark-item';
        const mainBtn = document.createElement('button');
        mainBtn.type = 'button';
        mainBtn.className = 'bookmark-item-main';
        mainBtn.innerHTML = `
          <div class="bookmark-item-book">${fav.bookNumber}. ${escapeHtml(fav.bookTitle)}</div>
          <div class="bookmark-item-loc">✨ ${escapeHtml(fav.chapterTitle)} · Pág. ${fav.pageIndex + 1}</div>
          <div class="bookmark-item-note">“${escapeHtml(fav.text)}”</div>
        `;
        mainBtn.addEventListener('click', () => {
          const idx = books.findIndex((b) => b.id === fav.bookId);
          if (idx !== -1) {
            closeModal(bookmarksModal);
            openBook(idx, true, true, { chapter: fav.chapterIndex, page: fav.pageIndex });
          }
        });
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'bookmark-del-btn';
        delBtn.ariaLabel = 'Quitar frase favorita';
        delBtn.innerHTML = '&times;';
        delBtn.addEventListener('click', () => removeFavorite(fav.key));
        row.appendChild(mainBtn);
        row.appendChild(delBtn);
        bookmarksList.appendChild(row);
      });
      return;
    }

    const map = getBookmarksMap();
    const items = Object.values(map).sort((a, b) => a.bookNumber - b.bookNumber);
    if (items.length === 0) {
      bookmarksList.innerHTML = '<div class="bookmark-empty">Aún no tienes separadores guardados. Abre un libro y toca <strong>"Poner separador aquí"</strong>.</div>';
      return;
    }

    items.forEach((bm) => {
      const row = document.createElement('div');
      row.className = 'bookmark-item';

      const mainBtn = document.createElement('button');
      mainBtn.type = 'button';
      mainBtn.className = 'bookmark-item-main';
      mainBtn.innerHTML = `
        <div class="bookmark-item-book">${bm.bookNumber}. ${escapeHtml(bm.bookTitle)}</div>
        <div class="bookmark-item-loc">🔖 ${escapeHtml(bm.chapterTitle)} · Página ${bm.pageIndex + 1}</div>
        ${bm.note ? `<div class="bookmark-item-note">"${escapeHtml(bm.note)}" · ${escapeHtml(bm.updatedAt || '')}</div>` : ''}
      `;
      mainBtn.addEventListener('click', () => {
        const idx = books.findIndex((b) => b.id === bm.bookId);
        if (idx !== -1) {
          closeModal(bookmarksModal);
          openBook(idx, true, true, { chapter: bm.chapterIndex, page: bm.pageIndex });
        }
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'bookmark-del-btn';
      delBtn.ariaLabel = 'Eliminar separador';
      delBtn.innerHTML = '&times;';
      delBtn.addEventListener('click', () => removeBookmark(bm.bookId));

      row.appendChild(mainBtn);
      row.appendChild(delBtn);
      bookmarksList.appendChild(row);
    });
  }

  // =========================================================
  // PROGRESO GUARDADO POR LIBRO (CAPÍTULO, PÁGINA Y %)
  // =========================================================
  function getProgressMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.readingProgress) || '{}');
    } catch {
      return {};
    }
  }

  function getSavedProgress(bookId) {
    const entry = getProgressMap()[bookId];
    if (!entry) return { chapter: 0, page: 0, pct: 0 };
    return {
      chapter: Number.isInteger(entry.chapter) && entry.chapter >= 0 ? entry.chapter : 0,
      page: Number.isInteger(entry.page) && entry.page >= 0 ? entry.page : 0,
      pct: typeof entry.pct === 'number' ? entry.pct : 0
    };
  }

  function saveReadingProgress(bookId, chapterIdx, pageIdx, pct = 0) {
    const map = getProgressMap();
    const prevPct = map[bookId]?.pct || 0;
    map[bookId] = { chapter: chapterIdx, page: pageIdx, pct: Math.max(prevPct, pct) };
    localStorage.setItem(STORAGE_KEYS.readingProgress, JSON.stringify(map));
  }

  // =========================================================
  // PREFERENCIAS DE TEMA, TIPOGRAFÍA, INTERLINEADO Y SONIDO
  // =========================================================
  function applyTheme(theme) {
    const valid = ['light', 'sepia', 'dark'].includes(theme) ? theme : 'light';
    htmlEl.setAttribute('data-theme', valid);
    localStorage.setItem(STORAGE_KEYS.theme, valid);

    const themeColors = {
      light: '#faf6ff',
      sepia: '#f4ead5',
      dark: '#0e0c18'
    };
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', themeColors[valid]);
    }

    document.querySelectorAll('.theme-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === valid);
    });
  }

  function applyFontSize(size) {
    const valid = ['sm', 'md', 'lg', 'xl'].includes(size) ? size : 'md';
    htmlEl.setAttribute('data-font-size', valid);
    localStorage.setItem(STORAGE_KEYS.fontSize, valid);
    document.querySelectorAll('.size-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.size === valid);
    });
  }

  function applyReadingFont(font) {
    const valid = font === 'sans' ? 'sans' : 'serif';
    htmlEl.setAttribute('data-reading-font', valid);
    localStorage.setItem(STORAGE_KEYS.readingFont, valid);
    document.querySelectorAll('[data-font-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.fontChoice === valid);
    });
  }

  function applyReadingLeading(leading) {
    const valid = leading === 'wide' ? 'wide' : 'normal';
    htmlEl.setAttribute('data-reading-leading', valid);
    localStorage.setItem(STORAGE_KEYS.readingLeading, valid);
    document.querySelectorAll('[data-leading-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.leadingChoice === valid);
    });
  }

  function applyPageSound(enabled) {
    pageSoundEnabled = Boolean(enabled);
    localStorage.setItem(STORAGE_KEYS.pageSound, pageSoundEnabled ? '1' : '0');
    if (btnTogglePageSound) {
      btnTogglePageSound.setAttribute('aria-pressed', pageSoundEnabled ? 'true' : 'false');
      btnTogglePageSound.textContent = pageSoundEnabled ? 'Activado' : 'Silencio';
    }
  }

  function initPreferences() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme) {
      applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }

    applyFontSize(localStorage.getItem(STORAGE_KEYS.fontSize) || 'md');
    applyReadingFont(localStorage.getItem(STORAGE_KEYS.readingFont) || 'serif');
    applyReadingLeading(localStorage.getItem(STORAGE_KEYS.readingLeading) || 'normal');
    applyPageSound(localStorage.getItem(STORAGE_KEYS.pageSound) !== '0');

    if (localStorage.getItem(STORAGE_KEYS.bannerDismissed) === '1' && safariBanner) {
      safariBanner.style.display = 'none';
    }

    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone && safariBanner) {
      safariBanner.style.display = 'none';
    }
  }

  // =========================================================
  // ANIMACIÓN 3D DE APERTURA DE LIBRO
  // =========================================================
  function playBookOpenAnimation(book) {
    return new Promise((resolve) => {
      if (!bookOpenOverlay || !book.coverImage) {
        resolve();
        return;
      }
      book3dCoverImg.src = book.coverImage;
      book3dCoverImg.alt = book.title;
      book3dCover.classList.remove('opening');
      bookOpenOverlay.classList.add('active');
      bookOpenOverlay.setAttribute('aria-hidden', 'false');

      void book3dCover.offsetWidth;
      book3dCover.classList.add('opening');

      setTimeout(() => {
        bookOpenOverlay.classList.remove('active');
        bookOpenOverlay.setAttribute('aria-hidden', 'true');
        book3dCover.classList.remove('opening');
        resolve();
      }, 620);
    });
  }

  // =========================================================
  // CARGA DINÁMICA Y DESCARGA OFFLINE DE LOS 12 LIBROS
  // =========================================================
  function loadBookChapters(bookId) {
    if (Array.isArray(window.BOOK_CHAPTERS[bookId])) {
      return Promise.resolve(window.BOOK_CHAPTERS[bookId]);
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `data/${bookId}.js`;
      script.async = true;
      script.onload = () => resolve(window.BOOK_CHAPTERS[bookId] || []);
      script.onerror = () => reject(new Error(`No se pudo cargar ${bookId}`));
      document.head.appendChild(script);
    });
  }

  async function cacheAllBooksOffline() {
    if (!btnOfflineDownload || !offlineStatus) return;
    btnOfflineDownload.disabled = true;
    offlineStatus.textContent = 'Guardando los 12 libros…';
    let done = 0;
    for (const b of books) {
      try {
        await fetch(`data/${b.id}.js`);
        if (b.coverImage) await fetch(b.coverImage);
        done += 1;
        offlineStatus.textContent = `Guardando ${done} de ${books.length} libros…`;
      } catch {
        // Ignorar si alguno falla
      }
    }
    offlineStatus.textContent = `✓ ${done} de ${books.length} libros guardados para leer sin internet.`;
    btnOfflineDownload.disabled = false;
  }

  // =========================================================
  // RENDERIZADO DEL ÍNDICE GENERAL CON PROGRESO Y FILTROS
  // =========================================================
  function getBookStatus(pct) {
    if (pct >= 98) return { key: 'done', label: 'Terminado' };
    if (pct > 0) return { key: 'reading', label: 'Leyendo' };
    return { key: 'unread', label: 'Por leer' };
  }

  function renderHomeIndex() {
    const bookmarksMap = getBookmarksMap();
    const progressMap = getProgressMap();
    booksGrid.innerHTML = '';

    const filtered = books.filter((book) => {
      if (activeLibraryFilter === 'all') return true;
      const pct = progressMap[book.id]?.pct || 0;
      return getBookStatus(pct).key === activeLibraryFilter;
    });

    if (filtered.length === 0) {
      booksGrid.innerHTML = '<div class="bookmark-empty" style="grid-column:1/-1;">No hay libros en esta categoría todavía.</div>';
      updateContinueButton();
      return;
    }

    filtered.forEach((book) => {
      const idx = books.findIndex((b) => b.id === book.id);
      const pct = Math.min(100, Math.round(progressMap[book.id]?.pct || 0));
      const status = getBookStatus(pct);
      const bm = bookmarksMap[book.id];

      const card = document.createElement('button');
      card.className = 'book-card';
      card.type = 'button';
      const coverHtml = book.coverImage
        ? `<img src="${escapeHtml(book.coverImage)}" alt="Portada ${escapeHtml(book.title)}" loading="lazy" />`
        : '';
      const bmTag = bm ? `<span class="bookmark-mini-tag">🔖 Pág. ${bm.pageIndex + 1}</span>` : '';
    const hasNote = Boolean((getBookNotesMap()[book.id]?.text || '').trim());
    const noteTag = hasNote ? `<span class="bookmark-mini-tag">📝 Nota</span>` : '';

      card.innerHTML = `
        <div class="book-cover" style="background: ${book.coverGradient};">
          ${coverHtml}
          <div class="book-cover-spine"></div>
          <span class="book-cover-num">#${String(book.number).padStart(2, '0')}</span>
        </div>
        <div class="book-card-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px;">
            <span class="book-card-kicker" style="margin:0;">Libro ${book.number} de ${books.length}</span>
            <span class="book-status-badge ${status.key}">${status.label}</span>
          </div>
          <h3 class="book-card-title">${escapeHtml(book.title)}</h3>
          <p class="book-card-desc">${escapeHtml(book.presentation.synopsis)}</p>
          <div class="book-card-meta">
            <span class="song-mini-tag">♪ ${escapeHtml(book.song.title)}</span>
            ${bmTag}
            ${noteTag}
          </div>
          ${pct > 0 ? `
            <div class="book-progress-row">
              <div class="book-progress-track"><div class="book-progress-fill" style="width:${pct}%;"></div></div>
              <span class="book-progress-pct">${pct}%</span>
            </div>
          ` : ''}
        </div>
      `;
      card.addEventListener('click', () => openBook(idx, true, true));
      booksGrid.appendChild(card);
    });

    updateContinueButton();
  }

  function updateContinueButton() {
    const lastId = localStorage.getItem(STORAGE_KEYS.lastBookId);
    const foundIdx = books.findIndex((b) => b.id === lastId);
    if (foundIdx !== -1 && btnContinue) {
      const b = books[foundIdx];
      continueLabel.textContent = `Continuar: Libro ${b.number}`;
      btnContinue.style.display = 'inline-flex';
      btnContinue.onclick = () => openBook(foundIdx, true, true);
    }
  }

  function renderSwitcherList() {
    switcherList.innerHTML = '';
    books.forEach((book, idx) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'sheet-book-item' + (idx === currentBookIndex ? ' current' : '');
      const thumbHtml = book.coverImage
        ? `<div class="sheet-book-thumb"><img src="${escapeHtml(book.coverImage)}" alt="" /></div>`
        : `<div class="sheet-book-num" style="background: ${book.coverGradient};">${book.number}</div>`;
      item.innerHTML = `
        ${thumbHtml}
        <div class="sheet-book-info">
          <div class="sheet-book-title">${book.number}. ${escapeHtml(book.title)}</div>
          <div class="sheet-book-song">♪ ${escapeHtml(book.song.title)} — ${escapeHtml(book.song.artist)}</div>
        </div>
      `;
      item.addEventListener('click', () => {
        closeModal(switcherModal);
        openBook(idx, true, true);
      });
      switcherList.appendChild(item);
    });
  }

  // =========================================================
  // VISTA LECTOR: ABRIR LIBRO Y RENDERIZAR HOJA FÍSICA
  // =========================================================
  async function openBook(index, pushHash = true, animateCover = false, targetLoc = null) {
    if (index < 0 || index >= books.length) return;
    currentBookIndex = index;
    const book = books[index];

    if (animateCover) {
      musicPlayer.start(index);
    }

    localStorage.setItem(STORAGE_KEYS.lastBookId, book.id);
    updateContinueButton();

    const chaptersPromise = loadBookChapters(book.id);
    if (animateCover) {
      await playBookOpenAnimation(book);
    }

    readerBookNum.textContent = `Libro ${book.number} de ${books.length}`;
    readerBookTitle.textContent = book.title;

    if (presCoverImg) {
      presCoverImg.src = book.coverImage || '';
      presCoverImg.alt = `Portada de ${book.title}`;
    }
    presBadge.textContent = `Libro ${String(book.number).padStart(2, '0')}`;
    presTitle.textContent = book.title;
    presSubtitle.textContent = book.subtitle || '';
    presDedication.textContent = book.presentation.dedication;
    presSynopsis.textContent = book.presentation.synopsis;
    presContext.textContent = book.presentation.context || '';

    songTitle.textContent = book.song.title;
    songArtist.textContent = book.song.artist;
    songNote.textContent = book.song.note;
    updateMusicUI();
    updateBookmarkBar();
    loadBookNoteUI(book);

    if (index > 0) {
      btnPrevBook.disabled = false;
      prevBookName.textContent = books[index - 1].title;
    } else {
      btnPrevBook.disabled = true;
      prevBookName.textContent = 'Inicio';
    }

    if (index < books.length - 1) {
      btnNextBook.disabled = false;
      nextBookName.textContent = books[index + 1].title;
    } else {
      btnNextBook.disabled = true;
      nextBookName.textContent = 'Fin de la colección';
    }

    viewHome.classList.remove('active');
    viewReader.classList.add('active');
    progressTrack.classList.add('visible');
    closeSettings();

    if (pushHash) {
      history.pushState({ view: 'reader', bookId: book.id }, '', `#${book.id}`);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });

    chapterPillsNav.innerHTML = '';
    chaptersContainer.innerHTML = '<div class="loading-chapters">Abriendo páginas del libro…</div>';

    try {
      const chapters = await chaptersPromise;
      if (currentBookIndex !== index) return;
      currentChapters = chapters;

      const saved = targetLoc || getSavedProgress(book.id);
      currentChapterIndex = saved.chapter < chapters.length ? saved.chapter : 0;
      const totalPages = getChapterPagesCount(chapters[currentChapterIndex]);
      currentPageIndex = saved.page < totalPages ? saved.page : 0;

      renderPhysicalPage(book, currentChapterIndex, currentPageIndex, null, Boolean(targetLoc));
      updateBookmarkBar();
    } catch {
      chaptersContainer.innerHTML = '<div class="loading-chapters">No se pudo cargar el texto de este libro. Verifica tu conexión o guárdalo para leer sin internet.</div>';
    }
  }

  function getChapterPagesCount(chapter) {
    const len = (chapter?.paragraphs || []).length;
    return Math.max(1, Math.ceil(len / PARAGRAPHS_PER_PAGE));
  }

  function estimateChapterMinutes(chapter) {
    const words = (chapter?.paragraphs || []).join(' ').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }

  function renderChapterPills(book) {
    chapterPillsNav.innerHTML = '';
    if (currentChapters.length > 1) {
      chapterPillsNav.style.display = 'flex';
      currentChapters.forEach((ch, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'chapter-pill' + (idx === currentChapterIndex ? ' active' : '');
        pill.textContent = ch.title;
        pill.addEventListener('click', () => {
          const dir = idx >= currentChapterIndex ? 'next' : 'prev';
          musicPlayer.playPageTurnSound();
          renderPhysicalPage(book, idx, 0, dir, true);
        });
        chapterPillsNav.appendChild(pill);
      });

      const activePill = chapterPillsNav.querySelector('.chapter-pill.active');
      if (activePill) {
        activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    } else {
      chapterPillsNav.style.display = 'none';
    }
  }

  function renderPhysicalPage(book, chapIdx, pageIdx, turnDirection = null, scrollToPage = true) {
    if (!currentChapters || currentChapters.length === 0) {
      chapterPillsNav.style.display = 'none';
      chaptersContainer.innerHTML = '<div class="loading-chapters">Sin páginas disponibles.</div>';
      return;
    }

    currentChapterIndex = Math.max(0, Math.min(chapIdx, currentChapters.length - 1));
    const chapter = currentChapters[currentChapterIndex];
    const totalPagesInChapter = getChapterPagesCount(chapter);
    currentPageIndex = Math.max(0, Math.min(pageIdx, totalPagesInChapter - 1));

    const chapWeight = 1 / currentChapters.length;
    const inChapFraction = (currentPageIndex + 1) / Math.max(1, totalPagesInChapter);
    const pct = Math.min(100, Math.round((currentChapterIndex * chapWeight + inChapFraction * chapWeight) * 100));

    saveReadingProgress(book.id, currentChapterIndex, currentPageIndex, pct);
    renderChapterPills(book);

    const start = currentPageIndex * PARAGRAPHS_PER_PAGE;
    const end = start + PARAGRAPHS_PER_PAGE;
    const pageParagraphs = (chapter.paragraphs || []).slice(start, end);
    const favKeys = new Set(getFavoritesList().map((f) => f.key));

    chaptersContainer.innerHTML = '';
    const stage = document.createElement('div');
    stage.className = 'physical-page-stage';

    const pageEl = document.createElement('section');
    pageEl.className = 'physical-page';
    if (turnDirection === 'next') pageEl.classList.add('turn-next');
    if (turnDirection === 'prev') pageEl.classList.add('turn-prev');

    const h2 = document.createElement('h2');
    h2.className = 'chapter-heading';
    h2.textContent = chapter.title;
    pageEl.appendChild(h2);

    const readTimeEl = document.createElement('div');
    readTimeEl.className = 'chapter-read-time';
    readTimeEl.textContent = `Lectura estimada del capítulo: ~${estimateChapterMinutes(chapter)} min`;
    pageEl.appendChild(readTimeEl);

    const body = document.createElement('div');
    body.className = 'chapter-body';
    pageParagraphs.forEach((text, pIdx) => {
      const p = document.createElement('p');
      p.textContent = text;
      const favKey = makeFavoriteKey(book.id, currentChapterIndex, currentPageIndex, pIdx);
      if (favKeys.has(favKey)) p.classList.add('favorited');

      p.addEventListener('click', () => {
        const added = toggleFavoriteParagraph(book, currentChapterIndex, currentPageIndex, pIdx, text);
        p.classList.toggle('favorited', added);
      });
      body.appendChild(p);
    });
    pageEl.appendChild(body);

    const folio = document.createElement('div');
    folio.className = 'page-folio-footer';
    folio.innerHTML = `
      <span>Página ${currentPageIndex + 1} de ${totalPagesInChapter}</span>
      <span class="swipe-hint">Desliza para pasar · Toca un párrafo para subrayar</span>
    `;
    pageEl.appendChild(folio);

    const hasPrev = currentPageIndex > 0 || currentChapterIndex > 0;
    const hasNext = currentPageIndex < totalPagesInChapter - 1 || currentChapterIndex < currentChapters.length - 1;

    const pager = document.createElement('div');
    pager.className = 'chapter-pager';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'chapter-pager-btn';
    prevBtn.textContent = '← Página anterior';
    prevBtn.disabled = !hasPrev;
    prevBtn.addEventListener('click', () => goPrevPage(book));

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'chapter-pager-btn primary';
    nextBtn.textContent =
      currentPageIndex < totalPagesInChapter - 1
        ? 'Página siguiente →'
        : currentChapterIndex < currentChapters.length - 1
        ? 'Siguiente capítulo →'
        : 'Fin del libro';
    nextBtn.disabled = !hasNext;
    nextBtn.addEventListener('click', () => goNextPage(book));

    pager.appendChild(prevBtn);
    pager.appendChild(nextBtn);
    pageEl.appendChild(pager);

    // Gestos táctiles (swipe) en iPhone
    let touchStartX = 0;
    let touchStartY = 0;
    pageEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    pageEl.addEventListener('touchend', (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && hasNext) {
          goNextPage(book);
        } else if (dx > 0 && hasPrev) {
          goPrevPage(book);
        }
      }
    }, { passive: true });

    stage.appendChild(pageEl);
    chaptersContainer.appendChild(stage);

    if (scrollToPage) {
      const topOffset = document.body.classList.contains('immersive-reading') ? 16 : 68;
      const y = chapterPillsNav.offsetParent
        ? chapterPillsNav.getBoundingClientRect().top + window.scrollY - topOffset
        : 0;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }

    progressBar.style.width = `${pct}%`;
  }

  function goNextPage(book) {
    const totalPagesInChapter = getChapterPagesCount(currentChapters[currentChapterIndex]);
    if (currentPageIndex < totalPagesInChapter - 1) {
      musicPlayer.playPageTurnSound();
      renderPhysicalPage(book, currentChapterIndex, currentPageIndex + 1, 'next', true);
    } else if (currentChapterIndex < currentChapters.length - 1) {
      musicPlayer.playPageTurnSound();
      renderPhysicalPage(book, currentChapterIndex + 1, 0, 'next', true);
    }
  }

  function goPrevPage(book) {
    if (currentPageIndex > 0) {
      musicPlayer.playPageTurnSound();
      renderPhysicalPage(book, currentChapterIndex, currentPageIndex - 1, 'prev', true);
    } else if (currentChapterIndex > 0) {
      musicPlayer.playPageTurnSound();
      const prevChapIdx = currentChapterIndex - 1;
      const prevChapPages = getChapterPagesCount(currentChapters[prevChapIdx]);
      renderPhysicalPage(book, prevChapIdx, prevChapPages - 1, 'prev', true);
    }
  }

  function goHome(pushHash = true) {
    document.body.classList.remove('immersive-reading');
    musicPlayer.stop();
    closeSettings();
    closeModal(switcherModal);
    closeModal(bookmarksModal);
    viewReader.classList.remove('active');
    viewHome.classList.add('active');
    progressTrack.classList.remove('visible');
    progressBar.style.width = '0%';
    renderHomeIndex();

    if (pushHash && window.location.hash) {
      history.pushState({ view: 'home' }, '', '#indice');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // =========================================================
  // NOTAS DECORABLES Y COMPARTIBLES POR LIBRO
  // =========================================================
  function getBookNotesMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookNotes) || '{}');
    } catch {
      return {};
    }
  }

  function saveBookNotesMap(map) {
    localStorage.setItem(STORAGE_KEYS.bookNotes, JSON.stringify(map));
  }

  function getNoteDataForBook(bookId) {
    const entry = getBookNotesMap()[bookId] || {};
    return {
      text: entry.text || '',
      theme: entry.theme || 'royal',
      font: entry.font || 'serif',
      sticker: entry.sticker || '✨',
      updatedAt: entry.updatedAt || 'Tu espacio personal'
    };
  }

  function applyNoteDecorUI(note) {
    if (!notePaperCard) return;
    notePaperCard.setAttribute('data-note-theme', note.theme);
    notePaperCard.setAttribute('data-note-font', note.font);
    if (noteStickerDisplay) noteStickerDisplay.textContent = note.sticker;

    document.querySelectorAll('.note-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.noteTheme === note.theme);
    });
    document.querySelectorAll('.sticker-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sticker === note.sticker);
    });
    document.querySelectorAll('.note-font-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.noteFont === note.font);
    });
  }

  function loadBookNoteUI(book) {
    if (!book || !bookNoteTextarea) return;
    const note = getNoteDataForBook(book.id);
    if (notePaperBook) notePaperBook.textContent = `Libro ${book.number} · ${book.title}`;
    bookNoteTextarea.value = note.text;
    if (noteDateLabel) noteDateLabel.textContent = note.updatedAt;
    if (notesSavedBadge) notesSavedBadge.textContent = note.text.trim() ? 'Guardado' : 'Sin notas aún';
    applyNoteDecorUI(note);
  }

  function persistCurrentNote(partial = {}) {
    const book = books[currentBookIndex];
    if (!book) return;
    const map = getBookNotesMap();
    const prev = getNoteDataForBook(book.id);
    const nowLabel = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
    const next = {
      text: partial.text !== undefined ? partial.text : (bookNoteTextarea ? bookNoteTextarea.value : prev.text),
      theme: partial.theme || prev.theme,
      font: partial.font || prev.font,
      sticker: partial.sticker || prev.sticker,
      updatedAt: `Editado · ${nowLabel}`
    };
    map[book.id] = next;
    saveBookNotesMap(map);
    applyNoteDecorUI(next);
    if (noteDateLabel) noteDateLabel.textContent = next.updatedAt;
    if (notesSavedBadge) notesSavedBadge.textContent = next.text.trim() ? 'Guardado ✓' : 'Sin notas aún';
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const paragraphs = text.split('\n');
    let curY = y;
    let linesDrawn = 0;
    for (const para of paragraphs) {
      const words = para.split(' ');
      let line = '';
      for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, curY);
          curY += lineHeight;
          linesDrawn += 1;
          line = words[i];
          if (linesDrawn >= maxLines) return;
        } else {
          line = test;
        }
      }
      if (line) {
        ctx.fillText(line, x, curY);
        curY += lineHeight;
        linesDrawn += 1;
        if (linesDrawn >= maxLines) return;
      }
    }
  }

  function buildNoteImageBlob(book, note) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    const palettes = {
      royal: ['#2d1457', '#562891', '#f9f3ff', '#f3c86a'],
      parchment: ['#fbf0d9', '#edd8ad', '#342412', '#b88128'],
      rose: ['#4b1535', '#8f2d56', '#fff2f6', '#f6c3d0'],
      emerald: ['#103b31', '#1e6b52', '#eefcf6', '#a7e8cc'],
      midnight: ['#0d1326', '#1f2e57', '#eef4ff', '#f3c86a'],
      ivory: ['#ffffff', '#f5f0ff', '#211c29', '#6c35a7']
    };
    const [c1, c2, fg, accent] = palettes[note.theme] || palettes.royal;

    const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Marco ornamental
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, 984, 1254);

    // Sticker y encabezado
    ctx.font = '84px serif';
    ctx.fillStyle = fg;
    ctx.fillText(note.sticker, 96, 165);

    ctx.font = '700 32px Georgia, serif';
    ctx.fillStyle = accent;
    ctx.fillText(`LIBRO ${book.number} · ${book.title.toUpperCase()}`, 96, 240);

    // Cuerpo de la nota
    const fontFamily = note.font === 'sans' ? 'Arial, sans-serif' : 'Georgia, serif';
    ctx.font = `40px ${fontFamily}`;
    ctx.fillStyle = fg;
    const bodyText = note.text.trim() || 'Mis pensamientos sobre esta historia…';
    wrapCanvasText(ctx, bodyText, 96, 340, 888, 60, 14);

    // Pie de tarjeta
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillStyle = accent;
    ctx.fillText('✦ Los Libros Yomi · Diario de lectura', 96, 1245);

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  }

  async function shareCurrentNoteAsImage() {
    const book = books[currentBookIndex];
    if (!book) return;
    const note = getNoteDataForBook(book.id);
    if (!note.text.trim()) {
      bookNoteTextarea.focus();
      if (notesSavedBadge) notesSavedBadge.textContent = 'Escribe una nota primero';
      return;
    }

    try {
      const blob = await buildNoteImageBlob(book, note);
      const file = new File([blob], `nota-yomi-libro-${book.number}.png`, { type: 'image/png' });
      const shareText = `${note.sticker} Mi nota sobre "${book.title}" (Los Libros Yomi):\n\n${note.text}`;

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Nota · ${book.title}`,
          text: shareText,
          files: [file]
        });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nota-yomi-libro-${book.number}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch {
      // Cancelado por el usuario o no soportado
    }
  }

  async function shareCurrentNoteAsText() {
    const book = books[currentBookIndex];
    if (!book) return;
    const note = getNoteDataForBook(book.id);
    if (!note.text.trim()) {
      bookNoteTextarea.focus();
      if (notesSavedBadge) notesSavedBadge.textContent = 'Escribe una nota primero';
      return;
    }
    const text = `${note.sticker} Nota de "${book.title}" (Los Libros Yomi):\n\n${note.text}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        if (btnShareNoteText) {
          const prev = btnShareNoteText.textContent;
          btnShareNoteText.textContent = '¡Copiado!';
          setTimeout(() => { btnShareNoteText.textContent = prev; }, 1600);
        }
      } else if (navigator.share) {
        await navigator.share({ title: `Nota · ${book.title}`, text });
      }
    } catch {
      // Ignorar
    }
  }

  // =========================================================
  // MODALES Y POPOVER
  // =========================================================
  function openModal(modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function closeSettings() {
    settingsPopover.classList.remove('open');
    settingsPopover.setAttribute('aria-hidden', 'true');
  }

  function escapeHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================
  // EVENTOS
  // =========================================================
  btnThemeHome.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  if (btnSongToggle) btnSongToggle.addEventListener('click', () => musicPlayer.toggle());
  if (btnMusicTop) btnMusicTop.addEventListener('click', () => musicPlayer.toggle());

  // Eventos de notas decorables y compartir
  if (btnNotesTop && bookNotesSection) {
    btnNotesTop.addEventListener('click', () => {
      const y = bookNotesSection.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      setTimeout(() => bookNoteTextarea && bookNoteTextarea.focus(), 350);
    });
  }

  if (bookNoteTextarea) {
    bookNoteTextarea.addEventListener('input', () => {
      persistCurrentNote({ text: bookNoteTextarea.value });
    });
  }

  document.querySelectorAll('.note-swatch').forEach((btn) => {
    btn.addEventListener('click', () => persistCurrentNote({ theme: btn.dataset.noteTheme }));
  });

  document.querySelectorAll('.sticker-btn').forEach((btn) => {
    btn.addEventListener('click', () => persistCurrentNote({ sticker: btn.dataset.sticker }));
  });

  document.querySelectorAll('.note-font-btn').forEach((btn) => {
    btn.addEventListener('click', () => persistCurrentNote({ font: btn.dataset.noteFont }));
  });

  if (btnShareNoteImage) btnShareNoteImage.addEventListener('click', shareCurrentNoteAsImage);
  if (btnShareNoteText) btnShareNoteText.addEventListener('click', shareCurrentNoteAsText);

  // Modo inmersivo
  if (btnImmersiveTop) {
    btnImmersiveTop.addEventListener('click', () => {
      closeSettings();
      document.body.classList.add('immersive-reading');
    });
  }
  if (btnExitImmersive) {
    btnExitImmersive.addEventListener('click', () => {
      document.body.classList.remove('immersive-reading');
    });
  }

  // Filtros biblioteca
  if (libraryFilters) {
    libraryFilters.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeLibraryFilter = chip.dataset.filter || 'all';
        libraryFilters.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderHomeIndex();
      });
    });
  }

  // Offline
  if (btnOfflineDownload) {
    btnOfflineDownload.addEventListener('click', cacheAllBooksOffline);
  }

  // Carta de regalo
  function closeGiftLetter() {
    localStorage.setItem(STORAGE_KEYS.letterSeen, '1');
    closeModal(giftLetterModal);
  }
  if (btnOpenGiftLetter) btnOpenGiftLetter.addEventListener('click', () => openModal(giftLetterModal));
  if (btnCloseGiftLetter) btnCloseGiftLetter.addEventListener('click', closeGiftLetter);
  if (btnEnterLibrary) btnEnterLibrary.addEventListener('click', closeGiftLetter);
  if (giftLetterModal) {
    giftLetterModal.addEventListener('click', (e) => {
      if (e.target === giftLetterModal) closeGiftLetter();
    });
  }

  // Separadores y frases favoritas
  if (tabBookmarks) tabBookmarks.addEventListener('click', () => setModalTab('bookmarks'));
  if (tabFavorites) tabFavorites.addEventListener('click', () => setModalTab('favorites'));

  if (btnSaveBookmark) {
    btnSaveBookmark.addEventListener('click', () => {
      setModalTab('bookmarks');
      bookmarkCreateBox.style.display = 'block';
      bookmarkNoteInput.value = '';
      openModal(bookmarksModal);
    });
  }

  if (btnConfirmBookmark) {
    btnConfirmBookmark.addEventListener('click', () => {
      saveBookmarkForCurrentPage(bookmarkNoteInput.value);
      bookmarkNoteInput.value = '';
      renderModalTabContent();
      closeModal(bookmarksModal);
    });
  }

  if (btnGoBookmark) {
    btnGoBookmark.addEventListener('click', () => {
      const book = books[currentBookIndex];
      if (!book) return;
      const bm = getBookmarksMap()[book.id];
      if (bm) {
        musicPlayer.playPageTurnSound();
        renderPhysicalPage(book, bm.chapterIndex, bm.pageIndex, 'next', true);
      }
    });
  }

  if (btnOpenBookmarksHome) {
    btnOpenBookmarksHome.addEventListener('click', () => {
      bookmarkCreateBox.style.display = 'none';
      setModalTab('bookmarks');
      openModal(bookmarksModal);
    });
  }

  if (btnBookmarkTop) {
    btnBookmarkTop.addEventListener('click', () => {
      setModalTab('bookmarks');
      bookmarkCreateBox.style.display = 'block';
      bookmarkNoteInput.value = '';
      openModal(bookmarksModal);
    });
  }

  if (btnCloseBookmarks) btnCloseBookmarks.addEventListener('click', () => closeModal(bookmarksModal));
  bookmarksModal.addEventListener('click', (e) => {
    if (e.target === bookmarksModal) closeModal(bookmarksModal);
  });

  // Ajustes Aa
  btnOpenSettings.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = settingsPopover.classList.contains('open');
    if (isOpen) {
      closeSettings();
    } else {
      settingsPopover.classList.add('open');
      settingsPopover.setAttribute('aria-hidden', 'false');
    }
  });

  document.addEventListener('click', (e) => {
    if (
      settingsPopover.classList.contains('open') &&
      !settingsPopover.contains(e.target) &&
      e.target !== btnOpenSettings
    ) {
      closeSettings();
    }
  });

  document.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyFontSize(btn.dataset.size));
  });

  document.querySelectorAll('.theme-pill').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice));
  });

  document.querySelectorAll('[data-font-choice]').forEach((btn) => {
    btn.addEventListener('click', () => applyReadingFont(btn.dataset.fontChoice));
  });

  document.querySelectorAll('[data-leading-choice]').forEach((btn) => {
    btn.addEventListener('click', () => applyReadingLeading(btn.dataset.leadingChoice));
  });

  if (btnTogglePageSound) {
    btnTogglePageSound.addEventListener('click', () => applyPageSound(!pageSoundEnabled));
  }

  btnBackIndex.addEventListener('click', () => goHome());
  btnBackHomeBottom.addEventListener('click', () => goHome());

  btnPrevBook.addEventListener('click', () => {
    if (currentBookIndex > 0) openBook(currentBookIndex - 1, true, true);
  });

  btnNextBook.addEventListener('click', () => {
    if (currentBookIndex < books.length - 1) openBook(currentBookIndex + 1, true, true);
  });

  btnOpenSwitcher.addEventListener('click', () => {
    closeSettings();
    renderSwitcherList();
    openModal(switcherModal);
  });

  btnCloseSwitcher.addEventListener('click', () => closeModal(switcherModal));
  btnSwitcherToIndex.addEventListener('click', () => goHome());

  switcherModal.addEventListener('click', (e) => {
    if (e.target === switcherModal) closeModal(switcherModal);
  });

  [btnOpenSafariTop, btnOpenSafariModal].forEach((btn) => {
    if (btn) btn.addEventListener('click', () => openModal(safariModal));
  });
  btnCloseSafari.addEventListener('click', () => closeModal(safariModal));
  btnSafariOk.addEventListener('click', () => closeModal(safariModal));
  safariModal.addEventListener('click', (e) => {
    if (e.target === safariModal) closeModal(safariModal);
  });

  if (btnDismissBanner) {
    btnDismissBanner.addEventListener('click', () => {
      safariBanner.style.display = 'none';
      localStorage.setItem(STORAGE_KEYS.bannerDismissed, '1');
    });
  }

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '');
    const idx = books.findIndex((b) => b.id === hash);
    if (idx !== -1) {
      openBook(idx, false, false);
    } else {
      goHome(false);
    }
  }

  window.addEventListener('popstate', syncFromHash);

  // Registrar Service Worker para modo offline
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Inicializar
  initPreferences();
  renderHomeIndex();
  syncFromHash();

  // Mostrar carta de regalo la primera vez que abre la portada
  if (!localStorage.getItem(STORAGE_KEYS.letterSeen) && !window.location.hash && giftLetterModal) {
    openModal(giftLetterModal);
  }
})();
