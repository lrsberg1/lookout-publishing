/**
 * Lookout Publishing — Reader-Friendly Word Search Engine
 * Supports 12x12 (E-Ink) and 15x15 (Large Print) grids with no backwards words by default.
 */

export const WORD_THEMES = {
  cozy_cabin: {
    label: 'Cozy Cabin Morning',
    source: 'Cozy Cabin & Country Living',
    words: [
      'FIREPLACE', 'FLANNEL', 'COFFEE', 'TIMBER', 'BLANKET',
      'HEARTH', 'KETTLE', 'PORCH', 'CEDAR', 'WARMTH',
      'QUILT', 'PINECONE', 'CHIMNEY', 'LANTERN', 'SUNRISE',
    ],
  },
  retro_60s_70s: {
    label: 'Nostalgic 1960s & 1970s',
    source: 'Nostalgic 1960s & 1970s',
    words: [
      'TURNTABLE', 'VINYL', 'JUKEBOX', 'DRIVEIN', 'GROOVY',
      'POLAROID', 'CASSETTE', 'DISCO', 'POSTCARD', 'RADIO',
      'BEETLE', 'AVOCADO', 'TIE_DYE', 'SUNSET', 'OLDIES',
    ].map((w) => w.replace(/[^A-Z]/g, '')),
  },
  nordic_hygge: {
    label: 'Nordic Hygge',
    source: 'The Ultimate E-Ink Puzzle Book',
    words: [
      'CANDLES', 'WOOLEN', 'SAUNA', 'FJORD', 'LANTERN',
      'SLIPPERS', 'HEARTH', 'BIRCH', 'QUIET', 'SIMPLE',
      'WARMTH', 'COZY', 'TIMBER', 'SWEATER', 'AUTUMN',
    ],
  },
  woodland_wildlife: {
    label: 'Woodland Wildlife',
    source: 'Cozy Cabin & Country Living',
    words: [
      'DEER', 'BADGER', 'RACCOON', 'SQUIRREL', 'CHIPMUNK',
      'BEAVER', 'OTTER', 'PORCUPINE', 'MOOSE', 'RABBIT',
      'WEASEL', 'BOBCAT', 'MARTEN', 'FOXES', 'FAWNS',
    ],
  },
  coffeehouse: {
    label: 'Coffeehouse & Bakery',
    source: 'The Ultimate E-Ink Puzzle Book',
    words: [
      'ESPRESSO', 'ROASTED', 'BARISTA', 'CERAMIC', 'PASTRY',
      'AROMA', 'LATTE', 'SOURDOUGH', 'CROISSANT', 'CINNAMON',
      'MUFFIN', 'MOCHA', 'BEANS', 'CAFE', 'STEAM',
    ],
  },
  autumn_harvest: {
    label: 'Autumn Harvest',
    source: 'Cozy Cabin & Country Living',
    words: [
      'MAPLE', 'AMBER', 'CRIMSON', 'ACORNS', 'PUMPKIN',
      'HARVEST', 'HAYBALE', 'ORCHARD', 'CIDER', 'SQUASH',
      'CRISP', 'FOLIAGE', 'BASKET', 'OCTOBER', 'BONFIRE',
    ],
  },
  stargazing: {
    label: 'Stargazing Night',
    source: 'The Ultimate E-Ink Puzzle Book',
    words: [
      'TELESCOPE', 'NEBULA', 'CRATER', 'ECLIPSE', 'GALAXY',
      'METEOR', 'COMET', 'PLANET', 'ORBIT', 'TWILIGHT',
      'COSMOS', 'LUNAR', 'DIPPER', 'HORIZON', 'STARS',
    ],
  },
  herb_garden: {
    label: 'Country Herb Garden',
    source: 'Cozy Cabin & Country Living',
    words: [
      'BASIL', 'THYME', 'ROSEMARY', 'OREGANO', 'PARSLEY',
      'CHIVES', 'SAGE', 'MINT', 'LAVENDER', 'DILL',
      'TARRAGON', 'FENNEL', 'CILANTRO', 'SAVORY', 'BLOOM',
    ],
  },
};

