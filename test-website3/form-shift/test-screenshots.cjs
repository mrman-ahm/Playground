const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACT_DIR = '/home/mmm/.gemini/antigravity-cli/brain/75376dc6-08f4-4038-a6e8-23c028653b81';

async function capture() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    headless: true
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  console.log('Navigating to http://localhost:5173...');
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  // 1. Desktop Hero
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '01_hero_desktop.png') });
  console.log('Saved 01_hero_desktop.png');

  // 2. Manifesto
  await page.evaluate(() => {
    document.getElementById('manifesto')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '02_manifesto_desktop.png') });
  console.log('Saved 02_manifesto_desktop.png');

  // 3. Lineup
  await page.evaluate(() => {
    document.getElementById('lineup')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '03_lineup_desktop.png') });
  console.log('Saved 03_lineup_desktop.png');

  // 4. Program
  await page.evaluate(() => {
    document.getElementById('program')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '04_program_desktop.png') });
  console.log('Saved 04_program_desktop.png');

  // 5. Installation
  await page.evaluate(() => {
    document.getElementById('installation')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '05_installation_desktop.png') });
  console.log('Saved 05_installation_desktop.png');

  // 6. Venue
  await page.evaluate(() => {
    document.getElementById('venue')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '06_venue_desktop.png') });
  console.log('Saved 06_venue_desktop.png');

  // 7. Tickets
  await page.evaluate(() => {
    document.getElementById('tickets')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '07_tickets_desktop.png') });
  console.log('Saved 07_tickets_desktop.png');

  // 8. Mobile Viewport
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '08_mobile_hero.png') });
  console.log('Saved 08_mobile_hero.png');

  // Mobile Tickets
  await page.evaluate(() => {
    document.getElementById('tickets')?.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '09_mobile_tickets.png') });
  console.log('Saved 09_mobile_tickets.png');

  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch(err => {
  console.error('Error capturing screenshots:', err);
  process.exit(1);
});
