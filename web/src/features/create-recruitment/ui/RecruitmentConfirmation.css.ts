import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

// 値は Figma の募集内容の確認（Recruiting / Confirm、3004:6506）と募集の完了（Recruiting / Done、3004:6631）に合わせる
export const root = style({ display: "flex", flexDirection: "column", gap: "56px", maxWidth: "897px", paddingTop: "40px" });

export const body = style({ display: "flex", flexDirection: "column", gap: vars.space["6"] });

export const actions = style({ display: "flex", justifyContent: "center", gap: vars.space["5"] });

export const error = style({ margin: 0, fontSize: vars.font.size14, lineHeight: "16px", color: vars.color.danger });

export const done = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: vars.space["4"], textAlign: "center" });

export const doneMessage = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: vars.space["6"] });

export const doneTitle = style({ margin: 0, fontSize: "18px", fontWeight: vars.font.weightBold, lineHeight: "24px" });

export const doneText = style({ margin: `${vars.space["4"]} 0 0`, fontSize: vars.font.size16, lineHeight: "24px" });

/** Figma の Global/btn は、DotGothic16 ではなく本文と同じ字体 */
export const bodyFontButton = style({ fontFamily: vars.font.family });
