"use client";

import { useId, useRef, useState } from "react";
import { INSTRUMENTS, RECRUITMENT_LIMITS, instrumentLabels, type Instrument } from "@/entities/recruitment";
import { Icon } from "@/shared/ui/icon";
import { Select } from "@/shared/ui/select";
import { recruitedInstrumentFieldNames } from "../model/schema";
import * as styles from "./InstrumentRows.css";

type Row = { key: number; instrument: Instrument | ""; count: string };

/** 行のキー（React の key）。一意であればよいので、画面をまたいで増やし続ける */
let lastRowKey = 0;
const newRow = (instrument: Instrument | "" = "", count = ""): Row => ({ key: ++lastRowKey, instrument, count });

const COUNTS = Array.from({ length: RECRUITMENT_LIMITS.instrumentCountMax }, (_, i) => String(i + 1));

type InstrumentRowsProps = {
  /** 下書きの楽器と人数 */
  defaultValue?: Partial<Record<Instrument, number>>;
  /** Fieldset のエラーと結び付ける */
  describedBy?: string;
};

/**
 * 募集する楽器と人数（Figma の Form と Selector / Conbination）。
 * 楽器と人数を 1 行で選び、「楽器を追加する」で行を増やす。行が 2 つ以上のときは各行に削除のボタンを出す
 */
export function InstrumentRows({ defaultValue, describedBy }: InstrumentRowsProps) {
  const id = useId();
  const [rows, setRows] = useState<Row[]>(() => {
    const entries = Object.entries(defaultValue ?? {}) as [Instrument, number][];
    return entries.length > 0 ? entries.map(([instrument, count]) => newRow(instrument, String(count))) : [newRow()];
  });
  const focusAfterRender = useRef<string | null>(null);

  const addRow = () => {
    const row = newRow();
    focusAfterRender.current = `${id}-instrument-${row.key}`;
    setRows((current) => [...current, row]);
  };

  const removeRow = (key: number) => {
    const index = rows.findIndex((row) => row.key === key);
    const remaining = rows.filter((row) => row.key !== key);
    // 消した行の次（なければ前）の行の楽器にフォーカスを移す
    const next = remaining[Math.min(index, remaining.length - 1)];
    focusAfterRender.current = next ? `${id}-instrument-${next.key}` : null;
    setRows(remaining);
  };

  const focusRef = (element: HTMLSelectElement | null) => {
    if (element && element.id === focusAfterRender.current) {
      element.focus();
      focusAfterRender.current = null;
    }
  };

  return (
    <>
      <div className={styles.rows}>
        {rows.map((row, index) => (
          <div key={row.key} className={styles.row}>
            <div className={styles.instrument}>
              <Select
                ref={focusRef}
                id={`${id}-instrument-${row.key}`}
                name={recruitedInstrumentFieldNames.instrument}
                aria-label={`${index + 1}つめの楽器`}
                aria-describedby={describedBy}
                placeholder="選択してください"
                defaultValue={row.instrument}
              >
                {INSTRUMENTS.map((instrument) => (
                  <option key={instrument} value={instrument}>
                    {instrumentLabels[instrument]}
                  </option>
                ))}
              </Select>
            </div>
            <div className={styles.count}>
              <Select
                name={recruitedInstrumentFieldNames.count}
                aria-label={`${index + 1}つめの楽器の人数`}
                aria-describedby={describedBy}
                placeholder="00"
                defaultValue={row.count}
              >
                {COUNTS.map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </Select>
              <span className={styles.unit} aria-hidden>
                人
              </span>
            </div>
            {rows.length > 1 && (
              <button type="button" className={styles.removeButton} onClick={() => removeRow(row.key)} aria-label={`${index + 1}つめの楽器を削除`}>
                <Icon name="minus-circle" />
              </button>
            )}
          </div>
        ))}
      </div>
      <button type="button" className={styles.addButton} onClick={addRow}>
        <Icon name="plus-circle" />
        <span className={styles.addLabel}>楽器を追加する</span>
      </button>
    </>
  );
}
