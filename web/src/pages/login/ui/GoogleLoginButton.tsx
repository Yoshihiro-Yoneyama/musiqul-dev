"use client";

import { FirebaseError } from "firebase/app";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { routes } from "@/shared/config";
import { Button } from "@/shared/ui/button";
import { ErrorMessage } from "@/shared/ui/error-message";
import { loginWithGoogle } from "../api/loginWithGoogle";
import googleG from "./google-g.svg";
import * as styles from "./LoginPage.css";

const CANCELLED = new Set(["auth/popup-closed-by-user", "auth/cancelled-popup-request"]);

export function GoogleLoginButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    setError(null);
    startTransition(async () => {
      try {
        await loginWithGoogle();
        router.replace(routes.home);
      } catch (cause) {
        if (cause instanceof FirebaseError && CANCELLED.has(cause.code)) return;
        setError("Google でのログインに失敗しました。時間をおいて再度お試しください。");
      }
    });
  }

  return (
    <div className={styles.login}>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Button variant="secondary" onClick={handleClick} loading={isPending}>
        <Image src={googleG} alt="" width={20} height={20} className={styles.googleMark} />
        Google でログイン
      </Button>
    </div>
  );
}
