import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

function ToolHeading({ slug }: { slug: string }) {
  const t = useTranslations("pages");

  return <h1>{t("toolDetail", { slug })}</h1>;
}

export default async function ToolPage({ params }: Props) {
  // Next 16 exposes dynamic route parameters as a Promise.
  const { locale, slug } = await params;
  // Set the active locale before rendering localized content.
  setRequestLocale(locale);

  return <ToolHeading slug={slug} />;
}
