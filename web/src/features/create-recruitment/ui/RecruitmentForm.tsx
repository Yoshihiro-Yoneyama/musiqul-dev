"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import {
  GENDER_REQUIREMENTS,
  GENERATIONS,
  INSTRUMENTS,
  MUSIC_GENRES,
  genderRequirementLabels,
  generationLabels,
  instrumentLabels,
  musicGenreLabels,
  type NewRecruitment,
} from "@/entities/recruitment";
import { routes } from "@/shared/config";
import { toFieldErrors, type FieldErrors } from "@/shared/lib";
import { Button } from "@/shared/ui/button";
import { today } from "@/shared/ui/calendar";
import { CheckboxGroup } from "@/shared/ui/checkbox-group";
import { DateField } from "@/shared/ui/date-field";
import { Field } from "@/shared/ui/field";
import { Fieldset } from "@/shared/ui/fieldset";
import { MultiSelect } from "@/shared/ui/multi-select";
import { SectionHeading } from "@/shared/ui/section-heading";
import { TextArea } from "@/shared/ui/text-area";
import { TextInput } from "@/shared/ui/text-input";
import { saveDraft, useDraft } from "../model/draft";
import { readRecruitmentForm, toDeadlineFieldValue, type RecruitmentFormFields } from "../model/schema";
import { InstrumentRows } from "./InstrumentRows";
import * as styles from "./RecruitmentForm.css";

const options = <V extends string>(values: readonly V[], labels: Record<V, string>) =>
  values.map((value) => ({ value, label: labels[value] }));

/** 募集の入力フォーム（Figma の募集の作成画面）。検証に通ったら下書きとして保存し、確認画面へ進む */
export function RecruitmentForm() {
  const draft = useDraft();
  if (draft === undefined) return null; // 下書きを読み込むまでは描画しない（入力欄の初期値がずれるため）
  return <RecruitmentFormContent draft={draft} />;
}

function RecruitmentFormContent({ draft }: { draft: NewRecruitment | null }) {
  const router = useRouter();
  const id = useId();
  const [errors, setErrors] = useState<FieldErrors<RecruitmentFormFields>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = readRecruitmentForm(new FormData(form));
    if (!result.success) {
      setErrors(toFieldErrors(result.error));
      // エラーの出た最初の項目へ移る（エラーの表示を待ってから探す）
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid='true']")?.focus());
      return;
    }
    setErrors({});
    saveDraft(result.data);
    router.push(routes.confirmRecruitment);
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="募集の作成" className={styles.form}>
      <section className={styles.section} aria-labelledby={`${id}-song`}>
        <SectionHeading id={`${id}-song`}>曲の情報</SectionHeading>
        <p className={styles.note}>曲名、アーティスト名、ジャンル名のうち、最低１つを入力してください。</p>
        <div className={styles.twoColumns}>
          <Field label="曲名" error={errors.songTitle}>
            {(control) => <TextInput {...control} name="songTitle" placeholder="入力してください" defaultValue={draft?.songTitle} />}
          </Field>
          <Field label="アーティスト名" error={errors.artist}>
            {(control) => <TextInput {...control} name="artist" placeholder="入力してください" defaultValue={draft?.artist} />}
          </Field>
          <Field label="ジャンル（複数選択可）" error={errors.genres}>
            {(control) => (
              <MultiSelect
                {...control}
                name="genres"
                placeholder="選択してください"
                options={options(MUSIC_GENRES, musicGenreLabels)}
                defaultValues={draft?.genres}
              />
            )}
          </Field>
        </div>
      </section>

      <section className={styles.section} aria-labelledby={`${id}-collab`}>
        <SectionHeading id={`${id}-collab`}>コラボの情報</SectionHeading>
        <div className={styles.twoColumns}>
          <Field label="コラボ名" required error={errors.name}>
            {(control) => <TextInput {...control} name="name" placeholder="入力してください" defaultValue={draft?.name} />}
          </Field>
          <Field label="募集締切日" required error={errors.deadline}>
            {(control) => (
              <DateField
                {...control}
                name="deadline"
                placeholder="入力してください"
                min={today()}
                defaultValue={draft ? toDeadlineFieldValue(draft.deadline) : undefined}
              />
            )}
          </Field>
        </div>
      </section>

      <section className={styles.section} aria-labelledby={`${id}-members`}>
        <SectionHeading id={`${id}-members`}>募集するメンバー</SectionHeading>
        <div className={styles.rows}>
          <div className={styles.conditions}>
            <CheckboxGroup
              layout="inline"
              name="requiredGenerations"
              legend="年齢"
              options={options(GENERATIONS, generationLabels)}
              defaultValues={draft?.requiredGenerations}
              error={errors.requiredGenerations}
            />
            <CheckboxGroup
              layout="inline"
              name="requiredGenders"
              legend="性別"
              options={options(GENDER_REQUIREMENTS, genderRequirementLabels)}
              defaultValues={draft?.requiredGenders}
              error={errors.requiredGenders}
            />
          </div>
          <Fieldset legend="楽器" required error={errors.recruitedInstruments}>
            <InstrumentRows defaultValue={draft?.recruitedInstruments} />
          </Fieldset>
          {/* Figma にはまだない項目。Figma に入力欄が足されたら差し替える */}
          <CheckboxGroup
            name="ownerInstruments"
            legend="あなたの担当楽器"
            options={options(INSTRUMENTS, instrumentLabels)}
            defaultValues={draft?.ownerInstruments}
            error={errors.ownerInstruments}
          />
        </div>
      </section>

      <section className={styles.section} aria-labelledby={`${id}-memo`}>
        <SectionHeading id={`${id}-memo`}>自由入力欄</SectionHeading>
        <Field label="自由入力欄" labelHidden error={errors.memo}>
          {(control) => <TextArea {...control} name="memo" placeholder="入力してください" defaultValue={draft?.memo} />}
        </Field>
      </section>

      <div className={styles.actions}>
        <Button type="submit" endIcon="arrow-right">
          内容を確認する
        </Button>
      </div>
    </form>
  );
}
