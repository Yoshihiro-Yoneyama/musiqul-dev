import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import storybook from "eslint-plugin-storybook";

/** レイヤーごとの、ストーリーの title の先頭（正規表現） */
const storyTitlePrefixes = {
  shared: "shared/(Tokens|Components)",
  entities: "entities",
  features: "features",
  widgets: "widgets",
  pages: "pages",
};

export default defineConfig([
  ...nextVitals,
  ...storybook.configs["flat/recommended"],
  // ストーリーの title は、ファイルを置いた FSD のレイヤー名で始める（web/README.md の「デザインシステム」）。
  // shared はデザインシステムなので、さらに Tokens（色・アイコン）と Components に分ける
  ...Object.entries(storyTitlePrefixes).map(([layer, prefix]) => ({
    files: [`src/${layer}/**/*.stories.{ts,tsx}`],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          // セレクターの正規表現の中では / を書けないので \u002F にする
          selector: `Property[key.name='title'][value.type='Literal']:not([value.value=/^${`${prefix}/`.replaceAll("/", "\\u002F")}/])`,
          message: `src/${layer} のストーリーの title は ${prefix}/ で始める（web/README.md の「デザインシステム」）`,
        },
      ],
    },
  })),
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "storybook-static/**",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
