import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { RecipeForm } from "@/components/recipe-form";
import { updateRecipeAction } from "@/app/recipes/[id]/edit/actions";
import { dictionaries } from "@/lib/dictionaries";
import { getLocale } from "@/lib/locale";
import { getRecipeById } from "@/lib/recipes";

type Params = Promise<{ id: string }>;

export default async function EditRecipePage({ params }: { params: Params }) {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  const action = updateRecipeAction.bind(null, recipe.id);

  return (
    <AppShell locale={locale} dictionary={dictionary} title={dictionary.editRecipe}>
      <RecipeForm
        dictionary={dictionary}
        defaultValues={{
          title: recipe.title,
          source_url: recipe.source_url ?? "",
          note: recipe.note ?? "",
          tags: recipe.tags.join(", "),
        }}
        action={action}
      />
    </AppShell>
  );
}
