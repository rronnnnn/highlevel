"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { deferSetup } from "@/lib/deferSetup";
import { useDict } from "@/components/DictProvider";


// percent of viewport height the scroll must travel between each step — long
// and slow, so the path/cursor motion reads as deliberate rather than instant
const SEGMENT_VH = 260;

export default function ApproachSection() {
  const { approach, approachHeading } = useDict();
  // keep only steps 1, 2, and 5 — Strategy first, Designed to the pixel, A partnership after launch
  const steps = useMemo(() => [approach[0], approach[1], approach[4]], [approach]);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const segment1Ref = useRef<SVGPathElement>(null);
  const segment2Ref = useRef<SVGPathElement>(null);
  const cursorRef = useRef<SVGGElement>(null);
  const markerRefs = useRef<(SVGCircleElement | null)[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileMarkerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const mobileCursorRef = useRef<SVGGElement>(null);
  const drawnRefs = useRef<(SVGPathElement | null)[]>([]);
  const glowRefs = useRef<(SVGPathElement | null)[]>([]);
  const readoutRef = useRef<SVGTextElement>(null);
  const mobileReadoutRef = useRef<SVGTextElement>(null);
  const mobileGlowRef = useRef<SVGPathElement>(null);
  const uid = useId().replace(/:/g, "");
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [mobilePoints, setMobilePoints] = useState<{ x: number; y: number }[]>([]);

  useLayoutEffect(() => {
    function measure() {
      if (stageRef.current) {
        setSize({
          width: stageRef.current.offsetWidth,
          height: stageRef.current.offsetHeight,
        });
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // mobile markers sit inline in the normal document flow (one per step), so
  // their positions can't be derived from percentages like the desktop
  // freeform layout — measure their actual rects relative to the stage
  // instead, re-running whenever the stage's size changes (viewport resize,
  // or text reflow changing step heights).
  useLayoutEffect(() => {
    function measureMarkers() {
      const stage = stageRef.current;
      if (!stage) return;
      const stageRect = stage.getBoundingClientRect();
      const points = mobileMarkerRefs.current.map((el) => {
        if (!el) return { x: 0, y: 0 };
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - stageRect.left + rect.width / 2,
          y: rect.top - stageRect.top + rect.height / 2,
        };
      });
      setMobilePoints(points);
    }
    measureMarkers();
    window.addEventListener("resize", measureMarkers);
    return () => window.removeEventListener("resize", measureMarkers);
  }, [size]);

  const w = Math.max(size.width, 1);
  const h = Math.max(size.height, 1);

  // three waypoints: Strategy first (left) -> Designed to the pixel (right)
  // -> A partnership after launch (center, lower)
  // each point sits just above its step, so the line flows over the copy
  // rather than through it
  const points = [
    { x: w * 0.07, y: h * 0.33 },
    { x: w * 0.93, y: h * 0.33 },
    { x: w * 0.5, y: h * 0.63 },
  ];

  // two separate path segments (rather than one combined path) so each
  // motionPath tween below can be timed 1:1 with its own text crossfade —
  // MotionPathPlugin measures progress by arc length along the WHOLE path,
  // so a single path made the cursor arrive at the middle waypoint out of
  // sync with when the text actually swapped (segments aren't equal length)
  // One flowing line: a slow wave from left to right, then a soft hook back
  // into the last step. Segment 2 leaves point 1 along the same tangent
  // segment 1 arrives with, so the join is invisible.
  const c1a = { x: w * 0.32, y: h * 0.17 };
  const c1b = { x: w * 0.62, y: h * 0.47 };
  const tangent = { x: points[1].x - c1b.x, y: points[1].y - c1b.y };
  const c2a = { x: points[1].x + tangent.x * 0.32, y: points[1].y + tangent.y * 0.32 };
  const c2b = { x: w * 0.72, y: h * 0.55 };
  const segment1D = `M${points[0].x},${points[0].y} C${c1a.x},${c1a.y} ${c1b.x},${c1b.y} ${points[1].x},${points[1].y}`;
  const segment2D = `M${points[1].x},${points[1].y} C${c2a.x},${c2a.y} ${c2b.x},${c2b.y} ${points[2].x},${points[2].y}`;

  // mobile path: a soft wave down the left gutter, through each marker,
  // bowing into the indent beside the copy and never across it
  const mobileLeg = (x0: number, y0: number, x1: number, y1: number, bow: number) => {
    const dy = y1 - y0;
    return `C${x0 + bow},${y0 + dy * 0.3} ${x1 + bow * 0.6},${y1 - dy * 0.45} ${x1},${y1}`;
  };

  const mobilePathD =
    mobilePoints.length === 3 && mobilePoints.every((p) => p.x || p.y)
      ? `M${mobilePoints[0].x},${mobilePoints[0].y} ` +
        mobileLeg(mobilePoints[0].x, mobilePoints[0].y, mobilePoints[1].x, mobilePoints[1].y, 30) +
        " " +
        mobileLeg(mobilePoints[1].x, mobilePoints[1].y, mobilePoints[2].x, mobilePoints[2].y, 22)
      : "";

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      // A still diagram: the full line, no cursor parked in a corner.
      gsap.set([cursorRef.current, mobileCursorRef.current], { autoAlpha: 0 });
      return;
    }
    if (!size.width || !size.height) return;

    // The x / y readout under the cursor, written straight to the DOM.
    const readout = (cursor: Element | null, text: SVGTextElement | null) => () => {
      if (!cursor || !text) return;
      const x = Math.round(Number(gsap.getProperty(cursor, "x")));
      const y = Math.round(Number(gsap.getProperty(cursor, "y")));
      text.firstChild!.textContent = `x: ${x}`;
      text.lastChild!.textContent = `y: ${y}`;
    };
    // Hide a path and get ready to draw it in from its start.
    const undraw = (path: SVGPathElement | null) => {
      if (!path) return 0;
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      return length;
    };

    const ctx = gsap.context(() => {}, sectionRef);
    const cancelSetup = deferSetup(() => ctx.add(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          // step0 starts in place; step1 waits off to the right (it slides in
          // from there); step2 waits below (it slides up into place) — gives
          // the crossfade real directional motion instead of a flat opacity swap
          gsap.set(stepRefs.current[0], { opacity: 1, x: 0, y: 0 });
          gsap.set(stepRefs.current[1], { opacity: 0, x: 60, y: 0 });
          gsap.set(stepRefs.current[2], { opacity: 0, x: 0, y: 60 });

          const totalDuration = steps.length - 1;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: `+=${totalDuration * SEGMENT_VH}%`,
              scrub: 1.2,
              pin: true,
              anticipatePin: 1,
            },
            onUpdate: readout(cursorRef.current, readoutRef.current),
          });

          // The line draws itself in right behind the cursor, segment by segment.
          [0, 1].forEach((i) => {
            undraw(drawnRefs.current[i]);
            undraw(glowRefs.current[i]);
            tl.to([drawnRefs.current[i], glowRefs.current[i]], { strokeDashoffset: 0, duration: 1, ease: "none" }, i);
          });

          if (cursorRef.current && segment1Ref.current && segment2Ref.current) {
            gsap.set(cursorRef.current, {
              motionPath: {
                path: segment1Ref.current,
                align: segment1Ref.current,
                alignOrigin: [0, 0],
                autoRotate: false,
                start: 0,
              },
            });
            // segment 1: point0 -> point1, running exactly while step0 crossfades
            // to step1 (t 0 -> 1), so the cursor lands on point1 right on cue
            tl.to(
              cursorRef.current,
              {
                motionPath: {
                  path: segment1Ref.current,
                  align: segment1Ref.current,
                  alignOrigin: [0, 0],
                  autoRotate: false,
                  start: 0,
                  end: 1,
                },
                duration: 1,
                ease: "none",
              },
              0
            );
            // segment 2: point1 -> point2, running while step1 crossfades to
            // step2 (t 1 -> 2)
            tl.to(
              cursorRef.current,
              {
                motionPath: {
                  path: segment2Ref.current,
                  align: segment2Ref.current,
                  alignOrigin: [0, 0],
                  autoRotate: false,
                  start: 0,
                  end: 1,
                },
                duration: 1,
                ease: "none",
              },
              1
            );
          }

          // text crossfades continuously across the WHOLE segment (not just a
          // narrow window in the middle) so there's no "dead" scroll distance
          // with nothing visibly changing — motion fills the entire scrub
          tl.to(stepRefs.current[0], { opacity: 0, x: -60, duration: 1 }, 0).to(
            stepRefs.current[1],
            { opacity: 1, x: 0, duration: 1 },
            0
          );
          tl.to(stepRefs.current[1], { opacity: 0, x: 60, duration: 1 }, 1).to(
            stepRefs.current[2],
            { opacity: 1, y: 0, duration: 1 },
            1
          );

          // Each point lights up as the cursor reaches it, and stays lit.
          steps.forEach((_, i) => {
            const marker = markerRefs.current[i];
            if (!marker) return;
            gsap.set(marker, { opacity: i === 0 ? 1 : 0.3, scale: i === 0 ? 1 : 0.7, transformOrigin: "center" });
            if (i === 0) return;
            tl.to(marker, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, i - 0.06);
          });
        },
        // mobile — steps stay in normal document flow (no pin, no crossfade);
        // the path simply draws itself in and the cursor travels down it as
        // the section scrolls past, so the diagram still reads as connected
        // rather than being hidden outright
        "(max-width: 767px)": () => {
          // defensively strip any inline transform/opacity the desktop branch
          // may have left behind — on some devices the very first layout pass
          // can briefly evaluate before matchMedia settles, and a leftover
          // translateX from the desktop crossfade shoves this step's text
          // off-screen since it never gets cleaned up on its own
          gsap.set(stepRefs.current, { clearProps: "transform,opacity" });

          const path = mobilePathRef.current;
          const cursor = mobileCursorRef.current;
          if (!path || !mobilePathD) return;

          undraw(path);
          undraw(mobileGlowRef.current);
          if (cursor) {
            gsap.set(cursor, {
              motionPath: { path, align: path, alignOrigin: [0, 0], autoRotate: false, start: 0 },
            });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              // starts as soon as the section starts entering from below, and
              // finishes well before it's fully scrolled past — the draw runs
              // ahead of the text rather than syncing 1:1 with it, so each
              // loop is already in place by the time you reach that step
              // instead of trailing a beat behind
              start: "top 100%",
              end: "bottom 55%",
              scrub: 0.6,
            },
            onUpdate: readout(cursor, mobileReadoutRef.current),
          });

          tl.to([path, mobileGlowRef.current], { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
          if (cursor) {
            tl.to(
              cursor,
              {
                motionPath: { path, align: path, alignOrigin: [0, 0], autoRotate: false, start: 0, end: 1 },
                ease: "none",
                duration: 1,
              },
              0
            );
          }
        },
      });
    }));

    return () => {
      cancelSetup();
      ctx.revert();
    };
  }, [size.width, size.height, h, mobilePathD, steps]);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="relative w-full overflow-hidden border-t border-hairline bg-background px-6 py-24 md:h-screen md:py-0"
    >
      <div
        ref={stageRef}
        className="relative mx-auto flex h-auto max-w-6xl flex-col gap-16 md:h-full md:gap-0"
      >
        <h2 className="display-heavy max-w-2xl text-[9vw] leading-none text-foreground sm:text-5xl md:absolute md:left-0 md:top-12 md:max-w-sm md:text-4xl">
          {approachHeading}
        </h2>

        <svg
          className="pointer-events-none absolute inset-0 hidden md:block"
          width="100%"
          height="100%"
          aria-hidden
        >
          <Defs uid={uid} width={w} />
          {[segment1D, segment2D].map((d, i) => (
            <g key={i}>
              {/* the faint dotted guide the line will follow */}
              <path
                ref={i === 0 ? segment1Ref : segment2Ref}
                d={d}
                fill="none"
                stroke="rgba(237,237,237,0.1)"
                strokeWidth={1.5}
                strokeDasharray="1.5 9"
                strokeLinecap="round"
              />
              <path
                ref={(el) => {
                  glowRefs.current[i] = el;
                }}
                d={d}
                fill="none"
                stroke={`url(#${uid}-line)`}
                strokeOpacity={0.12}
                strokeWidth={9}
                strokeLinecap="round"
              />
              <path
                ref={(el) => {
                  drawnRefs.current[i] = el;
                }}
                d={d}
                fill="none"
                stroke={`url(#${uid}-line)`}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            </g>
          ))}
          {points.map((p, i) => (
            <circle
              key={steps[i].number}
              ref={(el) => {
                markerRefs.current[i] = el;
              }}
              cx={p.x}
              cy={p.y}
              r={7}
              fill={`url(#${uid}-sphere)`}
              style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.6))" }}
            />
          ))}
          <Pointer ref={cursorRef} readoutRef={readoutRef} uid={uid} />
        </svg>

        {mobilePathD && (
          <svg
            className="pointer-events-none absolute inset-0 block md:hidden"
            width="100%"
            height="100%"
            aria-hidden
          >
            <Defs uid={`${uid}m`} width={w} />
            <path
              d={mobilePathD}
              fill="none"
              stroke="rgba(237,237,237,0.1)"
              strokeWidth={1.5}
              strokeDasharray="1.5 9"
              strokeLinecap="round"
            />
            <path
              ref={mobileGlowRef}
              d={mobilePathD}
              fill="none"
              stroke={`url(#${uid}m-line)`}
              strokeOpacity={0.12}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              ref={mobilePathRef}
              d={mobilePathD}
              fill="none"
              stroke={`url(#${uid}m-line)`}
              strokeWidth={2.25}
              strokeLinecap="round"
            />
            <Pointer ref={mobileCursorRef} readoutRef={mobileReadoutRef} uid={`${uid}m`} small />
          </svg>
        )}

        {steps.map((step, i) => (
          <div
            key={step.number}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className={
              "relative flex max-w-md flex-col gap-4 pl-10 md:pl-0 " +
              (i === 0
                ? "md:absolute md:left-[6%] md:top-1/2 md:-translate-y-1/2 md:items-start md:text-left"
                : i === 1
                  ? "md:absolute md:right-[6%] md:top-1/2 md:-translate-y-1/2 md:items-end md:text-right"
                  : "md:absolute md:left-1/2 md:bottom-[8%] md:-translate-x-1/2 md:items-center md:text-center")
            }
          >
            <div
              ref={(el) => {
                mobileMarkerRefs.current[i] = el;
              }}
              className="absolute left-0 top-0.5 h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff_0%,#c6c9d0_45%,#5b5f69_100%)] shadow-[0_3px_6px_rgba(0,0,0,0.6)] md:hidden"
              aria-hidden
            />
            <span className="section-number text-foreground-dim">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="display-heavy text-3xl text-foreground sm:text-4xl md:text-5xl">
              {step.title}
            </h3>
            <p className="max-w-xl text-base text-foreground-dim/75 sm:text-lg">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Silver line gradient and the sphere used for the points. */
function Defs({ uid, width }: { uid: string; width: number }) {
  return (
    <defs>
      <linearGradient id={`${uid}-line`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2="0">
        <stop offset="0" stopColor="#7d818c" />
        <stop offset="0.45" stopColor="#ffffff" />
        <stop offset="1" stopColor="#c6c9d0" />
      </linearGradient>
      <radialGradient id={`${uid}-sphere`} cx="0.36" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.45" stopColor="#c6c9d0" />
        <stop offset="1" stopColor="#4f535c" />
      </radialGradient>
      <linearGradient id={`${uid}-pointer`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#9a9ea8" />
      </linearGradient>
    </defs>
  );
}

/** The cursor: tip on the line, silver, with its position written under it. */
function Pointer({
  ref,
  readoutRef,
  uid,
  small = false,
}: {
  ref: React.Ref<SVGGElement>;
  readoutRef: React.Ref<SVGTextElement>;
  uid: string;
  small?: boolean;
}) {
  return (
    <g ref={ref}>
      <g transform={`translate(5 5) scale(${small ? 0.8 : 1})`}>
        <path
          d="M1.6,0.6 L26,9.4 Q28.4,10.4 26,11.6 L15.4,15.4 L11.6,26 Q10.4,28.4 9.4,26 L0.6,1.6 Q0.1,0.1 1.6,0.6 Z"
          fill={`url(#${uid}-pointer)`}
          stroke="rgba(255,255,255,0.55)"
          strokeWidth={0.75}
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))" }}
        />
        <text
          ref={readoutRef}
          visibility={small ? "hidden" : undefined}
          x={34}
          y={40}
          fill="rgba(237,237,237,0.45)"
          fontSize={small ? 11 : 13}
          style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "0.02em" }}
        >
          <tspan x={34}>x: 0</tspan>
          <tspan x={34} dy="1.35em">
            y: 0
          </tspan>
        </text>
      </g>
    </g>
  );
}
