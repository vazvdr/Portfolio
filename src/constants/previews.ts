import type { getDictionary } from '@/lib/i18n';

type Dictionary = ReturnType<typeof getDictionary>;

export interface PreviewItem {
  label: string;
  href: string;
  preview: string;
}

export function getPreviews(dictionary: Dictionary): PreviewItem[] {
  return [
    { label: dictionary.menu.about, href: '/about', preview: '/previews/about.webp' },
    { label: dictionary.menu.education, href: '/education', preview: '/previews/education.webp' },
    { label: dictionary.menu.work, href: '/works', preview: '/previews/works.webp' },
    { label: dictionary.menu.skills, href: '/skills', preview: '/previews/skills.webp' },
    { label: dictionary.menu.projects, href: '/projects', preview: '/previews/projects.webp' },
    { label: dictionary.menu.contact, href: '/contacts', preview: '/previews/contacts.webp' },
    { label: dictionary.hero.resume, href: '/Curriculo-Atualizado.pdf', preview: '/previews/curriculo.webp' },
  ];
}

export function getSocialPreviews(): PreviewItem[] {
  return [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vanderson-de-azevedo/', preview: '/previews/linkedin.webp' },
    { label: 'GitHub', href: 'https://github.com/vazvdr', preview: '/previews/github.webp' },
    { label: 'Instagram', href: 'https://www.instagram.com/vanderson.tech', preview: '/previews/instagram.webp' },
    { label: 'Whatsapp', href: 'https://wa.me/5521967441433', preview: '/previews/whatsapp.webp' },
  ];
}