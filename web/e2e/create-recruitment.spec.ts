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

test("募集を入力・確認して作成し、ログアウトできる", async ({ page }) => {
  await login(page);
  await expect(page).toHaveTitle("ホーム | musiqul");

  await page
    .getByRole("navigation", { name: "メインメニュー" })
    .getByRole("link", { name: "メンバーを募集する" })
    .click();
  await expect(page).toHaveTitle("メンバーを募集する | musiqul");

  // 必須項目が空のまま送信するとエラーになる
  await page.getByRole("button", { name: "内容を確認する" }).click();
  await expect(page.getByText("コラボ名を入力してください")).toBeVisible();
  await expect(page.getByText("募集する楽器を1つ以上選んでください")).toBeVisible();
  await expect(page.getByText("募集締切日を選んでください")).toBeVisible();
  await expect(page.getByText("曲名、アーティスト名、ジャンルのうち、最低1つを入力してください")).toBeVisible();

  await page.getByRole("textbox", { name: "コラボ名", exact: true }).fill("E2E テストの募集");
  await page.getByRole("textbox", { name: "曲名", exact: true }).fill("テストの曲");
  // ジャンル（複数選択）：一覧を開いて選び、Esc で閉じる
  await page.getByRole("combobox", { name: "ジャンル（複数選択可）" }).click();
  await page.getByRole("option", { name: "ロック" }).click();
  await page.keyboard.press("Escape");
  // 楽器と人数：1 行目を選び、行を足して消す
  await page.getByRole("combobox", { name: "1つめの楽器", exact: true }).selectOption("DRUM");
  await page.getByRole("combobox", { name: "1つめの楽器の人数" }).selectOption("1");
  await page.getByRole("button", { name: "楽器を追加する" }).click();
  await expect(page.getByRole("combobox", { name: "2つめの楽器", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "2つめの楽器を削除" }).click();
  await page.getByRole("group", { name: "あなたの担当楽器" }).getByLabel("ギター").check();
  await page.getByRole("group", { name: "年齢" }).getByLabel("20代").check();
  // 募集締切日：カレンダーを開き、1 か月後の同じ日を選ぶ
  await page.getByRole("button", { name: "募集締切日" }).click();
  await page.keyboard.press("PageDown");
  await page.keyboard.press("Enter");
  await page.getByRole("textbox", { name: "自由入力欄", exact: true }).fill("よろしくお願いします");
  await page.getByRole("button", { name: "内容を確認する" }).click();

  await expect(page).toHaveTitle("募集内容の確認 | musiqul");
  await expect(page.getByText("E2E テストの募集")).toBeVisible();
  await expect(page.getByText("ドラム 1人")).toBeVisible();

  // 「修正する」で戻ると入力内容が残っている
  await page.getByRole("link", { name: "修正する" }).click();
  await expect(page.getByRole("textbox", { name: "コラボ名", exact: true })).toHaveValue("E2E テストの募集");
  await expect(page.getByRole("combobox", { name: "1つめの楽器", exact: true })).toHaveValue("DRUM");
  await page.getByRole("button", { name: "内容を確認する" }).click();

  await page.getByRole("button", { name: "この内容で作成する" }).click();
  await expect(page.getByText("募集を作成しました！")).toBeVisible();

  await page.getByRole("button", { name: "ログアウト" }).click();
  await expect(page).toHaveURL(/\/login$/);
});
