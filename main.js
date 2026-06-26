// DGA Yağ Analiz Programı — Electron masaüstü sarmalayıcı
// Veriler, programın KURULU OLDUĞU klasördeki "Veriler" alt klasörüne yazılır
// (taşınabilir; seçilen kurulum yerinde saklanır). Bu yüzden yazılabilir bir
// klasöre kurulum önerilir (ör. D:\DGA  veya  Belgeler altındaki bir klasör).

const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// --- Verileri exe'nin yanındaki "Veriler" klasörüne yönlendir ---
try {
  const exeDir = path.dirname(app.getPath('exe'));   // kurulum klasörü
  const dataDir = path.join(exeDir, 'Veriler');
  fs.mkdirSync(dataDir, { recursive: true });
  // Yazma testi — klasör yazılabilir değilse (ör. Program Files, admin yok) varsayılana düş
  const probe = path.join(dataDir, '.yazma_testi');
  fs.writeFileSync(probe, 'ok');
  fs.unlinkSync(probe);
  app.setPath('userData', dataDir);                  // localStorage + IndexedDB buraya
} catch (e) {
  // Yazılamıyorsa Electron varsayılan kullanıcı klasörüne (AppData) kaydeder — program yine çalışır
}

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1320,
    height: 880,
    minWidth: 1000,
    minHeight: 640,
    icon: path.join(__dirname, 'icon.png'),   // varsa simge; yoksa Electron varsayılanı
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  // Rapor penceresi (window.open) için: yeni pencereye izin ver
  win.webContents.setWindowOpenHandler(() => ({ action: 'allow' }));
  win.loadFile(path.join(__dirname, 'DGA_Yag_Analiz_Programi.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
