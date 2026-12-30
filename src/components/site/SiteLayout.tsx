import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { mapsUrl, telHref, whatsappUrl } from "@/store/catalog";
import { useStore } from "@/store/store";

import { Icon } from "./Icon";
import { CategoryLink, SITE_PAGES } from "./links";

function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-serif text-3xl font-semibold tracking-[0.22em] ${light ? "text-primary-foreground" : "text-primary"}`}
      >
        SHAGUN
      </span>
      <span className="mt-1 text-[0.58rem] uppercase tracking-[0.42em] text-gold">
        Women's Fashion
      </span>
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { data } = useStore();
  const { phone, address } = data.content;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="container-site flex items-center justify-between py-2 text-xs tracking-wide">
          <span className="flex min-w-0 items-center gap-2">
            <Icon name="pin" className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span className="truncate">{address}</span>
          </span>
          <a href={telHref(phone)} className="flex shrink-0 items-center gap-2 hover:text-gold">
            <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
            {phone}
          </a>
        </div>
      </div>
      <div className="container-site flex items-center justify-between gap-6 py-4">
        <Link to="/" aria-label="SHAGUN home" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {SITE_PAGES.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              activeOptions={{ exact: page.to === "/", includeSearch: false }}
              className="relative py-1 text-[0.78rem] uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-primary"
              activeProps={{
                className:
                  "text-primary! after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold",
                "aria-current": "page",
              }}
            >
              {page.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-sm border border-border text-primary xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav
          aria-label="Mobile"
          className="animate-fade-in border-t border-border bg-background xl:hidden"
        >
          <div className="container-site flex flex-col py-3">
            {SITE_PAGES.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: page.to === "/", includeSearch: false }}
                className="border-b border-border/60 py-3.5 text-sm uppercase tracking-[0.18em] text-foreground/80 last:border-b-0"
                activeProps={{ className: "text-primary! font-medium", "aria-current": "page" }}
              >
                {page.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { data } = useStore();
  const { content, categories } = data;
  const enabled = categories.filter((c) => c.enabled);

  return (
    <footer className="bg-primary-deep text-primary-foreground/80">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Brand light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{content.footerDescription}</p>
          <a
            href={content.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-gold hover:text-primary-foreground"
          >
            <Icon name="instagram" className="h-4 w-4" />
            Follow us on Instagram
          </a>
        </div>
        <div>
          <h3 className="font-sans text-xs uppercase tracking-[0.28em] text-gold">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {SITE_PAGES.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className="hover:text-primary-foreground">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs uppercase tracking-[0.28em] text-gold">Categories</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {enabled.map((category) => (
              <li key={category.id}>
                <CategoryLink category={category} className="hover:text-primary-foreground">
                  {category.name}
                </CategoryLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs uppercase tracking-[0.28em] text-gold">Visit Us</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={mapsUrl(content.address)}
                target="_blank"
                rel="noreferrer"
                className="leading-relaxed hover:text-primary-foreground"
              >
                {content.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={telHref(content.phone)} className="hover:text-primary-foreground">
                {content.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="whatsapp" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={whatsappUrl(content.phone)}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary-foreground"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} SHAGUN. All rights reserved.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
          <Link to="/admin/login" className="uppercase tracking-[0.2em] text-gold hover:text-primary-foreground">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FloatingContacts() {
  const { data } = useStore();
  const { phone, instagram } = data.content;
  const base =
    "flex h-12 w-12 items-center justify-center rounded-full text-primary-foreground shadow-card transition-transform duration-300 hover:-translate-y-1 hover:scale-105 sm:h-13 sm:w-13";
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="SHAGUN on Instagram"
        className={`${base} bg-accent text-accent-foreground!`}
      >
        <Icon name="instagram" />
      </a>
      <a
        href={whatsappUrl(phone)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with SHAGUN on WhatsApp"
        className={`${base} bg-whatsapp`}
      >
        <Icon name="whatsapp" />
      </a>
      <a href={telHref(phone)} aria-label="Call SHAGUN" className={`${base} bg-primary`}>
        <Icon name="phone" />
      </a>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContacts />
    </div>
  );
}
