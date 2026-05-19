"use client";

import { useActionState } from "react";
import type { RecipeFormValues } from "@/lib/types";
import type { Dictionary } from "@/lib/dictionaries";
import type { RecipeFormState } from "@/app/recipes/new/actions";

type RecipeFormProps = {
  dictionary: Dictionary;
  defaultValues?: Partial<RecipeFormValues>;
  action: (state: RecipeFormState, formData: FormData) => Promise<RecipeFormState>;
};

const initialState: RecipeFormState = {
  error: null,
};

export function RecipeForm({ dictionary, defaultValues, action }: RecipeFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5 rounded-[30px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_16px_50px_rgba(60,35,15,0.08)] sm:p-7">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-[color:var(--foreground)]" htmlFor="title">
          {dictionary.title}
        </label>
        <input
          id="title"
          name="title"
          defaultValue={defaultValues?.title ?? ""}
          className="w-full rounded-2xl border border-[var(--border)] bg-[#fffdf9] px-4 py-3 outline-none transition focus:border-[var(--primary)]"
        />
        {state.fieldErrors?.title ? <p className="text-sm text-[color:var(--danger)]">{state.fieldErrors.title}</p> : null}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-[color:var(--foreground)]" htmlFor="source_url">
          {dictionary.sourceUrl}
        </label>
        <input
          id="source_url"
          name="source_url"
          defaultValue={defaultValues?.source_url ?? ""}
          className="w-full rounded-2xl border border-[var(--border)] bg-[#fffdf9] px-4 py-3 outline-none transition focus:border-[var(--primary)]"
        />
        {state.fieldErrors?.source_url ? (
          <p className="text-sm text-[color:var(--danger)]">{state.fieldErrors.source_url}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-[color:var(--foreground)]" htmlFor="note">
          {dictionary.note}
        </label>
        <textarea
          id="note"
          name="note"
          rows={9}
          defaultValue={defaultValues?.note ?? ""}
          placeholder={dictionary.noteHint}
          className="w-full rounded-2xl border border-[var(--border)] bg-[#fffdf9] px-4 py-3 outline-none transition focus:border-[var(--primary)]"
        />
        {state.fieldErrors?.note ? <p className="text-sm text-[color:var(--danger)]">{state.fieldErrors.note}</p> : null}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-[color:var(--foreground)]" htmlFor="tags">
          {dictionary.tags}
        </label>
        <input
          id="tags"
          name="tags"
          defaultValue={defaultValues?.tags ?? ""}
          placeholder={dictionary.tagsHint}
          className="w-full rounded-2xl border border-[var(--border)] bg-[#fffdf9] px-4 py-3 outline-none transition focus:border-[var(--primary)]"
        />
      </div>
      {state.error ? (
        <p className="rounded-2xl bg-[var(--danger)]/8 px-4 py-3 text-sm text-[color:var(--danger)]">{state.error}</p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60"
        style={{ backgroundColor: "var(--primary)", color: "#fff" }}
      >
        {dictionary.save}
      </button>
    </form>
  );
}
