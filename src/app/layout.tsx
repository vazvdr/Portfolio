import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Comic_Neue } from 'next/font/google';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import MusicPlayer from '@/components/shared/header/MusicPlayer';
import Header from '@/components/shared/header/HeaderWrapper';
import Footer from '@/components/shared/Footer';
import { getDictionary, type Locale } from '@/lib/i18n';
import './globals.css';

const comicNeue = Comic_Neue({
  variable: '--font-comic-neue',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Vanderson Dev',
  description: 'Punk developer',
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const locale: Locale = cookieStore.get('locale')?.value === 'EN' ? 'EN' : 'PT';
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale === 'EN' ? 'en' : 'pt-BR'} suppressHydrationWarning className={`${comicNeue.variable} h-full antialiased`}>
      <body className="min-w-screen min-h-screen">
        <ThemeProvider>
          <Header language={locale} dictionary={dictionary} />
          <div className="fixed right-2 top-[4.25rem] z-50 md:right-6 md:top-[5.25rem]">
            <MusicPlayer />
          </div>
          <div className="flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <Footer language={locale} dictionary={dictionary} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}