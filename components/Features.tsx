import { FadeIn } from "./FadeIn";
import { MessagesSquare, Zap, Users, Layers } from "lucide-react";

export function Features({ t }: { t: (key: string) => string }) {
  const features = [
    {
      title: t("features.brainstorm.title"),
      description: t("features.brainstorm.description"),
      icon: MessagesSquare,
    },
    {
      title: t("features.execution.title"),
      description: t("features.execution.description"),
      icon: Zap,
    },
    {
      title: t("features.teammates.title"),
      description: t("features.teammates.description"),
      icon: Users,
    },
    {
      title: t("features.runtimes.title"),
      description: t("features.runtimes.description"),
      icon: Layers,
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {t("features.title")}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
              {t("features.subtitle")}
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 80}>
              <div className="group p-8 rounded-2xl border border-gray-200/80 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/10 transition-colors h-full">
                <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mb-5">
                  <feature.icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px]">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
