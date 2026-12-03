import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 配置は Figma の募集の作成画面（1:2、本文は 402:3682）に合わせる
export const form = style({ display: "flex", flexDirection: "column", gap: "40px" });

export const section = style({ display: "flex", flexDirection: "column", gap: vars.space["5"] });

export const rows = style({ display: "flex", flexDirection: "column", gap: vars.space["6"] });

export const twoColumns = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  columnGap: vars.space["7"],
  rowGap: vars.space["6"],
  alignItems: "start",
  "@media": { "screen and (max-width: 768px)": { gridTemplateColumns: "1fr" } },
});

export const conditions = style({ display: "flex", flexDirection: "column", gap: vars.space["4"] });

export const note = style({ margin: 0, color: vars.color.text, fontSize: vars.font.size16, lineHeight: "24px" });

export const actions = style({ display: "flex", justifyContent: "center", paddingTop: "40px" });
