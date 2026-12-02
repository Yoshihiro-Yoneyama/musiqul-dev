import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MultiSelect } from "./MultiSelect";

const genres = [
  { value: "ROCK", label: "ロック" },
  { value: "J_POP", label: "J-POP" },
  { value: "ANIME", label: "アニメ" },
  { value: "JAZZ", label: "ジャズ" },
  { value: "CLASSIC", label: "クラシック" },
  { value: "METAL", label: "メタル" },
  { value: "OTHER", label: "その他" },
] as const;

const meta = {
  title: "shared/Components/MultiSelect",
  component: MultiSelect,
  args: { name: "genres", options: genres, placeholder: "選択してください" },
  decorators: [(Story) => <div style={{ width: 425, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma の Selector / Dark / Large / Multiple */
export const Default: Story = {};
export const Selected: Story = { args: { defaultValues: ["ROCK", "JAZZ"] } };
export const Disabled: Story = { args: { disabled: true } };
/** Figma の Selector / Light / Small（ホームの SearchBar 286:12480） */
export const LightSmallTagsBelow: Story = {
  args: { tone: "light", size: "small", tagPlacement: "below", defaultValues: ["ROCK", "JAZZ"] },
  decorators: [(Story) => <div style={{ width: 271, minHeight: 320 }}><Story /></div>],
};
