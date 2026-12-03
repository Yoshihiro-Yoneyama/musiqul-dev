import type { ComponentProps, ReactNode } from "react";
import { label as labelStyle, radio } from "./Radio.css";

type RadioProps = Omit<ComponentProps<"input">, "type"> & {
  label?: ReactNode;
};

export function Radio({ label, className, ...props }: RadioProps) {
  const input = <input type="radio" className={[radio, className].filter(Boolean).join(" ")} {...props} />;
  if (label === undefined) return input;
  return (
    <label className={labelStyle}>
      {input}
      {label}
    </label>
  );
}
