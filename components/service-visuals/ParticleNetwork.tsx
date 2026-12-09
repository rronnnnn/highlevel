"use client";

import { useEffect, useRef } from "react";
import styles from "./visuals.module.css";

const routes = [
  [[95, 176], [190, 176], [273, 260], [383, 260]],
  [[106, 484], [236, 484], [318, 402], [424, 402]],
  [[550, 195], [678, 195], [755, 117], [896, 117]],
  [[694, 318], [804, 318], [873, 249], [960, 249]],
  [[522, 526], [654, 526], [742, 614], [904, 614]],
  [[732, 442], [846, 442], [894, 490], [950, 490]],
];

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return;

    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let clock = 0;
    let width = 0;
    let height = 0;
    let pointer = -1;
    let context: CanvasRenderingContext2D | null = null;
    const tracks = routes.map((points) => {
      const sections = points.slice(1).map(([x, y], i) => {
        const [fromX, fromY] = points[i];
        return { fromX, fromY, dx: x - fromX, dy: y - fromY, length: Math.hypot(x - fromX, y - fromY) };
      });
      return { sections, length: sections.reduce((total, section) => total + section.length, 0) };
    });

    function resize() {
      if (!context) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = stage!.clientWidth;
      height = stage!.clientHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now: number) {
      if (!context) return;

      const delta = lastTime ? Math.min(now - lastTime, 40) : 0;
      lastTime = now;
      clock += delta * (pointer < 0 ? 0.085 : 0.14);
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#fff0e6";

      for (const [trackIndex, track] of tracks.entries()) {
        for (let packet = 0; packet < 3; packet++) {
          let distance = (clock + trackIndex * 56 + packet * track.length / 3) % track.length;
          for (const section of track.sections) {
            if (distance > section.length) {
              distance -= section.length;
              continue;
            }
            const t = distance / section.length;
            const unitX = (section.fromX + section.dx * t) / 1000;
            const x = unitX * width;
            const y = (section.fromY + section.dy * t) * height / 700;
            const proximity = pointer < 0 ? 0 : Math.max(0, 1 - Math.abs(pointer - unitX) * 4);
            const radius = 1.4 + proximity;

            context.globalAlpha = 0.17 + proximity * 0.32;
            context.beginPath();
            context.arc(x, y, radius * 2.7, 0, Math.PI * 2);
            context.fill();
            context.globalAlpha = 0.82;
            context.beginPath();
            context.arc(x, y, radius, 0, Math.PI * 2);
            context.fill();
            break;
          }
        }
      }

      frame = requestAnimationFrame(draw);
    }

    function updatePlayback() {
      if (visible && media.matches && !document.hidden) {
        if (frame) return;
        context ??= canvas!.getContext("2d");
        if (!context) return;
        resize();
        lastTime = 0;
        frame = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        context?.clearRect(0, 0, width, height);
      }
    }

    function trackPointer(event: PointerEvent) {
      if (!frame || event.pointerType !== "mouse") return;
      const rect = stage!.getBoundingClientRect();
      pointer = (event.clientX - rect.left) / rect.width;
    }

    function clearPointer() {
      pointer = -1;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    const sizeObserver = new ResizeObserver(() => {
      if (frame) resize();
    });

    observer.observe(stage);
    sizeObserver.observe(stage);
    media.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    stage.addEventListener("pointermove", trackPointer, { passive: true });
    stage.addEventListener("pointerleave", clearPointer);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      media.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      stage.removeEventListener("pointermove", trackPointer);
      stage.removeEventListener("pointerleave", clearPointer);
      canvas.width = 1;
      canvas.height = 1;
    };
  }, []);

  return (
    <>
      <svg className={styles.network} viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
        {routes.map((points) => (
          <g key={points[0][0]}>
            <polyline points={points.map((point) => point.join(",")).join(" ")} />
            {[points[0], points[points.length - 1]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
          </g>
        ))}
      </svg>
      <canvas ref={canvasRef} className={styles.particleCanvas} aria-hidden="true" width={1} height={1} />
    </>
  );
}
