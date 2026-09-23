const puppeteer = require('puppeteer-core');
const fs = require('fs');

async function run() {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  console.log('1. Loading marketing page...');
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'screenshot-1-marketing.png' });

  console.log('2. Interacting with Hero Demo: Clicking "Apply recommended route"...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Apply recommended route'));
    if (btn) btn.click();
    else console.error('Button not found: Apply recommended route');
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'screenshot-2-hero-rerouted.png' });

  console.log('3. Navigating into Live Application Workspace...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Enter live workspace'));
    if (btn) btn.click();
    else console.error('Button not found: Enter live workspace');
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'screenshot-3-app-overview.png' });

  console.log('4. Navigating to Network Map view...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Network Map'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // Click on Rotterdam hub
  await page.evaluate(() => {
    const texts = Array.from(document.querySelectorAll('text'));
    const rtm = texts.find(t => t.textContent && t.textContent.includes('RTM'));
    if (rtm) rtm.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'screenshot-4-app-network-hub.png' });

  console.log('5. Navigating to Shipments view...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Shipments'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // Search input
  await page.evaluate(() => {
    const input = document.querySelector('input[placeholder*="Filter by code"]');
    if (input) {
      input.value = 'VX-482';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
  await new Promise(r => setTimeout(r, 500));

  // Click row to open drawer
  await page.evaluate(() => {
    const cells = Array.from(document.querySelectorAll('td'));
    const cell = cells.find(c => c.textContent && c.textContent.includes('VX-482'));
    if (cell) cell.parentElement.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'screenshot-5-app-shipment-drawer.png' });

  // Close drawer
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Done'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));

  console.log('6. Navigating to Incidents view...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Incidents'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'screenshot-6-app-incidents.png' });

  console.log('7. Navigating to Analytics view...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Analytics'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'screenshot-7-app-analytics.png' });

  console.log('8. Testing Command Palette...');
  await page.keyboard.down('Control');
  await page.keyboard.press('KeyK');
  await page.keyboard.up('Control');
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'screenshot-8-command-palette.png' });

  // Close palette
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 400));

  console.log('9. Testing Scenario Simulation...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Simulate'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'screenshot-9-simulation-modal.png' });

  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Execute Simulation'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'screenshot-9b-simulation-active.png' });

  // End simulation
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('End Simulation'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 400));

  console.log('10. Testing Network Replay...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Replay'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'screenshot-10-replay-active.png' });

  console.log('11. Testing Mobile Viewport (390x844)...');
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'screenshot-11-mobile-app.png' });

  // Navigate back to marketing
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('Marketing'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'screenshot-12-mobile-marketing.png' });

  await browser.close();

  console.log('\n--- VERIFICATION REPORT ---');
  console.log('Console Errors count:', consoleErrors.length);
  if (consoleErrors.length > 0) {
    console.log('Errors:', consoleErrors);
  } else {
    console.log('✓ Zero console errors detected.');
  }
}

run().catch(err => {
  console.error('Test run failed:', err);
  process.exit(1);
});
