import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "../icon";
import { button, type ButtonVariants } from "./Button.css";

type CommonProps = ButtonVariants & {
  /** 文字の右に置くアイコン（Figma の IconPlace=Right）。画面を進めるボタンでは arrow-right を使う */
  endIcon?: IconName;
};

type ButtonProps = ComponentProps<"button"> &
  CommonProps & {
    /** 処理中（画面遷移まで）。押せなくなり、Figma の Loading の見た目になる */
    loading?: boolean;
  };

function Content({ children, endIcon }: { children?: ReactNode; endIcon?: IconName }) {
  return (
    <>
      {children}
      {endIcon && <Icon name={endIcon} />}
    </>
  );
}

export function Button({ variant, size, font, fullWidth, endIcon, loading = false, className, type = "button", disabled, children, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={[button({ variant, size, font, fullWidth }), className].filter(Boolean).join(" ")}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      <Content endIcon={endIcon}>{children}</Content>
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & CommonProps;

export function ButtonLink({ variant, size, font, fullWidth, endIcon, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={[button({ variant, size, font, fullWidth }), className].filter(Boolean).join(" ")} {...props}>
      <Content endIcon={endIcon}>{children}</Content>
    </Link>
  );
}
