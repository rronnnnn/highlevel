"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { useDict } from "@/components/DictProvider";

type Wall = { start(): void; stop(): void; dispose(): void };

export default function WorkSection() {
  const { work } = useDict();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  // The portfolio's globe wall, rendered live. It loads only when the section
  // comes close and turns only while it is on screen. The still stays
  // underneath until every screen is on the GPU, and if WebGL fails.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wall: Wall | null = null;
    let visible = false;
    let cancelled = false;
    let loading = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (wall) {
          if (visible) wall.start();
          else wall.stop();
          return;
        }
        if (!visible || loading) return;
        loading = true;
        import(/* webpackIgnore: true */ "/wall/wall.js" as string)
          .then(({ mountWall }) => {
            if (cancelled) return;
            wall = mountWall(canvas, { still, onReady: () => !cancelled && setLive(true) }) as Wall;
            if (visible) wall.start();
          })
          .catch(() => {});
      },
      { rootMargin: "500px 0px" }
    );
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
      wall?.dispose();
    };
  }, []);

  return (
    <section id="work" className="relative w-full bg-background">
      <a
        href={work.href}
        aria-label={`${work.heading} ${work.cta}`}
        className="group relative block h-[78svh] min-h-[460px] w-full overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground md:h-[92svh]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
          style={{ backgroundImage: "url(/work/wall.webp)" }}
        >
          <canvas
            ref={canvasRef}
            className={`block h-full w-full transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,transparent_22%,transparent_42%,rgb(8_8_8/.72)_74%,var(--background)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(8_8_8/.55)_100%)]" />

        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 md:pb-16">
          <Reveal
            y={32}
            className="mx-auto flex max-w-6xl flex-col items-start gap-7 md:flex-row md:items-end md:justify-between"
          >
            <h2 className="display-heavy bg-gradient-to-r from-white via-white/80 to-white/45 bg-clip-text pb-[0.14em] text-[13vw] leading-none text-transparent sm:text-7xl md:text-[7vw] lg:text-8xl">
              {work.heading}
            </h2>
            <span className="shrink-0 rounded-full bg-foreground px-7 py-4 font-medium text-background motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-active:scale-[0.98] md:mb-3">
              {work.cta} <span aria-hidden="true">→</span>
            </span>
          </Reveal>
        </div>
      </a>
    </section>
  );
}
