import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextArea } from "./TextArea";

const meta = {
  title: "shared/Components/TextArea",
  component: TextArea,
  args: { placeholder: "入力してください" },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "よろしくお願いします" } };
export const Disabled: Story = { args: { disabled: true } };
export const Light: Story = { args: { tone: "light" } };
