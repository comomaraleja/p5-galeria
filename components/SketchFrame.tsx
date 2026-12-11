"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  title: string;
  /** Cambiar este valor recarga el sketch. */
  reloadKey?: number;
  /** Permite agrandar más allá del tamaño original (1 = no). */
  maxScale?: number;
  interactive?: boolean;
  /** Se llama cuando el sketch cargó e informó su tamaño. */
  onReady?: () => void;
};

// Muestra un sketch en un iframe y lo escala para que entre en el ancho disponible.
// El tamaño real lo informa public/sketches/embed.js por postMessage.
export default function SketchFrame({ src, title, reloadKey = 0, maxScale = 1, interactive = true, onReady }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState({ w: 500, h: 500 });
  const [width, setWidth] = useState(0);
  const ready = useRef(onReady);
  useEffect(() => {
    ready.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      if (e.data?.type !== "p5-size") return;
      setSize({ w: e.data.w, h: e.data.h });
      // Esperamos dos frames para que el nuevo tamaño ya esté pintado.
      requestAnimationFrame(() => requestAnimationFrame(() => ready.current?.()));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!wrap.current) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  const scale = width ? Math.min(maxScale, width / size.w) : 0;

  return (
    <div ref={wrap} className="w-full min-w-0 overflow-hidden" style={{ height: size.h * scale || undefined, aspectRatio: scale ? undefined : "1" }}>
      <iframe
        key={reloadKey}
        ref={frame}
        src={src}
        title={title}
        scrolling="no"
        className="block origin-top-left border-0"
        style={{
          width: size.w,
          height: size.h,
          transform: `scale(${scale})`,
          pointerEvents: interactive ? "auto" : "none",
          visibility: scale ? "visible" : "hidden",
        }}
      />
    </div>
  );
}
