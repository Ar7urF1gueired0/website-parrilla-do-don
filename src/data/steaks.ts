// Cuts shown in the Menu carousel.
// Photos: AI-generated stand-ins for the MVP (public/images/steaks/<id>.webp, made by scripts/optimize-images.mjs).
export interface Steak {
  id: string;
  name: string;
  image?: string; // file in public/. Placeholder shown while empty.
}

const photo = (id: string) => `/images/steaks/${id}.webp`;

export const steaks: Steak[] = [
  { id: 'bife-ancho', name: 'Bife Ancho', image: photo('bife-ancho') },
  { id: 'bife-chorizo', name: 'Bife Chorizo', image: photo('bife-chorizo') },
  { id: 'file-mignon', name: 'Bombom de Filé Mignon', image: photo('file-mignon') },
  { id: 'costela', name: 'Costela', image: photo('costela') },
  { id: 'prime-rib', name: 'Prime Rib', image: photo('prime-rib') },
  { id: 'assado-de-tira', name: 'Assado de Tira', image: photo('assado-de-tira') },
  { id: 'entrecot', name: 'Entrecot', image: photo('entrecot') },
];
