import { spawn } from 'child_process';
import fs from 'fs';

console.log('Launching Headless Chrome for CDP testing...');

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-profile-final',
  '--window-size=1400,900',
  'http://localhost:4173'
]);

setTimeout(async () => {
  try {
    const res = await fetch('http://localhost:9222/json');
    const tabs = await res.json();
    console.log('Available CDP tabs:', tabs.length);
    const tab = tabs[0];
    if (!tab || !tab.webSocketDebuggerUrl) {
      console.error('No WS debugger URL');
      chromeProc.kill();
      process.exit(1);
    }

    const wsUrl = tab.webSocketDebuggerUrl;
    console.log('Connecting to WS:', wsUrl);

    const ws = new WebSocket(wsUrl);
    let msgId = 1;
    const callbacks = new Map();

    ws.addEventListener('open', async () => {
      console.log('CDP WebSocket connected!');

      function send(method, params = {}) {
        return new Promise((resolve, reject) => {
          const id = msgId++;
          callbacks.set(id, { resolve, reject });
          ws.send(JSON.stringify({ id, method, params }));
        });
      }

      ws.addEventListener('message', (evt) => {
        const msg = JSON.parse(evt.data.toString());
        if (msg.id && callbacks.has(msg.id)) {
          const cb = callbacks.get(msg.id);
          callbacks.delete(msg.id);
          if (msg.error) cb.reject(msg.error);
          else cb.resolve(msg.result);
        }
      });

      await send('Page.enable');
      await send('Runtime.enable');

      // Click "CREATE YOUR CARD"
      console.log('Clicking "CREATE YOUR CARD"...');
      await send('Runtime.evaluate', {
        expression: `document.querySelector('#btn-start-builder')?.click()`
      });

      await new Promise(r => setTimeout(r, 1200));

      // Capture screenshot of Editor (Default Style: Builder Pass)
      console.log('Capturing Editor default screenshot...');
      const shot1 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/editor_01_builder_pass.png', Buffer.from(shot1.data, 'base64'));

      // Switch to Cyber Tropical (Style 2)
      console.log('Switching to Cyber Tropical...');
      await send('Runtime.evaluate', {
        expression: `document.querySelector('[data-style-id="cyber-tropical"]')?.click()`
      });
      await new Promise(r => setTimeout(r, 600));
      const shot2 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/editor_02_cyber_tropical.png', Buffer.from(shot2.data, 'base64'));

      // Switch to Identity Tab
      console.log('Switching to Identity Tab...');
      await send('Runtime.evaluate', {
        expression: `document.querySelector('#subtab-info')?.click();`
      });
      await new Promise(r => setTimeout(r, 600));
      const shot3 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/editor_03_identity.png', Buffer.from(shot3.data, 'base64'));

      // Switch to Background Tab
      console.log('Switching to Background Tab & selecting Goa Sunrise...');
      await send('Runtime.evaluate', {
        expression: `
          document.querySelector('#subtab-bg')?.click();
          document.querySelector('[data-bg-id="sunrise"]')?.click();
        `
      });
      await new Promise(r => setTimeout(r, 600));
      const shot4 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/editor_04_bg.png', Buffer.from(shot4.data, 'base64'));

      // Switch to Social Tab
      console.log('Switching to Social Tab...');
      await send('Runtime.evaluate', {
        expression: `document.querySelector('#subtab-social')?.click();`
      });
      await new Promise(r => setTimeout(r, 600));
      const shot5 = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('scratch/editor_05_social.png', Buffer.from(shot5.data, 'base64'));

      // Trigger Download PNG
      console.log('Triggering Download PNG...');
      await send('Runtime.evaluate', {
        expression: `document.querySelector('#btn-download')?.click()`
      });
      await new Promise(r => setTimeout(r, 1200));

      console.log('ALL BROWSER CDP ACTIONS COMPLETED SUCCESSFULLY!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('CDP error:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2000);
