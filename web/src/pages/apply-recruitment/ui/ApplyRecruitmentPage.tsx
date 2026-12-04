import type { Metadata } from "next";
import { ApplyRecruitment } from "./ApplyRecruitment";

export const metadata: Metadata = { title: "コラボに応募する" };

/** 応募の画面（Figma の ApplyForm、286:12490・438:20743）と完了（Done、335:2739） */
export function ApplyRecruitmentPage({ recruitmentId }: { recruitmentId: string }) {
  return <ApplyRecruitment recruitmentId={recruitmentId} />;
}
