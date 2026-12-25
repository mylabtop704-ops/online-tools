import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

function CookiesHeading() {
  const t = useTranslations("pages");

  return <h1>{t("cookies")}</h1>;
}

export default async function CookiesPage({ params }: Props) {
  // Next 16 exposes dynamic route parameters as a Promise.
  const { locale } = await params;
  // Set the active locale before rendering localized content.
  setRequestLocale(locale);

  return <CookiesHeading />;
}
