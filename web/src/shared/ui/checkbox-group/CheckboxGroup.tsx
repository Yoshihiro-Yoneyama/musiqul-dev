import { Checkbox } from "../checkbox";
import { Fieldset } from "../fieldset";
import * as styles from "./CheckboxGroup.css";

export type CheckboxOption<V extends string> = { value: V; label: string };

type CheckboxGroupProps<V extends string> = {
  /** フォーム送信時の name。選択した値は FormData.getAll(name) で取り出す */
  name: string;
  legend: string;
  options: readonly CheckboxOption<V>[];
  defaultValues?: readonly V[];
  required?: boolean;
  hint?: string;
  error?: string;
  layout?: "stacked" | "inline";
  columns?: 2 | 3;
};

/** 複数選択のチェックボックス */
export function CheckboxGroup<V extends string>({
  name,
  options,
  defaultValues = [],
  columns,
  ...fieldset
}: CheckboxGroupProps<V>) {
  return (
    <Fieldset {...fieldset}>
      <div className={columns ? styles.columns[columns] : styles.options}>
        {options.map((option) => (
          <Checkbox
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            defaultChecked={defaultValues.includes(option.value)}
          />
        ))}
      </div>
    </Fieldset>
  );
}
