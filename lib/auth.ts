import { cookies } from "next/headers";
import { createSessionToken, sessionCookieName, verifySessionToken } from "@/lib/session";

function getAppPassword() {
  const password = process.env.APP_PASSWORD;
  if (!password) {
    throw new Error("Missing required environment variable: APP_PASSWORD");
  }

  return password;
}

export async function isAppUnlocked() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(sessionCookieName)?.value);
}

export async function unlockApp(password: string) {
  if (password !== getAppPassword()) {
    return false;
  }

  const cookieStore = await cookies();
  const token = await createSessionToken();

  cookieStore.set(sessionCookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return true;
}

export async function lockApp() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}
