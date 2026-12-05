import type { Metadata } from "next";
import { PageBanner } from "@/components/shared/PageBanner";
import { NotificationsFilter } from "@/components/notifications/NotificationsFilter";

export const metadata: Metadata = {
  title: "Notifications & Circulars",
  description:
    "Searchable official notifications, JNTU-GV examination timetables, PC & CMM updates, and circulars from ARTA Vizianagaram.",
};

export default function NotificationsPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Notifications" }]}
        eyebrow="Official Announcements"
        title="Notifications, Timetables & Circulars"
        description="Search and filter official examination notifications, supplementary timetables, PC & CMM availability lists, and institutional circulars."
      />

      <section className="bg-[var(--arta-bg-warm)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NotificationsFilter />
        </div>
      </section>
    </>
  );
}
