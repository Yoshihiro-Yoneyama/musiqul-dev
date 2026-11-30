"use client";

import { useRef, useState, type FocusEvent } from "react";
import { Calendar, formatCalendarDate, parseCalendarDate, type CalendarDate } from "../calendar";
import { control } from "../text-input/TextInput.css";
import * as styles from "./DateField.css";

type DateFieldProps = {
  /** フォーム送信時の name。値は YYYY-MM-DD */
  name: string;
  defaultValue?: string;
  placeholder?: string;
  /** これより前の日は選べない（YYYY-MM-DD） */
  min?: string;
  disabled?: boolean;
  /** Field から渡す属性（ラベル・説明文・エラーとの関連付け） */
  id?: string;
  /** Field が渡す。button には付けられないので使わない */
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
};

/** 日付の入力欄。押すとカレンダー（Figma の CALENDAR）が開き、日付を選ぶと閉じる */
export function DateField({
  name,
  defaultValue,
  placeholder,
  min,
  disabled,
  id,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
}: DateFieldProps) {
  const [value, setValue] = useState<CalendarDate | undefined>(() => parseCalendarDate(defaultValue));
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  // フォーカスがこの部品の外に出たら閉じる
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <div className={styles.root} onBlur={handleBlur}>
      <button
        ref={triggerRef}
        type="button"
        id={id}
        className={[control({ tone: "dark", size: "large" }), styles.trigger].join(" ")}
        data-empty={value === undefined}
        aria-haspopup="dialog"
        aria-expanded={open}
        // エラー文と必須の印は aria-describedby とラベルで伝える（button には aria-invalid・aria-required を付けられない）
        aria-describedby={describedBy}
        data-invalid={invalid}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
      >
        {value ? formatCalendarDate(value) : placeholder}
      </button>
      {open && (
        <div className={styles.popup} role="dialog" aria-label="日付を選ぶ">
          <Calendar
            value={value}
            min={parseCalendarDate(min)}
            autoFocus
            onSelect={(date) => {
              setValue(date);
              close();
            }}
            onCancel={close}
          />
        </div>
      )}
      <input type="hidden" name={name} value={value ?? ""} />
    </div>
  );
}
