import { request } from "@/shared/api";
import type { Me, PlayerProfile } from "../model/player";

export function fetchMe(signal?: AbortSignal): Promise<Me> {
  return request<Me>("/api/me", { signal });
}

export async function saveProfile(profile: PlayerProfile): Promise<void> {
  await request<void>("/api/me/profile", { method: "PUT", body: profile });
}
