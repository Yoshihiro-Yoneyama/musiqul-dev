import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ErrorMessage } from "./ErrorMessage";

const meta = {
  title: "shared/Components/ErrorMessage",
  component: ErrorMessage,
  args: { children: "メールアドレスまたはパスワードが正しくありません。" },
} satisfies Meta<typeof ErrorMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の p / error（155:1001） */
export const Default: Story = {};
