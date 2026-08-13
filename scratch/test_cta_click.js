import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Inspecting Landing Page DOM structure via CDP...');

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-cta-debug',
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

      await new Promise(r => setTimeout(r, 1000));

      const domRes = await call('Runtime.evaluate', {
        expression: `document.getElementById('app')?.innerHTML`
      });
      console.log('App DOM HTML length:', domRes.result?.value?.length);

      const btnRes = await call('Runtime.evaluate', {
        expression: `
          (() => {
            const btn = document.querySelector('#cta-create') || document.querySelector('.cta-primary');
            if (!btn) return { error: 'No CTA button found in DOM' };
            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const topEl = document.elementFromPoint(cx, cy);
            return {
              id: btn.id,
              tag: btn.tagName,
              rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
              topElement: topEl ? { tag: topEl.tagName, class: topEl.className, id: topEl.id } : null,
              isTopElement: topEl === btn || btn.contains(topEl)
            };
          })()
        `,
        returnByValue: true
      });
      console.log('Button DOM Inspection:', JSON.stringify(btnRes.result?.value, null, 2));

      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Debug failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
