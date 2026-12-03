import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "shared/Components/Button",
  component: Button,
  args: { children: "保存する" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Btn / Color */
export const Primary: Story = {};
/** Figma の IconPlace=Right */
export const WithEndIcon: Story = { args: { endIcon: "arrow-right", children: "内容を確認する" } };
export const SecondaryWithEndIcon: Story = { args: { variant: "secondary", endIcon: "arrow-right", children: "テキストテキスト" } };
export const SmallWithEndIcon: Story = { args: { size: "small", endIcon: "arrow-right", children: "テキストテキスト" } };
/** Figma の Btn / Default */
export const Secondary: Story = { args: { variant: "secondary", children: "下書きに保存する" } };
export const Small: Story = { args: { size: "small" } };
export const SecondarySmall: Story = { args: { variant: "secondary", size: "small" } };
export const Disabled: Story = { args: { disabled: true } };
export const SecondaryDisabled: Story = { args: { variant: "secondary", disabled: true } };
export const Loading: Story = { args: { loading: true } };
export const SecondaryLoading: Story = { args: { variant: "secondary", loading: true } };
export const FullWidth: Story = { args: { fullWidth: true } };

/** Figma の Global/btn */
export const BodyFont: Story = { args: { font: "body", children: "検索" } };
