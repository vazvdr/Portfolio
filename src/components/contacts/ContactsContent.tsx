 'use client';

import { useState } from 'react';
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

import { getSocialPreviews, type PreviewItem } from '@/constants/previews';
import Preview from '@/components/shared/Previews';

import ContactCard from './ContactCard';

interface Contact {
  name: string;
  description: string;
  href: string;
  type: 'linkedin' | 'github' | 'instagram' | 'whatsapp';
}

interface ContactsContentProps {
  contacts: Contact[];
}

const contactIcons = {
  linkedin: FaLinkedin,
  github: FaGithub,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
};

export default function ContactsContent({ contacts }: ContactsContentProps) {
  const [activePreview, setActivePreview] = useState<PreviewItem | null>(null);
  const previews = getSocialPreviews();

  return (
    <div className="content-background mx-auto grid w-full max-w-4xl grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
      {contacts.map((contact, index) => {
        const IconComponent = contactIcons[contact.type];
        const item = previews.find((preview) => preview.href === contact.href);

        return (
          <div
            key={contact.name}
            className="relative"
            onMouseEnter={() => item && setActivePreview(item)}
            onMouseLeave={() => setActivePreview(null)}
          >
            <ContactCard
              number={String(index + 1).padStart(2, '0')}
              name={contact.name}
              description={contact.description}
              href={contact.href}
              icon={<IconComponent className="h-[42px] w-[42px]" aria-hidden="true" />}
            />

            {item && (
              <Preview
                item={item}
                active={activePreview?.href === item.href}
                variant="desktop"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}