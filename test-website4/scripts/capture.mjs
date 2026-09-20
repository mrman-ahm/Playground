import puppeteer from "puppeteer-core";
import fs from "fs";
import path from "path";

const screenshotsDir = ".ai-design/screenshots";
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function run() {
  console.log("Launching Chromium via puppeteer-core...");
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/chromium",
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--enable-webgl",
      "--ignore-gpu-blocklist",
      "--disable-dev-shm-usage",
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });

  console.log("Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 2000));

  const totalHeight = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight
  );
  console.log(`Total scrollable height: ${totalHeight}px`);

  // 1. Chapter 01 Arrival (scroll 0.0)
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "01_arrival_desktop.png"),
  });
  console.log("Saved 01_arrival_desktop.png");

  // 2. Chapter 02 Form (scroll ~22%)
  await page.evaluate((h) => window.scrollTo(0, h * 0.22), totalHeight);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "02_form_desktop.png"),
  });
  console.log("Saved 02_form_desktop.png");

  // 3. Chapter 03 Light Engine (scroll ~40%)
  await page.evaluate((h) => window.scrollTo(0, h * 0.40), totalHeight);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "03_light_engine_desktop.png"),
  });
  console.log("Saved 03_light_engine_desktop.png");

  // 4. Chapter 04 Material (scroll ~58%)
  await page.evaluate((h) => window.scrollTo(0, h * 0.58), totalHeight);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "04_material_desktop.png"),
  });
  console.log("Saved 04_material_desktop.png");

  // 5. Chapter 05 Space (scroll ~74%)
  await page.evaluate((h) => window.scrollTo(0, h * 0.74), totalHeight);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "05_space_desktop.png"),
  });
  console.log("Saved 05_space_desktop.png");

  // 6. Chapter 06 Control (scroll ~88%)
  await page.evaluate((h) => window.scrollTo(0, h * 0.88), totalHeight);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "06_control_desktop.png"),
  });
  console.log("Saved 06_control_desktop.png");

  // 7. Chapter 07 Finale (scroll ~98%)
  await page.evaluate((h) => window.scrollTo(0, h * 0.98), totalHeight);
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({
    path: path.join(screenshotsDir, "07_finale_desktop.png"),
  });
  console.log("Saved 07_finale_desktop.png");

  // 8. Test Reservation Modal Trigger via ID
  const modalTrigger = await page.$("#reserve-modal-trigger");
  if (modalTrigger) {
    await modalTrigger.click();
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({
      path: path.join(screenshotsDir, "08_modal_desktop.png"),
    });
    console.log("Saved 08_modal_desktop.png");

    const closeBtn = await page.$("#modal-close-trigger");
    if (closeBtn) {
      await closeBtn.click();
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  // 9. Test Development HUD (Ctrl+Shift+R)
  await page.keyboard.down("Control");
  await page.keyboard.down("Shift");
  await page.keyboard.press("KeyR");
  await page.keyboard.up("Shift");
  await page.keyboard.up("Control");
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({
    path: path.join(screenshotsDir, "09_hud_desktop.png"),
  });
  console.log("Saved 09_hud_desktop.png");

  // Close HUD
  await page.keyboard.down("Control");
  await page.keyboard.down("Shift");
  await page.keyboard.press("KeyR");
  await page.keyboard.up("Shift");
  await page.keyboard.up("Control");
  await new Promise((r) => setTimeout(r, 500));

  // 10. Tablet Viewport (768x1024)
  await page.setViewport({ width: 768, height: 1024 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({
    path: path.join(screenshotsDir, "10_arrival_tablet.png"),
  });
  console.log("Saved 10_arrival_tablet.png");

  // 11. Mobile Viewport (375x812)
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({
    path: path.join(screenshotsDir, "11_arrival_mobile.png"),
  });
  console.log("Saved 11_arrival_mobile.png");

  // Mobile Material Section (scroll ~58%)
  const mobileHeight = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight
  );
  await page.evaluate((h) => window.scrollTo(0, h * 0.58), mobileHeight);
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({
    path: path.join(screenshotsDir, "12_material_mobile.png"),
  });
  console.log("Saved 12_material_mobile.png");

  await browser.close();
  console.log("ALL VERIFICATION CAPTURES COMPLETED SUCCESSFULLY!");
}

run().catch((err) => {
  console.error("Puppeteer capture failed:", err);
  process.exit(1);
});
