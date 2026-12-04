import { expect, test } from "@playwright/test";
import { loginAsNewPlayer } from "./support/login";

test("サイドメニューからプロフィールを編集できる", async ({ page }) => {
  await loginAsNewPlayer(page);

  await page.getByRole("button", { name: "プロフィール", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "プロフィールの編集" });
  await expect(dialog.getByRole("textbox", { name: "ユーザー名" })).toHaveValue("E2E の利用者");
  await expect(dialog.getByRole("textbox", { name: "生まれた年" })).toHaveValue("1995");

  await dialog.getByRole("textbox", { name: "ユーザー名" }).fill("保存しない名前");
  await dialog.getByRole("button", { name: "キャンセル" }).click();
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "プロフィール", exact: true }).click();
  await expect(dialog.getByRole("textbox", { name: "ユーザー名" })).toHaveValue("E2E の利用者");
  await dialog.getByRole("textbox", { name: "ユーザー名" }).fill("");
  await dialog.getByRole("button", { name: "保存する" }).click();
  await expect(dialog.getByText("ユーザー名を入力してください")).toBeVisible();

  await dialog.getByRole("textbox", { name: "ユーザー名" }).fill("名前を変えた利用者");
  await dialog.getByRole("button", { name: "保存する" }).click();
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "プロフィール", exact: true }).click();
  await expect(dialog.getByRole("textbox", { name: "ユーザー名" })).toHaveValue("名前を変えた利用者");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
