import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.whenReady().then(() => {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
  });

  // Use absolute path to your built react index.html
  mainWindow.loadFile(path.join(__dirname, '../../dist-react/index.html'));

  // Open devtools for debugging
  // mainWindow.webContents.openDevTools();
});
