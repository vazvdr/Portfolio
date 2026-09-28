'use client';

import Image from 'next/image';
import { Menu as MenuIcon, Moon, Sun, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

import punkImage from '@/assets/punk.webp';
import type { getDictionary, Locale } from '@/lib/i18n';
import { DropdownLanguage } from './DropdownLanguage';
import { Menu } from './Menu';

type Dictionary = ReturnType<typeof getDictionary>;

interface HeaderProps {
  language: Locale;
  dictionary: Dictionary;
}

export function Header({ language, dictionary }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <div className="relative flex h-20 w-full items-center justify-between px-6 md:px-10 lg:px-14">
        <a
          href="/"
          className="relative z-10 transition-opacity hover:opacity-60"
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

        <div className="relative z-10 flex items-center gap-2 md:gap-3">
          <DropdownLanguage value={language} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="header-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={19} strokeWidth={1.5} />
            ) : (
              <MenuIcon size={19} strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="header-button group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all"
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
        <Menu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          dictionary={dictionary}
        />
      </div>
    </header>
  );
}

export default Header;