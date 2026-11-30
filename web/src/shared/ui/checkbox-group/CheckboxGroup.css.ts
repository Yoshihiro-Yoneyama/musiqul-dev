import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

// Figma の募集の作成画面（1:2）の年齢・性別の並びに合わせ、横の間隔 24px、縦の間隔 16px にする
export const options = style({
  display: "flex",
  flexWrap: "wrap",
  gap: `${vars.space["4"]} ${vars.space["5"]}`,
});
