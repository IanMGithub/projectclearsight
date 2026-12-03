import { draftSurveyNotice, problem, survey, surveyFraming } from "../content/site.ts";
import { useCountUp } from "../hooks/useCountUp.ts";
import { Reveal } from "./Reveal.tsx";
import { SectionLabel } from "./SectionLabel.tsx";

function StatValue({ percent }: { percent: number }) {
  const { ref, display } = useCountUp(percent);

  return (
    <p className="stat-value" ref={ref as never} aria-label={`${percent}%`}>
      <span aria-hidden="true">{display}%</span>
    </p>
  );
}

export function Problem() {
  return (
    <section className="section problem" id={problem.id} aria-labelledby="problem-heading">
      <div className="wrap">
        <Reveal>
          <SectionLabel index="01" label="The problem" />
          <div className="section-rule" aria-hidden="true" />
          <h2 className="section-heading" id="problem-heading">
            {problem.heading}
          </h2>
        </Reveal>
        {survey.status === "draft" ? <p className="draft-notice">{draftSurveyNotice}</p> : null}
        <Reveal delayMs={60}>
          <p className="survey-framing">{surveyFraming(survey)}</p>
        </Reveal>
        <ul className="stat-grid">
          {survey.statistics.map((item, index) => (
            <Reveal as="li" key={item.id} delayMs={80 + index * 70}>
              <StatValue percent={item.percent} />
              <p className="stat-label">{item.label}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delayMs={120}>
          <p className="problem-emphasis">{problem.emphasis}</p>
        </Reveal>
      </div>
    </section>
  );
}
