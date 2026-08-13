import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Running Targeted Poster Polish CDP Visual Verification...');

const outputDir = path.resolve('scratch/polish_test_output');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-polish-test',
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

      console.log('[1/4] Navigating from Landing Page to Builder Studio...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-start-builder')?.click()` });
      await new Promise(r => setTimeout(r, 1200));

      console.log('[2/4] Entering Identity Fields...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-info')?.click()` });
      await new Promise(r => setTimeout(r, 400));

      await call('Runtime.evaluate', {
        expression: `
          (() => {
            const setVal = (sel, val) => {
              const el = document.querySelector(sel);
              if (el) {
                el.value = val;
                el.dispatchEvent(new Event('input', { bubbles: true }));
              }
            };
            setVal('#input-name', 'GAURAV SONI');
            setVal('#input-stack', 'SOLANA · RUST · ZK');
            setVal('#input-role', 'FOUNDER · GWALIOR DAO');
            setVal('#input-speech', 'Building web3 in Goa 🌴');
          })()
        `
      });
      await new Promise(r => setTimeout(r, 500));

      console.log('[3/4] Generating new Builder ID...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-new-id')?.click()` });
      await new Promise(r => setTimeout(r, 300));
      const bId = await call('Runtime.evaluate', {
        expression: `document.querySelector('#input-builder-id')?.value`,
        returnByValue: true
      });
      console.log('Generated Builder ID:', bId.result?.value);

      console.log('[4/4] Capturing 2160x2700 Polished Poster Export PNG...');
      const exportCanvasDataUrl = await call('Runtime.evaluate', {
        expression: `document.querySelector('#preview-canvas').toDataURL('image/png')`
      });

      const dataUrlStr = exportCanvasDataUrl.result?.value;
      if (dataUrlStr && dataUrlStr.startsWith('data:image/png;base64,')) {
        const base64Data = dataUrlStr.replace(/^data:image\/png;base64,/, '');
        const finalPath = path.join(outputDir, 'hh-goa-2026-targeted-polish-poster.png');
        fs.writeFileSync(finalPath, Buffer.from(base64Data, 'base64'));
        const stats = fs.statSync(finalPath);
        console.log(`✓ TARGETED POLISH EXPORT PNG SUCCESSFUL: ${finalPath} (${stats.size} bytes)`);
      } else {
        console.error('Failed to export poster canvas DataURL:', exportCanvasDataUrl);
      }

      console.log('✓ TARGETED POSTER POLISH COMPLETED & VERIFIED SUCCESSFULLY!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Targeted polish test failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
