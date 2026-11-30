import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextInput } from "../text-input";
import { Field } from "./Field";

const meta = {
  title: "shared/Components/Field",
  component: Field,
  args: { label: "コラボ名", children: (control) => <TextInput {...control} placeholder="入力してください" /> },
  decorators: [(Story) => <div style={{ width: 425 }}><Story /></div>],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Form / Input / Dark */
export const Required: Story = { args: { required: true } };
export const WithError: Story = { args: { required: true, error: "コラボ名を入力してください" } };
export const Optional: Story = {};
