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
  await new Promise((r) => setTimeout(r, 1000));

  const totalHeight = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight
  );
  console.log(`Total scrollable height: ${totalHeight}px`);

  // 1. Chamber 1 Arrival (scroll 0.0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({
    path: path.join(screenshotsDir, "01_arrival_desktop.png"),
  });
  console.log("Saved 01_arrival_desktop.png");

  // 2. Chamber 2 Kinetics & Horology (scroll 35%)
  await page.evaluate(
    (h) => window.scrollTo({ top: h * 0.35, behavior: "instant" }),
    totalHeight
  );
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({
    path: path.join(screenshotsDir, "02_kinetics_desktop.png"),
  });
  console.log("Saved 02_kinetics_desktop.png");

  // 3. Chamber 3 Material Lab (scroll 65%)
  await page.evaluate(
    (h) => window.scrollTo({ top: h * 0.65, behavior: "instant" }),
    totalHeight
  );
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({
    path: path.join(screenshotsDir, "03_material_desktop.png"),
  });
  console.log("Saved 03_material_desktop.png");

  // 4. Chamber 4 Control & Allocation (scroll 98%)
  await page.evaluate(
    (h) => window.scrollTo({ top: h * 0.98, behavior: "instant" }),
    totalHeight
  );
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({
    path: path.join(screenshotsDir, "04_console_desktop.png"),
  });
  console.log("Saved 04_console_desktop.png");

  // 5. Reservation Modal
  const modalTrigger = await page.$("#reserve-modal-trigger");
  if (modalTrigger) {
    await modalTrigger.click();
    await new Promise((r) => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(screenshotsDir, "05_modal_desktop.png"),
    });
    console.log("Saved 05_modal_desktop.png");

    const closeBtn = await page.$("#modal-close-trigger");
    if (closeBtn) {
      await closeBtn.click();
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  // 6. Tablet Viewport (768x1024)
  await page.setViewport({ width: 768, height: 1024 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: path.join(screenshotsDir, "06_arrival_tablet.png"),
  });
  console.log("Saved 06_arrival_tablet.png");

  // 7. Mobile Viewport (375x812)
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: path.join(screenshotsDir, "07_arrival_mobile.png"),
  });
  console.log("Saved 07_arrival_mobile.png");

  // 8. Mobile Kinetics Chamber
  const mobileHeight = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight
  );
  await page.evaluate(
    (h) => window.scrollTo({ top: h * 0.38, behavior: "instant" }),
    mobileHeight
  );
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: path.join(screenshotsDir, "08_kinetics_mobile.png"),
  });
  console.log("Saved 08_kinetics_mobile.png");

  await browser.close();
  console.log("ALL SPATIAL VERIFICATION CAPTURES COMPLETED SUCCESSFULLY!");
}

run().catch((err) => {
  console.error("Puppeteer capture failed:", err);
  process.exit(1);
});
