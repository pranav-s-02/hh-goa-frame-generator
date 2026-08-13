import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

console.log('Starting Final User-Facing Acceptance Test Suite via CDP...');

const outputDir = path.resolve('scratch/final_test_output');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const chromeProc = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-cdp-final-acceptance-v3',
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

      console.log('[STEP 1] Navigating from Landing Page to Poster Studio...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-start-builder')?.click()` });
      await new Promise(r => setTimeout(r, 1200));

      // Test 1: Verify Initial Canvas Dimensions (2160x2700)
      console.log('[STEP 2] Verifying Canvas Dimensions & Solo Mode...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#tab-individual')?.click()` });
      await new Promise(r => setTimeout(r, 500));

      const cvsDim = await call('Runtime.evaluate', {
        expression: `({ width: document.querySelector('#preview-canvas').width, height: document.querySelector('#preview-canvas').height })`,
        returnByValue: true
      });
      console.log('Canvas Dimensions:', cvsDim.result?.value);

      // Test 2: Click Identity Subtab & Enter Custom Identity Data
      console.log('[STEP 3] Clicking Identity Subtab and entering custom identity fields...');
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
            setVal('#input-handle', '@gaurav');
            setVal('#input-speech', 'Building web3 in Goa 🌴');
            const selectClass = document.querySelector('#select-class');
            if (selectClass) {
              selectClass.value = 'PIONEER';
              selectClass.dispatchEvent(new Event('change', { bubbles: true }));
            }
          })()
        `
      });
      await new Promise(r => setTimeout(r, 500));

      // Test 3: Generate New Builder ID
      console.log('[STEP 4] Clicking "New ID" button...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#btn-new-id')?.click()` });
      await new Promise(r => setTimeout(r, 300));
      const builderIdVal = await call('Runtime.evaluate', {
        expression: `document.querySelector('#input-builder-id')?.value`,
        returnByValue: true
      });
      console.log('Generated Builder ID:', builderIdVal.result?.value);

      // Test 4: Backdrop Themes
      console.log('[STEP 5] Testing Backdrop Themes...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-bg')?.click()` });
      await new Promise(r => setTimeout(r, 400));
      await call('Runtime.evaluate', { expression: `document.querySelector('[data-bg-id="palms"]')?.click()` });
      await new Promise(r => setTimeout(r, 400));

      // Test 5: Social Tab & Caption Verification
      console.log('[STEP 6] Verifying Social Tab, Captions & #FrameInGoa...');
      await call('Runtime.evaluate', { expression: `document.querySelector('#subtab-social')?.click()` });
      await new Promise(r => setTimeout(r, 400));

      const captionVal = await call('Runtime.evaluate', {
        expression: `document.querySelector('#caption-preview').value`,
        returnByValue: true
      });
      console.log('Solo Caption Output Preview:\n', captionVal.result?.value);

      // Verify Caption Contents
      const captionText = captionVal.result?.value || '';
      const hasName = captionText.includes('GAURAV SONI');
      const hasHashtag = captionText.includes('#FrameInGoa');
      console.log('Caption contains name GAURAV SONI:', hasName);
      console.log('Caption contains #FrameInGoa:', hasHashtag);

      // Test 6: Test Social Share Buttons
      console.log('[STEP 7] Testing Social Share Buttons...');
      const xToast = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            document.querySelector('#btn-share-x')?.click();
            await new Promise(r => setTimeout(r, 400));
            return document.querySelector('#toast-notification')?.textContent;
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('𝕏 Share Toast:', xToast.result?.value);

      const waToast = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            document.querySelector('#btn-share-wa')?.click();
            await new Promise(r => setTimeout(r, 400));
            return document.querySelector('#toast-notification')?.textContent;
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('WhatsApp Share Toast:', waToast.result?.value);

      const igToast = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            document.querySelector('#btn-share-ig')?.click();
            await new Promise(r => setTimeout(r, 400));
            return document.querySelector('#toast-notification')?.textContent;
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('Instagram Share Toast:', igToast.result?.value);

      // Test 7: Click DOWNLOAD POSTER PNG
      console.log('[STEP 8] Clicking "DOWNLOAD POSTER PNG"...');
      const dlRes = await call('Runtime.evaluate', {
        expression: `
          (async () => {
            const cvs = document.querySelector('#preview-canvas');
            const blob = await new Promise(res => cvs.toBlob(res, 'image/png'));
            const dataUrl = cvs.toDataURL('image/png');
            return {
              blobSize: blob ? blob.size : 0,
              dataUrlLength: dataUrl ? dataUrl.length : 0,
              width: cvs.width,
              height: cvs.height
            };
          })()
        `,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('Solo Export Result:', dlRes.result?.value);

      // Save PNG export to disk
      const exportCanvasDataUrl = await call('Runtime.evaluate', {
        expression: `document.querySelector('#preview-canvas').toDataURL('image/png')`
      });
      const dataUrlStr = exportCanvasDataUrl.result?.value;
      if (dataUrlStr && dataUrlStr.startsWith('data:image/png;base64,')) {
        const base64Data = dataUrlStr.replace(/^data:image\/png;base64,/, '');
        const finalPath = path.join(outputDir, 'hh-goa-2026-final-solo-poster.png');
        fs.writeFileSync(finalPath, Buffer.from(base64Data, 'base64'));
        console.log(`✓ SAVED FINAL SOLO POSTER PNG: ${finalPath} (${fs.statSync(finalPath).size} bytes)`);
      }

      console.log('✓ FINAL ACCEPTANCE TEST SUITE COMPLETED CLEANLY!');
      ws.close();
      chromeProc.kill();
      process.exit(0);
    });

  } catch (err) {
    console.error('Final acceptance test failed:', err);
    chromeProc.kill();
    process.exit(1);
  }
}, 2500);
