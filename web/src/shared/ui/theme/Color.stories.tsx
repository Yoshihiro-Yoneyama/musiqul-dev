import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { vars } from "./theme.css";

function ColorPalette() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
      {Object.entries(vars.color).map(([name, value]) => (
        <figure key={name} style={{ margin: 0 }}>
          <div style={{ height: 64, borderRadius: 8, background: value, border: "1px solid #3F3F3F" }} />
          <figcaption style={{ fontSize: 12 }}>{name}</figcaption>
        </figure>
      ))}
      <figure style={{ margin: 0 }}>
        <div style={{ height: 64, borderRadius: 8, background: vars.gradient.brand }} />
        <figcaption style={{ fontSize: 12 }}>gradient.brand</figcaption>
      </figure>
    </div>
  );
}

const meta = {
  title: "shared/Tokens/Color",
  component: ColorPalette,
} satisfies Meta<typeof ColorPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Palette: Story = {};
