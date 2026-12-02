"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { routes } from "@/shared/config";
import { readCondition, toSearchParams, type RecruitmentSearchCondition } from "../model/searchCondition";
import * as styles from "./HomePage.css";
import { RecruitmentList } from "./RecruitmentList";
import { RecruitmentSearchPanel } from "./RecruitmentSearchPanel";

/** 検索の条件は URL のクエリに置く。再読み込みや共有、ブラウザの戻るで同じ結果になる */
export function RecruitmentBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString() ?? "";
  const condition = useMemo(() => readCondition(new URLSearchParams(queryString)), [queryString]);

  function search(next: RecruitmentSearchCondition) {
    const params = toSearchParams(next).toString();
    router.push(params ? `${routes.home}?${params}` : routes.home);
  }

  return (
    <>
      <RecruitmentList key={queryString} query={condition} />
      <aside className={styles.search} aria-label="募集の検索">
        <div className={styles.sticky}>
          <RecruitmentSearchPanel key={queryString} initialCondition={condition} onSearch={search} />
        </div>
      </aside>
    </>
  );
}
