import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/invest", "/business", "/projects", "/faq"].map((path) => ({ url: `${base}${path}` }));
  const projectPages = projects.map((p) => ({ url: `${base}/projects/${p.slug}` }));
  return [...pages, ...projectPages];
}
