# Quanah Star Force Calculator

A true fork of MathBro's Star Force Calculator (`brendonmay/brendonmay.github.io`,
folder `starforceCalculator/`), patched minimally for Quanah World. Same page
layout, same Monte Carlo engine, same boom histogram — only the data and the
options that don't exist in Quanah changed. The cubing calculator in the repo
root links here from its nav ("Starforcing").

Files (all in `starforce/`):
- `index.html` — MathBro's original page, rebranded "Quanah World Tools".
  Nav keeps only Cubing (`../`) and Starforcing. Removed: Server, MathBro's
  Item Type, Star Catching, MVP Discount, 5/10/15, +2 Stars, 30% Meso
  Discount and Boom Event controls. Added: an Item select (Equipment in
  Quanah Crystals, or Inspector's Mapae badge in Mapae Fragments),
  item-level select (hidden/disabled for the badge, which has no level),
  Enhancement Mode select, Sunny Sunday checkbox, and a per-star cost/rate
  table rebuilt on item/level change. Script tags are cache-busted
  (`main.js?v=20261210`, `serverDiffs.js?v=20261210`) — bump the version on
  every script change, a stale cached script once broke the live page.
  Toast and footer rewritten — no donation ask; footer links to
  https://github.com/twistedladder/quanah_cube_calculator.
- `main.js` — MathBro's original simulation engine. `attemptCost`,
  `determineOutcome`, `performExperiment`, `repeatExperiment` and `do_stuff`
  now use the Quanah tables in `serverDiffs.js`, with an `item_type`
  parameter (`'equipment'` default, `'mapae'` for the badge) threaded
  through; `repeatExperiment` also returns average attempts as `result[13]`
  (existing indices unchanged). All MVP / 30%-off /
  5/10/15 / boom-event / chance-time / sauna / AEE / Tyrant / server logic
  and their DOM lookups are removed. Output is "Quanah Crystal Stats /
  Percentiles" in crystals for equipment and "Mapae Fragment Stats /
  Percentiles" in fragments for the badge (no billions division); the
  badge's Boom Stats box also shows restore cost (booms × 100 Quanah
  Crystals — average/median/range, from the same boom list). Equipment
  shows no restore line. One fix vs the original:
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
apply to Quanah Crystals, nor to Mapae Fragments.

## Inspector's Mapae badge (Mapae Fragments)

The Item select also offers the Inspector's Mapae badge, starforced with
Mapae Fragments. There is no item level for the badge — one cost schedule
only, max 22★. Success/destroy rates, boom drops, Enhancement Modes and
Sunny Sunday are identical to equipment (same tables above).

Mode 1 cost per attempt in fragments, keyed by current star
(`QUANAH_MAPAE_COSTS`): reach 1–5★ = 1, 6–10★ = 2, 11–15★ = 3, then
16★ = 4, 17★ = 4, 18★ = 5, 19★ = 6, 20★ = 7, 21★ = 8, 22★ = 9.
Mode cost = floor(Mode 1 cost × mode multiplier), same multipliers as
equipment — e.g. 15→16★ M2/M3/M4 = 6/10/12, 17→18★ = 7/12/15,
18→19★ M4 = 39, 21→22★ M2/M3/M4 = 18/31/58.

Restoring a destroyed Mapae costs **100 Quanah Crystals per boom**
(`QUANAH_MAPAE_RESTORE_CRYSTALS`); the badge results surface the average /
median / range restore bill alongside the boom stats. No equivalent
restore figure is known for equipment, so none is shown there.

Source: masonym.dev Quanah calculator, Mapae tab
(https://masonym.dev/quanah/calculators?section=starforce&sfi=mapae,
extracted Dec 10, 2026). That page gives no explicit source attribution
for its numbers — treat them as community-calculator data, same caveat as
the equipment costs/rates. `getMapaeBaseCost(current_star)` looks up
fragment costs with no level; `getBaseCostForItem(current_star, item_type,
item_level)` dispatches between the two and preserves equipment's
null-for-untested-level (190) contract.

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
`attemptCost(18,200,4)` = floor(113 × 6.5) = 734.

Badge validation (Dec 10, 2026, same Node harness; 0→22★):

| Check | Got | masonym.dev target |
|---|---|---|
| Badge M1, 50,000 trials | avg 893 fragments, booms 7.36, attempts 201.6 | 896 / 7.38 / ~202 (= 738 restore crystals) |
| Badge M1, 4×50,000 trials | avg 888.5, booms 7.31, attempts 200.6 | 896 / 7.38 / ~202 |
| Badge M2, 20,000 trials | avg 1,322, booms 4.91 | 1,325 / 4.93 |
| Badge M3, 20,000 trials | avg 1,789, booms 2.08 | 1,782 / 2.05 |
| Badge M4, 20,000 trials | avg 2,257, booms 0.00 | 2,249 / 0 |
| Badge M1 + Sunny, 50,000 trials | avg 619, booms 3.80, attempts 135.9 | 622 / 3.79 / ~173 att* |
| Equip Lv 200 M1, 50,000 trials (regression) | avg 15,076, booms 7.30 | 15,235 / 7.38 |
| Equip Lv 200 M1, 4×50,000 trials (regression) | avg 15,123, booms 7.33, attempts 200.9 | 15,235 / 7.38 / ~202 |
| Equip Lv 140 M1, 50,000 trials (regression) | avg 6,593, booms 7.38 | 6,599 |

*Sunny Sunday attempts: masonym.dev's ~173 does not square with its own
622-fragment / 3.79-boom figures (equipment Sunny Sunday is ~136 attempts,
and the badge shares equipment's rates) — the simulated 135.9 attempts is
the consistent number; cost and booms match. Mode 1 averages run ~0.5–1%
under masonym.dev's totals for both badge and equipment, consistent with
those totals coming from masonym.dev's own 10,000-trial simulation.

Badge unit checks: 15→16★ M2/M3/M4 = 6/10/12, 17→18★ = 7/12/15,
18→19★ M4 = 39, 21→22★ M2/M3/M4 = 18/31/58, `getMapaeBaseCost(15)` = 4,
badge lookup ignores item level, restore constant = 100. A fake-DOM run
also exercised the toggle end to end: badge selection hides/disables the
level selector, table heading becomes "Inspector's Mapae" with
"Cost (fragments)" (15→16★ = 4, 21→22★ = 9), note/subtitle swap to
fragments + restore wording, Calculate output is "Mapae Fragment Stats"
with average/median/range restore-crystal lines; switching back restores
the equipment wording, and equipment output has no restore line.
`node --check` passes on both JS files. Every id referenced in `main.js`
exists in `index.html`; no references remain to `mvp` / `server` /
`5_10_15` / `30` / `boom_event` / `plus2` / `starcatching` / `safeguard`
(only explanatory comments/text mention them). Note `item_type` is now
this fork's own Item selector id, not MathBro's removed control.

## Hosting

Lives in `starforce/` under the same repo as the cubing calculator:
https://twistedladder.github.io/quanah_cube_calculator/starforce/
Not pushed yet — the parent handles the push/deploy.
