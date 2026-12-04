"use client";

import { useRouter } from "next/navigation";
import { ProfileForm } from "./ProfileForm";
import { routes } from "@/shared/config";

export function RegisterProfile() {
  const router = useRouter();
  return <ProfileForm submitLabel="登録する" onSaved={() => router.replace(routes.home)} />;
}
