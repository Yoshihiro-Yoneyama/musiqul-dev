import { iconMarkup, type IconName } from "./icons.generated";

type IconProps = {
  name: IconName;
  /** 一辺の大きさ（px）。Figma のアイコンは 24px */
  size?: number;
  /** 読み上げる名前。省略すると飾りとして扱い、読み上げない */
  label?: string;
  className?: string;
};

/** Figma の Icons。単色のアイコンは文字色（currentColor）で塗る */
export function Icon({ name, size = 24, label, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={className}
      // 中身は scripts/icons.mjs が Figma の SVG から作った固定の文字列
      dangerouslySetInnerHTML={{ __html: iconMarkup[name] }}
    />
  );
}
