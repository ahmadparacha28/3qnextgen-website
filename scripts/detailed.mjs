import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
for (const viewport of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
]) {
  for (const [name, url] of [["local", "http://localhost:3000"], ["reference", "https://www.3qnextgen.com"]]) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(3000);
    const data = await page.evaluate(() => {
      const rect = (element) => {
        if (!element) return null;
        const r = element.getBoundingClientRect();
        return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
      };
      const sections = [...document.querySelectorAll("section")].map((section, index) => ({
        index,
        text: (section.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80),
        rect: rect(section),
      }));
      const whoServe = sections.find((section) => section.text.startsWith("WHO WE SERVE"));
      const difference = sections.find((section) => section.text.startsWith("THE 3QNEXTGEN DIFFERENCE"));
      const globalOperations = sections.find((section) => section.text.startsWith("GLOBAL OPERATIONS"));
      const trade = sections.find((section) => section.text.startsWith("TRADE EXPERTISE"));
      const faq = sections.find((section) => section.text.startsWith("FAQS"));
      const logistics = sections.find((section) => section.text.startsWith("GLOBAL LOGISTICS COVERAGE"));
      const testimonial = sections.find((section) => section.text.startsWith("CLIENT TESTIMONIALS"));
      const contact = sections.find((section) => section.text.startsWith("GET IN TOUCH"));
      const getRects = (label) => {
        const section = [...document.querySelectorAll("section")].find((item) =>
          (item.textContent || "").trim().replace(/\s+/g, " ").startsWith(label),
        );
        if (!section) return null;
        return [...section.querySelectorAll("img,h2,h3,h4,p,article,form,input,textarea,button")].map((element) => {
          const r = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            tag: element.tagName,
            text: (element.textContent || element.getAttribute("placeholder") || "").trim().replace(/\s+/g, " ").slice(0, 60),
            rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
            size: style.fontSize,
            weight: style.fontWeight,
            radius: style.borderRadius,
          };
        }).filter((item) => item.rect[2] > 0 && item.rect[3] > 0).slice(0, 60);
      };
      return {
        sections: { whoServe, difference, globalOperations, trade, faq, logistics, testimonial, contact },
        details: {
          whoServe: getRects("WHO WE SERVE"),
          difference: getRects("THE 3QNEXTGEN DIFFERENCE"),
          globalOperations: getRects("GLOBAL OPERATIONS"),
          trade: getRects("TRADE EXPERTISE"),
          faq: getRects("FAQS"),
          logistics: getRects("GLOBAL LOGISTICS COVERAGE"),
          testimonial: getRects("CLIENT TESTIMONIALS"),
          contact: getRects("GET IN TOUCH"),
        },
      };
    });
    console.log(JSON.stringify({ name, viewport: viewport.name, data }));
    await page.close();
  }
}
await browser.close();
