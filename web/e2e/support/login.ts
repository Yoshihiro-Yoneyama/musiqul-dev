import { expect, type Page } from "@playwright/test";

export function uniqueEmail(): string {
  return `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`;
}

/**
 * Firebase の Emulator（docker-compose.yml の firebase）の Google のログインのポップアップで、
 * メールアドレスの利用者としてログインする
 */
export async function loginWithGoogle(page: Page, email: string) {
  await page.goto("/login");
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("button", { name: "Google でログイン" }).click(),
  ]);
  await popup.waitForLoadState();
  const existing = popup.getByText(email, { exact: true });
  if (await existing.isVisible()) {
    await existing.click();
  } else {
    await popup.getByRole("button", { name: "Add new account" }).click();
    await popup.locator("#email-input").fill(email);
    await popup.locator("#sign-in").click();
  }
}

export async function registerProfile(page: Page, name = "E2E の利用者") {
  await expect(page).toHaveURL(/\/profile\/register$/);
  await page.getByRole("textbox", { name: "ユーザー名" }).fill(name);
  await page.getByRole("textbox", { name: "生まれた年" }).fill("1995");
  await page.getByRole("combobox", { name: "担当可能楽器" }).click();
  await page.getByRole("option", { name: "ギター" }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "登録する" }).click();
  await expect(page).toHaveURL(/\/$/);
}

export async function loginAsNewPlayer(page: Page) {
  await loginWithGoogle(page, uniqueEmail());
  await registerProfile(page);
}
