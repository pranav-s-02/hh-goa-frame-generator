
const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true
  });
  const page = await browser.newPage();
  
  // Desktop Editor test
  await page.setViewport({ width: 1400, height: 950 });
  await page.goto('http://localhost:4173/hh-goa-frame-generator/', { waitUntil: 'networkidle0' });
  await page.click('#cta-create');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'scratch/editor_desktop.png' });

  // Mobile Editor test
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.screenshot({ path: 'scratch/editor_mobile.png' });

  await browser.close();
})();
