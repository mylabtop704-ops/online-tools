"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  Link,
  usePathname,
} from "@/i18n/navigation";

export function Header() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("navigation");
  const tSite = useTranslations('site');

  // Keep the current route when switching between the two configured locales.
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-10 py-7">
        <Link href='/' className="text-2xl font-extrabold">
          {tSite('name')}
        </Link>
        <nav className="flex items-center gap-8 ">
          <Link href="/" className="font-semibold hover:text-coral">{t("home")}</Link>
          <Link href="/tools" className="font-semibold hover:text-coral">{t("tools")}</Link>
          <Link href="/pricing" className="font-semibold hover:text-coral">{t("pricing")}</Link>
          <Link href="/blog" className="font-semibold hover:text-coral">{t("blog")}</Link>
          <Link href="/about" className="font-semibold hover:text-coral">{t("about")}</Link>
          <Link href="/contact" className="font-semibold hover:text-coral">{t("contact")}</Link>
          <Link href={pathname} locale={nextLocale} className="font-semibold hover:text-coral">
            {t("switchLanguage")}
          </Link>
        </nav>
      </div>

    </header>
  );
}
