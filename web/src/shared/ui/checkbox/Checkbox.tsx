import type { ComponentProps, ReactNode } from "react";
import { checkbox, label as labelStyle } from "./Checkbox.css";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  /** チェックボックスの右に置く文字（Figma の Check + p） */
  label?: ReactNode;
};

/** チェックボックス（Figma の Check）。ブラウザ標準の input を描き直す */
export function Checkbox({ label, className, ...props }: CheckboxProps) {
  const input = <input type="checkbox" className={[checkbox, className].filter(Boolean).join(" ")} {...props} />;
  if (label === undefined) return input;
  return (
    <label className={labelStyle}>
      {input}
      {label}
    </label>
  );
}
