/** 画面の URL。リンクやリダイレクト先はここから参照し、文字列を直接書かない */
export const routes = {
  home: "/",
  login: "/login",
  registerProfile: "/profile/register",
  createRecruitment: "/collab/recruitment",
  confirmRecruitment: "/collab/recruitment/confirm",
  myApplications: "/applications",
  applyRecruitment: (recruitmentId: string) => `/collab/recruitment/${recruitmentId}/apply`,
} as const;
