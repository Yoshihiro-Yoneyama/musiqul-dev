import { ApplyRecruitmentPage } from "@/pages/apply-recruitment";

export { metadata } from "@/pages/apply-recruitment";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ApplyRecruitmentPage recruitmentId={id} />;
}
