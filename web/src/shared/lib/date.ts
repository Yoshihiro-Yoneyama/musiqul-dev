const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** 募集の締め切りは日本時間の日付で決める */
export function formatJstDate(date: Date): string {
  return dateFormatter.format(date);
}
