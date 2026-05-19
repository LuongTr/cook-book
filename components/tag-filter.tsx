import { buildSearchParams, cn } from "@/lib/utils";

type TagFilterProps = {
  tags: string[];
  activeTag: string;
  allLabel: string;
  baseQuery?: string;
};

export function TagFilter({ tags, activeTag, allLabel, baseQuery = "" }: TagFilterProps) {
  const items = [{ value: "", label: allLabel }, ...tags.map((tag) => ({ value: tag, label: tag }))];

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {items.map((item) => {
        const href = `/recipes${buildSearchParams({
          q: baseQuery || undefined,
          tag: item.value || undefined,
        })}`;

        return (
          <a
            key={item.label}
            href={href}
            className={cn(
              "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition",
              activeTag === item.value
                ? "border-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--card)] text-[color:var(--foreground)]",
            )}
            style={
              activeTag === item.value
                ? {
                    backgroundColor: "var(--accent)",
                    color: "#fff",
                  }
                : undefined
            }
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
}
