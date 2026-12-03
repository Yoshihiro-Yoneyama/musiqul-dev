import type { ComponentProps } from "react";
import { control, type ControlVariants } from "./TextInput.css";

type TextInputProps = Omit<ComponentProps<"input">, "size"> & ControlVariants;

export function TextInput({ tone, size, className, ...props }: TextInputProps) {
  return <input className={[control({ tone, size }), className].filter(Boolean).join(" ")} {...props} />;
}
