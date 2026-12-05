import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.ts";
import { ViewfinderCorners } from "./ViewfinderCorners.tsx";

const checkpoints = ["Source", "Context", "Evidence"] as const;

/**
 * One-shot verification trail for the home hero.
 * Without JavaScript, or with reduced motion, the resolved frame is shown immediately.
 */
export function VerificationTrail() {
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const node = rootRef.current;
    if (!node) return;

    let cancelled = false;
    const play = () => {
      if (cancelled) return;
      setPlaying(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!cancelled) setPlaying(true);
        });
      });
    };

    if (run > 0 || typeof IntersectionObserver !== "function") {
      play();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reducedMotion, run]);

  return (
    <div className="verification-trail-slot" ref={rootRef}>
      <figure
        className={playing ? "verification-trail is-playing" : "verification-trail"}
        role="img"
        aria-label="Illustration of checking a post’s source, context, and evidence."
      >
        <div className="vt-stage" aria-hidden="true">
          <div className="vt-card">
            <div className="vt-header">
              <span className="vt-avatar" />
              <span className="vt-meta">
                <span className="vt-line vt-line-short" />
                <span className="vt-line vt-line-tiny" />
              </span>
            </div>
            <div className="vt-media">
              <ViewfinderCorners />
              <svg className="vt-picture" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg">
                <rect width="240" height="150" fill="#e7eef8" />
                <rect x="16" y="22" width="58" height="42" fill="#082041" />
                <rect x="86" y="34" width="78" height="30" fill="#12539f" />
                <circle cx="198" cy="40" r="16" fill="#9aa5b2" />
                <rect x="16" y="84" width="132" height="14" fill="#d7dbe1" />
                <rect x="16" y="108" width="86" height="14" fill="#d7dbe1" />
              </svg>
            </div>
            <div className="vt-caption-bars">
              <span className="vt-line vt-line-long" />
              <span className="vt-line vt-line-medium" />
            </div>
          </div>

          <div className="vt-trail">
            <svg className="vt-lead" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
              <path className="vt-seg vt-seg-1" pathLength="100" d="M0 0.5 H1" />
            </svg>
            <svg className="vt-svg" viewBox="0 0 2 2" preserveAspectRatio="none" aria-hidden="true">
              <path className="vt-seg vt-seg-2" pathLength="100" d="M1 0 V1" />
              <path className="vt-seg vt-seg-3" pathLength="100" d="M1 1 V2" />
            </svg>
            <ol className="vt-stops">
              {checkpoints.map((label, index) => (
                <li key={label}>
                  <span className={`vt-node vt-node-${index + 1}`}>
                    <span className="vt-node-fill" />
                  </span>
                  <span className="vt-label">{label}</span>
                </li>
              ))}
            </ol>
            <div className="vt-glass-mover">
              <div className="vt-glass">
                <ViewfinderCorners />
              </div>
            </div>
          </div>

          <p className="vt-resolve">Verify before you share</p>
        </div>
        <figcaption className="vt-credit">Illustration — not a real post.</figcaption>
      </figure>
      {reducedMotion ? null : (
        <button type="button" className="text-link vt-replay" onClick={() => setRun((value) => value + 1)}>
          Replay
        </button>
      )}
    </div>
  );
}
