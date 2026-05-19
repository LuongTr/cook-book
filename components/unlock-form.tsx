"use client";

import { useActionState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { unlockAppAction, type UnlockState } from "@/app/unlock/actions";

const initialState: UnlockState = {
  error: null,
};

type UnlockFormProps = {
  dictionary: Dictionary;
};

export function UnlockForm({ dictionary }: UnlockFormProps) {
  const [state, formAction, isPending] = useActionState(unlockAppAction, initialState);

  return (
    <form action={formAction} className="space-y-5 rounded-[30px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_20px_60px_rgba(60,35,15,0.08)] sm:p-8">
      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-semibold text-[color:var(--foreground)]">
          {dictionary.passwordLabel}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="w-full rounded-2xl border border-[var(--border)] bg-[#fffdf9] px-4 py-3 outline-none transition focus:border-[var(--primary)]"
        />
      </div>
      {state.error ? (
        <p className="rounded-2xl bg-[var(--danger)]/8 px-4 py-3 text-sm text-[color:var(--danger)]">{state.error}</p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60"
        style={{ backgroundColor: "var(--primary)", color: "#fff" }}
      >
        {dictionary.unlockButton}
      </button>
    </form>
  );
}
