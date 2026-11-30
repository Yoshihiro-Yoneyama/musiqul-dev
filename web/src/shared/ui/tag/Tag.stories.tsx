import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Tag } from "./Tag";

const meta = {
  title: "shared/Components/Tag",
  component: Tag,
  args: { children: "10代" },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Tag / wo Icon / 16px */
export const Default: Story = {};
/** Figma の Tag / Icon / 16px */
export const Removable: Story = { args: { onRemove: fn() } };
/** Figma の Tag / Icon / 14px */
export const SmallRemovable: Story = { args: { size: "small", onRemove: fn() } };
export const Small: Story = { args: { size: "small" } };
