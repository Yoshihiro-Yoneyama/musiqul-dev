import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { emptyCondition, type RecruitmentSearchCondition } from "../model/searchCondition";
import { RecruitmentSearchPanel } from "./RecruitmentSearchPanel";

const meta = {
  title: "pages/home/RecruitmentSearchPanel",
  component: RecruitmentSearchPanel,
  args: { initialCondition: emptyCondition, onSearch: fn() },
} satisfies Meta<typeof RecruitmentSearchPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
/** Figma の SearchBar（286:12480） */
export const WithCondition: Story = {
  args: {
    initialCondition: {
      keyword: "桜",
      genres: ["ROCK", "JAZZ"],
      instruments: ["DRUM"],
      generations: ["TWENTIES", "THIRTIES"],
      genders: ["OTHER"],
    },
  },
};

export const Interactive: Story = {
  render: function Render(args) {
    const [last, setLast] = useState<RecruitmentSearchCondition | null>(null);
    return (
      <div>
        <RecruitmentSearchPanel initialCondition={args.initialCondition} onSearch={setLast} />
        <pre data-testid="last-condition">{last ? JSON.stringify(last) : ""}</pre>
      </div>
    );
  },
};
