import type { MetadataRoute } from "next";
import { DEPARTMENTS } from "@/data/departments";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://arta.ac.in";

  const staticRoutes = [
    "",
    "/about",
    "/vision-mission",
    "/leadership",
    "/academics",
    "/admissions",
    "/facilities",
    "/placements",
    "/research",
    "/iqac",
    "/exams",
    "/notifications",
    "/disclosures",
    "/faculty",
    "/committees",
    "/alumni",
    "/campus-life",
    "/gallery",
    "/contact",
  ];

  const departmentRoutes = DEPARTMENTS.map((d) => `/departments/${d.slug}`);

  return [...staticRoutes, ...departmentRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/notifications" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
