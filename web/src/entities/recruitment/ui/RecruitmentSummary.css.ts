import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 値は Figma の募集内容の確認（Recruiting / Confirm、3004:6506）に合わせる
export const root = style({ display: "flex", flexDirection: "column", gap: vars.space["6"], marginTop: vars.space["2"] });

export const section = style({ display: "flex", flexDirection: "column", gap: vars.space["5"] });

export const list = style({ display: "flex", flexDirection: "column", gap: vars.space["4"], margin: 0 });

export const row = style({
  display: "grid",
  gridTemplateColumns: "200px 1fr",
  alignItems: "center",
  gap: vars.space["5"],
  "@media": {
    "screen and (max-width: 600px)": { gridTemplateColumns: "1fr", gap: vars.space["1"] },
  },
});

export const term = style({ fontSize: vars.font.size14, lineHeight: "21px", color: vars.color.text });

const value = style({
  margin: 0,
  fontSize: vars.font.size16,
  lineHeight: "24px",
  color: vars.color.text,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
});

export const description = value;

export const memo = value;
