import type { Metadata } from 'next';
import { Comic_Neue } from 'next/font/google';

import InitialLoading from '@/components/shared/InitialLoading';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${comicNeue.variable} h-full antialiased`}
    >
      <body className="min-w-screen">
        <ThemeProvider>
          <InitialLoading />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}