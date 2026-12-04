import { expect, test } from "@playwright/test";
import { loginAsNewPlayer, loginWithGoogle, registerProfile, uniqueEmail } from "./support/login";
import { createDrumRecruitment } from "./support/recruitment";

test("ほかの利用者の募集に応募すると応募済みになり、自分の募集には応募できない", async ({ page }) => {
  // ログイン 3 回と募集の作成を続けて行うので、既定の 30 秒では足りない
  test.setTimeout(90_000);
  const id = `${Date.now()}`;
  const ownerEmail = uniqueEmail();
  await loginWithGoogle(page, ownerEmail);
  await registerProfile(page, "募集者");
  await createDrumRecruitment(page, `E2E 応募の募集 ${id}`, `応募の曲 ${id}`);
  await page.getByRole("button", { name: "ログアウト" }).click();

  await loginAsNewPlayer(page);
  await page.goto(`/?keyword=${id}`);
  const card = page.getByRole("region", { name: "募集の一覧" }).getByRole("article", { name: `応募の曲 ${id}` });
  await card.getByRole("link", { name: "応募する" }).click();
  await expect(page).toHaveTitle("コラボに応募する | musiqul");
  await expect(page.getByRole("article", { name: `応募の曲 ${id}` })).toBeVisible();

  await page.getByRole("button", { name: "応募する" }).click();
  await expect(page.getByText("楽器を選んでください")).toBeVisible();
  await page.getByRole("combobox", { name: "楽器" }).selectOption("DRUM");
  await page.getByRole("button", { name: "応募する" }).click();
  await expect(page.getByText("応募が完了しました！")).toBeVisible();

  await page.goto(`/?keyword=${id}`);
  await expect(card.getByRole("button", { name: "応募済み" })).toBeDisabled();
  await page.getByRole("button", { name: "ログアウト" }).click();

  await loginWithGoogle(page, ownerEmail);
  await page.goto(`/?keyword=${id}`);
  await expect(card).toBeVisible();
  await expect(card.getByRole("link", { name: "応募する" })).toHaveCount(0);
});
