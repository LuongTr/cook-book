"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createRecipe } from "@/lib/recipes";
import { getLocale } from "@/lib/locale";
import { dictionaries } from "@/lib/dictionaries";
import { parseRecipeFormData } from "@/lib/validators";

export type RecipeFormState = {
  error: string | null;
  fieldErrors?: Partial<Record<"title" | "source_url" | "note", string>>;
};

function getMessage(locale: "en" | "vi", key: string) {
  const dictionary = dictionaries[locale];
  const map: Record<string, string> = {
    title_required: dictionary.titleRequired,
    source_url_invalid: dictionary.sourceUrlInvalid,
    title_too_long: dictionary.titleTooLong,
    source_url_too_long: dictionary.sourceUrlTooLong,
    note_too_long: dictionary.noteTooLong,
  };

  return map[key] ?? dictionary.saveFailed;
}

function getDatabaseErrorMessage(locale: "en" | "vi", error: { code?: string }) {
  const dictionary = dictionaries[locale];

  if (error.code === "23505") {
    return dictionary.duplicateUrl;
  }

  return dictionary.saveFailed;
}

export async function createRecipeAction(
  _: RecipeFormState,
  formData: FormData,
): Promise<RecipeFormState> {
  const locale = await getLocale();
  const parsed = parseRecipeFormData(formData);

  if (!parsed.success) {
    const issueMap: RecipeFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "title" || field === "source_url" || field === "note") {
        issueMap[field] = getMessage(locale, issue.message);
      }
    }

    return {
      error: null,
      fieldErrors: issueMap,
    };
  }

  let recipeId: string;
  try {
    const recipe = await createRecipe(parsed.data);
    recipeId = recipe.id;
  } catch (error) {
    return {
      error: getDatabaseErrorMessage(locale, error as { code?: string }),
    };
  }

  revalidatePath("/recipes");
  redirect(`/recipes/${recipeId}`);
}
