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
        className={`absolute left-1/2 top-full z-50 mt-2 flex min-w-full -translate-x-1/2 flex-col gap-1 transition-all duration-300 ${
          open
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        {languages.map((language) => (
          <button
            key={language.value}
            type="button"
            onClick={() => handleSelect(language.value)}
            className="header-button flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-full px-3 font-medium tracking-wide transition-all"
          >
            <span>{language.value}</span>

            {value === language.value && (
              <Check size={13} strokeWidth={2} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DropdownLanguage;