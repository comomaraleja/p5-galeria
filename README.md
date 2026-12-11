# Ensayos p5.js

Galería de mis sketches hechos en el [editor de p5.js](https://editor.p5js.org/aleja.correa/sketches).
Cada sketch se puede ver en vivo, jugar con él y leer su código.

Hecho con Next.js, React y Tailwind. Se publica en GitHub Pages.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
```

## Agregar o actualizar sketches

Cuando hago sketches nuevos (o cambio alguno) en el editor de p5.js:

```bash
npm run update     # baja los sketches y genera las miniaturas
```

- `npm run sync` baja los sketches a `public/sketches/` y `data/sketches.json`.
- `npm run thumbs` genera las miniaturas en `public/thumbs/` (usa Google Chrome).
- Títulos, descripciones y etiquetas se editan en `data/notes.json`.

Después de actualizar, hago commit y push: el sitio se publica solo.
