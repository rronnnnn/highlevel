"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades content up once, the first time it scrolls into view. */
export default function Reveal({
  children,
  y,
  className = "",
}: {
  children: ReactNode;
  y: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "-10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal--in" : ""} ${className}`}
      style={{ "--reveal-y": `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
