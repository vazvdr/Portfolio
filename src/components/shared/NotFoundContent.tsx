
'use client';

import Link from 'next/link';

import Header from '@/components/shared/header/HeaderWrapper';
import Footer from '@/components/shared/Footer';
import type { getDictionary, Locale } from '@/lib/i18n';

type Dictionary = ReturnType<typeof getDictionary>;

interface NotFoundContentProps {
  dictionary: Dictionary;
  locale: Locale;
}

export default function NotFoundContent({ dictionary, locale }: NotFoundContentProps) {
  return (
    <>
      <Header language={locale} dictionary={dictionary} />
      <main className="flex min-h-screen flex-col items-center justify-center px-6 pb-24 pt-32 text-center">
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
      </main>
      <Footer language={locale} dictionary={dictionary} />
    </>
  );
}