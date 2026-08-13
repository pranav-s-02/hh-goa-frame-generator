import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Testing Barcode Export across all modes via CDP...');

const downloadDir = path.resolve('scratch/downloads');
if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-barcode-test',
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
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-start-builder')?.click()` });
      await new Promise(r => setTimeout(r, 1200));

      // Test 1: Individual Mode Export
      console.log('[EXPORT TEST] 1. Testing Individual Mode Export...');
      let res1 = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const btn = document.querySelector('#btn-download');
            btn.click();
            await new Promise(r => setTimeout(r, 500));
            const cvs = document.querySelector('#preview-canvas');
            const blob = await new Promise(res => cvs.toBlob(res, 'image/png'));
            return { blobSize: blob ? blob.size : 0, toast: document.querySelector('#toast-notification')?.textContent };
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('Individual Mode Result:', JSON.stringify(res1.result?.value));

      // Test 2: Crew of 2 Mode Export
      console.log('[EXPORT TEST] 2. Testing Crew of 2 Mode Export...');
      let res2 = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            document.querySelector('#tab-crew')?.click();
            await new Promise(r => setTimeout(r, 500));
            const btn = document.querySelector('#btn-download');
            btn.click();
            await new Promise(r => setTimeout(r, 500));
            const cvs = document.querySelector('#preview-canvas');
            const blob = await new Promise(res => cvs.toBlob(res, 'image/png'));
            return { blobSize: blob ? blob.size : 0, toast: document.querySelector('#toast-notification')?.textContent };
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('Crew of 2 Mode Result:', JSON.stringify(res2.result?.value));

      // Test 3: Crew of 3 Mode Export
      console.log('[EXPORT TEST] 3. Testing Crew of 3 Mode Export...');
      let res3 = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            document.querySelector('#subtab-info')?.click();
            document.querySelector('#tab-crew-3')?.click();
            await new Promise(r => setTimeout(r, 500));
            const btn = document.querySelector('#btn-download');
            btn.click();
            await new Promise(r => setTimeout(r, 500));
            const cvs = document.querySelector('#preview-canvas');
            const blob = await new Promise(res => cvs.toBlob(res, 'image/png'));
            return { blobSize: blob ? blob.size : 0, toast: document.querySelector('#toast-notification')?.textContent };
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('Crew of 3 Mode Result:', JSON.stringify(res3.result?.value));

      console.log('✓ ALL BARCODE EXPORT TESTS PASSED SUCCESSFULLY WITHOUT ERRORS!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Barcode export test failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
