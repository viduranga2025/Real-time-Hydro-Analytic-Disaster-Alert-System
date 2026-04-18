// Initialize Water Level Chart
const ctx = document.getElementById('waterChart').getContext('2d');
let waterData = [2.1, 2.3, 2.5, 2.8, 3.0, 3.2];
let labels = ['12PM', '1PM', '2PM', '3PM', '4PM', '5PM'];

const waterChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: labels,
        datasets: [{
            label: 'Water Level (m)',
            data: waterData,
            borderColor: '#023e8a',
            backgroundColor: 'rgba(2, 62, 138, 0.1)',
            fill: true,
            tension: 0.4
        }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: false } } }
});

// Logic to simulate live updates
function updateWaterLevel() {
    // Generate random small increment or decrement
    const lastVal = waterData[waterData.length - 1];
    const newVal = lastVal + (Math.random() * 0.4 - 0.1); // Simulation
    
    // Update Data Array
    waterData.push(parseFloat(newVal.toFixed(2)));
    if(waterData.length > 8) waterData.shift(); // Keep only last 8 points
    
    // Update Labels
    const now = new Date();
    labels.push(now.getHours() + ":" + now.getMinutes());
    if(labels.length > 8) labels.shift();

    waterChart.update();

    // UI Updates
    document.getElementById('currentDepth').innerText = newVal.toFixed(1) + "m";
    const risk = (newVal / 6 * 100).toFixed(0);
    document.getElementById('riskPercent').innerText = risk + "%";

    // Threshold Check Logic (Alert System)
    checkRiskLevel(newVal);
}

function checkRiskLevel(level) {
    const status = document.getElementById('overallStatus');
    const alertBox = document.getElementById('alertContainer');

    if (level > 5.0) {
        status.innerText = "CRITICAL";
        status.style.background = "#d00000";
        addAlert("MAJOR FLOOD WARNING: Evacuate low-lying areas immediately!");
    } else if (level > 4.0) {
        status.innerText = "WARNING";
        status.style.background = "#ffb703";
        addAlert("Minor flood condition expected. Stay alert.");
    } else {
        status.innerText = "NORMAL";
        status.style.background = "#2d6a4f";
    }
}

function addAlert(msg) {
    const alertContainer = document.getElementById('alertContainer');
    // Prevent duplicate alerts
    if (!alertContainer.innerHTML.includes(msg)) {
        alertContainer.innerHTML = `
            <div class="alert-item">
                <strong><i class="fa-solid fa-bell"></i> Alert:</strong>
                <p style="margin: 5px 0 0; font-size: 13px;">${msg}</p>
            </div>
        ` + alertContainer.innerHTML;
    }
}

// Run simulation every 5 seconds
setInterval(updateWaterLevel, 5000);