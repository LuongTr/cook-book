import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { LockButton } from "@/components/lock-button";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/types";

type AppShellProps = {
  locale: Locale;
  dictionary: Dictionary;
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function AppShell({ locale, dictionary, title, action, children }: AppShellProps) {
  return (
    <div className="min-h-screen">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex flex-col gap-4 rounded-[28px] border border-[var(--border)] bg-[var(--card)]/95 p-4 shadow-[0_20px_60px_rgba(60,35,15,0.08)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <Link href="/recipes" className="text-lg font-semibold tracking-tight text-[color:var(--foreground)]">
              {dictionary.appName}
            </Link>
            {title ? <p className="text-sm text-[color:var(--muted-foreground)]">{title}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {action}
            <LocaleSwitcher locale={locale} />
            <LockButton label={dictionary.lockButton} />
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
