import { generateSudoku } from './sudoku.js';
import { generateWordSearch, parseCustomWords } from './wordsearch.js';
import { DEVICE_PROFILES, downloadPuzzlePdf } from './pdf-export.js';

const state = {
  puzzleType: 'sudoku',        // 'sudoku' | 'wordsearch'
  deviceId: 'rm-paper-pro',
  difficulty: 'medium',        // 'easy' | 'medium' | 'hard'
  themeKey: 'cozy_cabin',
  allowBackwards: false,
  showSolution: false,
  showMarginGuide: true,
  foundWords: new Set(),
  currentData: null,
};

// DOM References
const el = {
  typeBtns: document.querySelectorAll('[data-type]'),
  diffBtns: document.querySelectorAll('[data-diff]'),
  deviceSelect: document.getElementById('device-select'),
  deviceSpecHint: document.getElementById('device-spec-hint'),
  sudokuControls: document.getElementById('sudoku-controls'),
  wordsearchControls: document.getElementById('wordsearch-controls'),
  themeSelect: document.getElementById('theme-select'),
  wsGridHint: document.getElementById('ws-grid-hint'),
  customPanel: document.getElementById('custom-words-panel'),
  customTitleInput: document.getElementById('custom-title-input'),
  customWordsInput: document.getElementById('custom-words-input'),
  customWordsStatus: document.getElementById('custom-words-status'),
  noBackwardsToggle: document.getElementById('no-backwards-toggle'),
  btnDownload: document.getElementById('btn-download-pdf'),
  btnRegenerate: document.getElementById('btn-regenerate'),
  btnPrint: document.getElementById('btn-print'),
  btnMarginGuide: document.getElementById('btn-margin-guide'),
  btnToggleSolution: document.getElementById('btn-toggle-solution'),
  previewDeviceChip: document.getElementById('preview-device-chip'),
  previewPageChip: document.getElementById('preview-page-chip'),
  deviceFrame: document.getElementById('device-frame'),
  sheetInner: document.getElementById('sheet-inner'),
  upsellCopy: document.getElementById('upsell-copy'),
  upsellCta: document.getElementById('upsell-cta'),
  toast: document.getElementById('toast'),
};

let toastTimer = null;

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.remove('is-visible');
  }, 4200);
}

function rgbCss(rgb) {
  return `rgb(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)})`;
}

function getProfile() {
  return DEVICE_PROFILES[state.deviceId] || DEVICE_PROFILES['rm-paper-pro'];
}

function updateCustomWordStatus() {
  const profile = getProfile();
  const maxLen = profile.gridSizeWS;
  const maxWords = maxLen >= 15 ? 15 : 12;
  const { valid, skipped } = parseCustomWords(el.customWordsInput.value, maxLen, maxWords);

  if (valid.length < 3) {
    el.customWordsStatus.textContent = `Enter at least 3 valid words (3–${maxLen} letters, A–Z). Currently: ${valid.length}.`;
  } else if (skipped.length > 0) {
    el.customWordsStatus.textContent = `${valid.length} words ready · ${skipped.length} skipped (too short/long for ${maxLen}×${maxLen}).`;
  } else {
    el.customWordsStatus.textContent = `${valid.length} words ready for ${maxLen}×${maxLen} grid.`;
  }
  return valid;
}

function regeneratePuzzle() {
  const profile = getProfile();
  state.foundWords.clear();

  if (state.puzzleType === 'sudoku') {
    state.currentData = generateSudoku(state.difficulty);
  } else {
    const size = profile.gridSizeWS;
    const customWords = state.themeKey === 'custom' ? updateCustomWordStatus() : [];
    state.currentData = generateWordSearch({
      size,
      themeKey: state.themeKey,
      customTitle: el.customTitleInput.value,
      customWords,
      allowBackwards: state.allowBackwards,
    });
  }

  renderAll();
}

function updateContextualUpsell() {
  const profile = getProfile();
  if (profile.category === 'eink') {
    el.upsellCopy.innerHTML =
      'Like the hyperlinked E-Ink layout? Get <strong>100 ready-to-solve puzzles</strong> (60 Sudoku + 40 Word Search) sized for all 4 E-Ink tablets.';
    el.upsellCta.textContent = 'Explore The Ultimate E-Ink Puzzle Book ($12.99) →';
    el.upsellCta.href = 'https://lrsberg.gumroad.com/l/eink-puzzle-book';
    el.upsellCta.target = '_blank';
  } else if (state.themeKey === 'retro_60s_70s' && state.puzzleType === 'wordsearch') {
    el.upsellCopy.innerHTML =
      'Enjoying the retro Large Print vibe? Get <strong>80 themed 1960s &amp; 1970s puzzles</strong> (1,200 words) in Paperback or Printable PDF.';
    el.upsellCta.textContent = 'See Nostalgic 1960s & 1970s Book →';
    el.upsellCta.href = '#catalog';
    el.upsellCta.removeAttribute('target');
  } else {
    el.upsellCopy.innerHTML =
      'Want <strong>80 themed Large Print Word Searches</strong> ready to print or enjoy in Paperback? Explore the Cozy Cabin &amp; 1960s–70s books.';
    el.upsellCta.textContent = 'Browse Large Print Books →';
    el.upsellCta.href = '#catalog';
    el.upsellCta.removeAttribute('target');
  }
}

