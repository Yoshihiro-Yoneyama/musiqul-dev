import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageTitle } from "./PageTitle";

const meta = {
  title: "shared/Components/PageTitle",
  component: PageTitle,
  args: { children: "メンバーを募集する" },
} satisfies Meta<typeof PageTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
