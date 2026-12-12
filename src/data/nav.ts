import type { UIKey } from '../i18n/ui';

export interface NavLink {
  id: string;
  href: string;
  key: UIKey;
}

// Main navigation, shared by the desktop header and the mobile menu.
export const navLinks: NavLink[] = [
  { id: 'unidades', href: '/#unidades', key: 'nav.unidades' },
  { id: 'menu', href: '/menu', key: 'nav.menu' },
  { id: 'eventos', href: '/eventos', key: 'nav.eventos' },
  { id: 'reservas', href: '/reservas', key: 'nav.reservas' }, // pick a unit, then book
  // Hidden until the owners provide the content (user, 2026-12-12): see showHistory in sections.ts.
  // { id: 'nossa-historia', href: '/nossa-historia', key: 'nav.historia' },
  { id: 'contato', href: '#contato', key: 'nav.contato' }, // the footer is on every page
];
