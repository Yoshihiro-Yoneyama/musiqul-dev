import type { Instrument } from "@/entities/recruitment";
import { HttpError, request } from "@/shared/api";

export type ApplyErrorCode =
  | "RECRUITMENT_NOT_FOUND"
  | "RECRUITMENT_NOT_OPEN"
  | "OWN_RECRUITMENT"
  | "INSTRUMENT_NOT_RECRUITED"
  | "ALREADY_APPLIED";

export class ApplyRejectedError extends Error {
  constructor(readonly code: ApplyErrorCode) {
    super(code);
    this.name = "ApplyRejectedError";
  }
}

export async function applyToRecruitment(recruitmentId: string, instrument: Instrument): Promise<void> {
  try {
    await request(`/api/recruitments/${encodeURIComponent(recruitmentId)}/applications`, {
      method: "POST",
      body: { instrument },
    });
  } catch (cause) {
    if (cause instanceof HttpError) {
      const code = (() => {
        try {
          return (JSON.parse(cause.body) as { error?: ApplyErrorCode }).error;
        } catch {
          return undefined;
        }
      })();
      if (code) throw new ApplyRejectedError(code);
    }
    throw cause;
  }
}