function renderSheetPreview() {
  const profile = getProfile();
  const data = state.currentData;
  const isEink = profile.category === 'eink';
  const isSol = state.showSolution;

  // Frame styling & true physical aspect ratio
  el.deviceFrame.style.aspectRatio = `${profile.widthIn} / ${profile.heightIn}`;
  el.deviceFrame.style.setProperty('--sheet-accent', rgbCss(profile.accent));
  el.deviceFrame.style.setProperty('--sheet-soft', rgbCss(profile.softBg));
  el.deviceFrame.style.setProperty('--sheet-sol-bg', rgbCss(profile.solHighlight));

  el.deviceFrame.classList.toggle('is-eink', isEink);
  el.deviceFrame.classList.toggle('is-print', !isEink);
  el.deviceFrame.classList.toggle('is-compact', profile.compact);
  el.deviceFrame.classList.toggle('show-margin-guide', isEink && state.showMarginGuide);

  el.btnMarginGuide.hidden = !isEink;
  el.btnMarginGuide.classList.toggle('is-active', state.showMarginGuide);
  el.btnToggleSolution.classList.toggle('is-active', isSol);
  el.btnToggleSolution.textContent = isSol ? 'Show Puzzle' : 'Show Solution';

  el.previewDeviceChip.textContent = `${profile.shortName} · ${profile.widthIn}"×${profile.heightIn}"`;
  el.previewPageChip.textContent = isSol ? 'Page 2 of 2 · Solution' : 'Page 1 of 2 · Puzzle';

  // Top Header Bar inside sheet
  const topBarHtml = isEink
    ? `
      <div class="sheet-topbar">
        <div class="sheet-pill-left">${profile.compact ? 'Lookout Publishing' : `Lookout Publishing · ${profile.shortName}`}</div>
        <button type="button" class="sheet-jump-btn" id="sheet-jump-btn" title="Interactive jump preview (real PDF hyperlink in export)">
          ${isSol ? '← Puzzle' : 'Solution →'}
        </button>
      </div>
    `
    : `
      <div class="sheet-print-header">
        <span>Lookout Publishing · Large Print</span>
        <span>${isSol ? 'Solution' : 'Lars Berg'}</span>
      </div>
    `;

  let bodyHtml = '';

  if (data.type === 'sudoku') {
    const title = isSol
      ? `Sudoku #${data.serial} — Solution`
      : `Sudoku #${data.serial} — ${data.difficultyLabel}`;
    const subtitle = isSol
      ? 'Verified unique solution · Highlighted cells show solved digits'
      : `Unique solution verified · ${data.clues} given clues`;

    let cellsHtml = '';
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = isSol ? data.solution[r][c] : data.puzzle[r][c];
        const isGiven = data.puzzle[r][c] !== 0;
        const classes = ['sudoku-cell'];
        if (c === 2 || c === 5) classes.push('box-right');
        if (r === 2 || r === 5) classes.push('box-bottom');
        if (isSol && !isGiven) classes.push('is-solved');
        cellsHtml += `<div class="${classes.join(' ')}">${val || ''}</div>`;
      }
    }

    bodyHtml = `
      <div class="sheet-title-block">
        <h3 class="sheet-title">${title}</h3>
        <p class="sheet-subtitle">${subtitle}</p>
      </div>
      <div class="sudoku-board" aria-label="${title}">${cellsHtml}</div>
    `;
  } else {
    const title = isSol ? `${data.title} — Solution` : data.title;
    const subtitle = data.allowBackwards
      ? `${data.size}×${data.size} Grid · All directions`
      : `${data.size}×${data.size} Grid · No backwards words`;

    let gridHtml = '';
    for (let r = 0; r < data.size; r++) {
      for (let c = 0; c < data.size; c++) {
        const isHit = isSol && data.solutionCells.has(`${r},${c}`);
        const cls = isSol ? (isHit ? 'ws-cell is-hit' : 'ws-cell is-dim') : 'ws-cell';
        gridHtml += `<div class="${cls}">${data.grid[r][c]}</div>`;
      }
    }

    const wordsHtml = data.words
      .map((w) => {
        const foundCls = state.foundWords.has(w) ? ' is-found' : '';
        return `<span class="ws-word${foundCls}" data-word="${w}" title="Click to cross off">${w}</span>`;
      })
      .join('');

    bodyHtml = `
      <div class="sheet-title-block">
        <h3 class="sheet-title">${title}</h3>
        <p class="sheet-subtitle">${subtitle}</p>
      </div>
      <div class="ws-container">
        <div class="ws-grid size-${data.size}" style="grid-template-columns: repeat(${data.size}, 1fr); grid-template-rows: repeat(${data.size}, 1fr);" aria-label="${title}">
          ${gridHtml}
        </div>
        <div class="ws-wordlist">${wordsHtml}</div>
      </div>
    `;
  }

  const footerText = isEink
    ? '100 Hyperlinked Puzzles → lrsberg.gumroad.com/l/eink-puzzle-book'
    : 'More Large Print Books by Lars Berg → lrsberg.gumroad.com';

  el.sheetInner.innerHTML = `
    ${topBarHtml}
    ${bodyHtml}
    <div class="sheet-footer">${footerText}</div>
  `;

  // Wire interactive jump button inside E-Ink sheet preview
  const jumpBtn = document.getElementById('sheet-jump-btn');
  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      state.showSolution = !state.showSolution;
      renderSheetPreview();
    });
  }

  // Allow clicking words in preview to strike them off interactively
  el.sheetInner.querySelectorAll('.ws-word').forEach((wordEl) => {
    wordEl.addEventListener('click', () => {
      const w = wordEl.dataset.word;
      if (state.foundWords.has(w)) state.foundWords.delete(w);
      else state.foundWords.add(w);
      wordEl.classList.toggle('is-found');
    });
  });
}

