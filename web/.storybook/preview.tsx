import type { Preview } from "@storybook/nextjs-vite";
// アプリと同じテーマとグローバルスタイルを適用する
import "../src/app/styles";

const preview: Preview = {
  parameters: {
    options: {
      // FSD のレイヤーを下から順に並べ、shared の中はトークン（色・アイコン）、コンポーネントの順にする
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
