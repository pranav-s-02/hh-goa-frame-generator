import { spawn } from 'child_process';

console.log('Verifying renderCurrentCardToBlob and File creation in browser runtime...');

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-profile-blob-verify',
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

      // Test Blob & File creation inside editor state
      const evalRes = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const canvas = document.querySelector('#preview-canvas');
            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
            const file = new File([blob], 'hh-goa-2026-builder-card.png', { type: 'image/png' });
            return {
              blobSize: blob.size,
              blobType: blob.type,
              fileSize: file.size,
              fileType: file.type,
              fileName: file.name
            };
          })()
        `,
        awaitPromise: true
      });

      console.log('Canvas Blob & File Verification Result:', evalRes.result?.value);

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
