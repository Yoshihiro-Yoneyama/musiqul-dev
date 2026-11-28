import { DotGothic16, Noto_Sans_JP } from "next/font/google";

// Figma の文字スタイルは Noto Sans JP。ボタンなどの一部の文字は DotGothic16 で描かれている。
// 日本語の文字は Google Fonts が文字の範囲ごとに分けて配信するので、subsets は latin だけ指定し、先読みはしない
export const notoSansJp = Noto_Sans_JP({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-jp",
});

export const dotGothic16 = DotGothic16({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-dot-gothic-16",
});

/** フォントの CSS 変数を定義するクラス。<html> に付ける */
export const fontVariables = `${notoSansJp.variable} ${dotGothic16.variable}`;
