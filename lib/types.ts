export type Recipe = {
  id: string;
  title: string;
  source_url: string | null;
  note: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
};

export type RecipeFormValues = {
  title: string;
  source_url: string;
  note: string;
  tags: string;
};

export type RecipeFilters = {
  page: number;
  q: string;
  tag: string;
};

export type PaginatedRecipes = {
  items: Recipe[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
};

export type Locale = "en" | "vi";
