'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

import { getPreviews, type PreviewItem } from '@/constants/previews';
import type { getDictionary } from '@/lib/i18n';
import Preview from './../Previews';

type Dictionary = ReturnType<typeof getDictionary>;

interface MenuProps {
  variant: 'mobile' | 'desktop';
  open?: boolean;
  onClose?: () => void;
  dictionary: Dictionary;
}

export function Menu({ variant, open = false, onClose, dictionary }: MenuProps) {
  const pathname = usePathname();
  const [activePreview, setActivePreview] = useState<PreviewItem | null>(null);
  const menuItems = getPreviews(dictionary).filter(
    (item) => item.href !== '/Curriculo-Atualizado.pdf',
  );

  useEffect(() => {
    if (variant === 'mobile' && open) {
      setActivePreview(null);
    }
  }, [variant, open]);

  if (variant === 'desktop') {
    return (
      <nav className="flex items-center gap-1.5 lg:gap-5">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.href;

          return (
            <div
              key={item.href}
              className="relative flex items-center gap-1.5 lg:gap-2"
              onMouseEnter={() => setActivePreview(item)}
              onMouseLeave={() => setActivePreview(null)}
            >
              <Link
                href={item.href}
                className={`links-menu text-lg font-semibold transition-colors ${isActive ? 'text-zinc-400 dark:text-lime-400' : ''
                  }`}
              >
                {item.label}
              </Link>

              {index < menuItems.length - 1 && (
                <span className="text-zinc-500 dark:text-zinc-200" aria-hidden="true">
                  |
                </span>
              )}

              <Preview
                item={item}
                active={activePreview?.href === item.href}
                variant="desktop"
              />
            </div>
          );
        })}
      </nav>
    );
  }

  return (
    <div
      className={`menu-theme fixed inset-0 z-40 flex h-dvh w-full origin-top-right flex-col px-2 pt-2 transition-all duration-500 ${open ? 'visible scale-100 opacity-100' : 'invisible scale-0 opacity-0'
        }`}
    >
      <div className="flex min-h-0 flex-1 flex-col justify-center">
        <nav>
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const isActive = pathname === item.href;
              const isPreviewActive = activePreview?.href === item.href;

              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setActivePreview(item)}
                  onMouseLeave={() => setActivePreview(null)}
                  onTouchStart={() => setActivePreview(item)}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`links-menu group flex items-baseline gap-4 transition-opacity ${isActive ? 'text-zinc-400 dark:text-lime-400' : ''
                      }`}
                  >
                    <span className="font-medium">0{index + 1}</span>
                    <span className="text-5xl font-semibold tracking-[-0.05em]">
                      {item.label}
                    </span>
                  </Link>

                  <Preview
                    item={item}
                    active={isPreviewActive && open}
                    variant="mobile"
                  />
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Menu;