"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { fetchRecruitments, RecruitmentCard, type RecruitmentListItem, type RecruitmentSearchQuery } from "@/entities/recruitment";
import { NetworkError, UnauthorizedError } from "@/shared/api";
import { routes } from "@/shared/config";
import { Button } from "@/shared/ui/button";
import * as styles from "./HomePage.css";

type ListState = {
  items: RecruitmentListItem[];
  nextCursor: string | null;
  loading: boolean;
  error: string | null;
};

export function RecruitmentList({ query }: { query: RecruitmentSearchQuery }) {
  const router = useRouter();
  const [state, setState] = useState<ListState>({ items: [], nextCursor: null, loading: true, error: null });
  const sentinel = useRef<HTMLDivElement>(null);
  const controller = useRef<AbortController | null>(null);
  // IntersectionObserver が同じ位置で何度も呼んでも、続きは 1 回だけ読む
  const requestedCursor = useRef<string | null>(null);

  const load = useCallback(
    async (cursor: string | undefined, signal: AbortSignal) => {
      try {
        const page = await fetchRecruitments(query, cursor, signal);
        setState((current) => ({
          items: cursor ? [...current.items, ...page.items] : page.items,
          nextCursor: page.nextCursor,
          loading: false,
          error: null,
        }));
      } catch (cause) {
        if (signal.aborted) return;
        if (cause instanceof UnauthorizedError) {
          router.replace(routes.login);
          return;
        }
        setState((current) => ({
          ...current,
          loading: false,
          error:
            cause instanceof NetworkError
              ? "サーバーに接続できませんでした。時間をおいて再度お試しください。"
              : "募集の読み込みに失敗しました。時間をおいて再度お試しください。",
        }));
      }
    },
    [query, router],
  );

  useEffect(() => {
    const current = new AbortController();
    controller.current = current;
    void load(undefined, current.signal);
    return () => current.abort();
  }, [load]);

  const loadMore = useCallback(
    (cursor: string) => {
      if (!controller.current || requestedCursor.current === cursor) return;
      requestedCursor.current = cursor;
      setState((current) => ({ ...current, loading: true }));
      void load(cursor, controller.current.signal);
    },
    [load],
  );

  useEffect(() => {
    const target = sentinel.current;
    const cursor = state.nextCursor;
    if (!target || !cursor || state.loading || state.error) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) loadMore(cursor);
    }, { rootMargin: "200px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [state.nextCursor, state.loading, state.error, loadMore]);

  function retry() {
    if (!controller.current) return;
    requestedCursor.current = null;
    setState((current) => ({ ...current, loading: true, error: null }));
    void load(state.nextCursor ?? undefined, controller.current.signal);
  }

  const { items, loading, error } = state;
  return (
    <section className={styles.list} aria-label="募集の一覧" aria-busy={loading}>
      {items.length > 0 && (
        <ul className={styles.cards}>
          {items.map((recruitment) => (
            <li key={recruitment.id}>
              <RecruitmentCard recruitment={recruitment} />
            </li>
          ))}
        </ul>
      )}
      {!loading && !error && items.length === 0 && <p className={styles.message}>条件に合う募集はありません</p>}
      {loading && (
        <p className={styles.message} role="status">
          読み込み中…
        </p>
      )}
      {error && (
        <div className={`${styles.message} ${styles.error}`} role="alert">
          {error}
          <Button variant="secondary" size="small" onClick={retry}>
            もう一度読み込む
          </Button>
        </div>
      )}
      <div ref={sentinel} />
    </section>
  );
}
