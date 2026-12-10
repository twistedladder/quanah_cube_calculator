// Returns the value at a given percentile in a sorted numeric array.
// "Linear interpolation between closest ranks" method
var CREATED_CHART = false

function loaderOn() {
    $('#loader1').show();
    $('#loader2').show();
    setTimeout(do_stuff, 100);
}

function loaderOff() {
    $('#loader1').hide();
    $('#loader2').hide()
}

function percentile(arr, p) {
    if (arr.length === 0) return 0;
    if (typeof p !== 'number') throw new TypeError('p must be a number');
    if (p <= 0) return arr[0];
    if (p >= 1) return arr[arr.length - 1];

    var index = (arr.length - 1) * p,
        lower = Math.floor(index),
        upper = lower + 1,
        weight = index % 1;

    if (upper >= arr.length) return arr[lower];
    return arr[lower] * (1 - weight) + arr[upper] * weight;
}

// Returns the percentile of the given value in a sorted numeric array.
function percentRank(arr, v) {
    if (typeof v !== 'number') throw new TypeError('v must be a number');
    for (var i = 0, l = arr.length; i < l; i++) {
        if (v <= arr[i]) {
            while (i < l && v === arr[i]) i++;
            if (i === 0) return 0;
            if (v !== arr[i - 1]) {
                i += (v - arr[i - 1]) / (arr[i] - arr[i - 1]);
            }
            return i / l;
        }
    }
    return 1;
}

function standardDeviation(values) {
    var avg = average(values);

    var squareDiffs = values.map(function (value) {
        var diff = value - avg;
        var sqrDiff = diff * diff;
        return sqrDiff;
    });

    var avgSquareDiff = average(squareDiffs);

    var stdDev = Math.sqrt(avgSquareDiff);
    return stdDev;
}

function average(data) {
    var sum = data.reduce(function (sum, value) {
        return sum + value;
    }, 0);

    var avg = sum / data.length;
    return avg;
}

function median(values) {

    values.sort(function (a, b) {
        return a - b;
    });

    var half = Math.floor(values.length / 2);

    if (values.length % 2)
        return values[half];
    else
        return (values[half - 1] + values[half]) / 2.0;
}

function attemptCost(current_star, item_level, mode, item_type) {
    // Quanah: Mode 1 base cost from the per-level table (equipment, in
    // crystals) or the Mapae fragment table (badge, item_type 'mapae',
    // item_level ignored), multiplied by the Enhancement Mode multiplier
    // (modes only apply at 15+), rounded down. Returns null when the
    // equipment item level has no cost table. item_type omitted =
    // equipment, so existing calls keep working.
    var base_cost = getBaseCostForItem(current_star, item_type, item_level);
    if (base_cost === null) return null;
    var multiplier = 1;
    if (current_star >= 15 && QUANAH_MODES[current_star]) {
        multiplier = QUANAH_MODES[current_star][mode][2];
    }
    return Math.floor(base_cost * multiplier);
}

function grabColumnColors(boomsAmount, boomPercentiles) {
    let backgroundColors = [
        'rgba(75, 192, 192, 0.2)', // green
        'rgba(54, 162, 235, 0.2)', // blue
        'rgba(255, 205, 86, 0.2)', // yellow
        'rgba(255, 159, 64, 0.2)', // orange
        'rgba(255, 99, 132, 0.2)', // red
        'rgba(192, 192, 192, 0.2)',// gray
    ];
    let borderColors = [
        'rgb(75, 192, 192)',
        'rgb(54, 162, 235)',
        'rgb(255, 205, 86)',
        'rgb(255, 159, 64)',
        'rgb(255, 99, 132)',
        'rgb(192, 192, 192)',
    ];

    switch (true) {
        case boomsAmount == 0:
            return {
                background: backgroundColors[0],
                border: borderColors[0]
            };
        case boomsAmount <= boomPercentiles.median_booms:
            return {
                background: backgroundColors[1],
                border: borderColors[1]
            };
        case boomsAmount <= boomPercentiles.seventy_fifth_percentile_boom:
            return {
                background: backgroundColors[2],
                border: borderColors[2]
            };
        case boomsAmount <= boomPercentiles.eighty_fifth_percentile_boom:
            return {
                background: backgroundColors[3],
                border: borderColors[3]
            };
        case boomsAmount <= boomPercentiles.ninty_fifth_percentile_boom:
            return {
                background: backgroundColors[4],
                border: borderColors[4]
            };
        default:
            return {
                background: backgroundColors[5],
                border: borderColors[5]
            };
    }
}


