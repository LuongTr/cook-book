import type { Recipe } from "@/lib/types";
import { formatLocalDate } from "@/lib/utils";
import type { Dictionary } from "@/lib/dictionaries";

type RecipeDetailProps = {
  recipe: Recipe;
  locale: string;
  dictionary: Dictionary;
};

export function RecipeDetail({ recipe, locale, dictionary }: RecipeDetailProps) {
  return (
    <div className="space-y-6 rounded-[30px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_16px_50px_rgba(60,35,15,0.08)] sm:p-7">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{recipe.title}</h1>
        {recipe.source_url ? (
          <a
            href={recipe.source_url}
            target="_blank"
            rel="noreferrer"
            className="break-all text-sm text-[color:var(--primary)] underline-offset-4 hover:underline"
          >
            {recipe.source_url}
          </a>
        ) : (
          <p className="text-sm text-[color:var(--muted-foreground)]">—</p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {recipe.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[var(--muted)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[color:var(--muted-foreground)]"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="grid gap-4 rounded-[24px] bg-[var(--muted)]/45 p-4 text-sm text-[var(--muted-foreground)] sm:grid-cols-2">
        <p>
          <span className="font-semibold text-[color:var(--foreground)]">{dictionary.createdAt}: </span>
          {formatLocalDate(recipe.created_at, locale)}
        </p>
        <p>
          <span className="font-semibold text-[color:var(--foreground)]">{dictionary.updatedAt}: </span>
          {formatLocalDate(recipe.updated_at, locale)}
        </p>
      </div>
      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
          {dictionary.note}
        </h2>
        <div className="min-h-40 rounded-[24px] border border-[var(--border)] bg-[#fffdf9] p-4">
          <p className="whitespace-pre-line leading-7 text-[color:var(--foreground)]/90">
            {recipe.note || "—"}
          </p>
        </div>
      </section>
    </div>
  );
}
