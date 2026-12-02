import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 値は Figma のホームの SearchBar（286:12480）に合わせる
export const root = style({ width: "319px", padding: vars.space["5"] });

export const form = style({ display: "flex", flexDirection: "column", gap: vars.space["5"] });

export const title = style({
  margin: 0,
  textAlign: "center",
  fontSize: vars.font.size20,
  fontWeight: vars.font.weightBold,
  lineHeight: "28px",
  color: vars.color.text,
});

export const fields = style({ display: "flex", flexDirection: "column", gap: vars.space["4"] });

export const actions = style({ display: "flex", justifyContent: "center", gap: vars.space["4"], paddingTop: vars.space["2"] });

/** ホームの検索欄のボタンは、DotGothic16 ではなく本文と同じ字体（Figma の Global/btn） */
export const button = style({ fontFamily: vars.font.family });
