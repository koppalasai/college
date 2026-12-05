import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, GraduationCap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative bg-[var(--arta-bg-warm)] border-b border-[var(--arta-border)] overflow-hidden">
      {/* Subtle ARTA Seal-Inspired Concentric & Laurel Arc Geometry (Abstract Brand Language) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-28 -top-24 h-[520px] w-[520px] text-[var(--arta-maroon)] opacity-[0.06]"
        fill="none"
      >
        <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="2" />
        <circle cx="300" cy="300" r="196" stroke="#8f7200" strokeWidth="1.5" strokeDasharray="6 8" />
        <path
          d="M110 340 C130 455 210 520 300 528 C390 520 470 455 490 340"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M145 360 C165 445 228 492 300 498 C372 492 435 445 455 360"
          stroke="#8f7200"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Typographic Stage */}
          <div className="lg:col-span-6 space-y-6 arta-animate-in">
            <div className="inline-flex items-center gap-2.5 border-l-2 border-[var(--arta-maroon)] pl-3 text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              <span>Avanthi&apos;s Research &amp; Technological Academy</span>
            </div>

            <h1 className="font-display text-[25px] sm:text-[36px] lg:text-[33px] xl:text-[42px] font-extrabold leading-[1.14] tracking-tight text-[var(--arta-charcoal)]">
              <span className="block">Engineering Excellence.</span>
              <span className="block text-[var(--arta-maroon)]">Research with Purpose.</span>
              <span className="block">Education for Impact.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--arta-slate)]">
              Established in 2008 at Basavapalem, Bhogapuram, Vizianagaram, ARTA unites AICTE-approved engineering and management programs with JNTU-GV academic rigor and hands-on technical training.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/academics"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "rounded-sm"
                )}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Explore Academics
              </Link>
              <Link
                href="/admissions#enquiry"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-sm border-[var(--arta-charcoal)] text-[var(--arta-charcoal)] hover:bg-[var(--arta-charcoal)] hover:text-white"
                )}
              >
                Admissions Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-4 border-t border-[var(--arta-border)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--arta-muted)]">
              <span className="font-semibold text-[var(--arta-charcoal)]">
                AICTE ID: 1-4814144
              </span>
              <span>&bull;</span>
              <span className="font-semibold text-[var(--arta-charcoal)]">
                Affiliated to JNTU-GV
              </span>
              <span>&bull;</span>
              <span className="font-semibold text-[var(--arta-charcoal)]">
                AISHE C-17988
              </span>
            </div>
          </div>

          {/* Right Single Authentic Campus Photograph Stage */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-[var(--arta-border-strong)] bg-white shadow-sm">
              <div className="relative aspect-[16/11] w-full">
                <Image
                  src="/images/events/techfest-1.jpg"
                  alt="Founder Sri M Srinivasa Rao Garu reviewing student engineering prototypes at ARTA"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[var(--arta-border)] bg-white px-5 py-3.5">
                <p className="text-xs text-[var(--arta-slate)]">
                  Student engineering prototypes reviewed during Tech Visista at ARTA, Vizianagaram.
                </p>
                <Link
                  href="/gallery"
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[var(--arta-maroon)] hover:underline"
                >
                  Campus Gallery
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
