import type { Lang, UIKey } from '../i18n/ui';
import { localizePath } from '../i18n/utils';

export interface NavLink {
  id: string;
  href: string;
  key: UIKey;
}

// Main navigation, shared by the desktop header, the mobile menu and the bottom tab bar.
export function getNavLinks(lang: Lang): NavLink[] {
  const home = localizePath('/', lang);
  const page = (path: string) => localizePath(path, lang);
  return [
    { id: 'unidades', href: `${home}#unidades`, key: 'nav.unidades' },
    { id: 'cardapio', href: page('/cardapio'), key: 'nav.cardapio' },
    { id: 'eventos', href: page('/eventos'), key: 'nav.eventos' },
    { id: 'reservas', href: page('/reservas'), key: 'nav.reservas' }, // pick a unit, then book
    { id: 'nossa-historia', href: page('/nossa-historia'), key: 'nav.historia' },
    { id: 'contato', href: '#contato', key: 'nav.contato' }, // the footer is on every page
  ];
}
