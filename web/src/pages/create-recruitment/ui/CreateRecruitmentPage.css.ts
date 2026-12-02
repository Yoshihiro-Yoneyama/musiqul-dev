import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// Figma の 1:2 では、タイトルが画面の上から 88px、本文が 180px から始まる（レイアウトの上の余白 48px を除いて 40px と 132px）
// 本文の幅は Figma の Width/Two Columns/Full（897px）まで
export const root = style({ display: "flex", flexDirection: "column", gap: "56px", maxWidth: "897px", paddingTop: "40px" });

/** 26px の太字、#CDCDCD、影 */
export const title = style({
  margin: 0,
  fontSize: "26px",
  fontWeight: vars.font.weightBold,
  lineHeight: "36px",
  color: vars.color.text,
  textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)",
});
