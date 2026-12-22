const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

function loadConfig() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'app-config.json'), 'utf8'));
  } catch {
    return { window: { width: 900, height: 600, resizable: true, frame: true, maximized: false, alwaysOnTop: false, autoHideMenuBar: true, devTools: false } };
  }
}

function createWindow() {
  const cfg = loadConfig();
  const w = cfg.window || {};
  const mainWindow = new BrowserWindow({
    width: w.width || 900,
    height: w.height || 600,
    resizable: w.resizable !== false,
    frame: w.frame !== false,
    alwaysOnTop: Boolean(w.alwaysOnTop),
    autoHideMenuBar: w.autoHideMenuBar !== false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      devTools: Boolean(w.devTools)
    }
  });

  if (w.maximized) {
    mainWindow.maximize();
  }

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
