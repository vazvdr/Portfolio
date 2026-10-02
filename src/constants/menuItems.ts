import type { getDictionary } from '@/lib/i18n';

type Dictionary = ReturnType<typeof getDictionary>;

export interface MenuItem {
  label: string;
  id: string;
  href: string;
  preview: string;
}

export function getMenuItems(
  dictionary: Dictionary,
): MenuItem[] {
  return [
    {
      label: dictionary.menu.about,
      id: 'sobre',
      href: '/about',
      preview: '/previews/about.webp',
    },
    {
      label: dictionary.menu.education,
      id: 'educacao',
      href: '/education',
      preview: '/previews/education.webp',
    },
    {
      label: dictionary.menu.work,
      id: 'trabalhos',
      href: '/works',
      preview: '/previews/works.webp',
    },
    {
      label: dictionary.menu.skills,
      id: 'habilidades',
      href: '/skills',
      preview: '/previews/skills.webp',
    },
    {
      label: dictionary.menu.projects,
      id: 'projetos',
      href: '/projects',
      preview: '/previews/projects.webp',
    },
    {
      label: dictionary.menu.contact,
      id: 'contatos',
      href: '/contacts',
      preview: '/previews/contacts.webp',
    },
  ];
}