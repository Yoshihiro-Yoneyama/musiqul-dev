import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 配置は Figma の募集の作成画面（1:2、本文は 402:3682）に合わせる
/** 区切り（曲の情報、コラボの情報、募集するメンバー、自由入力欄）の間は 40px */
export const form = style({ display: "flex", flexDirection: "column", gap: "40px" });

/** 見出しと中身の間は 24px */
export const section = style({ display: "flex", flexDirection: "column", gap: vars.space["5"] });

/** 中身の行の間は 32px */
export const rows = style({ display: "flex", flexDirection: "column", gap: vars.space["6"] });

/** 2 つの入力欄を並べる行（間は 48px） */
export const twoColumns = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  columnGap: vars.space["7"],
  rowGap: vars.space["6"],
  alignItems: "start",
  "@media": { "screen and (max-width: 768px)": { gridTemplateColumns: "1fr" } },
});

/** 年齢と性別の行の間は 16px */
export const conditions = style({ display: "flex", flexDirection: "column", gap: vars.space["4"] });

/** 「曲名、アーティスト名、ジャンル名のうち…」の説明 */
export const note = style({ margin: 0, color: vars.color.text, fontSize: vars.font.size16, lineHeight: "24px" });

export const actions = style({ display: "flex", justifyContent: "center", paddingTop: "40px" });
