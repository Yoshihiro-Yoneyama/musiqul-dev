import type { ComponentProps } from "react";
import { control, textArea } from "../text-input/TextInput.css";

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={[control({ tone: "dark", size: "large" }), textArea, className].filter(Boolean).join(" ")} {...props} />;
}
