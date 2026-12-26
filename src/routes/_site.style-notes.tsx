import { Link, createFileRoute } from "@tanstack/react-router";
import { getCatalog, type CatalogProduct } from "@/lib/shop.functions";
import { CARE_NOTES, STYLE_NOTES, type StyleNote } from "@/lib/style-notes";
import { formatINR } from "@/lib/format";
import { Parallax, StitchDivider } from "@/components/site/motion";
import { useReveal } from "@/hooks/use-reveal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_site/style-notes")({
  head: () => ({
    meta: seo({
      title: "Style Notes",
      description:
        "Style Notes from The Ritual Era: one piece, many ways to wear it. Styling tricks to wear each piece with skirts, dresses, shirts and more.",
      image: "/media/founder-priyanka.webp",
    }),
  }),
  loader: () => getCatalog({ data: {} }),
  component: StyleNotes,
});

function StyleNotes() {
  const catalog = Route.useLoaderData();
  const ref = useReveal();
  const bySlug = new Map(catalog.map((p) => [p.slug, p]));
  const live = (slug: string) => {
    const p = bySlug.get(slug);
    return p && p.images[0] && p.sizes.some((s) => s.stock > 0) ? p : undefined;
  };
  // A piece that has sold or is hidden drops off the page.
  const notes = STYLE_NOTES.flatMap((note) => {
    const piece = live(note.piece);
    if (!piece) return [];
    const pairs = note.pairWith.map(live).filter((p): p is CatalogProduct => !!p);
    return [{ note, piece, pairs }];
  });

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <header className="stitch-lattice border-b border-border">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="eyebrow rise-in">Style Notes</p>
          <h1
            className="rise-in mt-4 max-w-3xl font-display text-5xl leading-[1.02] text-ritual sm:text-7xl"
            style={{ animationDelay: "0.12s" }}
          >
            One piece, <em className="font-normal italic">many ways</em>
          </h1>
          <p
            className="rise-in mt-5 max-w-xl text-[15px] font-light leading-relaxed text-deep-denim"
            style={{ animationDelay: "0.24s" }}
          >
            Our pieces are made to be worn often. Here's how we style each one: with a skirt, over a
            dress, on a shirt, and more, so one piece works across your whole wardrobe.
          </p>
          <nav
            aria-label="Style notes"
            className="rise-in -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            style={{ animationDelay: "0.36s" }}
          >
            {notes.map(({ note: n, piece }, i) => (
              <a
                key={n.piece}
                href={`#${n.piece}`}
                className="whitespace-nowrap rounded-[2px] border border-ink/15 bg-ivory/70 px-4 py-2 font-sans text-[13px] font-medium text-ink/80 transition-colors hover:border-ritual hover:bg-ritual hover:text-ivory"
              >
                <span className="mr-2 text-taupe">{String(i + 1).padStart(2, "0")}</span>
                {piece.name}
              </a>
            ))}
            <a
              href="#care"
              className="whitespace-nowrap rounded-[2px] border border-ink/15 bg-ivory/70 px-4 py-2 font-sans text-[13px] font-medium text-ink/80 transition-colors hover:border-ritual hover:bg-ritual hover:text-ivory"
            >
              Care rituals
            </a>
          </nav>
        </div>
      </header>

      {notes.map(({ note, piece, pairs }, i) => (
        <Story key={note.piece} note={note} piece={piece} index={i} pairs={pairs} />
      ))}

      {/* Care */}
      <section id="care" className="scroll-mt-24 border-y border-sand/60 bg-linen text-ink">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
          <div className="reveal max-w-2xl">
            <p className="eyebrow mb-3">Care rituals</p>
            <h2 className="font-display text-[2.2rem] leading-tight text-ink sm:text-5xl">
              Made to last, <em className="font-normal italic text-ritual">cared for</em> to last
              longer
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-5">
            {CARE_NOTES.map((c, i) => (
              <div
                key={c.fabric}
                className="reveal bg-ivory p-6"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="font-display text-xl italic text-ritual">{c.fabric}</p>
                <p className="mt-3 text-sm font-light leading-relaxed text-washed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-20 text-center sm:py-24">
        <StitchDivider className="mx-auto mb-10 max-w-xs" />
        <p className="font-display text-3xl text-ink sm:text-4xl">
          Need a second <em className="font-normal italic text-ritual">opinion?</em>
        </p>
        <p className="mt-4 text-sm font-light leading-relaxed text-washed">
          Send us a photo or tell us the occasion and we'll help you find the right piece, size or
          pairing.
        </p>
        <a
          href={`https://wa.me/919769728791?text=${encodeURIComponent("Hi! I'd love some styling help.")}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-[2px] bg-primary px-8 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-[#2a4a76]"
        >
          Ask us on WhatsApp
        </a>
      </section>
    </div>
  );
}

function Story({
  note,
  piece,
  index,
  pairs,
}: {
  note: StyleNote;
  piece: CatalogProduct;
  index: number;
  pairs: CatalogProduct[];
}) {
  const flip = index % 2 === 1;
  const detail = piece.images[1];
  return (
    <section
      id={note.piece}
      className={`scroll-mt-24 border-b border-border ${flip ? "bg-sand/25" : "bg-ivory"}`}
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20">
        {/* The piece, with a close-up when there is a second photo */}
        <div
          className={`relative lg:sticky lg:top-24 ${detail ? "pb-12" : ""} ${flip ? "lg:order-2" : ""}`}
        >
          <Link
            to="/product/$slug"
            params={{ slug: piece.slug }}
            aria-label={`View ${piece.name}`}
            className="reveal-img block"
          >
            <div
              className={`aspect-[4/5] overflow-hidden bg-sand/40 ${detail ? "w-[86%]" : "w-full"} ${flip ? "ml-auto" : ""}`}
            >
              <img
                src={piece.images[0]}
                alt={piece.name}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
            </div>
          </Link>
          {detail && (
            <Parallax
              speed={0.1}
              className={`absolute bottom-0 w-[38%] ${flip ? "left-0" : "right-0"}`}
            >
              <div className="aspect-[4/5] overflow-hidden border-[6px] border-ivory bg-sand/40 shadow-[0_24px_50px_-24px_rgba(15,34,51,0.4)]">
                <img
                  src={detail}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Parallax>
          )}
        </div>

        {/* Ways to wear it */}
        <div className={flip ? "lg:order-1" : ""}>
          <div className="reveal">
            <p className="font-sans text-sm font-medium text-taupe">
              Note {String(index + 1).padStart(2, "0")} · {note.kicker}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              {note.ways.length} ways to wear the{" "}
              <em className="font-normal italic text-ritual">{piece.name}</em>
            </h2>
            <p className="mt-5 text-[15px] font-light leading-relaxed text-deep-denim">
              {note.intro}
            </p>
          </div>

          <ol className="mt-10 space-y-7">
            {note.ways.map((t, i) => (
              <li
                key={t.title}
                className="reveal flex gap-5"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-dashed border-ritual/50 font-display text-sm italic text-ritual">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">{t.title}</h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-washed">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/product/$slug"
              params={{ slug: piece.slug }}
              className="inline-flex h-12 items-center justify-center rounded-[2px] bg-primary px-8 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-[#2a4a76]"
            >
              Shop the {piece.name} · {formatINR(piece.price)}
            </Link>
          </div>

          {pairs.length > 0 && (
            <div className="reveal mt-12">
              <p className="eyebrow mb-4 border-b border-dashed border-taupe/30 pb-3">
                Wear it with
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {pairs.map((p) => (
                  <Link
                    key={p.id}
                    to="/product/$slug"
                    params={{ slug: p.slug }}
                    className="group block"
                  >
                    <div className="img-zoom aspect-[4/5] bg-sand/40">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 text-[11px] leading-snug text-ink group-hover:text-ritual sm:text-xs">
                      {p.name}
                    </p>
                    <p className="text-[10px] font-light text-washed sm:text-[11px]">
                      {formatINR(p.price)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
