import { useId, type ReactNode } from "react";
import { RequiredMark } from "../field";
import { ErrorMessage } from "../error-message";
import * as styles from "../field/Field.css";
import * as fieldsetStyles from "./Fieldset.css";

type FieldsetProps = {
  legend: string;
  required?: boolean;
  hint?: string;
  error?: string;
  /** inline にすると、見出しを左に置いて中身を横に並べる（Figma の募集の作成画面の年齢・性別） */
  layout?: "stacked" | "inline";
  children: ReactNode;
};

export function Fieldset({ legend, required, hint, error, layout = "stacked", children }: FieldsetProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <fieldset
      className={[styles.root, layout === "inline" && fieldsetStyles.inline].filter(Boolean).join(" ")}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
    >
      <legend className={[styles.label, layout === "inline" && fieldsetStyles.inlineLegend].filter(Boolean).join(" ")}>
        {legend}
        {required && <RequiredMark />}
      </legend>
      {children}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <ErrorMessage id={errorId} className={styles.error}>
          {error}
        </ErrorMessage>
      )}
    </fieldset>
  );
}
