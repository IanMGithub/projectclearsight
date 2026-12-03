import { useEffect, useRef, type RefObject } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion.ts";

/**
 * One-shot scroll reveal. Content stays visible without JS or IntersectionObserver.
 * When motion is allowed, the element starts in a soft offset state until it enters view.
 */
export function useReveal<T extends HTMLElement>(
  options: { delayMs?: number; rootMargin?: string } = {},
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const delayMs = options.delayMs ?? 0;
  const rootMargin = options.rootMargin ?? "0px 0px -8% 0px";

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reducedMotion || typeof IntersectionObserver !== "function") {
      node.classList.add("is-revealed");
      return;
    }

    node.classList.add("reveal");
    let timeoutId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          timeoutId = window.setTimeout(() => {
            entry.target.classList.add("is-revealed");
          }, delayMs);
        }
      },
      { root: null, rootMargin, threshold: 0.12 },
    );

    observer.observe(node);

    return () => {
      window.clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [delayMs, reducedMotion, rootMargin]);

  return ref;
}
