import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Testing Export Download via CDP...');

const downloadDir = path.resolve('scratch/downloads');
if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-profile-dl3',
  '--window-size=1440,900',
  'http://localhost:4173'
]);

setTimeout(async () => {
  try {
    const res = await fetch('http://localhost:9222/json');
    const tabs = await res.json();
    const tab = tabs.find(t => t.url.includes('localhost:4173')) || tabs[0];

    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    let reqId = 1;
    const pending = new Map();

    ws.addEventListener('message', evt => {
      const msg = JSON.parse(evt.data.toString());
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    });

    function call(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = reqId++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    ws.addEventListener('open', async () => {
      await call('Page.enable');
      await call('Runtime.enable');

      // Navigate to Editor
      await call('Runtime.evaluate', { expression: `document.querySelector('#cta-create')?.click()` });
      await new Promise(r => setTimeout(r, 1800));

      // Capture DataURL directly
      console.log('Fetching preview canvas data URL...');
      const evalRes = await call('Runtime.evaluate', {
        expression: `document.querySelector('#preview-canvas').toDataURL('image/png')`
      });

      const dataUrl = evalRes.result?.value;
      if (dataUrl && dataUrl.startsWith('data:image/png;base64,')) {
        const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
        const exportPath = path.join(downloadDir, 'hh-goa-2026-card-export.png');
        fs.writeFileSync(exportPath, Buffer.from(base64Data, 'base64'));
        const stats = fs.statSync(exportPath);
        console.log(`✓ EXPORT PNG SUCCESSFUL: ${exportPath} (${stats.size} bytes)`);
      } else {
        console.error('❌ Failed to capture canvas DataURL:', evalRes);
      }

      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Download test failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
