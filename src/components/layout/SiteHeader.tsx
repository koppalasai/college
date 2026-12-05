"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Menu,
  Phone,
  X,
  ArrowRight,
} from "lucide-react";
import {
  MAIN_NAVIGATION,
  SITE_INFO,
  UTILITY_LINKS,
  type MainNavItem,
} from "@/data/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileExpanded, setMobileExpanded] = React.useState<string | null>(null);
  const navRef = React.useRef<HTMLDivElement>(null);

  const closeAll = React.useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, []);

  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const activeNavItem: MainNavItem | undefined = MAIN_NAVIGATION.find(
    (item) => item.label === openMenu && item.groups
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-white" ref={navRef}>
      {/* Slim Institutional Utility Bar */}
      <div className="bg-[var(--arta-charcoal)] text-white text-[11px] border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-x-5">
            <a
              href="tel:+916304694075"
              className="inline-flex items-center gap-1.5 font-medium text-white/90 hover:text-[var(--arta-gold)] transition-colors"
            >
              <Phone className="h-3 w-3 text-[var(--arta-gold)]" aria-hidden="true" />
              <span>Admissions: {SITE_INFO.phones.admissions}</span>
            </a>
          </div>

          <nav aria-label="Utility links" className="hidden md:flex items-center gap-5">
            {UTILITY_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-[var(--arta-gold)] transition-colors font-medium"
                >
                  {item.label}
                  <ExternalLink className="h-2.5 w-2.5 opacity-80" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-white/80 hover:text-[var(--arta-gold)] transition-colors font-medium"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>

      {/* Main Brand & Navigation Shell */}
      <div className="border-b border-[var(--arta-border)] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center min-w-0 focus-visible:rounded-md"
          >
            <Image
              src="/images/arta-navbar-logo.png"
              alt="Avanthi's Research & Technological Academy — Approved by AICTE, Recognized by the Govt. of A.P. & Affiliated to JNTUGV, Vizianagaram"
              width={600}
              height={128}
              className="h-10 sm:h-12 lg:h-14 w-auto max-w-full object-contain"
              priority
            />
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden xl:inline-block font-mono text-[11px] font-medium text-[var(--arta-muted)] border-r border-[var(--arta-border)] pr-3">
              EST. 2008 &bull; AISHE {SITE_INFO.aisheCode}
            </span>
            <Link
              href="/admissions#enquiry"
              onClick={closeAll}
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "hidden sm:inline-flex rounded-sm"
              )}
            >
              Admissions Enquiry
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border border-[var(--arta-border)] bg-white text-[var(--arta-charcoal)] hover:bg-[var(--arta-bg-warm)]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Sleek Editorial Desktop Navigation Bar */}
        <div className="hidden lg:block border-t border-[var(--arta-border)]/70 bg-white">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          >
            <ul className="flex items-center gap-1.5">
              {MAIN_NAVIGATION.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const hasDropdown = Boolean(item.groups?.length);
                const isOpen = openMenu === item.label;

                return (
                  <li
                    key={item.label}
                    onMouseEnter={() =>
                      hasDropdown ? setOpenMenu(item.label) : setOpenMenu(null)
                    }
                  >
                    {hasDropdown ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        aria-expanded={isOpen}
                        className={cn(
                          "inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold transition-colors border-b-2 cursor-pointer",
                          isActive || isOpen
                            ? "border-[var(--arta-maroon)] text-[var(--arta-maroon)]"
                            : "border-transparent text-[var(--arta-charcoal)] hover:text-[var(--arta-maroon)]"
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "inline-flex items-center px-3.5 py-2.5 text-sm font-semibold transition-colors border-b-2",
                          isActive
                            ? "border-[var(--arta-maroon)] text-[var(--arta-maroon)]"
                            : "border-transparent text-[var(--arta-charcoal)] hover:text-[var(--arta-maroon)]"
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      {activeNavItem && (
        <div
          onMouseLeave={() => setOpenMenu(null)}
          className="hidden lg:block absolute left-0 right-0 z-40 border-b border-[var(--arta-border-strong)] bg-white shadow-xl arta-animate-in"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-7">
            <div
              className={cn(
                "grid gap-8",
                activeNavItem.featured ? "col-span-8" : "col-span-12",
                activeNavItem.groups && activeNavItem.groups.length > 1
                  ? "grid-cols-2"
                  : "grid-cols-1"
              )}
            >
              {activeNavItem.groups?.map((group) => (
                <div key={group.title}>
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-[var(--arta-maroon)] border-b border-[var(--arta-border)] pb-1.5">
                    {group.title}
                  </p>
                  <ul className="grid gap-1">
                    {group.items.map((link) => (
                      <li key={link.href + link.label}>
                        <Link
                          href={link.href}
                          onClick={closeAll}
                          className="group flex items-start justify-between gap-2 rounded-sm p-2 hover:bg-[var(--arta-bg-warm)] transition-colors"
                        >
                          <div>
                            <span className="block text-sm font-semibold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)]">
                              {link.label}
                            </span>
                            {link.description && (
                              <span className="block text-xs text-[var(--arta-muted)] mt-0.5">
                                {link.description}
                              </span>
                            )}
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 mt-0.5 text-[var(--arta-muted)] group-hover:text-[var(--arta-maroon)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {activeNavItem.featured && (
              <div className="col-span-4 border-l border-[var(--arta-border)] pl-8 flex flex-col justify-between">
                <div>
                  <div className="arta-rule-gold mb-3" />
                  <h3 className="font-display text-lg font-bold text-[var(--arta-charcoal)]">
                    {activeNavItem.featured.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--arta-slate)]">
                    {activeNavItem.featured.description}
                  </p>
                </div>
                <Link
                  href={activeNavItem.featured.href}
                  onClick={closeAll}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "sm" }),
                    "mt-4 w-fit rounded-sm"
                  )}
                >
                  {activeNavItem.featured.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[var(--arta-border)] bg-white max-h-[calc(100vh-110px)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            {MAIN_NAVIGATION.map((item) => {
              const hasGroups = Boolean(item.groups?.length);
              const expanded = mobileExpanded === item.label;

              if (!hasGroups) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAll}
                    className="block rounded-sm px-3 py-2.5 text-sm font-semibold text-[var(--arta-charcoal)] hover:bg-[var(--arta-maroon-tint)] hover:text-[var(--arta-maroon)]"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="border-b border-[var(--arta-border)]/60 pb-1"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    aria-expanded={expanded}
                    className="flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm font-semibold text-[var(--arta-charcoal)] hover:bg-[var(--arta-bg-warm)]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        expanded && "rotate-180 text-[var(--arta-maroon)]"
                      )}
                    />
                  </button>

                  {expanded && (
                    <div className="pl-3 pr-2 pb-2 space-y-3">
                      {item.groups?.map((group) => (
                        <div key={group.title}>
                          <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--arta-maroon)]">
                            {group.title}
                          </p>
                          <ul className="space-y-0.5">
                            {group.items.map((link) => (
                              <li key={link.href + link.label}>
                                <Link
                                  href={link.href}
                                  onClick={closeAll}
                                  className="block rounded-sm px-2 py-2 text-xs font-medium text-[var(--arta-slate)] hover:bg-[var(--arta-maroon-tint)] hover:text-[var(--arta-maroon)]"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 border-t border-[var(--arta-border)] space-y-2">
              <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[var(--arta-muted)]">
                Quick Portals
              </p>
              <div className="grid grid-cols-2 gap-2">
                {UTILITY_LINKS.map((u) =>
                  u.external ? (
                    <a
                      key={u.label}
                      href={u.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border border-[var(--arta-border)] px-3 py-2 text-xs font-medium text-[var(--arta-charcoal)] inline-flex items-center justify-between"
                    >
                      {u.label}
                      <ExternalLink className="h-3 w-3 text-[var(--arta-maroon)]" />
                    </a>
                  ) : (
                    <Link
                      key={u.label}
                      href={u.href}
                      onClick={closeAll}
                      className="rounded-sm border border-[var(--arta-border)] px-3 py-2 text-xs font-medium text-[var(--arta-charcoal)]"
                    >
                      {u.label}
                    </Link>
                  )
                )}
              </div>
              <Link
                href="/admissions#enquiry"
                onClick={closeAll}
                className={cn(
                  buttonVariants({ variant: "primary", size: "md" }),
                  "w-full mt-2 rounded-sm"
                )}
              >
                Admissions Enquiry
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