function createCanvas(chartData, canvasId, chartContainer) {

    let canvas = document.createElement('canvas');
    canvas.setAttribute('id', canvasId);
    document.querySelector('#' + chartContainer).appendChild(canvas);

    let chart = new Chart(document.getElementById(canvasId), {
        type: 'bar',
        data: chartData,
        options: {
            plugins: {
                title: {
                    display: true,
                    text: 'Frequency Histogram',
                    padding: {
                        top: 30,
                        bottom: 20
                    },
                    font: { size: 20 }
                },
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        title: function (context) {
                            let label = context[0].label;
                            if (label == '0') return 'No Boom';
                            return label == '1' ? '1 Boom' : `${label} Booms`;
                        },
                        label: function (context) {
                            let trialsAmount = context.dataset.data.reduce((partialSum, a) => partialSum + a, 0);
                            return `${context.raw} occurrences (${context.raw * 100 / trialsAmount}%)`;
                        },
                    }
                },
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Boom Amount',
                        font: { size: 18 },
                    }
                },
                y: {}
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        }
    });
    return chart;
}
function updateBoomChart(boom_result_list, boomPercentiles) {
    let boomMap = boom_result_list.reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
    let colorMatrix = Array.from(boomMap.keys()).map(key => {
      return grabColumnColors(key, boomPercentiles);
    });
  
    let backgroundArray = colorMatrix.map(el => el.background);
    let borderArray = colorMatrix.map(el => el.border);
  
    const chartData = {
      labels: Array.from(boomMap.keys()),
      datasets: [{
        data: Array.from(boomMap.values()),
        backgroundColor: backgroundArray,
        borderColor: borderArray,
        borderWidth: 1
      }]
    };
  
    // Get the existing canvas and chart instance
    const canvas = document.getElementById('boom-chart');
    const chart = Chart.getChart(canvas);
  
    if (chart) {
      chart.data = chartData;
      chart.update();
    } else {
      console.error("Chart instance not found on canvas: boom-chart");
    }
    return chart
  }

function buildBoomChart(boom_result_list, boomPercentiles) {

    let boomMap = boom_result_list.reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
    let colorMatrix = Array.from(boomMap.keys()).map(key => {
        return grabColumnColors(key, boomPercentiles);
    });

    let backgroundArray = colorMatrix.map(el => el.background);
    let borderArray = colorMatrix.map(el => el.border);

    const chartData = {
        labels: Array.from(boomMap.keys()),
        datasets: [{
            data: Array.from(boomMap.values()),
            backgroundColor: backgroundArray,
            borderColor: borderArray,
            borderWidth: 1
        }]
    };
    // document.getElementById('boom-chart').remove();
    let chart = createCanvas(chartData, 'boom-chart', 'boom-chart-container');
    return chart;
}

function determineOutcome(current_star, mode, sunny_sunday) {
    /** Quanah: returns either "Success", "Maintain", or "Boom".
        No decrease, no 5/10/15, no star catching, no chance time.
        Failure that is not a boom is a maintain. */
    var rates = getRates(current_star, mode, sunny_sunday);
    var probability_success = rates[0];
    var probability_boom = rates[1];
    var outcome = Math.random();

    if (outcome <= probability_success) {
        return "Success"
    } else if (outcome < probability_success + probability_boom) {
        return "Boom"
    } else {
        return "Maintain"
    }
}

function performExperiment(current_stars, desired_star, item_level, mode, sunny_sunday, item_type) {
    /** returns [total_cost, total_booms, total_attempts] (cost in crystals
        for equipment, fragments for the Mapae badge), or null if the
        equipment level has no cost table */
    var current_star = current_stars;
    var total_crystals = 0;
    var total_booms = 0;
    var total_attempts = 0;

    while (current_star < desired_star) {
        var cost = attemptCost(current_star, item_level, mode, item_type);
        if (cost === null) return null;
        total_crystals = total_crystals + cost;
        total_attempts++;

        var outcome = determineOutcome(current_star, mode, sunny_sunday);

        if (outcome == "Success") {
            current_star++
        } else if (outcome == "Boom") {
            current_star = getBoomStar(current_star);
            total_booms++;
        }
        // Maintain: star stays the same, try again.
    }

    return [total_crystals, total_booms, total_attempts]
}

