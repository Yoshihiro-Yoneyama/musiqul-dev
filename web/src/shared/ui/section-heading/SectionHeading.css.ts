import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

// 値は Figma の募集の作成画面（1:2）の「曲の情報」などの見出し（734:12359）に合わせる。
// 文字は 20px の太字で高さ 36px、その 12px 下にグラデーションの 2px の線を引く
export const root = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["3"],
});

export const heading = style({
  display: "flex",
  alignItems: "center",
  minHeight: "36px",
  margin: 0,
  fontSize: vars.font.size20,
  fontWeight: vars.font.weightBold,
  lineHeight: "24px",
  color: vars.color.text,
});

export const line = style({
  height: "2px",
  background: `linear-gradient(to right, ${vars.color.gradientStart}, ${vars.color.gradientEnd})`,
});
