import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionHeading } from "./SectionHeading";

const meta = {
  title: "shared/Components/SectionHeading",
  component: SectionHeading,
  args: { children: "曲の情報" },
  decorators: [(Story) => <div style={{ width: 886 }}><Story /></div>],
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
