/** API サーバーのベース URL（ブラウザから直接呼び出す） */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:34962";

// 既定は手元の Emulator（docker-compose.yml の firebase サービスの --project とポート）。
// 本物のプロジェクトでは、Firebase のコンソールの Web アプリの設定の値を環境変数で渡す
const firebaseProjectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "demo-musiqul";

export const FIREBASE_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "demo-api-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? `${firebaseProjectId}.firebaseapp.com`,
  projectId: firebaseProjectId,
};

/** Emulator は demo- で始まるプロジェクト ID のときだけ使う（api の musiqul.firebase.auth-emulator と同じ条件） */
export const FIREBASE_AUTH_EMULATOR_URL = firebaseProjectId.startsWith("demo-")
  ? (process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL ?? "http://localhost:34964")
  : undefined;
