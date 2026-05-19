import { cookies } from "next/headers";
import type { Locale } from "@/lib/types";
import { localeCookieName } from "@/lib/constants";

export const DEFAULT_LOCALE: Locale = "en";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(localeCookieName)?.value;
  return cookieValue === "vi" ? "vi" : DEFAULT_LOCALE;
}

export async function setLocaleCookie(locale: Locale) {
  const cookieStore = await cookies();
  cookieStore.set(localeCookieName, locale, {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
