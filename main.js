const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const START_URL = 'https://discord.com/app';
const BG = '#070A11';

// Fenêtres de connexion autorisées à s'ouvrir dans l'app (Google, Apple, Microsoft)
const AUTH_HOSTS = /(^|\.)(accounts\.google\.com|appleid\.apple\.com|login\.microsoftonline\.com|login\.live\.com)$/;
// Pages qui restent dans la fenêtre principale
const APP_HOSTS = /(^|\.)(discord\.com|discordapp\.com|discord\.gg)$/;

// User agent standard de Chromium (sans le nom de l'application ni « Electron »)
app.userAgentFallback = app.userAgentFallback
  .replace(/\s+Electron\/[\d.]+/i, '')
  .replace(/\s+privahost-discord\/[\d.]+/i, '');

if (!app.requestSingleInstanceLock()) {
  app.quit();
}

let win;

function offlinePage() {
  const html = `<!doctype html><meta charset="utf-8"><body style="margin:0;background:${BG};color:#E8EEF9;
    font-family:-apple-system,Helvetica,Arial,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center">
    <div><h2 style="font-weight:600">Impossible de joindre Discord</h2>
    <p style="color:#8C99AE">Vérifiez votre connexion Internet.</p>
    <button onclick="location.href='${START_URL}'" style="background:#4C86FF;color:#fff;border:0;border-radius:10px;padding:10px 22px;font-size:15px;cursor:pointer">Réessayer</button></div>`;
  return 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 700,
    minHeight: 480,
    title: 'PrivaHost · Discord',
    backgroundColor: BG,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    let host = '';
    try { host = new URL(url).hostname; } catch (e) { return { action: 'deny' }; }
    if (AUTH_HOSTS.test(host)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: { width: 520, height: 720, title: 'Connexion', backgroundColor: '#ffffff' }
      };
    }
    if (APP_HOSTS.test(host)) {
      win.loadURL(url);
      return { action: 'deny' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('did-fail-load', (e, code, desc, url, isMainFrame) => {
    if (isMainFrame && code !== -3) win.loadURL(offlinePage());
  });

  win.loadURL(START_URL);
}

function buildMenu() {
  const template = [
    { role: 'appMenu' },
    { role: 'editMenu' },
    {
      label: 'Affichage',
      submenu: [
        { label: 'Recharger', accelerator: 'CmdOrCtrl+R', click: () => win && win.reload() },
        { label: 'Page précédente', accelerator: 'CmdOrCtrl+Left', click: () => win && win.webContents.goBack() },
        { label: 'Page suivante', accelerator: 'CmdOrCtrl+Right', click: () => win && win.webContents.goForward() },
        { type: 'separator' },
        { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    { role: 'windowMenu' }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => { app.quit(); });
