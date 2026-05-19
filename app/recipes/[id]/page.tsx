import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { RecipeDetail } from "@/components/recipe-detail";
import { deleteRecipeAction } from "@/app/recipes/[id]/actions";
import { dictionaries } from "@/lib/dictionaries";
import { getLocale } from "@/lib/locale";
import { getRecipeById } from "@/lib/recipes";

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ error?: string }>;

export default async function RecipeDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];
  const { id } = await params;
  const recipe = await getRecipeById(id);
  const resolvedSearchParams = await searchParams;

  if (!recipe) {
    notFound();
  }

  const deleteAction = deleteRecipeAction.bind(null, recipe.id);

  return (
    <AppShell
      locale={locale}
      dictionary={dictionary}
      title={recipe.title}
      action={
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/recipes/${recipe.id}/edit`}
            className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold"
          >
            {dictionary.editRecipe}
          </Link>
          {recipe.source_url ? (
            <a
              href={recipe.source_url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-4 py-2 text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
            >
              {dictionary.openSource}
            </a>
          ) : null}
        </div>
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
        {resolvedSearchParams.error ? (
          <p className="rounded-2xl bg-[var(--danger)]/8 px-4 py-3 text-sm text-[color:var(--danger)]">
            {resolvedSearchParams.error}
          </p>
        ) : null}
        <RecipeDetail recipe={recipe} locale={locale} dictionary={dictionary} />
        <div className="flex justify-end">
          <ConfirmDeleteDialog
            title={dictionary.confirmDeleteTitle}
            body={dictionary.confirmDeleteBody}
            cancelLabel={dictionary.cancel}
            confirmLabel={dictionary.confirmDelete}
            onConfirm={deleteAction}
          />
        </div>
      </div>
    </AppShell>
  );
}
