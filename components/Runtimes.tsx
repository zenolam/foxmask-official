import { FadeIn } from "./FadeIn";
import Image from "next/image";

const runtimes = [
  { name: "Claude Code", logo: "/agent-logos/claude.svg" },
  { name: "Codex", logo: "/agent-logos/codex.svg" },
  { name: "Gemini CLI", logo: "/agent-logos/gemini.svg" },
  { name: "Hermes", logo: "/agent-logos/hermes.svg" },
  { name: "OpenCode", logo: "/agent-logos/opencode.svg" },
  { name: "OpenClaw", logo: "/agent-logos/openclaw.svg" },
];

export function Runtimes({ t }: { t: (key: string) => string }) {
  return (
    <section
      id="runtimes"
      className="py-20 md:py-28 px-6 bg-gray-50/50 dark:bg-white/[0.01]"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {t("runtimesSection.title")}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
              {t("runtimesSection.subtitle")}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {runtimes.map((rt) => (
              <div
                key={rt.name}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-200/80 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/10 transition-colors"
              >
                <Image
                  src={rt.logo}
                  alt={`${rt.name} logo`}
                  width={40}
                  height={40}
                  className="dark:invert"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                  {rt.name}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
