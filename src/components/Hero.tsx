import { brand, heroActions } from "../content/site.ts";
import { Logo } from "./Brand.tsx";

/**
 * Hero copy stays fully visible without waiting on JS.
 * The adjacent panel uses a one-shot blur-to-clarity motif (logo-derived geometry).
 * Challenge photographs are not used here so the panel never reads as a claim example.
 */
export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="site-title">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <Logo className="hero-logo" priority />
          <h1 id="site-title">{brand.name}</h1>
          <p className="hero-catch">{brand.catchphrase}</p>
          <p className="hero-support">{brand.heroSupport}</p>
          <div className="hero-actions">
            <a className="button" href={heroActions.primary.href}>
              {heroActions.primary.label}
            </a>
            <a className="text-link" href={heroActions.secondary.href}>
              {heroActions.secondary.label}
            </a>
          </div>
        </div>
        <div className="hero-focus" aria-hidden="true">
          <div className="hero-focus-frame">
            <div className="hero-focus-panel">
              <span className="hero-focus-soft" />
              <span className="hero-focus-sharp" />
              <span className="hero-focus-mark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
