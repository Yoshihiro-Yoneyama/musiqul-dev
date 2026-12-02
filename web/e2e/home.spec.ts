import { expect, test, type Page } from "@playwright/test";

const email = process.env.E2E_LOGIN_EMAIL;
const password = process.env.E2E_LOGIN_PASSWORD;

test.skip(!email || !password, "E2E_LOGIN_EMAIL と E2E_LOGIN_PASSWORD を指定したときだけ実行する");

async function login(page: Page) {
  await page.goto("/login");
  await page.getByLabel("メールアドレス", { exact: true }).fill(email!);
  await page.getByLabel("パスワード", { exact: true }).fill(password!);
  await page.getByRole("button", { name: "ログイン" }).click();
  await expect(page).toHaveURL(/\/$/);
}

async function createRecruitment(page: Page, name: string, songTitle: string) {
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
  await expect(page.getByText("募集を作成しました。")).toBeVisible();
}

test("作った募集がホームに出て、キーワードで絞り込み、詳細を開ける", async ({ page }) => {
  const id = `${Date.now()}`;
  await login(page);
  await createRecruitment(page, `E2E ホームの募集 ${id}`, `ホームの曲 ${id}`);

  await page.goto("/");
  await expect(page).toHaveTitle("ホーム | musiqul");
  const search = page.getByRole("complementary", { name: "募集の検索" });
  const list = page.getByRole("region", { name: "募集の一覧" });

  await search.getByRole("textbox", { name: "キーワード" }).fill(id);
  await search.getByRole("button", { name: "検索", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`\\?keyword=${id}$`));
  const card = list.getByRole("article", { name: `ホームの曲 ${id}` });
  await expect(card).toBeVisible();
  await expect(list.getByRole("article")).toHaveCount(1);
  await expect(card.getByText(`E2E ホームの募集 ${id}`)).toBeVisible();

  await card.getByRole("button", { name: "詳細を見る" }).click();
  await expect(card.getByRole("row", { name: "ドラム 2" })).toBeVisible();

  await page.reload();
  await expect(search.getByRole("textbox", { name: "キーワード" })).toHaveValue(id);
  await expect(list.getByRole("article", { name: `ホームの曲 ${id}` })).toBeVisible();

  // 募集パートの条件が合わなければ出ない
  await search.getByRole("combobox", { name: "募集パート" }).click();
  await page.getByRole("option", { name: "バイオリン" }).click();
  await page.keyboard.press("Escape");
  await search.getByRole("button", { name: "検索", exact: true }).click();
  await expect(list.getByText("条件に合う募集はありません")).toBeVisible();

  await page.goBack();
  await expect(list.getByRole("article", { name: `ホームの曲 ${id}` })).toBeVisible();

  await search.getByRole("button", { name: "リセット" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(search.getByRole("textbox", { name: "キーワード" })).toHaveValue("");
});
