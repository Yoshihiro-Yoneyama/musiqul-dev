import { getApp, getApps, initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth, type Auth } from "firebase/auth";
import { FIREBASE_AUTH_EMULATOR_URL, FIREBASE_CONFIG } from "@/shared/config";

let auth: Auth | undefined;

export function browserFirebaseAuth(): Auth {
  if (!auth) {
    const app = getApps().length > 0 ? getApp() : initializeApp(FIREBASE_CONFIG);
    auth = getAuth(app);
    if (FIREBASE_AUTH_EMULATOR_URL) connectAuthEmulator(auth, FIREBASE_AUTH_EMULATOR_URL, { disableWarnings: true });
  }
  return auth;
}
