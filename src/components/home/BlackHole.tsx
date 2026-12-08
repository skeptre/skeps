"use client";

import { useEffect, useRef } from "react";

import { frame, REST_HOLE, REST_SWIRL, type Point, type Swirl } from "@/lib/black-hole";

const FRAME_MS = 33; // about 30 fps
const IDLE_MS = 3000; // after this long without the pointer, the hole wanders again

// Rendered once on the server (and again identically on hydration). The
// animation below writes straight to the <pre>; React never re-renders it.
const FIRST_FRAME = frame(0, REST_HOLE, REST_SWIRL);

export default function BlackHole() {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = ref.current;
    if (!pre) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cur: Point = { x: 0, y: 0 };
    const sw: Swirl = { x: 0, y: 0, s: 0 };
    let target: Point | null = null;
    let lastMove = 0;
    let prev = 0;
    let raf = 0;
    let visible = true;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - prev < FRAME_MS) return;
      prev = now;
      const active = target !== null && now - lastMove < IDLE_MS;
      let hx: number;
      let hy: number;
      let ss: number;
      if (active && target) {
        hx = target.x * 0.12;
        hy = target.y * 0.12;
        ss = 1.3;
        sw.x += (target.x - sw.x) * 0.25;
        sw.y += (target.y - sw.y) * 0.25;
      } else {
        hx = 0.07 * Math.sin(now / 2300);
        hy = 0.04 * Math.cos(now / 3100);
        ss = 0;
      }
      cur.x += (hx - cur.x) * 0.07;
      cur.y += (hy - cur.y) * 0.07;
      sw.s += (ss - sw.s) * 0.1;
      pre.textContent = frame(now, cur, sw);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(pre);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: PointerEvent) => {
      const b = pre.getBoundingClientRect();
      if (!b.width || !b.height) return;
      target = {
        x: ((e.clientX - b.left) / b.width) * 2 - 1,
        y: ((e.clientY - b.top) / b.height) * 2 - 1,
      };
      lastMove = performance.now();
    };
    const onLeave = () => {
      lastMove = 0;
    };
    pre.addEventListener("pointermove", onMove);
    pre.addEventListener("pointerleave", onLeave);

    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      pre.removeEventListener("pointermove", onMove);
      pre.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <pre ref={ref} className="bh" aria-hidden="true">
      {FIRST_FRAME}
    </pre>
  );
}
