import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("pages");

  return <h1>{t("notFound")}</h1>;
}
