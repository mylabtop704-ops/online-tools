import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

function ContactHeading() {
  const t = useTranslations("pages");

  return <h1>{t("contact")}</h1>;
}

export default async function ContactPage({ params }: Props) {
  // Next 16 exposes dynamic route parameters as a Promise.
  const { locale } = await params;
  // Set the active locale before rendering localized content.
  setRequestLocale(locale);

  return <ContactHeading />;
}
