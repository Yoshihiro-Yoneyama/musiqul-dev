import type { ReactNode } from "react";
import { errorMessage } from "./ErrorMessage.css";

type ErrorMessageProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

export function ErrorMessage({ children, id, className }: ErrorMessageProps) {
  return (
    <p id={id} className={[errorMessage, className].filter(Boolean).join(" ")} role="alert">
      {children}
    </p>
  );
}
