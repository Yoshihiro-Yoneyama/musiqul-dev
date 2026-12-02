import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

// 値は Figma の募集の作成画面（1:2）の「メンバーを募集する」に合わせる
export const title = style({
  margin: 0,
  fontSize: "26px",
  fontWeight: vars.font.weightBold,
  lineHeight: "36px",
  color: vars.color.text,
  textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)",
});
