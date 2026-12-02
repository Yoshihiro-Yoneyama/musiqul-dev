import { useId } from "react";
import { formatJstDate } from "@/shared/lib";
import { SectionHeading } from "@/shared/ui/section-heading";
import {
  genderRequirementLabels,
  generationLabels,
  INSTRUMENTS,
  instrumentLabels,
  musicGenreLabels,
  type NewRecruitment,
} from "../model/recruitment";
import * as styles from "./RecruitmentSummary.css";

const EMPTY_TEXT = "未入力";
const ANYONE = "指定なし";

function joinLabels<K extends string>(values: readonly K[], labels: Record<K, string>): string {
  return values.length === 0 ? ANYONE : values.map((value) => labels[value]).join("、");
}

export function RecruitmentSummary({ recruitment }: { recruitment: NewRecruitment }) {
  const id = useId();
  const recruited = INSTRUMENTS.filter((instrument) => (recruitment.recruitedInstruments[instrument] ?? 0) > 0)
    .map((instrument) => `${instrumentLabels[instrument]} ${recruitment.recruitedInstruments[instrument]}人`)
    .join("、");

  const sections: [string, [string, string][]][] = [
    [
      "曲の情報",
      [
        ["曲名", recruitment.songTitle || EMPTY_TEXT],
        ["アーティスト名", recruitment.artist || EMPTY_TEXT],
        ["ジャンル", joinLabels(recruitment.genres, musicGenreLabels)],
      ],
    ],
    [
      "コラボの情報",
      [
        ["コラボ名", recruitment.name],
        ["募集締切日", formatJstDate(recruitment.deadline)],
      ],
    ],
    [
      "募集するメンバー",
      [
        ["年齢", joinLabels(recruitment.requiredGenerations, generationLabels)],
        ["性別", joinLabels(recruitment.requiredGenders, genderRequirementLabels)],
        ["楽器", recruited],
        ["あなたの担当楽器", joinLabels(recruitment.ownerInstruments, instrumentLabels)],
      ],
    ],
  ];

  return (
    <div className={styles.root}>
      {sections.map(([heading, rows], index) => (
        <section key={heading} className={styles.section} aria-labelledby={`${id}-${index}`}>
          <SectionHeading id={`${id}-${index}`}>{heading}</SectionHeading>
          <dl className={styles.list}>
            {rows.map(([term, description]) => (
              <div key={term} className={styles.row}>
                <dt className={styles.term}>{term}</dt>
                <dd className={styles.description}>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section className={styles.section} aria-labelledby={`${id}-memo`}>
        <SectionHeading id={`${id}-memo`}>自由入力欄</SectionHeading>
        <p className={styles.memo}>{recruitment.memo || EMPTY_TEXT}</p>
      </section>
    </div>
  );
}
