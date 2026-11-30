import { style } from "@vanilla-extract/css";

/** 見出しを左に置き、中身を横に並べる。Figma では見出しと中身の間が 40px */
export const inline = style({ display: "block" });

export const inlineLegend = style({ float: "left", marginRight: "40px" });
