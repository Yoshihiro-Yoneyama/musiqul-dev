import type { ComponentProps } from "react";
import { control, textArea } from "../text-input/TextInput.css";

/** 複数行の入力欄（Figma の Text Field）。状態の見た目は Dark / Large の入力欄と同じにする */
export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={[control({ tone: "dark", size: "large" }), textArea, className].filter(Boolean).join(" ")} {...props} />;
}
