"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { fetchMe } from "@/entities/player";
import { UnauthorizedError } from "@/shared/api";
import { routes } from "@/shared/config";

/** proxy はログインの Cookie しか見ないので、プロフィールの有無はここで api に聞く */
export function ProfileGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchMe(controller.signal)
      .then((me) => {
        if (me.profile) setReady(true);
        else router.replace(routes.registerProfile);
      })
      .catch((cause) => {
        if (controller.signal.aborted) return;
        if (cause instanceof UnauthorizedError) router.replace(routes.login);
        // 通信の失敗などでは画面を止めず、各画面の API の呼び出しでエラーを出す
        else setReady(true);
      });
    return () => controller.abort();
  }, [router]);

  return ready ? children : null;
}
