import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 募集の作成画面（Figma の 1:2）に合わせ、画面の端から上 48px・左 66px にサイドメニューを置き、本文との間は 46px
export const root = style({
  display: "flex",
  alignItems: "flex-start",
  gap: "46px",
  minHeight: "100vh",
  padding: `${vars.space["7"]} 66px`,
  "@media": {
    "screen and (max-width: 768px)": { flexDirection: "column", gap: vars.space["5"], padding: vars.space["4"] },
  },
});

/** 本文の幅は Figma の Width/Two Columns/Full（897px）まで */
export const main = style({
  flex: 1,
  minWidth: 0,
  maxWidth: "897px",
});
