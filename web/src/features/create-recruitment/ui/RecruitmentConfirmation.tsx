"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { createRecruitment, RecruitmentSummary, type NewRecruitment } from "@/entities/recruitment";
import { HttpError, NetworkError, UnauthorizedError } from "@/shared/api";
import { routes } from "@/shared/config";
import { Button, ButtonLink } from "@/shared/ui/button";
import { PageTitle } from "@/shared/ui/page-title";
import { clearDraft, useDraft } from "../model/draft";
import * as styles from "./RecruitmentConfirmation.css";
import recruitmentCreated from "./recruitment-created.svg";

/** 下書きの内容を表示し、確定すると募集を作成する */
export function RecruitmentConfirmation() {
  const draft = useDraft();
  const [created, setCreated] = useState(false);

  if (created) return <Created />;
  if (draft === undefined) return null;
  if (draft === null) {
    return (
      <div className={styles.root}>
        <PageTitle>募集内容の確認</PageTitle>
        <div className={styles.body}>
          <p className={styles.error} role="alert">
            確認する入力内容がありません。入力画面からやり直してください。
          </p>
          <div>
            <ButtonLink href={routes.createRecruitment} variant="secondary">
              入力画面へ
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }
  return <Confirmation draft={draft} onCreated={() => setCreated(true)} />;
}

function Created() {
  return (
    <div className={styles.root}>
      <PageTitle>メンバーを募集する</PageTitle>
      <div className={styles.done} role="status">
        <Image src={recruitmentCreated} alt="" width={212} height={185} />
        <div className={styles.doneMessage}>
          <div>
            <p className={styles.doneTitle}>募集を作成しました！</p>
            <p className={styles.doneText}>作成した募集は、ホームの募集の一覧に表示されます。</p>
          </div>
          <ButtonLink href={routes.home} variant="secondary" className={styles.bodyFontButton}>
            ホームへ
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

function Confirmation({ draft, onCreated }: { draft: NewRecruitment; onCreated: () => void }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleCreate() {
    setError(null);
    startTransition(async () => {
      try {
        await createRecruitment(draft);
        onCreated();
        clearDraft();
      } catch (cause) {
        if (cause instanceof UnauthorizedError) {
          router.replace(routes.login);
        } else if (cause instanceof HttpError && cause.status === 400) {
          setError("入力内容を受け付けられませんでした。入力画面に戻って内容を確認してください。");
        } else if (cause instanceof NetworkError) {
          setError("サーバーに接続できませんでした。時間をおいて再度お試しください。");
        } else {
          setError("募集の作成に失敗しました。時間をおいて再度お試しください。");
        }
      }
    });
  }

  return (
    <div className={styles.root}>
      <PageTitle>募集内容の確認</PageTitle>
      <div className={styles.body}>
        <RecruitmentSummary recruitment={draft} />
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <div className={styles.actions}>
          <ButtonLink href={routes.createRecruitment} variant="secondary" aria-disabled={isPending}>
            修正する
          </ButtonLink>
          <Button onClick={handleCreate} loading={isPending}>
            {isPending ? "作成中…" : "この内容で作成する"}
          </Button>
        </div>
      </div>
    </div>
  );
}
