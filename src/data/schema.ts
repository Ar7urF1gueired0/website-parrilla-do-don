import { contact } from './contact';
import type { Unit } from './units';

// schema.org data (JSON-LD) so Google understands each unit as a restaurant:
// name, address, phone, opening hours, menu, reservations.

/** One Restaurant per unit. `site` = Astro.site; `pageUrl` = the unit page address. */
export function restaurantSchema(unit: Unit, site: URL | undefined, pageUrl: string) {
  const abs = (path: string) => new URL(path, site).href;
  // "Av. Imperatriz Leopoldina, 491 - Vila Leopoldina, São Paulo - SP" -> street part only
  const street = unit.address.split(', São Paulo')[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${abs(pageUrl)}#restaurant`,
    name: `Parrilla do Don ${unit.name}`,
    url: abs(pageUrl),
    image: unit.facade ? abs(unit.facade) : abs('/images/og.jpg'),
    logo: abs('/images/logo.png'),
    telephone: `+55${unit.phone.replace(/\D/g, '')}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: street,
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      ...(unit.postalCode ? { postalCode: unit.postalCode } : {}),
      addressCountry: 'BR',
    },
    openingHoursSpecification: unit.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
    servesCuisine: ['Parrilla', 'Churrasco', 'Churrasco argentino', 'Steakhouse'],
    priceRange: '$$',
    hasMenu: abs('/menu/'),
    acceptsReservations: true,
    sameAs: [`https://www.instagram.com/${contact.instagram}/`],
  };
}
