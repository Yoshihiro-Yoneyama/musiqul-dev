"use client";

import { useRouter } from "next/navigation";
import { ProfileForm } from "@/features/save-profile";
import { routes } from "@/shared/config";

export function RegisterProfile() {
  const router = useRouter();
  return <ProfileForm variant="page" onSaved={() => router.replace(routes.home)} />;
}