const FORWARD_DIRS = [
  [0, 1],   // Right
  [1, 0],   // Down
  [1, 1],   // Down-Right
  [-1, 1],  // Up-Right
];

const ALL_DIRS = [
  ...FORWARD_DIRS,
  [0, -1],  // Left
  [-1, 0],  // Up
  [-1, -1], // Up-Left
  [1, -1],  // Down-Left
];

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function parseCustomWords(rawText, maxLen, maxWords) {
  const seen = new Set();
  const valid = [];
  const skipped = [];

  const tokens = rawText
    .split(/[\n,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  for (const token of tokens) {
    const clean = token.toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length < 3 || clean.length > maxLen) {
      skipped.push(token);
      continue;
    }
    if (seen.has(clean)) continue;
    seen.add(clean);
    valid.push(clean);
    if (valid.length >= maxWords) break;
  }

  return { valid, skipped };
}

export function generateWordSearch({
  size = 12,
  themeKey = 'cozy_cabin',
  customTitle = 'Custom Word Search',
  customWords = [],
  allowBackwards = false,
} = {}) {
  const targetCount = size >= 15 ? 15 : 12;
  let title = 'Cozy Cabin Morning';
  let words = [];

  if (themeKey === 'custom') {
    title = (customTitle || 'Custom Word Search').trim().slice(0, 38) || 'Custom Word Search';
    words = customWords.filter((w) => w.length >= 3 && w.length <= size).slice(0, targetCount);
    if (words.length < 3) {
      words = WORD_THEMES.cozy_cabin.words.slice(0, targetCount);
      title = 'Cozy Cabin Morning';
    }
  } else {
    const preset = WORD_THEMES[themeKey] || WORD_THEMES.cozy_cabin;
    title = preset.label;
    words = preset.words.filter((w) => w.length <= size).slice(0, targetCount);
  }

  const dirs = allowBackwards ? ALL_DIRS : FORWARD_DIRS;
  const sortedWords = words.slice().sort((a, b) => b.length - a.length);

  for (let attempt = 0; attempt < 250; attempt++) {
    const grid = Array.from({ length: size }, () => Array(size).fill(''));
    const placements = [];
    const solutionCells = new Set();
    let ok = true;

    for (const word of sortedWords) {
      const candidates = [];
      for (const [dr, dc] of dirs) {
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            const er = r + dr * (word.length - 1);
            const ec = c + dc * (word.length - 1);
            if (er < 0 || er >= size || ec < 0 || ec >= size) continue;

            let fits = true;
            let overlaps = 0;
            for (let k = 0; k < word.length; k++) {
              const cell = grid[r + dr * k][c + dc * k];
              if (cell !== '' && cell !== word[k]) {
                fits = false;
                break;
              }
              if (cell === word[k]) overlaps++;
            }
            if (fits) {
              candidates.push({ overlaps, r, c, dr, dc });
            }
          }
        }
      }

      if (candidates.length === 0) {
        ok = false;
        break;
      }

      shuffle(candidates);
      // Prefer intersections ~60% of the time for crisp natural density
      candidates.sort((a, b) => b.overlaps - a.overlaps);
      const topPool = candidates.slice(0, Math.min(8, candidates.length));
      const chosen = topPool[Math.floor(Math.random() * topPool.length)];

      const cells = [];
      for (let k = 0; k < word.length; k++) {
        const rr = chosen.r + chosen.dr * k;
        const cc = chosen.c + chosen.dc * k;
        grid[rr][cc] = word[k];
        solutionCells.add(`${rr},${cc}`);
        cells.push([rr, cc]);
      }
      placements.push({
        word,
        start: [chosen.r, chosen.c],
        end: [chosen.r + chosen.dr * (word.length - 1), chosen.c + chosen.dc * (word.length - 1)],
        cells,
      });
    }

    if (ok) {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === '') {
            grid[r][c] = LETTERS[Math.floor(Math.random() * LETTERS.length)];
          }
        }
      }

      return {
        type: 'wordsearch',
        title,
        size,
        words: words.slice(),
        grid,
        placements,
        solutionCells,
        allowBackwards,
        serial: Math.floor(100 + Math.random() * 900),
      };
    }
  }

  throw new Error('Could not fit all words into the grid. Try fewer or shorter words.');
}
