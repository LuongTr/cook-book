"use client";

import { useState, useTransition } from "react";

type ConfirmDeleteDialogProps = {
  title: string;
  body: string;
  cancelLabel: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
};

export function ConfirmDeleteDialog({
  title,
  body,
  cancelLabel,
  confirmLabel,
  onConfirm,
}: ConfirmDeleteDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () => {
    startTransition(async () => {
      await onConfirm();
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-[var(--danger)]/35 bg-[var(--danger)]/8 px-4 py-3 text-sm font-semibold text-[color:var(--danger)]"
      >
        {confirmLabel}
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 p-4 sm:items-center">
          <div className="w-full max-w-sm rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.18)]">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="text-sm leading-6 text-[color:var(--muted-foreground)]">{body}</p>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full border border-[var(--border)] px-4 py-3 text-sm font-semibold"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleConfirm}
                className="flex-1 rounded-full bg-[var(--danger)] px-4 py-3 text-sm font-semibold text-[color:var(--danger-foreground)] disabled:opacity-60"
              >
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
