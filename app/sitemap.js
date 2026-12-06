import { portfolioPageGroups } from "@/utils/portfolio-pages";

export default function sitemap() {
  const site = process.env.SITE_URL || "https://probaldhali.vercel.app";
  return portfolioPageGroups.flatMap(({ pages }) => pages.map(([path]) => ({ url: new URL(path, site).href })));
}
