import type { Instrument } from "@/entities/recruitment";
import { request } from "@/shared/api";

export type MyApplicationStatus = "PENDING" | "APPROVED" | "REJECTED" | "ENDED";

export type MyApplication = {
  id: string;
  recruitmentId: string;
  name: string;
  songTitle: string;
  artist: string;
  ownerName: string | null;
  instrument: Instrument;
  status: MyApplicationStatus;
  appliedAt: Date;
};

type MyApplicationsResponse = { items: (Omit<MyApplication, "appliedAt"> & { appliedAt: string })[] };

export async function fetchMyApplications(signal?: AbortSignal): Promise<MyApplication[]> {
  const response = await request<MyApplicationsResponse>("/api/me/applications", { signal });
  return response.items.map((item) => ({ ...item, appliedAt: new Date(item.appliedAt) }));
}

export async function cancelApplication(id: string): Promise<void> {
  await request<void>(`/api/applications/${encodeURIComponent(id)}`, { method: "DELETE" });
}
