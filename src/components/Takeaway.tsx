import { learnPage } from "../content/learn.ts";
import { takeaway } from "../content/site.ts";
import { Reveal } from "./Reveal.tsx";
import { SectionLabel } from "./SectionLabel.tsx";

export function Takeaway() {
  return (
    <>
      <section className="section takeaway" aria-labelledby="takeaway-heading">
        <div className="wrap">
          <Reveal>
            <SectionLabel index="04" label="Before you share" />
            <div className="section-rule" aria-hidden="true" />
            <h2 className="section-heading" id="takeaway-heading">
              {takeaway.heading}
            </h2>
          </Reveal>
          <ul className="takeaway-grid">
            {takeaway.steps.map((step, index) => (
              <Reveal as="li" className="takeaway-step" key={step.id} delayMs={60 + index * 70}>
                <p className="takeaway-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="closing-strip" aria-labelledby="closing-heading">
        <div className="wrap closing-strip-inner">
          <Reveal>
            <h2 id="closing-heading">{learnPage.practice.heading}</h2>
            <p>{learnPage.practice.support}</p>
            <a className="button" href={learnPage.practice.href}>
              {learnPage.practice.cta}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
