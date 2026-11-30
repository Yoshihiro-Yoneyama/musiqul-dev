import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DateField } from "./DateField";

const meta = {
  title: "shared/Components/DateField",
  component: DateField,
  args: { name: "deadline", placeholder: "入力してください" },
  decorators: [(Story) => <div style={{ width: 367, minHeight: 330 }}><Story /></div>],
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Figma の 751:7220 */
export const Filled: Story = { args: { defaultValue: "2024-11-03" } };
export const WithMin: Story = { args: { defaultValue: "2024-11-10", min: "2024-11-05" } };
export const Disabled: Story = { args: { disabled: true } };
