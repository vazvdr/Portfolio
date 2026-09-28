import type { getDictionary, Locale } from '@/lib/i18n';

type Dictionary = ReturnType<typeof getDictionary>;

interface FooterProps {
  language: Locale;
  dictionary: Dictionary;
}

export function Footer({ language, dictionary }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 flex min-w-screen justify-center px-3 py-3 border-t border-zinc-200 dark:border-zinc-800">
      <div className="pt-3 pb-3 text-center font-medium uppercase tracking-[0.12em]">
        © {currentYear} Vanderson Azevedo
      </div>
    </footer>
  );
}

export default Footer;