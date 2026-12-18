import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

for (const viewport of viewports) {
  for (const [name, url] of [
    ["local", "http://localhost:3000"],
    ["reference", "https://www.3qnextgen.com"],
  ]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(4000);
    await page.screenshot({
      path: `C:\\Users\\Ahmad\\Desktop\\3qnextgen\\${name}-${viewport.name}.png`,
      fullPage: true,
    });

    const result = await page.evaluate(() => ({
      viewport: [innerWidth, innerHeight],
      document: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
      sections: [...document.querySelectorAll("section,header,footer")].map((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          tag: element.tagName,
          y: Math.round(rect.y),
          h: Math.round(rect.height),
          w: Math.round(rect.width),
          padding: style.padding,
          background: style.backgroundColor,
        };
      }),
    }));

    console.log(JSON.stringify({ name, viewport: viewport.name, result }));
    await page.close();
  }
}

await browser.close();
