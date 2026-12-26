import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/site/motion";
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  WhatsAppIcon,
} from "@/components/site/social-icons";

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setState("error");
      return;
    }
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("newsletter_subscribers").insert({ email });
    setState(error && error.code !== "23505" ? "error" : "done");
    if (!error || error.code === "23505") setEmail("");
  }

  if (state === "done") {
    return <p className="text-sm font-light text-washed">Thank you, you're on the list. ✦</p>;
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-sm" noValidate>
      <input
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setState("idle");
        }}
        placeholder="Your email address"
        aria-label="Email address"
        className="h-10 w-full rounded-none border border-ink/20 border-r-0 bg-ivory/80 px-3 text-sm font-light text-ink placeholder:text-taupe/60 focus:border-ritual focus:outline-none"
      />
      <button
        type="submit"
        className="h-10 whitespace-nowrap rounded-none bg-ritual px-5 font-sans text-[13px] font-medium text-ivory transition-colors hover:bg-[#2a4a76]"
      >
        Subscribe
      </button>
      {state === "error" && <p className="sr-only">Please enter a valid email.</p>}
    </form>
  );
}

const linkClass = "text-[13px] font-light text-washed transition-colors hover:text-ritual";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/theritualera", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com/theritualera.official", Icon: FacebookIcon },
  { label: "Pinterest", href: "https://in.pinterest.com/theritualera/", Icon: PinterestIcon },
  { label: "WhatsApp", href: "https://wa.me/919769728791", Icon: WhatsAppIcon },
];

const COLUMNS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { to: "/new-arrivals", label: "New arrivals" },
      { to: "/bestsellers", label: "Bestsellers" },
      { to: "/collections", label: "Collections" },
      { to: "/shop", label: "All clothing" },
      { to: "/style-notes", label: "Style notes" },
    ],
  },
  {
    title: "Help",
    links: [
      { to: "/track-order", label: "Track your order" },
      { to: "/contact", label: "Contact us" },
      { to: "/made-to-measure", label: "Made for you" },
      { to: "/about", label: "About the label" },
      { to: "/pop-ups", label: "Pop-ups & events" },
    ],
  },
  {
    title: "Policies",
    links: [
      { to: "/shipping-policy", label: "Shipping" },
      { to: "/returns-policy", label: "Returns & exchange" },
      { to: "/privacy-policy", label: "Privacy" },
      { to: "/terms", label: "Terms & conditions" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1.3fr_0.7fr_0.8fr_0.8fr_1.4fr] lg:gap-8">
        <div>
          <Logo className="h-auto w-36" />
          <p className="mt-4 max-w-xs text-[13px] font-light leading-relaxed text-washed">
            Elevated everyday silhouettes, designed and made in-house in Mumbai.
          </p>
          <ul className="mt-5 flex gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-ritual hover:bg-ritual hover:text-ivory"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-6 lg:contents">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-3">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <p className="font-display text-xl text-ink">
            Letters from the <em className="font-normal italic text-ritual">studio</em>
          </p>
          <p className="mb-4 mt-1.5 text-[13px] font-light leading-relaxed text-washed">
            New pieces, pop-ups and the story behind a stitch. No noise.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-4 pb-20 pt-4 text-center sm:flex-row sm:pb-4 sm:px-8 sm:text-left">
          <p className="font-sans text-xs text-taupe">© The Ritual Era · Mumbai, India</p>
          <p className="font-sans text-xs text-taupe">
            We don't design for a season. We design beyond it.
          </p>
        </div>
      </div>
    </footer>
  );
}
