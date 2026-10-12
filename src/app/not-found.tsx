
import { cookies } from 'next/headers';
import Link from 'next/link';

import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/header/HeaderWrapper';
import { getDictionary, type Locale } from '@/lib/i18n';

export default async function NotFound() {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  return (
    <main className="relative min-h-screen w-screen overflow-hidden">
      <div className="relative z-10">
        <Header language={locale} dictionary={dictionary} />
        <section className="flex min-h-screen min-w-full flex-col items-center justify-center px-6 pb-24 pt-32 text-center">
          <span className="select-none text-8xl font-black tracking-tighter text-zinc-300 dark:text-zinc-800 sm:text-9xl">
            404
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            {dictionary.notFound.title}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-base">
            {dictionary.notFound.description}
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
          >
            {dictionary.notFound.backHome}
          </Link>
        </section>
        <Footer language={locale} dictionary={dictionary} />
      </div>
    </main>
  );
}