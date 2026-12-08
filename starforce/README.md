# Quanah Star Force Calculator

A true fork of MathBro's Star Force Calculator (`brendonmay/brendonmay.github.io`,
folder `starforceCalculator/`), patched minimally for Quanah World. Same page
layout, same Monte Carlo engine, same boom histogram — only the data and the
options that don't exist in Quanah changed. The cubing calculator in the repo
root links here from its nav ("Starforcing").

Files (all in `starforce/`):
- `index.html` — MathBro's original page, rebranded "Quanah World Tools".
  Nav keeps only Cubing (`../`) and Starforcing. Removed: Server, Item Type,
  Star Catching, MVP Discount, 5/10/15, +2 Stars, 30% Meso Discount and
  Boom Event controls. Added: item-level select, Enhancement Mode select,
  Sunny Sunday checkbox, and a per-star cost/rate table rebuilt on level
  change. Toast and footer rewritten — no donation ask; footer links to
  https://github.com/twistedladder/quanah_cube_calculator.
- `main.js` — MathBro's original simulation engine. `attemptCost`,
  `determineOutcome`, `performExperiment`, `repeatExperiment` and `do_stuff`
  now use the Quanah tables in `serverDiffs.js`. All MVP / 30%-off /
  5/10/15 / boom-event / chance-time / sauna / AEE / Tyrant / server logic
  and their DOM lookups are removed. Output is "Quanah Crystal Stats /
  Percentiles" in crystals (no billions division). One fix vs the original:
  `repeatExperiment` now runs one experiment per trial and takes cost and
  booms from the same trial — the original ran `performExperiment` twice,
  so its cost and boom lists came from different trials.
- `serverDiffs.js` — replaced entirely with the Quanah tables below.
  MathBro's meso cost formulas and GMS/KMS rate tables are gone.
- `bootstrap.css`, `bootstrap.js`, `jquery-3.4.1.min.js`, `style.css` —
  MathBro's originals, unmodified.

## Costs (Quanah Crystals, Mode 1, per attempt to REACH the target star)

Key is the current star: cost 17 is the 17→18 attempt (98 at level 200).

0→1 .. 14→15 are identical at every level: reach 1–5★ = 10, 6–10★ = 20,
11–15★ = 30. Only 15→16 .. 21→22 change with level:

| Level | 15→16 | 16→17 | 17→18 | 18→19 | 19→20 | 20→21 | 21→22 | 0→22 avg (masonym.dev) |
|------:|------:|------:|------:|------:|------:|------:|------:|-----------------------:|
| 120 | 15 | 18 | 21 | 24 | 28 | 32 | 36 | 4,874 |
| 130 | 20 | 23 | 27 | 31 | 36 | 41 | 46 | 5,692 |
| 140 | 24 | 29 | 34 | 39 | 45 | 51 | 58 | 6,599 |
| 150 | 30 | 35 | 41 | 48 | 55 | 63 | 71 | 7,607 |
| 160 | 37 | 43 | 50 | 58 | 67 | 76 | 86 | 8,819 |
| 170 | 44 | 52 | 60 | 70 | 80 | 91 | 103 | 10,171 |
| 180 | 52 | 61 | 71 | 83 | 95 | 108 | 123 | 11,663 |
| 200 | 71 | 84 | 98 | 113 | 130 | 149 | 169 | 15,235 |
| 210 | 83 | 97 | 113 | 131 | 151 | 172 | 195 | 17,315 |
| 220 | 95 | 112 | 130 | 151 | 173 | 198 | 224 | 19,602 |
| 230 | 108 | 128 | 149 | 172 | 198 | 226 | 256 | 22,099 |
| 240 | 123 | 145 | 169 | 196 | 225 | 257 | 291 | 24,832 |
| 250 | 139 | 164 | 191 | 222 | 254 | 290 | 329 | 27,804 |
| 260 | 157 | 185 | 215 | 249 | 286 | 326 | 370 | 31,035 |
| 270 | 175 | 207 | 241 | 279 | 321 | 366 | 415 | 34,517 |
| 280 | 196 | 230 | 269 | 311 | 357 | 408 | 462 | 38,241 |
| 290 | 217 | 256 | 299 | 346 | 397 | 453 | 514 | 42,274 |
| 300 | 241 | 283 | 331 | 383 | 440 | 502 | 569 | 46,597 |

