"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, Search, User, X } from "lucide-react";
import { business, dealerNav, primaryNav, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/format";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useSearch } from "@/components/search/SearchProvider";
import { SavedLink } from "./SavedLink";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dealersOpen, setDealersOpen] = useState(false);
  const dealersRef = useRef<HTMLDivElement>(null);
  const { open: openSearch } = useSearch();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDealersOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDealersOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dealersRef.current && !dealersRef.current.contains(e.target as Node)) setDealersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  const dealersActive = dealerNav.some((d) => isActive(pathname, d.href));
  const solid = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Subtle concept disclosure */}
      <div
        className={cn(
          "overflow-hidden border-b border-white/5 bg-ink text-center text-[0.6875rem] tracking-wide text-mist transition-all duration-500 ease-luxe",
          solid ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
        )}
      >
        <p className="container-luxe py-2">
          Independent concept redesign · Not affiliated with {business.legalName} · Listing snapshot &amp; demo forms
        </p>
      </div>

      <div
        className={cn(
          "transition-colors duration-500 ease-luxe",
          solid ? "border-b border-white/10 bg-ink/90 backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="container-luxe flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="Vozilo Motors — home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden min-[1320px]:block">
            <ul className="flex items-center gap-1">
              {primaryNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} active={isActive(pathname, item.href)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <div ref={dealersRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={dealersOpen}
                    aria-controls="dealers-menu"
                    onClick={() => setDealersOpen((o) => !o)}
                    className={cn(
                      "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors 2xl:px-3.5",
                      dealersActive ? "text-white" : "text-silver hover:text-white",
                    )}
                  >
                    Dealers
                    <ChevronDown
                      aria-hidden
                      className={cn("size-3.5 transition-transform duration-300", dealersOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence>
                    {dealersOpen && (
                      <motion.div
                        id="dealers-menu"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.3 }}
                        className="absolute left-1/2 top-full mt-3 w-80 -translate-x-1/2 rounded-2xl border border-white/10 bg-charcoal/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
                      >
                        <ul>
                          {dealerNav.map((d) => (
                            <li key={d.href}>
                              <Link
                                href={d.href}
                                className="block rounded-xl px-4 py-3 transition-colors hover:bg-white/5"
                              >
                                <span className="block text-sm font-semibold text-white">{d.label}</span>
                                <span className="mt-0.5 block text-xs text-mist">{d.description}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
              {primaryNav.slice(5).map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} active={isActive(pathname, item.href)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={business.phoneHref}
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[0.8125rem] font-medium text-silver transition-colors hover:text-white 2xl:flex"
            >
              <Phone aria-hidden className="size-3.5" />
              {business.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search vehicles, articles and pages"
              aria-keyshortcuts="/ Control+K Meta+K"
              className="group flex h-11 items-center gap-2 rounded-full border border-white/15 px-3.5 text-[0.8125rem] font-medium text-silver transition-colors hover:border-white/40 hover:text-white sm:px-4"
            >
              <Search aria-hidden className="size-4" />
              <span className="hidden 2xl:inline">Search</span>
              <kbd aria-hidden className="ml-1 hidden rounded border border-white/15 px-1.5 py-0.5 text-[0.625rem] text-mist group-hover:text-silver 2xl:block">/</kbd>
            </button>
            <SavedLink />
            <Link
              href="/account"
              aria-label="Account"
              aria-current={isActive(pathname, "/account") ? "page" : undefined}
              className="hidden size-11 place-items-center rounded-full border border-white/15 text-silver transition-colors hover:border-white/40 hover:text-white md:grid 2xl:size-auto 2xl:gap-2 2xl:border-transparent 2xl:px-3 2xl:py-2 2xl:text-[0.8125rem] 2xl:font-medium"
            >
              <span className="flex items-center gap-2">
                <User aria-hidden className="size-4" />
                <span className="hidden 2xl:inline">Account</span>
              </span>
            </Link>
            <a
              href={whatsappUrl("Hello Vozilo Motors, I would like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.8125rem] font-semibold text-ink transition-colors hover:bg-silver sm:flex"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-white min-[1320px]:hidden"
            >
              {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-ink min-[1320px]:hidden lg:top-20"
          >
            <nav aria-label="Mobile" className="container-luxe flex min-h-full flex-col py-8">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openSearch();
                }}
                className="mb-6 flex h-14 items-center gap-3 rounded-full border border-white/15 px-5 text-left text-silver"
              >
                <Search aria-hidden className="size-5" /> Search vehicles, articles…
              </button>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {[{ label: "Home", href: "/" }, ...primaryNav.slice(0, 5), ...dealerNav, ...primaryNav.slice(5), { label: "Account", href: "/account" }].map(
                  (item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.5 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-4 font-display text-3xl transition-colors",
                          isActive(pathname, item.href) ? "text-white" : "text-silver hover:text-white",
                        )}
                      >
                        {item.label}
                        <span aria-hidden className="text-xs font-sans text-mist">
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.li>
                  ),
                )}
              </ul>
              <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                <a
                  href={business.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold"
                >
                  <Phone aria-hidden className="size-4" /> Call {business.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl("Hello Vozilo Motors, I would like to make an enquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-ink"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative whitespace-nowrap rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors 2xl:px-3.5",
        active ? "text-white" : "text-silver hover:text-white",
      )}
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-underline"
          aria-hidden
          className="absolute inset-x-3 -bottom-0.5 h-px bg-white"
        />
      )}
    </Link>
  );
}

/**
 * Shown for a moment on pages whose address is only known at request time (e.g. the member listing editor),
 * where the full header needs the current path to highlight the active link.
 */
export function HeaderFallback() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="overflow-hidden border-b border-white/5 bg-ink text-center text-[0.6875rem] tracking-wide text-mist">
        <p className="container-luxe py-2">
          Independent concept redesign · Not affiliated with {business.legalName} · Listing snapshot &amp; demo forms
        </p>
      </div>
      <div className="container-luxe flex h-[4.5rem] items-center lg:h-20">
        <Link href="/" aria-label="Vozilo Motors — home">
          <Logo />
        </Link>
      </div>
    </header>
  );
}
