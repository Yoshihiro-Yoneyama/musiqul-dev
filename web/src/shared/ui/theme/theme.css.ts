import { createGlobalTheme } from "@vanilla-extract/css";

/**
 * デザイントークン。色・余白・文字サイズなどは、各コンポーネントで値を直接書かずに vars を参照する。
 */
export const vars = createGlobalTheme(":root", {
  // 配色は Figma の変数（Color ページ）に合わせる。名前の後のコメントは Figma の変数名
  color: {
    /** Black/Default */
    background: "#171717",
    /** Dark/Default */
    surface: "#1F1F1F",
    /** Light/Default（一段明るい面） */
    surfaceRaised: "#2D2D2D",
    /** Dark/Default（入力欄 Dark の背景） */
    field: "#1F1F1F",
    /** White/Default（白1。本文の文字） */
    text: "#CDCDCD",
    /** White/02（ボタンの文字、入力欄のフォーカスの枠線） */
    textStrong: "#ECECEC",
    /** Normal/Default（プレースホルダー、ノーマルの面） */
    normal: "#3F3F3F",
    /** 仮の実装の色。Figma に対応する色がない（画面を置き換えたら消す） */
    textMuted: "#9C9CA3",
    border: "#3F3F3F",
    /** 仮の実装の色。Figma のどの色に当たるかは未確認（リンク・選択中のメニューなど） */
    primary: "#4BBBD4",
    /** White/01 */
    onPrimary: "#FFFFFF",
    /** Accent/Blue 01 */
    gradientStart: "#173673",
    /** Accent/Red 01 */
    gradientEnd: "#BF2A37",
    /** Accent/Blue 02（青の Hover） */
    accentBlueHover: "#62C3D9",
    /** Accent/Red 02（赤の Hover） */
    accentRedHover: "#A64456",
    /** Error */
    danger: "#BF2A37",
    dangerSurface: "rgba(191, 42, 55, 0.16)",
    success: "#4CAF7A",
    successSurface: "rgba(76, 175, 122, 0.16)",
    /** White/02（入力欄 Focus の枠線） */
    focus: "#ECECEC",
    /** Light/bk/01（ポップアップの背景幕） */
    overlay: "rgba(18, 18, 18, 0.5)",
    /** Black/01（ボタンの影） */
    shadow: "#0D0D0D",
  },
  gradient: {
    /** Grd/01。ボタンなどのブランドカラー（Accent/Blue 01 から Accent/Red 01） */
    brand: "linear-gradient(77deg, #173673 0%, #BF2A37 99.5%)",
  },
  /** 入力欄・ボタンなどの高さ（Figma の Height/40、Height/56） */
  size: {
    controlSmall: "40px",
    controlLarge: "56px",
  },
  space: {
    "0": "0",
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "24px",
    "6": "32px",
    "7": "48px",
  },
  radius: {
    small: "4px",
    medium: "8px",
    large: "12px",
  },
  font: {
    /** 本文（Noto Sans JP。CSS 変数は src/app/styles/fonts.ts で定義する） */
    family: 'var(--font-noto-sans-jp), "Hiragino Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
    /** ボタンなど、Figma で DotGothic16 が使われている文字 */
    familyDisplay: 'var(--font-dot-gothic-16), var(--font-noto-sans-jp), sans-serif',
    /** 英数字（Figma の Body/En。カレンダーの日付など）。Tahoma は Web フォントにないので、端末にあるものを使う */
    familyNumeric: 'Tahoma, Verdana, var(--font-noto-sans-jp), sans-serif',
    size12: "0.75rem",
    size14: "0.875rem",
    size16: "1rem",
    size20: "1.25rem",
    size24: "1.5rem",
    weightRegular: "400",
    weightBold: "700",
    /** Figma の文字スタイルは全サイズで行の高さ 1.5、文字間隔 8% */
    lineHeight: "1.5",
    letterSpacing: "0.08em",
  },
  shadow: {
    card: "0 12px 32px rgba(0, 0, 0, 0.4)",
    /** ボタンの影（Figma の drop-shadow 0 4px 2px Black/01） */
    drop: "0 4px 2px #0D0D0D",
  },
});
