"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** e.g. "+500" — the numeric part animates, prefix/suffix stay */
  value: string;
  duration?: number; // ms
  className?: string;
};

export default function CountUp({ value, duration = 1800, className }: Props) {
  const match = value.match(/\d+/);
  const target = match ? parseInt(match[0], 10) : 0;
  const prefix = match ? value.slice(0, match.index) : value;
  const suffix = match
    ? value.slice((match.index ?? 0) + match[0].length)
    : "";

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();
        if (reduced) {
          setDisplay(target);
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className={className} dir="ltr">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
