import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { getCatalog, type CatalogProduct } from "@/lib/shop.functions";
import {
  CARE_NOTES,
  STYLE_NOTES,
  STYLE_PHOTO_BASE,
  STYLE_PHOTO_EXTENSIONS,
  type StyleLook,
} from "@/lib/style-notes";
import { formatINR } from "@/lib/format";
import { StitchDivider } from "@/components/site/motion";
import { useReveal } from "@/hooks/use-reveal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_site/style-notes")({
  head: () => ({
    meta: seo({
      title: "Style Notes",
      description:
        "Style Notes from The Ritual Era: one piece, many ways to wear it, with skirts, dresses, shirts and more.",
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
    const looks = note.looks.map((look) => ({
      look,
      pair: look.pair ? live(look.pair) : undefined,
    }));
    return [{ piece, looks }];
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

          <nav
            aria-label="Style notes"
            className="rise-in -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            style={{ animationDelay: "0.36s" }}
          >
            {notes.map(({ piece }, i) => (
              <a
                key={piece.slug}
                href={`#${piece.slug}`}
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

      {notes.map(({ piece, looks }, i) => (
        <Story key={piece.slug} piece={piece} looks={looks} index={i} />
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
  piece,
  looks,
  index,
}: {
  piece: CatalogProduct;
  looks: { look: StyleLook; pair: CatalogProduct | undefined }[];
  index: number;
}) {
  return (
    <section
      id={piece.slug}
      className={`scroll-mt-24 border-b border-border ${index % 2 ? "bg-sand/25" : "bg-ivory"}`}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
        <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{piece.name}</h2>
          <Link
            to="/product/$slug"
            params={{ slug: piece.slug }}
            className="inline-flex h-11 items-center justify-center rounded-[2px] bg-primary px-6 font-sans text-sm font-medium text-primary-foreground transition-colors hover:bg-[#2a4a76]"
          >
            Shop · {formatINR(piece.price)}
          </Link>
        </div>
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
          <Tile label="The piece" to={piece.slug}>
            <img
              src={piece.images[0]}
              alt={piece.name}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover"
            />
          </Tile>
          {looks.map(({ look, pair }) => (
            <LookTile key={look.photo} look={look} piece={piece} pair={pair} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({ label, to, children }: { label: string; to: string; children: React.ReactNode }) {
  return (
    <Link
      to="/product/$slug"
      params={{ slug: to }}
      className="group block w-[62vw] flex-none snap-start sm:w-auto"
    >
      <div className="img-zoom aspect-[4/5] overflow-hidden bg-sand/40">{children}</div>
      <p className="mt-3 font-display text-lg italic text-ink group-hover:text-ritual">{label}</p>
    </Link>
  );
}

/*
 * A look: the styled photo from Shopify Files if it has been uploaded (tries each file type
 * in turn), otherwise the piece beside its pairing, otherwise nothing.
 */
function LookTile({
  look,
  piece,
  pair,
}: {
  look: StyleLook;
  piece: CatalogProduct;
  pair: CatalogProduct | undefined;
}) {
  const [attempt, setAttempt] = useState(0);
  const ext = STYLE_PHOTO_EXTENSIONS[attempt];

  if (ext) {
    return (
      <Tile label={look.label} to={piece.slug}>
        <img
          src={`${STYLE_PHOTO_BASE}${look.photo}.${ext}`}
          alt={`${piece.name}, ${look.label.toLowerCase()}`}
          loading="lazy"
          onError={() => setAttempt((a) => a + 1)}
          // A server-rendered image can fail before React attaches onError; catch that here.
          ref={(el) => {
            if (el?.complete && el.naturalWidth === 0) setAttempt((a) => a + 1);
          }}
          className="h-full w-full object-cover"
        />
      </Tile>
    );
  }
  if (!pair) return null;
  return (
    <Tile label={`${look.label} · ${pair.name}`} to={pair.slug}>
      <div className="grid h-full grid-cols-2 gap-px bg-ivory">
        <img
          src={piece.images[0]}
          alt={piece.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <img
          src={pair.images[0]}
          alt={pair.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    </Tile>
  );
}
