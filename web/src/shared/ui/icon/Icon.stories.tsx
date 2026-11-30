import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon } from "./Icon";
import { iconMarkup, type IconName } from "./icons.generated";

function IconList() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 16 }}>
      {(Object.keys(iconMarkup) as IconName[]).map((name) => (
        <figure key={name} style={{ margin: 0, display: "grid", justifyItems: "center", gap: 8 }}>
          <Icon name={name} />
          <figcaption style={{ fontSize: 12 }}>{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const meta = {
  title: "shared/Tokens/Icon",
  component: IconList,
} satisfies Meta<typeof IconList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const List: Story = {};
