import type { ReactNode } from "react";
import * as styles from "./PageTitle.css";

export function PageTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h1 className={[styles.title, className].filter(Boolean).join(" ")}>{children}</h1>;
}
