const { app, BrowserWindow, Menu, Tray, Notification, shell, ipcMain } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater');

// Keep a global reference of the window object
let mainWindow = null;
let tray = null;

// Production URL - change this to your deployed website
const WEBSITE_URL = 'https://grupoft.pt';

// Development mode check
const isDev = process.env.NODE_ENV === 'development';

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    icon: path.join(__dirname, 'resources', 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    titleBarStyle: 'default',
    autoHideMenuBar: false,
    backgroundColor: '#000000',
    show: false, // Don't show until ready
  });

  // Load the website
  mainWindow.loadURL(isDev ? 'http://localhost:3000' : WEBSITE_URL);

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Focus the window
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.focus();
  });

  // Open external links in default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // Allow internal navigation
    if (url.startsWith(WEBSITE_URL) || url.startsWith('http://localhost')) {
      return { action: 'allow' };
    }
    // Open external links in default browser
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Handle navigation to external URLs
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(WEBSITE_URL) && !url.startsWith('http://localhost')) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  // Handle window close - minimize to tray instead
  mainWindow.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      mainWindow.hide();
      
      // Show notification that app is still running
      if (Notification.isSupported()) {
        new Notification({
          title: 'GRUPO FT',
          body: 'A aplicação continua a correr em segundo plano',
          icon: path.join(__dirname, 'resources', 'icon.png'),
        }).show();
      }
    }
    return false;
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Create application menu
  createMenu();
}

function createMenu() {
  const template = [
    {
      label: 'Ficheiro',
      submenu: [
        {
          label: 'Página Inicial',
          accelerator: 'CmdOrCtrl+H',
          click: () => {
            mainWindow.loadURL(WEBSITE_URL);
          },
        },
        {
          label: 'Loja',
          accelerator: 'CmdOrCtrl+L',
          click: () => {
            mainWindow.loadURL(`${WEBSITE_URL}/shop`);
          },
        },
        { type: 'separator' },
        {
          label: 'Atualizar',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            mainWindow.reload();
          },
        },
        { type: 'separator' },
        {
          label: 'Sair',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Alt+F4',
          click: () => {
            app.isQuitting = true;
            app.quit();
          },
        },
      ],
    },
    {
      label: 'Editar',
      submenu: [
        { label: 'Desfazer', accelerator: 'CmdOrCtrl+Z', role: 'undo' },
        { label: 'Refazer', accelerator: 'Shift+CmdOrCtrl+Z', role: 'redo' },
        { type: 'separator' },
        { label: 'Cortar', accelerator: 'CmdOrCtrl+X', role: 'cut' },
        { label: 'Copiar', accelerator: 'CmdOrCtrl+C', role: 'copy' },
        { label: 'Colar', accelerator: 'CmdOrCtrl+V', role: 'paste' },
        { label: 'Selecionar Tudo', accelerator: 'CmdOrCtrl+A', role: 'selectAll' },
      ],
    },
    {
      label: 'Ver',
      submenu: [
        {
          label: 'Ecrã Completo',
          accelerator: 'F11',
          click: () => {
            mainWindow.setFullScreen(!mainWindow.isFullScreen());
          },
        },
        { type: 'separator' },
        {
          label: 'Aumentar Zoom',
          accelerator: 'CmdOrCtrl+Plus',
          click: () => {
            const currentZoom = mainWindow.webContents.getZoomLevel();
            mainWindow.webContents.setZoomLevel(currentZoom + 0.5);
          },
        },
        {
          label: 'Diminuir Zoom',
          accelerator: 'CmdOrCtrl+-',
          click: () => {
            const currentZoom = mainWindow.webContents.getZoomLevel();
            mainWindow.webContents.setZoomLevel(currentZoom - 0.5);
          },
        },
        {
          label: 'Repor Zoom',
          accelerator: 'CmdOrCtrl+0',
          click: () => {
            mainWindow.webContents.setZoomLevel(0);
          },
        },
        { type: 'separator' },
        {
          label: 'Ferramentas de Desenvolvimento',
          accelerator: 'F12',
          click: () => {
            mainWindow.webContents.toggleDevTools();
          },
        },
      ],
    },
    {
      label: 'Ajuda',
      submenu: [
        {
          label: 'Sobre GRUPO FT',
          click: () => {
            mainWindow.loadURL(`${WEBSITE_URL}/contact`);
          },
        },
        {
          label: 'Contactar Suporte',
          click: () => {
            shell.openExternal('mailto:geral@grupoft.pt');
          },
        },
        { type: 'separator' },
        {
          label: 'Verificar Atualizações',
          click: () => {
            autoUpdater.checkForUpdatesAndNotify();
          },
        },
      ],
    },
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

function createTray() {
  const iconPath = path.join(__dirname, 'resources', 'icon.png');
  tray = new Tray(iconPath);
  
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Abrir GRUPO FT',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
        }
      },
    },
    {
      label: 'Loja',
      click: () => {
        if (mainWindow) {
          mainWindow.loadURL(`${WEBSITE_URL}/shop`);
          mainWindow.show();
          mainWindow.focus();
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Verificar Atualizações',
      click: () => {
        autoUpdater.checkForUpdatesAndNotify();
      },
    },
    { type: 'separator' },
    {
      label: 'Sair',
      click: () => {
        app.isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setToolTip('GRUPO FT - Peças Auto');
  tray.setContextMenu(contextMenu);

  // Double click to show window
  tray.on('double-click', () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

// Auto-updater events
autoUpdater.on('update-available', () => {
  if (Notification.isSupported()) {
    new Notification({
      title: 'Atualização Disponível',
      body: 'Uma nova versão está disponível. A transferir...',
      icon: path.join(__dirname, 'resources', 'icon.png'),
    }).show();
  }
});

autoUpdater.on('update-downloaded', () => {
  if (Notification.isSupported()) {
    const notification = new Notification({
      title: 'Atualização Pronta',
      body: 'A nova versão foi transferida. Reinicie para aplicar.',
      icon: path.join(__dirname, 'resources', 'icon.png'),
    });
    
    notification.on('click', () => {
      autoUpdater.quitAndInstall();
    });
    
    notification.show();
  }
});

// App events
app.whenReady().then(() => {
  createWindow();
  createTray();

  // Check for updates on startup (production only)
  if (!isDev) {
    autoUpdater.checkForUpdatesAndNotify();
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    } else if (mainWindow) {
      mainWindow.show();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    // Don't quit, just hide to tray
  }
});

app.on('before-quit', () => {
  app.isQuitting = true;
});

// Single instance lock
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    // Someone tried to run a second instance, focus our window
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}
