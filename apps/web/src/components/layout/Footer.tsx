import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer>
      <nav>
        <Link href="/privacy">{t("privacy")}</Link>
        <Link href="/terms">{t("terms")}</Link>
        <Link href="/cookies">{t("cookies")}</Link>
        <Link href="/contact">{t("contact")}</Link>
      </nav>
    </footer>
  );
}
