import { style } from "@vanilla-extract/css";
import { vars } from "../theme";

// 値は Figma の Popup（530:7309）と、プロフィールの編集（Component 9、580:7635）に合わせる
export const dialog = style({
  width: "565px",
  maxWidth: `calc(100vw - 2 * ${vars.space["4"]})`,
  maxHeight: `calc(100vh - 2 * ${vars.space["4"]})`,
  padding: `21px ${vars.space["5"]} 40px`,
  border: "none",
  borderRadius: vars.radius.large,
  backgroundColor: vars.color.surface,
  boxShadow: "0 4px 2px rgba(0, 0, 0, 0.25)",
  color: vars.color.text,
  selectors: {
    "&::backdrop": { backgroundColor: vars.color.overlay },
  },
});

export const title = style({
  margin: `0 0 ${vars.space["6"]}`,
  paddingRight: vars.space["6"],
  fontSize: vars.font.size20,
  fontWeight: vars.font.weightBold,
  lineHeight: "32px",
});

export const close = style({
  position: "absolute",
  top: vars.space["5"],
  right: vars.space["5"],
  display: "inline-flex",
  padding: 0,
  border: "none",
  background: "none",
  color: vars.color.textStrong,
  cursor: "pointer",
  selectors: {
    "&:hover": { opacity: 0.8 },
    "&:focus-visible": { outline: `2px solid ${vars.color.textStrong}`, outlineOffset: "2px", borderRadius: vars.radius.small },
  },
});
