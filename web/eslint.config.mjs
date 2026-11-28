import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import storybook from "eslint-plugin-storybook";

export default defineConfig([
  ...nextVitals,
  ...storybook.configs["flat/recommended"],
  {
    // Storybook のストーリーを、トークン（色・アイコン）とコンポーネントの 2 つに分ける
    files: ["src/**/*.stories.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Property[key.name='title'][value.type='Literal']:not([value.value=/^(Tokens|Components)\\u002F/])",
          message:
            "ストーリーの title は Tokens/ か Components/ で始める（web/README.md の「デザインシステム」）",
        },
      ],
    },
  },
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
