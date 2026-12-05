import { featuredArticles } from "@/utils/articles";
import { projectsData } from "@/utils/data/projects-data";

export default function sitemap() {
  const site = process.env.SITE_URL || "https://probaldhali.vercel.app";
  const pages = [
    "/", "/projects", "/about", "/credentials", "/blog", "/contact",
    ...projectsData.map(({ slug }) => `/projects/${slug}`),
    ...featuredArticles.map(({ localSlug }) => `/blog/${localSlug}`),
  ];
  return pages.map((path) => ({ url: new URL(path, site).href }));
}
