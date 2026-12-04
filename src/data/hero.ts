// Homepage hero photo (files in public/images/hero/, made by scripts/optimize-images.mjs).
// Leave both empty to show a warm glow instead of a photo.
// MVP: AI-generated stand-ins — replace with the real photos after the stakeholder presentation.
export const hero: { image?: string; imageMobile?: string } = {
  image: '/images/hero/hero-desktop.webp', // landscape 16:9; dish on the right, dark space on the left for the text
  imageMobile: '/images/hero/hero-mobile.webp', // portrait 4:5; used on phones/tablets (falls back to `image`)
};
