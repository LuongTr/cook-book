import type { Recipe, PaginatedRecipes, RecipeFilters } from "@/lib/types";
import { clampPage } from "@/lib/utils";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const PAGE_SIZE = 20;

function applyListFilters(
  query: any,
  filters: Pick<RecipeFilters, "q" | "tag">,
) {
  let nextQuery = query;
  if (filters.q) {
    const safeTerm = filters.q.replace(/[%_,]/g, " ");
    nextQuery = nextQuery.or(`title.ilike.%${safeTerm}%,note.ilike.%${safeTerm}%`);
  }

  if (filters.tag) {
    nextQuery = nextQuery.contains("tags", [filters.tag]);
  }

  return nextQuery;
}

export async function listRecipes(filters: RecipeFilters): Promise<PaginatedRecipes> {
  const supabase = getSupabaseServerClient();
  const page = clampPage(filters.page);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let dataQuery: any = supabase
    .from("recipes")
    .select("*")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, to);

  dataQuery = applyListFilters(dataQuery, filters);

  const countQuery: any = applyListFilters(
    supabase.from("recipes").select("*", { count: "exact", head: true }),
    filters,
  );

  const [{ data, error }, { count, error: countError }] = await Promise.all([dataQuery, countQuery]);

  if (error) {
    throw error;
  }

  if (countError) {
    throw countError;
  }

  const totalCount = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return {
    items: (data as Recipe[]) ?? [],
    totalCount,
    currentPage: page,
    pageSize: PAGE_SIZE,
    totalPages,
  };
}

export async function getRecipeById(id: string) {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("recipes").select("*").eq("id", id).maybeSingle();

  if (error) {
    throw error;
  }

  return data as Recipe | null;
}

export async function createRecipe(input: {
  title: string;
  source_url: string;
  note: string;
  tagsArray: string[];
}) {
  const supabase = getSupabaseServerClient();
  const { data, error } = await (supabase as any)
    .from("recipes")
    .insert({
      title: input.title,
      source_url: input.source_url || null,
      note: input.note || null,
      tags: input.tagsArray,
    })
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data as Recipe;
}

export async function updateRecipe(
  id: string,
  input: {
    title: string;
    source_url: string;
    note: string;
    tagsArray: string[];
  },
) {
  const supabase = getSupabaseServerClient();
  const { data, error } = await (supabase as any)
    .from("recipes")
    .update({
      title: input.title,
      source_url: input.source_url || null,
      note: input.note || null,
      tags: input.tagsArray,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return data as Recipe;
}

export async function deleteRecipe(id: string) {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("recipes").delete().eq("id", id);

  if (error) {
    throw error;
  }
}

export async function getDistinctTags() {
  const supabase = getSupabaseServerClient();
  const { data, error } = await (supabase as any).rpc("distinct_recipe_tags");

  if (error) {
    throw error;
  }

  return ((data ?? []) as Array<{ tag: string | null }>)
    .map((item) => item.tag)
    .filter(Boolean) as string[];
}
