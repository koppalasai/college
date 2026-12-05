import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--arta-charcoal)] text-white border-t-4 border-[var(--arta-maroon)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Address Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 rounded-sm bg-white p-1">
                <Image
                  src="/images/arta-logo.jpg"
                  alt="ARTA Official Logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold leading-snug text-white">
                  {SITE_INFO.fullName}
                </p>
                <p className="text-xs text-[var(--arta-gold)] font-medium mt-0.5">
                  Sponsored by {SITE_INFO.societyName} (Est. {SITE_INFO.societyEstablishedYear})
                </p>
              </div>
            </div>

            <p className="text-[13px] leading-relaxed text-white/75">
              {SITE_INFO.affiliation}. AISHE {SITE_INFO.aisheCode} &bull; AICTE ID {SITE_INFO.aictePermanentId}.
            </p>

            <div className="space-y-3 pt-1 text-[13px] text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--arta-gold)] mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--arta-gold)]" />
                <span>
                  <a
                    href="tel:+916304694075"
                    className="hover:text-[var(--arta-gold)] transition-colors"
                  >
                    {SITE_INFO.phones.admissions}
                  </a>{" "}
                  (Admissions &amp; Office)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-3.5 py-1.5 text-xs font-medium text-white hover:border-[var(--arta-gold)] hover:text-[var(--arta-gold)] transition-colors"
              >
                Facebook
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-3.5 py-1.5 text-xs font-medium text-white hover:border-[var(--arta-gold)] hover:text-[var(--arta-gold)] transition-colors"
              >
                Instagram
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--arta-gold)] mb-4">
              Institution
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li><Link href="/about" className="hover:text-white transition-colors">About ARTA</Link></li>
              <li><Link href="/vision-mission" className="hover:text-white transition-colors">Vision &amp; Mission</Link></li>
              <li><Link href="/leadership" className="hover:text-white transition-colors">Leadership &amp; Principal</Link></li>
              <li><Link href="/admissions" className="hover:text-white transition-colors">Admissions 2026–27</Link></li>
              <li><Link href="/facilities" className="hover:text-white transition-colors">Campus &amp; Facilities</Link></li>
              <li><Link href="/campus-life" className="hover:text-white transition-colors">Campus Life &amp; Events</Link></li>
              <li><Link href="/alumni" className="hover:text-white transition-colors">Alumni Association</Link></li>
            </ul>
          </div>

          {/* Academics */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--arta-gold)] mb-4">
              Departments &amp; Academics
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li><Link href="/academics" className="hover:text-white transition-colors">All Academic Programs</Link></li>
              <li><Link href="/departments/cse" className="hover:text-white transition-colors">Computer Science &amp; Engineering</Link></li>
              <li><Link href="/departments/cse-aiml" className="hover:text-white transition-colors">CSE (AI &amp; ML)</Link></li>
              <li><Link href="/departments/cse-cyber-security" className="hover:text-white transition-colors">CSE (Cyber Security)</Link></li>
              <li><Link href="/departments/ece" className="hover:text-white transition-colors">Electronics &amp; Communication (ECE)</Link></li>
              <li><Link href="/departments/eee" className="hover:text-white transition-colors">Electrical &amp; Electronics (EEE)</Link></li>
              <li><Link href="/departments/mech" className="hover:text-white transition-colors">Mechanical Engineering</Link></li>
              <li><Link href="/departments/mba" className="hover:text-white transition-colors">MBA (Management Studies)</Link></li>
            </ul>
          </div>

          {/* Resources & Governance */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--arta-gold)] mb-4">
              Resources &amp; Governance
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li><Link href="/notifications" className="hover:text-white transition-colors">Notifications &amp; Circulars</Link></li>
              <li><Link href="/exams" className="hover:text-white transition-colors">Examinations &amp; Study Corner</Link></li>
              <li><Link href="/placements" className="hover:text-white transition-colors">Training &amp; Placements</Link></li>
              <li><Link href="/research" className="hover:text-white transition-colors">Research &amp; Innovation (R&amp;D)</Link></li>
              <li><Link href="/iqac" className="hover:text-white transition-colors">IQAC &amp; Quality Assurance</Link></li>
              <li><Link href="/committees" className="hover:text-white transition-colors">Statutory Committees</Link></li>
              <li><Link href="/disclosures" className="hover:text-white transition-colors">Mandatory Disclosures &amp; RTI</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0b0906]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 py-4 text-xs text-white/65 sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} {SITE_INFO.fullName}, Vizianagaram. Institutional Redesign Demo.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={SITE_INFO.officialPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--arta-gold)] transition-colors"
            >
              Official Portal (arta.ac.in)
            </a>
            <span>&bull;</span>
            <Link href="/disclosures" className="hover:text-[var(--arta-gold)] transition-colors">
              RTI &amp; Disclosures
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
