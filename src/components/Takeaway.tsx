import { takeaway } from "../content/site.ts";
import { Reveal } from "./Reveal.tsx";

export function Takeaway() {
  return (
    <section className="section takeaway" aria-labelledby="takeaway-heading">
      <div className="wrap">
        <Reveal>
          <div className="section-rule" aria-hidden="true" />
          <h2 className="section-heading" id="takeaway-heading">
            {takeaway.heading}
          </h2>
        </Reveal>
        <ul className="takeaway-grid">
          {takeaway.steps.map((step, index) => (
            <Reveal as="li" className="takeaway-step" key={step.id} delayMs={60 + index * 70}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
