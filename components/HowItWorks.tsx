import { FadeIn } from "./FadeIn";

export function HowItWorks({ t }: { t: (key: string) => string }) {
  const steps = [
    {
      step: "01",
      title: t("howItWorks.step1.title"),
      description: t("howItWorks.step1.description"),
    },
    {
      step: "02",
      title: t("howItWorks.step2.title"),
      description: t("howItWorks.step2.description"),
    },
    {
      step: "03",
      title: t("howItWorks.step3.title"),
      description: t("howItWorks.step3.description"),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {t("howItWorks.title")}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
              {t("howItWorks.subtitle")}
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((item, i) => (
            <FadeIn key={item.step} delay={i * 100}>
              <div className="text-center md:text-left">
                <div className="text-5xl font-bold text-amber-100 dark:text-amber-900/50 mb-4 select-none">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
