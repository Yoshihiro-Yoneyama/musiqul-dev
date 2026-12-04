import type { ComponentProps } from "react";
import { control, textArea, type ControlVariants } from "../text-input/TextInput.css";

type TextAreaProps = ComponentProps<"textarea"> & Pick<ControlVariants, "tone">;

/** Figma の Text Field（Dark 401:3064）と Text Field / Light */
export function TextArea({ tone = "dark", className, ...props }: TextAreaProps) {
  return <textarea className={[control({ tone, size: "large" }), textArea, className].filter(Boolean).join(" ")} {...props} />;
}
