"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteRecipe } from "@/lib/recipes";
import { getLocale } from "@/lib/locale";
import { dictionaries } from "@/lib/dictionaries";

export async function deleteRecipeAction(id: string) {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];

  try {
    await deleteRecipe(id);
  } catch {
    redirect(`/recipes/${id}?error=${encodeURIComponent(dictionary.deleteFailed)}`);
  }

  revalidatePath("/recipes");
  redirect("/recipes");
}
