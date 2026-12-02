import { style, styleVariants } from "@vanilla-extract/css";
import { vars } from "../theme";

// Figma の募集の作成画面（1:2）の年齢・性別の並びに合わせ、横の間隔 24px、縦の間隔 16px にする
export const options = style({
  display: "flex",
  flexWrap: "wrap",
  gap: `${vars.space["4"]} ${vars.space["5"]}`,
});

export const columns = styleVariants({ 2: 2, 3: 3 }, (count) => ({
  display: "grid",
  gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
  gap: `${vars.space["4"]} 0`,
}));
