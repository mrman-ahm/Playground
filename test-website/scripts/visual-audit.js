// scripts/visual-audit.js
import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const SCRATCH_DIR = '/home/mmm/.gemini/antigravity-cli/brain/a6e42cd9-e686-4b4a-a6a0-86ce3eb2538d/scratch';

async function runAudit() {
  if (!fs.existsSync(SCRATCH_DIR)) {
    fs.mkdirSync(SCRATCH_DIR, { recursive: true });
  }

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1500));

  // Capture Hero
  await page.screenshot({ path: path.join(SCRATCH_DIR, '01-hero.png') });
  console.log('Saved 01-hero.png');

  // 1. Desktop Object Centerpiece
  await page.evaluate(() => {
    const el = document.getElementById('the-object');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '02-object.png') });
  console.log('Saved 02-object.png');

  // 2. Desktop Campaign
  await page.evaluate(() => {
    const el = document.getElementById('campaign');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '03-campaign.png') });
  console.log('Saved 03-campaign.png');

  // 3. Desktop Collection
  await page.evaluate(() => {
    const el = document.getElementById('collection');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '04-collection.png') });
  console.log('Saved 04-collection.png');

  // 4. Desktop Materials
  await page.evaluate(() => {
    const el = document.getElementById('materials');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '05-materials.png') });
  console.log('Saved 05-materials.png');

  // 5. Desktop Manifesto
  await page.evaluate(() => {
    const el = document.getElementById('manifesto');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '06-manifesto.png') });
  console.log('Saved 06-manifesto.png');

  // 6. Desktop Hero Product (Frame Jacket)
  await page.evaluate(() => {
    const el = document.getElementById('hero-product');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '07-hero-product.png') });
  console.log('Saved 07-hero-product.png');

  // 7. Desktop Runway Archive
  await page.evaluate(() => {
    const el = document.getElementById('archive');
    if (el) window.scrollTo(0, el.offsetTop);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(SCRATCH_DIR, '08-archive.png') });
  console.log('Saved 08-archive.png');

  // 8. Test Bag Drawer interaction
  const bagButton = await page.$('button[aria-label*="Open shopping bag"]');
  if (bagButton) {
    await bagButton.click();
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(SCRATCH_DIR, '09-bag-drawer.png') });
    console.log('Saved 09-bag-drawer.png');
    // Close bag drawer
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 400));
  }

  // 9. Mobile Viewport (390x844)
  console.log('Switching to mobile viewport (390x844)...');
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(SCRATCH_DIR, 'mobile-hero.png') });
  console.log('Saved mobile-hero.png');

  await page.evaluate(() => document.getElementById('the-object')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(SCRATCH_DIR, 'mobile-object.png') });
  console.log('Saved mobile-object.png');

  await page.evaluate(() => document.getElementById('hero-product')?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(SCRATCH_DIR, 'mobile-hero-product.png') });
  console.log('Saved mobile-hero-product.png');

  await browser.close();
  console.log('Visual audit complete.');
}

runAudit().catch((err) => {
  console.error('Audit failed:', err);
  process.exit(1);
});
