import { FadeIn } from "./FadeIn";

export function CTA({ t }: { t: (key: string) => string }) {
  return (
    <section id="get-started" className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            {t("cta.title")}
          </h2>
        </FadeIn>
        <FadeIn delay={100}>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            {t("cta.description")}
          </p>
        </FadeIn>
        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 transition-colors text-base text-center"
            >
              {t("cta.primary")}
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-base text-center"
            >
              {t("cta.secondary")}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
