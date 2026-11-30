import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

/**
 * Figma の Check のチェックマーク（塗りに外側 1px の線を足した形）。
 * data URI の SVG の中では CSS 変数を使えないので、色は Normal/Default（#3F3F3F）と White/02（#ECECEC）を直接書く
 */
const checkMark = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M9.77273 14.7015L6.19318 11.2537L5 12.403L9.77273 17L20 7.14925L18.8068 6L9.77273 14.7015Z" fill="${color}" stroke="${color}" stroke-width="2"/></svg>`,
  )}")`;

/** 文字とチェックボックスを並べる（Figma の Check + p） */
export const label = style({
  display: "inline-flex",
  alignItems: "center",
  gap: vars.space["4"],
  color: vars.color.onPrimary,
  cursor: "pointer",
});

// 値は Figma の Check（160:969）に合わせる。オフは枠線 1px と灰色のチェックマーク、オンは枠線 2px と白のチェックマーク。
// Hover は不透明度 80%（Hover1・Hover2）
export const checkbox = style({
  appearance: "none",
  flexShrink: 0,
  width: "24px",
  height: "24px",
  margin: 0,
  border: `1px solid ${vars.color.textStrong}`,
  borderRadius: vars.radius.small,
  background: `${checkMark("#3F3F3F")} center / 24px 24px no-repeat`,
  cursor: "pointer",
  selectors: {
    "&:checked": {
      borderWidth: "2px",
      backgroundImage: checkMark("#ECECEC"),
    },
    "&:hover:not(:disabled), label:hover > &:not(:disabled)": { opacity: 0.8 },
    "&:focus-visible": { outline: `2px solid ${vars.color.textStrong}`, outlineOffset: "2px" },
    "&:disabled": { opacity: 0.4, cursor: "not-allowed" },
  },
});
