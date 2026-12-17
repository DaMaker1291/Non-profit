import MathText from "./math-text";

/** A formula is a teaching panel, not an empty input field. The tinted panel,
 *  the explicit label and the larger maths make it read as something to study
 *  rather than something to type into. */
export function FormulaPanel({
  notation,
  meaning,
  example,
  label = "Formula",
}: {
  notation: string;
  meaning?: string;
  example?: string;
  label?: string;
}) {
  return (
    <div className="taught-formula">
      <p className="taught-formula-label">{label}</p>
      <div className="taught-formula-math">
        <MathText text={notation} />
      </div>
      {meaning ? (
        <p className="taught-formula-meaning">
          <MathText text={meaning} />
        </p>
      ) : null}
      {example ? (
        <p className="taught-formula-example">
          <MathText text={example} />
        </p>
      ) : null}
    </div>
  );
}
