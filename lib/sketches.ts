import data from "@/data/sketches.json";

export type Sketch = {
  id: string;
  slug: string;
  name: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  editorUrl: string;
  tags: string[];
  code: string;
};

export const sketches: Sketch[] = data;

// Prefijo para archivos de /public cuando el sitio vive en un subpath (GitHub Pages).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${BASE_PATH}${p}`;

export const P5_PROFILE = "https://editor.p5js.org/aleja.correa/sketches";

export function getSketch(slug: string) {
  const i = sketches.findIndex((s) => s.slug === slug);
  if (i === -1) return null;
  return {
    sketch: sketches[i],
    index: i,
    prev: sketches[i - 1] ?? null,
    next: sketches[i + 1] ?? null,
  };
}

export const number = (i: number) => String(i + 1).padStart(2, "0");

export function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" })
    .replace(".", "");
}

export const TAGS: Record<string, { label: string; hint: string }> = {
  mouse: { label: "mouse", hint: "Reacciona al mouse: movelo o hacé clic sobre el canvas." },
  controles: { label: "controles", hint: "Tiene sliders debajo del canvas para modificarlo." },
  animado: { label: "animado", hint: "Se mueve solo, cuadro a cuadro." },
  aleatorio: { label: "aleatorio", hint: "Usa random(): cada vez que lo reiniciás sale distinto." },
  "guarda imagen": { label: "tecla → png", hint: "Hacé clic en el canvas y presioná una tecla para descargar una imagen." },
};
