import type { Lang } from '../i18n/ui';

// Mock data for the Cardápio carousel — replace names/photos later.
export interface Steak {
  id: string;
  name: Record<Lang, string>;
  image?: string; // e.g. '/images/steaks/bife-ancho.jpg' (file in public/). Placeholder shown while empty.
}

export const steaks: Steak[] = [
  { id: 'bife-ancho', name: { pt: 'Bife Ancho', en: 'Bife Ancho (Ribeye)', es: 'Bife Ancho' } },
  { id: 'bife-chorizo', name: { pt: 'Bife Chorizo', en: 'Bife Chorizo (Sirloin)', es: 'Bife de Chorizo' } },
  { id: 'file-mignon', name: { pt: 'Bombom de Filé Mignon', en: 'Filet Mignon', es: 'Lomo' } },
  { id: 'costela', name: { pt: 'Costela', en: 'Beef Ribs', es: 'Costilla' } },
  { id: 'prime-rib', name: { pt: 'Prime Rib', en: 'Prime Rib', es: 'Prime Rib' } },
  { id: 'assado-de-tira', name: { pt: 'Assado de Tira', en: 'Short Ribs (Asado de Tira)', es: 'Asado de Tira' } },
  { id: 'entrecot', name: { pt: 'Entrecot', en: 'Entrecôte', es: 'Entrecot' } },
];
