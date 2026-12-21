import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { MtmForm } from "@/components/site/forms";
import { StitchDivider } from "@/components/site/motion";
import { getProductBySlug } from "@/lib/shop.functions";
import { seo } from "@/lib/seo";

/* /made-to-measure?piece=<product-slug> pre-fills the piece; without it, the request is general. */
export const Route = createFileRoute("/_site/made-to-measure")({
  validateSearch: z.object({ piece: z.string().max(120).optional() }),
  loaderDeps: ({ search }) => ({ piece: search.piece }),
  loader: async ({ deps }) => {
    if (!deps.piece) return { product: null };
    const product = await getProductBySlug({ data: { slug: deps.piece } });
    return { product: product ? { slug: product.slug, name: product.name } : null };
  },
  head: () => ({
    meta: seo({
      title: "Made for you",
      description:
        "Customise any piece from The Ritual Era: your size, length, sleeves or fabric, made just once in our Mumbai studio.",
      image: "/media/craft.jpg",
    }),
  }),
  component: MadeToMeasurePage,
});

const STEPS = [
  [
    "Tell us",
    "The piece you love (or one that found its home), the change you'd like, and whatever measurements you know.",
  ],
  [
    "We sketch and confirm",
    "Our studio calls or WhatsApps you to go over the design, measurements, fabric, price and timeline.",
  ],
  [
    "We make it, just once",
    "Once you confirm, your piece is cut and stitched by hand in our Mumbai studio, for you alone.",
  ],
] as const;

const CHANGES = [
  ["Your size", "Any piece, cut to your measurements"],
  ["Length", "A longer hem, a cropped top, a midi instead of a mini"],
  ["Sleeves", "Full, three-quarter, short or none"],
  ["Fabric", "A design you love, in another fabric or colour"],
] as const;

function MadeToMeasurePage() {
  const { product } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <header>
          <p className="eyebrow mb-3">The Ritual Era</p>
          <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
            Made for <em className="font-normal italic text-ritual">you</em>
          </h1>
          <p className="mt-5 text-sm font-light leading-relaxed text-washed">
            We make every design only once, and we're happy to make it once more, just for you. Tell
            us what you'd like changed and we'll do our best to make it exactly as you wish.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
            {CHANGES.map(([title, text]) => (
              <li key={title} className="bg-ivory p-4">
                <p className="font-display text-lg text-ink">{title}</p>
                <p className="mt-1 text-xs font-light leading-relaxed text-washed">{text}</p>
              </li>
            ))}
          </ul>
          <StitchDivider className="my-10 max-w-xs" />
          <ol className="space-y-7">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="flex gap-5">
                <span className="font-display text-2xl leading-none text-sand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-display text-lg text-ink">{title}</p>
                  <p className="mt-1 text-sm font-light leading-relaxed text-washed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-xs font-light leading-relaxed text-taupe">
            Customised pieces are made specially for you, so they can't be exchanged or refunded
            except for manufacturing defects.
          </p>
        </header>

        <section aria-labelledby="mtm-form-title">
          <h2 id="mtm-form-title" className="mb-6 font-display text-2xl text-ink">
            Tell us what you'd like
          </h2>
          <MtmForm productSlug={product?.slug} productName={product?.name} />
        </section>
      </div>
    </div>
  );
}
