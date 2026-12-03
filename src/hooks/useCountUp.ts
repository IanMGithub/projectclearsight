import { useEffect, useRef, useState, type RefObject } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion.ts";

/**
 * Counts from 0 to `value` once when the element enters the viewport.
 * The final value stays available to assistive tech via aria-label on the host.
 */
export function useCountUp(
  value: number,
  options: { durationMs?: number } = {},
): { ref: RefObject<HTMLElement | null>; display: number } {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const durationMs = options.durationMs ?? 1000;
  const [animated, setAnimated] = useState(0);
  const started = useRef(false);
  const display = reducedMotion ? value : animated;

  useEffect(() => {
    if (reducedMotion) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver !== "function") {
      setAnimated(value);
      return;
    }

    if (node.dataset.countStarted === "true") {
      setAnimated(value);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || started.current) continue;
          started.current = true;
          node.dataset.countStarted = "true";
          observer.unobserve(entry.target);

          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / durationMs);
            const eased = 1 - (1 - progress) ** 3;
            setAnimated(Math.round(value * eased));
            if (progress < 1) frame = requestAnimationFrame(tick);
            else setAnimated(value);
          };
          frame = requestAnimationFrame(tick);
        }
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [durationMs, reducedMotion, value]);

  return { ref, display };
}
