'use client';

import Image from 'next/image';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

import punkImage from '@/assets/punk.webp';
import type { getDictionary, Locale } from '@/lib/i18n';
import { DropdownLanguage } from '../DropdownLanguage';
import { Menu } from '../menu/Menu';

type Dictionary = ReturnType<typeof getDictionary>;

interface HeaderDesktopProps {
  language: Locale;
  dictionary: Dictionary;
}

export function HeaderDesktop({
  language,
  dictionary,
}: HeaderDesktopProps) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="fixed left-0 top-0 z-50 hidden w-full md:block">
      <div className="flex h-20 w-full items-center justify-between px-10 lg:px-14">
        <a
          href="/"
          className="transition-opacity hover:opacity-60"
          aria-label="Home"
        >
          <Image
            src={punkImage}
            alt="Vanderson"
            width={44}
            height={44}
            className="h-14 w-14 rounded-full object-cover"
            priority
          />
        </a>

        <div className="flex items-center gap-3 lg:gap-4">
          <div className="header-glass rounded-full">
            <DropdownLanguage value={language} />
          </div>

          <div className="header-glass rounded-full px-4 py-2">
            <Menu
              variant="desktop"
              dictionary={dictionary}
            />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="header-button header-glass group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all"
            aria-label="Alternar tema"
          >
            {!mounted ? (
              <span className="h-[17px] w-[17px]" />
            ) : theme === 'dark' ? (
              <Sun
                size={17}
                strokeWidth={1.5}
                className="header-theme-sun transition-transform duration-300 group-hover:rotate-45"
              />
            ) : (
              <Moon
                size={17}
                strokeWidth={1.5}
                className="header-theme-moon transition-transform duration-300 group-hover:-rotate-12"
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default HeaderDesktop;