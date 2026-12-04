/**
 * テストのたびに利用者が増え、ログインのポップアップの一覧が長くなると、「Add new account」が効かなくなるため。
 * URL とプロジェクト ID は src/shared/config/env.ts の既定値（docker-compose.yml の firebase）と同じ
 */
export default async function globalSetup() {
  const emulator = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL ?? "http://localhost:34964";
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "demo-musiqul";
  const response = await fetch(`${emulator}/emulator/v1/projects/${projectId}/accounts`, {
    method: "DELETE",
    headers: { Authorization: "Bearer owner" },
  });
  if (!response.ok) throw new Error(`Emulator の利用者を消せませんでした（${response.status}）`);
}