Source: masonym.dev Quanah calculator
(https://masonym.dev/quanah/calculators?section=starforce). Gene confirmed
the level-200 row in-game for 0–18★ (Dec 7, 2026); 19–22★ at level 200 and
all other levels are masonym.dev data. Level 190 was NOT tested and has no
entry — picking a level with no table shows an error, never a silent
fallback to level-200 costs. `getBaseCost` returns null for such levels.

## Rates (level-independent, Mode 1, Sunny Sunday off)

Success / boom; failure otherwise is maintain, no decrease. Star Catch is
gone in-game; its bonus is already in these rates. Masonym.dev gives no
explicit source attribution for the numbers.
- 0→1 99.8% / -, 1→2 94.5%, 2→3 89.3%, 3→4 89.3%, 4→5 84%
- 5→6 78.8%, 6→7 73.5%, 7→8 68.3%, 8→9 63%, 9→10 57.8%
- 10→11 52.5%, 11→12 47.3%, 12→13 42%, 13→14 36.8%, 14→15 31.5%
- 15→16 31.5% / 2.1%, 16→17 31.5% / 2.1%, 17→18 15.8% / 6.7%
- 18→19 15.8% / 6.7%, 19→20 15.8% / 8.4%, 20→21 31.5% / 10.3%, 21→22 15.8% / 12.6%
- Boom drops to 12★ (15–19★), 15★ (20→21★), 17★ (21→22★). Max target 22★.

## Enhancement Modes (15–21★ only)

Same multipliers as regular starforcing with meso. Cost = floor(base × mult).
- 15–16★: M2 31.5% / 1.4% ×1.5, M3 31.5% / 0.69% ×2.5, M4 31.5% / – ×3
- 17★: M2 15.8% / 4.2% ×1.5, M3 15.8% / 1.7% ×2.5, M4 15.8% / – ×3
- 18★: M2 12.6% / 4.4% ×2, M3 10.5% / 1.8% ×3.5, M4 8.4% / – ×6.5
- 19★: M2 12.6% / 6.1% ×2, M3 10.5% / 3.6% ×3.5, M4 8.4% / – ×6.5
- 20★: M2 26.3% / 7.4% ×2, M3 21% / 4% ×3.5, M4 15.8% / – ×6.5
- 21★: M2 12.6% / 8.7% ×2, M3 10.5% / 4.5% ×3.5, M4 8.4% / – ×6.5
At 15–17★ higher modes only cut destroy; at 18★+ they also cut success.
Gene's "safeguard 3× at 16★" is Mode 4 at 15–17★ (71 → 213). There is no
separate safeguard toggle in Quanah — Modes are the boom protection.

## Sunny Sunday

30% less destruction only (destroy ×0.7). Its 30% cost discount does NOT
apply to Quanah Crystals.

## Validation (Node harness loading the actual serverDiffs.js + main.js)

0→22★, Mode 1, Sunny Sunday off — masonym.dev: avg 15,235 crystals,
~202 attempts, ~7.38 booms (level-independent attempts/booms):

| Check | Got | Target |
|---|---|---|
| Lv 200, M1, 50,000 trials | avg 15,198, booms 7.37 | 15,235 / 7.38 |
| Lv 200, M4, 20,000 trials | avg 41,779, booms 0.00 | 41,930 / 0 |
| Lv 200, M1 + Sunny, 20,000 trials | avg 10,542, 135.8 att, booms 3.76 | 10,665 / ~136 / 3.82 |
| Lv 140, M1, 50,000 trials | avg 6,567, booms 7.35 | 6,599 |
| Lv 250, M1, 50,000 trials | avg 27,654, booms 7.34 | 27,804 |

All within ~0.5% of masonym.dev's published totals. Unit checks:
`getBaseCost(0,190)` is null, `attemptCost(15,200,4)` = 213,
`attemptCost(18,200,4)` = floor(113 × 6.5) = 734. `node --check` passes
on both JS files. Every id referenced in `main.js` exists in `index.html`;
no references remain to `mvp` / `server` / `5_10_15` / `30` / `boom_event` /
`plus2` / `starcatching` / `item_type` / `safeguard` (only explanatory
comments/text mention them).

## Hosting

Lives in `starforce/` under the same repo as the cubing calculator:
https://twistedladder.github.io/quanah_cube_calculator/starforce/
Not pushed yet — the parent handles the push/deploy.
