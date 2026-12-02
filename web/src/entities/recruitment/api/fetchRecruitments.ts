import { request } from "@/shared/api";
import type {
  GenderRequirement,
  Generation,
  Instrument,
  MusicGenre,
  RecruitmentListItem,
} from "../model/recruitment";

export type RecruitmentSearchQuery = {
  keyword?: string;
  genres?: readonly MusicGenre[];
  instruments?: readonly Instrument[];
  generations?: readonly Generation[];
  genders?: readonly GenderRequirement[];
};

/** GET /api/recruitments のレスポンス（API の SearchRecruitmentsResponse） */
type SearchRecruitmentsResponse = {
  items: (Omit<RecruitmentListItem, "deadline"> & { deadline: string })[];
  nextCursor: string | null;
};

export type RecruitmentPage = { items: RecruitmentListItem[]; nextCursor: string | null };

export async function fetchRecruitments(
  query: RecruitmentSearchQuery,
  cursor?: string,
  signal?: AbortSignal,
): Promise<RecruitmentPage> {
  const params = new URLSearchParams();
  if (query.keyword) params.set("keyword", query.keyword);
  for (const name of ["genres", "instruments", "generations", "genders"] as const) {
    for (const value of query[name] ?? []) params.append(name, value);
  }
  if (cursor) params.set("cursor", cursor);
  const search = params.size > 0 ? `?${params}` : "";
  const response = await request<SearchRecruitmentsResponse>(`/api/recruitments${search}`, { signal });
  return {
    items: response.items.map((item) => ({ ...item, deadline: new Date(item.deadline) })),
    nextCursor: response.nextCursor,
  };
}
