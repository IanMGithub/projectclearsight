import { brand, heroActions } from "../content/site.ts";
import { Logo } from "./Brand.tsx";
import { VerificationTrail } from "./VerificationTrail.tsx";

/** Hero copy is always visible. The illustration is decorative and animates once when motion is allowed. */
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
        <div className="hero-visual">
          <VerificationTrail />
        </div>
      </div>
    </section>
  );
}
