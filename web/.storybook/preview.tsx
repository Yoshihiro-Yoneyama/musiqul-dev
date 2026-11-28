import type { Preview } from "@storybook/nextjs-vite";
// アプリと同じテーマとグローバルスタイルを適用する
import "../src/app/styles";

const preview: Preview = {
  parameters: {
    options: {
      // トークン（色・アイコン）を先に、コンポーネントを後に並べる
      storySort: { order: ["Tokens", "Components"] },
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
