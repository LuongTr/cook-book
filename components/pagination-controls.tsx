import { buildSearchParams } from "@/lib/utils";

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
  q: string;
  tag: string;
};

export function PaginationControls({
  currentPage,
  totalPages,
  previousLabel,
  nextLabel,
  pageLabel,
  q,
  tag,
}: PaginationControlsProps) {
  const prevHref = `/recipes${buildSearchParams({
    q: q || undefined,
    tag: tag || undefined,
    page: currentPage - 1,
  })}`;
  const nextHref = `/recipes${buildSearchParams({
    q: q || undefined,
    tag: tag || undefined,
    page: currentPage + 1,
  })}`;

  return (
    <div className="flex items-center justify-between gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--card)] px-4 py-3">
      <a
        href={currentPage > 1 ? prevHref : "#"}
        aria-disabled={currentPage <= 1}
        className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[color:var(--foreground)] aria-disabled:pointer-events-none aria-disabled:opacity-40"
      >
        {previousLabel}
      </a>
      <p className="text-sm text-[color:var(--muted-foreground)]">
        {pageLabel.replace("{page}", String(currentPage)).replace("{total}", String(totalPages))}
      </p>
      <a
        href={currentPage < totalPages ? nextHref : "#"}
        aria-disabled={currentPage >= totalPages}
        className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[color:var(--foreground)] aria-disabled:pointer-events-none aria-disabled:opacity-40"
      >
        {nextLabel}
      </a>
    </div>
  );
}
