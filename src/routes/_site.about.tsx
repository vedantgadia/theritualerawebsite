import { Link, createFileRoute } from "@tanstack/react-router";
import { Logo, Parallax, ScrollWords, StitchDivider } from "@/components/site/motion";
import { useReveal } from "@/hooks/use-reveal";
import { whatsappLink } from "@/lib/contact";
import { getCatalog, type CatalogProduct } from "@/lib/shop.functions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: seo({
      title: "About Us",
      description:
        "The Ritual Era is contemporary womenswear for women who dress for themselves, designed and made in-house in Mumbai in limited quantities, never mass produced.",
      image: "/media/founder-priyanka.webp",
    }),
  }),
  loader: async () => ({ looks: pickLooks(await getCatalog({ data: { sort: "newest" } })) }),
  component: About,
});

/*
 * The two "Our story" photos come from pieces that are live and in stock right now,
 * so a piece that has sold never shows here. One top and one dress where possible.
 */
/* Chosen hero pieces, shown first while they are live; the rest fill in automatically. */
const PREFERRED_LOOKS = ["amaya-shirt", "daisy-shirt"];

function pickLooks(products: CatalogProduct[]): CatalogProduct[] {
  const live = products.filter((p) => p.images[0] && p.sizes.some((s) => s.stock > 0));
  const preferred = PREFERRED_LOOKS.map((slug) => live.find((p) => p.slug === slug)).find(Boolean);
  const picks: CatalogProduct[] = preferred ? [preferred] : [];
  for (const cat of ["tops-shirts", "dresses"]) {
    if (picks.some((x) => x.categorySlugs.includes(cat))) continue;
    const p = live.find((x) => x.categorySlugs.includes(cat) && !picks.includes(x));
    if (p) picks.push(p);
  }
  for (const p of live) if (picks.length < 2 && !picks.includes(p)) picks.push(p);
  return picks.slice(0, 2);
}

const PILLARS = [
  {
    title: "Fabric-led design",
    body: "Modern silhouettes in interesting fabrics and textures, from Indian textiles like ajrakh, chanderi and hakoba to denim, linen and crochet.",
  },
  {
    title: "Made in-house in Mumbai",
    body: "Designed and stitched in our own studio, in limited quantities and never mass produced, so we choose every fabric and check every seam.",
  },
  {
    title: "Made for you",
    body: "Select pieces can be made to order, or customised in size, length or fabric.",
  },
  {
    title: "Always something new",
    body: "Fresh pieces arrive often, and once a design sells out, it rarely comes back. Find the one that feels like you before someone else does.",
  },
];

function About() {
  const ref = useReveal();
  const { looks } = Route.useLoaderData();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      {/* The logo, stitched in */}
      <section className="stitch-lattice border-b border-border">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center sm:py-28">
          <p className="eyebrow rise-in">About Us</p>
          <Logo animate className="mt-10 h-auto w-[78%] max-w-[520px]" />
          <p
            className="rise-in mt-10 font-display text-2xl italic text-ritual sm:text-3xl"
            style={{ animationDelay: "1.6s" }}
          >
            Her Forever Prêt.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
        <ScrollWords
          text="The Ritual Era is contemporary womenswear for women who dress for themselves."
          className="font-display text-[1.75rem] leading-[1.3] text-ink sm:text-[2.6rem]"
        />
        <p className="reveal mx-auto mt-8 max-w-2xl text-[17px] font-normal leading-[1.8] text-deep-denim sm:text-lg">
          Designed and made in-house in Mumbai, our pieces pair modern silhouettes with interesting
          fabrics, textures and Indian textiles. Each design is made in limited quantities, to be
          worn often and kept for years.
        </p>
        <StitchDivider className="mx-auto mt-14 max-w-xs" />
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-20">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {looks.map((p, i) => {
            const img = (
              <Link to="/product/$slug" params={{ slug: p.slug }} className="reveal-img block">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </Link>
            );
            return i === 0 ? (
              <div key={p.slug}>{img}</div>
            ) : (
              <Parallax key={p.slug} speed={0.08} className="mt-12">
                {img}
              </Parallax>
            );
          })}
        </div>
        <div className="reveal max-w-lg space-y-5 text-[17px] font-normal leading-[1.8] text-deep-denim sm:text-lg">
          <p className="eyebrow">Our story</p>
          <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
            Getting dressed is a daily ritual. We make the pieces worth reaching for.
          </h2>
          <p>
            The Ritual Era is a contemporary womenswear label, designed and made in-house in Mumbai.
            We make smart, everyday clothes with a distinctive edge: comfortable, versatile and made
            to last beyond a season.
          </p>
          <p>
            We believe style isn't about becoming someone new every day. It's about coming back to
            yourself. So we don't chase trends or fill racks.
          </p>
          <p className="font-display text-xl italic text-ink">
            We make fewer things, and we make them well.
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="stitch-lattice border-y border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div className="reveal mx-auto w-full max-w-sm">
            <div className="reveal-img aspect-[4/5] overflow-hidden rounded-t-[999px] bg-sand/40">
              <img
                src="/media/founder-priyanka.webp"
                alt="Priyanka Bhartia, founder of The Ritual Era, at her desk in the studio"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="reveal max-w-md">
            <p className="eyebrow mb-3">The founder</p>
            <h2 className="font-display text-4xl text-ink">Priyanka Bhartia</h2>
            <p className="mt-1 font-sans text-base text-taupe">Founder &amp; Designer</p>
            <div className="mt-6 space-y-4 text-[17px] font-normal leading-[1.8] text-deep-denim sm:text-lg">
              <p>
                Priyanka studied fashion at De Montfort University in Leicester, UK. She started The
                Ritual Era to reimagine everyday dressing: clothes that feel distinctive yet
                effortless, made with care and designed to stay relevant long after trends move on.
              </p>
              <p>
                She loves working with fabric, pairing Indian textiles, denim and contemporary
                materials in unexpected ways to create pieces that feel modern and personal. She is
                part of every piece, from the first sketch to the final stitch.
              </p>
              <p className="font-display text-xl italic text-ink">
                "We don't design for a season. We design beyond it."
              </p>
            </div>
            <p className="mt-6 font-script text-5xl text-ritual">Priyanka</p>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <div className="reveal-img">
            <img
              src="/media/craft.jpg"
              alt="Hands sashiko-stitching dark denim"
              loading="lazy"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
          <div className="space-y-10">
            <div className="reveal">
              <p className="eyebrow mb-3">What we do</p>
              <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
                Small collections. Thoughtful pieces. Made{" "}
                <em className="font-normal italic text-ritual">for you</em>.
              </h2>
            </div>
            {PILLARS.map((p, i) => (
              <div key={p.title} className="reveal flex gap-6">
                <span className="font-display text-3xl text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{p.title}</h3>
                  <p className="mt-2 text-base font-normal leading-[1.75] text-washed sm:text-[17px]">
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-sand/40">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <p className="font-display text-3xl text-ink">Your everyday ritual starts here.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/new-arrivals"
              className="inline-flex h-12 items-center justify-center rounded-[2px] bg-primary px-8 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-[#2a4a76]"
            >
              Explore new arrivals
            </Link>
            <a
              href={whatsappLink("Hi! I'd love to know more about The Ritual Era.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-[2px] border border-ink/25 px-8 font-sans text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
