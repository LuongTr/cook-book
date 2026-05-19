import { lockAppAction } from "@/app/actions";

type LockButtonProps = {
  label: string;
};

export function LockButton({ label }: LockButtonProps) {
  return (
    <form action={lockAppAction}>
      <button
        type="submit"
        className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold text-[color:var(--foreground)] transition hover:border-[var(--primary)]"
      >
        {label}
      </button>
    </form>
  );
}
