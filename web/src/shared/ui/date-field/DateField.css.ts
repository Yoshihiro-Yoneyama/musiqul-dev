import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

export const root = style({ position: "relative", width: "100%" });

/** 入力欄（TextInput の Dark / Large）と同じ見た目のボタン。未選択のときはプレースホルダーの色 */
export const trigger = style({
  textAlign: "left",
  cursor: "pointer",
  selectors: {
    "&[data-empty='true']:not(:focus)": { color: vars.color.normal },
  },
});

/** カレンダー。Figma の 751:6307 では入力欄の下に重ねて開く */
export const popup = style({
  position: "absolute",
  zIndex: 10,
  top: `calc(100% + ${vars.space["2"]})`,
  left: 0,
  boxShadow: "0 4px 2px rgba(0, 0, 0, 0.25)",
  borderRadius: vars.radius.large,
});
