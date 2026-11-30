import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

// 値は Figma の Form / Input / Dark（375:3838）、p / required（155:780）、p / error（155:1001）に合わせる。
// ラベルと入力欄の間は 8px、入力欄とエラー文の間は 16px
export const root = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["2"],
  border: "none",
  margin: 0,
  padding: 0,
  minWidth: 0,
});

/** Figma の Body / Question。必須バッジとの間は 16px */
export const label = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space["4"],
  padding: 0,
  fontSize: vars.font.size14,
  lineHeight: "24px",
  color: vars.color.onPrimary,
});

/** Figma の p / required */
export const required = style({
  display: "inline-flex",
  alignItems: "center",
  height: "19px",
  padding: "2px 4px 3px",
  borderRadius: "1px",
  backgroundColor: vars.color.danger,
  color: vars.color.textStrong,
  fontSize: vars.font.size12,
  lineHeight: "14px",
  letterSpacing: 0,
});

/** 説明文。Figma にはないので、仮の実装の見た目のまま */
export const hint = style({
  margin: 0,
  fontSize: vars.font.size14,
  color: vars.color.textMuted,
});

/** Figma の p / error。入力欄との間は 16px（root の gap 8px に足す） */
export const error = style({
  margin: `${vars.space["2"]} 0 0`,
  fontSize: vars.font.size14,
  lineHeight: "16px",
  letterSpacing: 0,
  color: vars.color.danger,
});

/** 画面には出さず、読み上げだけに使う */
export const visuallyHidden = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
});
