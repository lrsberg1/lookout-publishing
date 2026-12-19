/**
 * Lookout Publishing — Zero-Dependency Vector PDF 1.4 Generator
 * Generates crisp, device-accurate 2-page PDFs (Page 1: Puzzle, Page 2: Solution)
 * with real PDF internal link annotations for E-Ink tablets and clean print layouts.
 */

const INCH = 72;

export const DEVICE_PROFILES = {
  'rm-paper-pro': {
    id: 'rm-paper-pro',
    name: 'reMarkable Paper Pro (11.8")',
    shortName: 'Paper Pro 11.8"',
    category: 'eink',
    widthIn: 7.1,
    heightIn: 9.4,
    compact: false,
    leftMarginRatio: 0.115,
    rightMarginRatio: 0.055,
    accent: [0.173, 0.290, 0.243],      // #2C4A3E
    softBg: [0.910, 0.937, 0.918],      // #E8EFEA
    solHighlight: [0.804, 0.878, 0.835], // #CDE0D5
    solInk: [0.173, 0.290, 0.243],
    gridSizeWS: 12,
    upsellUrl: 'https://lrsberg.gumroad.com/l/eink-puzzle-book',
    upsellLabel: 'Get 100 Hyperlinked E-Ink Puzzles -> lrsberg.gumroad.com/l/eink-puzzle-book',
  },
  'rm-move': {
    id: 'rm-move',
    name: 'reMarkable Paper Pro Move (7.3")',
    shortName: 'Paper Pro Move 7.3"',
    category: 'eink',
    widthIn: 3.6,
    heightIn: 6.4,
    compact: true,
    leftMarginRatio: 0.115,
    rightMarginRatio: 0.055,
    accent: [0.173, 0.290, 0.243],
    softBg: [0.910, 0.937, 0.918],
    solHighlight: [0.804, 0.878, 0.835],
    solInk: [0.173, 0.290, 0.243],
    gridSizeWS: 12,
    upsellUrl: 'https://lrsberg.gumroad.com/l/eink-puzzle-book',
    upsellLabel: '100 Hyperlinked Puzzles -> lrsberg.gumroad.com/l/eink-puzzle-book',
  },
  'rm-2': {
    id: 'rm-2',
    name: 'reMarkable 2 / Paper Pure (10.3")',
    shortName: 'reMarkable 2 10.3"',
    category: 'eink',
    widthIn: 6.2,
    heightIn: 8.2,
    compact: false,
    leftMarginRatio: 0.115,
    rightMarginRatio: 0.055,
    accent: [0.133, 0.133, 0.133],      // #222222
    softBg: [0.918, 0.918, 0.918],      // #EAEAEA
    solHighlight: [0.831, 0.831, 0.831], // #D4D4D4
    solInk: [0.22, 0.22, 0.22],
    gridSizeWS: 12,
    upsellUrl: 'https://lrsberg.gumroad.com/l/eink-puzzle-book',
    upsellLabel: 'Get 100 Hyperlinked E-Ink Puzzles -> lrsberg.gumroad.com/l/eink-puzzle-book',
  },
  'kindle-scribe': {
    id: 'kindle-scribe',
    name: 'Kindle Scribe (10.2")',
    shortName: 'Kindle Scribe 10.2"',
    category: 'eink',
    widthIn: 6.1,
    heightIn: 8.1,
    compact: false,
    leftMarginRatio: 0.115,
    rightMarginRatio: 0.055,
    accent: [0.133, 0.133, 0.133],
    softBg: [0.918, 0.918, 0.918],
    solHighlight: [0.831, 0.831, 0.831],
    solInk: [0.22, 0.22, 0.22],
    gridSizeWS: 12,
    upsellUrl: 'https://lrsberg.gumroad.com/l/eink-puzzle-book',
    upsellLabel: 'Get 100 Hyperlinked E-Ink Puzzles -> lrsberg.gumroad.com/l/eink-puzzle-book',
  },
  'us-letter': {
    id: 'us-letter',
    name: 'Large Print — US Letter (8.5" x 11")',
    shortName: 'US Letter Print',
    category: 'print',
    widthIn: 8.5,
    heightIn: 11.0,
    compact: false,
    leftMarginRatio: 0.078,
    rightMarginRatio: 0.078,
    accent: [0.12, 0.14, 0.13],
    softBg: [0.93, 0.93, 0.93],
    solHighlight: [0.84, 0.84, 0.84],
    solInk: [0.12, 0.14, 0.13],
    gridSizeWS: 15,
    upsellUrl: 'https://lrsberg.gumroad.com',
    upsellLabel: 'More Large Print Books by Lars Berg -> lrsberg.gumroad.com',
  },
  'a4': {
    id: 'a4',
    name: 'Large Print — A4 (210 x 297 mm)',
    shortName: 'A4 Print',
    category: 'print',
    widthIn: 8.27,
    heightIn: 11.69,
    compact: false,
    leftMarginRatio: 0.078,
    rightMarginRatio: 0.078,
    accent: [0.12, 0.14, 0.13],
    softBg: [0.93, 0.93, 0.93],
    solHighlight: [0.84, 0.84, 0.84],
    solInk: [0.12, 0.14, 0.13],
    gridSizeWS: 15,
    upsellUrl: 'https://lrsberg.gumroad.com',
    upsellLabel: 'More Large Print Books by Lars Berg -> lrsberg.gumroad.com',
  },
};

