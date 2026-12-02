import type { Metadata } from "next";
import { PageTitle } from "@/shared/ui/page-title";
import { LoginForm } from "./LoginForm";
import * as styles from "./LoginPage.css";

export const metadata: Metadata = { title: "ログイン" };

export function LoginPage() {
  return (
    <main className={styles.root}>
      <div className={styles.column}>
        <p className={styles.logo}>Musiqle</p>
        <PageTitle>ログイン</PageTitle>
        <LoginForm />
      </div>
    </main>
  );
}
