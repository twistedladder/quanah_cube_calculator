# Quanah Cubing Calculator

A Quanah World fork of MathBro's Cubing Calculator
(`brendonmay/brendonmay.github.io`, folder `cubingCalculator/`).

Live original: https://brendonmay.github.io/cubingCalculator/

## What changed for Quanah

Quanah World (GMS, Nov 11, 2026 – Mar 9, 2027, 11:59 PM UTC) does not use
cubes, mesos, or a reveal fee. Potential is rerolled in the Enhance UI for a
flat **20 Quanah Crystals per reroll** (a flame is 10; the tutorial pays
2,000 crystals = 100 rerolls). Cubes, Rebirth Flames, and Scrolls cannot be
used in Quanah.

So, compared with the original:

| | Original (Heroic) | This fork (Quanah) |
|---|---|---|
| Cost per roll | Bright/Black cube 22,000,000 mesos + reveal fee (450k at Lv. 150, 800k at Lv. 200) | **20 Quanah Crystals, flat** |
| Cube choice | Occult / Master / Meister / Red / Black | **Locked to one reroll type** |
| Double Miracle Time | Doubles Red/Black tier-up | **Removed — does not apply in Quanah** |
| Output | Mesos stats / percentiles | **Quanah Crystal stats / percentiles** |

Only these files were changed: `index.html`, `main.js`, `cubes.js`,
`updateOtherElements.js`, `outputStats.js`. The probability engine is
untouched: `getProbability.js`, `statistics.js`, and the 1.3 MB
`cubeRates.js` line-rate tables (auto-generated 11/14/2023 from KMS data).

## The one big assumption — read this

**One Quanah reroll is treated as equivalent to one Bright / Black cube**
for tier-up rates and line probabilities.

That is the working assumption, not a published fact. I could not find an
official Nexon Quanah rate table, and no Quanah guide I checked states
which cube's rates the Enhance UI uses.

What is known:
- Bright Cube in Heroic worlds is 22,000,000 mesos each.
- BrendonMay's Black rates (used here) are Rare→Epic 17%, Epic→Unique 11%,
  Unique→Legendary 5%. The official KMS-published Black rates are lower
  (15% / 3.5% / 1%), so even the original calculator is optimistic vs KMS
  on tier-ups — it uses community GMS estimates.
- A Bright cube also lets you choose before/after potential. It is not
  confirmed whether Quanah's reroll offers that choice. The calculator's
  expected-cubes math assumes you keep rolling until you hit the target,
  so the choice matters less for the average than for the worst case.

If Quanah turns out to use different rates, change only
`tier_rates["black"]` in `cubes.js` and the `"black"` tables in
`cubeRates.js` — the 20-crystal cost math stays the same.

## How to host it on GitHub Pages

This is a static site — no build step, no server.

```bash
# in a new repo (see licence note below before making it public)
git init
git add .
git commit -m "Quanah cubing calculator (20 crystals per reroll)"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then in the repo on github.com: **Settings → Pages → Build and deployment →
Source: Deploy from a branch → Branch: main, Folder: / (root)**.
Your calculator will be at `https://<your-username>.github.io/<your-repo>/`.

Open `index.html` locally in a browser to test it first — it works from
`file://` as well as from Pages.

## Licence note — important before publishing

The original `brendonmay/brendonmay.github.io` repo has **no LICENCE file**,
which by default means all rights reserved — there is no explicit permission
to fork, redistribute, or publish a modified copy. This fork is made for
personal use. Before making your repo public, either keep it private, or
ask MathBro (Brendon May) for permission / check whether he has since added
a licence. Keep the attribution in the footer either way.

## Sanity check (Bright-equivalent, Lv. 150)

- Unique → Legendary tier-up only: Black rate 5% → mean 1/0.05 = 20 rerolls
  → 20 × 20 = **400 crystals** on average, median ~14 rerolls = 280 crystals.
- Rare → Legendary, tier-ups only: 1/0.17 + 1/0.11 + 1/0.05 ≈ 5.9 + 9.1 + 20
  ≈ 35 rerolls → **~700 crystals** on average (before line probabilities,
  which dominate once you are Legendary and hunting specific lines).
- Starting 2,000 crystals = 100 rerolls. If the calculator says you need
  >100 rerolls on average for a target, the tutorial stash alone will not
  cover the average case.
