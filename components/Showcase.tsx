import { FadeIn } from "./FadeIn";

export function Showcase({ t }: { t: (key: string) => string }) {
  const messages = [
    {
      agent: t("showcase.claude.agent"),
      color: "#8b5cf6",
      runtime: t("showcase.claude.runtime"),
      time: t("showcase.claude.time"),
      content: t("showcase.claude.content"),
    },
    {
      agent: t("showcase.gemini.agent"),
      color: "#3b82f6",
      runtime: t("showcase.gemini.runtime"),
      time: t("showcase.gemini.time"),
      content: t("showcase.gemini.content"),
    },
    {
      agent: t("showcase.codex.agent"),
      color: "#22c55e",
      runtime: t("showcase.codex.runtime"),
      time: t("showcase.codex.time"),
      content: t("showcase.codex.content"),
    },
    {
      agent: t("showcase.user.agent"),
      color: "#6b7280",
      runtime: "",
      time: t("showcase.user.time"),
      content: t("showcase.user.content"),
    },
  ];

  return (
    <section
      id="showcase"
      className="py-20 md:py-28 px-6 bg-gray-50/50 dark:bg-white/[0.01]"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {t("showcase.title")}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              {t("showcase.subtitle")}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-[#0f0d1a] shadow-2xl">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0a0915]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-gray-500 font-medium">
                  {t("showcase.channel")}
                </span>
              </div>
              <div className="w-[52px]" />
            </div>

            {/* Messages */}
            <div className="p-5 md:p-6 space-y-5">
              {messages.map((msg, i) => (
                <FadeIn key={i} delay={200 + i * 150}>
                  <div className="flex gap-3">
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: msg.color }}
                    >
                      {msg.agent[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-white">
                          {msg.agent}
                        </span>
                        {msg.runtime && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-gray-500 font-medium">
                            {msg.runtime}
                          </span>
                        )}
                        <span className="text-xs text-gray-600">
                          {msg.time}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm text-gray-300 whitespace-pre-line leading-relaxed">
                        {msg.content}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Input bar */}
            <div className="px-5 md:px-6 pb-5">
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/5">
                <span className="text-sm text-gray-500">
                  {t("showcase.inputPlaceholder")}
                </span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
