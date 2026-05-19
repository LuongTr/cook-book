import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-10">
      <div className="w-full rounded-[30px] border border-[var(--border)] bg-[var(--card)] p-8 text-center shadow-[0_20px_60px_rgba(60,35,15,0.08)]">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">404</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">Recipe not found</h1>
          <p className="text-sm leading-6 text-[color:var(--muted-foreground)]">
            The page you are looking for does not exist or the recipe was removed.
          </p>
        </div>
        <Link
          href="/recipes"
          className="mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold"
          style={{ backgroundColor: "var(--primary)", color: "#fff" }}
        >
          Back to recipes
        </Link>
      </div>
    </div>
  );
}
