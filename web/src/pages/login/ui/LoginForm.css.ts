import { style } from "@vanilla-extract/css";
import { vars } from "@/shared/ui/theme";

export const form = style({ display: "flex", flexDirection: "column", gap: vars.space["5"], width: "100%" });

export const submit = style({ alignSelf: "center", marginTop: vars.space["4"] });
