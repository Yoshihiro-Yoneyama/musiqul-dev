"use client";

import { useEffect, useId, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import { Icon } from "../icon";
import { Tag } from "../tag";
import * as styles from "./MultiSelect.css";

export type MultiSelectOption<V extends string> = { value: V; label: string };

type MultiSelectProps<V extends string> = {
  /** フォーム送信時の name。選んだ値は FormData.getAll(name) で取り出す */
  name: string;
  options: readonly MultiSelectOption<V>[];
  defaultValues?: readonly V[];
  placeholder?: string;
  disabled?: boolean;
  tone?: "dark" | "light";
  size?: "large" | "small";
  tagPlacement?: "inside" | "below";
  /** Field から渡す属性（ラベル・説明文・エラーとの関連付け） */
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
};

/**
 * 複数を選ぶセレクター（Figma の Selector / * / Multiple と Dropdown / All）。
 * 選んだ項目は × 付きのタグで並べ、値は hidden の input で送る。
 * キーボード操作は WAI-ARIA の combobox と listbox に従う（↑↓ で移動、Enter・Space で選ぶ・外す、Esc で閉じる）
 */
export function MultiSelect<V extends string>({
  name,
  options,
  defaultValues = [],
  placeholder,
  disabled = false,
  tone = "dark",
  size = "large",
  tagPlacement = "inside",
  id,
  required,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
}: MultiSelectProps<V>) {
  const fallbackId = useId();
  const triggerId = id ?? fallbackId;
  const listboxId = `${triggerId}-listbox`;
  const optionId = (index: number) => `${triggerId}-option-${index}`;

  const [selected, setSelected] = useState<ReadonlySet<V>>(() => new Set(defaultValues));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const selectedOptions = options.filter((option) => selected.has(option.value));

  // キーボードで移動した項目が一覧の中で隠れないようにする
  useEffect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
  });

  const toggle = (value: V) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });

  const openList = (index: number) => {
    setOpen(true);
    setActive(Math.max(0, Math.min(options.length - 1, index)));
  };
  const close = () => {
    setOpen(false);
    setActive(-1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyActions: Record<string, () => void> = {
      ArrowDown: () => openList(open ? active + 1 : Math.max(0, options.findIndex((o) => selected.has(o.value)))),
      ArrowUp: () => openList(open ? active - 1 : options.length - 1),
      Home: () => open && setActive(0),
      End: () => open && setActive(options.length - 1),
      Enter: () => (open && active >= 0 ? toggle(options[active].value) : openList(0)),
      " ": () => (open && active >= 0 ? toggle(options[active].value) : openList(0)),
      Escape: close,
    };
    const action = keyActions[event.key];
    if (!action) return;
    if (event.key !== "Escape" || open) event.preventDefault();
    action();
  };

  // 入力欄のタグや余白を押しても一覧を開く（× とボタン自身は除く）
  const handleControlClick = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled || (event.target as HTMLElement).closest("button")) return;
    document.getElementById(triggerId)?.focus();
    if (open) close();
    else openList(0);
  };

  // フォーカスがこの部品の外に出たら閉じる
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  };

  const tagList = (className: string) =>
    selectedOptions.length > 0 && (
      <span className={className}>
        {selectedOptions.map((option) => (
          <Tag key={option.value} size="small" onRemove={disabled ? undefined : () => toggle(option.value)}>
            {option.label}
          </Tag>
        ))}
      </span>
    );

  return (
    <div className={styles.root} onBlur={handleBlur}>
      <div className={styles.popupAnchor}>
        <div
          className={[styles.control, tone === "light" && styles.light, size === "small" && styles.small].filter(Boolean).join(" ")}
          data-has-value={selectedOptions.length > 0}
          data-disabled={disabled}
          onClick={handleControlClick}
        >
          {tagPlacement === "inside" && tagList(styles.tags)}
          <button
            type="button"
            id={triggerId}
            className={styles.trigger}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            aria-required={required}
            disabled={disabled}
            onKeyDown={handleKeyDown}
            onClick={() => (open ? close() : openList(0))}
          >
            {(selectedOptions.length === 0 || tagPlacement === "below") && placeholder}
            {selectedOptions.length > 0 && <span className={styles.visuallyHidden}>{`${selectedOptions.length}件を選択中`}</span>}
            <Icon name="chevron-down" className={styles.chevron} />
          </button>
        </div>
        {open && (
          <div className={styles.popup}>
            {/* スクロールできる要素はブラウザが Tab で止まる対象にするので外す（フォーカスは combobox に残す） */}
            <ul id={listboxId} role="listbox" aria-multiselectable tabIndex={-1} className={styles.listbox}>
              {options.map((option, index) => (
                <li
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={selected.has(option.value)}
                  data-active={index === active}
                  className={styles.option}
                  // フォーカスを combobox に残したまま選ぶ
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setActive(index);
                    toggle(option.value);
                  }}
                >
                  {option.label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {tagPlacement === "below" && tagList(styles.tagsBelow)}
      {selectedOptions.map((option) => (
        <input key={option.value} type="hidden" name={name} value={option.value} />
      ))}
    </div>
  );
}
