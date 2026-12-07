function loaderOn() {
  $('#loader1').show();
  $('#loader2').show();
  setTimeout(runCalculator, 100);
}

function loaderOff() {
  $('#loader1').hide();
  $('#loader2').hide()
}

function runCalculator() {
  var itemType = document.getElementById('itemType').value;
  var cubeType = document.getElementById('cubeType').value;
  var currentTier = parseInt(document.getElementById('currentTier').value);
  var itemLevel = parseInt(document.getElementById('itemLevel').value);
  var desiredTier = parseInt(document.getElementById('desiredTier').value);
  var DMT = false; // Quanah: no Double Miracle Time (checkbox removed)

  var desiredStat = document.getElementById('desiredStats').value;

  const anyStats = desiredStat === "any";
  const probabilityInputObject = translateInputToObject(desiredStat);
  const p = anyStats ? 1 : getProbability(desiredTier, probabilityInputObject, itemType, cubeType, itemLevel);
  var tier_up = getTierCosts(currentTier, desiredTier, cubeType, DMT)
  var stats = geoDistrQuantile(p)

  if (anyStats) {
    stats.mean = 0
    stats.median = 0
    stats.seventy_fifth = 0
    stats.eighty_fifth = 0
    stats.nintey_fifth = 0
  }

  outputStatsToUi(stats, tier_up, cubeType, itemLevel)
}


const calculateResults = function () {
  loaderOn();
  setTimeout(loaderOff, 100);
};

// Quanah: the reroll type follows the item. The Inspector's Mapaе (badge)
// is rerolled with Mapaе Fragments, not crystals; everything else uses the
// 20-crystal reroll. The badge is Lv. 160, so set the item level too.
function syncRerollTypeForItem() {
  const itemType = document.getElementById('itemType').value;
  if (itemType === 'badge') {
    document.getElementById('cubeType').value = 'mapae';
    document.getElementById('itemLevel').value = 160;
  } else {
    document.getElementById('cubeType').value = 'black';
  }
}


document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    $("#toast").toast('show')
  }, 1000)

  document.getElementById("currentTier").addEventListener("change", function () {
    const currentTier = parseInt($(this).val());
    const desiredTier = updateDesiredTier(currentTier);
    updateCubeType(desiredTier, currentTier);

    updateDesiredStats();
  });

  const $desiredStats = $('#desiredStats');
  document.getElementById('desiredTier').addEventListener("change", function () {
    const desiredTier = parseInt($('#desiredTier').val());
    const currentTier = updateCurrentTier(desiredTier);
    updateCubeType(desiredTier, currentTier);
    updateDesiredStats();
  });

  document.getElementById("itemType").addEventListener("change", function () {
    syncRerollTypeForItem();
    var desiredTier = document.getElementById('desiredTier').value
    if (desiredTier !== 0) {
      updateDesiredStats();
    }
  });

  document.getElementById("cubeType").addEventListener("change", function () {
    const desiredTier = parseInt($('#desiredTier').val());
    if (desiredTier !== 0) {
      updateDesiredStats();
    }
  });

  document.getElementById("statType").addEventListener("change", function () {
    const desiredTier = parseInt($('#desiredTier').val());
    if (desiredTier !== 0) {
      updateDesiredStats();
    }
  });


  document.getElementById("itemLevel").addEventListener("change", function () {
    var itemLevel = parseInt($(this).val());

    if (itemLevel < 71) {
      $desiredStats.empty();
      $desiredStats.append("<option value='N/A' disabled selected id='error_text'>Your item level must be greater than 71</option>");
      document.getElementById('calculateButton').disabled = true;
    } 
    else {
      if (document.getElementById('error_text')){
        $desiredStats.append("<option id='any' value='any'>Any</option>");
        removeElementIfExists("error_text");
      }
      updateDesiredStats();
      document.getElementById('calculateButton').disabled = false;
    }


  });

  document.getElementById("calculateButton").addEventListener("click", calculateResults);

  // Quanah: reroll type follows the item (badge -> Mapaе Fragments, else
  // the 20-crystal Bright/Black-equivalent reroll).
  syncRerollTypeForItem();
  // Populate the select options:
  updateDesiredStatsOptions();
}, false);