function repeatExperiment(total_trials, current_star, desired_star, item_level, mode, sunny_sunday, item_type) {
    //* return [average_cost, average_booms, crystal_result_list, boom_result_list, ..., average_attempts] */
    var total_crystals = 0;
    var total_booms = 0;
    var total_attempts = 0;
    var current_trial = 0;
    var crystal_result_list = [];
    var boom_result_list = [];

    while (current_trial < total_trials) {
        // One experiment per trial: cost and booms come from the SAME trial
        // (the original ran performExperiment twice, so its cost and boom
        // lists were from different trials).
        var trial = performExperiment(current_star, desired_star, item_level, mode, sunny_sunday, item_type);
        if (trial === null) return null;
        crystal_result_list.push(trial[0]);
        boom_result_list.push(trial[1]);

        total_crystals = total_crystals + trial[0];
        total_booms = total_booms + trial[1];
        total_attempts = total_attempts + trial[2];
        current_trial++;
    }
    var average_cost = parseFloat((total_crystals / total_trials).toFixed(0));
    var average_booms = parseFloat((total_booms / total_trials).toFixed(2));
    var average_attempts = parseFloat((total_attempts / total_trials).toFixed(1));

    var median_cost = median(crystal_result_list);
    var median_booms = median(boom_result_list);

    var max_cost = Math.max.apply(Math, crystal_result_list);
    var max_booms = Math.max.apply(Math, boom_result_list);

    var min_cost = Math.min.apply(Math, crystal_result_list);
    var min_booms = Math.min.apply(Math, boom_result_list);

    var crystal_std = 0 //parseFloat(standardDeviation(crystal_result_list).toFixed(0));
    var boom_std = 0 //parseFloat(standardDeviation(boom_result_list).toFixed(2));

    return [average_cost, average_booms, crystal_result_list, boom_result_list, median_cost, median_booms, max_cost, min_cost, max_booms, min_booms, crystal_std, boom_std, crystal_result_list, average_attempts]
}
//(successRate, maintainRate, decreaseRate, boomRate)
var boomChartObject;

