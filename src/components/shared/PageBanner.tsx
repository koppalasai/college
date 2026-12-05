import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
}

export function PageBanner({
  breadcrumbs,
  eyebrow,
  title,
  description,
}: PageBannerProps) {
  return (
    <section className="border-b border-[var(--arta-border)] bg-[var(--arta-bg-warm)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--arta-muted)]">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[var(--arta-maroon)] transition-colors"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label + idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[var(--arta-border-strong)]" aria-hidden="true" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[var(--arta-maroon)] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[var(--arta-maroon)]">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)] mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[var(--arta-charcoal)]">
            {title}
          </h1>
          <div className="arta-rule-gold mt-3 mb-4" />
          <p className="text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
