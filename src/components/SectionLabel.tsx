type SectionLabelProps = {
  index?: string;
  label: string;
  tone?: "default" | "on-navy";
};

/** Small uppercase editorial label, e.g. “01 — The problem”. */
export function SectionLabel({ index, label, tone = "default" }: SectionLabelProps) {
  return (
    <p className={tone === "on-navy" ? "section-label section-label-on-navy" : "section-label"}>
      {index ? (
        <>
          <span className="section-label-index">{index}</span>
          <span className="section-label-rule" aria-hidden="true" />
        </>
      ) : null}
      <span className="section-label-text">{label}</span>
    </p>
  );
}
