import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "../button";
import { Dialog } from "./Dialog";

const meta = {
  title: "shared/Components/Dialog",
  component: Dialog,
  args: { open: false, title: "プロフィールの編集", onClose: () => {}, children: null },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Popup（530:7309） */
export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>開く</Button>
        <Dialog {...args} open={open} onClose={() => setOpen(false)}>
          <p style={{ margin: 0 }}>ここに中身を置く</p>
        </Dialog>
      </>
    );
  },
};
