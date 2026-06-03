export function Footer({ t }: { t: (key: string) => string }) {
  return (
    <footer className="border-t border-gray-200 dark:border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              FoxMask
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-500">
              {t("footer.tagline")}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:zenolam.io@gmail.com"
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {t("footer.contact")}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-600">
            {t("footer.copyright").replace("{year}", new Date().getFullYear().toString())}
          </p>
        </div>
      </div>
    </footer>
  );
}
