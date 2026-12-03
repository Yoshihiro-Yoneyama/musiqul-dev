import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "../theme";

// 値は Figma の p / error（155:1001）に合わせる
export const errorMessage = style({
  fontSize: vars.font.size14,
  lineHeight: "16px",
  letterSpacing: 0,
  color: vars.color.danger,
});

// 詳細度を 0 にして、置き場所ごとの余白（className）が CSS の読み込み順に関係なく勝つようにする
globalStyle(`:where(${errorMessage})`, { margin: 0 });
