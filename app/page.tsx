import Gallery from "@/components/Gallery";
import { sketches } from "@/lib/sketches";

export default function Home() {
  return (
    <main className="mx-auto max-w-[1400px] px-5 pb-24 pt-10 sm:px-10">
      <h1 className="mb-4 font-display text-5xl tracking-wide sm:text-7xl">Ensayos p5.js</h1>
      <p className="mb-8 font-mono text-lg text-muted sm:text-xl">
        Pasá el mouse por una tarjeta para verla en vivo. Entrá para jugar con ella y leer el código.
      </p>
      <Gallery sketches={sketches} />
    </main>
  );
}
