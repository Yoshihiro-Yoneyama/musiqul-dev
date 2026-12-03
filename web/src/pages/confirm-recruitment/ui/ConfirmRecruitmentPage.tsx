import type { Metadata } from "next";
import { RecruitmentConfirmation } from "@/features/create-recruitment";

export const metadata: Metadata = { title: "募集内容の確認" };

/** 募集内容の確認（Figma の Recruiting / Confirm、3004:6506）と完了（Recruiting / Done、3004:6631） */
export function ConfirmRecruitmentPage() {
  return <RecruitmentConfirmation />;
}