// Approximate Helvetica & Helvetica-Bold glyph widths (in 1/1000 em) for exact centering
const HELV_WIDTHS = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556, '8': 556, '9': 556,
  ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015,
  'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778, 'H': 722, 'I': 278,
  'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778, 'P': 667, 'Q': 778, 'R': 722,
  'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944, 'X': 667, 'Y': 667, 'Z': 611,
  'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556, 'h': 556, 'i': 222,
  'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556, 'p': 556, 'q': 556, 'r': 333,
  's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722, 'x': 500, 'y': 500, 'z': 500,
};

function sanitizeAscii(text) {
  return String(text)
    .replace(/—/g, ' - ')
    .replace(/–/g, '-')
    .replace(/•/g, '|')
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/[^\x20-\x7E]/g, '');
}

function pdfEscape(text) {
  return sanitizeAscii(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function measureText(text, fontSize, isBold = false) {
  const clean = sanitizeAscii(text);
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const base = HELV_WIDTHS[ch] || 556;
    total += isBold ? base * 1.03 : base;
  }
  return (total / 1000) * fontSize;
}

function fmt(n) {
  return Number(n).toFixed(2);
}

function rgbFill(rgb) {
  return `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg`;
}

function rgbStroke(rgb) {
  return `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG`;
}

function drawRoundedRectPath(x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  const k = rr * 0.5523;
  return [
    `${fmt(x + rr)} ${fmt(y)} m`,
    `${fmt(x + w - rr)} ${fmt(y)} l`,
    `${fmt(x + w - rr + k)} ${fmt(y)} ${fmt(x + w)} ${fmt(y + rr - k)} ${fmt(x + w)} ${fmt(y + rr)} c`,
    `${fmt(x + w)} ${fmt(y + h - rr)} l`,
    `${fmt(x + w)} ${fmt(y + h - rr + k)} ${fmt(x + w - rr + k)} ${fmt(y + h)} ${fmt(x + w - rr)} ${fmt(y + h)} c`,
    `${fmt(x + rr)} ${fmt(y + h)} l`,
    `${fmt(x + rr - k)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - rr + k)} ${fmt(x)} ${fmt(y + h - rr)} c`,
    `${fmt(x)} ${fmt(y + rr)} l`,
    `${fmt(x)} ${fmt(y + rr - k)} ${fmt(x + rr - k)} ${fmt(y)} ${fmt(x + rr)} ${fmt(y)} c`,
    'h',
  ].join('\n');
}

function createPageBuilder(w, h) {
  const ops = [];
  const annots = [];

  return {
    ops,
    annots,
    rect(x, y, rw, rh, { fill = null, stroke = null, lineWidth = 1, radius = 0 } = {}) {
      ops.push('q');
      if (fill) ops.push(rgbFill(fill));
      if (stroke) {
        ops.push(rgbStroke(stroke));
        ops.push(`${fmt(lineWidth)} w`);
      }
      if (radius > 0) {
        ops.push(drawRoundedRectPath(x, y, rw, rh, radius));
      } else {
        ops.push(`${fmt(x)} ${fmt(y)} ${fmt(rw)} ${fmt(rh)} re`);
      }
      if (fill && stroke) ops.push('B');
      else if (fill) ops.push('f');
      else if (stroke) ops.push('S');
      ops.push('Q');
    },
    line(x1, y1, x2, y2, stroke = [0, 0, 0], lineWidth = 1) {
      ops.push('q');
      ops.push(rgbStroke(stroke));
      ops.push(`${fmt(lineWidth)} w`);
      ops.push(`${fmt(x1)} ${fmt(y1)} m ${fmt(x2)} ${fmt(y2)} l S`);
      ops.push('Q');
    },
    text(str, x, y, { fontSize = 11, bold = false, color = [0, 0, 0], align = 'left' } = {}) {
      const clean = sanitizeAscii(str);
      const tw = measureText(clean, fontSize, bold);
      let tx = x;
      if (align === 'center') tx = x - tw / 2;
      else if (align === 'right') tx = x - tw;
      const fontKey = bold ? '/F2' : '/F1';
      ops.push('BT');
      ops.push(rgbFill(color));
      ops.push(`${fontKey} ${fmt(fontSize)} Tf`);
      ops.push(`1 0 0 1 ${fmt(tx)} ${fmt(y)} Tm`);
      ops.push(`(${pdfEscape(clean)}) Tj`);
      ops.push('ET');
    },
    button(x, y, bw, bh, label, { bg, fg, border = null, fontSize = 9, targetPage = null, uri = null } = {}) {
      this.rect(x, y, bw, bh, { fill: bg, stroke: border, lineWidth: 0.7, radius: 3 });
      this.text(label, x + bw / 2, y + bh / 2 - fontSize * 0.34, {
        fontSize,
        bold: true,
        color: fg,
        align: 'center',
      });
      if (targetPage !== null) {
        annots.push({ type: 'page', rect: [x, y, x + bw, y + bh], targetPage });
      } else if (uri) {
        annots.push({ type: 'uri', rect: [x, y, x + bw, y + bh], uri });
      }
    },
    addUriRect(x, y, rw, rh, uri) {
      annots.push({ type: 'uri', rect: [x, y, x + rw, y + rh], uri });
    },
    toStream() {
      return ops.join('\n');
    },
  };
}

function drawHeaderBar(page, profile, w, h, leftM, rightM, isSolutionPage) {
  const usableW = w - leftM - rightM;
  const compact = profile.compact;
  const isEink = profile.category === 'eink';
  const navH = compact ? 0.27 * INCH : 0.32 * INCH;
  const navY = h - (compact ? 0.38 * INCH : 0.48 * INCH);

  if (isEink) {
    // Authentic Lookout Publishing E-Ink top bar with real clickable Solution <-> Puzzle jump
    const badgeW = usableW * 0.60;
    const btnW = usableW * 0.36;
    const gap = usableW - badgeW - btnW;

    page.rect(leftM, navY, badgeW, navH, {
      fill: profile.softBg,
      stroke: [0.75, 0.75, 0.75],
      lineWidth: 0.6,
      radius: 3,
    });
    page.text(
      compact ? 'Lookout Publishing' : `Lookout Publishing  |  ${profile.shortName}`,
      leftM + badgeW / 2,
      navY + navH / 2 - (compact ? 6.8 : 8.5) * 0.34,
      { fontSize: compact ? 6.8 : 8.5, bold: true, color: [0.15, 0.15, 0.15], align: 'center' }
    );

    const btnLabel = isSolutionPage
      ? (compact ? '<- Puzzle' : '<- Back to Puzzle')
      : (compact ? 'Solution ->' : 'Solution ->');

    page.button(leftM + badgeW + gap, navY, btnW, navH, btnLabel, {
      bg: profile.accent,
      fg: [1, 1, 1],
      fontSize: compact ? 7.0 : 8.5,
      targetPage: isSolutionPage ? 0 : 1,
    });

    return navY - (compact ? 0.16 * INCH : 0.22 * INCH);
  } else {
    // Clean editorial Large Print book header
    const headerY = h - 0.55 * INCH;
    page.text('LOOKOUT PUBLISHING  |  FREE LARGE PRINT SAMPLE', leftM, headerY, {
      fontSize: 8.5,
      bold: true,
      color: [0.42, 0.42, 0.42],
      align: 'left',
    });
    page.text(isSolutionPage ? 'SOLUTION' : 'LARS BERG', w - rightM, headerY, {
      fontSize: 8.5,
      bold: true,
      color: [0.42, 0.42, 0.42],
      align: 'right',
    });
    page.line(leftM, headerY - 8, w - rightM, headerY - 8, [0.78, 0.78, 0.78], 0.7);
    return headerY - 22;
  }
}

function drawFooter(page, profile, w, leftM, rightM) {
  const usableW = w - leftM - rightM;
  const cx = leftM + usableW / 2;
  const compact = profile.compact;
  const footY = compact ? 0.22 * INCH : 0.30 * INCH;
  const fs = compact ? 6.2 : 8.2;

  page.line(leftM, footY + (compact ? 12 : 15), w - rightM, footY + (compact ? 12 : 15), [0.85, 0.85, 0.85], 0.5);
  page.text(profile.upsellLabel, cx, footY, {
    fontSize: fs,
    bold: false,
    color: [0.35, 0.35, 0.35],
    align: 'center',
  });
  page.addUriRect(leftM, footY - 4, usableW, fs + 10, profile.upsellUrl);
}

function renderSudokuPages(data, profile) {
  const w = profile.widthIn * INCH;
  const h = profile.heightIn * INCH;
  const leftM = w * profile.leftMarginRatio;
  const rightM = w * profile.rightMarginRatio;
  const usableW = w - leftM - rightM;
  const cx = leftM + usableW / 2;
  const compact = profile.compact;

  const pages = [false, true].map((isSolution) => {
    const page = createPageBuilder(w, h);
    const topY = drawHeaderBar(page, profile, w, h, leftM, rightM, isSolution);

    const titleFs = compact ? 12 : (profile.category === 'print' ? 20 : 16);
    const subtitleFs = compact ? 7.5 : (profile.category === 'print' ? 11 : 9.5);
    const titleText = isSolution
      ? `Sudoku #${data.serial} - Solution`
      : `Sudoku #${data.serial} - ${data.difficultyLabel}`;

    page.text(titleText, cx, topY - titleFs * 0.9, {
      fontSize: titleFs,
      bold: true,
      color: [0.08, 0.08, 0.08],
      align: 'center',
    });

    page.text(
      isSolution
        ? 'Verified unique solution  |  Highlighted numbers show solved cells'
        : `Unique solution verified  |  ${data.clues} given clues`,
      cx,
      topY - titleFs * 1.9,
      { fontSize: subtitleFs, bold: false, color: [0.40, 0.40, 0.40], align: 'center' }
    );

    const gridTopLimit = topY - (compact ? 0.52 * INCH : 0.74 * INCH);
    const bottomReserve = compact ? 0.52 * INCH : 0.72 * INCH;
    const availH = gridTopLimit - bottomReserve;
    const gridSide = Math.min(usableW * 0.96, availH * 0.94);
    const cell = gridSide / 9;
    const gx = cx - gridSide / 2;
    const gy = bottomReserve + (availH - gridSide) / 2;

    // If solution page, tint solved cells
    if (isSolution) {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (data.puzzle[r][c] === 0) {
            page.rect(gx + c * cell, gy + (8 - r) * cell, cell, cell, {
              fill: profile.solHighlight,
            });
          }
        }
      }
    }

    // Thin inner grid lines
    for (let i = 0; i <= 9; i++) {
      page.line(gx + i * cell, gy, gx + i * cell, gy + gridSide, [0.48, 0.48, 0.48], 0.6);
      page.line(gx, gy + i * cell, gx + gridSide, gy + i * cell, [0.48, 0.48, 0.48], 0.6);
    }

    // Thick 3x3 lines
    const thickW = compact ? 1.8 : 2.3;
    for (let i = 0; i <= 9; i += 3) {
      page.line(gx + i * cell, gy, gx + i * cell, gy + gridSide, [0.08, 0.08, 0.08], thickW);
      page.line(gx, gy + i * cell, gx + gridSide, gy + i * cell, [0.08, 0.08, 0.08], thickW);
    }

    // Numbers
    const numFs = cell * 0.60;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = isSolution ? data.solution[r][c] : data.puzzle[r][c];
        if (val === 0) continue;
        const isGiven = data.puzzle[r][c] !== 0;
        const tx = gx + c * cell + cell / 2;
        const ty = gy + (8 - r) * cell + cell * 0.29;
        page.text(String(val), tx, ty, {
          fontSize: numFs,
          bold: isGiven,
          color: isGiven ? [0.06, 0.06, 0.06] : profile.solInk,
          align: 'center',
        });
      }
    }

    drawFooter(page, profile, w, leftM, rightM);
    return page;
  });

  return { pages, w, h };
}

