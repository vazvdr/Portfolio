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

export function DropdownLanguage({
  value = 'PT',
}: DropdownLanguageProps) {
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
        className={`header-button bg-white absolute top-1/2 right-full mr-2 flex -translate-y-1/2 items-center gap-1 rounded-full p-1 shadow-lg transition-all duration-300 ${
          open
            ? 'visible translate-x-0 opacity-100'
            : 'invisible translate-x-2 opacity-0'
        }`}
      >
        {languages.map((language) => (
          <button
            key={language.value}
            type="button"
            onClick={() => handleSelect(language.value)}
            className="flex h-8 cursor-pointer content-background items-center gap-1.5 rounded-full px-3 font-medium tracking-wide transition-all"
          >
            {language.value}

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