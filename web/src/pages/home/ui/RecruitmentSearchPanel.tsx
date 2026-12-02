"use client";

import { useState, type FormEvent } from "react";
import {
  GENDER_REQUIREMENTS,
  GENERATIONS,
  INSTRUMENTS,
  MUSIC_GENRES,
  genderRequirementLabels,
  generationLabels,
  instrumentLabels,
  musicGenreLabels,
} from "@/entities/recruitment";
import { Button } from "@/shared/ui/button";
import { CheckboxGroup } from "@/shared/ui/checkbox-group";
import { Field } from "@/shared/ui/field";
import { MultiSelect } from "@/shared/ui/multi-select";
import { TextInput } from "@/shared/ui/text-input";
import { emptyCondition, readCondition, type RecruitmentSearchCondition } from "../model/searchCondition";
import * as styles from "./RecruitmentSearchPanel.css";

const options = <V extends string>(values: readonly V[], labels: Record<V, string>) =>
  values.map((value) => ({ value, label: labels[value] }));

type RecruitmentSearchPanelProps = {
  initialCondition: RecruitmentSearchCondition;
  onSearch: (condition: RecruitmentSearchCondition) => void;
};

export function RecruitmentSearchPanel({ initialCondition, onSearch }: RecruitmentSearchPanelProps) {
  const [resetCount, setResetCount] = useState(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(readCondition(new FormData(event.currentTarget)));
  }

  function handleReset() {
    setResetCount((count) => count + 1);
    onSearch(emptyCondition);
  }

  const initial = resetCount === 0 ? initialCondition : emptyCondition;

  return (
    <section className={styles.root} aria-labelledby="recruitment-search-title">
      <form key={resetCount} className={styles.form} onSubmit={handleSubmit} role="search">
        <h2 id="recruitment-search-title" className={styles.title}>
          検索
        </h2>
        <div className={styles.fields}>
          <Field label="ジャンル">
            {(control) => (
              <MultiSelect
                {...control}
                name="genres"
                tone="light"
                size="small"
                tagPlacement="below"
                placeholder="選択してください"
                options={options(MUSIC_GENRES, musicGenreLabels)}
                defaultValues={initial.genres}
              />
            )}
          </Field>
          <Field label="キーワード">
            {(control) => (
              <TextInput
                {...control}
                name="keyword"
                tone="light"
                size="small"
                placeholder="曲名・アーティスト名・コラボ名"
                defaultValue={initial.keyword}
              />
            )}
          </Field>
          <Field label="募集パート">
            {(control) => (
              <MultiSelect
                {...control}
                name="instruments"
                tone="light"
                size="small"
                tagPlacement="below"
                placeholder="選択してください"
                options={options(INSTRUMENTS, instrumentLabels)}
                defaultValues={initial.instruments}
              />
            )}
          </Field>
        </div>
        <CheckboxGroup
          name="generations"
          legend="年齢"
          columns={3}
          options={options(GENERATIONS, generationLabels)}
          defaultValues={initial.generations}
        />
        <CheckboxGroup
          name="genders"
          legend="性別"
          columns={2}
          options={options(GENDER_REQUIREMENTS, genderRequirementLabels)}
          defaultValues={initial.genders}
        />
        <div className={styles.actions}>
          <Button variant="secondary" className={styles.button} onClick={handleReset}>
            リセット
          </Button>
          <Button type="submit" className={styles.button}>
            検索
          </Button>
        </div>
      </form>
    </section>
  );
}
