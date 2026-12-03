import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

export const form = style({ display: "flex", flexDirection: "column", gap: vars.space["5"], width: "100%" });

export const error = style({ margin: 0, fontSize: vars.font.size14, lineHeight: "16px", color: vars.color.danger });

export const submit = style({ alignSelf: "center", marginTop: vars.space["4"] });
