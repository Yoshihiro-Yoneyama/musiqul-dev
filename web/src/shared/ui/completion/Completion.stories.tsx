import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ButtonLink } from "../button";
import { Completion } from "./Completion";

const meta = {
  title: "shared/Components/Completion",
  component: Completion,
  args: {
    title: "応募が完了しました！",
    description: "応募状況は「応募/参加バンド一覧」から確認できます。",
    nextAction: (
      <ButtonLink href="/" variant="secondary" font="body">
        応募/参加バンド一覧へ
      </ButtonLink>
    ),
  },
} satisfies Meta<typeof Completion>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の応募の完了（335:2739） */
export const Default: Story = {};
