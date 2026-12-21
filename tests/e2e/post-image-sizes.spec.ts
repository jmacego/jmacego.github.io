import { devices, expect, test, type Browser, type BrowserContextOptions, type Page } from "@playwright/test";

const IMG = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"/>')}`;

const SIZES = [
  { name: "default", cls: "", max: 280, pct: 0.44 },
  { name: "medium", cls: "post-image-medium", max: 350, pct: 0.47 },
  { name: "large", cls: "post-image-large", max: 420, pct: 0.5 },
] as const;
const SIDES = ["left", "right"] as const;

const iPhone16 = devices["iPhone 16"];
const mobileTouch = { isMobile: true, hasTouch: true, deviceScaleFactor: 3 };

// iPhone Duo: estimates, Apple publishes pixel counts only.
const PROFILES: { name: string; desktop: boolean; percent?: boolean; options: BrowserContextOptions }[] = [
  { name: "screen 1280x800", desktop: true, options: { viewport: { width: 1280, height: 800 } } },
  { name: "screen 820x1180", desktop: true, percent: true, options: { viewport: { width: 820, height: 1180 } } },
  { name: "screen 768x1024", desktop: true, percent: true, options: { viewport: { width: 768, height: 1024 } } },
  { name: "screen 767x1024", desktop: false, options: { viewport: { width: 767, height: 1024 } } },
  {
    name: "iPhone 16",
    desktop: false,
    options: {
      viewport: iPhone16.viewport,
      deviceScaleFactor: iPhone16.deviceScaleFactor,
      isMobile: iPhone16.isMobile,
      hasTouch: iPhone16.hasTouch,
      userAgent: iPhone16.userAgent,
    },
  },
  { name: "iPhone Duo unfolded", desktop: false, options: { viewport: { width: 626, height: 890 }, ...mobileTouch } },
  { name: "iPhone Duo folded", desktop: false, options: { viewport: { width: 466, height: 678 }, ...mobileTouch } },
];

async function gotoFirstPost(page: Page) {
  await page.goto("/blog/");
  const hrefs = await page
    .locator('a[href^="/blog/"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")!).filter((h) => /^\/blog\/[^/]*[a-z][^/]*\/$/.test(h)));
  for (const href of new Set(hrefs)) {
    await page.goto(href);
    if (await page.locator(".post-content").count()) return;
  }
  throw new Error("No post with .post-content linked from /blog/");
}

async function openWithFigures(browser: Browser, options: BrowserContextOptions) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  await gotoFirstPost(page);
  await page.locator(".post-content").evaluate(
    (content, { sizes, sides, img }) => {
      for (const size of sizes) {
        for (const side of sides) {
          const figure = document.createElement("figure");
          figure.className = `post-image post-image-inline post-image-${side} ${size.cls}`.trim();
          figure.dataset.test = `${size.name}-${side}`;
          figure.innerHTML = `<img src="${img}" alt="" width="400" height="300"><figcaption>c</figcaption>`;
          const heading = document.createElement("h2");
          heading.dataset.test = `${size.name}-${side}`;
          heading.textContent = "Heading";
          const filler = document.createElement("p");
          filler.textContent = "Filler text. ".repeat(80);
          content.prepend(figure, heading, filler);
        }
      }
    },
    { sizes: SIZES.map((s) => ({ name: s.name, cls: s.cls })), sides: SIDES, img: IMG },
  );
  return { context, page };
}

function contentWidth(page: Page) {
  return page.locator(".post-content").evaluate((el) => {
    const style = getComputedStyle(el);
    return el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  });
}

function figureBox(page: Page, key: string) {
  return page.locator(`figure[data-test="${key}"]`).evaluate((el) => ({
    width: el.getBoundingClientRect().width,
    float: getComputedStyle(el).float,
  }));
}

function headingTextOffset(page: Page, key: string) {
  return page.locator(`h2[data-test="${key}"]`).evaluate((el) => {
    const content = el.closest(".post-content")!;
    const range = document.createRange();
    range.selectNodeContents(el);
    const contentLeft = content.getBoundingClientRect().left + parseFloat(getComputedStyle(content).paddingLeft);
    return range.getBoundingClientRect().left - contentLeft;
  });
}

for (const profile of PROFILES) {
  test(`post image sizes on ${profile.name}`, async ({ browser }) => {
    const { context, page } = await openWithFigures(browser, profile.options);
    const available = await contentWidth(page);
    if (profile.percent) {
      // Default stays capped (44% of ~640px > 280px); medium and large exercise the percentage.
      for (const size of SIZES.slice(1)) expect(size.pct * available, size.name).toBeLessThan(size.max);
    }

    for (const size of SIZES) {
      for (const side of SIDES) {
        const key = `${size.name}-${side}`;
        const box = await figureBox(page, key);
        if (profile.desktop) {
          expect(box.width, key).toBeCloseTo(Math.min(size.max, size.pct * available), 0);
          expect(box.float, key).toBe(side);
        } else {
          expect(box.width, key).toBeCloseTo(available, 0);
          expect(box.float, key).toBe("none");
        }
        expect(await headingTextOffset(page, key), key).toBeCloseTo(0, 0);
      }
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await context.close();
  });
}
