import { getGsap } from "@/lib/gsap";

// Below-the-fold sections don't need their ScrollTriggers while the page is
// still loading. Each setup runs in its own idle slot, so none of them can
// add up to one long main-thread freeze. The first sign of user input runs
// whatever is left right away, so nobody can scroll past an unwired section.
type Task = () => void;

const queue: Task[] = [];
const INPUT_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown", "scroll"] as const;
const IDLE_TIMEOUT_MS = 1000;
let running = false;

function finish() {
  running = false;
  INPUT_EVENTS.forEach((e) => window.removeEventListener(e, flush, true));
  // Pins push everything below them down, so triggers must be measured in
  // page order, whatever order the sections happened to register in.
  const { ScrollTrigger } = getGsap();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

function flush() {
  if (!running) return;
  while (queue.length) queue.shift()!();
  finish();
}

function next() {
  if (!running) return;
  const task = queue.shift();
  if (!task) return finish();
  task();
  scheduleNext();
}

function scheduleNext() {
  // Safari has no requestIdleCallback
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(next, { timeout: IDLE_TIMEOUT_MS });
  } else {
    setTimeout(next, 50);
  }
}

/** Queue a setup; returns a cancel function for effect cleanup. */
export function deferSetup(task: Task) {
  queue.push(task);
  if (!running) {
    running = true;
    INPUT_EVENTS.forEach((e) =>
      window.addEventListener(e, flush, { capture: true, passive: true })
    );
    scheduleNext();
  }
  return () => {
    const i = queue.indexOf(task);
    if (i !== -1) queue.splice(i, 1);
  };
}
