import { FadeIn } from "./FadeIn";
import { ProductMockup } from "./ProductMockup";
import { Download } from "lucide-react";

export function Hero({ t }: { t: (key: string) => string }) {
  return (
    <section className="pt-32 md:pt-40 pb-8 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white leading-[1.08]">
            {t("hero.title")}
          </h1>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {t("hero.description")}
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://github.com/foxmask/foxmask/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-colors text-base text-center inline-flex items-center justify-center gap-2"
            >
              <Download size={18} />
              {t("hero.ctaPrimary")}
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-base text-center"
            >
              {t("hero.ctaSecondary")}
            </a>
          </div>
        </FadeIn>
      </div>

      <div className="max-w-5xl mx-auto mt-16">
        <ProductMockup />
      </div>
    </section>
  );
}
