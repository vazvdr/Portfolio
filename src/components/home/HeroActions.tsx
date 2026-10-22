'use client';

import { useState } from 'react';

import Preview from '@/components/shared/Previews';
import { getPreviews, type PreviewItem } from '@/constants/previews';
import type { getDictionary } from '@/lib/i18n';

interface HeroActionsProps {
  dictionary: ReturnType<typeof getDictionary>;
}

export default function HeroActions({ dictionary }: HeroActionsProps) {
  const [activePreview, setActivePreview] = useState<PreviewItem | null>(null);
  const previews = getPreviews(dictionary);
  const projectsItem = previews.find((item) => item.href === '/projects');
  const resumeItem = previews.find((item) => item.href === '/Curriculo-Atualizado.pdf');

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      {projectsItem && (
        <div
          className="relative"
          onMouseEnter={() => setActivePreview(projectsItem)}
          onMouseLeave={() => setActivePreview(null)}
        >
          <a
            href={projectsItem.href}
            className="home-action-button rounded-full border px-6 py-3 font-medium uppercase tracking-[0.12em] transition-all hover:scale-105"
          >
            {dictionary.hero.projects}
          </a>
          <div className="hidden md:block">
            <Preview item={projectsItem} active={activePreview?.href === projectsItem.href} variant="desktop" />
          </div>
        </div>
      )}

      {resumeItem && (
        <div
          className="relative"
          onMouseEnter={() => setActivePreview(resumeItem)}
          onMouseLeave={() => setActivePreview(null)}
        >
          <a
            href={resumeItem.href}
            target="_blank"
            rel="noopener noreferrer"
            className="home-action-button rounded-full border px-6 py-3 font-medium uppercase tracking-[0.12em] transition-all hover:scale-105"
          >
            {dictionary.hero.resume}
          </a>
          <div className="hidden md:block">
            <Preview item={resumeItem} active={activePreview?.href === resumeItem.href} variant="desktop" />
          </div>
        </div>
      )}
    </div>
  );
}