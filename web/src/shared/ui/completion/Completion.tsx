import Image from "next/image";
import type { ReactNode } from "react";
import celebration from "./celebration.svg";
import * as styles from "./Completion.css";

type CompletionProps = {
  title: string;
  description: string;
  nextAction: ReactNode;
};

export function Completion({ title, description, nextAction }: CompletionProps) {
  return (
    <div className={styles.root} role="status">
      <Image src={celebration} alt="" width={212} height={185} />
      <div className={styles.message}>
        <div>
          <p className={styles.title}>{title}</p>
          <p className={styles.description}>{description}</p>
        </div>
        {nextAction}
      </div>
    </div>
  );
}
