document.addEventListener('DOMContentLoaded', () => {

    const cpuUsageText = document.getElementById("cpuUsage");
    const vramTotalText = document.getElementById("vramTotal");
    const vramUsedText = document.getElementById("vramUsed");
    const vramPercentageText = document.getElementById("memoryPercentage");
    const vramTemperatureText = document.getElementById("temperature");
    const ramTotalText = document.getElementById("ramTotal");
    const ramFreeText = document.getElementById("ramFree");
    const ramUsedText = document.getElementById("ramUsed");

    const ctx = document.getElementById('cpuChart').getContext('2d');
    const cpuChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'CPU Usage %',
                data: [],
                borderColor: 'rgba(0, 170, 255, 1)',
                backgroundColor: 'rgba(0, 170, 255, 0.2)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: '#888888' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                x: {
                    ticks: { color: '#888888' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            maintainAspectRatio: false
        }
    });

    setInterval(async () => {
        const info = (await window.api.sysmetrics());

        if (!info) return;

        cpuUsageText.innerText = info.cpuUsage;

        if (info.gpuStats) {
            vramTotalText.innerText = info.gpuStats.memoryTotal;
            vramUsedText.innerText = info.gpuStats.vramUsed;
            vramPercentageText.innerText = info.gpuStats.memoryUsed;
            vramTemperatureText.innerText = info.gpuStats.temperature;
        }

        ramTotalText.innerText = info.memoryUsage.total;
        ramFreeText.innerText = info.memoryUsage.free;
        ramUsedText.innerText = info.memoryUsage.used;

        const chartData = cpuChart.data;
        const now = new Date().toLocaleTimeString();

        chartData.labels.push(now);
        chartData.datasets[0].data.push(info.cpuUsage);

        if (chartData.labels.length > 20) {
            chartData.labels.shift();
            chartData.datasets[0].data.shift();
        }

        cpuChart.update('none');

    }, 2000);
});