function do_stuff() {
    if (boomChartObject) {
        boomChartObject.destroy();
    }
    let item_type_el = document.getElementById('item_type');
    let item_type = item_type_el ? item_type_el.value : 'equipment';
    let is_mapae = (item_type === 'mapae');
    let item_level = parseInt(document.getElementById('level').value);
    let current_star = parseInt(document.getElementById('cur_stars').value);
    let desired_star = parseInt(document.getElementById('target_stars').value);
    let mode = parseInt(document.getElementById('mode').value);
    let sunny_sunday = document.getElementById('sunny_sunday').checked;
    let total_trials = document.getElementById('trials').value;

    if (!is_mapae && getBaseCost(0, item_level) === null) {
        document.getElementById('result').style.display = 'none';
        document.getElementById('error-container').style.display = '';
        document.getElementById('error-msg').innerHTML =
            `<p style="color:#8b3687">Error: no Quanah cost table for item level ${item_level}. Costs were only measured for levels 120, 130, 140, 150, 160, 170, 180, 200, 210, 220, 230, 240, 250, 260, 270, 280, 290 and 300 (level 190 was not tested).</p>`
        return false
    }
    if (desired_star > QUANAH_MAX_STAR || desired_star < 0 || current_star < 0 || desired_star <= current_star) {
        document.getElementById('result').style.display = 'none';
        document.getElementById('error-container').style.display = '';
        document.getElementById('error-msg').innerHTML =
            `<p style="color:#8b3687">Error: Minimum Star Value is 0 and Maximum Star Value is ${QUANAH_MAX_STAR}, and target stars must be higher than current stars.</p>`
        return false
    }

    var result = repeatExperiment(total_trials, current_star, desired_star, item_level, mode, sunny_sunday, item_type);
    if (result === null) {
        document.getElementById('result').style.display = 'none';
        document.getElementById('error-container').style.display = '';
        document.getElementById('error-msg').innerHTML =
            `<p style="color:#8b3687">Error: no Quanah cost table for item level ${item_level}.</p>`
        return false
    }
    //result = [average_cost, average_booms, crystal_result_list, boom_result_list, median_cost, median_booms, max_cost, min_cost, max_booms, min_booms, crystal_std, boom_std, crystal_result_list]
    var average_crystals = result[0].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var average_booms = result[1];

    var median_cost = result[4].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var median_booms = result[5];

    var crystal_result_list = result[2];
    var boom_result_list = result[3];

    var max_cost = result[6].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var min_cost = result[7].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    var max_booms = result[8];
    var min_booms = result[9];

    var seventy_fifth_percentile = (percentile(crystal_result_list, 0.75).toFixed(0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var eighty_fifth_percentile = (percentile(crystal_result_list, 0.85).toFixed(0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var ninty_fifth_percentile = (percentile(crystal_result_list, 0.95).toFixed(0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    var seventy_fifth_percentile_boom = (percentile(boom_result_list, 0.75).toFixed(0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var eighty_fifth_percentile_boom = (percentile(boom_result_list, 0.85).toFixed(0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var ninty_fifth_percentile_boom = (percentile(boom_result_list, 0.95).toFixed(0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    var x_axis = is_mapae ? 'Fragment Cost' : 'Crystal Cost';
    var bar_data = crystal_result_list;
    var stat_title = is_mapae ? 'Mapae Fragment Stats' : 'Quanah Crystal Stats';
    var percentile_title = is_mapae ? 'Mapae Fragment Percentiles' : 'Quanah Crystal Percentiles';
    var currency = is_mapae ? 'fragments' : 'crystals'

    // Badge only: restoring a destroyed Mapae costs 100 Quanah Crystals
    // per boom, so surface the restore bill alongside the boom stats,
    // derived from the same boom list. Equipment shows no restore line
    // (no such figure is known for equipment — do not invent one).
    var restore_html = '';
    if (is_mapae) {
        var fmt = function (n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
        restore_html =
            'Average restore cost: ' + fmt(average_booms * QUANAH_MAPAE_RESTORE_CRYSTALS) + ' Quanah Crystals<br />' +
            'Median restore cost: ' + fmt(median_booms * QUANAH_MAPAE_RESTORE_CRYSTALS) + ' Quanah Crystals<br />' +
            'Range of restore cost: ' + fmt(min_booms * QUANAH_MAPAE_RESTORE_CRYSTALS) + ' - ' + fmt(max_booms * QUANAH_MAPAE_RESTORE_CRYSTALS) + ' Quanah Crystals<br />';
    }

    if (boomChartObject) {
        boomChartObject.destroy();
    }
    let boomPercentiles = {
        median_booms, seventy_fifth_percentile_boom, eighty_fifth_percentile_boom, ninty_fifth_percentile_boom
    };
    
    if (!CREATED_CHART){
    var boomChartObject = buildBoomChart(boom_result_list, boomPercentiles);
    CREATED_CHART = true
    }
    else {
    var boomChartObject = updateBoomChart(boom_result_list, boomPercentiles);
    }

    document.getElementById("boom-chart-container").style.display = '';
    document.getElementById('result').style.display = '';
    document.getElementById('error-container').style.display = 'none';

    document.getElementById('result').innerHTML =
        `
<div class="container secondarycon">
  <div class=" statBox statBox1" style="background-color:#aaa;">
    <h2 style="text-align:center;">${stat_title}</h2>
    	<p style="text-align:center;"">
    		Average cost: ${average_crystals}<br />
        Median cost: ${median_cost}<br />
        Range of cost: ${min_cost} - ${max_cost}<br />
    	</p>
  </div>
  <div class=" statBox statBox2" style="background-color:#bbb;">
    <h2 style="text-align:center;">${percentile_title}</h2>
    <p style="text-align:center;"">
    	75% chance within ${seventy_fifth_percentile} ${currency}<br />
    	85% chance within ${eighty_fifth_percentile} ${currency}<br />
    	95% chance within ${ninty_fifth_percentile} ${currency}<br />
    </p>
  </div>
  
  <div class=" statBox statBox3" style="background-color:#aaa;">
    <h2 style="text-align:center;"">Boom Stats</h2>
    	<p style="text-align:center;"">
    		Average booms: ${average_booms}<br />
    		Median booms: ${median_booms}<br />
    		Range of booms: ${min_booms} - ${max_booms}<br />
        ${restore_html}
    	</p>
  </div>
  <div class=" statBox statBox4" style="background-color:#bbb;">
    <h2 style="text-align:center;">Boom Percentiles</h2>
    <p style="text-align:center;"">
    	75% chance within ${seventy_fifth_percentile_boom} booms<br />
    	85% chance within ${eighty_fifth_percentile_boom} booms<br />
    	95% chance within ${ninty_fifth_percentile_boom} booms<br />
    </p>
  </div>
</div>
    `
}

// Current item type from the selector: 'equipment' (default) or 'mapae'.
function currentItemType() {
    var el = document.getElementById('item_type');
    return el ? el.value : 'equipment';
}

// Rebuilds the per-star cost/rate table for the selected item (Mode 1):
// equipment costs by item level in crystals, badge costs in fragments.
function buildCostTable() {
    var item_type = currentItemType();
    var is_mapae = (item_type === 'mapae');
    var level_el = document.getElementById('level');
    var level = level_el ? parseInt(level_el.value) : 200;
    var label = document.getElementById('cost-table-level');
    var currency_th = document.getElementById('cost-table-currency');
    var tbody = document.getElementById('cost-table-body');
    if (!tbody) return;
    if (label) label.textContent = is_mapae ? "Inspector's Mapae" : 'level ' + level;
    if (currency_th) currency_th.textContent = is_mapae ? 'Cost (fragments)' : 'Cost (crystals)';
    if (!is_mapae && getBaseCost(0, level) === null) {
        tbody.innerHTML = '<tr><td colspan="5">No cost table for this level yet.</td></tr>';
        return;
    }
    var html = '';
    for (var s = 0; s < QUANAH_MAX_STAR; s++) {
        var rates = getRates(s, 1, false);
        var cost = getBaseCostForItem(s, item_type, level);
        var drop = QUANAH_BOOM_DROP_TO[s] !== undefined ? QUANAH_BOOM_DROP_TO[s] + '\u2605' : '-';
        html += '<tr><td>' + s + '\u2605 \u2192 ' + (s + 1) + '\u2605</td><td>' + cost + '</td><td>' + (rates[0] * 100).toFixed(1) + '%</td><td>' + (rates[1] ? (rates[1] * 100).toFixed(1) + '%' : '-') + '</td><td>' + drop + '</td></tr>';
    }
    tbody.innerHTML = html;
}

// Item selector toggle: the badge has no item level, so hide/disable the
// level selector for it, and swap the explainer note / subtitle wording
// between crystals (equipment) and fragments (badge).
function updateItemTypeUI() {
    var is_mapae = (currentItemType() === 'mapae');
    var level_row = document.getElementById('level-row');
    var level_el = document.getElementById('level');
    if (level_row) level_row.style.display = is_mapae ? 'none' : '';
    if (level_el) level_el.disabled = is_mapae;
    var note = document.getElementById('quanah-note');
    if (note) {
        note.innerHTML = is_mapae
            ? "<strong>Inspector's Mapae: costs are in Mapae Fragments, not crystals or mesos.</strong> Reaching 1&ndash;5\u2605 costs 1 fragment per attempt, 6&ndash;10\u2605 costs 2, 11&ndash;15\u2605 costs 3, then 4 / 4 / 5 / 6 / 7 / 8 / 9 fragments to reach 16&ndash;22\u2605 (see the per-star table below). The badge has no item level. Success, boom, Enhancement Mode and Sunny Sunday behaviour is identical to equipment; Sunny Sunday cuts destruction by 30% only &mdash; its cost discount does not apply to fragments. <strong>Restoring a destroyed Mapae costs 100 Quanah Crystals per boom.</strong> Rates and costs are from masonym.dev, which gives no source attribution for its numbers."
            : "<strong>Costs are in Quanah Crystals, not mesos.</strong> Reaching 1&ndash;5\u2605 costs 10 crystals per attempt, 6&ndash;10\u2605 costs 20, 11&ndash;15\u2605 costs 30; 15\u2605+ costs rise with item level (see the per-star table below). Rates are Quanah rates from masonym.dev, not GMS/KMS rates. There is no 5/10/15, MVP discount, star catching, or chance time in Quanah. Sunny Sunday cuts destruction by 30% only \u2014 its cost discount does not apply to crystals.";
    }
    var subtitle = document.getElementById('head-subtitle');
    if (subtitle) {
        subtitle.textContent = is_mapae
            ? "Inspector's Mapae, in Mapae Fragments. A Quanah fork of MathBro's Star Force Calculator."
            : "Quanah Crystals only. A Quanah fork of MathBro's Star Force Calculator.";
    }
    buildCostTable();
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("calculateButton").addEventListener("click", function () {
        loaderOn();
        setTimeout(loaderOff, 100);
    });
    setTimeout(function () {
        $("#toast").toast('show')
    }, 1000)
    updateItemTypeUI();
    document.getElementById('level').addEventListener('change', buildCostTable);
    var item_type_el = document.getElementById('item_type');
    if (item_type_el) item_type_el.addEventListener('change', updateItemTypeUI);
});
