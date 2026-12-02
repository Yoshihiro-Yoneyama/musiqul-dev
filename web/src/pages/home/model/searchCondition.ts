import {
  GENDER_REQUIREMENTS,
  GENERATIONS,
  INSTRUMENTS,
  MUSIC_GENRES,
  type GenderRequirement,
  type Generation,
  type Instrument,
  type MusicGenre,
} from "@/entities/recruitment";

export type RecruitmentSearchCondition = {
  keyword: string;
  genres: MusicGenre[];
  instruments: Instrument[];
  generations: Generation[];
  genders: GenderRequirement[];
};

export const emptyCondition: RecruitmentSearchCondition = {
  keyword: "",
  genres: [],
  instruments: [],
  generations: [],
  genders: [],
};

const pick = <V extends string>(values: string[], allowed: readonly V[]): V[] =>
  allowed.filter((value) => values.includes(value));

type ReadableParams = { get(name: string): unknown; getAll(name: string): unknown[] };

export function readCondition(params: ReadableParams): RecruitmentSearchCondition {
  const list = (name: string) => params.getAll(name).map(String);
  return {
    keyword: String(params.get("keyword") ?? "").trim(),
    genres: pick(list("genres"), MUSIC_GENRES),
    instruments: pick(list("instruments"), INSTRUMENTS),
    generations: pick(list("generations"), GENERATIONS),
    genders: pick(list("genders"), GENDER_REQUIREMENTS),
  };
}

export function toSearchParams(condition: RecruitmentSearchCondition): URLSearchParams {
  const params = new URLSearchParams();
  if (condition.keyword) params.set("keyword", condition.keyword);
  for (const name of ["genres", "instruments", "generations", "genders"] as const) {
    for (const value of condition[name]) params.append(name, value);
  }
  return params;
}
