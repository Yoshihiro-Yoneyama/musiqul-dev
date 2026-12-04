import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import storybook from "eslint-plugin-storybook";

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
        // args などの中の title（部品の見出しなど）は対象にせず、meta の直下の title だけを調べる
        ...["> TSSatisfiesExpression > ObjectExpression", "> ObjectExpression"].map((path) => ({
          // セレクターの正規表現の中では / を書けないので \u002F にする
          selector: `VariableDeclarator[id.name='meta'] ${path} > Property[key.name='title'][value.type='Literal']:not([value.value=/^${`${prefix}/`.replaceAll("/", "\\u002F")}/])`,
          message: `src/${layer} のストーリーの title は ${prefix}/ で始める（web/README.md の「デザインシステム」）`,
        })),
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
