import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/PageBanner";
import { FacultyDirectory } from "@/components/faculty/FacultyDirectory";

export const metadata: Metadata = {
  title: "Faculty Directory",
  description:
    "Verified department-wise faculty directory of Avanthi's Research & Technological Academy across CSE, ECE, EEE, MECH, MBA, and BS&H.",
};

export default function FacultyPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Faculty Directory" },
        ]}
        eyebrow="Academic Faculty"
        title="Department-Wise Faculty Directory"
        description="Verified faculty roster published on arta.ac.in across Computer Science, Electronics & Communication, Electrical & Electronics, Mechanical Engineering, MBA, and Basic Sciences & Humanities."
      />

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FacultyDirectory />
        </div>
      </section>
    </>
  );
}
