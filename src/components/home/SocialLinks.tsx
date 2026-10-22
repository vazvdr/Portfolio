'use client';

import { useState } from 'react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

import Preview from '@/components/shared/Previews';
import { getSocialPreviews, type PreviewItem } from '@/constants/previews';

export default function SocialLinks() {
  const [activePreview, setActivePreview] = useState<PreviewItem | null>(null);
  const previews = getSocialPreviews();

  const socialLinks = [
    { href: 'https://www.linkedin.com/in/vanderson-de-azevedo/', label: 'LinkedIn', Icon: FaLinkedin, className: 'hover:text-blue-500' },
    { href: 'https://github.com/vazvdr', label: 'GitHub', Icon: FaGithub, className: 'hover:text-zinc-600' },
    { href: 'https://www.instagram.com/vanderson.tech', label: 'Instagram', Icon: FaInstagram, className: 'hover:text-red-400' },
  ];

  return (
    <div className="mt-8 flex items-center gap-5">
      {socialLinks.map(({ href, label, Icon, className }) => {
        const item = previews.find((preview) => preview.href === href);

        return (
          <div
            key={href}
            className="relative"
            onMouseEnter={() => item && setActivePreview(item)}
            onMouseLeave={() => setActivePreview(null)}
          >
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="transition-all hover:scale-110">
              <Icon size={36} aria-hidden="true" className={className} />
            </a>

            {item && (
              <div className="hidden md:block">
                <Preview
                  item={item}
                  active={activePreview?.href === item.href}
                  variant="desktop"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}