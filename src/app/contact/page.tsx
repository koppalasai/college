import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Avanthi's Research & Technological Academy, Basavapalem Village, Bhogapuram Mandal, Vizianagaram — admissions helpline, office phones & office hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Contact Us" }]}
        eyebrow="Get in Touch"
        title="Contact Avanthi's Research & Technological Academy"
        description="Reach our Administrative Office, Admissions Cell, or Principal's Desk at Basavapalem, Bhogapuram, Vizianagaram."
      />

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          {/* Verified Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-lg border border-[var(--arta-border)] bg-white p-6 space-y-5">
              <h2 className="font-serif text-xl font-bold text-[var(--arta-charcoal)]">
                Campus Address &amp; Helplines
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-[var(--arta-slate)]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                  <div>
                    <p className="font-semibold text-[var(--arta-charcoal)]">Campus Address</p>
                    <p className="mt-0.5">{SITE_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[var(--arta-charcoal)]">Telephone Numbers</p>
                    <p>
                      Admissions:{" "}
                      <a href="tel:+916304694075" className="font-bold hover:text-[var(--arta-maroon)]">
                        {SITE_INFO.phones.admissions}
                      </a>
                    </p>
                    <p>Campus Desk: <strong>{SITE_INFO.phones.alternate}</strong></p>
                    <p>Chairman Office: <strong>{SITE_INFO.phones.chairman}</strong></p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[var(--arta-maroon)] mt-0.5" />
                  <div>
                    <p className="font-semibold text-[var(--arta-charcoal)]">Office Hours</p>
                    <p className="mt-0.5">{SITE_INFO.officeHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--arta-border)] bg-white p-5 space-y-2 text-xs text-[var(--arta-slate)]">
              <p className="font-bold text-[var(--arta-charcoal)]">
                Location Advantage — Bhogapuram Corridor
              </p>
              <p>
                Situated in Basavapalem Village, Bhogapuram Mandal on NH-16 corridor near Bhogapuram International Airport, with institutional bus connectivity across Vizianagaram, Visakhapatnam, and Srikakulam.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <EnquiryForm mode="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
