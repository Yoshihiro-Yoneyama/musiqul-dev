import type { Metadata } from "next";
import { MyApplications } from "./MyApplications";

export const metadata: Metadata = { title: "応募中/参加バンド一覧" };

/** 応募中/参加バンド一覧（Figma の Colab List、454:4752） */
export function MyApplicationsPage() {
  return <MyApplications />;
}