function renderWordSearchPages(data, profile) {
  const w = profile.widthIn * INCH;
  const h = profile.heightIn * INCH;
  const leftM = w * profile.leftMarginRatio;
  const rightM = w * profile.rightMarginRatio;
  const usableW = w - leftM - rightM;
  const cx = leftM + usableW / 2;
  const compact = profile.compact;
  const N = data.size;

  const pages = [false, true].map((isSolution) => {
    const page = createPageBuilder(w, h);
    const topY = drawHeaderBar(page, profile, w, h, leftM, rightM, isSolution);

    const titleFs = compact ? 10.5 : (profile.category === 'print' ? 19 : 14.5);
    const subtitleFs = compact ? 7.0 : (profile.category === 'print' ? 10.5 : 8.8);
    const titleText = isSolution ? `${data.title} - Solution` : data.title;

    page.text(titleText, cx, topY - titleFs * 0.9, {
      fontSize: titleFs,
      bold: true,
      color: [0.08, 0.08, 0.08],
      align: 'center',
    });

    const dirNote = data.allowBackwards
      ? `${N}x${N} Grid  |  All directions`
      : `${N}x${N} Large Print Grid  |  No backwards words`;
    page.text(dirNote, cx, topY - titleFs * 1.85, {
      fontSize: subtitleFs,
      bold: false,
      color: [0.40, 0.40, 0.40],
      align: 'center',
    });

    const wordRows = Math.ceil(data.words.length / 3);
    const rowStep = compact ? 0.21 * INCH : (profile.category === 'print' ? 0.30 * INCH : 0.25 * INCH);
    const wordAreaH = wordRows * rowStep + (compact ? 0.30 * INCH : 0.44 * INCH);
    const bottomReserve = compact ? 0.45 * INCH : 0.56 * INCH;
    const gridTopLimit = topY - (compact ? 0.46 * INCH : 0.66 * INCH);
    const availH = gridTopLimit - bottomReserve - wordAreaH;
    const gridSide = Math.min(usableW * 0.96, availH);
    const cell = gridSide / N;
    const gx = cx - gridSide / 2;
    const gy = gridTopLimit - gridSide;

    // Outer frame
    page.rect(gx - 3, gy - 3, gridSide + 6, gridSide + 6, {
      stroke: profile.accent,
      lineWidth: 1.2,
    });

    // Solution cell highlights
    if (isSolution) {
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (data.solutionCells.has(`${r},${c}`)) {
            page.rect(gx + c * cell + 0.8, gy + (N - 1 - r) * cell + 0.8, cell - 1.6, cell - 1.6, {
              fill: profile.solHighlight,
              radius: 2,
            });
          }
        }
      }
    }

    // Letters
    const letterFs = cell * 0.60;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const isHit = isSolution && data.solutionCells.has(`${r},${c}`);
        const tx = gx + c * cell + cell / 2;
        const ty = gy + (N - 1 - r) * cell + cell * 0.28;
        page.text(data.grid[r][c], tx, ty, {
          fontSize: letterFs,
          bold: !isSolution || isHit,
          color: isSolution
            ? (isHit ? [0.05, 0.05, 0.05] : [0.68, 0.68, 0.68])
            : [0.07, 0.07, 0.07],
          align: 'center',
        });
      }
    }

    // Word List (3 clean columns)
    const listTop = gy - (compact ? 0.22 * INCH : 0.34 * INCH);
    const colW = usableW / 3;
    const wordFs = compact ? 7.6 : (profile.category === 'print' ? 12 : 10);

    data.words.forEach((word, i) => {
      const col = Math.floor(i / wordRows);
      const row = i % wordRows;
      const wx = leftM + col * colW + colW / 2;
      const wy = listTop - row * rowStep;
      page.text(word, wx, wy, {
        fontSize: wordFs,
        bold: true,
        color: [0.12, 0.12, 0.12],
        align: 'center',
      });
    });

    drawFooter(page, profile, w, leftM, rightM);
    return page;
  });

  return { pages, w, h };
}

