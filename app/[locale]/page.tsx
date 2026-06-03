import { createT, type Locale, locales } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Showcase } from "@/components/Showcase";
import { HowItWorks } from "@/components/HowItWorks";
import { Runtimes } from "@/components/Runtimes";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = createT(locale as Locale);

  return (
    <>
      <Header />
      <main>
        <Hero t={t} />
        <Features t={t} />
        <Showcase t={t} />
        <HowItWorks t={t} />
        <Runtimes t={t} />
        <CTA t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
