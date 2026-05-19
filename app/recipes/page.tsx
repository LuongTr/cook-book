import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { PaginationControls } from "@/components/pagination-controls";
import { RecipeCard } from "@/components/recipe-card";
import { SearchBox } from "@/components/search-box";
import { TagFilter } from "@/components/tag-filter";
import { dictionaries } from "@/lib/dictionaries";
import { getLocale } from "@/lib/locale";
import { getDistinctTags, listRecipes } from "@/lib/recipes";
import { clampPage, buildSearchParams } from "@/lib/utils";

type SearchParams = Promise<{
  page?: string;
  q?: string;
  tag?: string;
}>;

export default async function RecipesPage({ searchParams }: { searchParams: SearchParams }) {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];
  const resolvedSearchParams = await searchParams;

  const q = (resolvedSearchParams.q ?? "").trim();
  const tag = (resolvedSearchParams.tag ?? "").trim().toLowerCase();
  const page = clampPage(Number(resolvedSearchParams.page ?? "1"));

  const [result, tags] = await Promise.all([
    listRecipes({ page, q, tag }),
    getDistinctTags(),
  ]);

  const hasFilters = Boolean(q || tag);
  const clearHref = `/recipes${buildSearchParams({})}`;

  return (
    <AppShell
      locale={locale}
      dictionary={dictionary}
      title={dictionary.recipes}
      action={
        <Link
          href="/recipes/new"
          className="inline-flex rounded-full px-4 py-2 text-sm font-semibold"
          style={{ backgroundColor: "var(--primary)", color: "#fff" }}
        >
          {dictionary.addRecipe}
        </Link>
      }
    >
      <div className="space-y-5">
        <form className="space-y-4 rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_10px_35px_rgba(58,35,20,0.06)]">
          {tag ? <input type="hidden" name="tag" value={tag} /> : null}
          <SearchBox
            name="q"
            placeholder={dictionary.searchPlaceholder}
            defaultValue={q}
            clearHref={hasFilters ? clearHref : undefined}
          />
        </form>
        <TagFilter tags={tags} activeTag={tag} allLabel={dictionary.allTags} baseQuery={q} />
        {result.items.length === 0 ? (
          <EmptyState
            title={dictionary.noRecipes}
            description={dictionary.noRecipesDescription}
            actionLabel={dictionary.addRecipe}
          />
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {result.items.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} locale={locale} />
              ))}
            </div>
            <PaginationControls
              currentPage={result.currentPage}
              totalPages={result.totalPages}
              previousLabel={dictionary.previous}
              nextLabel={dictionary.next}
              pageLabel={dictionary.pageOf}
              q={q}
              tag={tag}
            />
          </>
        )}
      </div>
    </AppShell>
  );
}
