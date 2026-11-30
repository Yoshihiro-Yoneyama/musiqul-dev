"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "../icon";
import * as styles from "./Calendar.css";
import {
  addDays,
  addMonths,
  dayOfMonth,
  endOfWeek,
  formatCalendarMonth,
  isSameMonth,
  monthWeeks,
  startOfWeek,
  today,
  type CalendarDate,
} from "./calendarDate";

const WEEKDAYS = ["月", "火", "水", "木", "金", "土", "日"] as const;

type CalendarProps = {
  /** 選んでいる日 */
  value?: CalendarDate;
  onSelect: (date: CalendarDate) => void;
  /** これより前の日は選べない */
  min?: CalendarDate;
  /** Esc を押したとき */
  onCancel?: () => void;
  /** 開いたときに日付へフォーカスを移す */
  autoFocus?: boolean;
  "aria-label"?: string;
};

/**
 * 月のカレンダー（Figma の CALENDAR）。月曜始まり。
 * キーボード操作は WAI-ARIA の日付選択ダイアログの grid に従う
 * （←→ で日、↑↓ で週、PageUp・PageDown で月、Home・End で週の初めと終わり、Enter・Space で選ぶ、Esc で閉じる）
 */
export function Calendar({ value, onSelect, min, onCancel, autoFocus = false, "aria-label": label }: CalendarProps) {
  const [focused, setFocused] = useState<CalendarDate>(() => value ?? (min && min > today() ? min : today()));
  const gridRef = useRef<HTMLTableElement>(null);
  const shouldFocus = useRef(autoFocus);

  // キーボードで移動したら、移動先の日にフォーカスを移す
  useEffect(() => {
    if (!shouldFocus.current) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus();
  }, [focused]);

  const move = (to: CalendarDate) => {
    shouldFocus.current = true;
    setFocused(to);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const keyActions: Record<string, () => void> = {
      ArrowLeft: () => move(addDays(focused, -1)),
      ArrowRight: () => move(addDays(focused, 1)),
      ArrowUp: () => move(addDays(focused, -7)),
      ArrowDown: () => move(addDays(focused, 7)),
      PageUp: () => move(addMonths(focused, -1)),
      PageDown: () => move(addMonths(focused, 1)),
      Home: () => move(startOfWeek(focused)),
      End: () => move(endOfWeek(focused)),
      Escape: () => onCancel?.(),
    };
    const action = keyActions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  const todayDate = today();

  return (
    <div className={styles.root} role="group" aria-label={label}>
      <div className={styles.header}>
        <button type="button" className={styles.navButton} aria-label="前の月" onClick={() => setFocused(addMonths(focused, -1))}>
          <Icon name="chevron-left" />
        </button>
        <h2 className={styles.month} aria-live="polite">
          {formatCalendarMonth(focused)}
        </h2>
        <button type="button" className={styles.navButton} aria-label="次の月" onClick={() => setFocused(addMonths(focused, 1))}>
          <Icon name="chevron-right" />
        </button>
      </div>
      <table ref={gridRef} role="grid" className={styles.grid} onKeyDown={handleKeyDown} aria-label={formatCalendarMonth(focused)}>
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th key={weekday} scope="col" className={styles.weekday}>
                {weekday}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthWeeks(focused).map((week) => (
            <tr key={week[0]}>
              {week.map((date) => (
                <td key={date} role="gridcell" aria-selected={date === value}>
                  <button
                    type="button"
                    className={styles.day}
                    data-date={date}
                    data-outside={!isSameMonth(date, focused)}
                    data-selected={date === value}
                    aria-current={date === todayDate ? "date" : undefined}
                    aria-label={`${Number(date.slice(5, 7))}月${dayOfMonth(date)}日`}
                    disabled={min !== undefined && date < min}
                    tabIndex={date === focused ? 0 : -1}
                    onClick={() => onSelect(date)}
                  >
                    {dayOfMonth(date)}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
