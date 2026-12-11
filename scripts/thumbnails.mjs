// Genera una miniatura PNG del canvas de cada sketch en public/thumbs/<slug>.png
// usando el Google Chrome instalado (headless). Uso: npm run thumbs
//   npm run thumbs -- drawing frames     (solo esos sketches)

import { chromium } from "playwright-core";
import { readFile, mkdir } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public", "thumbs");
const only = process.argv.slice(2);

const sketches = JSON.parse(await readFile(path.join(ROOT, "data", "sketches.json"), "utf8"))
  .filter((s) => only.length === 0 || only.includes(s.slug));

await mkdir(OUT, { recursive: true });

// p5.sound no arranca desde file://, así que servimos public/ por HTTP local.
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = createServer(async (req, res) => {
  const file = path.join(ROOT, "public", decodeURIComponent(new URL(req.url, "http://x").pathname));
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 700, height: 700 }, deviceScaleFactor: 1 });

for (const s of sketches) {
  const url = `${BASE}/sketches/${s.slug}/index.html`;
  await page.goto(url, { waitUntil: "load" });
  const canvas = page.locator("canvas").first();
  await canvas.waitFor({ timeout: 15000 });
  const box = await canvas.boundingBox();

  // Interacción simulada para los sketches que dependen del mouse.
  if (s.tags.includes("mouse") && box) {
    const pressed = /mouseIsPressed/.test(s.code);
    const at = (fx, fy) => [box.x + box.width * fx, box.y + box.height * fy];
    if (pressed) {
      await page.mouse.move(...at(0.2, 0.25));
      await page.mouse.down();
      for (let t = 0; t <= 1; t += 0.01) {
        const a = t * Math.PI * 4;
        const r = 0.1 + 0.25 * t;
        await page.mouse.move(...at(0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)), { steps: 2 });
      }
      await page.mouse.up();
    } else {
      await page.mouse.move(...at(0.55, 0.5), { steps: 10 });
    }
  }

  await page.waitForTimeout(s.tags.includes("animado") ? 4000 : 1200);
  await canvas.screenshot({ path: path.join(OUT, `${s.slug}.png`) });
  console.log(`  ✓ ${s.slug}`);
}

await browser.close();
server.close();
