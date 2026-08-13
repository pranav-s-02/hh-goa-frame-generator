import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Capturing screenshots for all 4 subtabs...');

const outputDir = path.resolve('scratch');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-profile-screens',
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

      // 1. Style Tab
      console.log('Capturing Style Tab...');
      let shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/subtab_01_style.png', Buffer.from(shot.data, 'base64'));

      // 2. Identity Tab
      console.log('Capturing Identity Tab...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-info')?.click()` });
      await new Promise(r => setTimeout(r, 800));
      shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/subtab_02_identity.png', Buffer.from(shot.data, 'base64'));

      // 3. Background Tab
      console.log('Capturing Background Tab...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-bg')?.click()` });
      await new Promise(r => setTimeout(r, 800));
      shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/subtab_03_background.png', Buffer.from(shot.data, 'base64'));

      // 4. Social Tab
      console.log('Capturing Social Tab...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-social')?.click()` });
      await new Promise(r => setTimeout(r, 800));
      shot = await call('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/subtab_04_social.png', Buffer.from(shot.data, 'base64'));

      console.log('✓ ALL 4 SUBTAB SCREENSHOTS CAPTURED CLEANLY!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Screenshot capture failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
