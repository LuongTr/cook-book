import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { formatLocalDate } from "@/lib/utils";

type RecipeCardProps = {
  recipe: Recipe;
  locale: string;
};

export function RecipeCard({ recipe, locale }: RecipeCardProps) {
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group rounded-[26px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_10px_35px_rgba(58,35,20,0.06)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]"
    >
      <div className="space-y-3">
        <div className="space-y-1">
          <h2 className="line-clamp-2 text-lg font-semibold text-[color:var(--foreground)]">{recipe.title}</h2>
          {recipe.source_url ? (
            <p className="truncate text-sm text-[color:var(--muted-foreground)]">{recipe.source_url}</p>
          ) : null}
        </div>
        {recipe.note ? (
          <p className="line-clamp-3 whitespace-pre-line text-sm leading-6 text-[color:var(--foreground)]/90">
            {recipe.note}
          </p>
        ) : null}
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
        <p className="text-xs text-[color:var(--muted-foreground)]">{formatLocalDate(recipe.created_at, locale)}</p>
      </div>
    </Link>
  );
}
