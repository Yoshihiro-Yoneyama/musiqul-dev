import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 値は Figma のホーム（Apply、214:1246）に合わせる。カードの列は 565px、検索欄との間の縦の線までは 55px
export const root = style({ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "55px" });

export const visuallyHidden = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
});

export const list = style({ width: "565px", maxWidth: "100%" });

export const cards = style({ display: "flex", flexDirection: "column", gap: vars.space["5"], margin: 0, padding: 0, listStyle: "none" });

export const message = style({ margin: `${vars.space["5"]} 0`, color: vars.color.text });

export const error = style({ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: vars.space["4"] });

/** 縦の線は画面の下まで引く（レイアウトの上下の余白 48px を除いた高さ） */
export const search = style({
  minHeight: `calc(100vh - 2 * ${vars.space["7"]})`,
  borderLeft: `1px solid ${vars.color.normal}`,
});

export const sticky = style({ position: "sticky", top: vars.space["7"] });
