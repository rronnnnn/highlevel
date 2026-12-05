import Reveal from "@/components/Reveal";
import { work } from "@/lib/content";
import wallLoop from "@/public/work/wall-loop.webp";
import wallPoster from "@/public/work/wall.webp";

export default function WorkSection() {
  return (
    <section
      id="work"
      className="relative w-full border-t border-hairline bg-background"
    >
      <a
        href={work.href}
        aria-label={`${work.heading} ${work.cta}`}
        className="group relative block h-[78svh] min-h-[460px] w-full overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground md:h-[92svh]"
      >
        <picture className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]">
          <source
            srcSet="/work/wall-loop.avif"
            type="image/avif"
            media="(prefers-reduced-motion: no-preference)"
          />
          <source
            srcSet={wallLoop.src}
            type="image/webp"
            media="(prefers-reduced-motion: no-preference)"
          />
          <img
            src={wallPoster.src}
            alt=""
            width={wallPoster.width}
            height={wallPoster.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,transparent_16%,transparent_38%,rgb(8_8_8/.72)_72%,var(--background)_100%)]" />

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
