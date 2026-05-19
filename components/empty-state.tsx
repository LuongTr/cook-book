import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
};

export function EmptyState({ title, description, actionLabel }: EmptyStateProps) {
  return (
    <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center">
      <div className="mx-auto max-w-md space-y-3">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm leading-6 text-[color:var(--muted-foreground)]">{description}</p>
        <Link
          href="/recipes/new"
          className="inline-flex rounded-full px-5 py-3 text-sm font-semibold"
          style={{ backgroundColor: "var(--primary)", color: "#fff" }}
        >
          {actionLabel}
        </Link>
      </div>
    </div>
  );
}
