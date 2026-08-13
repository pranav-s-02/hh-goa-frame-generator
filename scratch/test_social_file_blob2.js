import { spawn } from 'child_process';

console.log('Testing renderCurrentCardToBlob from editor with returnByValue...');

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-profile-blob-verify3',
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

      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-start-builder')?.click()` });
      await new Promise(r => setTimeout(r, 1500));

      const evalRes = await call('Runtime.evaluate', {
        expression: `
          new Promise((resolve) => {
            const cvs = document.querySelector('#preview-canvas');
            if (cvs.toBlob) {
              cvs.toBlob(blob => {
                const file = new File([blob], 'hh-goa-2026-builder-card.png', { type: 'image/png' });
                resolve({
                  blobSize: blob ? blob.size : 0,
                  blobType: blob ? blob.type : 'none',
                  fileSize: file ? file.size : 0,
                  fileType: file ? file.type : 'none',
                  fileName: file ? file.name : 'none'
                });
              }, 'image/png');
            } else {
              resolve({ blobSize: -1 });
            }
          })
        `,
        awaitPromise: true,
        returnByValue: true
      });

      console.log('Result:', JSON.stringify(evalRes.result?.value, null, 2));

      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Verification failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
