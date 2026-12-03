import type { Preview } from "@storybook/nextjs-vite";
// アプリと同じテーマ・グローバルスタイル・フォントを適用する
import { fontVariables } from "../src/app/styles";

document.documentElement.classList.add(...fontVariables.split(" "));

const preview: Preview = {
  parameters: {
    options: {
      storySort: { order: ["shared", ["Tokens", "Components"], "entities", "features", "widgets", "pages"] },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