function assemblePdfBytes(pages, w, h, title) {
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length; // 1-indexed object number
  };

  // Reserve 1: Catalog, 2: Pages, 3: Page 1, 4: Page 2, 5: Helvetica, 6: Helvetica-Bold
  const catalogId = addObj('');
  const pagesId = addObj('');
  const pageIds = pages.map(() => addObj(''));
  const fontRegId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

  const contentIds = pages.map((page) => {
    const stream = page.toStream();
    return addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });

  const pageAnnotIds = pages.map((page) => {
    const ids = [];
    for (const a of page.annots) {
      const rectStr = `[${a.rect.map(fmt).join(' ')}]`;
      if (a.type === 'page') {
        const destPageId = pageIds[a.targetPage];
        ids.push(addObj(
          `<< /Type /Annot /Subtype /Link /Rect ${rectStr} /Border [0 0 0] /Dest [${destPageId} 0 R /Fit] >>`
        ));
      } else if (a.type === 'uri') {
        ids.push(addObj(
          `<< /Type /Annot /Subtype /Link /Rect ${rectStr} /Border [0 0 0] /A << /S /URI /URI (${pdfEscape(a.uri)}) >> >>`
        ));
      }
    }
    return ids;
  });

  const infoId = addObj(
    `<< /Title (${pdfEscape(title)}) /Author (Lars Berg / Lookout Publishing) /Creator (Lookout Publishing Free Puzzle Studio) >>`
  );

  // Fill reserved core objects
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  pageIds.forEach((pid, idx) => {
    const annotsPart = pageAnnotIds[idx].length
      ? ` /Annots [${pageAnnotIds[idx].map((id) => `${id} 0 R`).join(' ')}]`
      : '';
    objects[pid - 1] =
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${fmt(w)} ${fmt(h)}] ` +
      `/Resources << /Font << /F1 ${fontRegId} 0 R /F2 ${fontBoldId} 0 R >> >> ` +
      `/Contents ${contentIds[idx]} 0 R${annotsPart} >>`;
  });

  // Build final ASCII PDF string with exact byte offsets
  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const encoder = new TextEncoder();
  let byteOffset = encoder.encode(pdf).length;
  const offsets = [0];

  for (let i = 0; i < objects.length; i++) {
    offsets.push(byteOffset);
    const chunk = `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    pdf += chunk;
    byteOffset += encoder.encode(chunk).length;
  }

  const xrefStart = byteOffset;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\n`;
  pdf += `startxref\n${xrefStart}\n%%EOF\n`;

  return encoder.encode(pdf);
}

export function generatePuzzlePdfBlob(puzzleData, deviceId) {
  const profile = DEVICE_PROFILES[deviceId] || DEVICE_PROFILES['rm-paper-pro'];
  const { pages, w, h } = puzzleData.type === 'sudoku'
    ? renderSudokuPages(puzzleData, profile)
    : renderWordSearchPages(puzzleData, profile);

  const title = puzzleData.type === 'sudoku'
    ? `Lookout Publishing - Sudoku ${puzzleData.difficultyLabel} (${profile.shortName})`
    : `Lookout Publishing - ${puzzleData.title} Word Search (${profile.shortName})`;

  const bytes = assemblePdfBytes(pages, w, h, title);
  return new Blob([bytes], { type: 'application/pdf' });
}

export function downloadPuzzlePdf(puzzleData, deviceId) {
  const profile = DEVICE_PROFILES[deviceId] || DEVICE_PROFILES['rm-paper-pro'];
  const blob = generatePuzzlePdfBlob(puzzleData, deviceId);
  const slug = puzzleData.type === 'sudoku'
    ? `sudoku-${puzzleData.difficulty}-${puzzleData.serial}`
    : `wordsearch-${puzzleData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const filename = `Lookout_${slug}_${profile.id}.pdf`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return filename;
}
