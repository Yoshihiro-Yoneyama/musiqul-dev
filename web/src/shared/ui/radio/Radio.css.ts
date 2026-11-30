import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

export const label = style({
  display: "inline-flex",
  alignItems: "center",
  gap: vars.space["4"],
  color: vars.color.onPrimary,
  cursor: "pointer",
});

// 値は Figma の Radio（185:1688）に合わせる。#3F3F3F の円で、オンのときは中に半径 5px の #ECECEC の点を置く。
// Hover は不透明度 80%
export const radio = style({
  appearance: "none",
  flexShrink: 0,
  width: "20px",
  height: "20px",
  margin: 0,
  borderRadius: "50%",
  backgroundColor: vars.color.normal,
  cursor: "pointer",
  selectors: {
    "&:checked": {
      backgroundColor: vars.color.textStrong,
      boxShadow: `inset 0 0 0 5px ${vars.color.normal}`,
    },
    "&:hover:not(:disabled), label:hover > &:not(:disabled)": { opacity: 0.8 },
    "&:focus-visible": { outline: `2px solid ${vars.color.textStrong}`, outlineOffset: "2px" },
    "&:disabled": { opacity: 0.4, cursor: "not-allowed" },
  },
});
