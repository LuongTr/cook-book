import { LocaleSwitcher } from "@/components/locale-switcher";
import { UnlockForm } from "@/components/unlock-form";
import { dictionaries } from "@/lib/dictionaries";
import { getLocale } from "@/lib/locale";

export default async function UnlockPage() {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-4 py-8 sm:px-6">
      <div className="grid w-full gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
        <section className="space-y-6">
          <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold text-[color:var(--muted-foreground)]">
            {dictionary.appName}
          </div>
          <div className="space-y-4">
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">{dictionary.unlockTitle}</h1>
            <p className="max-w-lg text-base leading-7 text-[color:var(--muted-foreground)]">{dictionary.unlockDescription}</p>
          </div>
          <div className="flex items-center gap-3">
            <LocaleSwitcher locale={locale} />
          </div>
        </section>
        <section className="space-y-4">
          <UnlockForm dictionary={dictionary} />
          <p className="px-2 text-sm leading-6 text-[color:var(--muted-foreground)]">{dictionary.unlockFooter}</p>
        </section>
      </div>
    </div>
  );
}
