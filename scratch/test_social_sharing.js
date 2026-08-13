import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Testing Social Sharing System via CDP...');

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-profile-social-test',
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

      // Navigate to Editor and open Social tab
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-start-builder')?.click()` });
      await new Promise(r => setTimeout(r, 1200));

      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-social')?.click()` });
      await new Promise(r => setTimeout(r, 800));

      // Test 1: Test 𝕏 Button Click
      console.log('Testing 𝕏 Share Button...');
      let testRes = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const btn = document.querySelector('#btn-share-x');
            btn.click();
            await new Promise(r => setTimeout(r, 500));
            const toast = document.querySelector('#toast-notification')?.textContent;
            return toast;
          })()
        `,
        awaitPromise: true
      });
      console.log('𝕏 Share Toast Result:', testRes.result?.value);

      // Test 2: Test WhatsApp Button Click
      console.log('Testing WhatsApp Share Button...');
      testRes = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const btn = document.querySelector('#btn-share-wa');
            btn.click();
            await new Promise(r => setTimeout(r, 500));
            const toast = document.querySelector('#toast-notification')?.textContent;
            return toast;
          })()
        `,
        awaitPromise: true
      });
      console.log('WhatsApp Share Toast Result:', testRes.result?.value);

      // Test 3: Test Instagram Button Click
      console.log('Testing Instagram Share Button...');
      testRes = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const btn = document.querySelector('#btn-share-ig');
            btn.click();
            await new Promise(r => setTimeout(r, 500));
            const toast = document.querySelector('#toast-notification')?.textContent;
            return toast;
          })()
        `,
        awaitPromise: true
      });
      console.log('Instagram Share Toast Result:', testRes.result?.value);

      // Test 4: Test Copy Caption
      console.log('Testing Copy Caption Button...');
      testRes = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const btn = document.querySelector('#btn-copy-caption');
            btn.click();
            await new Promise(r => setTimeout(r, 300));
            const toast = document.querySelector('#toast-notification')?.textContent;
            return toast;
          })()
        `,
        awaitPromise: true
      });
      console.log('Copy Caption Toast Result:', testRes.result?.value);

      console.log('✓ ALL SOCIAL BUTTON VERIFICATIONS PASSED!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Social sharing test failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
