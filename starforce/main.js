// Quanah Star Force Simulator - Level 200, Quanah Crystals only.
// Forked in spirit from MathBro's Star Force Calculator, but the rates and
// costs are Quanah-specific and DIFFERENT from GMS/KMS. Do not swap in the
// BrendonMay kmsRates / meso cost formulas - they are wrong here.
//
// COSTS (level 200, Mode 1): Gene's in-game numbers for 0-18 match
// masonym.dev exactly, and masonym.dev supplies 19-22 (unverified by Gene
// yet - confirm as he starforces past 18):
//   Reach 1-5: 10, 6-10: 20, 11-15: 30, 16: 71, 17: 84, 18: 98,
//   19: 113, 20: 130, 21: 149, 22: 169 crystals per attempt.
//   Cost is per attempt to REACH the target star.
//
// RATES (masonym.dev Quanah calculator, verified Dec 7 2026, item level
// 200, Mode 1, Sunny Sunday off): success / destroy, failure otherwise
// is maintain, no decrease. Boom drops: 12 for 15-19, 15 for 20->21,
// 17 for 21->22. Star Catch is gone in-game; its bonus is already in
// these success rates (masonym.dev changelog, 2026-09-09).
// The page gives no explicit source attribution for the numbers.
//
// ENHANCEMENT MODES (15-21 only, "same multipliers as regular
// star forcing with meso"): higher modes cut destroy, at 18+ they also
// cut success. Mode 4 = no boom. Cost = floor(Mode 1 cost x multiplier).
// Gene's "safeguard 3x at 16" is Mode 4 at 15-17 (x3, success unchanged).
//
// SUNNY SUNDAY: 30% less destruction (to 21), NO cost discount on
// Quanah Crystals. Modelled as destroy x 0.7, cost unchanged.
const QUANAH_COSTS_LVL200 = {
  0: 10, 1: 10, 2: 10, 3: 10, 4: 10,
  5: 20, 6: 20, 7: 20, 8: 20, 9: 20,
  10: 30, 11: 30, 12: 30, 13: 30, 14: 30,
  15: 71, 16: 84, 17: 98, 18: 113, 19: 130, 20: 149, 21: 169,
};
const MAX_STAR = 22;
const QUANAH_RATES_M1 = { // [success, destroy]
  0: [0.998, 0], 1: [0.945, 0], 2: [0.893, 0], 3: [0.893, 0], 4: [0.84, 0],
  5: [0.788, 0], 6: [0.735, 0], 7: [0.683, 0], 8: [0.63, 0], 9: [0.578, 0],
  10: [0.525, 0], 11: [0.473, 0], 12: [0.42, 0], 13: [0.368, 0], 14: [0.315, 0],
  15: [0.315, 0.021], 16: [0.315, 0.021], 17: [0.158, 0.067],
  18: [0.158, 0.067], 19: [0.158, 0.084], 20: [0.315, 0.103], 21: [0.158, 0.126],
};
const BOOM_DROP_TO = { 15: 12, 16: 12, 17: 12, 18: 12, 19: 12, 20: 15, 21: 17 };
// Enhancement modes: [success, destroy, cost multiplier] per current star
const MODES = {
  15: { 1: [0.315, 0.021, 1],   2: [0.315, 0.014, 1.5], 3: [0.315, 0.0069, 2.5], 4: [0.315, 0, 3] },
  16: { 1: [0.315, 0.021, 1],   2: [0.315, 0.014, 1.5], 3: [0.315, 0.0069, 2.5], 4: [0.315, 0, 3] },
  17: { 1: [0.158, 0.067, 1],   2: [0.158, 0.042, 1.5], 3: [0.158, 0.017, 2.5],  4: [0.158, 0, 3] },
  18: { 1: [0.158, 0.067, 1],   2: [0.126, 0.044, 2],   3: [0.105, 0.018, 3.5],  4: [0.084, 0, 6.5] },
  19: { 1: [0.158, 0.084, 1],   2: [0.126, 0.061, 2],   3: [0.105, 0.036, 3.5],  4: [0.084, 0, 6.5] },
  20: { 1: [0.315, 0.103, 1],   2: [0.263, 0.074, 2],   3: [0.21, 0.04, 3.5],    4: [0.158, 0, 6.5] },
  21: { 1: [0.158, 0.126, 1],   2: [0.126, 0.087, 2],   3: [0.105, 0.045, 3.5],  4: [0.084, 0, 6.5] },
};
function ratesFor(currentStar, mode, sunnySunday) {
  let [pS, pB] = currentStar >= 15 ? MODES[currentStar][mode] : QUANAH_RATES_M1[currentStar];
  if (sunnySunday && pB > 0) pB = pB * 0.7;
  return [pS, pB];
}
function attemptCost(currentStar, mode) {
  const base = QUANAH_COSTS_LVL200[currentStar];
  if (base === undefined) return null;
  const mult = currentStar >= 15 ? MODES[currentStar][mode][2] : 1;
  return Math.floor(base * mult);
}
function simulateOne(currentStars, targetStars, mode, sunnySunday) {
  let stars = currentStars, crystals = 0, booms = 0, attempts = 0;
  while (stars < targetStars) {
    const cost = attemptCost(stars, mode);
    if (cost === null) return null;
    crystals += cost; attempts++;
    const [pS, pB] = ratesFor(stars, mode, sunnySunday);
    const roll = Math.random();
    if (roll < pS) stars++;
    else if (roll < pS + pB) { booms++; stars = BOOM_DROP_TO[stars]; }
    if (attempts > 200000) return null;
  }
  return { crystals, booms, attempts };
}
function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx), hi = Math.ceil(idx);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}
function fmt(n) { return Math.round(n).toLocaleString(); }
function runCalculator() {
  const cur = parseInt(document.getElementById('cur_stars').value, 10);
  const target = parseInt(document.getElementById('target_stars').value, 10);
  const trials = parseInt(document.getElementById('trials').value, 10) || 10000;
  const mode = parseInt(document.getElementById('mode').value, 10);
  const sunnySunday = document.getElementById('sunny_sunday').checked;
  const err = document.getElementById('error-msg');
  const out = document.getElementById('result');
  err.style.display = 'none'; out.style.display = 'none';
  if (isNaN(cur) || isNaN(target) || cur < 0 || target < 0 || target <= cur) {
    err.style.display = ''; err.innerHTML = '<p style="color:#8b3687">Error: target stars must be higher than current stars, both 0 or more.</p>'; return;
  }
  if (target > MAX_STAR) {
    err.style.display = ''; err.innerHTML = `<p style="color:#8b3687">Max target is ${MAX_STAR}★ in Quanah.</p>`; return;
  }
  const costs = [], boomsList = [], attemptsList = [];
  for (let i = 0; i < trials; i++) {
    const r = simulateOne(cur, target, mode, sunnySunday);
    if (!r) { err.style.display = ''; err.innerHTML = '<p style="color:#8b3687">Simulation failed - please try again.</p>'; return; }
    costs.push(r.crystals); boomsList.push(r.booms); attemptsList.push(r.attempts);
  }
  const sortedCosts = [...costs].sort((a,b)=>a-b);
  const sortedBooms = [...boomsList].sort((a,b)=>a-b);
  const avg = costs.reduce((a,b)=>a+b,0)/trials;
  const avgBooms = boomsList.reduce((a,b)=>a+b,0)/trials;
  const avgAttempts = attemptsList.reduce((a,b)=>a+b,0)/trials;
  const noBoomPct = (boomsList.filter(b=>b===0).length/trials*100).toFixed(1);
  out.style.display = '';
  out.innerHTML = `
<div class="container secondarycon">
  <div class="statBox statBox1" style="background-color:#aaa;">
    <h2 style="text-align:center;">Quanah Crystal Stats</h2>
    <p style="text-align:center;">
      Average cost: ${fmt(avg)} crystals<br />
      Median cost: ${fmt(percentile(sortedCosts, 0.5))} crystals<br />
      Range: ${fmt(sortedCosts[0])} - ${fmt(sortedCosts[sortedCosts.length-1])} crystals<br />
      Average attempts: ${avgAttempts.toFixed(1)}
    </p>
  </div>
  <div class="statBox statBox2" style="background-color:#bbb;">
    <h2 style="text-align:center;">Crystal Percentiles</h2>
    <p style="text-align:center;">
      75% chance within ${fmt(percentile(sortedCosts, 0.75))} crystals<br />
      85% chance within ${fmt(percentile(sortedCosts, 0.85))} crystals<br />
      95% chance within ${fmt(percentile(sortedCosts, 0.95))} crystals<br />
    </p>
  </div>
  <div class="statBox statBox3" style="background-color:#aaa;">
    <h2 style="text-align:center;">Boom Stats</h2>
    <p style="text-align:center;">
      Average booms: ${avgBooms.toFixed(2)}<br />
      Median booms: ${percentile(sortedBooms, 0.5)}<br />
      ${noBoomPct}% of trials had no boom<br />
    </p>
  </div>
  <div class="statBox statBox4" style="background-color:#bbb;">
    <h2 style="text-align:center;">Boom Percentiles</h2>
    <p style="text-align:center;">
      75% chance within ${percentile(sortedBooms, 0.75)} booms<br />
      85% chance within ${percentile(sortedBooms, 0.85)} booms<br />
      95% chance within ${percentile(sortedBooms, 0.95)} booms<br />
    </p>
  </div>
</div>
<p style="text-align:center; margin-top:12px;">${trials.toLocaleString()} trials, ${cur}★ → ${target}★, level 200, Enhancement Mode ${mode} (all boom stars), Sunny Sunday ${sunnySunday ? 'ON (30% less boom, no cost discount)' : 'OFF'}. Tutorial gives 2,000 crystals.</p>`;
}
function buildCostTable() {
  const tbody = document.getElementById('cost-table-body');
  if (!tbody) return;
  let html = '';
  for (let s = 0; s < MAX_STAR; s++) {
    const [pS, pB] = QUANAH_RATES_M1[s];
    const cost = QUANAH_COSTS_LVL200[s];
    const drop = BOOM_DROP_TO[s] !== undefined ? BOOM_DROP_TO[s] + '★' : '-';
    html += `<tr><td>${s}★ → ${s+1}★</td><td>${cost}</td><td>${(pS*100).toFixed(1)}%</td><td>${pB ? (pB*100).toFixed(1)+'%' : '-'}</td><td>${drop}</td></tr>`;
  }
  tbody.innerHTML = html;
}
document.addEventListener("DOMContentLoaded", function () {
  buildCostTable();
  document.getElementById("calculateButton").addEventListener("click", runCalculator);
});
