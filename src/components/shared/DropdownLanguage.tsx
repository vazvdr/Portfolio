'use client';

import { Check, Globe2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const languages = [
  { label: 'Português', value: 'PT' },
  { label: 'English', value: 'EN' },
] as const;

type Language = (typeof languages)[number]['value'];

interface DropdownLanguageProps {
  value?: Language;
}

export function DropdownLanguage({ value = 'PT' }: DropdownLanguageProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSelect = (language: Language) => {
    document.cookie = `locale=${language}; path=/; max-age=31536000; SameSite=Lax`;
    setOpen(false);
    router.refresh();
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="header-button flex h-10 cursor-pointer items-center gap-2 rounded-full px-3 font-medium tracking-wide transition-all"
        aria-label="Selecionar idioma"
        aria-expanded={open}
      >
        <Globe2 size={15} strokeWidth={1.5} />
        {value}
      </button>

      <div
        className={`absolute right-full top-0 z-50 mr-2 flex w-max flex-row gap-1 transition-all duration-300 md:left-1/2 md:right-auto md:top-full md:mt-2 md:mr-0 md:min-w-full md:-translate-x-1/2 md:flex-col ${
          open
            ? 'visible translate-x-0 opacity-100 md:translate-y-0'
            : 'invisible translate-x-2 opacity-0 md:-translate-y-2'
        }`}
      >
        {languages.map((language) => (
          <button
            key={language.value}
            type="button"
            onClick={() => handleSelect(language.value)}
            className="header-button flex h-10 w-auto cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 font-medium tracking-wide transition-all md:w-full md:justify-between md:gap-3"
          >
            <span>{language.value}</span>
            {value === language.value && <Check size={13} strokeWidth={2} />}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DropdownLanguage;