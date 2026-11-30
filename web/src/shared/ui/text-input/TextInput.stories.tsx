import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field } from "../field";
import { TextInput } from "./TextInput";

const meta = {
  title: "shared/Components/TextInput",
  component: TextInput,
  args: { placeholder: "入力してください", style: { width: 425 } },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Input / Dark / Large */
export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "桜" } };
export const Disabled: Story = { args: { disabled: true } };
/** Figma の Input / Dark / Small */
export const Small: Story = { args: { size: "small" } };
/** Figma の Input / Light / Large */
export const Light: Story = { args: { tone: "light" } };
/** Figma の Input / Light / Small */
export const LightSmall: Story = { args: { tone: "light", size: "small" } };

export const WithField: Story = {
  render: (args) => (
    <Field label="募集名" required hint="100 文字以内" error="募集名を入力してください">
      {(control) => <TextInput {...args} {...control} />}
    </Field>
  ),
};
