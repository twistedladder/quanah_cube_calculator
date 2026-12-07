# Quanah Star Force Simulator (level 200)

Monte Carlo simulator in `main.js` + `index.html`, forked in spirit from
MathBro's Star Force Calculator, but with Quanah-only rates and costs.
Do NOT use BrendonMay's KMS/GMS rates or meso cost formulas here — they
are wrong for Quanah.

## Costs (level 200, Mode 1, per attempt to REACH the target star)
- Reach 1–5★: 10 crystals
- Reach 6–10★: 20
- Reach 11–15★: 30
- Reach 16★: 71, 17★: 84, 18★: 98, 19★: 113, 20★: 130, 21★: 149, 22★: 169
Gene confirmed 0–18★ in-game (Dec 7, 2026); 19–22★ are from
masonym.dev — confirm as he starforces past 18★. Costs rise with item
level (at 250, 15★+ are 139/164/191/222/254/290/329); this simulator
is level 200 only.

## Rates (masonym.dev Quanah calculator, verified Dec 7, 2026)
Mode 1, Sunny Sunday off. Success / boom; failure otherwise is maintain,
no decrease. Boom drops to 12★ (15–19★), 15★ (20→21★), 17★ (21→22★).
Star Catch is gone in-game; its bonus is already in these rates.
Masonym.dev gives no explicit source attribution for the numbers.
- 0→1 99.8% / -, 1→2 94.5%, 2→3 89.3%, 3→4 89.3%, 4→5 84%
- 5→6 78.8%, 6→7 73.5%, 7→8 68.3%, 8→9 63%, 9→10 57.8%
- 10→11 52.5%, 11→12 47.3%, 12→13 42%, 13→14 36.8%, 14→15 31.5%
- 15→16 31.5% / 2.1%, 16→17 31.5% / 2.1%, 17→18 15.8% / 6.7%
- 18→19 15.8% / 6.7%, 19→20 15.8% / 8.4%, 20→21 31.5% / 10.3%, 21→22 15.8% / 12.6%

## Enhancement Modes (15–21★ only)
Same multipliers as regular starforcing with meso. Cost = floor(base × mult).
- 15–16★: M2 31.5% / 1.4% ×1.5, M3 31.5% / 0.69% ×2.5, M4 31.5% / – ×3
- 17★: M2 15.8% / 4.2% ×1.5, M3 15.8% / 1.7% ×2.5, M4 15.8% / – ×3
- 18★: M2 12.6% / 4.4% ×2, M3 10.5% / 1.8% ×3.5, M4 8.4% / – ×6.5
- 19★: M2 12.6% / 6.1% ×2, M3 10.5% / 3.6% ×3.5, M4 8.4% / – ×6.5
- 20★: M2 26.3% / 7.4% ×2, M3 21% / 4% ×3.5, M4 15.8% / – ×6.5
- 21★: M2 12.6% / 8.7% ×2, M3 10.5% / 4.5% ×3.5, M4 8.4% / – ×6.5
Gene's "safeguard 3× at 16★" is Mode 4 at 15–17★. There is no separate
safeguard toggle in Quanah — Modes are the boom protection.

## Sunny Sunday
30% less destruction only (destroy ×0.7). Its 30% cost discount does
NOT apply to Quanah Crystals.

## Validation (20,000 trials, this simulator vs masonym.dev)
- 0→22★ Mode 1: avg 15,173 (mason 15,235), 201.5 attempts (202), 7.34 booms (7.38)
- 0→22★ Mode 4: avg 41,780 (mason 41,930), 0 booms
- 0→22★ Mode 1 + Sunny Sunday: avg 10,567 (mason 10,665), 135.3 attempts (136), 3.77 booms (3.82)
- 0→18★ Mode 1: avg ~2,064, median ~1,721, 95th ~4,306, 0.62 booms

## Hosting
Lives in `starforce/` under the same repo as the cubing calculator,
so it will be at https://twistedladder.github.io/quanah_cube_calculator/starforce/
once pushed. Not pushed yet.
