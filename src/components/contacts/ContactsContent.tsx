import {
  siGithub,
  siInstagram,
  siLinkerd,
  siWhatsapp,
} from 'simple-icons';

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
  linkedin: siLinkerd,
  github: siGithub,
  instagram: siInstagram,
  whatsapp: siWhatsapp,
};

export default function ContactsContent({
  contacts,
}: ContactsContentProps) {
  return (
    <div className="content-background mx-auto grid w-full max-w-4xl grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
      {contacts.map((contact, index) => {
        const icon = contactIcons[contact.type];

        return (
          <ContactCard
            key={contact.name}
            number={String(index + 1).padStart(2, '0')}
            name={contact.name}
            description={contact.description}
            href={contact.href}
            icon={
              <svg
                viewBox="0 0 24 24"
                className="h-[22px] w-[22px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={icon.path} />
              </svg>
            }
          />
        );
      })}
    </div>
  );
}