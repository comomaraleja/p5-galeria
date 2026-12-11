"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import SketchFrame from "@/components/SketchFrame";
import { asset, formatDate, number, TAGS, type Sketch } from "@/lib/sketches";

const FILTERS = ["mouse", "controles", "animado", "aleatorio"];

export default function Gallery({ sketches }: { sketches: Sketch[] }) {
  const [filter, setFilter] = useState<string | null>(null);
  const items = sketches.map((s, i) => ({ s, i })).filter(({ s }) => !filter || s.tags.includes(filter));

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-2 font-mono text-base">
        <span className="mr-2 text-ink">Filtrar</span>
        <Chip active={filter === null} onClick={() => setFilter(null)}>
          todos - {sketches.length}
        </Chip>
        {FILTERS.map((f) => (
          <Chip key={f} active={filter === f} onClick={() => setFilter(filter === f ? null : f)}>
            {TAGS[f].label} - {sketches.filter((s) => s.tags.includes(f)).length}
          </Chip>
        ))}
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(({ s, i }) => (
          <li key={s.slug}>
            <Card sketch={s} index={i} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 transition-colors ${
        active ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Card({ sketch, index }: { sketch: Sketch; index: number }) {
  // Al pasar el mouse se reemplaza la miniatura por el sketch en vivo.
  const [live, setLive] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  return (
    <Link
      href={`/s/${sketch.slug}`}
      className="group block"
      onMouseEnter={() => (timer.current = setTimeout(() => setLive(true), 250))}
      onMouseLeave={() => {
        clearTimeout(timer.current);
        setLive(false);
      }}
    >
      <div className="relative aspect-square overflow-hidden border border-line bg-card transition-[border-color,transform] duration-300 group-hover:-translate-y-1 group-hover:border-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(`/thumbs/${sketch.slug}.png`)}
          alt={`Miniatura de ${sketch.title}`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain"
        />
        {live && (
          <div className="absolute inset-0 flex items-center bg-card">
            <SketchFrame src={asset(`/sketches/${sketch.slug}/index.html`)} title={sketch.title} interactive={false} />
          </div>
        )}
        <span className="absolute left-2 top-2 bg-paper/90 px-1.5 py-0.5 font-mono text-sm text-ink">
          {number(index)}
        </span>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-2xl leading-tight group-hover:text-accent">{sketch.title}</h2>
        <time className="shrink-0 font-mono text-sm text-muted" dateTime={sketch.createdAt}>
          {formatDate(sketch.createdAt)}
        </time>
      </div>
      {sketch.tags.length > 0 && (
        <p className="mt-1 font-mono text-sm text-muted">{sketch.tags.map((t) => TAGS[t]?.label ?? t).join(" - ")}</p>
      )}
    </Link>
  );
}
