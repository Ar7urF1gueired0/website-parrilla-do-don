// Leopoldina phone/WhatsApp are real (user, 2026-12-07). Continental still uses the owner's test number until the real one exists.
export interface Unit {
  slug: string;
  name: string; // short name; the translated label ("Unidade X", "Sede X") comes from i18n key "unit.name"
  address: string;
  district: string; // neighbourhood, used in the page title ("Restaurante Vila Leopoldina") for Google
  phone: string;
  whatsapp: string; // digits only, with country code (55...)
  facade?: string; // facade photo, e.g. '/images/units/leopoldina-fachada.jpg' (file in public/). Placeholder shown while empty.
}

export const units: Unit[] = [
  {
    slug: "leopoldina",
    name: "Leopoldina",
    district: "Vila Leopoldina",
    address: "Av. Imperatriz Leopoldina, 491 - Vila Leopoldina, São Paulo - SP",
    phone: "(11) 3644-4422",
    whatsapp: "551136444422",
    facade: "/images/units/leopoldina-fachada.webp", // AI-generated stand-in (MVP)
  },
  {
    slug: "continental",
    name: "Continental",
    district: "Parque Continental",
    address:
      "R. Eugênio Pinto Moreira, Box 2 Loja 16 e 17 - Parque Continental, São Paulo - SP",
    phone: "(11) 97500-2820",
    whatsapp: "5511975002820",
    facade: "/images/units/continental-fachada.webp", // AI-generated stand-in (MVP)
  },
];

/** WhatsApp chat link, optionally with a message already typed for the visitor. */
export const whatsappLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// Google Maps embed that works without an API key.
export const mapEmbedUrl = (address: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
