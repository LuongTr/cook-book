import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RecipeForm } from "@/components/recipe-form";
import { createRecipeAction } from "@/app/recipes/new/actions";
import { dictionaries } from "@/lib/dictionaries";
import { getLocale } from "@/lib/locale";

export default async function NewRecipePage() {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];

  return (
    <AppShell
      locale={locale}
      dictionary={dictionary}
      title={dictionary.addRecipe}
      action={
        <Link
          href="/recipes"
          className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold"
        >
          {dictionary.backToRecipes}
        </Link>
      }
    >
      <div className="space-y-4">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-[0_10px_35px_rgba(58,35,20,0.10)] transition hover:brightness-95"
          style={{ backgroundColor: "var(--accent)", color: "#fff" }}
        >
          <ArrowLeft className="size-4" />
          {dictionary.backToRecipes}
        </Link>
        <RecipeForm dictionary={dictionary} action={createRecipeAction} />
      </div>
    </AppShell>
  );
}
