/*
 * Product page copy by fabric: "Fabric & craft", "Fit notes" and "Care". A product shows the
 * entry for its Shopify fabric (custom.fabric), unless it has its own text in the
 * custom.fabric_notes / custom.fit_notes / custom.care_instructions metafields.
 * To add a fabric, add an entry here with the fabric name exactly as written in Shopify.
 */

export interface FabricCopy {
  craft: string;
  fit: string;
  care: string;
}

export const FABRIC_COPY: Record<string, FabricCopy> = {
  Cotton: {
    craft:
      "Soft, breathable cotton chosen for everyday wear. It feels cool against the skin, holds colour and print well, and gets softer with every wash. Cut and stitched in-house in our Mumbai studio.",
    fit: "Cotton has a gentle, natural structure: it sits neatly without clinging. Expect very slight shrinkage on the first wash. If you are between sizes and prefer an easy fit, go one size up.",
    care: "Machine wash cold on a gentle cycle with similar colours, or hand wash. Dry in the shade and iron on medium heat while slightly damp. Avoid bleach.",
  },
  "Textured cotton": {
    craft:
      "Cotton woven with a raised texture, so the surface has depth and feels interesting to the touch while staying light and breathable. Cut and stitched in-house in our Mumbai studio.",
    fit: "The texture gives the fabric a little more body than plain cotton, so it holds its shape and skims the body. True to size; size up for a roomier fit.",
    care: "Machine wash cold on a gentle cycle with similar colours, or hand wash. Dry in the shade and iron on medium heat while slightly damp. Avoid bleach. Iron on the reverse to keep the texture raised.",
  },
  "Cotton silk": {
    craft:
      "A blend of cotton and silk: the breathability of cotton with the soft sheen and fluid fall of silk. Light enough for the day, polished enough for the evening. Made in-house in our Mumbai studio.",
    fit: "Cotton silk drapes softly and moves with you. It is light and non-stretch, so choose your usual size for a relaxed fit.",
    care: "Dry clean recommended, or hand wash cold with a mild detergent. Do not wring. Dry in the shade and iron on low to medium heat on the reverse.",
  },
  "Cotton denim": {
    craft:
      "A lighter, cotton-rich denim with the look and character of indigo, but softer and more breathable for warm days. Made in-house in our Mumbai studio.",
    fit: "Lighter than classic denim, it has a soft structure and very little stretch. True to size; it relaxes a little with wear.",
    care: "Wash sparingly, cold and inside out, with dark colours: indigo can bleed in the first few washes. Dry in the shade and iron inside out on medium heat. Avoid bleach and tumble drying.",
  },
  "Cotton with denim": {
    craft:
      "Breathable cotton paired with panels of denim: the denim adds structure and a hint of indigo, the cotton keeps it light. Pieced together in our Mumbai studio.",
    fit: "The denim panels give shape while the cotton keeps it easy. Non-stretch; take your usual size, or size up for a looser fit.",
    care: "Wash cold and inside out with dark colours, as the denim can bleed in the first few washes. Gentle cycle or hand wash, dry in the shade, iron on medium heat. Avoid bleach.",
  },
  "Denim with cotton": {
    craft:
      "Denim at the heart of the piece, with cotton panels or details for contrast and breathability. Pieced and stitched in-house in our Mumbai studio.",
    fit: "Structured where it is denim, softer where it is cotton. Non-stretch; take your usual size. Denim softens and relaxes with wear.",
    care: "Wash cold and inside out with dark colours, as the denim can bleed in the first few washes. Gentle cycle or hand wash, dry in the shade, iron on medium heat. Avoid bleach.",
  },
  Denim: {
    craft:
      "Denim is our heart fabric: sturdy, honest and made to last. We work it with our own cuts and details, and it softens and takes on character the more you wear it. Made in-house in our Mumbai studio.",
    fit: "Denim has structure and no stretch, so it holds its shape. It softens and relaxes with wear. Take your usual size; size up if you like a looser fit or plan to layer underneath.",
    care: "Wash sparingly, cold and inside out, with dark colours: indigo can bleed in the first few washes. Dry in the shade and iron inside out on medium heat. Avoid bleach and tumble drying.",
  },
  "Embroidered denim": {
    craft:
      "Denim with embroidered details worked into it, so the sturdy indigo base carries small, delicate motifs. Made in-house in our Mumbai studio.",
    fit: "Structured denim with no stretch. The embroidery adds no bulk. Take your usual size; denim softens and relaxes with wear.",
    care: "Wash sparingly, cold and inside out, with dark colours: indigo can bleed in the first few washes. Dry in the shade and iron inside out on medium heat. Avoid bleach and tumble drying. Iron on the reverse to protect the embroidery.",
  },
  "Linen denim": {
    craft:
      "A linen-blend denim: the indigo look of denim with the breathability and slight slub of linen. Lighter and cooler than classic denim, made for warm days. Made in-house in our Mumbai studio.",
    fit: "Lighter than regular denim, with a relaxed, airy fall. Non-stretch; true to size. It softens with every wash.",
    care: "Wash cold and inside out with dark colours, as indigo can bleed in the first few washes. Line dry in the shade and iron on medium heat while slightly damp. Avoid bleach and tumble drying.",
  },
  "Denim with crochet": {
    craft:
      "Denim paired with hand-finished crochet: the structure of indigo against the softness of open crochet work. Pieced together in our Mumbai studio.",
    fit: "The denim holds the shape; the crochet adds texture without bulk. Non-stretch; take your usual size.",
    care: "Hand wash cold, inside out, with a mild detergent. Denim can bleed in the first few washes, so wash on its own. Dry flat in the shade; do not wring or hang it wet. Iron the denim on the reverse, avoiding the crochet.",
  },
  "Denim with lace fabric": {
    craft:
      "Denim paired with lace: sturdy indigo softened with delicate lace panels or trims. Pieced together in our Mumbai studio.",
    fit: "The denim gives the piece its shape, and the lace adds lightness. Non-stretch; take your usual size.",
    care: "Hand wash cold, inside out, with a mild detergent; denim can bleed in the first few washes, so wash on its own. Dry in the shade and iron the denim on the reverse, avoiding the lace.",
  },
  "Denim with hakoba": {
    craft:
      "Denim paired with hakoba, the eyelet-embroidered cotton loved across India. Indigo structure meets airy, cut-work embroidery. Pieced together in our Mumbai studio.",
    fit: "Structured denim with lighter hakoba panels. Non-stretch; take your usual size.",
    care: "Hand wash cold, inside out, or a gentle machine wash in a laundry bag. Denim can bleed at first, so wash with dark colours. Dry in the shade and iron on the reverse on medium heat.",
  },
  "Silk with denim": {
    craft:
      "Silk paired with denim: the fluid sheen of silk against sturdy indigo. Two textures that should not work together, and do. Pieced together in our Mumbai studio.",
    fit: "The denim gives structure; the silk drapes and moves. Non-stretch; take your usual size.",
    care: "Dry clean only, to protect both the silk and the denim colour.",
  },
  Crochet: {
    craft:
      "Crochet worked into an open, textured fabric, with the handmade feel that makes each piece special. Light and airy, and lovely layered over a shirt, tee or dress. Finished in our Mumbai studio.",
    fit: "Crochet has natural give and an airy fall. It is designed to sit easily rather than tight, and works well layered. Take your usual size.",
    care: "Hand wash cold with a mild detergent and dry flat in the shade. Never wring, twist or hang crochet while wet, or it will lose its shape. Store folded, not on a hanger.",
  },
  "Cotton with crochet": {
    craft:
      "Breathable cotton finished with crochet panels or trims, so an everyday base carries a handmade detail. Made in-house in our Mumbai studio.",
    fit: "The cotton body keeps the fit easy; the crochet adds texture without bulk. Non-stretch; take your usual size.",
    care: "Hand wash cold with a mild detergent, or a gentle machine wash in a laundry bag. Dry flat or line dry in the shade; do not wring the crochet. Iron the cotton on medium heat, avoiding the crochet.",
  },
  Lace: {
    craft:
      "Fine lace with an all-over floral pattern: delicate, a little sheer, and made for layering over shirts, tees and dresses. Finished in our Mumbai studio.",
    fit: "Lace sits lightly on the body and is made to layer. Side ties or an easy cut let you adjust the fit. Take your usual size.",
    care: "Hand wash cold with a mild detergent and dry flat in the shade. Do not wring or scrub the lace. Iron on low heat on the reverse, with a cloth in between.",
  },
  Linen: {
    craft:
      "Pure, breathable linen that keeps you cool in the heat. It has a natural slub, crumples beautifully, and grows softer with every wash. Made in-house in our Mumbai studio.",
    fit: "Linen has a relaxed, airy fall and no stretch. It may shrink very slightly on the first wash. Take your usual size; size up for a looser, breezier fit.",
    care: "Gentle machine wash cold or hand wash. Line dry in the shade and iron on medium to high heat while slightly damp. Linen softens with every wash. Avoid bleach and tumble drying.",
  },
  "Linen blend": {
    craft:
      "A linen blend: the cool, breathable feel of linen with a softer hand and fewer creases. Easy to wear from morning to evening. Made in-house in our Mumbai studio.",
    fit: "Light and relaxed with a gentle drape. Non-stretch; true to size.",
    care: "Gentle machine wash cold or hand wash. Line dry in the shade and iron on medium to high heat while slightly damp. Linen softens with every wash. Avoid bleach and tumble drying.",
  },
  "Textured linen blend": {
    craft:
      "A linen blend woven with a raised texture, so the fabric has depth and interest while staying cool and breathable. Made in-house in our Mumbai studio.",
    fit: "The texture gives a little more body, so it skims rather than clings. Non-stretch; true to size.",
    care: "Gentle machine wash cold or hand wash. Line dry in the shade and iron on medium to high heat while slightly damp. Linen softens with every wash. Avoid bleach and tumble drying. Iron on the reverse to keep the texture raised.",
  },
  "Linen with lace fabric": {
    craft:
      "Breathable linen finished with lace panels or trims: an easy, everyday base with a delicate detail. Made in-house in our Mumbai studio.",
    fit: "Relaxed linen with lightweight lace. Non-stretch; take your usual size, or size up for a looser fit.",
    care: "Hand wash cold with a mild detergent. Line dry in the shade and iron the linen on medium heat while slightly damp, avoiding the lace or pressing it on the reverse with a cloth in between.",
  },
  "Knit with linen": {
    craft:
      "A soft knit paired with linen: the comfort and give of a knit against the cool, textured linen. Pieced together in our Mumbai studio.",
    fit: "The knit adds comfort and a little give, and the linen keeps it light. Take your usual size.",
    care: "Hand wash cold and dry flat in the shade so the knit keeps its shape. Do not wring or hang the piece while wet. Iron the woven parts on medium heat, and avoid ironing the knit directly.",
  },
  "Cotton with knit": {
    craft:
      "Breathable cotton paired with knit panels or details, so a crisp base carries a soft, cosy texture. Made in-house in our Mumbai studio.",
    fit: "The cotton keeps the shape; the knit adds a little give. Take your usual size.",
    care: "Hand wash cold and dry flat in the shade so the knit keeps its shape. Do not wring or hang the piece while wet. Iron the woven parts on medium heat, and avoid ironing the knit directly.",
  },
  Hakoba: {
    craft:
      "Hakoba is cotton with eyelet cut-work embroidery, a classic Indian textile that is light, breathable and quietly detailed. Made in-house in our Mumbai studio.",
    fit: "Light cotton with an airy feel and no stretch. Take your usual size. Some pieces are slightly sheer, so a slip or camisole underneath can be nice.",
    care: "Hand wash cold or gentle machine wash in a laundry bag. Dry in the shade and iron on the reverse on medium heat, so the eyelet embroidery stays raised.",
  },
  "Cotton with hakoba": {
    craft:
      "Breathable cotton paired with hakoba eyelet embroidery: a simple base with airy, cut-work detail. Made in-house in our Mumbai studio.",
    fit: "Light and easy with no stretch. Take your usual size; size up for a roomier fit.",
    care: "Hand wash cold or gentle machine wash in a laundry bag. Dry in the shade and iron on the reverse on medium heat, so the eyelet embroidery stays raised.",
  },
  "Modal silk": {
    craft:
      "Modal silk is soft, smooth and fluid, with a gentle sheen. It drapes beautifully, feels cool on the skin and holds print with rich colour. Made in-house in our Mumbai studio.",
    fit: "Modal silk flows and moves with you rather than holding a stiff shape. Non-stretch; take your usual size for a relaxed, easy fit.",
    care: "Dry clean recommended. If needed, hand wash cold with a mild detergent, without soaking or wringing, and dry flat in the shade. Iron on low heat on the reverse.",
  },
  Silk: {
    craft:
      "Silk with a soft lustre and fluid drape. Our silk pieces often carry hand-block prints like ajrakh, where natural dyes give each piece its own depth and character. Made in-house in our Mumbai studio.",
    fit: "Silk drapes softly and has no stretch. Take your usual size for a relaxed fit.",
    care: "Dry clean recommended. If needed, hand wash cold with a mild detergent, without soaking or wringing, and dry flat in the shade. Iron on low heat on the reverse. Natural dyes can soften over time; that patina is part of the piece.",
  },
  "Silk blend": {
    craft:
      "A silk blend with a gentle sheen and soft, fluid fall, a little easier to wear and care for than pure silk. Made in-house in our Mumbai studio.",
    fit: "Drapes softly with no stretch. Take your usual size.",
    care: "Dry clean recommended. If needed, hand wash cold with a mild detergent, without soaking or wringing, and dry flat in the shade. Iron on low heat on the reverse.",
  },
  Chanderi: {
    craft:
      "Chanderi is a traditional handwoven fabric from Madhya Pradesh: sheer, light and quietly lustrous. It has the polish of occasionwear with the ease of everyday clothing. Made in-house in our Mumbai studio.",
    fit: "Light and airy with a crisp, gentle structure and no stretch. Take your usual size. Chanderi can be slightly sheer, so a slip or camisole underneath can be nice.",
    care: "Dry clean, or hand wash cold with a mild detergent. Do not wring. Dry in the shade and iron on low heat. Store folded in a cotton bag.",
  },
  "Mul chanderi": {
    craft:
      "Mul chanderi blends soft mulmul cotton with the sheen of chanderi: feather-light, breathable and gently lustrous. Made in-house in our Mumbai studio.",
    fit: "Very light and soft with an easy drape. Non-stretch; take your usual size. It can be slightly sheer, so a slip underneath can be nice.",
    care: "Dry clean, or hand wash cold with a mild detergent. Do not wring. Dry in the shade and iron on low heat. Store folded in a cotton bag.",
  },
  Mul: {
    craft:
      "Mul, or mulmul, is a fine, soft cotton that is among the lightest and most breathable fabrics there is. Perfect for hot, humid days. Made in-house in our Mumbai studio.",
    fit: "Feather-light with a soft, easy drape. Non-stretch; take your usual size. It can be slightly sheer.",
    care: "Hand wash cold with a mild detergent, or a gentle machine wash in a laundry bag. Dry in the shade and iron on low to medium heat. Avoid bleach.",
  },
  "Printed jute": {
    craft:
      "Printed jute: a natural, earthy fibre with a nubby texture, printed for colour and pattern. It has body and character, and gives a piece a crafted, grounded feel. Made in-house in our Mumbai studio.",
    fit: "Jute has structure and no stretch, so it holds a clean shape. Take your usual size; size up if you plan to layer underneath.",
    care: "Dry clean recommended, or a gentle cold hand wash. Do not soak or wring. Dry flat in the shade and iron on medium heat on the reverse.",
  },
  "Jute linen": {
    craft:
      "A jute and linen blend: the natural texture of jute with the coolness and drape of linen. Earthy, breathable and full of character. Made in-house in our Mumbai studio.",
    fit: "A gentle structure with an airy feel. Non-stretch; take your usual size.",
    care: "Dry clean recommended, or a gentle cold hand wash. Do not soak or wring. Dry flat in the shade and iron on medium heat on the reverse.",
  },
};

const byLowerName = new Map(Object.entries(FABRIC_COPY).map(([k, v]) => [k.toLowerCase(), v]));

export function fabricCopy(fabric: string): FabricCopy | undefined {
  return byLowerName.get(fabric.trim().toLowerCase());
}
