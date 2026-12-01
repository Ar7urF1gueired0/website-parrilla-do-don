import type { UIKey } from '../i18n/ui';

// Homepage sections that also have their own page (/cardapio, /eventos, ...).
// `slug` is both the page address and the id of the matching section on the homepage.
export const sectionPages = {
  cardapio: { slug: 'cardapio', titleKey: 'nav.cardapio' },
  eventos: { slug: 'eventos', titleKey: 'nav.eventos' },
  historia: { slug: 'nossa-historia', titleKey: 'nav.historia' },
} as const satisfies Record<string, { slug: string; titleKey: UIKey }>;

export type SectionPage = (typeof sectionPages)[keyof typeof sectionPages];
