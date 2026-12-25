import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

function ToolsHeading() {
  const t = useTranslations("pages");

  return <h1>{t("tools")}</h1>;
}

export default async function ToolsPage({ params }: Props) {
  // The page awaits route params; keep the translation hook in a synchronous component.
  const { locale } = await params;
  // Set the active locale before rendering localized content.
  setRequestLocale(locale);

  return <ToolsHeading />;
}
