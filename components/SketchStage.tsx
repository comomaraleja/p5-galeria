"use client";

import { useState } from "react";
import SketchFrame from "@/components/SketchFrame";

const newSeed = () => Math.floor(Math.random() * 10000);

export default function SketchStage({ src, title, random = false }: { src: string; title: string; random?: boolean }) {
  const [key, setKey] = useState(0);
  const [seed, setSeed] = useState<number | null>(null);
  const url = random && seed !== null ? `${src}?seed=${seed}` : src;

  return (
    <div className="min-w-0">
      <div className="flex justify-center border border-line bg-card p-4 sm:p-8">
        <div className="w-full min-w-0 max-w-[560px]">
          <SketchFrame src={url} title={title} reloadKey={key} maxScale={1.12} />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-base">
        <button type="button" onClick={() => setKey((k) => k + 1)} className="hover:text-accent">
          ↻ reiniciar
        </button>

        {random && (
          <div className="ml-auto flex items-center gap-2">
            <label htmlFor="seed" className="text-muted">
              semilla
            </label>
            <input
              id="seed"
              type="number"
              min={0}
              placeholder="—"
              value={seed ?? ""}
              onChange={(e) => setSeed(e.target.value === "" ? null : Math.max(0, Math.floor(+e.target.value)))}
              className="w-20 rounded-full border border-line bg-card px-3 py-1 text-ink outline-none focus:border-ink"
            />
            <button
              type="button"
              onClick={() => setSeed(newSeed())}
              className="rounded-full border border-ink px-3 py-1 transition-colors hover:bg-ink hover:text-paper"
            >
              🎲 otra
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
