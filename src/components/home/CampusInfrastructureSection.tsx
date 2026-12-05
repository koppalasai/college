import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CampusInfrastructureSection() {
  return (
    <section className="bg-[var(--arta-bg-warm)] py-16 sm:py-24 border-b border-[var(--arta-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Campus &amp; Infrastructure
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[var(--arta-charcoal)]">
              Spaces Designed for Study, Living &amp; Athletics
            </h2>
            <div className="arta-rule-gold mt-3" />
          </div>
          <Link
            href="/facilities"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-sm bg-white")}
          >
            Explore All Facilities
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Photographic Bento Storytelling Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Primary Hero Feature: Central Library (7 cols) */}
          <Link
            href="/facilities#library"
            className="group lg:col-span-7 relative overflow-hidden rounded-sm border border-[var(--arta-border-strong)] bg-[var(--arta-charcoal)] min-h-[340px] sm:min-h-[420px] flex flex-col justify-end"
          >
            <Image
              src="/images/facilities/library-2.jpg"
              alt="ARTA Central Library reading hall"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(18,15,10,0.05) 35%, rgba(18,15,10,0.88) 100%)",
              }}
            />
            <div className="relative p-6 sm:p-8 text-white">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--arta-gold)]">
                SOUL 3.0 Automated &bull; 24,404 Volumes &bull; 2,921 E-Journals
              </p>
              <div className="mt-1.5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    Central Library &amp; Digital Repository
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 max-w-lg">
                    531 sq.m. reading hall with 150 seating capacity, DELNET e-resources, and 1 Gbps high-speed connectivity.
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--arta-gold)]" />
              </div>
            </div>
          </Link>

          {/* Right Stacked Pair: Hostels + Transport Fleet (5 cols) */}
          <div className="lg:col-span-5 grid gap-5">
            <Link
              href="/facilities#hostels"
              className="group relative overflow-hidden rounded-sm border border-[var(--arta-border-strong)] bg-[var(--arta-charcoal)] min-h-[200px] flex flex-col justify-end"
            >
              <Image
                src="/images/facilities/hostel-campus.jpg"
                alt="Separate Boys and Girls Hostels campus residential living"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(18,15,10,0.05) 30%, rgba(18,15,10,0.88) 100%)",
                }}
              />
              <div className="relative p-5 text-white flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--arta-gold)]">
                    Residential Living
                  </p>
                  <h3 className="font-display text-lg font-bold mt-0.5">
                    Separate Boys &amp; Girls Hostels
                  </h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    24&times;7 power backup, wardens, reading rooms &amp; gym access.
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--arta-gold)]" />
              </div>
            </Link>

            <Link
              href="/facilities#transport"
              className="group relative overflow-hidden rounded-sm border border-[var(--arta-border-strong)] bg-[var(--arta-charcoal)] min-h-[200px] flex flex-col justify-end"
            >
              <Image
                src="/images/facilities/transport-1.jpg"
                alt="ARTA 12-bus institutional transport fleet"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(18,15,10,0.05) 30%, rgba(18,15,10,0.88) 100%)",
                }}
              />
              <div className="relative p-5 text-white flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--arta-gold)]">
                    3 Districts Covered
                  </p>
                  <h3 className="font-display text-lg font-bold mt-0.5">
                    12-Bus Institutional Transport Fleet
                  </h3>
                  <p className="text-xs text-white/80 mt-0.5">
                    Daily scheduled routes across Visakhapatnam, Vizianagaram &amp; Srikakulam.
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--arta-gold)]" />
              </div>
            </Link>
          </div>

          {/* Bottom Row: 3 Distinct Clean Photo Strips (Labs, Cricket & Sports, Canteen/Gym) */}
          <Link
            href="/facilities#laboratories"
            className="group lg:col-span-4 bg-white border border-[var(--arta-border)] rounded-sm overflow-hidden hover:border-[var(--arta-maroon)] transition-colors"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/departments/csc-workshop.jpg"
                alt="Computing laboratories and hands-on technical workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)]">
                  Computing &amp; Engineering Labs
                </h3>
                <p className="text-xs text-[var(--arta-muted)] mt-0.5">
                  24-hour internet, VLSI, CAD/CAM &amp; full-stack workshops
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--arta-muted)] group-hover:text-[var(--arta-maroon)]" />
            </div>
          </Link>

          <Link
            href="/facilities#sports"
            className="group lg:col-span-4 bg-white border border-[var(--arta-border)] rounded-sm overflow-hidden hover:border-[var(--arta-maroon)] transition-colors"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/facilities/sports-1.jpg"
                alt="National-level cricket stadium and sports complex at ARTA"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)]">
                  Cricket Stadium &amp; Indoor Arena
                </h3>
                <p className="text-xs text-[var(--arta-muted)] mt-0.5">
                  Cricket stadium, 3 nets, football, hockey, badminton &amp; gym
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--arta-muted)] group-hover:text-[var(--arta-maroon)]" />
            </div>
          </Link>

          <Link
            href="/facilities#canteen"
            className="group lg:col-span-4 bg-white border border-[var(--arta-border)] rounded-sm overflow-hidden hover:border-[var(--arta-maroon)] transition-colors"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/facilities/canteen-2.jpg"
                alt="Hygienic campus canteen and student dining"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--arta-charcoal)] group-hover:text-[var(--arta-maroon)]">
                  Canteen, Gym &amp; Medical Dispensary
                </h3>
                <p className="text-xs text-[var(--arta-muted)] mt-0.5">
                  Hygienic meals, hostel gym &amp; 24&times;7 medical dispensary
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--arta-muted)] group-hover:text-[var(--arta-maroon)]" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
