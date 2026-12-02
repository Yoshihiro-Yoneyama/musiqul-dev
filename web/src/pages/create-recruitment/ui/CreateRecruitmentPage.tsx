import type { Metadata } from "next";
import { RecruitmentForm } from "@/features/create-recruitment";
import { PageTitle } from "@/shared/ui/page-title";
import * as styles from "./CreateRecruitmentPage.css";

export const metadata: Metadata = { title: "メンバーを募集する" };

/** 募集の作成画面（Figma の Recruiting / Default、1:2） */
export function CreateRecruitmentPage() {
  return (
    <div className={styles.root}>
      <PageTitle>メンバーを募集する</PageTitle>
      <RecruitmentForm />
    </div>
  );
}
