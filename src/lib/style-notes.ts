/*
 * Style Notes: one piece, a few ways to wear it, shown as photos (no write-ups).
 *
 * To rotate the page, edit this list. `piece` is the product's handle in Shopify (the end
 * of its /product/ link); its photo, name and price come from Shopify, and a piece that
 * is sold or hidden drops off the page.
 *
 * Each look shows a styled photo uploaded to Shopify Files named `<photo>.jpg` (or .png /
 * .webp / .jpeg), e.g. bibb-top-skirt.jpg. Until that photo exists, a look with `pair`
 * shows the piece next to that product instead; a look with neither is hidden.
 */

export interface StyleLook {
  label: string;
  photo: string;
  pair?: string;
}

export interface StyleNote {
  piece: string;
  looks: StyleLook[];
}

export const STYLE_NOTES: StyleNote[] = [
  {
    piece: "bibb-top",
    looks: [
      { label: "Over a dress", photo: "bibb-top-dress", pair: "tranquil-dress" },
      { label: "With a skirt", photo: "bibb-top-skirt" },
      { label: "On a shirt", photo: "bibb-top-shirt" },
    ],
  },
  {
    piece: "tranquil-dress",
    looks: [
      { label: "With a lace bib", photo: "tranquil-dress-bib", pair: "bibb-top" },
      { label: "With crochet", photo: "tranquil-dress-crochet", pair: "dawn-top" },
      { label: "Shirt on top", photo: "tranquil-dress-shirt", pair: "flora-shirt" },
    ],
  },
  {
    piece: "berry-top",
    looks: [
      { label: "Open over a dress", photo: "berry-top-dress", pair: "tranquil-dress" },
      { label: "With a skirt", photo: "berry-top-skirt" },
      { label: "With trousers", photo: "berry-top-trousers" },
    ],
  },
  {
    piece: "flora-shirt",
    looks: [
      { label: "Over a dress", photo: "flora-shirt-dress", pair: "tranquil-dress" },
      { label: "With a skirt", photo: "flora-shirt-skirt" },
      { label: "With trousers", photo: "flora-shirt-trousers" },
    ],
  },
  {
    piece: "dawn-top",
    looks: [
      { label: "Over a dress", photo: "dawn-top-dress", pair: "tranquil-dress" },
      { label: "With a skirt", photo: "dawn-top-skirt" },
      { label: "Over a tee", photo: "dawn-top-tee" },
    ],
  },
];

/* Shopify Files for this store; styled photos are looked up here by name. */
export const STYLE_PHOTO_BASE = "https://cdn.shopify.com/s/files/1/1050/1292/0642/files/";
export const STYLE_PHOTO_EXTENSIONS = ["jpg", "png", "webp", "jpeg"];

export const CARE_NOTES: { fabric: string; body: string }[] = [
  {
    fabric: "Denim",
    body: "Wash less, cold and inside out. Indigo may bleed in the first washes, so wash with darks and dry in the shade.",
  },
  {
    fabric: "Silk & ajrakh",
    body: "Dry clean, or a gentle cold hand wash. Natural dyes soften with time; that patina is part of the piece.",
  },
  {
    fabric: "Crochet & lace",
    body: "Hand wash cold and dry flat. Never wring or hang wet crochet, or it loses its shape.",
  },
  {
    fabric: "Linen",
    body: "Gentle machine wash, line dry, iron while slightly damp. Linen gets softer with every wear.",
  },
  {
    fabric: "Chanderi",
    body: "Hand wash cold or dry clean. Iron on low heat, and store folded in a cotton bag.",
  },
];
