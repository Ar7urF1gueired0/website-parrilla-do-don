// Real data (user, 2026-12-07 and 2026-12-12): addresses, phones and opening hours.
// Leopoldina: WhatsApp = the phone number. Continental: WhatsApp is a separate mobile number.
export interface Unit {
  slug: string;
  name: string; // short name; the label ("Unidade X") comes from i18n key "unit.name"
  address: string; // "street - neighbourhood, São Paulo - SP[, CEP]" (UnitCard and schema.ts split on ' - ' / ', São Paulo')
  postalCode?: string;
  mapQuery?: string; // what Google Maps searches for, when the address alone doesn't find the place (e.g. "s/n")
  district: string; // neighbourhood, used on the unit card and for Google ("Restaurante Vila Leopoldina")
  phone: string;
  whatsapp: string; // digits only, with country code (55...)
  hours: OpeningHours[];
  facade?: string; // facade photo, e.g. '/images/units/leopoldina-fachada.webp' (file in public/). Placeholder shown while empty.
  photos?: string[]; // dining room photos, shown after the facade on the unit page
}

export interface OpeningHours {
  days: string; // as shown on the site
  dayOfWeek: string[]; // schema.org names, for Google
  opens: string; // "12:00"
  closes: string; // "17:00"
}

// Same hours at both units (user, 2026-12-12).
const hours: OpeningHours[] = [
  { days: 'Domingo a quarta', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'], opens: '12:00', closes: '17:00' },
  { days: 'Quinta a sábado', dayOfWeek: ['Thursday', 'Friday', 'Saturday'], opens: '12:00', closes: '23:00' },
];

/** "12:00" → "12h", "12:30" → "12h30". */
export const formatTime = (time: string) => time.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');

export const units: Unit[] = [
  {
    slug: "leopoldina",
    name: "Leopoldina",
    district: "Vila Leopoldina",
    address: "Av. Imperatriz Leopoldina, 491 - Lapa, São Paulo - SP, 05305-010",
    postalCode: "05305-010",
    phone: "(11) 3644-4422",
    whatsapp: "551136444422",
    hours,
    facade: "/images/units/leopoldina-fachada.webp", // real photo (scripts/optimize-real-photos.mjs)
    photos: ["/images/units/leopoldina-salao-1.webp", "/images/units/leopoldina-salao-2.webp"],
  },
  {
    slug: "continental",
    name: "Continental",
    district: "Parque Continental",
    address: "R. Eugênio Pinto Moreira, s/n, Box Lojas 16/17/18 - Parque Continental, São Paulo - SP",
    mapQuery: "R. Eugênio Pinto Moreira - Parque Continental, São Paulo - SP",
    phone: "(11) 3719-2888",
    whatsapp: "5511937765303", // (11) 93776-5303, different from the phone (user, 2026-12-12)
    hours,
    facade: "/images/units/continental-fachada.webp", // real photo (scripts/optimize-real-photos.mjs)
    photos: ["/images/units/continental-salao-1.webp", "/images/units/continental-salao-2.webp"],
  },
];

/** WhatsApp chat link, optionally with a message already typed for the visitor. */
export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** tel: link for a displayed number like "(11) 3644-4422". */
export const telLink = (phone: string) => `tel:+55${phone.replace(/\D/g, '')}`;

// Google Maps embed that works without an API key.
export const mapEmbedUrl = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
