// Quanah Star Force data — replaces MathBro's GMS/KMS meso tables entirely.
// Do NOT use the original serverDiffs.js meso formulas or kmsRates here:
// Quanah costs are in Quanah Crystals, and its success/destroy rates are
// different from GMS/KMS. Star Catch is gone in-game; its bonus is already
// in the success rates below.
//
// Costs: per attempt to REACH the target star, i.e. QUANAH_COSTS_BY_LEVEL
// [itemLevel][currentStar] is the cost of attempting currentStar -> +1.
//   0->1 .. 14->15 are IDENTICAL at every level:
//     reach 1-5: 10, reach 6-10: 20, reach 11-15: 30 crystals.
//   Only 15->16 .. 21->22 change with item level (Mode 1 costs, from
//   masonym.dev, https://masonym.dev/quanah/calculators?section=starforce).
//   Gene confirmed the level-200 row in-game for 0-18 stars (Dec 7, 2026);
//   19-22 at level 200, and all other levels, are masonym.dev data.
//   Levels tested: 120,130,140,150,160,170,180,200,210,220,230,240,250,
//   260,270,280,290,300. Level 190 was NOT tested — there is deliberately
//   no 190 entry here. Do not invent one.
//
// Rates: [success, destroy] per current star, Mode 1, Sunny Sunday off.
//   Failure that is not a boom is a maintain — there is NO decrease.
//   Success / destroy / boom-drops NEVER change with item level.
//   Boom drops to: 15-19 -> 12, 20 -> 15, 21 -> 17. Max target 22 stars.
//
// Enhancement Modes (15-21 only): [success, destroy, cost multiplier],
//   cost = floor(Mode 1 base cost x multiplier). "Same multipliers as
//   regular star forcing with meso." Mode 4 is no-boom. Gene's
//   "safeguard 3x at 16" is Mode 4 at 15-17 (x3, success unchanged).
//
// Sunny Sunday: destroy x 0.7, NO cost discount on Quanah Crystals.
//
// Inspector's Mapae badge: starforced with Mapae Fragments instead of
// Quanah Crystals, and there is NO item level — one cost schedule only
// (QUANAH_MAPAE_COSTS below). Success/destroy rates, boom drops,
// Enhancement Modes and Sunny Sunday are identical to equipment, so the
// same QUANAH_RATES / QUANAH_MODES / QUANAH_BOOM_DROP_TO apply; Sunny
// Sunday's cost discount does not apply to fragments either. Restoring a
// destroyed Mapae costs 100 Quanah Crystals per boom. Source:
// masonym.dev, https://masonym.dev/quanah/calculators?section=starforce&sfi=mapae
// (extracted Dec 10, 2026). That page gives no explicit source
// attribution for its numbers — treat them as community-calculator data.

var QUANAH_COSTS_BY_LEVEL = {
    120: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:15, 16:18, 17:21, 18:24, 19:28, 20:32, 21:36},
    130: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:20, 16:23, 17:27, 18:31, 19:36, 20:41, 21:46},
    140: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:24, 16:29, 17:34, 18:39, 19:45, 20:51, 21:58},
    150: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:30, 16:35, 17:41, 18:48, 19:55, 20:63, 21:71},
    160: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:37, 16:43, 17:50, 18:58, 19:67, 20:76, 21:86},
    170: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:44, 16:52, 17:60, 18:70, 19:80, 20:91, 21:103},
    180: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:52, 16:61, 17:71, 18:83, 19:95, 20:108, 21:123},
    200: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:71, 16:84, 17:98, 18:113, 19:130, 20:149, 21:169},
    210: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:83, 16:97, 17:113, 18:131, 19:151, 20:172, 21:195},
    220: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:95, 16:112, 17:130, 18:151, 19:173, 20:198, 21:224},
    230: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:108, 16:128, 17:149, 18:172, 19:198, 20:226, 21:256},
    240: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:123, 16:145, 17:169, 18:196, 19:225, 20:257, 21:291},
    250: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:139, 16:164, 17:191, 18:222, 19:254, 20:290, 21:329},
    260: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:157, 16:185, 17:215, 18:249, 19:286, 20:326, 21:370},
    270: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:175, 16:207, 17:241, 18:279, 19:321, 20:366, 21:415},
    280: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:196, 16:230, 17:269, 18:311, 19:357, 20:408, 21:462},
    290: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:217, 16:256, 17:299, 18:346, 19:397, 20:453, 21:514},
    300: {0:10, 1:10, 2:10, 3:10, 4:10, 5:20, 6:20, 7:20, 8:20, 9:20, 10:30, 11:30, 12:30, 13:30, 14:30, 15:241, 16:283, 17:331, 18:383, 19:440, 20:502, 21:569},
};

