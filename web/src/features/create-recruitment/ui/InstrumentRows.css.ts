import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 値は Figma の Form（402:4310）、Selector / Conbination（402:4229）、a / add（402:3634）に合わせる
export const rows = style({ display: "flex", flexDirection: "column", gap: vars.space["2"] });

/** 楽器（425px）、人数（84px）と「人」、削除のボタンを 16px 間隔で並べる */
export const row = style({ display: "flex", alignItems: "center", gap: vars.space["4"] });

export const instrument = style({ width: "425px", maxWidth: "100%" });

/** 人数（84px）と「人」（27px）の間は 4px */
export const count = style({ display: "grid", gridTemplateColumns: "84px 27px", alignItems: "center", gap: vars.space["1"] });

export const unit = style({ textAlign: "center", fontSize: vars.font.size14, color: vars.color.onPrimary });

const iconButton = {
  display: "inline-flex",
  alignItems: "center",
  border: "none",
  background: "none",
  color: vars.color.textStrong,
  cursor: "pointer",
} as const;

export const removeButton = style({
  ...iconButton,
  padding: 0,
  selectors: {
    "&:hover": { opacity: 0.8 },
    "&:focus-visible": { outline: `2px solid ${vars.color.textStrong}`, borderRadius: "50%" },
  },
});

/** 「楽器を追加する」。Hover は背景 #3F3F3F */
export const addButton = style({
  ...iconButton,
  alignSelf: "flex-start",
  gap: vars.space["2"],
  padding: vars.space["2"],
  selectors: {
    "&:hover": { backgroundColor: vars.color.normal },
    "&:focus-visible": { outline: `2px solid ${vars.color.textStrong}` },
  },
});

export const addLabel = style({ padding: vars.space["2"], color: vars.color.text, fontSize: vars.font.size16, lineHeight: "24px" });
