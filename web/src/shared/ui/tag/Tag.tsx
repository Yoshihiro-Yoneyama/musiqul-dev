import type { ReactNode } from "react";
import { Icon } from "../icon";
import { removeButton, tag, type TagVariants } from "./Tag.css";

type TagProps = Pick<TagVariants, "size"> & {
  children: ReactNode;
  /** 渡すと右に × を置き、押したときに呼ぶ（Figma の Tag / Icon） */
  onRemove?: () => void;
  /** × の読み上げる名前。省略すると「<children>を外す」 */
  removeLabel?: string;
  className?: string;
};

/** 選んだ項目や条件を表すタグ（Figma の Tag） */
export function Tag({ size, children, onRemove, removeLabel, className }: TagProps) {
  const removable = onRemove !== undefined;
  return (
    <span className={[tag({ size, removable }), className].filter(Boolean).join(" ")}>
      {children}
      {removable && (
        <button
          type="button"
          className={removeButton}
          onClick={onRemove}
          aria-label={removeLabel ?? (typeof children === "string" ? `${children}を外す` : "外す")}
        >
          <Icon name="close" />
        </button>
      )}
    </span>
  );
}
