import type { ReactNode } from "react";
import * as styles from "./SectionHeading.css";

type SectionHeadingProps = {
  children: ReactNode;
  /** 見出しの段階。画面の見出し（h1）の下に置くので、既定は h2 */
  level?: 2 | 3;
  id?: string;
};

/** フォームなどの区切りの見出しと、その下のグラデーションの線 */
export function SectionHeading({ children, level = 2, id }: SectionHeadingProps) {
  const Heading = `h${level}` as const;
  return (
    <div className={styles.root}>
      <Heading id={id} className={styles.heading}>
        {children}
      </Heading>
      <div className={styles.line} aria-hidden />
    </div>
  );
}
