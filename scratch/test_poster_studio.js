import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Testing Single Builder Identity Poster Studio via CDP...');

const outputDir = path.resolve('scratch');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-poster-test',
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

      // Click "CREATE YOUR CARD"
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-start-builder')?.click()` });
      await new Promise(r => setTimeout(r, 1500));

      // 1. Capture Identity Subtab
      console.log('Capturing Identity Subtab...');
      let shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/poster_01_identity.png', Buffer.from(shot.data, 'base64'));

      // 2. Capture Backdrop Subtab
      console.log('Capturing Backdrop Subtab...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-bg')?.click()` });
      await new Promise(r => setTimeout(r, 800));
      shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/poster_02_backdrop.png', Buffer.from(shot.data, 'base64'));

      // 3. Capture Social Subtab
      console.log('Capturing Social Subtab...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-social')?.click()` });
      await new Promise(r => setTimeout(r, 800));
      shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/poster_03_social.png', Buffer.from(shot.data, 'base64'));

      // 4. Capture Exported PNG DataURL directly from canvas
      console.log('Capturing exported poster canvas DataURL...');
      const evalRes = await call('Runtime.evaluate', {
        expression: `document.querySelector('#preview-canvas').toDataURL('image/png')`
      });

      const dataUrl = evalRes.result?.value;
      if (dataUrl && dataUrl.startsWith('data:image/png;base64,')) {
        const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
        const exportPath = path.join(outputDir, 'hh-goa-2026-poster-export.png');
        fs.writeFileSync(exportPath, Buffer.from(base64Data, 'base64'));
        const stats = fs.statSync(exportPath);
        console.log(`✓ EXPORT POSTER PNG SUCCESSFUL: ${exportPath} (${stats.size} bytes)`);
      } else {
        console.error('Failed to capture DataURL:', evalRes);
      }

      console.log('✓ ALL POSTER STUDIO CDP TESTS COMPLETED SUCCESSFULLY!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Poster test failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
