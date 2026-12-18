import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.CHROME_BIN ? "playwright-core" : "playwright");
const port = 4176;
const base = process.env.ZMI_PREVIEW_URL || `http://127.0.0.1:${port}`;
const server = process.env.ZMI_PREVIEW_URL ? null : spawn(process.execPath, ["scripts/static-server.mjs"], { env: { ...process.env, PORT: String(port) }, stdio: ["ignore", "pipe", "pipe"] });
const failures = [];
const requests = [];
let browser;

const check = async (name, run) => {
  try {
    await run();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`FAIL ${name}: ${error.message}`);
  }
};
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

try {
  if (server) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Static server did not start")), 10000);
      server.stdout.on("data", (data) => {
        if (data.toString().includes("STATIC SERVER READY")) { clearTimeout(timer); resolve(); }
      });
      server.stderr.on("data", (data) => process.stderr.write(data));
      server.once("error", reject);
    });
  }
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => {
    window.open = (url) => { window.__openedOrderUrl = url; return null; };
  });
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  page.on("pageerror", error => failures.push(error.message));
  page.on("response", res => { if (res.status() >= 400) failures.push(res.status() + " " + res.url()); });
  page.on("request", (request) => requests.push(request.url()));

  await check("desktop header uses the official logo on one aligned row", async () => {
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    const layout = await page.evaluate(() => {
      const logo = document.querySelector(".zmi-shofy-brand img");
      const nav = document.querySelector(".zmi-shofy-nav");
      const actions = document.querySelector(".zmi-shofy-actions");
      if (!logo || !nav || !actions) return { missing: true };
      const l = logo.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      const a = actions.getBoundingClientRect();
      return { src: logo.getAttribute("src"), logoY: l.y, navY: n.y, actionsY: a.y, naturalWidth: logo.naturalWidth };
    });
    assert(!layout.missing, "header elements are missing");
    assert(layout.src?.includes("ZMI_primary_stacked.svg"), `wrong header logo: ${layout.src}`);
    assert(layout.naturalWidth > 0, "header logo did not render");
    assert(Math.abs(layout.logoY - layout.navY) < 45 && Math.abs(layout.logoY - layout.actionsY) < 45, `header is stacked vertically: ${JSON.stringify(layout)}`);
  });

  await check("hero headline fits and uses the supplied ZMI hero image", async () => {
    const hero = await page.evaluate(() => {
      const h1 = document.querySelector(".zmi-native-hero h1");
      const copy = document.querySelector(".zmi-native-hero-content");
      const image = document.querySelector(".zmi-native-hero-thumb img");
      const range = document.createRange();
      range.selectNodeContents(h1);
      return { textRight: range.getBoundingClientRect().right, copyRight: copy.getBoundingClientRect().right, src: image?.getAttribute("src") };
    });
    assert(hero.textRight <= hero.copyRight + 2, `headline overflows its column: ${JSON.stringify(hero)}`);
    assert(hero.src?.includes("/products/media/zmi-hero.webp"), `wrong supplied hero image: ${hero.src}`);
  });

  await check("every catalogue image renders without exposing source sheets", async () => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await sleep(800);
    const broken = await page.evaluate(() => [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.getAttribute("src")));
    assert(broken.length === 0, `broken images: ${broken.join(", ")}`);
    const publicImages = await page.evaluate(() => [...document.images].map((image) => image.currentSrc || image.src));
    assert(publicImages.every((url) => !/sheet-1200|source-sheet|render\.webp/i.test(url)), `source image exposed: ${publicImages.join(", ")}`);
  });

  await check("search filters the catalogue from the query string", async () => {
    await page.goto(`${base}/search?q=Shamva`, { waitUntil: "networkidle" });
    const cards = await page.locator(".zmi-product-card").allTextContents();
    assert(cards.length >= 2, `expected the Shamva listings, got ${cards.length}`);
    assert(cards.every((card) => /Shamva/i.test(card)), `wrong result: ${cards.join(" | ")}`);
  });

  await check("canonical product route exposes metadata and opens a working cart drawer", async () => {
    await page.goto(`${base}/products/kwekwe-gold-belt`, { waitUntil: "networkidle" });
    assert(await page.locator('link[rel="canonical"]').getAttribute("href") === "https://shop.miningintelligence.co.zw/products/kwekwe-gold-belt", "canonical product URL is wrong");
    assert((await page.locator('script[type="application/ld+json"]').count()) > 0, "product schema is missing");
    const gallery = page.locator("[data-map-gallery]");
    await gallery.getByRole("button", { name: "A3 size guide" }).click();
    assert(await gallery.locator("img").first().getAttribute("src") === "/products/identity/kwekwe-gold-belt/format.svg", "gallery did not select size guide");
    await page.locator("[data-add-product]").click();
    const drawer = page.locator("[data-cart-drawer]");
    assert(await drawer.isVisible(), "cart drawer is not visible");
    assert((await drawer.textContent()).includes("Kwekwe Gold Belt"), "cart drawer does not contain the selected product");
    await page.locator("[data-cart-close]").click();
    assert(!(await drawer.isVisible()), "cart drawer did not close");
  });

  await check("mobile menu and layout work at 390px", async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${base}/`, { waitUntil: "networkidle" });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), "page has horizontal overflow");
    const toggle = page.locator("[data-menu-toggle]");
    assert(await toggle.count() === 1, "mobile menu button is missing");
    await toggle.click();
    assert(await toggle.getAttribute("aria-expanded") === "true", "menu does not expose its expanded state");
    assert(await page.locator("[data-mobile-menu]").isVisible(), "mobile menu did not open");
    await toggle.click();
  });

  for (const width of [360, 390, 1440]) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    for (const path of ["/", "/shop", "/products/kwekwe-gold-belt", "/products/chegutu-b44", "/corporate", "/cart", "/checkout"]) {
      await check(width + "px " + path, async () => {
        await page.goto(base + path, { waitUntil: "networkidle" });
        const issues = await page.evaluate(async () => {
          const list = [];
          if (document.documentElement.scrollWidth > innerWidth + 1) list.push("horizontal overflow");
          for (const img of document.images) {
            if (!img.closest("dialog")) {
              img.loading = "eager";
              try { await img.decode(); } catch { list.push(img.src); }
            }
          }
          for (const el of document.querySelectorAll("h1,h2,h3,main a,button,summary")) {
            const rect = el.getBoundingClientRect();
            if (!rect.width) continue;
            if (rect.left < -1 || rect.right > innerWidth + 1 || (el.clientWidth && el.scrollWidth > el.clientWidth + 2)) list.push(el.outerHTML.slice(0, 120));
          }
          if (innerWidth < 760 && document.querySelector(".zmi-pdp-grid")) {
            const top = sel => document.querySelector(sel).getBoundingClientRect().top;
            if (!(top("h1") < top("[data-map-gallery]") && top("[data-map-gallery]") < top(".zmi-detail-price") && top(".zmi-detail-price") < top("[data-campaign-whatsapp]") && top("[data-campaign-whatsapp]") < top(".specs"))) list.push("mobile detail sequence");
          }
          return list;
        });
        if (path === "/shop") {
          const links = await page.locator(".zmi-product-card a").evaluateAll(nodes => nodes.map(node => node.pathname));
          assert(links.length === 56 && new Set(links).size === 56, "shop editions missing or duplicated");
          const cards = await page.locator(".zmi-product-card").allTextContents();
          assert(cards.every(card => card.includes("From US$400.95")), "a shop card is missing its price");
          const price = await page.locator(".feature-card div span").first().boundingBox();
          assert(price && price.y + price.height < page.viewportSize().height, "first price is below the fold");
        }
        if (path.startsWith("/products/")) {
          const choices = page.locator('input[name="format"]');
          assert(await choices.count() === 3 && await choices.first().isChecked(), "recommended format not preselected");
          const labels = await page.locator("fieldset label").allTextContents();
          assert(["From US$400.95", "US$780.95", "US$1,950.95"].every((price, i) => labels[i].includes(price)), "price ladder incorrect");
          assert(await page.locator(".related small").count() === 4, "related edition prices missing");
        }
        if (process.env.CI && path === "/products/chegutu-b44") await page.locator(".zmi-pdp-purchase").screenshot({path:"review/" + width + "-offer.jpg",quality:85});
        if (process.env.CI && path === "/") await page.locator("#formats").screenshot({path:"review/" + width + "-formats.jpg",quality:85});
        if (process.env.CI) await page.screenshot({ path: "review/" + width + "-" + (path.slice(1).replaceAll("/", "-") || "home") + ".jpg", fullPage: path === "/", quality: 80 });
        assert(!issues.length, issues.join(" | "));
      });
    }
  }

  await check("premium selections use keyboard-accessible, format-specific enquiries only", async () => {
    await page.setViewportSize({width:360,height:844});
    await page.goto(base + "/products/great-dyke?utm_source=facebook&utm_campaign=options", {waitUntil:"networkidle"});
    await page.locator('input[value="section"]').focus();
    for (const [format, price] of [["Slab", "780.95"], ["Plate", "1,950.95"]]) {
      await page.keyboard.press("ArrowDown");
      const button = page.locator("[data-campaign-whatsapp]");
      const message = new URL(await button.getAttribute("href")).searchParams.get("text");
      for (const token of [format, price, "Great Dyke", "B47", "utm_campaign=options"]) assert(message.includes(token), message);
      assert(!message.includes("400.95") && !await page.locator("[data-add-product]").count(), "enquiry would add the wrong item");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "format overflow");
    }
    await page.locator('input[value="section"]').check();
    assert(await page.locator("[data-add-product]").isVisible(), "A3 action not restored");
  });

  await check("FAQ keyboard, search box, collection filters and campaign attribution", async () => {
    await page.goto(base + "/?utm_source=facebook&utm_campaign=zmi", {waitUntil:"networkidle"});
    const summary = page.locator("#questions summary").first();
    await summary.focus();
    await page.keyboard.press("Enter");
    assert(await page.locator("#questions details[open]").count() === 1, "accordion failed");
    await page.locator(".collections a").nth(2).click();
    await page.waitForURL(/mineral-belts/);
    await page.waitForFunction(() => document.querySelectorAll(".zmi-product-card").length === 7);
    await page.locator("#catalogue-search-page").fill("B47");
    await page.locator("#catalogue-search-page").press("Enter");
    await page.waitForFunction(() => document.querySelectorAll(".zmi-product-card").length === 1);
    await page.locator(".zmi-product-card a").click();
    await page.waitForURL(/products\/great-dyke/);
    await page.waitForFunction(() => document.querySelector("[data-campaign-whatsapp]")?.href.includes("facebook"));
    const message = new URL(await page.locator("[data-campaign-whatsapp]").getAttribute("href")).searchParams.get("text");
    assert(message.includes("B47") && message.includes("utm_campaign=zmi") && message.includes("400.95"), message);
    await page.locator("[data-add-product]").click();
    assert(await page.locator("[data-cart-drawer]").isVisible(), "A3 basket did not open");
    await page.keyboard.press("Escape");
    await page.goto(base + "/cart", {waitUntil:"networkidle"});
    await page.locator(".zmi-cart-row select").last().selectOption("2");
    assert(await page.locator(".zmi-cart-row select").last().inputValue() === "2", "quantity not updated");
  });

  await check("basket prices refresh on old selections and preserve quantity", async () => {
    await page.evaluate(() => {
      const key = "01gold_order_request_cart";
      const old = JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(old.map((item,i) => ({...item, priceUsd:i ? null : 0.01}))));
    });
    await page.reload({ waitUntil: "networkidle" });
    assert((await page.locator(".zmi-cart-summary").textContent()).includes("US$1,202.85"), "stale price or quantity");
    assert((await page.locator(".zmi-cart-row").last().textContent()).includes("US$801.90"), "line total");
  });

  await check("basket and checkout subtotal match both editions in the WhatsApp handoff", async () => {
    await page.goto(base + "/checkout", { waitUntil: "networkidle" });
    assert((await page.locator(".zmi-checkout-total").textContent()).includes("US$1,202.85"), "wrong checkout total");
    await page.locator('[name="name"]').fill("QA Example");
    await page.locator('[name="whatsapp"]').fill("+263000000000");
    await page.locator('[name="deliveryLocation"]').fill("Harare");
    await page.locator('[name="manualPaymentAccepted"]').check();
    await page.locator('[name="disclaimerAccepted"]').check();
    await page.locator('.zmi-order-form button[type="submit"]').click();
    await page.waitForURL(/order-request-sent/);
    const draft = await page.locator("[data-order-fallback]").inputValue();
    assert(draft.includes("B20 · A3 · Quantity 1 · From US$400.95 each"), "Missing flagship");
    assert(draft.includes("B47 · A3 · Quantity 2 · From US$400.95 each"), "wrong Great Dyke price");
    assert(draft.includes("Starting subtotal: US$1,202.85") && !draft.includes("Price to confirm"), "wrong draft subtotal");
    assert(draft.includes("utm_source=facebook") && draft.includes("utm_campaign=zmi"), "Missing campaign");
  });

  await check("custom-area order reaches the sent page with a copy fallback", async () => {
    await page.goto(`${base}/checkout`, { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });
    await page.locator('[name="name"]').fill("Ada Mapmaker");
    await page.locator('[name="whatsapp"]').fill("+263771234567");
    await page.locator('[name="deliveryLocation"]').fill("Kwekwe, Zimbabwe");
    await page.locator('[name="customArea"]').fill("Battlefields");
    await page.locator('[name="manualPaymentAccepted"]').check();
    await page.locator('[name="disclaimerAccepted"]').check();
    await page.locator('.zmi-order-form button[type="submit"]').click();
    await page.waitForURL(/order-request-sent/, { timeout: 8000 });
    assert((await page.locator("main").textContent()).includes("Nothing has been charged"), "payment clarification is missing");
    const fallback = await page.locator("[data-order-fallback]").inputValue();
    assert(fallback.includes("Custom area: Battlefields"), "custom area is missing from the fallback");
    assert(await page.locator("[data-copy-order]").count() === 1, "copy button is missing");
    assert(await page.evaluate(() => window.__openedOrderUrl?.startsWith("https://wa.me/27660085136?text=")), "WhatsApp order URL was not opened");
    await page.locator("[data-order-done]").click();
    await page.waitForURL(/shop/);
    const cart = await page.evaluate(() => localStorage.getItem("01gold_order_request_cart"));
    assert(!cart || cart === "[]", "cart was not cleared by Done");
  });

  await check("no source sheets or forbidden backend, payment, auth or font requests occur", async () => {
    const forbidden = requests.filter((url) => /sheet-1200|source-sheet|render\.webp|facebook\.net|facebook\.com|shofy-backend|stripe\.com|accounts\.google|fonts\.googleapis/i.test(url));
    assert(forbidden.length === 0, forbidden.join(", "));
  });
} catch (error) {
  failures.push(`browser setup: ${error.stack || error.message}`);
  console.error(error);
} finally {
  if (browser) await browser.close();
  if (server) server.kill("SIGTERM");
}

if (failures.length) {
  console.error(`\n${failures.length} browser check(s) failed.`);
  process.exit(1);
}
console.log("BROWSER REGRESSION PASSED");
