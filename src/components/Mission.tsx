import { mission } from "../content/site.ts";
import { Reveal } from "./Reveal.tsx";
import { SectionLabel } from "./SectionLabel.tsx";

/** Short excerpt from the mission statement for the asymmetric aside. */
const missionPull = "thoughtful, evidence-based decisions about what they trust and share.";

export function Mission() {
  return (
    <section className="section mission" id={mission.id} aria-labelledby="mission-heading">
      <div className="wrap mission-layout">
        <Reveal className="mission-copy">
          <SectionLabel index="02" label="Our mission" />
          <div className="section-rule" aria-hidden="true" />
          <h2 className="section-heading" id="mission-heading">
            {mission.heading}
          </h2>
          <p className="mission-statement">{mission.statement}</p>
        </Reveal>
        <Reveal className="mission-aside" delayMs={90}>
          <div aria-hidden="true">
            <p className="mission-index">02</p>
            <blockquote className="mission-pull">“{missionPull}”</blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
