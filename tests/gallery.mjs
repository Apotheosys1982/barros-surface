import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const origin = process.env.DEMO_URL || "http://127.0.0.1:4186";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
page.setDefaultTimeout(7000);
if (process.env.DEMO_URL) page.setDefaultNavigationTimeout(90000);
const errors = [],
  checks = [],
  requests = [];
page.on("console", (m) => {
  if (["warning", "error"].includes(m.type())) errors.push(m.text());
});
page.on("pageerror", (e) => errors.push(e.message));
page.on("request", (r) => {
  if (/^https?:/.test(r.url()))
    requests.push([r.method(), new URL(r.url()).origin]);
});
const btn = (name) => page.getByRole("button", { name, exact: true });
const click = (name) => btn(name).click();
const show = (txt) => page.getByText(txt, { exact: true }).first().waitFor();
async function shot(name) {
  await page.evaluate(() => document.fonts.ready);
  if (process.env.SHOTS) {
    fs.mkdirSync(process.env.SHOTS, { recursive: true });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const banner = document.querySelector(".brief");
      if (banner) {
        const src = getComputedStyle(banner).backgroundImage
          .split('url("')[1]?.split('")')[0];
        if (!src) throw Error("Missing briefing illustration");
        const image = new Image();
        image.src = src;
        await image.decode();
      }
      await new Promise((done) =>
        requestAnimationFrame(() => requestAnimationFrame(() => done())),
      );
    });
    await page.screenshot({ path: process.env.SHOTS + "/" + name + ".png" });
  }
}
const fits = async () =>
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    JSON.stringify(page.viewportSize()),
  );
try {
  const response = await page.goto(origin);
  assert.equal(response.status(), 200);
  assert.match(
    response.headers()["content-security-policy"],
    /form-action 'none'/,
  );
  await show("Review workspace");
  await shot("desktop");
  await click("Collapse navigation");
  await click("Expand navigation");
  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox").fill("Packing");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await show("Quantity mismatch");
  assert.equal(await btn("Review approval").count(), 0);
  await shot("review");
  await click("Ask assistant");
  await click("Explain selected record");
  await page.getByText(/Source 10, entry 100/).waitFor();
  await page.getByLabel("Question", { exact: true }).fill("approve RF-01");
  await click("Ask");
  await page.getByText(/Read only/).waitFor();
  await page.keyboard.press("Escape");
  await show("Quantity mismatch");
  checks.push(
    "Search, keyboard access, read-only assistant and unresolved hold",
  );
  await click("Use source quantity");
  await click("Review approval");
  await click("Cancel");
  await show("Awaiting confirmation");
  await click("Review approval");
  await click("Confirm approval");
  await show("Approved in this tab only.");
  await click("Receipts");
  assert.equal(await page.locator("button.record").count(), 2);
  await page.locator("button.record").first().click();
  await show("Approved in this tab only.");
  checks.push(
    "Correction, cancel, approve, 2 local receipts and record return",
  );
  await click("Foundations");
  await click("Toggle theme");
  await shot("dark");
  await click("Toggle theme");
  await click("Overview");
  await page.reload();
  await show("Review workspace");
  assert.equal(await page.locator(".brief dd").last().innerText(), "0");
  for (const width of [1440, 1081, 1024, 768, 650, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 885 });
    await fits();
    if (width === 390) await shot("mobile");
    if (width <= 1080) await click("Open navigation");
    await page
      .locator("nav:visible")
      .getByRole("button", { name: "Review queue", exact: true })
      .click();
    await fits();
    if (width <= 1080) await click("Open navigation");
    await click("Overview");
  }
  checks.push(
    "Themes, reload cleared state, navigation and review at eight widths",
  );
  assert.deepEqual(errors, []);
  assert(
    requests.every(([method, host]) => method === "GET" && host === origin),
  );
  console.log(
    JSON.stringify({
      origin,
      checks,
      errors,
      requests: requests.length,
      chrome: browser.version(),
    }),
  );
} finally {
  await browser.close();
}
