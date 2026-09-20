import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const SCREENSHOT_DIR = path.resolve(process.cwd(), '.ai-design/screenshots');

async function run() {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  console.log('Launching browser for Porsche 992 GT3 R visual verification...');
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/chromium',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--disable-web-security',
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });

  console.log('Navigating to http://localhost:3000 ...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 45000 });

  // Wait for loading screen to clear (loadingProgress turns null and overlay disappears)
  console.log('Waiting for 3D Porsche GLB and circuit to calibrate...');
  await page.waitForSelector('canvas');
  await page.waitForFunction(() => {
    const text = document.body.innerText;
    return !text.includes('INITIALIZING') && !text.includes('CALIBRATING');
  }, { timeout: 60000 });

  // Focus canvas and unlock audio
  await page.click('canvas');
  await new Promise((r) => setTimeout(r, 1000));

  // 1. Initial Grid Capture
  console.log('Capturing 01_chase_grid.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'porsche_01_grid_start.png') });

  // 2. Accelerate down the straight
  console.log('Driving Porsche GT3 R down straight...');
  await page.keyboard.down('KeyW');
  await new Promise((r) => setTimeout(r, 2500));

  console.log('Capturing 02_high_speed_chase.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'porsche_02_high_speed_chase.png') });
  await page.keyboard.up('KeyW');

  // 3. Switch to Cockpit View
  console.log('Switching to Driver Cockpit View [KeyC]...');
  await page.keyboard.press('KeyC');
  await new Promise((r) => setTimeout(r, 800));

  console.log('Capturing 03_cockpit_view.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'porsche_03_cockpit_view.png') });

  // 4. Switch to Bumper View
  console.log('Switching to Bumper View [KeyC]...');
  await page.keyboard.press('KeyC');
  await new Promise((r) => setTimeout(r, 800));

  console.log('Capturing 04_bumper_view.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'porsche_04_bumper_view.png') });

  // 5. Return to Chase and Trigger Drift & Brake Glow
  console.log('Returning to Chase and initiating drift...');
  await page.keyboard.press('KeyC'); // back to chase
  await new Promise((r) => setTimeout(r, 500));

  // Accelerate + Steer + Handbrake
  await page.keyboard.down('KeyW');
  await page.keyboard.down('KeyA');
  await new Promise((r) => setTimeout(r, 1200));
  await page.keyboard.down('Space'); // handbrake
  await new Promise((r) => setTimeout(r, 800));

  console.log('Capturing 05_drift_brake_glow.png...');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'porsche_05_drift_brake_glow.png') });

  await page.keyboard.up('KeyW');
  await page.keyboard.up('KeyA');
  await page.keyboard.up('Space');

  await browser.close();
  console.log('Verification captures completed successfully in', SCREENSHOT_DIR);
}

run().catch((err) => {
  console.error('Capture verification error:', err);
  process.exit(1);
});
