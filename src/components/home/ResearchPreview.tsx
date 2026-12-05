import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Cpu, Handshake, ScrollText } from "lucide-react";
import { FUNCTIONAL_MOUS, RESEARCH_HIGHLIGHTS } from "@/data/governance";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ResearchPreview() {
  const highlights = [
    {
      icon: ScrollText,
      title: "R&D Wing & Ethical Research Policy",
      description:
        "Supports faculty, Ph.D. scholars, and undergraduate project teams across AI/ML, Renewable Energy, Robotics, Embedded Systems, and Smart Materials.",
    },
    {
      icon: Handshake,
      title: `${FUNCTIONAL_MOUS.length} Functional Industry Collaborations`,
      description:
        "Active MoUs with Bharat Blockchain Network (IDS), C-DAC IoT & NIELIT 3D Printing/CAD (via CSC India), HMI Engineering Services, MK Embedded Solutions & Syntizen Technologies.",
    },
    {
      icon: Cpu,
      title: "Innovation, Patents & Annual Publications",
      description:
        "Institution's Innovation Council (IIC) & Tech Visista project expos foster prototyping; 25+ filed patents and 2018–25 publications are documented for institutional PDF verification.",
    },
  ];

  return (
    <section className="bg-[var(--arta-charcoal)] text-white py-16 sm:py-24 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Featured Innovation Story */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-gold)]">
                Research &amp; Innovation
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white">
                R&amp;D Cell, Innovation Council &amp; Industry MoUs
              </h2>
              <div className="mt-4 h-0.5 w-14 bg-[var(--arta-gold)]" />
            </div>

            <div className="overflow-hidden rounded-sm border border-white/15 bg-black/40">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/events/techfest-2.jpg"
                  alt="ARTA engineering students presenting Smart Road 2.0 electrical prototype"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-white/10 px-5 py-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--arta-gold)]">
                  Featured Innovation Showcase
                </p>
                <p className="mt-1 text-sm text-white/85">
                  Student hardware &amp; solar-powered &ldquo;Smart Road 2.0&rdquo; electrical prototype presented at Tech Visista.
                </p>
              </div>
            </div>
          </div>

          {/* Right Spacious, Readable Research Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <p className="text-base leading-relaxed text-white/85">
              {RESEARCH_HIGHLIGHTS.overview}
            </p>

            <div className="divide-y divide-white/15 border-t border-b border-white/15">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="py-5 flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-[var(--arta-gold)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/research"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "md" }),
                  "rounded-sm font-bold"
                )}
              >
                Explore Research &amp; 12 MoUs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/iqac"
                className={cn(
                  buttonVariants({ variant: "outlineLight", size: "md" }),
                  "rounded-sm"
                )}
              >
                IQAC &amp; Quality Audits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
