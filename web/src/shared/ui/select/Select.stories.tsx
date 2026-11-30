import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Select } from "./Select";

const meta = {
  title: "shared/Components/Select",
  component: Select,
  args: {
    placeholder: "選択してください",
    children: (
      <>
        <option value="ROCK">ロック</option>
        <option value="JAZZ">ジャズ</option>
      </>
    ),
  },
  // 幅は親の要素で決める
  decorators: [(Story, { args }) => <div style={{ width: args.size === "small" ? 271 : 425 }}><Story /></div>],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Selector / Dark / Large / Single */
export const Default: Story = {};
export const Selected: Story = { args: { defaultValue: "ROCK" } };
export const Disabled: Story = { args: { disabled: true } };
/** Figma の Selector / Light / Small */
export const LightSmall: Story = { args: { tone: "light", size: "small" } };
export const LightSmallSelected: Story = { args: { tone: "light", size: "small", defaultValue: "JAZZ" } };
