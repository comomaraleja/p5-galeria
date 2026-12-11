// Descarga los sketches públicos de un usuario del editor de p5.js
// y los guarda en public/sketches/<slug>/ + data/sketches.json.
//
// Uso:  npm run sync            (usuario por defecto: aleja.correa)
//       P5_USER=otro npm run sync

import { mkdir, writeFile, rm, readFile, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const USER = process.env.P5_USER ?? "aleja.correa";
const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public", "sketches");
const DATA_FILE = path.join(ROOT, "data", "sketches.json");
const NOTES_FILE = path.join(ROOT, "data", "notes.json");

// Se inyecta en cada index.html para que la galería pueda medir el sketch.
const EMBED_TAG = `\n    <script src="../embed.js"></script>\n`;

function slugify(name) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Quita comentarios para que el análisis de etiquetas no cuente código comentado.
function stripComments(code) {
  return code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
}

function detectTags(code) {
  const c = stripComments(code);
  const tags = [];
  if (/\bmouse(X|Y|IsPressed)\b|function\s+mouse(Pressed|Dragged|Moved)/.test(c)) tags.push("mouse");
  if (/create(Slider|Checkbox|Button|Input)\s*\(/.test(c)) tags.push("controles");
  if (/\bframeCount\b|\w\s*\+=/.test(c)) tags.push("animado");
  if (/\brandom\s*\(/.test(c)) tags.push("aleatorio");
  if (/function\s+keyPressed[\s\S]*?\bsave\s*\(/.test(c)) tags.push("guarda imagen");
  return tags;
}

async function main() {
  const url = `https://editor.p5js.org/editor/${USER}/projects`;
  console.log(`→ ${url}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { projects } = await res.json();

  const notes = existsSync(NOTES_FILE) ? JSON.parse(await readFile(NOTES_FILE, "utf8")) : {};

  await rm(PUBLIC_DIR, { recursive: true, force: true });
  await mkdir(PUBLIC_DIR, { recursive: true });
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await copyFile(path.join(ROOT, "scripts", "embed.js"), path.join(PUBLIC_DIR, "embed.js"));

  // Más viejo primero: la galería funciona como un cuaderno numerado.
  projects.sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  const used = new Set();
  const out = [];

  for (const p of projects) {
    const note = notes[p.id] ?? {};
    let slug = slugify(note.title ?? p.name) || p.id.toLowerCase();
    while (used.has(slug)) slug += "-2";
    used.add(slug);

    const dir = path.join(PUBLIC_DIR, slug);
    await mkdir(dir, { recursive: true });

    const files = {};
    for (const f of p.files) {
      if (f.fileType !== "file") continue;
      if (f.url) {
        // Archivos subidos (imágenes, sonidos...) viven en un bucket: se descargan.
        const r = await fetch(f.url);
        await writeFile(path.join(dir, f.name), Buffer.from(await r.arrayBuffer()));
        continue;
      }
      let content = f.content ?? "";
      if (f.name.endsWith(".js") || f.name.endsWith(".css") || f.name.endsWith(".html")) {
        files[f.name] = content;
      }
      if (f.name === "index.html") {
        content = content.replace(/<\/head>/i, `${EMBED_TAG}  </head>`);
      }
      await writeFile(path.join(dir, f.name), content);
    }

    const sketch = files["sketch.js"] ?? "";
    out.push({
      id: p.id,
      slug,
      name: p.name,
      title: note.title ?? p.name,
      description: note.description ?? "",
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      editorUrl: `https://editor.p5js.org/${USER}/sketches/${p.id}`,
      tags: note.tags ?? detectTags(sketch),
      code: sketch,
    });
    console.log(`  ✓ ${slug}`);
  }

  await writeFile(DATA_FILE, JSON.stringify(out, null, 2) + "\n");
  console.log(`\n${out.length} sketches → data/sketches.json`);
  console.log("Siguiente paso: npm run thumbs");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
