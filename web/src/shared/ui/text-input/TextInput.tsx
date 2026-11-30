import type { ComponentProps } from "react";
import { control, type ControlVariants } from "./TextInput.css";

type TextInputProps = Omit<ComponentProps<"input">, "size"> & ControlVariants;

/** 1 行の入力欄。tone（dark / light）と size（large: 56px / small: 40px）は Figma の Input に合わせる */
export function TextInput({ tone, size, className, ...props }: TextInputProps) {
  return <input className={[control({ tone, size }), className].filter(Boolean).join(" ")} {...props} />;
}
