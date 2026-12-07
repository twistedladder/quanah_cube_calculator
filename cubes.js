// Quanah fork of MathBro's (brendonmay) cubing calculator.
// ---------------------------------------------------------------------------
// QUANAH RULES (GMS, Nov 11 2026 - Mar 9 2027, 11:59 PM UTC):
//  - Cubes / Rebirth Flames / Scrolls CANNOT be used in Quanah. Potential is
//    rerolled through the Enhance UI for a flat 20 Quanah Crystals per reroll.
//  - A flame is 10 crystals. Tutorial pays 2,000 crystals to start.
//  - There is NO meso reveal fee in Quanah, and no cube-type choice.
// ASSUMPTION (UNVERIFIED - no official Quanah rate table found):
//  - One Quanah reroll is treated as equivalent to one Bright / Black cube
//    for tier-up rates and line probabilities. That is the user's working
//    assumption, NOT a Nexon-published Quanah rate. If Nexon / community data
//    shows Quanah uses different rates, change tier_rates["black"] and the
//    "black" tables in cubeRates.js - the cost math below stays the same.
//  - Double Miracle Time does not apply in Quanah.
// Original meso costs were: Red/Glowing 12,000,000, Black/Bright 22,000,000,
// Master/Hard 7,500,000, plus a reveal fee of up to 20 * itemLevel^2 mesos.
// All of that is replaced below by a flat 20 crystals per reroll.
const QUANAH_CRYSTALS_PER_REROLL = 20;

function getCubeCost(cubeType) {
    // Every Quanah reroll costs 20 crystals, whatever the tier.
    return QUANAH_CRYSTALS_PER_REROLL;
}

function getRevealCostConstant(itemLevel) {
    // No reveal fee in Quanah.
    return 0;
}

function cubingCost(cubeType, itemLevel, totalCubeCount) {
    // Crystals, not mesos: 20 crystals x number of rerolls.
    return QUANAH_CRYSTALS_PER_REROLL * totalCubeCount;
}

function getTierCosts(currentTier, desiredTier, cubeType, DMT) {
    const tier_up_rates = (DMT) ? tier_rates_DMT: tier_rates;
    let mean = 0, median = 0, seventy_fifth = 0, eighty_fifth = 0, nintey_fifth = 0;
    for (let i = currentTier; i < desiredTier; i++) {
        const p = tier_up_rates[cubeType][i];
        const stats = geoDistrQuantile(p);
        mean += Math.round(stats.mean);
        median += Math.round(stats.median);
        seventy_fifth += Math.round(stats.seventy_fifth);
        eighty_fifth += Math.round(stats.eighty_fifth);
        nintey_fifth += Math.round(stats.nintey_fifth);
    }
    return {
        mean,
        median,
        seventy_fifth,
        eighty_fifth,
        nintey_fifth
    };
}

// Nexon rates: https://maplestory.nexon.com/Guide/OtherProbability/cube/strange
// GMS community calculated rates: https://docs.google.com/spreadsheets/d/1od_hep5Y6x2ljfrh4M8zj5RwlpgYDRn5uTymx4iLPyw/pubhtml#
// Nexon rates used when they match close enough to ours.
const tier_rates = {
    "occult": {
        0: 0.009901
    },
    // Community rates are notably higher than nexon rates here. Assuming GMS is different and using those instead.
    "master": {
        0: 0.1184,
        1: 0.0381
    },
    // Community rates are notably higher than nexon rates here. Assuming GMS is different and using those instead.
    // The sample size isn't great, but anecdotes from people in twitch chats align with the community data.
    // That being said, take meister tier up rates with a grain of salt.
    "meister": {
        0: 0.1163,
        1: 0.0879,
        2: 0.0459
    },
    // Community rates notably higher than KMS rates, using them.
    "red": {
        0: 0.14,
        1: 0.06,
        2: 0.025
    },
    // Community rates notably higher than KMS rates, using them.
    "black": {
        0: 0.17,
        1: 0.11,
        2: 0.05
    }
}

// DMT is only for cash shop cubes and does not apply in Quanah.
// Kept only so existing callers don't break; identical to tier_rates.
const tier_rates_DMT = {
    "occult": tier_rates.occult,
    "master": tier_rates.master,
    "meister": tier_rates.meister,
    "red": {
        0: 0.14 * 2,
        1: 0.06 * 2,
        2: 0.025 * 2
    },
    "black": {
        0: 0.17 * 2,
        1: 0.11 * 2,
        2: 0.05 * 2
    }
}

// Prime line rates for each line for each cube for the highest tier they can roll.
// In order of first, second, third.
// Assuming we have the same prime line rates as KMS (see the tier up rates link above).
const prime_line_rates = {
    "occult": [1, 0.009901, 0.009901],
    "master": [1, 0.01858, 0.01858],
    "meister": [1, 0.001996, 0.001996],
    "red": [1, 0.1, 0.01],
    "black": [1, 0.2, 0.05]
}

const maxCubeTier = {
    "occult": 1,
    "master": 2,
    "meister": 3,
    "red": 3,
    "black": 3,
}