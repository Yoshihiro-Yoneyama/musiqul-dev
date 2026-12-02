import type { Metadata } from "next";
import { Suspense } from "react";
import * as styles from "./HomePage.css";
import { RecruitmentBrowser } from "./RecruitmentBrowser";

export const metadata: Metadata = { title: "ホーム" };

/** ホーム（Figma の Apply、214:1246） */
export function HomePage() {
  return (
    <div className={styles.root}>
      <h1 className={styles.visuallyHidden}>募集の一覧</h1>
      <Suspense>
        <RecruitmentBrowser />
      </Suspense>
    </div>
  );
}
