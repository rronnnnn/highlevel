"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./visuals.module.css";

const pointerMotion = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function MotionSurface({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  const surface = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = surface.current;
    const movingPlane = plane.current;
    if (!element || !movingPlane) return;

    const finePointer = window.matchMedia(pointerMotion);
    let frame = 0;
    let visible = !hero;

    function clearTilt() {
      cancelAnimationFrame(frame);
      movingPlane?.style.removeProperty("transform");
    }

    function trackPointer(event: PointerEvent) {
      if (!visible || !finePointer.matches || event.pointerType !== "mouse") return;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = element!.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        const tilt = hero ? 13 : 7;
        movingPlane!.style.transform = `rotateX(${-y * tilt}deg) rotateY(${x * tilt}deg)`;
      });
    }

    function updatePlayback() {
      if (element) element.dataset.playing = String(visible && !document.hidden);
      if (!visible || document.hidden) clearTilt();
    }

    const observer = hero ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    }, { threshold: 0.02 }) : null;

    observer?.observe(element);
    if (hero) document.addEventListener("visibilitychange", updatePlayback);
    element.addEventListener("pointermove", trackPointer, { passive: true });
    element.addEventListener("pointerleave", clearTilt);
    finePointer.addEventListener("change", clearTilt);

    return () => {
      observer?.disconnect();
      if (hero) document.removeEventListener("visibilitychange", updatePlayback);
      element.removeEventListener("pointermove", trackPointer);
      element.removeEventListener("pointerleave", clearTilt);
      finePointer.removeEventListener("change", clearTilt);
      clearTilt();
    };
  }, [hero]);

  return (
    <div ref={surface} className={`${styles.motionSurface} ${hero ? styles.heroSurface : ""}`}>
      <div ref={plane} className={styles.motionPlane}>{children}</div>
    </div>
  );
}
