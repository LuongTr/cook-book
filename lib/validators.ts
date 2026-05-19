import { z } from "zod";
import { normalizeTags, normalizeWhitespace } from "@/lib/utils";

const MAX_TITLE_LENGTH = 200;
const MAX_URL_LENGTH = 2000;
const MAX_NOTE_LENGTH = 10000;

export const unlockSchema = z.object({
  password: z.string().trim().min(1),
});

export const recipeInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "title_required")
    .max(MAX_TITLE_LENGTH, "title_too_long")
    .transform(normalizeWhitespace),
  source_url: z
    .string()
    .trim()
    .max(MAX_URL_LENGTH, "source_url_too_long")
    .optional()
    .default("")
    .transform((value) => value.trim())
    .refine((value) => value === "" || z.string().url().safeParse(value).success, "source_url_invalid"),
  note: z
    .string()
    .max(MAX_NOTE_LENGTH, "note_too_long")
    .transform((value) => value.trim())
    .optional()
    .default(""),
  tags: z.string().optional().default(""),
});

export type RecipeInput = z.infer<typeof recipeInputSchema>;

export function parseRecipeFormData(formData: FormData) {
  const parsed = recipeInputSchema.safeParse({
    title: formData.get("title"),
    source_url: formData.get("source_url"),
    note: formData.get("note"),
    tags: formData.get("tags"),
  });

  if (!parsed.success) {
    return parsed;
  }

  return {
    success: true as const,
    data: {
      ...parsed.data,
      note: parsed.data.note || "",
      tagsArray: normalizeTags(parsed.data.tags),
    },
  };
}
