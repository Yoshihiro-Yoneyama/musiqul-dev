import { style } from "@vanilla-extract/css";
import { vars } from "../theme";
import { focusBorder, focusText, surface } from "../text-input/TextInput.css";

// 値は Figma の Selector / Dark / Large / Single（375:3311）と Selector / Light / Small（402:3025）に合わせる。
// 入力欄（TextInput）と同じ見た目に、下向きの矢印を足す。Focus の枠線と文字は大きさにかかわらず #ECECEC
/** 幅は親の要素で決める（select は親の幅いっぱいに広がる） */
export const wrapper = style({ position: "relative", display: "block", width: "100%" });

export const select = style({
  vars: { [focusBorder]: vars.color.textStrong, [focusText]: vars.color.textStrong },
  appearance: "none",
  cursor: "pointer",
  // 矢印（24px）の分だけ右を空ける
  paddingRight: `calc(${vars.space["4"]} + 24px)`,
  selectors: {
    // 未選択（プレースホルダーの選択肢が選ばれている）。Focus 中は Figma どおり #ECECEC にする
    "&:has(option:checked[value='']):not(:focus)": { color: vars.color.normal },
  },
});

/** Dark / Large は、未選択のときも背景が 70%（Figma の Default） */
export const placeholderTranslucent = style({
  selectors: {
    "&:has(option:checked[value='']):not(:disabled)": {
      backgroundColor: `color-mix(in srgb, ${surface} 70%, transparent)`,
    },
  },
});

export const chevron = style({
  position: "absolute",
  top: "50%",
  right: "9px",
  transform: "translateY(-50%)",
  pointerEvents: "none",
  color: vars.color.textStrong,
  selectors: {
    [`${select}:disabled + &`]: { color: vars.color.normal },
  },
});

export const chevronLarge = style({ right: vars.space["4"] });
