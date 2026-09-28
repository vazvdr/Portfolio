'use client';

import type { getDictionary } from '@/lib/i18n';

type Dictionary = ReturnType<typeof getDictionary>;

interface MenuProps {
  open: boolean;
  onClose: () => void;
  dictionary: Dictionary;
}

export function Menu({ open, onClose, dictionary }: MenuProps) {
  const menuItems = [
    { label: dictionary.menu.about, id: 'sobre', href: '/about' },
    { label: dictionary.menu.education, id: 'educacao', href: '/education' },
    { label: dictionary.menu.work, id: 'trabalhos', href: '/works' },
    { label: dictionary.menu.skills, id: 'habilidades', href: '/skills' },
    { label: dictionary.menu.projects, id: 'projetos', href: '/projects' },
    { label: dictionary.menu.contact, id: 'contatos', href: '/contacts' },
  ];

  return (
    <div
      className={`menu-theme fixed inset-0 z-0 flex h-dvh w-full origin-top-right 
        flex-col px-6 pt-2 transition-all duration-500 md:px-10 lg:px-14 ${
        open
          ? 'visible scale-100 opacity-100'
          : 'invisible scale-0 opacity-0'
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col justify-center">
        <nav>
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={item.id}>
                <a href={item.href} onClick={onClose}
                  className="links-menu group flex items-baseline gap-4 transition-opacity">
                  <span className="font-medium">0{index + 1}</span>
                  <span className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl lg:text-7xl">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Menu;