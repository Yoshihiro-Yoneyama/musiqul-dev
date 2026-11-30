const dateTimeFormatter = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** 画面表示用の日時（例：2026/11/24 15:30） */
export function formatDateTime(date: Date): string {
  return dateTimeFormatter.format(date);
}
