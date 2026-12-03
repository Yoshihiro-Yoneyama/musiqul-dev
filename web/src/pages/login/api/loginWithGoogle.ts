import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { browserFirebaseAuth, request, saveCsrfToken, type CsrfToken } from "@/shared/api";

/** ログインの状態は api のセッションだけで持つので、ブラウザの Firebase のログインはすぐに終える */
export async function loginWithGoogle(): Promise<void> {
  const auth = browserFirebaseAuth();
  const credential = await signInWithPopup(auth, new GoogleAuthProvider());
  try {
    const idToken = await credential.user.getIdToken();
    saveCsrfToken(await request<CsrfToken>("/api/auth/firebase", { method: "POST", body: { idToken } }));
  } finally {
    await signOut(auth);
  }
}
