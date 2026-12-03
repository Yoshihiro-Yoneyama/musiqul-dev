"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { routes } from "@/shared/config";
import { logout } from "../api/logout";
import * as styles from "./AppSidebar.css";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      try {
        await logout();
      } catch {
        // セッションが切れているなどで失敗しても、ログイン画面へ戻す
      }
      router.replace(routes.login);
    });
  }

  return (
    <button type="button" className={styles.navItem} onClick={handleClick} disabled={isPending}>
      ログアウト
    </button>
  );
}
