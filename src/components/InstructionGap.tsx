import {
  instructionGapCopy,
  instructionGapDisclosure,
  survey,
  surveyUpdateNote,
} from "../content/site.ts";
import { Reveal } from "./Reveal.tsx";
import { SectionLabel } from "./SectionLabel.tsx";
import { ViewfinderCorners } from "./ViewfinderCorners.tsx";

export function InstructionGap() {
  const disclosure = instructionGapDisclosure(survey);
  const note = surveyUpdateNote(survey);

  return (
    <>
      <section className="instruction-gap" aria-labelledby="instruction-gap-heading">
        <Reveal className="instruction-gap-inner gap-reveal">
          <SectionLabel label="Instruction gap" tone="on-navy" />
          <h2 id="instruction-gap-heading">{instructionGapCopy.heading}</h2>
          <p className="gap-figure">
            <span className="gap-only">{survey.instructionGap.lead}</span>
            <span className="gap-percent-frame">
              <ViewfinderCorners />
              <span className="gap-percent">{survey.instructionGap.value}</span>
            </span>
          </p>
          <p className="gap-support">{survey.instructionGap.label}</p>
          <p className="gap-close">{instructionGapCopy.closing}</p>
          {disclosure ? <p className="gap-disclosure">{disclosure}</p> : null}
          {survey.status !== "draft" ? (
            <p className="gap-disclosure">{survey.instructionGap.context}</p>
          ) : null}
        </Reveal>
      </section>
      {note ? (
        <div className="survey-note-wrap">
          <p className="survey-note">{note}</p>
        </div>
      ) : null}
    </>
  );
}
