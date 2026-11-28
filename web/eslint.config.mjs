import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import storybook from "eslint-plugin-storybook";

export default defineConfig([
  ...nextVitals,
  ...storybook.configs["flat/recommended"],
  {
    // Storybook の分類を Figma のデザインシステム（Foundations / Atoms / Molecules / Organisms）に揃える
    files: ["src/**/*.stories.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Property[key.name='title'][value.type='Literal']:not([value.value=/^(Foundations|Atoms|Molecules|Organisms)\\u002F/])",
          message:
            "ストーリーの title は Foundations / Atoms / Molecules / Organisms のどれかで始める（web/README.md の「デザインシステム」）",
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
