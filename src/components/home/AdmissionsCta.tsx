import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AdmissionsCta() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 border border-[var(--arta-border-strong)] rounded-sm overflow-hidden">
          <div className="lg:col-span-8 bg-[var(--arta-bg-warm)] p-8 sm:p-12 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--arta-maroon)]">
              Admissions 2026–2027
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-[var(--arta-charcoal)]">
              Begin Your Engineering or Management Journey at ARTA
            </h2>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--arta-slate)]">
              Merit-based admissions under Category-A (Convenor Quota via AP EAPCET, AP ICET, GATE &amp; AP PGCET), Category-B (Management Quota), and Diploma Lateral Entry.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[var(--arta-maroon)] text-white p-8 sm:p-10 flex flex-col justify-center gap-3.5 border-t lg:border-t-0 lg:border-l border-[var(--arta-maroon-dark)]">
            <Link
              href="/admissions#enquiry"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "w-full rounded-sm font-bold"
              )}
            >
              Submit Admissions Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+916304694075"
              className={cn(
                buttonVariants({ variant: "outlineLight", size: "lg" }),
                "w-full rounded-sm"
              )}
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {SITE_INFO.phones.admissions}
            </a>
            <p className="text-[11px] text-white/75 text-center pt-1">
              Office Hours: Mon–Sat, 09:00 AM – 06:00 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
