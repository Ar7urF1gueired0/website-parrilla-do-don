import type { UIKey } from '../i18n/ui';

// Homepage sections that also have their own page (/menu, /eventos, ...).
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
  menu: {
    slug: 'menu',
    titleKey: 'nav.menu',
    descKey: 'meta.menu',
    image: '/images/hero/hero-desktop.webp',
    imageMobile: '/images/hero/hero-mobile.webp',
  },
  eventos: { slug: 'eventos', titleKey: 'nav.eventos', descKey: 'meta.eventos', image: '/images/home/eventos-casa-cheia.webp' },
  historia: { slug: 'nossa-historia', titleKey: 'nav.historia', descKey: 'meta.historia', image: '/images/home/home-historia-2.webp' },
} as const satisfies Record<string, SectionPageInfo>;

export type SectionPage = (typeof sectionPages)[keyof typeof sectionPages];

// Nossa história is hidden until the owners provide the content (user, 2026-12-12; see CLAUDE.md).
// To bring it back: set this to true, uncomment its link in nav.ts and rename
// src/pages/_nossa-historia.astro back to nossa-historia.astro.
export const showHistory = false;
