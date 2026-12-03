import { z } from "zod";
import {
  GENDER_REQUIREMENTS,
  GENERATIONS,
  INSTRUMENTS,
  MUSIC_GENRES,
  RECRUITMENT_LIMITS,
  type Instrument,
  type NewRecruitment,
} from "@/entities/recruitment";

const { nameMaxLength, songTitleMaxLength, artistMaxLength, memoMaxLength, instrumentCountMax } =
  RECRUITMENT_LIMITS;

const maxLength = (max: number, label: string) =>
  z.string().trim().max(max, { error: `${label}は${max}文字以内で入力してください` });

const songInfoFields = new Set(["songTitle", "artist", "genres"]);

const instrumentRowSchema = z.object({ instrument: z.string(), count: z.string() });

const isInstrument = (value: string): value is Instrument => (INSTRUMENTS as readonly string[]).includes(value);
const isCount = (value: string) => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= instrumentCountMax;

const recruitedInstrumentsSchema = z
  .array(instrumentRowSchema)
  .transform((rows) => rows.filter((row) => row.instrument !== "" || row.count !== ""))
  .superRefine((rows, context) => {
    const issue = (message: string) => context.addIssue({ code: "custom", message });
    if (rows.some((row) => row.instrument === "" || row.count === "")) issue("楽器と人数の両方を選んでください");
    else if (rows.some((row) => !isInstrument(row.instrument) || !isCount(row.count))) issue("楽器と人数を選び直してください");
    else if (new Set(rows.map((row) => row.instrument)).size !== rows.length) issue("同じ楽器が複数あります");
    else if (rows.length === 0) issue("募集する楽器を1つ以上選んでください");
  })
  .transform(
    (rows) =>
      Object.fromEntries(rows.map((row) => [row.instrument, Number(row.count)])) as Partial<Record<Instrument, number>>,
  );

const deadlineSchema = z
  .string()
  .min(1, { error: "募集締切日を選んでください" })
  .regex(/^\d{4}-\d{2}-\d{2}$/, { error: "募集締切日の形式が正しくありません" })
  .transform((date) => new Date(`${date}T23:59:59+09:00`))
  .refine((date) => !Number.isNaN(date.getTime()), { error: "募集締切日の形式が正しくありません" })
  .refine((date) => date.getTime() > Date.now(), { error: "募集締切日には今日以降の日付を選んでください" });

export const recruitmentFormSchema = z
  .object({
    name: maxLength(nameMaxLength, "コラボ名").min(1, { error: "コラボ名を入力してください" }),
    songTitle: maxLength(songTitleMaxLength, "曲名"),
    artist: maxLength(artistMaxLength, "アーティスト名"),
    genres: z.array(z.enum(MUSIC_GENRES)),
    ownerInstruments: z.array(z.enum(INSTRUMENTS)),
    recruitedInstruments: recruitedInstrumentsSchema,
    requiredGenerations: z.array(z.enum(GENERATIONS)),
    requiredGenders: z.array(z.enum(GENDER_REQUIREMENTS)),
    deadline: deadlineSchema,
    memo: maxLength(memoMaxLength, "自由入力欄"),
  })
  // API のドメインモデル（Recruitment.kt の requireSongInfo）と同じ決まり
  .refine(({ songTitle, artist, genres }) => songTitle !== "" || artist !== "" || genres.length > 0, {
    error: "曲名、アーティスト名、ジャンルのうち、最低1つを入力してください",
    path: ["songTitle"],
    // 他の項目にエラーがあっても、この 3 項目が正しければ同時にエラーを出す
    when: ({ issues }) => !issues.some((issue) => songInfoFields.has(String(issue.path?.[0]))),
  }) satisfies z.ZodType<NewRecruitment, unknown>;

export type RecruitmentFormFields = z.input<typeof recruitmentFormSchema>;

export const recruitedInstrumentFieldNames = { instrument: "recruitedInstrument", count: "recruitedCount" } as const;

export function readRecruitmentForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? "");
  const list = (name: string) => formData.getAll(name).map(String);
  const counts = list(recruitedInstrumentFieldNames.count);
  return recruitmentFormSchema.safeParse({
    name: text("name"),
    songTitle: text("songTitle"),
    artist: text("artist"),
    genres: list("genres"),
    ownerInstruments: list("ownerInstruments"),
    recruitedInstruments: list(recruitedInstrumentFieldNames.instrument).map((instrument, index) => ({
      instrument,
      count: counts[index] ?? "",
    })),
    requiredGenerations: list("requiredGenerations"),
    requiredGenders: list("requiredGenders"),
    deadline: text("deadline"),
    memo: text("memo"),
  });
}

/** en-CA の書式は、入力欄の値と同じ YYYY-MM-DD になる */
export function toDeadlineFieldValue(deadline: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(deadline);
}
