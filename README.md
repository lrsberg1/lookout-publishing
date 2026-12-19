# Lookout Publishing — Free E-Ink & Large Print Puzzle Studio

Static web app and catalog site for **Lars Berg / Lookout Publishing**.

## Features
- **Free Client-Side Puzzle Generator** (100% in-browser, zero backend or tracking):
  - **Sudoku:** Guaranteed unique solutions (Easy / Medium / Hard) verified via backtracking uniqueness solver.
  - **Word Search:** Reader-friendly 12×12 (E-Ink) and 15×15 (Large Print) grids with curated themes, custom word mode, and forward-only reading directions by default.
  - **2-Page Vector PDF Export:** Exact device dimensions for reMarkable Paper Pro (11.8"), Paper Pro Move (7.3"), reMarkable 2 / Paper Pure (10.3"), Kindle Scribe (10.2"), US Letter, and A4 — including 11.5% left toolbar-safe margins and clickable internal `Solution →` / `← Back to Puzzle` PDF links.
- **Published Catalog Showcase:** Direct links to Gumroad and Amazon KDP listings for *The Ultimate E-Ink Puzzle Book*, *Cozy Cabin & Country Living*, and *Nostalgic 1960s & 1970s*.

## Deploy to Cloudflare Pages (30 seconds)
1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select `lrsberg1/lookout-publishing`.
3. Leave **Framework preset** as `None`, **Build command** empty, and **Build output directory** as `/` (root).
4. Click **Save and Deploy**. Every future `git push` updates the live site automatically.
