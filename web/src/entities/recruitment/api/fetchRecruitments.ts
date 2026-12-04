import { HttpError, request } from "@/shared/api";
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
type RecruitmentItemResponse = Omit<RecruitmentListItem, "deadline"> & { deadline: string };

type SearchRecruitmentsResponse = {
  items: RecruitmentItemResponse[];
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
    items: response.items.map(toListItem),
    nextCursor: response.nextCursor,
  };
}

const toListItem = (item: RecruitmentItemResponse): RecruitmentListItem => ({ ...item, deadline: new Date(item.deadline) });

/** 募集中で締め切り前の募集を 1 件。締め切った・ない募集なら null */
export async function fetchRecruitment(id: string, signal?: AbortSignal): Promise<RecruitmentListItem | null> {
  try {
    return toListItem(await request<RecruitmentItemResponse>(`/api/recruitments/${encodeURIComponent(id)}`, { signal }));
  } catch (cause) {
    if (cause instanceof HttpError && cause.status === 404) return null;
    throw cause;
  }
}
