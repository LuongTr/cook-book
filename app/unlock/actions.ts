"use server";

import { redirect } from "next/navigation";
import { unlockApp } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { dictionaries } from "@/lib/dictionaries";
import { unlockSchema } from "@/lib/validators";

export type UnlockState = {
  error: string | null;
};

export async function unlockAppAction(_: UnlockState, formData: FormData): Promise<UnlockState> {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];

  const parsed = unlockSchema.safeParse({
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: dictionary.incorrectPassword };
  }

  const unlocked = await unlockApp(parsed.data.password);
  if (!unlocked) {
    return { error: dictionary.incorrectPassword };
  }

  redirect("/recipes");
}
