/**
 * Photos in public/images, made by scripts/build-images.py. Each has AVIF and
 * WebP versions at every listed width.
 *
 * team, shopfront, martini and bottle are photos of Bottle + Rye itself. hero,
 * residency and pour are stock photos (Unsplash licence), standing in until
 * there is photography of the bar and the residency's food.
 */
export const IMAGES = {
  hero: {
    widths: [640, 960, 1280, 1920, 2400],
    width: 2400,
    height: 1600,
    alt: "A candlelit table set with small plates and glasses of wine",
  },
  residency: {
    widths: [640, 960, 1440],
    width: 1800,
    height: 1200,
    alt: "Three plated dishes from above, scattered with herbs, chilli and cashews",
  },
  pour: {
    widths: [640, 960, 1440],
    width: 2000,
    height: 1336,
    alt: "A cocktail being strained over a large ice cube",
  },
  team: {
    widths: [283],
    width: 283,
    height: 424,
    alt: "Two of the Bottle + Rye team in aprons, smiling in the doorway",
  },
  shopfront: {
    widths: [391],
    width: 391,
    height: 267,
    alt: "The Bottle + Rye shopfront, with the name hand-painted above the windows",
  },
  martini: {
    widths: [266],
    width: 266,
    height: 381,
    alt: "A martini with a twist of lemon on a hessian coaster",
  },
  bottle: {
    widths: [231],
    width: 231,
    height: 340,
    alt: "A bottle of natural wine with an illustrated label",
  },
} as const;

export type ImageName = keyof typeof IMAGES;
