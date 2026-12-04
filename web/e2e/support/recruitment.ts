import { expect, type Page } from "@playwright/test";

export async function createDrumRecruitment(page: Page, name: string, songTitle: string) {
  await page.goto("/collab/recruitment");
  await page.getByRole("textbox", { name: "コラボ名", exact: true }).fill(name);
  await page.getByRole("textbox", { name: "曲名", exact: true }).fill(songTitle);
  await page.getByRole("combobox", { name: "1つめの楽器", exact: true }).selectOption("DRUM");
  await page.getByRole("combobox", { name: "1つめの楽器の人数" }).selectOption("2");
  await page.getByRole("button", { name: "募集締切日" }).click();
  await page.keyboard.press("PageDown");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "内容を確認する" }).click();
  await page.getByRole("button", { name: "この内容で作成する" }).click();
  await expect(page.getByText("募集を作成しました！")).toBeVisible();
}
