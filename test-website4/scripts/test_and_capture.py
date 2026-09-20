import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    screenshots_dir = ".ai-design/screenshots"
    os.makedirs(screenshots_dir, exist_ok=True)

    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=[
                "--use-gl=angle",
                "--use-angle=swiftshader",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
                "--no-sandbox"
            ]
        )

        context = await browser.new_context(
            viewport={"width": 1920, "height": 1080},
            device_scale_factor=1
        )
        page = await context.new_page()

        console_errors = []
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: console_errors.append(str(err)))

        print("Navigating to http://localhost:3000...")
        await page.goto("http://localhost:3000", wait_until="networkidle")
        await asyncio.sleep(2)

        # Check console errors
        print(f"Console errors: {len(console_errors)}")
        for err in console_errors:
            print("  Error:", err)

        # 1. Capture 01 Arrival
        await page.screenshot(path=f"{screenshots_dir}/01_arrival_desktop.png")
        print("Captured 01 Arrival")

        # Scroll helper
        total_height = await page.evaluate("document.documentElement.scrollHeight - window.innerHeight")

        # 2. Scroll to Form (~20%)
        await page.evaluate(f"window.scrollTo(0, {total_height * 0.22})")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/02_form_desktop.png")
        print("Captured 02 Form")

        # 3. Scroll to Light Engine (~40%)
        await page.evaluate(f"window.scrollTo(0, {total_height * 0.40})")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/03_light_engine_desktop.png")
        print("Captured 03 Light Engine")

        # 4. Scroll to Material (~58%)
        await page.evaluate(f"window.scrollTo(0, {total_height * 0.58})")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/04_material_desktop.png")
        print("Captured 04 Material")

        # 5. Scroll to Space (~74%)
        await page.evaluate(f"window.scrollTo(0, {total_height * 0.74})")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/05_space_desktop.png")
        print("Captured 05 Space")

        # 6. Scroll to Control (~88%)
        await page.evaluate(f"window.scrollTo(0, {total_height * 0.88})")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/06_control_desktop.png")
        print("Captured 06 Control")

        # 7. Scroll to Finale (~100%)
        await page.evaluate(f"window.scrollTo(0, {total_height * 0.99})")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/07_finale_desktop.png")
        print("Captured 07 Finale")

        # 8. Test Reservation Modal
        reserve_btn = page.locator("button:has-text('RESERVE 01')").last
        if await reserve_btn.is_visible():
            await reserve_btn.click()
            await asyncio.sleep(0.5)
            await page.screenshot(path=f"{screenshots_dir}/08_modal_desktop.png")
            print("Captured 08 Modal")
            # Close modal
            await page.locator("button:has-text('[CLOSE]')").click()
            await asyncio.sleep(0.5)

        # 9. Test HUD (Ctrl+Shift+R)
        await page.keyboard.press("Control+Shift+R")
        await asyncio.sleep(0.5)
        await page.screenshot(path=f"{screenshots_dir}/09_hud_desktop.png")
        print("Captured 09 HUD")
        await page.keyboard.press("Control+Shift+R")
        await asyncio.sleep(0.5)

        # 10. Mobile Viewport (375x812)
        await page.set_viewport_size({"width": 375, "height": 812})
        await page.evaluate("window.scrollTo(0, 0)")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/10_arrival_mobile.png")
        print("Captured 10 Mobile Arrival")

        # Mobile Form
        await page.evaluate("window.scrollTo(0, 800)")
        await asyncio.sleep(0.5)
        await page.screenshot(path=f"{screenshots_dir}/11_form_mobile.png")
        print("Captured 11 Mobile Form")

        # 11. Tablet Viewport (768x1024)
        await page.set_viewport_size({"width": 768, "height": 1024})
        await page.evaluate("window.scrollTo(0, 0)")
        await asyncio.sleep(1)
        await page.screenshot(path=f"{screenshots_dir}/12_arrival_tablet.png")
        print("Captured 12 Tablet Arrival")

        await browser.close()
        print("All visual verification captures complete!")

if __name__ == "__main__":
    asyncio.run(main())
