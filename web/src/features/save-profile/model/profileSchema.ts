import { z } from "zod";
import { BIRTH_YEAR_MIN, INTRODUCTION_MAX_LENGTH, PLAYER_NAME_MAX_LENGTH, type PlayerProfile } from "@/entities/player";
import { INSTRUMENTS, type Instrument } from "@/entities/recruitment";

const isInstrument = (value: string): value is Instrument => (INSTRUMENTS as readonly string[]).includes(value);

export function profileSchema(currentYear: number) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, { error: "ユーザー名を入力してください" })
      .max(PLAYER_NAME_MAX_LENGTH, { error: `ユーザー名は${PLAYER_NAME_MAX_LENGTH}文字以内で入力してください` }),
    birthYear: z
      .string()
      .trim()
      .min(1, { error: "生まれた年を入力してください" })
      .regex(/^\d{4}$/, { error: "生まれた年は西暦の4桁で入力してください" })
      .transform(Number)
      .refine((year) => year >= BIRTH_YEAR_MIN && year <= currentYear, {
        error: `生まれた年は${BIRTH_YEAR_MIN}年から${currentYear}年までで入力してください`,
      }),
    birthYearPublic: z.boolean(),
    instruments: z
      .array(z.string())
      .transform((values) => values.filter(isInstrument))
      .refine((values) => values.length > 0, { error: "担当可能楽器を1つ以上選んでください" }),
    introduction: z
      .string()
      .max(INTRODUCTION_MAX_LENGTH, { error: `自己紹介は${INTRODUCTION_MAX_LENGTH}文字以内で入力してください` }),
  }) satisfies z.ZodType<PlayerProfile, unknown>;
}

export function readProfileForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    birthYear: String(formData.get("birthYear") ?? ""),
    birthYearPublic: formData.get("birthYearPublic") === "on",
    instruments: formData.getAll("instruments").map(String),
    introduction: String(formData.get("introduction") ?? ""),
  };
}
