const puppeteer = require('puppeteer-core');

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true
  });
  const page = await browser.newPage();

  const failedRequests = [];
  page.on('response', response => {
    const url = response.url();
    const status = response.status();
    if (status >= 400 && (url.includes('assets') || url.includes('.png') || url.includes('.svg') || url.includes('.jpg') || url.includes('.webp'))) {
      failedRequests.push({ url, status });
    }
  });

  console.log('--- TESTING LANDING PAGE ASSETS ---');
  await page.goto('http://localhost:4173/hh-goa-frame-generator/', { waitUntil: 'networkidle0' });

  // Check landing images
  const landingImages = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map(img => ({
      src: img.src,
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight
    }));
  });

  console.log('Landing images found:', landingImages.length);
  landingImages.forEach(img => {
    console.log(`  ${img.naturalWidth > 0 ? '✓ OK' : '❌ BROKEN'}: ${img.src} (${img.naturalWidth}x${img.naturalHeight})`);
  });

  console.log('\n--- TESTING EDITOR STUDIO ASSETS ---');
  await page.click('#cta-create');
  await new Promise(r => setTimeout(r, 1500));

  const editorImages = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map(img => ({
      src: img.src,
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight
    }));
  });

  console.log('Editor images found:', editorImages.length);
  editorImages.forEach(img => {
    console.log(`  ${img.naturalWidth > 0 ? '✓ OK' : '❌ BROKEN'}: ${img.src} (${img.naturalWidth}x${img.naturalHeight})`);
  });

  console.log('\n--- FAILED NETWORK REQUESTS ---');
  console.log('Failed asset count:', failedRequests.length);
  failedRequests.forEach(req => console.log(`  ❌ ${req.status} ${req.url}`));

  await browser.close();
})();
