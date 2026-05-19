"use client";

import { useRouter } from "next/navigation";
import { localeCookieName } from "@/lib/constants";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

type LocaleSwitcherProps = {
  locale: Locale;
};

export function LocaleSwitcher({ locale }: LocaleSwitcherProps) {
  const router = useRouter();

  const setLocale = (nextLocale: Locale) => {
    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  return (
    <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--card)] p-1">
      {(["en", "vi"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLocale(item)}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold uppercase transition",
            locale === item ? "" : "text-[color:var(--muted-foreground)]",
          )}
          style={
            locale === item
              ? {
                  backgroundColor: "var(--accent)",
                  color: "#fff",
                }
              : undefined
          }
        >
          {item}
        </button>
      ))}
    </div>
  );
}
