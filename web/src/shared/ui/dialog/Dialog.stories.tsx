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

/** Figma の Delete Confirmed（530:7268） */
export const Confirm: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>開く</Button>
        <Dialog {...args} title="削除しても良いですか" layout="confirm" open={open} onClose={() => setOpen(false)}>
          <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
            <Button variant="secondary" size="small" onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button size="small">削除する</Button>
          </div>
        </Dialog>
      </>
    );
  },
};
