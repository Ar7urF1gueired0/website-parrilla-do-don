import type { UIKey } from '../i18n/ui';

// Homepage sections that also have their own page (/cardapio, /eventos, ...).
// `slug` is both the page address and the id of the matching section on the homepage.
// `image` (+ optional `imageMobile`) is the photo behind the page title (PageHero).
interface SectionPageInfo {
  slug: string;
  titleKey: UIKey;
  descKey: UIKey;
  image: string;
  imageMobile?: string;
}

export const sectionPages = {
  cardapio: {
    slug: 'cardapio',
    titleKey: 'nav.cardapio',
    descKey: 'meta.cardapio',
    image: '/images/hero/hero-desktop.webp',
    imageMobile: '/images/hero/hero-mobile.webp',
  },
  eventos: { slug: 'eventos', titleKey: 'nav.eventos', descKey: 'meta.eventos', image: '/images/home/home-eventos.webp' },
  historia: { slug: 'nossa-historia', titleKey: 'nav.historia', descKey: 'meta.historia', image: '/images/home/home-historia-2.webp' },
} as const satisfies Record<string, SectionPageInfo>;

export type SectionPage = (typeof sectionPages)[keyof typeof sectionPages];
