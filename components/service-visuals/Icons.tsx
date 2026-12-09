import type { ServiceKey } from "@/lib/services";

const glyphs = {
  window: "M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01 M7 13h10 M7 16h6",
  phone: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z M10 6h4 M11 18h2",
  bag: "M5 8h14l2 12H3L5 8Z M9 10V7a3 3 0 0 1 6 0v3",
  flow: "M5 4v6a3 3 0 0 0 3 3h8a3 3 0 0 1 3 3v4 M5 10v10 M3 2h4v4H3z M3 18h4v4H3z M17 18h4v4h-4z",
  chart: "M3 5h18v14H3z M3 9h18 M7 15l3-2 3 2 4-3",
  frames: "M3 9h13v11H3z M8 5h13v11 M7 16l2-2 3 2 M7 12h.01",
  diamond: "M12 2 22 12 12 22 2 12 12 2Z M12 7l5 5-5 5-5-5 5-5Z",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7l1-8Z",
  search: "M15.5 15.5 21 21 M17 10.5a6.5 6.5 0 1 0-13 0 6.5 6.5 0 0 0 13 0Z",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M3 12h18 M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z",
  link: "M10 14l4-4 M8.5 16.5 7 18a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m2 6a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-1.5 1.5",
  target: "M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l8-8m0 0h-4m4 0v4",
  lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
  calendar: "M3 6h18v15H3z M3 10h18 M8 3v5 M16 3v5 M7 14h2m2 0h2m2 0h2 M7 17h2m2 0h2",
  pulse: "M3 12h5l3-7 3 14 3-7h4",
  card: "M3 6h18v12H3z M3 10h18 M7 14h4",
  people: "M15 20H3v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2Z M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M17 14a4 4 0 0 1 4 4v2h-3 M16 5a3 3 0 0 1 0 6",
  note: "M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h8",
  message: "M4 5h16v12H9l-5 4V5Z M8 10h8 M8 13h5",
  bell: "M6 16h12l-1.5-2.5V9a4.5 4.5 0 1 0-9 0v4.5L6 16Z M10 19a2 2 0 0 0 4 0",
  layers: "m12 3 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 16l9 5 9-5",
  type: "M4 5h16 M12 5v15 M8 20h8 M4 5v3m16-3v3",
  spark: "M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z",
  code: "m8 7-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16",
  launch: "M5 19l4-4 M9 19l2-3 M5 15l3-2 M10 14c0-6 5-9 10-10 0 6-4 10-10 10Z M15 9h.01",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  external: "M6 18 18 6 M7 6h11v11",
  plus: "M5 12h14 M12 5v14",
} as const;

export type Glyph = keyof typeof glyphs;

export const serviceGlyphs: Record<ServiceKey, Glyph> = {
  websites: "window",
  apps: "phone",
  ecommerce: "bag",
  automation: "flow",
  crm: "chart",
  social: "frames",
  branding: "diamond",
};

export const deliverableGlyphs: Record<ServiceKey, Glyph[]> = {
  websites: ["window", "bolt", "search", "globe", "calendar", "launch"],
  apps: ["target", "phone", "lock", "calendar", "link", "pulse"],
  ecommerce: ["bag", "card", "layers", "chart", "search", "launch"],
  automation: ["search", "message", "bell", "flow", "note", "pulse"],
  crm: ["people", "calendar", "chart", "lock", "link", "message"],
  social: ["calendar", "frames", "diamond", "type", "bolt", "chart"],
  branding: ["diamond", "type", "spark", "frames", "note", "layers"],
};

export function ServiceIcon({ name }: { name: Glyph }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d={glyphs[name]} />
    </svg>
  );
}
