/*
 * Style Notes: one piece, many ways to wear it. To rotate the page, edit this list:
 * `piece` is the product's handle in Shopify (the end of its /product/ link). Photos,
 * name and price come from Shopify, and a piece that is sold or hidden drops off the page.
 * `pairWith` lists other pieces (handles) shown under "Wear it with".
 */

export interface StyleNote {
  piece: string;
  kicker: string;
  intro: string;
  ways: { title: string; body: string }[];
  pairWith: string[];
}

export const STYLE_NOTES: StyleNote[] = [
  {
    piece: "bibb-top",
    kicker: "One bib, four looks",
    intro:
      "A lace bib that ties at the sides, so it sits over almost anything. Think of it as a layer, not just a top: it changes whatever you wear underneath.",
    ways: [
      {
        title: "Over a crisp shirt",
        body: "Layer it over a white or pale blue shirt with the collar out and the sleeves rolled. Add straight trousers for the office.",
      },
      {
        title: "Over a slip or summer dress",
        body: "Tie it over a plain midi dress to give it a new neckline and a defined waist. Our Tranquil Dress works beautifully.",
      },
      {
        title: "With a skirt",
        body: "Wear it on its own or over a fitted tank, tucked into a satin or pleated midi skirt, with flats or block heels.",
      },
      {
        title: "Over a tee and jeans",
        body: "Throw it over a white tee with wide-leg denim and sneakers. Tie it loose for an easy weekend look.",
      },
    ],
    pairWith: ["tranquil-dress", "dawn-top"],
  },
  {
    piece: "tranquil-dress",
    kicker: "A dress that layers",
    intro:
      "A white cotton eyelet dress with a soft tiered hem. Wear it as it is on warm days, then treat it as a base and build on it.",
    ways: [
      {
        title: "Just as it is",
        body: "Flat sandals, a woven bag and small gold earrings. Nothing else needed for a summer lunch.",
      },
      {
        title: "Under a bib",
        body: "Tie a lace or crochet bib over it, like the Bibb Top or Dawn Top, for colour and texture at the neckline.",
      },
      {
        title: "With a shirt thrown on",
        body: "Wear an embroidered shirt open over it, or knot it at the waist, for cooler evenings and a more polished look.",
      },
      {
        title: "Belted",
        body: "Add a thin tan belt to shape the waist and lift the hem slightly. Pair it with mules for an evening out.",
      },
    ],
    pairWith: ["flora-shirt", "bibb-top", "dawn-top"],
  },
  {
    piece: "berry-top",
    kicker: "Top, shirt or light layer",
    intro:
      "A striped linen top with a plum yoke and roll-up sleeves. The buttons down the front give you more ways to wear it than you'd think.",
    ways: [
      {
        title: "Tucked into a skirt",
        body: "Half-tuck it into a denim or ivory midi skirt and roll the sleeves to the elbow.",
      },
      {
        title: "Open over a dress",
        body: "Leave it unbuttoned over a slip or plain cotton dress, as a light jacket for the evening.",
      },
      {
        title: "Knotted at the waist",
        body: "Tie the front hem over high-waisted trousers or a long skirt for a more cropped shape.",
      },
      {
        title: "With linen trousers",
        body: "Wear it loose over ivory linen trousers with flats. Easy, breathable, and smart enough for work.",
      },
    ],
    pairWith: ["tranquil-dress"],
  },
  {
    piece: "flora-shirt",
    kicker: "The shirt that does everything",
    intro:
      "A navy shirt scattered with hand-embroidered flowers. Dark enough to anchor a light outfit, pretty enough to wear on its own.",
    ways: [
      {
        title: "As an overshirt",
        body: "Wear it open over a white dress or a tank and trousers. The embroidery frames the face.",
      },
      {
        title: "Tucked into a skirt",
        body: "Front-tuck it into a pleated or tiered skirt in ivory or blush for a softer look.",
      },
      {
        title: "Tied over a dress",
        body: "Knot it at the waist over a midi dress, like the Tranquil Dress, for an instant new silhouette.",
      },
      {
        title: "With white trousers",
        body: "Navy and white, sleeves pushed up, loafers. A clean look for work or the weekend.",
      },
    ],
    pairWith: ["tranquil-dress"],
  },
  {
    piece: "dawn-top",
    kicker: "Crochet, layered your way",
    intro:
      "A powder-blue crochet layer with a collar and side ties, in free size. It turns a plain base into something special.",
    ways: [
      {
        title: "Over a white shirt",
        body: "Let the shirt's sleeves and hem show, and wear it with blue denim. Our favourite way, as in the photo.",
      },
      {
        title: "Over a dress",
        body: "Tie it over a simple white or pastel dress, like the Tranquil Dress, for texture at the top.",
      },
      {
        title: "With a skirt",
        body: "Layer it over a slim tank and tuck into a flowing midi skirt for a soft, romantic look.",
      },
      {
        title: "Over a tee",
        body: "Pull it over a fitted white tee with straight jeans and sneakers. Tie it loose for ease, snug for shape.",
      },
    ],
    pairWith: ["tranquil-dress", "bibb-top"],
  },
];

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
