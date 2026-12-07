// TESTING: every phone/WhatsApp points to the owner's own number (user, 2026-12-06) until the real ones exist.
export interface Unit {
  slug: string;
  name: string; // short name; the translated label ("Unidade X", "Sede X") comes from i18n key "unit.name"
  address: string;
  phone: string;
  whatsapp: string; // digits only, with country code (55...)
  facade?: string; // facade photo, e.g. '/images/units/leopoldina-fachada.jpg' (file in public/). Placeholder shown while empty.
}

export const units: Unit[] = [
  {
    slug: 'leopoldina',
    name: 'Leopoldina',
    address: 'Av. Imperatriz Leopoldina, 491 - Vila Leopoldina, São Paulo - SP',
    phone: '(11) 97500-2820',
    whatsapp: '5511975002820',
    facade: '/images/units/leopoldina-fachada.webp', // AI-generated stand-in (MVP)
  },
  {
    slug: 'continental',
    name: 'Continental',
    address: 'R. Eugênio Pinto Moreira, Box 2 Loja 16 e 17 - Parque Continental, São Paulo - SP',
    phone: '(11) 97500-2820',
    whatsapp: '5511975002820',
    facade: '/images/units/continental-fachada.webp', // AI-generated stand-in (MVP)
  },
];

/** WhatsApp chat link, optionally with a message already typed for the visitor. */
export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Google Maps embed that works without an API key.
export const mapEmbedUrl = (address: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
