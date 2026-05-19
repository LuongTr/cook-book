import { Search, X } from "lucide-react";

type SearchBoxProps = {
  name: string;
  placeholder: string;
  defaultValue: string;
  clearHref?: string;
};

export function SearchBox({ name, placeholder, defaultValue, clearHref }: SearchBoxProps) {
  return (
    <div className="flex gap-2">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[color:var(--muted-foreground)]" />
        <input
          type="search"
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] px-10 py-3 text-sm outline-none transition focus:border-[var(--primary)]"
        />
      </div>
      {clearHref ? (
        <a
          href={clearHref}
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm font-medium text-[color:var(--foreground)]"
        >
          <X className="size-4" />
        </a>
      ) : null}
    </div>
  );
}
