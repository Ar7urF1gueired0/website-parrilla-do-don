import type { Lang } from '../i18n/ui';

// Cuts shown in the Cardápio carousel.
// Photos: AI-generated stand-ins for the MVP (public/images/steaks/<id>.webp, made by scripts/optimize-images.mjs).
export interface Steak {
  id: string;
  name: Record<Lang, string>;
  image?: string; // file in public/. Placeholder shown while empty.
}

const photo = (id: string) => `/images/steaks/${id}.webp`;

export const steaks: Steak[] = [
  { id: 'bife-ancho', name: { pt: 'Bife Ancho', en: 'Bife Ancho (Ribeye)', es: 'Bife Ancho' }, image: photo('bife-ancho') },
  { id: 'bife-chorizo', name: { pt: 'Bife Chorizo', en: 'Bife Chorizo (Sirloin)', es: 'Bife de Chorizo' }, image: photo('bife-chorizo') },
  { id: 'file-mignon', name: { pt: 'Bombom de Filé Mignon', en: 'Filet Mignon', es: 'Lomo' }, image: photo('file-mignon') },
  { id: 'costela', name: { pt: 'Costela', en: 'Beef Ribs', es: 'Costilla' }, image: photo('costela') },
  { id: 'prime-rib', name: { pt: 'Prime Rib', en: 'Prime Rib', es: 'Prime Rib' }, image: photo('prime-rib') },
  { id: 'assado-de-tira', name: { pt: 'Assado de Tira', en: 'Short Ribs (Asado de Tira)', es: 'Asado de Tira' }, image: photo('assado-de-tira') },
  { id: 'entrecot', name: { pt: 'Entrecot', en: 'Entrecôte', es: 'Entrecot' }, image: photo('entrecot') },
];
