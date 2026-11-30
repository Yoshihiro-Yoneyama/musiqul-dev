import type { ComponentProps } from "react";
import { Icon } from "../icon";
import { control, type ControlVariants } from "../text-input/TextInput.css";
import { chevron, chevronLarge, placeholderTranslucent, select, wrapper } from "./Select.css";

type SelectProps = Omit<ComponentProps<"select">, "size"> &
  ControlVariants & {
    /** 未選択のときに表示する文字。値は空文字になり、選び直すことはできない */
    placeholder?: string;
  };

/** 1 つを選ぶセレクター（Figma の Selector / * / Single）。ブラウザ標準の select に矢印を重ねる */
export function Select({ tone = "dark", size = "large", placeholder, className, children, ...props }: SelectProps) {
  const darkLarge = tone === "dark" && size === "large";
  const uncontrolledDefault = placeholder !== undefined && props.value === undefined && props.defaultValue === undefined;
  return (
    <span className={wrapper}>
      <select
        className={[control({ tone, size }), select, darkLarge && placeholderTranslucent, className].filter(Boolean).join(" ")}
        {...(uncontrolledDefault ? { defaultValue: "" } : {})}
        {...props}
      >
        {placeholder !== undefined && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <Icon name="chevron-down" className={[chevron, darkLarge && chevronLarge].filter(Boolean).join(" ")} />
    </span>
  );
}
