// These functions update options when the user selects something else incompatible to save a few clicks.
// Quanah: there is no cube choice. Every reroll is Bright/Black-equivalent,
// so the reroll type follows the item: the Inspector's Mapaе (badge) uses
// Mapaе Fragments ("mapae"), everything else uses the 20-crystal reroll
// ("black"). (Original code picked master for Epic and red for Legendary
// line-rolling.)
function updateCubeType(desiredTier, currentTier) {
    const $cubeType = $('#cubeType');
    const cubeType = (document.getElementById('itemType').value === 'badge') ? 'mapae' : 'black';
    $cubeType.val(cubeType);
    return cubeType;
}

// Update the desired tier if it needs updating and return whatever value it has afterwards.
function updateDesiredTier(currentTier) {
    const $desiredTier = $('#desiredTier');
    const currentDesiredTier = parseInt($desiredTier.val());
    if (currentDesiredTier < currentTier) {
        // This doesn't trigger change handlers which is nice.
        $desiredTier.val("" + currentTier);
        return currentTier;
    }
    return currentDesiredTier;
}

// Update the current tier if it needs updating and return whatever value it has afterwards.
function updateCurrentTier(desiredTier) {
    const $currentTier = $('#currentTier');
    const currentTierVal = parseInt($currentTier.val());
    if (currentTierVal > desiredTier) {
        // This doesn't trigger change handlers which is nice.
        $currentTier.val("" + desiredTier);
        return desiredTier
    }
    return currentTierVal;
}

function updateDesiredStats() {
    const cubeType = $('#cubeType').val();
    const currentTier = parseInt($('#currentTier').val());
    const desiredTier = parseInt($('#desiredTier').val());

    const cubeTypeMatches = maxCubeTier[cubeType] === desiredTier;
    const canPickStat = currentTier === desiredTier && cubeTypeMatches;
    const $desiredStats = $('#desiredStats');
    $desiredStats.attr("disabled", !canPickStat);
    if (canPickStat) {
        updateDesiredStatsOptions();
    }
    else {
        $desiredStats.empty();
        $desiredStats.append("<option id='any' value='any'>Any</option>");
    }
}
