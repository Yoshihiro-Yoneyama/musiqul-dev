import { createVar, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { vars } from "../theme";

/** 背景の色（tone で決まる）。状態ごとに不透明度だけを変える */
export const surface = createVar();
/** Focus の枠線と文字の色 */
export const focusBorder = createVar();
export const focusText = createVar();

// 値は Figma の Input / Dark / Large（375:3356）、Input / Dark / Small（509:4780）、Input / Light / Large（572:6198）に合わせる。
// 状態は Hover が背景 70%、Focus が背景 70% と枠線、Disabled が背景 40%、入力済みは背景 100% と文字 #CDCDCD
export const control = recipe({
  base: {
    vars: { [focusBorder]: vars.color.text, [focusText]: vars.color.textStrong },
    width: "100%",
    border: "1px solid transparent",
    backgroundColor: surface,
    color: vars.color.text,
    fontSize: vars.font.size16,
    selectors: {
      "&::placeholder": { color: vars.color.normal, opacity: 1 },
      "&:hover:not(:focus, :disabled)": { backgroundColor: `color-mix(in srgb, ${surface} 70%, transparent)` },
      "&:focus": {
        outline: "none",
        borderColor: focusBorder,
        color: focusText,
        backgroundColor: `color-mix(in srgb, ${surface} 70%, transparent)`,
      },
      "&:disabled": { backgroundColor: `color-mix(in srgb, ${surface} 40%, transparent)`, cursor: "not-allowed" },
    },
  },
  variants: {
    tone: {
      dark: { vars: { [surface]: vars.color.surface } },
      light: { vars: { [surface]: vars.color.surfaceRaised } },
    },
    size: {
      large: { height: vars.size.controlLarge, padding: "0 9px", borderRadius: vars.radius.small, lineHeight: "16px" },
      small: { height: vars.size.controlSmall, padding: "0 9px", borderRadius: vars.radius.small, lineHeight: "16px" },
    },
  },
  compoundVariants: [
    {
      // 画面の入力欄で使う Dark / Large だけ、余白と角が大きく、Focus の枠線が #ECECEC
      variants: { tone: "dark", size: "large" },
      style: {
        vars: { [focusBorder]: vars.color.textStrong },
        padding: `0 ${vars.space["4"]}`,
        borderRadius: vars.radius.medium,
        lineHeight: "24px",
      },
    },
    { variants: { tone: "dark", size: "small" }, style: { vars: { [focusText]: vars.color.text } } },
  ],
  defaultVariants: { tone: "dark", size: "large" },
});

export type ControlVariants = NonNullable<RecipeVariants<typeof control>>;

/** Figma の Text Field（401:3064）。複数行の入力欄 */
export const textArea = style({
  display: "block",
  height: "auto",
  minHeight: "155px",
  padding: vars.space["4"],
  borderRadius: vars.radius.medium,
  lineHeight: "24px",
  resize: "none",
  boxShadow: "0 4px 2px rgba(0, 0, 0, 0.25)",
  scrollbarColor: `${vars.color.normal} ${vars.color.shadow}`,
  scrollbarWidth: "thin",
});