// Mode 1 rates: { currentStar: [success, destroy] } — level-independent.
var QUANAH_RATES = {
    0: [0.998, 0],
    1: [0.945, 0],
    2: [0.893, 0],
    3: [0.893, 0],
    4: [0.84, 0],
    5: [0.788, 0],
    6: [0.735, 0],
    7: [0.683, 0],
    8: [0.63, 0],
    9: [0.578, 0],
    10: [0.525, 0],
    11: [0.473, 0],
    12: [0.42, 0],
    13: [0.368, 0],
    14: [0.315, 0],
    15: [0.315, 0.021],
    16: [0.315, 0.021],
    17: [0.158, 0.067],
    18: [0.158, 0.067],
    19: [0.158, 0.084],
    20: [0.315, 0.103],
    21: [0.158, 0.126],
};

// Boom drops to this star. Only 15-21 can boom.
var QUANAH_BOOM_DROP_TO = {
    15: 12, 16: 12, 17: 12, 18: 12, 19: 12, 20: 15, 21: 17,
};

// Enhancement Modes, 15-21 only: { currentStar: { mode: [success, destroy, costMultiplier] } }
var QUANAH_MODES = {
    15: {1: [0.315, 0.021, 1], 2: [0.315, 0.014, 1.5], 3: [0.315, 0.0069, 2.5], 4: [0.315, 0, 3]},
    16: {1: [0.315, 0.021, 1], 2: [0.315, 0.014, 1.5], 3: [0.315, 0.0069, 2.5], 4: [0.315, 0, 3]},
    17: {1: [0.158, 0.067, 1], 2: [0.158, 0.042, 1.5], 3: [0.158, 0.017, 2.5], 4: [0.158, 0, 3]},
    18: {1: [0.158, 0.067, 1], 2: [0.126, 0.044, 2], 3: [0.105, 0.018, 3.5], 4: [0.084, 0, 6.5]},
    19: {1: [0.158, 0.084, 1], 2: [0.126, 0.061, 2], 3: [0.105, 0.036, 3.5], 4: [0.084, 0, 6.5]},
    20: {1: [0.315, 0.103, 1], 2: [0.263, 0.074, 2], 3: [0.21, 0.04, 3.5], 4: [0.158, 0, 6.5]},
    21: {1: [0.158, 0.126, 1], 2: [0.126, 0.087, 2], 3: [0.105, 0.045, 3.5], 4: [0.084, 0, 6.5]},
};

var QUANAH_MAX_STAR = 22;

// Inspector's Mapae badge, Mode 1 cost per attempt in Mapae Fragments,
// keyed by CURRENT star (cost to attempt currentStar -> currentStar+1).
// No item level. Mode cost = floor(Mode 1 cost x mode multiplier), same
// multipliers as equipment (see QUANAH_MODES).
var QUANAH_MAPAE_COSTS = {
    0:1, 1:1, 2:1, 3:1, 4:1, 5:2, 6:2, 7:2, 8:2, 9:2,
    10:3, 11:3, 12:3, 13:3, 14:3, 15:4, 16:4, 17:5, 18:6, 19:7, 20:8, 21:9,
};

// Restoring a destroyed Inspector's Mapae costs this many Quanah
// Crystals per boom (masonym.dev). Badge only — no equivalent figure is
// given for equipment, so do not invent one.
var QUANAH_MAPAE_RESTORE_CRYSTALS = 100;

// Returns the Mode 1 base cost in crystals for an attempt at current_star,
// or null if the item level has no cost table (e.g. 190 was never tested).
// Callers must NOT fall back to another level's costs.
function getBaseCost(current_star, item_level) {
    var table = QUANAH_COSTS_BY_LEVEL[item_level];
    if (!table) return null;
    var cost = table[current_star];
    return (cost === undefined) ? null : cost;
}

// Returns the Mode 1 base cost in Mapae Fragments for a badge attempt at
// current_star, or null if there is no such star. The badge has no item
// level, so none is taken.
function getMapaeBaseCost(current_star) {
    var cost = QUANAH_MAPAE_COSTS[current_star];
    return (cost === undefined) ? null : cost;
}

// Mode 1 base cost for either item type: 'mapae' uses the fragment table
// (item_level ignored); anything else is equipment and keeps the
// getBaseCost contract above, including null for untested levels (190).
function getBaseCostForItem(current_star, item_type, item_level) {
    if (item_type === 'mapae') return getMapaeBaseCost(current_star);
    return getBaseCost(current_star, item_level);
}

// Returns [success, destroy] for an attempt at current_star under the
// given Enhancement Mode (1-4; modes only apply at 15+) and Sunny Sunday.
// Sunny Sunday: destroy x 0.7, no cost change. Maintain = 1 - success - destroy.
function getRates(current_star, mode, sunny_sunday) {
    var rates;
    if (current_star >= 15 && QUANAH_MODES[current_star]) {
        rates = QUANAH_MODES[current_star][mode] || QUANAH_MODES[current_star][1];
    } else {
        rates = QUANAH_RATES[current_star];
    }
    var success = rates[0];
    var destroy = rates[1];
    if (sunny_sunday && destroy > 0) destroy = destroy * 0.7;
    return [success, destroy];
}

// Star a boom at current_star drops to (12 for 15-19, 15 for 20, 17 for 21).
function getBoomStar(current_star) {
    return QUANAH_BOOM_DROP_TO[current_star];
}
