import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/CodeBlock";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import SketchStage from "@/components/SketchStage";
import { asset, formatDate, getSketch, number, sketches, TAGS } from "@/lib/sketches";

export const dynamicParams = false;

export function generateStaticParams() {
  return sketches.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const found = getSketch((await params).slug);
  return found ? { title: found.sketch.title, description: found.sketch.description } : {};
}

export default async function SketchPage({ params }: { params: Promise<{ slug: string }> }) {
  const found = getSketch((await params).slug);
  if (!found) notFound();
  const { sketch, index, prev, next } = found;

  return (
    <main className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-10">
      <nav className="flex items-center border-b border-line py-5 font-mono text-base">
        <Link href="/" className="inline-flex items-center gap-2 hover:text-accent">
          <ArrowLeft /> ir al inicio
        </Link>
      </nav>

      <div className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <SketchStage
          src={asset(`/sketches/${sketch.slug}/index.html`)}
          title={sketch.title}
          random={sketch.tags.includes("aleatorio")}
        />

        <aside className="lg:pt-2">
          <p className="font-mono text-base text-muted">
            Nº {number(index)} - <time dateTime={sketch.createdAt}>{formatDate(sketch.createdAt)}</time>
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none tracking-tight sm:text-7xl">{sketch.title}</h1>
          {sketch.title !== sketch.name && <p className="mt-2 font-mono text-base text-muted">{sketch.name}</p>}
          {sketch.description && <p className="mt-6 max-w-prose text-lg text-pretty">{sketch.description}</p>}

          {sketch.tags.length > 0 && (
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {sketch.tags.map((t) => (
                <div key={t} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                  <dt className="font-mono text-base leading-6 text-accent">{TAGS[t]?.label ?? t}</dt>
                  <dd className="text-muted">{TAGS[t]?.hint}</dd>
                </div>
              ))}
            </dl>
          )}

          <a
            href={sketch.editorUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-base text-paper transition-colors hover:bg-accent"
          >
            Abrir en el editor de p5.js ↗
          </a>
        </aside>
      </div>

      <div className="mb-16 flex justify-center gap-4 font-mono text-base">
        {prev && (
          <Link
            href={`/s/${prev.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 transition-colors hover:border-ink"
          >
            <ArrowLeft /> anterior
          </Link>
        )}
        {next && (
          <Link
            href={`/s/${next.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 transition-colors hover:border-ink"
          >
            siguiente <ArrowRight />
          </Link>
        )}
      </div>

      <CodeBlock code={sketch.code} filename="sketch.js" />
    </main>
  );
}
