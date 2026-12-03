import { pillars } from "../content/site.ts";
import { openDestination } from "../content/links.ts";
import { ExternalLink } from "./ExternalLink.tsx";
import { Reveal } from "./Reveal.tsx";
import { SectionLabel } from "./SectionLabel.tsx";

export function Pillars() {
  return (
    <section className="section pillars" id={pillars.id} aria-labelledby="pillars-heading">
      <div className="wrap">
        <Reveal>
          <SectionLabel index="03" label="How you can learn" />
          <div className="section-rule" aria-hidden="true" />
          <h2 className="section-heading" id="pillars-heading">
            {pillars.heading}
          </h2>
          <p className="pillars-intro">{pillars.intro}</p>
        </Reveal>
        <ul className="pillar-grid">
          {pillars.items.map((item, index) => {
            const href = openDestination(item);
            const linked = Boolean(item.internalPath || href);
            return (
              <Reveal
                as="li"
                className={linked ? "pillar pillar-linked" : "pillar"}
                key={item.id}
                delayMs={70 + index * 80}
              >
                <p className="pillar-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="pillar-label">{item.label}</p>
                <h3>{item.title}</h3>
                <p className="pillar-description">{item.description}</p>
                {item.internalPath ? (
                  <a className="text-link" href={item.internalPath}>
                    {item.ctaLabel || "Learn more"}
                  </a>
                ) : href ? (
                  <ExternalLink className="text-link" href={href}>
                    {item.ctaLabel || "Learn more"}
                  </ExternalLink>
                ) : null}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
