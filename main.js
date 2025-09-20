const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')
const { sysmetrics } = require("sysmetrics")
const fs = require('node:fs/promises');

const logFilePath = path.join(__dirname, 'metrics.csv');
const logHeader = 'timestamp,cpuUsage,ramUsed,gpuUsage,gpuTemp\n';

async function logMetrics(data) {
    try {
        const timestamp = new Date().toISOString();
        const cpuUsage = data.cpuUsage;
        const ramUsed = data.memoryUsage.used;
        const gpuUsage = data.gpuStats ? data.gpuStats.memoryUsed : 'N/A';
        const gpuTemp = data.gpuStats ? data.gpuStats.temperature : 'N/A';

        const csvRow = `${timestamp},${cpuUsage},${ramUsed},${gpuUsage},${gpuTemp}\n`;

        await fs.appendFile(logFilePath, csvRow, 'utf-8');
    } catch (error) {
        console.error('Failed to log metrics:', error);
    }
}

async function initializeLogFile() {
    fs.writeFile(logFilePath, [logHeader], (err) => {
        console.error(err)
    })
}

ipcMain.handle('get-metrics', async () => {
    try {
        const [cpuUsage, memoryUsage, gpuStats, topCpuProcesses] = await Promise.all([
            sysmetrics.getCpuUsage(),
            sysmetrics.getMemoryUsage(),
            sysmetrics.getGpuInfo().getCurrentGpuStats(),
            sysmetrics.getTopProcesses({ sortBy: 'cpu', limit: 5 }),
        ]);

        const metrics = { cpuUsage, memoryUsage, gpuStats };
        await logMetrics(metrics);
        return metrics;
    } catch (error) {
        console.error("Failed to get metrics in main process:", error);
        return null;
    }
})

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    })

    win.loadFile('index.html')
}

app.whenReady().then(() => {
    initializeLogFile();
    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow()
        }
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})