function renderControlsState() {
  const profile = getProfile();
  el.deviceSpecHint.textContent = `${profile.widthIn}" × ${profile.heightIn}"`;

  const isSudoku = state.puzzleType === 'sudoku';
  el.sudokuControls.hidden = !isSudoku;
  el.wordsearchControls.hidden = isSudoku;

  el.typeBtns.forEach((btn) => {
    const active = btn.dataset.type === state.puzzleType;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  el.diffBtns.forEach((btn) => {
    const active = btn.dataset.diff === state.difficulty;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });

  const wsSize = profile.gridSizeWS;
  const wsCount = wsSize >= 15 ? 15 : 12;
  el.wsGridHint.textContent = `${wsSize}×${wsSize} · ${wsCount} words`;
  el.customPanel.hidden = state.themeKey !== 'custom';
  if (state.themeKey === 'custom') {
    updateCustomWordStatus();
  }
}

function renderAll() {
  renderControlsState();
  updateContextualUpsell();
  renderSheetPreview();
}

// ==========================================================================
// Event Listeners
// ==========================================================================

el.typeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (state.puzzleType === btn.dataset.type) return;
    state.puzzleType = btn.dataset.type;
    state.showSolution = false;
    regeneratePuzzle();
  });
});

el.diffBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.difficulty = btn.dataset.diff;
    state.showSolution = false;
    regeneratePuzzle();
  });
});

el.deviceSelect.addEventListener('change', () => {
  const prevSize = getProfile().gridSizeWS;
  state.deviceId = el.deviceSelect.value;
  const nextSize = getProfile().gridSizeWS;
  if (state.puzzleType === 'wordsearch' && prevSize !== nextSize) {
    state.showSolution = false;
    regeneratePuzzle();
  } else {
    renderAll();
  }
});

el.themeSelect.addEventListener('change', () => {
  state.themeKey = el.themeSelect.value;
  state.showSolution = false;
  regeneratePuzzle();
});

el.noBackwardsToggle.addEventListener('change', () => {
  state.allowBackwards = !el.noBackwardsToggle.checked;
  state.showSolution = false;
  regeneratePuzzle();
});

let customDebounce = null;
function onCustomInput() {
  updateCustomWordStatus();
  clearTimeout(customDebounce);
  customDebounce = setTimeout(() => {
    if (state.puzzleType === 'wordsearch' && state.themeKey === 'custom') {
      regeneratePuzzle();
    }
  }, 350);
}

el.customTitleInput.addEventListener('input', onCustomInput);
el.customWordsInput.addEventListener('input', onCustomInput);

el.btnRegenerate.addEventListener('click', () => {
  state.showSolution = false;
  regeneratePuzzle();
  showToast('Fresh puzzle generated.');
});

el.btnToggleSolution.addEventListener('click', () => {
  state.showSolution = !state.showSolution;
  renderSheetPreview();
});

el.btnMarginGuide.addEventListener('click', () => {
  state.showMarginGuide = !state.showMarginGuide;
  renderSheetPreview();
});

el.btnPrint.addEventListener('click', () => {
  window.print();
});

el.btnDownload.addEventListener('click', () => {
  try {
    const filename = downloadPuzzlePdf(state.currentData, state.deviceId);
    const profile = getProfile();
    if (profile.category === 'eink') {
      showToast(`Saved ${filename} — drop into reMarkable or Send to Kindle for clickable Solution jumps.`);
    } else {
      showToast(`Saved ${filename} — ready to print (Page 1: Puzzle, Page 2: Solution).`);
    }
  } catch (err) {
    console.error(err);
    showToast('Could not generate PDF. Please try regenerating the puzzle.');
  }
});

// Initialize on load
regeneratePuzzle();
